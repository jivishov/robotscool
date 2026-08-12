/*
 * Local-first cloud sync for RobotScool Skills.
 *
 * localStorage stays the source of truth the UI renders from. This engine
 * mirrors it to Supabase (per child profile) in the background:
 *   - every local persist / streak change schedules a debounced push
 *   - boot (and periodic re-pulls) pull the server, deterministically merge it
 *     into local via syncMerge, then push anything the server is missing
 * Nothing the UI does ever awaits the network — pushes are fire-and-forget and
 * failures simply flip the status to "offline" and retry later.
 *
 * Only loaded (dynamically, by app.js) when a parent session exists, so guests
 * never pay for it.
 */

import { progressStore, setPersistListener } from "./store.js";
import {
  STREAK_KEY,
  setStreaksChangedListener,
  readStreakFor,
  writeStreakFor,
  removeStreak
} from "./meta.js";
import { mergeStates, stableStringify } from "./syncMerge.js";
import * as authService from "./authService.js";

const SYNC_META_KEY = "robotscoolSkills.sync.v1";
const PUSH_DEBOUNCE_MS = 2500;
const REPULL_HIDDEN_MS = 10 * 60 * 1000;

let client = null;
let userId = null;
let email = null;
let started = false;
let notifyApp = null;

let status = "idle"; // idle | pending | syncing | synced | offline | error
const statusListeners = new Set();

let pushTimer = null;
let pushInFlight = false;
let pushQueued = false;
let lastPushedHash = "";
let hiddenSince = 0;
let authUnsub = null;

/* ------------------------------------------------------------------ */
/* Status                                                               */
/* ------------------------------------------------------------------ */

function setStatus(next) {
  if (status === next) return;
  status = next;
  for (const cb of statusListeners) {
    try { cb(status); } catch (error) { console.warn("sync status listener failed:", error); }
  }
}

export function getStatus() { return status; }
export function isRunning() { return started; }

export function onStatus(cb) {
  statusListeners.add(cb);
  try { cb(status); } catch { /* ignore */ }
  return () => statusListeners.delete(cb);
}

export function getAccount() {
  return { email, lastSyncAt: readSyncMeta().lastSyncAt || null };
}

/* ------------------------------------------------------------------ */
/* Sync meta persistence                                                */
/* ------------------------------------------------------------------ */

function readSyncMeta() {
  try {
    const raw = window.localStorage.getItem(SYNC_META_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch { return {}; }
}

function writeSyncMeta(meta) {
  try { window.localStorage.setItem(SYNC_META_KEY, JSON.stringify(meta)); } catch { /* non-fatal */ }
}

function updateSyncMeta(patch) {
  const next = { ...readSyncMeta(), ...patch };
  writeSyncMeta(next);
  return next;
}

function addTombstone(profileId) {
  const meta = readSyncMeta();
  const pending = Array.isArray(meta.pendingDeletes) ? meta.pendingDeletes : [];
  if (!pending.includes(profileId)) pending.push(profileId);
  updateSyncMeta({ pendingDeletes: pending });
}

function clearTombstones(ids) {
  const meta = readSyncMeta();
  const pending = (Array.isArray(meta.pendingDeletes) ? meta.pendingDeletes : []).filter((id) => !ids.includes(id));
  updateSyncMeta({ pendingDeletes: pending });
}

/* ------------------------------------------------------------------ */
/* Local reads / payload building                                       */
/* ------------------------------------------------------------------ */

function emptyProgress() {
  return { challengeAttempts: {}, completedChallenges: {}, skillMastery: {}, badges: [], lastActiveAt: null, totalPracticeSeconds: 0 };
}

function readAllStreaks() {
  try {
    const raw = window.localStorage.getItem(STREAK_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch { return {}; }
}

/* Build the exact rows to upsert from current local state. */
function buildPayloads(state) {
  const profiles = [];
  const progress = [];
  for (const p of state.profiles || []) {
    profiles.push({
      parent_id: userId,
      profile_id: p.id,
      nickname: p.nickname,
      age_band: p.ageBand,
      created_at: p.createdAt
    });
    progress.push({
      parent_id: userId,
      profile_id: p.id,
      progress: (state.progress && state.progress[p.id]) || emptyProgress(),
      streak: readStreakFor(p.id) || {}
    });
  }
  return { profiles, progress };
}

/* Content hash of what we would push (ignores server-managed updated_at). */
function payloadHash(payloads) {
  return stableStringify(payloads);
}

/* ------------------------------------------------------------------ */
/* Pull + merge                                                         */
/* ------------------------------------------------------------------ */

async function pullAll() {
  const [profilesRes, progressRes] = await Promise.all([
    client.from("child_profiles").select("*"),
    client.from("profile_progress").select("*")
  ]);
  if (profilesRes.error) throw profilesRes.error;
  if (progressRes.error) throw progressRes.error;
  return { profiles: profilesRes.data || [], progress: progressRes.data || [] };
}

/* Merge a freshly-pulled snapshot into local storage. Returns the merge result
   so callers can see uploads/deletes. Writes only when something changed. */
function applyMerge(remote) {
  const localState = progressStore.read();
  const localStreaks = readAllStreaks();
  const syncMeta = readSyncMeta();
  const res = mergeStates(localState, localStreaks, remote, syncMeta);

  if (res.changed) {
    // Writing merged progress goes through the store adapter and schedules a
    // push; that later push is a hash-guarded no-op, so no loop. This path
    // deliberately bypasses deleteProfile() so profiles removed elsewhere do
    // NOT create tombstones for rows the server already dropped.
    progressStore.write(res.mergedState);
  }
  for (const [pid, rec] of Object.entries(res.streakUpdates || {})) writeStreakFor(pid, rec);
  for (const pid of res.localDeletes || []) removeStreak(pid);

  return res;
}

/* ------------------------------------------------------------------ */
/* Push                                                                 */
/* ------------------------------------------------------------------ */

function schedulePush() {
  if (!started) return;
  setStatus("pending");
  updateSyncMeta({ dirty: true });
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = setTimeout(() => { pushTimer = null; pushDirty(); }, PUSH_DEBOUNCE_MS);
}

export async function pushDirty() {
  if (!started || !client || !userId) return;
  if (pushInFlight) { pushQueued = true; return; }
  pushInFlight = true;
  try {
    const meta = readSyncMeta();
    const tombstones = Array.isArray(meta.pendingDeletes) ? meta.pendingDeletes.slice() : [];
    const payloads = buildPayloads(progressStore.read());
    const hash = payloadHash(payloads);

    if (hash === lastPushedHash && tombstones.length === 0) {
      setStatus("synced");
      return;
    }

    setStatus("syncing");

    // Stale check: if the server moved since we last saw it, pull+merge first
    // so a concurrent device's edits are never overwritten.
    const seen = meta.remoteSeen || {};
    const headRes = await client.from("profile_progress").select("profile_id,updated_at");
    if (headRes.error) throw headRes.error;
    const remoteNewer = (headRes.data || []).some(
      (row) => !seen[row.profile_id] || String(row.updated_at) > String(seen[row.profile_id])
    );
    if (remoteNewer) applyMerge(await pullAll());

    // Rebuild from possibly-merged local state and upsert.
    const fresh = buildPayloads(progressStore.read());
    if (fresh.profiles.length) {
      const res = await client.from("child_profiles").upsert(fresh.profiles, { onConflict: "parent_id,profile_id" });
      if (res.error) throw res.error;
    }
    let newSeen = { ...(readSyncMeta().remoteSeen || {}) };
    if (fresh.progress.length) {
      const res = await client
        .from("profile_progress")
        .upsert(fresh.progress, { onConflict: "parent_id,profile_id" })
        .select("profile_id,updated_at");
      if (res.error) throw res.error;
      for (const row of res.data || []) newSeen[row.profile_id] = row.updated_at;
    }

    // Tombstones: deleting the parent row cascades to progress via FK. RLS
    // already restricts deletes to this parent's rows; the explicit parent
    // filter is defense in depth (profile_id is only unique per parent).
    if (tombstones.length) {
      const res = await client.from("child_profiles").delete().eq("parent_id", userId).in("profile_id", tombstones);
      if (res.error) throw res.error;
      for (const id of tombstones) delete newSeen[id];
      clearTombstones(tombstones);
    }

    lastPushedHash = payloadHash(fresh);
    updateSyncMeta({
      remoteSeen: newSeen,
      lastSyncAt: new Date().toISOString(),
      syncedProfiles: (progressStore.read().profiles || []).map((p) => p.id),
      dirty: false
    });
    setStatus("synced");
    if (notifyApp) notifyApp();
  } catch (error) {
    console.warn("sync push failed:", error);
    updateSyncMeta({ dirty: true });
    setStatus(pushFailureStatus(error));
  } finally {
    pushInFlight = false;
    if (pushQueued) { pushQueued = false; schedulePush(); }
  }
}

/* A failure carrying a PostgREST/Postgres error code is a server rejection
   (RLS denial, constraint, bad request) that a blind retry cannot fix — show
   "error". Anything else (fetch failure, timeout) is connectivity — show
   "offline". Retry behaviour is unchanged either way; only the label differs. */
function pushFailureStatus(error) {
  if (typeof navigator !== "undefined" && navigator.onLine === false) return "offline";
  return error && error.code ? "error" : "offline";
}

/* ------------------------------------------------------------------ */
/* Initial sync + periodic re-pull                                      */
/* ------------------------------------------------------------------ */

async function initialSync() {
  try {
    setStatus("syncing");
    applyMerge(await pullAll());
    updateSyncMeta({
      userId,
      email,
      syncedProfiles: (progressStore.read().profiles || []).map((p) => p.id)
    });
    if (notifyApp) notifyApp();
    await pushDirty();
  } catch (error) {
    console.warn("initial sync failed:", error);
    setStatus("offline");
    updateSyncMeta({ dirty: true });
  }
}

/* Pull the server and merge, without forcing a push. Used on tab re-focus. */
async function repull() {
  try {
    setStatus("syncing");
    applyMerge(await pullAll());
    updateSyncMeta({ syncedProfiles: (progressStore.read().profiles || []).map((p) => p.id) });
    setStatus("synced");
    if (notifyApp) notifyApp();
  } catch (error) {
    console.warn("re-pull failed:", error);
    setStatus("offline");
  }
}

/* Parent Zone "Sync now": pull, merge, then push. */
export async function syncNow() {
  if (!started) return;
  await repull();
  await pushDirty();
}

/* ------------------------------------------------------------------ */
/* Wiring                                                               */
/* ------------------------------------------------------------------ */

function onOnline() {
  if (status === "offline" || status === "pending") pushDirty();
}

function onVisibility() {
  if (document.visibilityState === "hidden") {
    hiddenSince = Date.now();
  } else if (document.visibilityState === "visible" && hiddenSince && Date.now() - hiddenSince > REPULL_HIDDEN_MS) {
    hiddenSince = 0;
    repull();
  }
}

/* Wrap deleteProfile so a local removal also tombstones the cloud row and
   cleans the orphan streak. Wrapping the shared store instance means every
   caller (parent.js today) gets this automatically. */
function wrapDeleteProfile() {
  if (progressStore.__syncDeleteWrapped) return;
  const original = progressStore.deleteProfile.bind(progressStore);
  progressStore.deleteProfile = (profileId) => {
    original(profileId);
    removeStreak(profileId);
    if (started) {
      addTombstone(profileId);
      schedulePush();
    }
  };
  progressStore.__syncDeleteWrapped = true;
}

/*
 * Entry point. Called by app.js only when a parent session exists.
 *   options.onChange  callback to re-render the app after a sync mutates local
 */
export async function start(options = {}) {
  if (started) return;
  const session = authService.getSession();
  if (!session || !session.user) return;

  notifyApp = typeof options.onChange === "function" ? options.onChange : null;
  userId = session.user.id;
  email = session.user.email || null;

  // Register the sign-out cleanup before anything that can fail: the sync
  // bookkeeping holds the parent's id/email and must be wiped on sign-out or
  // account deletion even when the client never came up.
  if (!authUnsub) authUnsub = authService.onChange((type) => { if (type === "signed-out") handleSignedOut(); });

  try {
    client = await authService.getClient();
  } catch (error) {
    console.warn("sync client unavailable:", error);
    setStatus("offline");
    return;
  }

  started = true;
  wrapDeleteProfile();
  setPersistListener(schedulePush);
  setStreaksChangedListener(schedulePush);
  window.addEventListener("online", onOnline);
  document.addEventListener("visibilitychange", onVisibility);

  await initialSync();
}

function stop() {
  started = false;
  if (pushTimer) { clearTimeout(pushTimer); pushTimer = null; }
  setPersistListener(null);
  setStreaksChangedListener(null);
  window.removeEventListener("online", onOnline);
  document.removeEventListener("visibilitychange", onVisibility);
}

/* Sign-out / account-deletion cleanup: stop syncing and forget sync bookkeeping
   so subsequent guest play stays purely local. Local progress is left intact. */
function handleSignedOut() {
  stop();
  try { window.localStorage.removeItem(SYNC_META_KEY); } catch { /* non-fatal */ }
  lastPushedHash = "";
  userId = null;
  email = null;
  setStatus("idle");
  if (notifyApp) notifyApp();
}

/*
 * Deterministic, side-effect-free merge + sanitize logic for cloud sync.
 *
 * No window / localStorage / network here on purpose: this module is unit
 * tested under node (tests/syncMerge.test.js). The sync engine feeds it local
 * state + rows pulled from Supabase and applies the result.
 *
 * Two guarantees callers rely on:
 *   1. Everything pulled from the server passes through sanitize* before it can
 *      reach localStorage or the DOM. RLS already limits writers to the account
 *      owner, but a tampered row must still never become a script sink
 *      (some views interpolate values like bestScore without escaping).
 *   2. Merges are commutative + idempotent at the field level, so repeated
 *      pull/merge/push cycles across devices converge instead of oscillating.
 */

export const PROFILE_ID_RE = /^[A-Za-z0-9_-]{1,64}$/;
export const AGE_BANDS = ["9-11", "12-15", "Parent/Teacher Demo"];
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

/* Generous caps: real play never approaches these; they only fence off a
   crafted row from allocating unbounded structures locally. */
const MAX_ATTEMPTS_PER_CHALLENGE = 2000;
const MAX_CHALLENGES = 5000;
const MAX_SKILLS = 5000;
const MAX_BADGES = 50;
const MAX_BADGE_LEN = 48;
const MAX_DURATION_SECONDS = 86400; // 24h per attempt ceiling

/* ------------------------------------------------------------------ */
/* Primitive coercers                                                   */
/* ------------------------------------------------------------------ */

function num(value, { min = -Infinity, max = Infinity, fallback = 0 } = {}) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function isoOrNull(value) {
  if (typeof value !== "string") return null;
  const t = Date.parse(value);
  return Number.isNaN(t) ? null : value;
}

function laterIso(a, b) {
  if (!a) return b || null;
  if (!b) return a || null;
  return String(a) >= String(b) ? a : b;
}

function earlierIso(a, b) {
  if (!a) return b || null;
  if (!b) return a || null;
  return String(a) <= String(b) ? a : b;
}

/* Day math on YYYY-MM-DD via UTC epoch, immune to DST/timezone drift. */
function dayDiff(fromStamp, toStamp) {
  const from = Date.UTC(+fromStamp.slice(0, 4), +fromStamp.slice(5, 7) - 1, +fromStamp.slice(8, 10));
  const to = Date.UTC(+toStamp.slice(0, 4), +toStamp.slice(5, 7) - 1, +toStamp.slice(8, 10));
  return Math.round((to - from) / 86400000);
}

/* ------------------------------------------------------------------ */
/* Sanitizers (remote -> safe local shape)                              */
/* ------------------------------------------------------------------ */

/* Returns a clean profile-meta object, or null if the id is unusable (row is
   then dropped entirely — an id we can't trust must not key any data). */
export function sanitizeProfileMeta(row) {
  if (!row || typeof row !== "object") return null;
  const id = row.id != null ? row.id : row.profile_id;
  if (typeof id !== "string" || !PROFILE_ID_RE.test(id)) return null;
  const nickname = String(row.nickname == null ? "" : row.nickname).trim().slice(0, 32) || "Student";
  const ageBandRaw = row.ageBand != null ? row.ageBand : row.age_band;
  const ageBand = AGE_BANDS.includes(ageBandRaw) ? ageBandRaw : "Parent/Teacher Demo";
  const createdAt = isoOrNull(row.createdAt != null ? row.createdAt : row.created_at) || new Date(0).toISOString();
  return { id, nickname, ageBand, createdAt };
}

function sanitizeAttempt(raw) {
  if (!raw || typeof raw !== "object") return null;
  const timestamp = isoOrNull(raw.timestamp);
  if (!timestamp) return null;
  return {
    timestamp,
    passed: Boolean(raw.passed),
    score: num(raw.score, { min: 0, max: 100, fallback: 0 }),
    hintsUsed: num(raw.hintsUsed, { min: 0, max: 100000, fallback: 0 }),
    failedAttemptsBeforePass: num(raw.failedAttemptsBeforePass, { min: 0, max: 100000, fallback: 0 }),
    durationSeconds: num(raw.durationSeconds, { min: 0, max: MAX_DURATION_SECONDS, fallback: 0 })
  };
}

function sanitizeCompletion(raw) {
  if (!raw || typeof raw !== "object") return null;
  return {
    completedAt: isoOrNull(raw.completedAt) || new Date(0).toISOString(),
    bestScore: num(raw.bestScore, { min: 0, max: 100, fallback: 0 }),
    completedRevision: num(raw.completedRevision, { min: 1, max: 100000, fallback: 1 })
  };
}

/* Full progress record for one profile, coerced into the exact shape the
   engine's emptyProgress() produces. Unknown top-level keys are dropped. */
export function sanitizeProgress(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const challengeAttempts = {};
  const rawAttempts = src.challengeAttempts && typeof src.challengeAttempts === "object" ? src.challengeAttempts : {};
  for (const cid of Object.keys(rawAttempts).slice(0, MAX_CHALLENGES)) {
    const list = Array.isArray(rawAttempts[cid]) ? rawAttempts[cid] : [];
    const clean = list.slice(0, MAX_ATTEMPTS_PER_CHALLENGE).map(sanitizeAttempt).filter(Boolean);
    if (clean.length) challengeAttempts[cid] = clean;
  }

  const completedChallenges = {};
  const rawCompleted = src.completedChallenges && typeof src.completedChallenges === "object" ? src.completedChallenges : {};
  for (const cid of Object.keys(rawCompleted).slice(0, MAX_CHALLENGES)) {
    const clean = sanitizeCompletion(rawCompleted[cid]);
    if (clean) completedChallenges[cid] = clean;
  }

  const skillMastery = {};
  const rawMastery = src.skillMastery && typeof src.skillMastery === "object" ? src.skillMastery : {};
  for (const sid of Object.keys(rawMastery).slice(0, MAX_SKILLS)) {
    skillMastery[sid] = num(rawMastery[sid], { min: 0, max: 100, fallback: 0 });
  }

  const badges = (Array.isArray(src.badges) ? src.badges : [])
    .filter((b) => typeof b === "string")
    .map((b) => b.slice(0, MAX_BADGE_LEN))
    .slice(0, MAX_BADGES);

  return {
    challengeAttempts,
    completedChallenges,
    skillMastery,
    badges,
    lastActiveAt: isoOrNull(src.lastActiveAt),
    totalPracticeSeconds: num(src.totalPracticeSeconds, { min: 0, max: 1e12, fallback: 0 })
  };
}

/* { streak, lastDay } or null. lastDay must be a real YYYY-MM-DD. */
export function sanitizeStreak(raw) {
  if (!raw || typeof raw !== "object") return null;
  const lastDay = typeof raw.lastDay === "string" && DAY_RE.test(raw.lastDay) ? raw.lastDay : null;
  if (!lastDay) return null;
  return { streak: num(raw.streak, { min: 0, max: 1e6, fallback: 0 }), lastDay };
}

/* ------------------------------------------------------------------ */
/* Field-level merges                                                   */
/* ------------------------------------------------------------------ */

function mergeAttempts(a = [], b = []) {
  const seen = new Set();
  const out = [];
  for (const attempt of [...a, ...b]) {
    if (!attempt) continue;
    const key = `${attempt.timestamp}|${attempt.passed}|${attempt.score}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(attempt);
  }
  out.sort((x, y) => String(x.timestamp).localeCompare(String(y.timestamp)));
  return out;
}

/* Combine two profile progress records. Recomputes totalPracticeSeconds from
   the merged attempt set so re-merges never double-count. */
export function mergeProgress(a, b) {
  const pa = a && typeof a === "object" ? a : {};
  const pb = b && typeof b === "object" ? b : {};

  const challengeAttempts = {};
  const attemptIds = new Set([
    ...Object.keys(pa.challengeAttempts || {}),
    ...Object.keys(pb.challengeAttempts || {})
  ]);
  for (const cid of attemptIds) {
    challengeAttempts[cid] = mergeAttempts(
      (pa.challengeAttempts || {})[cid],
      (pb.challengeAttempts || {})[cid]
    );
  }

  const completedChallenges = {};
  const completedIds = new Set([
    ...Object.keys(pa.completedChallenges || {}),
    ...Object.keys(pb.completedChallenges || {})
  ]);
  for (const cid of completedIds) {
    const ca = (pa.completedChallenges || {})[cid];
    const cb = (pb.completedChallenges || {})[cid];
    if (ca && cb) {
      completedChallenges[cid] = {
        completedAt: earlierIso(ca.completedAt, cb.completedAt),
        bestScore: Math.max(num(ca.bestScore, { min: 0, max: 100 }), num(cb.bestScore, { min: 0, max: 100 })),
        completedRevision: Math.max(num(ca.completedRevision, { min: 1, fallback: 1 }), num(cb.completedRevision, { min: 1, fallback: 1 }))
      };
    } else {
      const only = ca || cb;
      completedChallenges[cid] = {
        completedAt: only.completedAt,
        bestScore: num(only.bestScore, { min: 0, max: 100 }),
        completedRevision: num(only.completedRevision, { min: 1, fallback: 1 })
      };
    }
  }

  const skillMastery = {};
  const skillIds = new Set([
    ...Object.keys(pa.skillMastery || {}),
    ...Object.keys(pb.skillMastery || {})
  ]);
  for (const sid of skillIds) {
    skillMastery[sid] = Math.max(
      num((pa.skillMastery || {})[sid], { min: 0, max: 100 }),
      num((pb.skillMastery || {})[sid], { min: 0, max: 100 })
    );
  }

  const badges = [];
  const badgeSeen = new Set();
  for (const badge of [...(pa.badges || []), ...(pb.badges || [])]) {
    if (typeof badge !== "string" || badgeSeen.has(badge)) continue;
    badgeSeen.add(badge);
    badges.push(badge);
  }

  let totalPracticeSeconds = 0;
  for (const list of Object.values(challengeAttempts)) {
    for (const attempt of list) totalPracticeSeconds += num(attempt.durationSeconds, { min: 0, max: MAX_DURATION_SECONDS });
  }

  return {
    challengeAttempts,
    completedChallenges,
    skillMastery,
    badges,
    lastActiveAt: laterIso(pa.lastActiveAt, pb.lastActiveAt),
    totalPracticeSeconds
  };
}

/* Reconcile two { streak, lastDay } records. Later day wins; a same-day tie
   keeps the higher count; if the losing record is the day immediately before
   the winner and would have extended it, repair the continuation (+1). */
export function mergeStreak(a, b) {
  const sa = sanitizeStreak(a);
  const sb = sanitizeStreak(b);
  if (!sa) return sb;
  if (!sb) return sa;
  if (sa.lastDay === sb.lastDay) {
    return { lastDay: sa.lastDay, streak: Math.max(sa.streak, sb.streak) };
  }
  const winner = sa.lastDay > sb.lastDay ? sa : sb;
  const loser = winner === sa ? sb : sa;
  let streak = winner.streak;
  if (dayDiff(loser.lastDay, winner.lastDay) === 1 && winner.streak < loser.streak + 1) {
    streak = loser.streak + 1;
  }
  return { lastDay: winner.lastDay, streak };
}

/* ------------------------------------------------------------------ */
/* Whole-account reconciliation                                         */
/* ------------------------------------------------------------------ */

function stableStringify(value) {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  const keys = Object.keys(value).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${stableStringify(value[k])}`).join(",")}}`;
}

function emptyProgress() {
  return { challengeAttempts: {}, completedChallenges: {}, skillMastery: {}, badges: [], lastActiveAt: null, totalPracticeSeconds: 0 };
}

/*
 * Reconcile the whole account.
 *   localState   robotscoolSkills.v1 shape ({ version, activeProfileId, profiles, progress })
 *   localStreaks robotscoolSkills.arcade.v1 shape ({ [profileId]: {streak,lastDay} })
 *   remoteRows   { profiles: child_profiles[], progress: profile_progress[] }
 *   syncMeta     { syncedProfiles: string[] }  (ids this device has seen on the server)
 *
 * Returns:
 *   mergedState   new local progress blob to persist (if `changed`)
 *   changed       whether mergedState differs from localState
 *   streakUpdates { [profileId]: {streak,lastDay} } to write locally (changed only)
 *   uploads       profile ids whose merged data should be pushed to the server
 *   localDeletes  profile ids removed locally because they were deleted elsewhere
 *
 * Invariant: this never asks the caller to DELETE a remote row. Remote deletes
 * happen only via explicit tombstones in the engine, so a profile merely absent
 * locally (e.g. after "Delete Local Progress") can never wipe the cloud copy.
 */
export function mergeStates(localState, localStreaks, remoteRows, syncMeta = {}) {
  const local = localState && typeof localState === "object" ? localState : {};
  const localProfiles = Array.isArray(local.profiles) ? local.profiles : [];
  const localProgress = local.progress && typeof local.progress === "object" ? local.progress : {};
  const localStreakMap = localStreaks && typeof localStreaks === "object" ? localStreaks : {};
  const synced = new Set(Array.isArray(syncMeta.syncedProfiles) ? syncMeta.syncedProfiles : []);

  const remoteProfileMap = new Map();
  for (const row of (remoteRows && remoteRows.profiles) || []) {
    const meta = sanitizeProfileMeta(row);
    if (meta) remoteProfileMap.set(meta.id, meta);
  }
  const remoteProgressMap = new Map();
  const remoteStreakMap = new Map();
  for (const row of (remoteRows && remoteRows.progress) || []) {
    const id = row && typeof row.profile_id === "string" ? row.profile_id : null;
    if (!id || !PROFILE_ID_RE.test(id)) continue;
    remoteProgressMap.set(id, sanitizeProgress(row.progress));
    const streak = sanitizeStreak(row.streak);
    if (streak) remoteStreakMap.set(id, streak);
  }

  const localProfileMap = new Map(localProfiles.filter((p) => p && PROFILE_ID_RE.test(p.id || "")).map((p) => [p.id, p]));
  const allIds = new Set([...localProfileMap.keys(), ...remoteProfileMap.keys()]);

  const mergedProfiles = [];
  const mergedProgress = {};
  const streakUpdates = {};
  const uploads = [];
  const localDeletes = [];

  for (const id of allIds) {
    const localMeta = localProfileMap.get(id) || null;
    const remoteMeta = remoteProfileMap.get(id) || null;

    // Local-only profile that the server has already seen => deleted elsewhere.
    if (localMeta && !remoteMeta && synced.has(id)) {
      localDeletes.push(id);
      continue;
    }

    const meta = localMeta
      ? { id, nickname: localMeta.nickname, ageBand: localMeta.ageBand, createdAt: localMeta.createdAt }
      : remoteMeta;
    mergedProfiles.push(meta);

    const localProg = localProgress[id] || (localMeta ? emptyProgress() : null);
    const remoteProg = remoteProgressMap.get(id) || null;
    const merged = mergeProgress(localProg || emptyProgress(), remoteProg || emptyProgress());
    mergedProgress[id] = merged;

    const mergedStreak = mergeStreak(localStreakMap[id], remoteStreakMap.get(id));
    if (mergedStreak) streakUpdates[id] = mergedStreak;

    // Decide whether the server needs this profile pushed.
    const remoteHas = remoteProfileMap.has(id) || remoteProgressMap.has(id);
    if (!remoteHas) {
      uploads.push(id);
    } else {
      const mergedPayload = stableStringify({ meta, progress: merged, streak: mergedStreak || null });
      const remotePayload = stableStringify({
        meta: remoteMeta,
        progress: remoteProg || emptyProgress(),
        streak: remoteStreakMap.get(id) || null
      });
      if (mergedPayload !== remotePayload) uploads.push(id);
    }
  }

  // Preserve this device's active profile if it survived, else pick a stable one.
  const survivingIds = new Set(mergedProfiles.map((p) => p.id));
  let activeProfileId = local.activeProfileId && survivingIds.has(local.activeProfileId)
    ? local.activeProfileId
    : (mergedProfiles[0] ? mergedProfiles[0].id : null);

  const mergedState = {
    version: local.version || "0.1.0",
    activeProfileId,
    profiles: mergedProfiles,
    progress: mergedProgress
  };

  const changed = stableStringify({ profiles: localProfiles, progress: localProgress, activeProfileId: local.activeProfileId })
    !== stableStringify({ profiles: mergedProfiles, progress: mergedProgress, activeProfileId });

  return { mergedState, changed, streakUpdates, uploads, localDeletes };
}

/* Exposed for the engine's push payload builder + tests. */
export { stableStringify };

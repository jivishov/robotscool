/*
 * RobotScool Skills - "mission arcade" app bootstrap.
 *
 * Lives entirely in /skills_mf. Imports the original engine modules from
 * ../js/skills READ-ONLY (loader, engine, grader, store, router) and reuses
 * the shared window globals (RoboAdmin.Blocks/Generator/PythonEmitter,
 * RobotScool3DPreview). No original file is modified by this app.
 */

import { loadSkillData } from "../../js/skills/challengeLoader.js";
import { SkillsPythonRunner } from "../../js/skills/challengeEngine.js";
import { challengeCompletionState } from "../../js/skills/mastery.js";
import { progressStore } from "./store.js";
import * as authService from "./authService.js";
import { parseRoute, onRouteChange } from "../../js/skills/router.js";
import { renderProfile } from "./views/profile.js";
import { renderDashboard } from "./views/dashboard.js";
import { renderUnit } from "./views/unit.js";
import { renderChallenge } from "./views/challenge.js?v=20260722-auth1";
import { renderParent } from "./views/parent.js";
import { renderForgeError } from "./views/forgeError.js";
import { loadMissionLaunch, leaveMissionForge } from "./missionForge/launch.js";
import { MissionLaunchError } from "./missionForge/publicMissionClient.js";
import { forgeProgressStore } from "./missionForge/forgeProgressStore.js";
import { escapeHtml, refreshIcons, setStatus, scheduleFrame, easeInOutCubic } from "./ui.js";
import {
  unitMeta, unitNumber, unitShortTitle,
  computeXp, levelForXp, formatXp, getStreak, touchStreak, xpForChallenge
} from "./meta.js";

const app = {
  skillMap: null,
  challenges: [],
  route: parseRoute(),
  pythonRunner: null,
  attemptState: new Map(),
  cleanups: [],
  showProfileCreate: false,
  displayedXp: 0,
  // Optional parent-account / cloud-sync state. All false/idle for guests.
  auth: { configured: false, signedIn: false, email: null, pending: false, syncStatus: "idle" },
  syncEngine: null,
  forge: { requested: false, loading: false, mission: null, challenge: null, error: null }
};

document.addEventListener("DOMContentLoaded", init);

async function init() {
  wireUserMenu();
  app.auth.configured = authService.isConfigured();

  // Kick off auth restoration in parallel with skill data. boot() is a fast,
  // network-free no-op for guests (no stored session, no OAuth code in URL).
  const forgeBoot = loadMissionLaunch();
  const authBoot = authService.boot().catch((error) => {
    console.warn("auth boot failed:", error);
    return { session: null, error: null };
  });

  try {
    setStatus("Loading Skills...");
    const [data, forgeState] = await Promise.all([
      loadSkillData({
        skillMap: "../data/skills/skill_map.json",
        challenges: "../data/skills/challenges.json"
      }),
      forgeBoot
    ]);
    app.skillMap = data.skillMap;
    app.challenges = data.challenges;
    app.forge = forgeState;
    try {
      app.pythonRunner = new SkillsPythonRunner();
      app.pythonRunner.warmUp();
    } catch (error) {
      if (!app.forge.requested) throw error;
      app.forge = {
        ...app.forge,
        mission: null,
        challenge: null,
        error: new MissionLaunchError(
          "RUNTIME_UNAVAILABLE",
          "The existing RobotScool Python runtime could not initialize for this forged mission.",
          true
        )
      };
    }
    onRouteChange((route) => {
      app.route = route;
      render();
    });
  } catch (error) {
    const el = document.getElementById("skillsApp");
    el.className = "skl-main skl-main--solo";
    el.innerHTML = `<section class="skl-error skl-panel" role="alert"><h2>Skills could not load</h2><p>${escapeHtml(error.message)}</p></section>`;
    setStatus("Skills failed to load");
    return;
  }

  const { session, error: authError } = await authBoot;
  applyAuthState(session);
  authService.onChange(onAuthChange);
  render();
  setStatus("Skills ready");
  if (authError) {
    // E.g. the parent cancelled at Google or the code exchange failed. The
    // status line is generic on purpose: the raw provider text arrives via
    // URL params and belongs in the console, not the DOM.
    console.warn("sign-in did not complete:", authError);
    setStatus("Parent sign-in didn't finish — you can try again");
  }

  // A returning parent has a session: lazily load the sync engine and merge
  // cloud progress in the background. Local play is never blocked on it.
  if (session) startSync();
}

function applyAuthState(session) {
  app.auth.signedIn = Boolean(session);
  app.auth.email = session && session.user ? session.user.email || null : null;
}

function onAuthChange(type, session) {
  applyAuthState(type === "signed-in" ? session : null);
  if (type === "signed-out") app.auth.syncStatus = "idle";
  render();
}

/* Lazy-load + start the sync engine for a signed-in parent. */
async function startSync() {
  app.auth.pending = true;
  renderAccountMenu();
  try {
    const mod = await import("./syncEngine.js");
    app.syncEngine = mod;
    mod.onStatus((s) => {
      app.auth.syncStatus = s;
      renderAccountMenu();
    });
    await mod.start({
      onChange: () => { app.auth.pending = false; render(); }
    });
  } catch (error) {
    console.warn("sync engine failed to start:", error);
  } finally {
    app.auth.pending = false;
    render();
  }
}

function startSignIn() {
  authService.signInWithGoogle().catch((error) => {
    console.warn("sign-in failed:", error);
    setStatus("Sign-in is unavailable right now");
  });
}

async function doSignOut() {
  try { await authService.signOut(); } catch (error) { console.warn("sign-out failed:", error); }
}

/* Account API handed to views (profile gate + Parent Zone) so they never import
   authService/syncEngine directly and stay pure render functions. */
const accountApi = {
  configured: () => app.auth.configured,
  state: () => ({
    signedIn: app.auth.signedIn,
    email: app.auth.email,
    pending: app.auth.pending,
    status: app.auth.syncStatus,
    lastSyncAt: app.syncEngine ? app.syncEngine.getAccount().lastSyncAt : null
  }),
  signIn: () => startSignIn(),
  signOut: () => doSignOut(),
  syncNow: () => (app.syncEngine ? app.syncEngine.syncNow() : Promise.resolve()),
  deleteAccount: () => authService.deleteAccount()
};

/* ------------------------------------------------------------------ */
/* Render dispatch                                                      */
/* ------------------------------------------------------------------ */

function render() {
  runCleanups();
  const appEl = document.getElementById("skillsApp");
  const profile = progressStore.getActiveProfile();

  if (!profile || app.showProfileCreate) {
    setMainClass(appEl, "solo");
    document.title = "RobotScool Skills";
    updateChrome(null);
    renderProfile(makeCtx(null, appEl), appEl);
    return;
  }

  const ctx = makeCtx(profile, appEl);
  updateChrome(ctx);

  if (app.forge.requested) {
    if (app.forge.error || !app.forge.challenge || !app.forge.mission) {
      setMainClass(appEl, "solo");
      document.title = "RobotScool Skills - Mission Forge";
      renderForgeError(ctx, appEl, app.forge.error);
      return;
    }
    setMainClass(appEl, "challenge");
    document.title = `RobotScool Skills - ${app.forge.mission.title}`;
    renderChallenge(ctx, appEl, app.forge.challenge.id, {
      challengeOverride: app.forge.challenge,
      forgeMission: app.forge.mission,
      advancedRobotModels: app.auth.signedIn
    });
    return;
  }

  if (app.route.name === "challenge") {
    setMainClass(appEl, "challenge");
    document.title = "RobotScool Skills - Mission";
    renderChallenge(ctx, appEl, app.route.id, {
      advancedRobotModels: app.auth.signedIn
    });
  } else if (app.route.name === "unit") {
    setMainClass(appEl, "unit");
    document.title = "RobotScool Skills - Unit";
    renderUnit(ctx, appEl, app.route.id);
  } else if (app.route.name === "parent") {
    setMainClass(appEl, "solo");
    document.title = "RobotScool Skills - Parent Zone";
    renderParent(ctx, appEl);
  } else {
    setMainClass(appEl, "dash");
    document.title = "RobotScool Skills";
    renderDashboard(ctx, appEl);
  }
}

function setMainClass(appEl, variant) {
  appEl.className = `skl-main skl-main--${variant}`;
}

function runCleanups() {
  while (app.cleanups.length) {
    const fn = app.cleanups.pop();
    try { fn(); } catch (error) { console.warn("Skills cleanup failed:", error); }
  }
}

function makeCtx(profile, appEl) {
  const stats = profile
    ? progressStore.getDashboardStats(profile.id, app.skillMap, app.challenges)
    : null;

  return {
    skillMap: app.skillMap,
    challenges: app.challenges,
    profile,
    stats,
    pythonRunner: app.pythonRunner,
    attempt: getAttemptState,
    addCleanup: (fn) => app.cleanups.push(fn),
    sidebarHtml: (activeUnitId) => sidebarHtml(stats, activeUnitId),
    refreshChrome: () => {
      const fresh = progressStore.getActiveProfile();
      updateChrome(fresh ? {
        profile: fresh,
        stats: progressStore.getDashboardStats(fresh.id, app.skillMap, app.challenges)
      } : null);
      refreshSidebarInPlace();
    },
    recordActivity: () => { if (profile) touchStreak(profile.id); },
    awardXp: (challenge) => awardXp(profile, challenge),
    forgeProgress: forgeProgressStore,
    exitForgeMission: () => leaveMissionForge(),
    account: accountApi,
    onProfileChanged: () => {
      app.showProfileCreate = false;
      render();
    }
  };
}

function getAttemptState(challengeId) {
  if (!app.attemptState.has(challengeId)) {
    app.attemptState.set(challengeId, {
      hintsUsed: 0,
      failedChecks: 0,
      completed: false,
      lastHint: ""
    });
  }
  return app.attemptState.get(challengeId);
}

/* ------------------------------------------------------------------ */
/* Skill path sidebar (shared by dashboard / unit / challenge views)    */
/* ------------------------------------------------------------------ */

/* Right-side badge in the meter row (mockup): filled check circle when done,
   padlock when locked. In-progress rows show only the bar knob; the current
   mission gets a floating map-pin on the card corner instead. */
const STATE_ICON = {
  done: "check",
  upcoming: "lock"
};

function unitState(unit, stats) {
  const progress = stats.unitProgress.find((item) => item.unitId === unit.id);
  const pct = progress ? progress.progress : 0;
  const currentUnitId = stats.recommended ? stats.recommended.unitId : null;
  if (unit.id === currentUnitId) return { pct, state: "current" };
  if (pct >= 90) return { pct, state: "done" };
  const hasActivity = pct > 0 || app.challenges.some(
    (challenge) => challenge.unitId === unit.id && challengeCompletionState(stats.progress, challenge) !== "new"
  );
  if (hasActivity) return { pct, state: "progress" };
  return { pct, state: "upcoming" };
}

function sidebarHtml(stats, activeUnitId) {
  if (!stats) return "";
  const nodes = (app.skillMap.units || []).map((unit, i) => {
    const meta = unitMeta(unit);
    const { pct, state } = unitState(unit, stats);
    const reached = state !== "upcoming" ? " is-reached" : "";
    const active = activeUnitId === unit.id ? " is-active" : "";
    const stateBadge = STATE_ICON[state]
      ? `<span class="skl-node__state"><i data-lucide="${STATE_ICON[state]}" aria-hidden="true"></i></span>`
      : "";
    const pin = state === "current"
      ? `<span class="skl-node__pin"><i data-lucide="map-pin" aria-hidden="true"></i></span>`
      : "";
    return `
      <li class="skl-node is-${state}${reached}${active}" style="--i:${i}">
        <span class="skl-node__marker"><b>${unitNumber(unit)}</b></span>
        <a class="skl-node__card" href="#/unit/${encodeURIComponent(unit.id)}" title="${escapeHtml(unit.title)}">
          <span class="skl-node__icon" style="--tile-bg:${meta.tile}; --tile-fg:${meta.fg}; color:${meta.fg}"><i data-lucide="${meta.icon}" aria-hidden="true"></i></span>
          <span class="skl-node__info">
            <span class="skl-node__name">${escapeHtml(unitShortTitle(unit))}</span>
            <span class="skl-node__meter">
              <span class="skl-node__pct">${pct}%</span>
              <span class="skl-node__bar"><i style="--pct:${pct}%"></i></span>
              ${stateBadge}
            </span>
          </span>
          ${pin}
        </a>
      </li>
    `;
  }).join("");

  return `
    <aside class="skl-skillpath skl-panel skl-reveal" aria-label="Your skill path" id="skillPath" data-active-unit="${escapeHtml(activeUnitId || "")}">
      <div class="skl-skillpath__head">
        <h2 class="skl-h2"><span class="skl-h2__spark" aria-hidden="true">&#10022;</span> Your Skill Path</h2>
        <i data-lucide="map" aria-hidden="true"></i>
      </div>
      <ol class="skl-skillpath__list">${nodes}</ol>
    </aside>
  `;
}

/* Re-render just the sidebar after progress changes (keeps editors alive). */
function refreshSidebarInPlace() {
  const current = document.getElementById("skillPath");
  const profile = progressStore.getActiveProfile();
  if (!current || !profile) return;
  const stats = progressStore.getDashboardStats(profile.id, app.skillMap, app.challenges);
  const holder = document.createElement("div");
  holder.innerHTML = sidebarHtml(stats, current.dataset.activeUnit || null);
  const fresh = holder.firstElementChild;
  if (fresh) {
    current.replaceWith(fresh);
    refreshIcons();
  }
}

/* ------------------------------------------------------------------ */
/* Topbar chrome: XP / level / streak chips + profile menu              */
/* ------------------------------------------------------------------ */

function updateChrome(ctx) {
  const chips = document.getElementById("statChips");
  const menuHost = document.getElementById("userMenuHost");
  const parentBtn = document.getElementById("btnParentZone");
  const hasProfile = Boolean(ctx && ctx.profile);

  chips.hidden = !hasProfile;
  menuHost.hidden = !hasProfile;
  parentBtn.hidden = !hasProfile;
  ["btnBell", "btnGear"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.hidden = !hasProfile;
  });
  if (!hasProfile) return;

  const { profile, stats } = ctx;
  const xp = computeXp(stats.progress, app.challenges);
  const level = levelForXp(xp);
  app.displayedXp = xp;

  document.getElementById("xpValue").textContent = formatXp(xp);
  document.getElementById("levelValue").textContent = String(level);
  document.getElementById("streakValue").textContent = String(getStreak(profile.id));
  document.getElementById("avatarInitial").textContent = (profile.nickname || "?").charAt(0).toUpperCase();
  document.getElementById("avatarName").textContent = profile.nickname;
  document.getElementById("avatarLevel").textContent = `Level ${level}`;

  const menuProfiles = document.getElementById("menuProfiles");
  const profiles = progressStore.read().profiles || [];
  menuProfiles.innerHTML = profiles.map((item) => `
    <button class="skl-menu__item ${item.id === profile.id ? "is-active" : ""}" type="button" data-switch-profile="${escapeHtml(item.id)}">
      <i data-lucide="${item.id === profile.id ? "user-round-check" : "user-round"}" aria-hidden="true"></i>
      <span>${escapeHtml(item.nickname)}</span>
    </button>
  `).join("");
  renderAccountMenu();
  refreshIcons();
}

const SYNC_STATUS_LABEL = {
  pending: "Saving…",
  syncing: "Syncing…",
  synced: "Backed up",
  offline: "Offline — will retry",
  error: "Sync error"
};

/* Populate the #menuAccount block inside the user dropdown. Safe to call any
   time (e.g. from a sync-status change); no-ops if the host is absent. */
function renderAccountMenu() {
  const host = document.getElementById("menuAccount");
  if (!host) return;
  if (!app.auth.configured) {
    // Accounts not set up for this build — hide the whole section.
    host.innerHTML = "";
    const label = host.previousElementSibling;
    if (label && label.classList.contains("skl-menu__label")) label.hidden = true;
    return;
  }
  if (app.auth.signedIn) {
    const status = app.auth.pending ? "Syncing…" : (SYNC_STATUS_LABEL[app.auth.syncStatus] || "");
    host.innerHTML = `
      <div class="skl-account" data-state="on">
        <span class="skl-account__email" title="${escapeHtml(app.auth.email || "")}"><i data-lucide="cloud" aria-hidden="true"></i>${escapeHtml(app.auth.email || "Signed in")}</span>
        ${status ? `<span class="skl-account__status">${escapeHtml(status)}</span>` : ""}
      </div>
      <button class="skl-menu__item" id="btnSignOut" type="button">
        <i data-lucide="log-out" aria-hidden="true"></i><span>Sign out</span>
      </button>`;
  } else {
    host.innerHTML = `
      <button class="skl-menu__item" id="btnSignIn" type="button">
        <i data-lucide="log-in" aria-hidden="true"></i><span>Parent sign-in (Google)</span>
      </button>`;
  }
  refreshIcons();
}

function wireUserMenu() {
  const button = document.getElementById("btnUserMenu");
  const menu = document.getElementById("userMenu");

  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const open = menu.hidden;
    menu.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("click", (event) => {
    if (!menu.hidden && !menu.contains(event.target) && event.target !== button) {
      menu.hidden = true;
      button.setAttribute("aria-expanded", "false");
    }
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("#btnSignIn")) {
      menu.hidden = true;
      startSignIn();
      return;
    }
    if (event.target.closest("#btnSignOut")) {
      menu.hidden = true;
      doSignOut();
      return;
    }
    const switcher = event.target.closest("[data-switch-profile]");
    if (switcher) {
      menu.hidden = true;
      progressStore.setActiveProfile(switcher.dataset.switchProfile);
      app.showProfileCreate = false;
      render();
    }
  });

  document.getElementById("btnNewProfile").addEventListener("click", () => {
    menu.hidden = true;
    app.showProfileCreate = true;
    render();
  });

  /* Gear opens the same profiles/pages menu; the bell just confirms there is
     nothing waiting (all feedback is inline, so this stays truthful). */
  const gear = document.getElementById("btnGear");
  if (gear) {
    gear.addEventListener("click", (event) => {
      event.stopPropagation();
      const open = menu.hidden;
      menu.hidden = !open;
      button.setAttribute("aria-expanded", String(open));
    });
  }

  const bell = document.getElementById("btnBell");
  if (bell) {
    bell.addEventListener("click", () => {
      const rect = bell.getBoundingClientRect();
      const float = document.createElement("span");
      float.className = "skl-xp-float";
      float.textContent = "All caught up!";
      float.style.left = `${rect.left + rect.width / 2 - 52}px`;
      float.style.top = `${rect.bottom + 6}px`;
      document.body.appendChild(float);
      window.setTimeout(() => float.remove(), 1500);
    });
  }
}

/* ------------------------------------------------------------------ */
/* XP celebration                                                       */
/* ------------------------------------------------------------------ */

function awardXp(profile, challenge) {
  if (!profile) return;
  touchStreak(profile.id);

  const chip = document.getElementById("xpValue");
  const chipWrap = chip ? chip.closest(".skl-chip") : null;
  if (chipWrap) {
    const rect = chipWrap.getBoundingClientRect();
    const float = document.createElement("span");
    float.className = "skl-xp-float";
    float.textContent = `+${xpForChallenge(challenge)} XP`;
    float.style.left = `${rect.left + rect.width / 2 - 30}px`;
    float.style.top = `${rect.bottom + 6}px`;
    document.body.appendChild(float);
    window.setTimeout(() => float.remove(), 1500);
  }

  const progress = progressStore.getProgress(profile.id);
  const to = computeXp(progress, app.challenges);
  const from = app.displayedXp;
  app.displayedXp = to;
  const t0 = performance.now();
  const tick = (now) => {
    const t = Math.min(1, (now - t0) / 900);
    const value = Math.round(from + (to - from) * easeInOutCubic(t));
    if (chip) chip.textContent = formatXp(value);
    if (t < 1) scheduleFrame(tick);
    else {
      document.getElementById("levelValue").textContent = String(levelForXp(to));
      document.getElementById("streakValue").textContent = String(getStreak(profile.id));
    }
  };
  scheduleFrame(tick);
}

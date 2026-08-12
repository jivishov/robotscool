/*
 * Presentation metadata + gamification math for the Skills arcade app.
 *
 * XP and level are DERIVED from the shared progress store (no schema change
 * to the store the classic skills page uses). Streaks are stored in a
 * separate, additive localStorage key so nothing existing is touched.
 */

export const UNIT_META = {
  "unit-a": { icon: "shield-check", tile: "#e8f5ee", fg: "#1f9d55", short: "Safety Basics" },
  "unit-b": { icon: "axis-3d", tile: "#e8f0fb", fg: "#2e6fe0", short: "Joint Motion" },
  "unit-c": { icon: "puzzle", tile: "#f3ecf9", fg: "#8e44ad", short: "Blockly Sequencing" },
  "unit-d": { icon: "timer", tile: "#fdf3e2", fg: "#d97706", short: "Timing & Speed" },
  "unit-e": { icon: "repeat", tile: "#fff3d6", fg: "#b07908", short: "Loops & Patterns" },
  "unit-f": { icon: "arrow-left-right", tile: "#e6f6f8", fg: "#0d96a6", short: "Blocks to Python" },
  "unit-g": { icon: "braces", tile: "#eaf3fb", fg: "#2471a3", short: "Python Variables" },
  "unit-h": { icon: "function-square", tile: "#e8f0fb", fg: "#2456ad", short: "Loops & Functions" },
  "unit-i": { icon: "bug", tile: "#ffece7", fg: "#d0361c", short: "Debugging" },
  "unit-j": { icon: "factory", tile: "#e8f5ee", fg: "#2ba152", short: "Missions" },
  "unit-k": { icon: "orbit", tile: "#eef2ff", fg: "#4f46e5", short: "Coordinated Motion" },
  "unit-l": { icon: "layers", tile: "#ecfdf5", fg: "#047857", short: "Collections & Loops" },
  "unit-m": { icon: "split", tile: "#fdf2f8", fg: "#be185d", short: "Decisions & Functions" },
  "unit-n": { icon: "bookmark", tile: "#fff7ed", fg: "#c2410c", short: "Pose Memory" },
  "unit-p": { icon: "warehouse", tile: "#f0fdfa", fg: "#0f766e", short: "Autonomy Missions" }
};

const FALLBACK_META = { icon: "box", tile: "#f1f4f8", fg: "#56677f", short: "Unit" };

/* Accepts a unit object (preferred — catalog-provided unit.meta wins) or a
   bare unit id string (legacy call sites / unit not loaded yet). */
export function unitMeta(unitOrId) {
  const unit = unitOrId && typeof unitOrId === "object" ? unitOrId : null;
  if (unit && unit.meta && typeof unit.meta === "object") {
    return { ...FALLBACK_META, ...(UNIT_META[unit.id] || {}), ...unit.meta };
  }
  const id = unit ? unit.id : unitOrId;
  return UNIT_META[id] || FALLBACK_META;
}

export function unitNumber(unit) {
  return Number(unit && unit.order) || 0;
}

export function unitShortTitle(unit) {
  if (unit && unit.meta && typeof unit.meta.short === "string" && unit.meta.short) {
    return unit.meta.short;
  }
  const meta = UNIT_META[unit && unit.id];
  if (meta) return meta.short;
  return String(unit && unit.title || "Unit").replace(/^Unit [A-Z] - /, "");
}

/* ------------------------------------------------------------------ */
/* XP + levels (derived, deterministic)                                 */
/* ------------------------------------------------------------------ */

export function xpForChallenge(challenge) {
  const difficulty = Math.max(1, Math.min(5, Number(challenge && challenge.difficulty) || 1));
  return 30 + difficulty * 10;
}

const XP_PER_LEVEL = 300;

export function computeXp(progress, challenges) {
  const completed = (progress && progress.completedChallenges) || {};
  const byId = new Map((challenges || []).map((challenge) => [challenge.id, challenge]));
  let xp = 0;
  for (const [id, record] of Object.entries(completed)) {
    const challenge = byId.get(id);
    if (!challenge) continue;
    xp += xpForChallenge(challenge);
    if ((record && record.bestScore) >= 95) {
      xp += 10; // perfection bonus
    }
  }
  const mastery = (progress && progress.skillMastery) || {};
  for (const score of Object.values(mastery)) {
    if (Number(score) >= 90) xp += 15; // mastered-skill bonus
  }
  return xp;
}

export function levelForXp(xp) {
  return Math.floor(Math.max(0, Number(xp) || 0) / XP_PER_LEVEL) + 1;
}

export function formatXp(xp) {
  return Number(xp || 0).toLocaleString("en-US");
}

/* ------------------------------------------------------------------ */
/* Practice streak (additive storage key, per profile)                  */
/* ------------------------------------------------------------------ */

export const STREAK_KEY = "robotscoolSkills.arcade.v1";

/* Single change listener so the optional cloud sync engine can observe streak
   writes. Streaks are persisted directly here (not through the progress store
   adapter), so this is the only reliable choke point. No-op for guests. */
let onStreaksChanged = null;
export function setStreaksChangedListener(fn) {
  onStreaksChanged = typeof fn === "function" ? fn : null;
}

function readStreaks() {
  try {
    const raw = window.localStorage.getItem(STREAK_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeStreaks(data) {
  try {
    window.localStorage.setItem(STREAK_KEY, JSON.stringify(data));
  } catch {
    /* storage may be unavailable; streaks are cosmetic */
  }
  if (onStreaksChanged) {
    try {
      onStreaksChanged();
    } catch (error) {
      console.warn("Skills streak listener failed:", error);
    }
  }
}

/* Raw streak record for a profile ({ streak, lastDay }) — used to build cloud
   push payloads without applying the day-gap decay that getStreak() does. */
export function readStreakFor(profileId) {
  if (!profileId) return null;
  const entry = readStreaks()[profileId];
  if (!entry || typeof entry !== "object") return null;
  return { streak: Number(entry.streak) || 0, lastDay: entry.lastDay || null };
}

/* Merge an authoritative streak record into local storage (used when a cloud
   pull produces a reconciled streak). Skips the write when unchanged. */
export function writeStreakFor(profileId, record) {
  if (!profileId || !record) return;
  const all = readStreaks();
  const next = { streak: Number(record.streak) || 0, lastDay: record.lastDay || null };
  const current = all[profileId];
  if (current && current.streak === next.streak && current.lastDay === next.lastDay) return;
  all[profileId] = next;
  writeStreaks(all);
}

/* Drop a profile's streak entry (called when a profile is deleted so no
   orphan streak data lingers or syncs). */
export function removeStreak(profileId) {
  if (!profileId) return;
  const all = readStreaks();
  if (!(profileId in all)) return;
  delete all[profileId];
  writeStreaks(all);
}

function dayStamp(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function daysBetween(fromStamp, toStamp) {
  const from = new Date(`${fromStamp}T00:00:00`);
  const to = new Date(`${toStamp}T00:00:00`);
  return Math.round((to - from) / 86400000);
}

export function getStreak(profileId) {
  if (!profileId) return 0;
  const entry = readStreaks()[profileId];
  if (!entry || !entry.lastDay) return 0;
  const gap = daysBetween(entry.lastDay, dayStamp());
  if (gap > 1) return 0; // streak broken (grace: yesterday still counts)
  return Number(entry.streak) || 0;
}

/* Call whenever the student does a graded check: extends or restarts the
   streak for today and returns the current value. */
export function touchStreak(profileId) {
  if (!profileId) return 0;
  const all = readStreaks();
  const today = dayStamp();
  const entry = all[profileId] || { streak: 0, lastDay: null };
  if (entry.lastDay === today) {
    // already counted today
  } else if (entry.lastDay && daysBetween(entry.lastDay, today) === 1) {
    entry.streak = (Number(entry.streak) || 0) + 1;
    entry.lastDay = today;
  } else {
    entry.streak = 1;
    entry.lastDay = today;
  }
  all[profileId] = entry;
  writeStreaks(all);
  return entry.streak;
}

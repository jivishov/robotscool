const PREFIX = "robotscool.skills.forge";

function normalizedRevision(revision) {
  const value = Number(revision);
  return Number.isInteger(value) && value >= 1 ? Math.min(value, 1000000) : 1;
}

function key(missionId, revision) {
  const safeId = String(missionId).replace(/[^A-Za-z0-9_-]/g, "").slice(0, 96);
  return `${PREFIX}.${safeId}.${normalizedRevision(revision)}`;
}

function empty(missionId, revision) {
  return {
    schemaVersion: "mission-forge.progress.v1",
    missionId,
    revision: normalizedRevision(revision),
    attempts: 0,
    failedChecks: 0,
    hintsUsed: 0,
    completed: false,
    bestScore: 0,
    firstOpenedAt: new Date().toISOString(),
    lastAttemptAt: null,
    completedAt: null
  };
}

function boundedInteger(value, min, max, fallback) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(min, Math.min(max, Math.trunc(number))) : fallback;
}

function validTimestamp(value, fallback = null) {
  return typeof value === "string" && Number.isFinite(Date.parse(value)) ? value : fallback;
}

function normalizeStoredProgress(parsed, fallback) {
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return fallback;
  if (
    parsed.schemaVersion !== fallback.schemaVersion
    || parsed.missionId !== fallback.missionId
    || normalizedRevision(parsed.revision) !== fallback.revision
  ) {
    return fallback;
  }
  const completed = Boolean(parsed.completed);
  return {
    ...fallback,
    attempts: boundedInteger(parsed.attempts, 0, 1000000, 0),
    failedChecks: boundedInteger(parsed.failedChecks, 0, 1000000, 0),
    hintsUsed: boundedInteger(parsed.hintsUsed, 0, 1000000, 0),
    completed,
    bestScore: boundedInteger(parsed.bestScore, 0, 100, 0),
    firstOpenedAt: validTimestamp(parsed.firstOpenedAt, fallback.firstOpenedAt),
    lastAttemptAt: validTimestamp(parsed.lastAttemptAt),
    completedAt: completed ? validTimestamp(parsed.completedAt) : null
  };
}

function score(result) {
  if (Number.isFinite(result?.score)) return Math.max(0, Math.min(100, Math.round(result.score)));
  const tests = Array.isArray(result?.testResults) ? result.testResults : [];
  if (!tests.length) return result?.passed ? 100 : 0;
  return Math.round((tests.filter((item) => item?.passed === true).length / tests.length) * 100);
}

export const forgeProgressStore = {
  get(missionId, revision) {
    const fallback = empty(missionId, revision);
    try {
      const raw = localStorage.getItem(key(missionId, revision));
      if (!raw) return fallback;
      return normalizeStoredProgress(JSON.parse(raw), fallback);
    } catch {
      return fallback;
    }
  },

  recordAttempt(missionId, revision, result, meta = {}) {
    const current = this.get(missionId, revision);
    const passed = Boolean(result?.passed);
    const now = new Date().toISOString();
    const next = {
      ...current,
      attempts: Math.min(1000000, current.attempts + 1),
      failedChecks: Math.min(1000000, current.failedChecks + (passed ? 0 : 1)),
      hintsUsed: Math.max(current.hintsUsed, boundedInteger(meta.hintsUsed, 0, 1000000, 0)),
      completed: current.completed || passed,
      bestScore: Math.max(current.bestScore, score(result)),
      lastAttemptAt: now,
      completedAt: current.completedAt || (passed ? now : null)
    };
    try { localStorage.setItem(key(missionId, revision), JSON.stringify(next)); } catch { /* local progress is best effort */ }
    return next;
  },

  clear(missionId, revision) {
    try { localStorage.removeItem(key(missionId, revision)); } catch { /* no-op */ }
  }
};

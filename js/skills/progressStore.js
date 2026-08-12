import {
  challengeRevision,
  completionRevision,
  computeAllUnitProgress,
  countCurrentCompletions,
  countMasteredSkills,
  getRecommendedChallenge as recommendChallenge,
  listUpdatedChallenges,
  updateMastery
} from "./mastery.js";

export const STORAGE_KEY = "robotscoolSkills.v1";
const VERSION = "0.1.0";

export function createProgressStore(storage = defaultStorage()) {
  function read() {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (!raw) return emptyState();
      const parsed = JSON.parse(raw);
      return normalizeState(parsed);
    } catch {
      return emptyState();
    }
  }

  function write(state) {
    storage.setItem(STORAGE_KEY, JSON.stringify(normalizeState(state)));
  }

  function createProfile({ nickname, ageBand }) {
    const state = read();
    const safeNickname = String(nickname || "Demo Student").trim().slice(0, 32) || "Demo Student";
    const safeAgeBand = ["9-11", "12-15", "Parent/Teacher Demo"].includes(ageBand) ? ageBand : "Parent/Teacher Demo";
    const profile = {
      id: `profile_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      nickname: safeNickname,
      ageBand: safeAgeBand,
      createdAt: new Date().toISOString()
    };
    state.profiles.push(profile);
    state.activeProfileId = profile.id;
    state.progress[profile.id] = emptyProgress();
    write(state);
    return profile;
  }

  function getActiveProfile() {
    const state = read();
    return state.profiles.find((profile) => profile.id === state.activeProfileId) || null;
  }

  function setActiveProfile(profileId) {
    const state = read();
    if (!state.profiles.some((profile) => profile.id === profileId)) {
      return false;
    }
    state.activeProfileId = profileId;
    write(state);
    return true;
  }

  function getProgress(profileId = read().activeProfileId) {
    const state = read();
    if (!profileId) return null;
    if (!state.progress[profileId]) {
      state.progress[profileId] = emptyProgress();
      write(state);
    }
    return state.progress[profileId];
  }

  function recordAttempt(profileId, challenge, result, meta = {}) {
    const state = read();
    const profileProgress = state.progress[profileId] || emptyProgress();
    const challengeId = typeof challenge === "string" ? challenge : challenge.id;
    const challengeSkillIds = Array.isArray(challenge.skillIds) ? challenge.skillIds : [];
    const attempts = profileProgress.challengeAttempts[challengeId] || [];
    const failedAttemptsBeforePass = result.passed
      ? attempts.filter((attempt) => !attempt.passed).length
      : 0;
    const attempt = {
      timestamp: new Date().toISOString(),
      passed: Boolean(result.passed),
      score: Number(result.score) || 0,
      hintsUsed: Number(meta.hintsUsed) || 0,
      failedAttemptsBeforePass,
      durationSeconds: Number(meta.durationSeconds) || Number(challenge.estimatedMinutes || 1) * 60
    };

    attempts.push(attempt);
    profileProgress.challengeAttempts[challengeId] = attempts;
    profileProgress.totalPracticeSeconds += attempt.durationSeconds;
    profileProgress.lastActiveAt = attempt.timestamp;

    if (attempt.passed) {
      const previous = profileProgress.completedChallenges[challengeId];
      // Legacy records default to revision 1; a fresh pass is always earned
      // against the challenge's current grading revision.
      profileProgress.completedChallenges[challengeId] = {
        completedAt: previous ? previous.completedAt : attempt.timestamp,
        bestScore: Math.max(previous ? previous.bestScore : 0, attempt.score),
        completedRevision: Math.max(
          previous ? completionRevision(previous) : 1,
          typeof challenge === "object" ? challengeRevision(challenge) : 1
        )
      };
    }

    for (const skillId of challengeSkillIds) {
      profileProgress.skillMastery[skillId] = updateMastery(profileProgress.skillMastery[skillId] || 0, attempt);
    }

    const mastered = countMasteredSkills(profileProgress.skillMastery);
    if (mastered >= 5 && !profileProgress.badges.includes("First 5 Skills")) {
      profileProgress.badges.push("First 5 Skills");
    }
    if (Object.keys(profileProgress.completedChallenges).length >= 10 && !profileProgress.badges.includes("10 Challenge Streak")) {
      profileProgress.badges.push("10 Challenge Streak");
    }

    state.progress[profileId] = profileProgress;
    write(state);
    return attempt;
  }

  function getDashboardStats(profileId, skillMap, challenges) {
    const state = read();
    const profile = state.profiles.find((item) => item.id === profileId) || null;
    const progress = state.progress[profileId] || emptyProgress();
    const attempts = Object.values(progress.challengeAttempts).flat();
    const completedIds = Object.keys(progress.completedChallenges);
    const recentCompleted = completedIds
      .map((id) => ({
        challenge: (challenges || []).find((item) => item.id === id),
        completedAt: progress.completedChallenges[id].completedAt,
        bestScore: progress.completedChallenges[id].bestScore
      }))
      .filter((item) => item.challenge)
      .sort((a, b) => String(b.completedAt).localeCompare(String(a.completedAt)))
      .slice(0, 6);
    const recommended = recommendChallenge(progress, skillMap, challenges);
    const updatedChallenges = listUpdatedChallenges(progress, challenges);

    return {
      profile,
      attemptedCount: attempts.length,
      // completedCount only counts completions earned on the current grading
      // revision; updatedCount is how many older completions need a replay.
      completedCount: countCurrentCompletions(progress, challenges),
      updatedCount: updatedChallenges.length,
      updatedChallenges,
      masteredSkills: countMasteredSkills(progress.skillMastery),
      totalPracticeMinutes: Math.round((progress.totalPracticeSeconds || 0) / 60),
      unitProgress: computeAllUnitProgress(skillMap, progress.skillMastery),
      recentCompleted,
      recommended,
      badges: progress.badges || [],
      progress
    };
  }

  function getRecommendedChallenge(profileId, skillMap, challenges) {
    return recommendChallenge(getProgress(profileId) || emptyProgress(), skillMap, challenges);
  }

  function exportProgress() {
    return JSON.stringify(read(), null, 2);
  }

  function deleteProfile(profileId) {
    const state = read();
    state.profiles = state.profiles.filter((profile) => profile.id !== profileId);
    delete state.progress[profileId];
    if (state.activeProfileId === profileId) {
      state.activeProfileId = state.profiles[0] ? state.profiles[0].id : null;
    }
    write(state);
  }

  function clearAllProgress() {
    storage.removeItem(STORAGE_KEY);
  }

  return {
    read,
    write,
    createProfile,
    getActiveProfile,
    setActiveProfile,
    getProgress,
    recordAttempt,
    getDashboardStats,
    getRecommendedChallenge,
    exportProgress,
    deleteProfile,
    clearAllProgress
  };
}

export const progressStore = createProgressStore();

function emptyState() {
  return {
    version: VERSION,
    activeProfileId: null,
    profiles: [],
    progress: {}
  };
}

function emptyProgress() {
  return {
    challengeAttempts: {},
    completedChallenges: {},
    skillMastery: {},
    badges: [],
    lastActiveAt: null,
    totalPracticeSeconds: 0
  };
}

function normalizeState(state) {
  const next = state && typeof state === "object" ? state : emptyState();
  return {
    version: VERSION,
    activeProfileId: next.activeProfileId || null,
    profiles: Array.isArray(next.profiles) ? next.profiles : [],
    progress: next.progress && typeof next.progress === "object" ? next.progress : {}
  };
}

function defaultStorage() {
  if (typeof window !== "undefined" && window.localStorage) {
    return window.localStorage;
  }
  const memory = new Map();
  return {
    getItem(key) {
      return memory.has(key) ? memory.get(key) : null;
    },
    setItem(key, value) {
      memory.set(key, String(value));
    },
    removeItem(key) {
      memory.delete(key);
    }
  };
}

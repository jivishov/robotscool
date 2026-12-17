export function updateMastery(current, attempt) {
  let gain = 0;
  if (attempt && attempt.passed) {
    gain += 18;
    if ((attempt.hintsUsed || 0) === 0) gain += 7;
    if ((attempt.failedAttemptsBeforePass || 0) === 0) gain += 5;
    if ((attempt.score || 0) >= 90) gain += 5;
  } else {
    gain -= 3;
  }
  return Math.max(0, Math.min(100, Math.round((Number(current) || 0) + gain)));
}

export function getSkillIndex(skillMap) {
  const index = new Map();
  for (const unit of skillMap.units || []) {
    for (const skill of unit.skills || []) {
      index.set(skill.id, { ...skill, unitId: unit.id });
    }
  }
  return index;
}

export function computeUnitProgress(unit, skillMastery = {}) {
  const skills = unit && Array.isArray(unit.skills) ? unit.skills : [];
  if (skills.length === 0) {
    return 0;
  }
  const total = skills.reduce((sum, skill) => sum + (Number(skillMastery[skill.id]) || 0), 0);
  return Math.round(total / skills.length);
}

export function computeAllUnitProgress(skillMap, skillMastery = {}) {
  return (skillMap.units || []).map((unit) => ({
    unitId: unit.id,
    title: unit.title,
    progress: computeUnitProgress(unit, skillMastery)
  }));
}

export function countMasteredSkills(skillMastery = {}) {
  return Object.values(skillMastery).filter((score) => Number(score) >= 90).length;
}

// ---- grading-revision awareness ----------------------------------------
// A completion is only "current" when it was earned against the challenge's
// present grading revision. Older completions are preserved (attempts,
// mastery, XP) but visibly require a replay.

export function completionRevision(record) {
  return record && Number.isInteger(record.completedRevision) && record.completedRevision >= 1
    ? record.completedRevision
    : 1;
}

export function challengeRevision(challenge) {
  return challenge && Number.isInteger(challenge.revision) && challenge.revision >= 1
    ? challenge.revision
    : 1;
}

export function isCompletionCurrent(record, challenge) {
  return Boolean(record) && completionRevision(record) >= challengeRevision(challenge);
}

// "new" (never passed), "complete" (passed on the current grading revision),
// or "updated" (passed earlier, but the grading contract has since tightened).
export function challengeCompletionState(progress, challenge) {
  const record = progress && progress.completedChallenges
    ? progress.completedChallenges[challenge.id]
    : null;
  if (!record) {
    return "new";
  }
  return isCompletionCurrent(record, challenge) ? "complete" : "updated";
}

export function countCurrentCompletions(progress, challenges) {
  return (challenges || []).filter((challenge) => challengeCompletionState(progress, challenge) === "complete").length;
}

export function listUpdatedChallenges(progress, challenges) {
  return (challenges || []).filter((challenge) => challengeCompletionState(progress, challenge) === "updated");
}

export function getRecommendedChallenge(progress, skillMap, challenges) {
  const safeProgress = progress || {};
  const mastery = safeProgress.skillMastery ? safeProgress.skillMastery : {};
  const byId = new Map((challenges || []).map((challenge) => [challenge.id, challenge]));
  const isCurrent = (challenge) => challengeCompletionState(safeProgress, challenge) === "complete";

  // Revised challenges the student already passed come first: their earlier
  // completion no longer matches the grading contract, so replaying them is
  // the highest-value next step.
  const updated = listUpdatedChallenges(safeProgress, challenges);
  if (updated.length > 0) {
    return updated[0];
  }

  for (const unit of skillMap.units || []) {
    const unitProgress = computeUnitProgress(unit, mastery);
    for (const skill of unit.skills || []) {
      const score = Number(mastery[skill.id]) || 0;
      const incomplete = (skill.challengeIds || []).map((id) => byId.get(id)).find((challenge) => challenge && !isCurrent(challenge));
      if (incomplete && (unitProgress < 90 || score < 90)) {
        return incomplete;
      }
    }
  }

  return (challenges || []).find((challenge) => !isCurrent(challenge)) || (challenges || [])[0] || null;
}

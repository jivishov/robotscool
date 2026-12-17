export function getHint(challenge, hintsUsed = 0) {
  const hints = Array.isArray(challenge && challenge.hints) ? challenge.hints : [];
  if (hints.length === 0) {
    return "Try one small change, then run again.";
  }
  return hints[Math.min(hints.length - 1, Math.max(0, hintsUsed))];
}

export function canShowSolution(challenge, attemptState = {}) {
  if (!challenge) {
    return false;
  }
  return Boolean(attemptState.completed || (attemptState.failedChecks || 0) >= 3);
}

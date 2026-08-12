const DEFAULTS = Object.freeze({
  serviceOrigin: "",
  requestTimeoutMs: 8000
});

function normalizeOrigin(value) {
  if (!value) return window.location.origin;
  const url = new URL(value, window.location.origin);
  if (!/^https?:$/.test(url.protocol) || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("Mission Forge service origin is invalid.");
  }
  return url.origin;
}

export function getMissionForgeConfig() {
  const provided = window.RobotScoolMissionForgeConfig || {};
  return Object.freeze({
    serviceOrigin: normalizeOrigin(provided.serviceOrigin || DEFAULTS.serviceOrigin),
    requestTimeoutMs: Math.max(1000, Math.min(20000, Number(provided.requestTimeoutMs) || DEFAULTS.requestTimeoutMs))
  });
}

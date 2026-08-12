/* Local Hackathon development uses the service on port 8787. Production must
 * replace the empty non-local value with the exact managed HTTPS origin, or
 * reverse-proxy /api/public on the RobotScool origin. */
const isLocalHackathonHost = ["localhost", "127.0.0.1"].includes(window.location.hostname);
window.RobotScoolMissionForgeConfig = Object.freeze({
  serviceOrigin: isLocalHackathonHost ? "http://localhost:8787" : "",
  requestTimeoutMs: 8000
});

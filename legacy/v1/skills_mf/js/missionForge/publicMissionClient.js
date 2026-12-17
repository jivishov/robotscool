import { getMissionForgeConfig } from "./config.js";
import { validatePublicMissionDto, validMissionLookup } from "./publicMissionSchema.js";

export class MissionLaunchError extends Error {
  constructor(code, message, retryable = false) {
    super(message);
    this.name = "MissionLaunchError";
    this.code = code;
    this.retryable = retryable;
  }
}

export async function fetchPublicMission(missionIdOrCode) {
  if (!validMissionLookup(missionIdOrCode)) throw new MissionLaunchError("INVALID_LINK", "This Mission Forge link is invalid.");
  const config = getMissionForgeConfig();
  const endpoint = new URL(`/api/public/missions/${encodeURIComponent(missionIdOrCode)}`, config.serviceOrigin);
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), config.requestTimeoutMs);
  try {
    const response = await fetch(endpoint, {
      method: "GET",
      mode: "cors",
      credentials: "omit",
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: controller.signal
    });
    if (response.status === 404) throw new MissionLaunchError("NOT_FOUND", "This forged mission could not be found.");
    if (response.status === 410) throw new MissionLaunchError("UNAVAILABLE", "This mission is unavailable because it did not remain verified.");
    if (!response.ok) throw new MissionLaunchError("API_ERROR", "Mission Forge could not provide this mission right now.", true);
    try {
      const contentType = response.headers.get("content-type") || "";
      if (!contentType.toLowerCase().includes("application/json")) throw new Error("Expected a JSON mission response.");
      return validatePublicMissionDto(await response.json());
    } catch {
      throw new MissionLaunchError("SCHEMA_MISMATCH", "This mission response did not match the verified RobotScool student contract.");
    }
  } catch (error) {
    if (error instanceof MissionLaunchError) throw error;
    if (error?.name === "AbortError") throw new MissionLaunchError("TIMEOUT", "Mission Forge took too long to respond.", true);
    throw new MissionLaunchError("UNREACHABLE", "The Mission Forge service could not be reached.", true);
  } finally {
    window.clearTimeout(timeout);
  }
}

import { fetchPublicMission, MissionLaunchError } from "./publicMissionClient.js";
import { adaptMissionToChallenge } from "./challengeAdapter.js";
import { validMissionLookup } from "./publicMissionSchema.js";

export function missionLookupFromLocation(locationObject = window.location) {
  const params = new URLSearchParams(locationObject.search);
  const mission = params.get("mission");
  return mission && validMissionLookup(mission) ? mission : mission ? "__invalid__" : null;
}

export async function loadMissionLaunch() {
  const lookup = missionLookupFromLocation();
  if (!lookup) return { requested: false, loading: false, mission: null, challenge: null, error: null };
  if (lookup === "__invalid__") {
    return { requested: true, loading: false, mission: null, challenge: null, error: new MissionLaunchError("INVALID_LINK", "This Mission Forge link is invalid.") };
  }
  try {
    const mission = await fetchPublicMission(lookup);
    return { requested: true, loading: false, mission, challenge: adaptMissionToChallenge(mission), error: null };
  } catch (error) {
    return { requested: true, loading: false, mission: null, challenge: null, error };
  }
}

export function catalogUrl() {
  const url = new URL(window.location.href);
  url.searchParams.delete("mission");
  url.hash = "#/dashboard";
  return url.toString();
}

export function leaveMissionForge() {
  window.location.assign(catalogUrl());
}

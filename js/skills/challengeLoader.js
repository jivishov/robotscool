import { validateChallengeData } from "./validators.js";

const DEFAULT_PATHS = {
  skillMap: "./data/skills/skill_map.json",
  challenges: "./data/skills/challenges.json"
};

let cache = null;

export async function loadSkillData(paths = DEFAULT_PATHS) {
  if (cache) {
    return cache;
  }
  const [skillMap, challenges] = await Promise.all([
    fetchJson(paths.skillMap || DEFAULT_PATHS.skillMap),
    fetchJson(paths.challenges || DEFAULT_PATHS.challenges)
  ]);
  const errors = validateChallengeData(skillMap, challenges);
  if (errors.length > 0) {
    throw new Error(`Skill data validation failed:\n${errors.slice(0, 12).join("\n")}`);
  }
  cache = { skillMap, challenges };
  return cache;
}

export function getChallengeById(challenges, id) {
  return (challenges || []).find((challenge) => challenge.id === id) || null;
}

export function getUnitById(skillMap, unitId) {
  return (skillMap.units || []).find((unit) => unit.id === unitId) || null;
}

export function getSkillById(skillMap, skillId) {
  for (const unit of skillMap.units || []) {
    const skill = (unit.skills || []).find((item) => item.id === skillId);
    if (skill) {
      return { ...skill, unitId: unit.id };
    }
  }
  return null;
}

async function fetchJson(path) {
  const response = await fetch(path, { cache: "no-cache" });
  if (!response.ok) {
    throw new Error(`Could not load ${path}: ${response.status}`);
  }
  return response.json();
}

import { CANONICAL_JOINTS, DEFAULT_JOINT_LIMITS, SERVO_TO_JOINT, normalizeJointName, toFiniteNumber } from "./armAdapter.js";
import { findForbiddenSourceMatches } from "./validators.js";

export const DEFAULT_LIMITS = {
  maxCommands: 50,
  maxSpeed: 80,
  maxDurationMs: 30000,
  jointLimits: DEFAULT_JOINT_LIMITS
};

export function validateSafety({ challenge, commandTrace, finalState, sourceText, staticFeatures, runStats } = {}) {
  const constraints = {
    ...DEFAULT_LIMITS,
    ...(challenge && challenge.constraints ? challenge.constraints : {})
  };
  const limits = {
    ...DEFAULT_JOINT_LIMITS,
    ...(constraints.jointLimits || {})
  };
  const trace = Array.isArray(commandTrace) ? commandTrace : [];
  const errors = [];

  if (constraints.allowRealRobot !== false) {
    errors.push("This challenge is simulator-only and cannot run a real robot.");
  }

  if (trace.some((command) => command.type === "forbidden" || command.type === "emergencyStop" || command.type === "realRobot")) {
    errors.push("This program uses a command that is not allowed in Skills mode.");
  }

  const sourceMatches = findForbiddenSourceMatches(sourceText);
  for (const match of sourceMatches) {
    errors.push(`Skills mode blocks ${match}.`);
  }

  const allowedApi = Array.isArray(challenge && challenge.allowedApi)
    ? new Set(challenge.allowedApi.map((name) => normalizeApiName(name)).filter(Boolean))
    : null;
  if (allowedApi && allowedApi.size > 0) {
    const disallowedCommand = trace.find((command) => !isCommandAllowed(command, allowedApi));
    if (disallowedCommand) {
      errors.push(`${labelApiName(commandApiName(disallowedCommand))} is not allowed in this challenge.`);
    }

    const disallowedSourceApi = findDisallowedSourceApi(sourceText, allowedApi, staticFeatures && staticFeatures.ast);
    if (disallowedSourceApi) {
      errors.push(`${labelApiName(disallowedSourceApi)} is not allowed in this challenge.`);
    }
  }

  const maxCommands = toFiniteNumber(constraints.maxCommands, DEFAULT_LIMITS.maxCommands);
  if (trace.length > maxCommands) {
    errors.push(`This challenge allows ${maxCommands} commands or fewer.`);
  }

  const maxSpeed = toFiniteNumber(constraints.maxSpeed, DEFAULT_LIMITS.maxSpeed);
  for (const command of trace) {
    const speed = command.speed;
    if (Number.isFinite(Number(speed)) && Number(speed) > maxSpeed) {
      errors.push(`Speed ${Math.round(Number(speed))} is too high. Keep speed at ${maxSpeed} or below.`);
      break;
    }
  }

  const durationMs = toFiniteNumber(runStats && runStats.durationMs, finalState && finalState.durationMs ? finalState.durationMs : 0);
  const maxDurationMs = toFiniteNumber(constraints.maxDurationMs, DEFAULT_LIMITS.maxDurationMs);
  if (durationMs > maxDurationMs) {
    errors.push(`This program runs too long for the challenge limit of ${Math.round(maxDurationMs / 1000)} seconds.`);
  }

  for (const command of trace) {
    if (command.type === "go_to_pose") {
      const badJoint = findPoseLimitViolation(command, limits);
      if (badJoint) {
        errors.push(badJoint);
        break;
      }
      continue;
    }
    if (command.type !== "move_joint" && command.type !== "smooth_move") {
      continue;
    }
    const joint = normalizeJointName(command.joint);
    const bounds = limits[joint] || DEFAULT_JOINT_LIMITS[joint] || [0, 180];
    const angle = command.type === "smooth_move" ? Number(command.to) : Number(command.angle);
    if (Number.isFinite(angle) && (angle < bounds[0] || angle > bounds[1])) {
      errors.push(`${joint} angle ${Math.round(angle)} is outside the safe range ${bounds[0]}..${bounds[1]}.`);
      break;
    }
  }

  const rawErrors = runStats && Array.isArray(runStats.errors) ? runStats.errors : [];
  for (const rawError of rawErrors) {
    if (rawError) {
      errors.push(String(rawError));
    }
  }

  return {
    passed: errors.length === 0,
    errors
  };
}

function isCommandAllowed(command, allowedApi) {
  if (!command || command.type === "forbidden") {
    return true;
  }
  // Commands produced by an allowed high-level call (move_arm, the gripper
  // helpers) carry the originating API in `via`. The source-text whitelist
  // still blocks direct calls to APIs that are not allowed.
  if (typeof command.via === "string" && allowedApi.has(normalizeApiName(command.via))) {
    return true;
  }
  const names = commandApiNames(command);
  if (names.length === 0) {
    return false;
  }
  return names.some((name) => allowedApi.has(name));
}

function commandApiNames(command) {
  const name = commandApiName(command);
  if (name !== "set_gripper") {
    return name ? [name] : [];
  }
  const value = String(command.value || "").toLowerCase();
  if (value === "open") {
    return ["set_gripper", "open_gripper"];
  }
  if (value === "closed" || value === "close") {
    return ["set_gripper", "close_gripper"];
  }
  return ["set_gripper"];
}

function commandApiName(command) {
  const type = String(command && command.type || "").trim();
  if (type === "home") return "home";
  if (type === "wait" || type === "delay") return "wait";
  if (type === "move_joint" || type === "servo") return "move_joint";
  if (type === "smooth_move" || type === "smoothMove") return "smooth_move";
  if (type === "set_gripper") return "set_gripper";
  if (type === "save_pose" || type === "savePose") return "save_pose";
  if (type === "go_to_pose" || type === "goPose") return "go_to_pose";
  return normalizeApiName(command && (command.command || command.type));
}

function findPoseLimitViolation(command, limits) {
  const angles = Array.isArray(command.angles) ? command.angles : [];
  for (let servo = 0; servo < CANONICAL_JOINTS.length; servo += 1) {
    const joint = SERVO_TO_JOINT[servo];
    const bounds = limits[joint] || DEFAULT_JOINT_LIMITS[joint] || [0, 180];
    const angle = Number(angles[servo]);
    if (Number.isFinite(angle) && (angle < bounds[0] || angle > bounds[1])) {
      return `${joint} angle ${Math.round(angle)} in pose "${command.name}" is outside the safe range ${bounds[0]}..${bounds[1]}.`;
    }
  }
  return null;
}

function findDisallowedSourceApi(sourceText, allowedApi, ast) {
  // AST call evidence is comment- and string-immune, so a commented-out
  // arm.<api>() line cannot fail a student. The raw-source regex stays as the
  // fallback for Blockly-generated source and worker-unavailable runs.
  if (ast && ast.ok === true && Array.isArray(ast.calls)) {
    for (const call of ast.calls) {
      const name = String((call && call.name) || "");
      if (!name.startsWith("arm.")) {
        continue;
      }
      const apiName = normalizeSourceApiName(name.slice("arm.".length));
      if (apiName && !allowedApi.has(apiName)) {
        return apiName;
      }
    }
    return null;
  }
  const source = String(sourceText || "");
  const apiPattern = /\barm\.([A-Za-z_][A-Za-z0-9_]*)\s*\(/g;
  let match;
  while ((match = apiPattern.exec(source))) {
    const apiName = normalizeSourceApiName(match[1]);
    if (apiName && !allowedApi.has(apiName)) {
      return apiName;
    }
  }
  return null;
}

function normalizeSourceApiName(name) {
  const normalized = normalizeApiName(name);
  if (normalized === "gripper_open") return "open_gripper";
  if (normalized === "gripper_close") return "close_gripper";
  return normalized;
}

function normalizeApiName(name) {
  const text = String(name || "").trim().replace(/[-\s]+/g, "_");
  if (text === "home_position") return "home";
  if (text === "delay") return "wait";
  return text;
}

function labelApiName(name) {
  return String(name || "That command").replace(/_/g, " ");
}

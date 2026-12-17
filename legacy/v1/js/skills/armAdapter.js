export const CANONICAL_JOINTS = ["base", "shoulder", "elbow", "wristPitch", "wristRoll", "gripper"];
export const SERVO_TO_JOINT = ["base", "shoulder", "elbow", "wristRoll", "wristPitch", "gripper"];
export const JOINT_TO_SERVO = {
  base: 0,
  shoulder: 1,
  elbow: 2,
  wristRoll: 3,
  wristPitch: 4,
  gripper: 5
};

export const JOINT_ALIASES = {
  base: "base",
  shoulder: "shoulder",
  elbow: "elbow",
  wrist: "wristPitch",
  wrist_pitch: "wristPitch",
  wristpitch: "wristPitch",
  wrist_tilt: "wristPitch",
  wristtilt: "wristPitch",
  wrist_roll: "wristRoll",
  wristroll: "wristRoll",
  wrist_rot: "wristRoll",
  wristrot: "wristRoll",
  claw: "gripper",
  hand: "gripper",
  gripper: "gripper"
};

export const HOME_POSE = {
  base: 90,
  shoulder: 90,
  elbow: 90,
  wristPitch: 90,
  wristRoll: 90,
  gripper: 90
};

export const DEFAULT_JOINT_LIMITS = {
  base: [0, 180],
  shoulder: [10, 170],
  elbow: [10, 170],
  wristPitch: [0, 180],
  wristRoll: [0, 180],
  gripper: [0, 180]
};

export const EXISTING_RUNNER_LIMITS = [
  [20, 130],
  [15, 165],
  [0, 180],
  [0, 180],
  [0, 180],
  [25, 130]
];

const PYTHON_JOINT_NAMES = {
  base: "base",
  shoulder: "shoulder",
  elbow: "elbow",
  wristPitch: "wrist_tilt",
  wristRoll: "wrist_rot",
  gripper: "gripper"
};

export function normalizeJointName(value) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return SERVO_TO_JOINT[Math.max(0, Math.min(5, Math.round(value)))] || null;
  }
  const key = String(value || "").trim().replace(/[-\s]+/g, "_").replace(/[^\w]/g, "").toLowerCase();
  return JOINT_ALIASES[key] || null;
}

export function cloneHomePose() {
  return { ...HOME_POSE };
}

export function poseToAngles(pose) {
  const source = pose && typeof pose === "object" ? pose : HOME_POSE;
  return [
    toFiniteNumber(source.base, HOME_POSE.base),
    toFiniteNumber(source.shoulder, HOME_POSE.shoulder),
    toFiniteNumber(source.elbow, HOME_POSE.elbow),
    toFiniteNumber(source.wristRoll, HOME_POSE.wristRoll),
    toFiniteNumber(source.wristPitch, HOME_POSE.wristPitch),
    toFiniteNumber(source.gripper, HOME_POSE.gripper)
  ];
}

export function anglesToPose(angles) {
  const values = Array.isArray(angles) ? angles : [];
  return {
    base: toFiniteNumber(values[0], HOME_POSE.base),
    shoulder: toFiniteNumber(values[1], HOME_POSE.shoulder),
    elbow: toFiniteNumber(values[2], HOME_POSE.elbow),
    wristRoll: toFiniteNumber(values[3], HOME_POSE.wristRoll),
    wristPitch: toFiniteNumber(values[4], HOME_POSE.wristPitch),
    gripper: toFiniteNumber(values[5], HOME_POSE.gripper)
  };
}

export function getPoseFromTest(test) {
  if (!test || typeof test !== "object") {
    return cloneHomePose();
  }
  if (test.pose === "home") {
    return cloneHomePose();
  }
  if (test.joints && typeof test.joints === "object") {
    return { ...cloneHomePose(), ...normalizeJointMap(test.joints) };
  }
  return cloneHomePose();
}

export function normalizeJointMap(map) {
  const normalized = {};
  for (const [key, value] of Object.entries(map || {})) {
    const joint = normalizeJointName(key);
    if (joint) {
      normalized[joint] = toFiniteNumber(value, HOME_POSE[joint]);
    }
  }
  return normalized;
}

export function normalizeCommands(rawCommands, options = {}) {
  const errors = [];
  const source = Array.isArray(rawCommands) ? rawCommands : [];
  const trace = [];
  let pose = cloneHomePose();
  let t = 0;

  source.forEach((command, index) => {
    const normalized = normalizeCommand(command, index, errors);
    if (!normalized) {
      return;
    }

    normalized.t = t;
    trace.push(normalized);
    pose = applyCommandToPose(pose, normalized);
    t += estimateCommandDuration(normalized);
  });

  const maxDurationMs = Number(options.maxDurationMs);
  return {
    commandTrace: trace,
    finalState: {
      joints: pose,
      angles: poseToAngles(pose),
      gripper: describeGripper(pose.gripper),
      durationMs: t
    },
    runStats: {
      commandCount: trace.length,
      durationMs: t,
      errors,
      exceededDuration: Number.isFinite(maxDurationMs) ? t > maxDurationMs : false
    },
    errors
  };
}

export function normalizeCommand(command, index = 0, errors = []) {
  if (!command || typeof command !== "object" || Array.isArray(command)) {
    errors.push(`Command ${index + 1} was not understood.`);
    return null;
  }

  const type = String(command.type || "").trim();
  if (type === "servo" || type === "move_joint") {
    const joint = normalizeJointName(command.joint ?? command.servo);
    if (!joint) {
      errors.push(`Command ${index + 1} used an unknown joint.`);
      return null;
    }
    const normalized = {
      type: "move_joint",
      joint,
      angle: toFiniteNumber(command.angle, HOME_POSE[joint]),
      speed: toFiniteNumber(command.speed, 50)
    };
    if (typeof command.via === "string" && command.via) {
      normalized.via = command.via;
    }
    return normalized;
  }

  if (type === "home" || type === "home_position") {
    return { type: "home" };
  }

  if (type === "delay" || type === "wait") {
    const seconds = type === "delay"
      ? toFiniteNumber(command.ms, 0) / 1000
      : toFiniteNumber(command.seconds ?? command.value, 0);
    return { type: "wait", seconds };
  }

  if (type === "smoothMove" || type === "smooth_move") {
    const joint = normalizeJointName(command.joint ?? command.servo);
    if (!joint) {
      errors.push(`Command ${index + 1} used an unknown smooth-move joint.`);
      return null;
    }
    return {
      type: "smooth_move",
      joint,
      from: toFiniteNumber(command.from, HOME_POSE[joint]),
      to: toFiniteNumber(command.to ?? command.angle, HOME_POSE[joint]),
      durationMs: toFiniteNumber(command.durationMs, 1000)
    };
  }

  if (type === "gripper_open" || type === "open_gripper") {
    return { type: "set_gripper", value: "open", speed: toFiniteNumber(command.speed, 55) };
  }

  if (type === "gripper_close" || type === "close_gripper") {
    return { type: "set_gripper", value: "closed", speed: toFiniteNumber(command.speed, 55) };
  }

  if (type === "set_gripper") {
    return {
      type: "set_gripper",
      value: command.value ?? command.angle ?? "open",
      speed: toFiniteNumber(command.speed, 55)
    };
  }

  if (type === "savePose" || type === "save_pose") {
    return {
      type: "save_pose",
      name: String(command.name || ""),
      angles: Array.isArray(command.angles) ? command.angles.map((value) => toFiniteNumber(value, 90)) : null
    };
  }

  if (type === "goPose" || type === "go_to_pose") {
    if (!Array.isArray(command.angles) || command.angles.length < 6) {
      errors.push(`Command ${index + 1} tried to go to a pose without resolved angles.`);
      return null;
    }
    return {
      type: "go_to_pose",
      name: String(command.name || ""),
      angles: command.angles.slice(0, 6).map((value) => toFiniteNumber(value, 90)),
      speed: toFiniteNumber(command.speed, 50)
    };
  }

  if (type === "loopForever" || type === "emergencyStop" || type === "realRobot") {
    return { type: "forbidden", command: type };
  }

  return { type: type || "unknown", command: type || "unknown" };
}

export function applyCommandToPose(currentPose, command) {
  const pose = { ...currentPose };
  if (!command) {
    return pose;
  }

  if (command.type === "home") {
    return cloneHomePose();
  }

  if (command.type === "move_joint") {
    pose[command.joint] = toFiniteNumber(command.angle, pose[command.joint]);
    return pose;
  }

  if (command.type === "smooth_move") {
    pose[command.joint] = toFiniteNumber(command.to, pose[command.joint]);
    return pose;
  }

  if (command.type === "go_to_pose") {
    return anglesToPose(command.angles);
  }

  if (command.type === "set_gripper") {
    if (typeof command.value === "string") {
      const lower = command.value.toLowerCase();
      pose.gripper = lower === "closed" || lower === "close" ? 120 : 50;
    } else {
      pose.gripper = toFiniteNumber(command.value, pose.gripper);
    }
  }

  return pose;
}

export function estimateCommandDuration(command) {
  if (!command) {
    return 0;
  }
  if (command.type === "wait") {
    return Math.max(0, Math.round(toFiniteNumber(command.seconds, 0) * 1000));
  }
  if (command.type === "smooth_move") {
    return Math.max(200, Math.round(toFiniteNumber(command.durationMs, 1000)));
  }
  if (command.type === "home") {
    return 1400;
  }
  if (command.type === "move_joint" || command.type === "set_gripper") {
    const speed = Math.max(1, Math.min(100, toFiniteNumber(command.speed, 50)));
    return Math.round(450 + (100 - speed) * 8);
  }
  if (command.type === "go_to_pose") {
    // One coordinated motion: all changed joints move together, so the pose
    // costs the same as a single joint move at its speed.
    const speed = Math.max(1, Math.min(100, toFiniteNumber(command.speed, 50)));
    return Math.round(450 + (100 - speed) * 8);
  }
  return 0;
}

export function describeGripper(angle) {
  const value = toFiniteNumber(angle, 90);
  if (value <= 70) {
    return "open";
  }
  if (value >= 105) {
    return "closed";
  }
  return "neutral";
}

export function commandsToPython(commands) {
  const normalized = normalizeCommands(commands).commandTrace;
  const lines = [];
  for (const command of normalized) {
    if (command.type === "home") {
      lines.push("arm.home()");
    } else if (command.type === "move_joint") {
      lines.push(`arm.move_joint(${JSON.stringify(PYTHON_JOINT_NAMES[command.joint] || command.joint)}, ${Math.round(command.angle)}, speed=${Math.round(command.speed || 50)})`);
    } else if (command.type === "wait") {
      lines.push(`arm.wait(${Number(command.seconds || 0).toFixed(2).replace(/0+$/, "").replace(/\.$/, "")})`);
    } else if (command.type === "smooth_move") {
      lines.push(`arm.smooth_move(${JSON.stringify(PYTHON_JOINT_NAMES[command.joint] || command.joint)}, ${Math.round(command.from)}, ${Math.round(command.to)}, seconds=${Math.max(0.2, (command.durationMs || 1000) / 1000)})`);
    } else if (command.type === "set_gripper") {
      if (command.value === "closed") {
        lines.push(`arm.close_gripper(speed=${Math.round(command.speed || 55)})`);
      } else if (command.value === "open") {
        lines.push(`arm.open_gripper(speed=${Math.round(command.speed || 55)})`);
      } else {
        lines.push(`arm.set_gripper(${Math.round(Number(command.value) || 90)}, speed=${Math.round(command.speed || 55)})`);
      }
    }
  }
  return lines.join("\n");
}

export function parsePythonLikeCommands(sourceText) {
  const commands = [];
  const lines = String(sourceText || "").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }
    if (/^arm\.home\s*\(/.test(trimmed)) {
      commands.push({ type: "home" });
      continue;
    }
    if (/^arm\.wait\s*\(/.test(trimmed)) {
      commands.push({ type: "wait", seconds: firstNumber(trimmed, 0) });
      continue;
    }
    if (/^arm\.(open_gripper|gripper_open)\s*\(/.test(trimmed)) {
      commands.push({ type: "set_gripper", value: "open", speed: keywordNumber(trimmed, "speed", 55) });
      continue;
    }
    if (/^arm\.(close_gripper|gripper_close)\s*\(/.test(trimmed)) {
      commands.push({ type: "set_gripper", value: "closed", speed: keywordNumber(trimmed, "speed", 55) });
      continue;
    }
    if (/^arm\.set_gripper\s*\(/.test(trimmed)) {
      commands.push({ type: "set_gripper", value: firstNumber(trimmed, 90), speed: keywordNumber(trimmed, "speed", 55) });
      continue;
    }
    const move = /^arm\.move_joint\s*\(\s*["']?([^"',)]+)["']?\s*,\s*(-?\d+(?:\.\d+)?)/.exec(trimmed);
    if (move) {
      commands.push({
        type: "move_joint",
        joint: move[1],
        angle: Number(move[2]),
        speed: keywordNumber(trimmed, "speed", 50)
      });
    }
  }
  return commands;
}

function firstNumber(text, fallback) {
  const match = /(-?\d+(?:\.\d+)?)/.exec(String(text || ""));
  return match ? Number(match[1]) : fallback;
}

function keywordNumber(text, name, fallback) {
  const pattern = new RegExp(`${name}\\s*=\\s*(-?\\d+(?:\\.\\d+)?)`);
  const match = pattern.exec(String(text || ""));
  return match ? Number(match[1]) : fallback;
}

export function toFiniteNumber(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

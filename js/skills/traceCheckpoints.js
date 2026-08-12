// Ordered, pose-aware mission checkpoints.
//
// The full normalized trace is replayed from the home pose. Commands that do
// not match the current checkpoint still update the cumulative pose, so a
// checkpoint only passes when its event happens in order AND the robot is in
// the required pose immediately after that event. This is what makes
// "grip while at the pickup pose" enforceable: motion between reaching the
// pose and gripping invalidates the cumulative pose even though the ordered
// subsequence would still match.

import {
  applyCommandToPose,
  cloneHomePose,
  describeGripper,
  normalizeJointName,
  toFiniteNumber
} from "./armAdapter.js";

export const CHECKPOINT_EVENT_COMMANDS = new Set([
  "move_joint",
  "set_gripper",
  "wait",
  "smooth_move",
  "home",
  "save_pose",
  "go_to_pose"
]);

const DEFAULT_EVENT_TOLERANCE = 6;
const DEFAULT_POSE_TOLERANCE = 8;

export function evaluateTraceCheckpoints(test, trace) {
  const checkpoints = Array.isArray(test.checkpoints) ? test.checkpoints : [];
  const commands = Array.isArray(trace) ? trace : [];
  let pose = cloneHomePose();
  let cursor = 0;

  for (let index = 0; index < checkpoints.length; index += 1) {
    const checkpoint = checkpoints[index] || {};
    let matched = false;
    while (cursor < commands.length) {
      const command = commands[cursor];
      pose = applyCommandToPose(pose, command);
      cursor += 1;
      if (eventMatches(checkpoint.event, command) && poseSatisfied(checkpoint, pose)) {
        matched = true;
        break;
      }
    }
    if (!matched) {
      return {
        name: "Mission checkpoints",
        passed: false,
        message: failureMessage(checkpoint, index)
      };
    }
  }

  return {
    name: "Mission checkpoints",
    passed: true,
    message: "Every mission checkpoint was reached in order."
  };
}

function eventMatches(event, command) {
  if (!event || typeof event !== "object" || !command) {
    return false;
  }
  const wanted = String(event.command || "");
  const actual = String(command.type || "");

  if (wanted === "move_joint") {
    if (actual !== "move_joint") return false;
    if (event.joint !== undefined && normalizeJointName(event.joint) !== command.joint) return false;
    if (event.angle !== undefined) {
      const tolerance = toFiniteNumber(event.tolerance, DEFAULT_EVENT_TOLERANCE);
      if (Math.abs(toFiniteNumber(command.angle, 0) - toFiniteNumber(event.angle, 0)) > tolerance) return false;
    }
    return true;
  }

  if (wanted === "set_gripper") {
    // Blockly traces carry set_gripper commands; the Python worker routes the
    // same actions through move_joint on the gripper joint. Match both forms.
    let actualValue = null;
    if (actual === "set_gripper") {
      actualValue = typeof command.value === "string"
        ? command.value.toLowerCase()
        : describeGripper(command.value);
    } else if (actual === "move_joint" && command.joint === "gripper") {
      actualValue = describeGripper(command.angle);
    } else {
      return false;
    }
    if (event.value !== undefined) {
      const expected = String(event.value).toLowerCase();
      if (actualValue !== expected && !(expected === "closed" && actualValue === "close")) return false;
    }
    return true;
  }

  if (wanted === "wait") {
    if (actual !== "wait") return false;
    return toFiniteNumber(command.seconds, 0) >= toFiniteNumber(event.minSeconds, 0);
  }

  if (wanted === "smooth_move") {
    if (actual !== "smooth_move") return false;
    if (event.joint !== undefined && normalizeJointName(event.joint) !== command.joint) return false;
    if (event.to !== undefined) {
      const tolerance = toFiniteNumber(event.tolerance, DEFAULT_EVENT_TOLERANCE);
      if (Math.abs(toFiniteNumber(command.to, 0) - toFiniteNumber(event.to, 0)) > tolerance) return false;
    }
    return toFiniteNumber(command.durationMs, 0) >= toFiniteNumber(event.minDurationMs, 0);
  }

  if (wanted === "home") {
    return actual === "home";
  }

  if (wanted === "save_pose" || wanted === "go_to_pose") {
    if (actual !== wanted) return false;
    if (event.name !== undefined && String(command.name || "") !== String(event.name)) return false;
    return true;
  }

  return false;
}

function poseSatisfied(checkpoint, pose) {
  const required = checkpoint && checkpoint.pose;
  if (!required || typeof required !== "object") {
    return true;
  }
  const tolerance = toFiniteNumber(checkpoint.tolerance, DEFAULT_POSE_TOLERANCE);
  for (const [jointName, target] of Object.entries(required)) {
    const joint = normalizeJointName(jointName);
    if (!joint) {
      return false;
    }
    if (Math.abs(toFiniteNumber(pose[joint], 0) - toFiniteNumber(target, 0)) > tolerance) {
      return false;
    }
  }
  return true;
}

function failureMessage(checkpoint, index) {
  const label = checkpoint.label ? `${checkpoint.label}` : `Checkpoint ${index + 1}`;
  const action = describeEvent(checkpoint.event);
  const atPose = describeRequiredPose(checkpoint.pose);
  return `${label} is not complete yet: ${action}${atPose}.`;
}

/* Spell out the required pose ("while the arm is at base 60 and shoulder 125")
   so students know exactly which joints to fix instead of guessing what
   "the required position" means. */
function describeRequiredPose(pose) {
  if (!pose || typeof pose !== "object") {
    return "";
  }
  const parts = [];
  for (const [jointName, target] of Object.entries(pose)) {
    const joint = normalizeJointName(jointName);
    if (joint) {
      parts.push(`${labelJoint(joint)} ${Math.round(toFiniteNumber(target, 0))}`);
    }
  }
  if (parts.length === 0) {
    return " while the arm is at the required position";
  }
  const listed = parts.length === 1
    ? parts[0]
    : `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
  return ` while the arm is at ${listed}`;
}

function describeEvent(event) {
  if (!event || typeof event !== "object") {
    return "finish the required step";
  }
  const command = String(event.command || "");
  if (command === "set_gripper") {
    const value = String(event.value || "").toLowerCase();
    if (value === "open") return "open the gripper";
    if (value === "closed") return "close the gripper";
    return "use the gripper";
  }
  if (command === "move_joint") {
    const joint = event.joint !== undefined ? normalizeJointName(event.joint) || "joint" : "joint";
    return event.angle !== undefined
      ? `move the ${labelJoint(joint)} near ${Math.round(toFiniteNumber(event.angle, 0))} degrees`
      : `move the ${labelJoint(joint)}`;
  }
  if (command === "wait") {
    const seconds = toFiniteNumber(event.minSeconds, 0);
    return seconds > 0 ? `wait at least ${seconds} seconds` : "add a wait";
  }
  if (command === "smooth_move") {
    const ms = toFiniteNumber(event.minDurationMs, 0);
    return ms > 0
      ? `use a smooth move lasting at least ${Math.round(ms / 100) / 10} seconds`
      : "use a smooth move";
  }
  if (command === "home") {
    return "return to the home pose";
  }
  if (command === "save_pose") {
    return event.name ? `save the pose named ${event.name}` : "save a pose";
  }
  if (command === "go_to_pose") {
    return event.name ? `go to the pose named ${event.name}` : "go to a saved pose";
  }
  return "finish the required step";
}

function labelJoint(joint) {
  return String(joint || "joint").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase();
}

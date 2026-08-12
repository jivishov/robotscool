export const DEFAULT_FORGE_ROBOT_MODEL_ID = "so101_follower";
export const CLASSIC_FORGE_ROBOT_MODEL_ID = "robotscool-arm-v1";
export const FORGE_ROBOT_MODEL_IDS = Object.freeze(["so101_follower", "lekiwi_sim"]);
export const READABLE_FORGE_ROBOT_MODEL_IDS = Object.freeze([
  CLASSIC_FORGE_ROBOT_MODEL_ID,
  ...FORGE_ROBOT_MODEL_IDS
]);

const degreeJoint = (id, label, min, max, home = 0) => Object.freeze({
  id,
  label,
  type: "revolute",
  unit: "deg",
  min,
  max,
  home
});

const gripperJoint = Object.freeze({
  id: "gripper",
  label: "Gripper",
  type: "gripper",
  unit: "percent",
  min: 0,
  max: 100,
  home: 85,
  open: 20,
  close: 85
});

const ROBOT_VISUALS = Object.freeze({
  so101_follower: Object.freeze({
    id: "so101_follower",
    name: "SO-101 Follower",
    shortName: "SO-101 Follower",
    joints: Object.freeze([
      degreeJoint("shoulder_pan", "Shoulder Pan", -90, 90),
      degreeJoint("shoulder_lift", "Shoulder Lift", -90, 90, -90),
      degreeJoint("elbow_flex", "Elbow Flex", -120, 120, 85),
      degreeJoint("wrist_flex", "Wrist Flex", -90, 90, 72),
      degreeJoint("wrist_roll", "Wrist Roll", -180, 180, 88),
      gripperJoint
    ])
  }),
  lekiwi_sim: Object.freeze({
    id: "lekiwi_sim",
    name: "LeKiwi Mobile Manipulator",
    shortName: "LeKiwi",
    joints: Object.freeze([
      degreeJoint("shoulder_pan", "Arm Pan", -90, 90),
      degreeJoint("shoulder_lift", "Shoulder Lift", -90, 90),
      degreeJoint("elbow_flex", "Elbow Flex", -120, 120),
      degreeJoint("wrist_flex", "Wrist Flex", -90, 90),
      degreeJoint("wrist_roll", "Wrist Roll", -90, 90),
      Object.freeze({ ...gripperJoint, home: 50 })
    ])
  })
});

const CANONICAL_HOME = Object.freeze([90, 90, 90, 90, 90, 90]);

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function canonicalAngle(angles, index) {
  const value = Number(Array.isArray(angles) ? angles[index] : undefined);
  return Number.isFinite(value) ? value : CANONICAL_HOME[index];
}

function manifestJoint(manifest, id) {
  return manifest.joints.find((joint) => joint.id === id);
}

function centeredJoint(manifest, id, canonicalValue) {
  const joint = manifestJoint(manifest, id);
  const value = canonicalValue - 90;
  return clamp(value, Number(joint?.min) || -180, Number(joint?.max) || 180);
}

function visualGripper(manifest, canonicalValue) {
  const joint = manifestJoint(manifest, "gripper");
  const open = Number(joint?.open) || 20;
  const close = Number(joint?.close) || 85;
  const ratio = (canonicalValue - 50) / 70;
  return clamp(open + (close - open) * ratio, Number(joint?.min) || 0, Number(joint?.max) || 100);
}

export function isForgeRobotModelId(value) {
  return FORGE_ROBOT_MODEL_IDS.includes(value);
}

/* Advanced mesh-backed models are an authenticated-session benefit. Keep the
   access decision beside the robot catalog so every renderer applies the same
   fallback instead of scattering model-id checks through the UI. */
export function robotModelForAccess(requestedRobotModelId, signedIn) {
  return signedIn && isForgeRobotModelId(requestedRobotModelId)
    ? requestedRobotModelId
    : CLASSIC_FORGE_ROBOT_MODEL_ID;
}

export function getForgeRobotVisual(robotModelId) {
  return ROBOT_VISUALS[robotModelId] || ROBOT_VISUALS[DEFAULT_FORGE_ROBOT_MODEL_ID];
}

export function forgeRobotLabel(robotModelId) {
  if (robotModelId === CLASSIC_FORGE_ROBOT_MODEL_ID) return "Classic RobotScool Arm";
  return getForgeRobotVisual(robotModelId).name;
}

export function canonicalPoseToRobotState(robotModelId, angles) {
  const manifest = getForgeRobotVisual(robotModelId);
  const joints = {
    shoulder_pan: centeredJoint(manifest, "shoulder_pan", canonicalAngle(angles, 0)),
    shoulder_lift: centeredJoint(manifest, "shoulder_lift", canonicalAngle(angles, 1)),
    elbow_flex: centeredJoint(manifest, "elbow_flex", canonicalAngle(angles, 2)),
    wrist_roll: centeredJoint(manifest, "wrist_roll", canonicalAngle(angles, 3)),
    wrist_flex: centeredJoint(manifest, "wrist_flex", canonicalAngle(angles, 4)),
    gripper: visualGripper(manifest, canonicalAngle(angles, 5))
  };
  return {
    robotId: manifest.id,
    mode: "simulate",
    joints,
    measuredJoints: { ...joints },
    mobileBase: { x: 0, y: 0, theta: 0 },
    stopped: false
  };
}

import { PAN_PIVOT_X, SO101_PACKED_BASE_Z } from '../joints.js';

// Position-only inverse kinematics of the SO-101 MJCF in pad coordinates (metres).
// Link vectors and joint intervals are taken from the original, new-calibration model.
const TAU = Math.PI * 2;
const rad = (degrees) => (degrees * Math.PI) / 180;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const wrap = (a) => ((a + 3 * Math.PI) % TAU) - Math.PI;
const upper = Math.hypot(0.028, 0.11257);
const forearm = Math.hypot(0.1349, 0.0052);
const upperNeutral = Math.atan2(0.11257, 0.028);
const foreNeutral = Math.atan2(0.0052, 0.1349);
const pitchToPalm = 0.0611;
export const PALM_TO_TIP = 0.119;
const limits = [
  [-1.91986, 1.91986],
  [-1.74533, 1.74533],
  [-1.69, 1.69],
  [-1.65806, 1.65806],
  [-2.74385, 2.84121],
];
export const MOUNTS = {
  left: { position: [-0.26, -0.14, -SO101_PACKED_BASE_Z], yaw: 0.55 },
  right: { position: [0.26, -0.14, -SO101_PACKED_BASE_Z], yaw: Math.PI - 0.55 },
};

function forward({position:base, yaw}, angles, length, lateral) {
  const [pan, lift, elbowFlex, wristFlex] = angles;
  const azimuth = yaw - pan;
  const c = Math.cos(azimuth),
    s = Math.sin(azimuth);
  const x = base[0] + PAN_PIVOT_X * Math.cos(yaw);
  const y = base[1] + PAN_PIVOT_X * Math.sin(yaw);
  const inPlane = (r, z, lateral) => [
    x + c * r - s * lateral,
    y + s * r + c * lateral,
    z,
  ];
  const a = upperNeutral - lift;
  const b = foreNeutral - lift - elbowFlex;
  const g = -lift - elbowFlex - wristFlex;
  const r0 = 0.0303992,
    z0 = base[2] + 0.1166;
  const r1 = r0 + upper * Math.cos(a),
    z1 = z0 + upper * Math.sin(a);
  const r2 = r1 + forearm * Math.cos(b),
    z2 = z1 + forearm * Math.sin(b);
  const r3 = r2 + pitchToPalm * Math.cos(g),
    z3 = z2 + pitchToPalm * Math.sin(g);
  // MJCF link frames lie on one axial face. The collision capsule runs 18 mm
  // inboard of that face through the centre of the printed link.
  const linkLateral = -0.0182778 + 0.018;
  return {
    base: [...base],
    shoulder: inPlane(r0, z0, linkLateral),
    elbow: inPlane(r1, z1, linkLateral),
    wrist: inPlane(r2, z2, linkLateral),
    palm: inPlane(r3, z3, lateral),
    tip: inPlane(
      r3 + length * Math.cos(g),
      z3 + length * Math.sin(g),
      lateral,
    ),
  };
}

export function solveArm(side, target, pitchDegrees = -50) {
  return solveMounted(MOUNTS[side], target, pitchDegrees);
}

export function solveMounted(mount, target, pitchDegrees, length = PALM_TO_TIP, lateral = -0.0001778, wristReach = null) {
  const { position, yaw } = mount;
  const dx = target[0] - position[0] - PAN_PIVOT_X * Math.cos(yaw);
  const dy = target[1] - position[1] - PAN_PIVOT_X * Math.sin(yaw);
  const dist = Math.max(Math.hypot(dx, dy), 0.00018);
  const azimuth = Math.atan2(dy, dx) - Math.asin(lateral / dist);
  const pan = wrap(yaw - azimuth);
  const rho = Math.sqrt(dist * dist - lateral * lateral);
  const tool = pitchToPalm + length;
  if (wristReach !== null) {
    // At a high, distant handle, relax the pitch continuously before the
    // elbow straightens. The shoulder, wrist and tip form a triangle.
    const x = rho - 0.0303992;
    const z = target[2] - position[2] - 0.1166;
    const reach = Math.max(1e-6, Math.hypot(x, z));
    const cosine = (reach ** 2 + tool ** 2 - wristReach ** 2) / (2 * reach * tool);
    const minPitch = Math.atan2(z, x) - Math.acos(clamp(cosine, -1, 1));
    pitchDegrees = Math.max(pitchDegrees, minPitch * 180 / Math.PI);
  }
  let best = null;
  // The free wrist pitch usually holds at −50°. At the workspace boundary,
  // search adjacent pitches, projecting a trial into the documented joint limits.
  for (let step = 0; step <= 100; step++) {
    const g = rad(pitchDegrees + (step % 2 ? 1 : -1) * Math.ceil(step / 2));
    const x = rho - 0.0303992 - tool * Math.cos(g);
    const z = target[2] - position[2] - 0.1166 - tool * Math.sin(g);
    const cosElbow =
      (x * x + z * z - upper * upper - forearm * forearm) /
      (2 * upper * forearm);
    const bend = -Math.acos(clamp(cosElbow, -1, 1));
    const alpha =
      Math.atan2(z, x) -
      Math.atan2(forearm * Math.sin(bend), upper + forearm * Math.cos(bend));
    const lift = upperNeutral - alpha;
    const elbow = foreNeutral - alpha - bend - lift;
    const flex = -g - lift - elbow;
    // Roll rotates the flat jaw opening sideways to clear the pad.
    const angles = [pan, lift, elbow, flex, Math.PI / 2 + 0.04867].map((q, i) =>
      clamp(q, ...limits[i]),
    );
    const points = forward(mount, angles, length, lateral);
    const error = Math.hypot(...points.tip.map((v, i) => v - target[i]));
    if (!best || error < best.error) best = { angles, points, error };
    if (error < 0.00001) break;
  }
  return best;
}

// In the calibrated gripper frame local Z is the negative tool shaft and
// local X at neutral roll points horizontally across the arm. The swivel
// collet follows the residual guide angle; the motor follows its transverse
// projection within the actual SO-101 limits. Either flat face can grip.
export const NEUTRAL_ROLL = Math.PI / 2 + 0.04867;
export function shuttleWristRoll(side, tcp, normal, previous = NEUTRAL_ROLL, pitchDegrees = -50) {
  const { points } = solveArm(side, tcp, pitchDegrees);
  const z = points.palm.map((v,i) => (v - points.tip[i]) / PALM_TO_TIP);
  const xy = Math.hypot(z[0], z[1]);
  if (xy < 1e-8) return previous;
  const x = [z[1] / xy, -z[0] / xy, 0];
  const y = [-z[2]*x[1], z[2]*x[0], z[0]*x[1] - z[1]*x[0]];
  const axisDot = basis => normal.reduce((sum, v, i) => sum + v * basis[i], 0);
  const result = NEUTRAL_ROLL + Math.atan2(axisDot(y), axisDot(x));
  const feasible = [-2,-1,0,1,2].map(n => result + n * Math.PI)
    .filter(a => a >= limits[4][0] && a <= limits[4][1]);
  return feasible.reduce((best,a) => Math.abs(a-previous)<Math.abs(best-previous) ? a : best, feasible[0]);
}

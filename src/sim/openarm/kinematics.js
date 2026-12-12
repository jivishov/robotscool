// OpenArm 2.0 arm and pinch-gripper frames in mm, adapted from Enactic's
// openarm_description (Apache-2.0, see public/openarm/NOTICE.md).
import { Euler, Matrix4, Quaternion, Vector3 } from 'three';

const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), Z = new Vector3(0, 0, 1);
export const axes = [Y, X, Z, Y, Z, Y, X];
export const offsets = [[0,-62.5,0], [0,-60,0], [0,0,-66.25], [0,0,-153.75], [0,0,-95.5], [0,0,-120.5], [0,0,0]];
export const mount = { height: 228, depth: 370, halfWidth: 30 };
// The reference grasp frame is 138 mm down the flange. The flat part of
// the rubber pinch pads is 21 mm farther forward on the finger meshes.
export const jawLength = 138+21;
export const extension = 64;
const upper = 220, lower = 216;
const turn = (axis, radians) => new Quaternion().setFromAxisAngle(axis, radians);

// Solve in the right shoulder frame (X forward, Y inward, Z up). The left
// assembly mirrors this frame. A fixed elbow pole keeps the two arms apart.
export function solveArm(side, [x,y,z], extension = 0) {
  const tip = new Vector3(mount.depth-z, mount.halfWidth+122.5-side*x, y-mount.height);
  const forward = (extension ? new Vector3(.48,.71,-.56) : new Vector3(.53,.71,-.47)).normalize();
  const lateral = Z.clone().cross(forward).normalize();
  const back = forward.clone().negate();
  const up = lateral.clone().cross(back);
  const hand = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(up,lateral,back));
  // The +20.5 mm flange and -21.93 mm finger offset almost cancel.
  const wrist = tip.clone().addScaledVector(back, jawLength+extension).addScaledVector(up, 1.43);
  const span = wrist.length();
  const along = wrist.clone().normalize();
  const pole = new Vector3(0,-1,-.22);
  pole.addScaledVector(along,-pole.dot(along)).normalize();
  const distance = (upper**2 - lower**2 + span**2) / (2*span);
  const elbow = along.multiplyScalar(distance).addScaledVector(pole, Math.sqrt(Math.max(0,upper**2-distance**2)));
  const a = -Math.atan2(elbow.x,-elbow.z);
  const b = Math.asin(elbow.y/upper);
  const shoulder = turn(Y,a).multiply(turn(X,b));
  const forearm = wrist.sub(elbow).applyQuaternion(shoulder.clone().invert());
  const c = Math.atan2(forearm.y,forearm.x);
  const d = -Math.acos(Math.max(-1,Math.min(1,-forearm.z/lower)));
  const relative = shoulder.multiply(turn(Z,c)).multiply(turn(Y,d)).invert().multiply(hand);
  const euler = new Euler().setFromQuaternion(relative, 'ZYX');
  return [a,b,c,d,euler.z,euler.y,euler.x];
}

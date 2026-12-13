import { MathUtils, Matrix4, Quaternion, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { axes, solveChain } from '../openarm/kinematics.js';
import { group, cylinder, black, steel, material } from '../openarm/model.js';
import { grip, makeSkillsArm } from '../skills/arm.js';
import { PAN_PIVOT_X, SO101_PACKED_BASE_Z } from '../joints.js';

const X = new Vector3(1,0,0), Z = new Vector3(0,0,1);
const upright = new Quaternion().setFromAxisAngle(X,-Math.PI/2);
const rad = MathUtils.degToRad;
// These compact practice benches are calibrated to the SO-101 reach.
// Uniformly scale the OpenArm CAD, then solve the seven real axes for
// each measured tool frame. Keep all positions outside the rig in metres.
export const scale = .00074;
// Orient the mount so the ±110° base sweep fits in joint one's asymmetric
// range. The pinch is symmetric under a half turn, so choose the solution
// with the wrist near its neutral roll at pickup.
export const standYaw = rad(-80);
export const foot = 19;
export const pivot = ({position:[x,y,z],yaw}) =>
  [x + PAN_PIVOT_X*Math.cos(yaw),y + PAN_PIVOT_X*Math.sin(yaw),z + SO101_PACKED_BASE_Z];

export function chainPose(base,yaw,point,azimuth,elevation,roll=0) {
  const mount=yaw+standYaw;
  const a=azimuth-mount, c=Math.cos(a), s=Math.sin(a);
  const tangent=new Vector3(-s,c,0);
  const back=new Vector3(-c*Math.cos(elevation),-s*Math.cos(elevation),-Math.sin(elevation));
  const outward=tangent.clone().cross(back);
  const hand=upright.clone().invert()
    .multiply(new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(outward,tangent,back)))
    .multiply(new Quaternion().setFromAxisAngle(Z,roll+Math.PI));
  const tip=new Vector3(...point).sub(new Vector3(...base)).applyAxisAngle(Z,-mount).divideScalar(scale);
  tip.z-=foot;
  tip.applyQuaternion(upright.clone().invert());
  tip.y+=122.5;
  const wrist=tip.sub(grip.clone().applyQuaternion(hand));
  // Sweep the elbow up and away from the part. The pole follows base pan.
  return solveChain(wrist,hand,new Vector3(s*.65,-1,-c*.65));
}

export async function openArmLibrary() {
  return (await new GLTFLoader().loadAsync(import.meta.env.BASE_URL+'openarm/arm.glb')).scene;
}

export function makeFollower(parent,library,color,software,prepare=true) {
  const frame=group(parent);
  frame.userData.layer='arm';
  frame.scale.setScalar(scale);
  const accent=material(color,.28,.35);
  const {root,joints,fingers,tool}=makeSkillsArm(frame,library.clone(true),accent,accent,software,prepare);
  root.position.z=foot;
  root.quaternion.copy(upright);
  cylinder(frame,black,53,15,0,0,7.5).rotation.x=Math.PI/2;
  cylinder(frame,accent,51,5,0,0,16).rotation.x=Math.PI/2;
  cylinder(frame,steel,43,9,0,0,20).rotation.x=Math.PI/2;
  function aim(base,yaw,point,azimuth,elevation,roll,opening) {
    frame.position.set(...base);
    frame.rotation.z=yaw+standYaw;
    const angles=chainPose(base,yaw,point,azimuth,elevation,roll);
    joints.forEach((joint,i)=>joint.quaternion.setFromAxisAngle(axes[i],angles[i]));
    const angle=Math.asin(MathUtils.clamp(opening/(182*scale),0,.55));
    fingers[0].rotation.x=angle;
    fingers[1].rotation.x=-angle;
  }
  return {root:frame,aim,tool};
}

function aperture(angle) {
  return MathUtils.clamp(.0158+angle*.0011,0,.076);
}

export function trackPose(device,base,yaw,{joints:j,tip},held,clamp=false) {
  const heading=yaw-rad(j.base);
  const width=held ? .032 : aperture(j.gripper);
  const target=held || tip;
  if (clamp) device.set(target,width,heading+Math.PI/2);
  else device.aim(base,yaw,target,heading,-rad(j.shoulder+j.elbow+j.wrist),rad(j.roll-90),width);
}

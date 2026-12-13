import { createSO101 } from '../robots/so101.js';
import { PAN_PIVOT_X, SO101_PACKED_BASE_Z } from '../joints.js';
import { NEUTRAL_ROLL } from '../suturing/arm-model.js';
import { Float32BufferAttribute, MathUtils, Quaternion, Vector3 } from 'three';
import { axes, offsets, jawLength } from '../openarm/kinematics.js';
import { group, box, black, steel, rubber, cylinder, hose } from '../openarm/model.js';

const rad = MathUtils.degToRad;
const up = new Vector3(0,0,1);
const pedestal = 110;
export const grip = new Vector3(-1.43, 0, -jawLength);

// The shoulder unit normally mounts horizontally to a torso. Stand it
// upright on the bench and keep all seven OpenArm joint frames in mm.
const upright = new Quaternion().setFromAxisAngle(axes[6], -Math.PI/2);
function jointAngles({shoulder=0, elbow=0, wrist=0, turn=0}, lift) {
  return [-90-turn, -70-shoulder-lift, 55, -85-elbow, -25, -40, 41-wrist].map(rad);
}

export function graspFrame(pose, lift=0) {
  const rotation = upright.clone();
  const position = new Vector3(0, 0, pedestal);
  jointAngles(pose, lift).forEach((angle, i) => {
    position.add(new Vector3(...offsets[i]).applyQuaternion(rotation));
    rotation.multiply(new Quaternion().setFromAxisAngle(axes[i],angle));
  });
  position.add(grip.clone().applyQuaternion(rotation));
  return {position, rotation};
}

// Align the printed zero with the centre of the finger pads, not the
// upper arm. The gripper's off-axis motor shifts the grasp line.
const home = graspFrame({});
const calibration = -Math.atan2(home.position.y, home.position.x);
const mount = new Quaternion().setFromAxisAngle(up, calibration);
export const reach = home.position.clone().applyQuaternion(mount);
export const hand = mount.clone().multiply(home.rotation);
// At 11.5° the rubber faces on the CAD fingers are 37 mm apart.
export const crateSize = 37;
const pinch = 11.5;

function transitLift(turn, cargo) {
  // A loaded arm rises in a single arc between the stations.
  if (!cargo?.held) return 0;
  const t = Math.min(1, Math.abs(turn)/20);
  return 10*(1-t*t);
}

function jointCap(joint,accent,x,y,angle) {
  const shell=group(joint,x,y,0);
  shell.rotation.z=angle;
  cylinder(shell,black,26,4,0,0,0);
  cylinder(shell,accent,23,3,0,2,0);
  cylinder(shell,black,15,3,0,3,0);
  cylinder(shell,steel,6,1,0,5,0,6);
  for(let i=0;i<4;i++){
    const a=i*Math.PI/2;
    cylinder(shell,rubber,1.5,1,19*Math.cos(a),3.5,19*Math.sin(a),6);
  }
}

export function makeSkillsArm(parent, library, orange, teal, software, prepare = true) {
  const root = group(parent,0,0,pedestal);
  root.quaternion.copy(mount).multiply(upright);
  root.userData.layer = 'arm';
  // Convert the glTF from metres once, so transforms stay orthonormal
  // for the shared CPU renderer as well as the WebGL lighting pass.
  function link(parent, name, x=0) {
    const part = library.getObjectByName(name);
    part.position.x = x;
    part.traverse(child => {
      if (!child.isMesh) return;
      if (prepare) child.geometry.scale(1000,1000,1000);
      // glTF stores quantised normals. The shared software renderer reads
      // raw arrays rather than using WebGL's normalised attribute fetch.
      if(software) {
        const old=child.geometry.attributes.normal;
        const normals=new Float32BufferAttribute(old.count*3,3);
        for(let i=0;i<old.count;i++) normals.setXYZ(i,old.getX(i),old.getY(i),old.getZ(i));
        child.geometry.setAttribute('normal',normals);
        child.geometry.userData.compiledCAD=true;
      }
      child.castShadow=child.receiveShadow=true;
    });
    parent.add(part);
  }
  link(root,'base_link');
  let parentJoint=root;
  const joints=offsets.map((offset,i) => {
    const joint = group(parentJoint,...offset);
    if (i<6) link(joint,'link'+(i+1));
    parentJoint=joint;
    return joint;
  });
  const wrist=joints[6];
  jointCap(joints[1],teal,-48,0,Math.PI/2);
  jointCap(joints[3],orange,0,45,0);
  link(wrist,'ee_base_link',20.5);
  const fingers=[1,-1].map(sign => {
    const pivot=group(wrist,grip.x,18*sign,-68);
    link(pivot,sign===1 ? 'finger_inner' : 'finger_outer');
    return pivot;
  });
  const tool=group(wrist,...grip.toArray());
  // Protective bands, rubber flex cables and cap screws make the
  // different rotating assemblies legible even with the camera pulled back.
  const motor=group(wrist,0,18,-68);
  box(wrist,orange,3,48,20,-32.5,0,-68,1.5);
  box(wrist,black,2,28,8,-34,0,-68,1);
  box(wrist,teal,2,16,4,-35,3,-68,1);
  motor.rotation.z=-Math.PI/2;
  cylinder(motor, black,28.7,4,0,34,0);
  cylinder(motor, orange,29,3,0,34,0);
  cylinder(motor, steel,28.7,1.6,0,2,0);
  cylinder(motor, black,25,1,0,45,0);
  cylinder(motor, steel,20,2,0,45,0);
  for (let i=0;i<6;i++) {
    const a=i*Math.PI/3;
    cylinder(motor,rubber,2,2,16*Math.cos(a),46,16*Math.sin(a),6);
  }
  hose(wrist,rubber,3.3,[[3,13,-7],[33,22,-8],[52,29,-33],[53,28,-55],[45,27,-65]]);
  hose(wrist,orange,1.9,[[4,9,-7],[34,17,-8],[54,23,-33],[55,22,-55],[45,22,-65]]);
  const jaw = new Vector3(0,1,0).applyQuaternion(hand);
  const base=joints[0];
  cylinder(base,orange,49,6,0,-3,0);
  cylinder(base,black,49,2,0,-7,0);
  const datum=group(base);
  datum.rotation.y=calibration;
  box(datum,orange,20,5,10,54,-3,0,2);

  return {
    root, joints, fingers, hand, reach, pedestal, label:'OpenArm', heading:Math.atan2(jaw.x,-jaw.y),
    tool, landmarks: [base,joints[3],wrist,tool],
    move(pose, cargo) {
      const lift=transitLift(pose.turn || 0, cargo);
      const angles=jointAngles(pose,lift);
      joints.forEach((joint,i)=>joint.quaternion.setFromAxisAngle(axes[i], angles[i]));
      const loaded=cargo && (cargo.held || pose.turn===-20 && !cargo.misplaced && cargo.remaining>0);
      const angle=rad(loaded ? Math.max(pinch,pose.gripper) : pose.gripper);
      fingers[0].rotation.x=angle;
      fingers[1].rotation.x=-angle;
    }
  };
}

// Only one jaw moves. At 23.1° its inner edge meets the 37 mm parcel
// opposite the fixed face, 10.6 mm off the gripper frame's centreline.
export function makeSkillsSO101(parent, library) {
  const frame = group(parent);
  frame.scale.setScalar(1000);
  const arm = createSO101(frame, library, {position:[-PAN_PIVOT_X,0,-SO101_PACKED_BASE_Z], yaw:0});
  const tool = group(arm.palm, .0106, 0, -.087);
  let correction = 0;
  function move({turn=0, shoulder=0, elbow=0, wrist=0, gripper=15}, cargo) {
    // The shorter links need extra lift to clear a 37 mm crate.
    const lift = 1.18 * transitLift(turn,cargo);
    const loaded = cargo && (cargo.held || turn === -20 && !cargo.misplaced && cargo.remaining > 0);
    // The adjacent station limits how far the hinged jaw can swing open.
    const jaw = MathUtils.clamp(-10 + gripper * 2.8, loaded ? 23.1 : -10, cargo ? 42 : 74);
    // Classroom angles are relative to a folded home pose. Keep the jaw
    // above the mat even at full downward travel and the wrist below 95°.
    arm.set([correction - rad(turn), rad(-20-shoulder-lift), rad(elbow-23), rad(80 - wrist * .42), NEUTRAL_ROLL, rad(jaw)]);
  }
  // Align zero to the measured pinch point of the asymmetric gripper.
  move({});
  const neutral = tool.getWorldPosition(new Vector3());
  correction = Math.atan2(neutral.y, neutral.x);
  move({});
  const tip = tool.getWorldPosition(new Vector3());
  const orientation = tool.getWorldQuaternion(new Quaternion());
  return {
    move, tool, label:'SO-101', reach:tip, hand:orientation, heading:-correction,
    landmarks:[arm.joints[0],arm.joints[2],arm.palm,tool],
  };
}

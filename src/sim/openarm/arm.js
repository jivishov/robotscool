import { Matrix4, CylinderGeometry } from 'three';
import { bimanual } from './bimanual.js';
import { axes, offsets, mount, floorLevel, solveArm, jawLength, extension } from './kinematics.js';
import { v, group, box, cylinder, steel, black, rubber, material, hose, decal } from './model.js';


// Removable long forceps fit inside the OpenArm jaws in the training lab.
function forceps(parent, accent) {
  const tool = group(parent,-1.43,0,-jawLength-extension+72);
  function barrel(mat,r,start,length) {
    cylinder(tool,mat,r,length,0,0,-start-length/2,32).rotation.x=Math.PI/2;
  }
  barrel(black,9,-38,54);
  barrel(steel,10,12,5);
  barrel(accent,9,17,6);
  barrel(steel,6,23,24);
  for(let i=0;i<4;i++) barrel(black,6.1,25+i*2.1,.62);
  barrel(black,6,47,3);
  cylinder(tool,steel,3.6,12.5,0,0,-49,20).rotation.z=Math.PI/2;
  cylinder(tool,black,1.8,13,0,0,-49,6).rotation.z=Math.PI/2;
  const prongs = [1,-1].map(sign=>{
    const pivot = group(tool,0,sign*2,-48);
    box(pivot,steel,5,3.5,25,0,0,-12,1);
    box(pivot,black,4,.8,8,0,-sign*1.7,-20);
    return pivot;
  });
  return { tool, pinch(gap) {
    prongs[0].rotation.x=gap*.65;
    prongs[1].rotation.x=-gap*.65;
  }};
}

// The gripper motor is centred 18 mm from the jaw axis. Wrap the ID
// marking around the front casing so it stays flush during wrist rotation.
function motorDetail(wrist,accent,side) {
  const motor=group(wrist,0,18,-68);
  motor.rotation.z=-Math.PI/2;
  cylinder(motor,black,28.7,4,0,34,0);
  cylinder(motor,accent,28.8,2.4,0,34,0);
  cylinder(motor,steel,28.7,1.6,0,2,0);
  cylinder(motor,black,26.5,1.5,0,45,0);
  cylinder(motor,steel,22.5,1.8,0,45.3,0);
  for (let i=0; i<6; i++) {
    const a=i*Math.PI/3;
    cylinder(motor,rubber,1.9,1.8,18*Math.cos(a),45.9,18*Math.sin(a),6);
  }
  const id=decal(motor,'OpenArm',38,12,'transparent','#1c232c',0,18,0);
  id.geometry.dispose();
  id.geometry=new CylinderGeometry(28.85,28.85,12,32,1,true,-Math.PI/2-.67,1.34);
  if (side===-1) {
    id.material.map.repeat.x=-1;
    id.material.map.offset.x=1;
  }
}

// Both URDF arms are children of the same full-height body. The action
// plane is a raised worktop, 228 mm below the shoulder axes.
export function makePair(scene, body) {
  const colors = {left:0xf77d4f, right:0x22c3b0};
  const pair = bimanual(scene, body, colors);
  body.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(v(0,0,-1),v(-1,0,0),v(0,1,0)));
  body.scale.setScalar(1000);
  body.position.set(0, floorLevel, mount.depth);
  return ['left','right'].map((name,i) => {
    const arm = pair[name];
    const frame = group(arm.wrist);
    frame.scale.setScalar(.001);
    const instrument = forceps(frame, material(colors[name],.35,.26));
    return ({tip,gap},fine,reef) => {
      arm.set(solveArm(i*2-1,tip,fine ? extension : 0,reef), fine ? .11 : gap);
      instrument.tool.visible = fine;
      instrument.pinch(gap);
    };
  });
}

export function makeArm(scene, library, side) {
  const accent=material(side===-1 ? 0xf77d4f : 0x22c3b0, .35,.26);
  // ROS +X is forward. The two shoulders share a body-mounted origin.
  const root = group(scene,side*mount.halfWidth,mount.height,mount.depth);
  root.name = side===1 ? 'OpenArm right' : 'OpenArm left';
  root.userData.layer = 'arm';
  root.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(v(0,0,-1),v(-1,0,0),v(0,1,0)));
  root.scale.set(1,side,1);
  function part(parent,name,...pos) {
    const object = library.getObjectByName(name).clone();
    object.position.set(...pos);
    object.traverse(child=>{
      if (!child.isMesh) return;
      child.geometry.userData.compiledCAD=true;
      child.receiveShadow=true;
      child.castShadow=name!=='base_link' && name!=='link1';
    });
    parent.add(object);
    return object;
  }
  part(root,'base_link',0,0,0);
  let link = root;
  const joints = offsets.map((offset,index)=>{
    link = group(link,...offset);
    if (index<6) part(link,'link'+(index+1),0,0,0);
    return link;
  });
  const wrist = joints[6];
  part(wrist,'ee_base_link',20.5,0,0);
  const fingers = [1,-1].map(sign=>{
    const pivot = group(wrist,-1.43,18*sign,-68);
    part(pivot,sign===1 ? 'finger_inner' : 'finger_outer',0,0,0);
    return pivot;
  });
  const instrument = forceps(wrist,accent);
  // Wrist bands and flexible jumpers distinguish the two end effectors.
  motorDetail(wrist,accent,side);
  hose(wrist,rubber,3.3,[[3,13,-7],[33,22,-8],[52,29,-33],[53,28,-55],[45,27,-65]]);
  hose(wrist,accent,1.9,[[4,9,-7],[34,17,-8],[54,23,-33],[55,22,-55],[45,22,-65]]);

  return function update({tip,gap},fine,reef) {
    const angles = solveArm(side,tip,fine ? extension : 0,reef);
    joints.forEach((joint,index)=>joint.quaternion.setFromAxisAngle(axes[index],angles[index]));
    instrument.tool.visible = fine;
    instrument.pinch(gap);
    const angle = fine ? .11 : gap;
    fingers[0].rotation.x = angle;
    fingers[1].rotation.x = -angle;
  };
}

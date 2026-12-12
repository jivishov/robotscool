import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Box3, Group, MathUtils, MeshStandardMaterial, Quaternion, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { crateSize, hand, makeSkillsArm, reach } from '../src/sim/skills/arm.js';
import { SKILLS_HOME, SKILLS_START } from '../src/learning/skills.js';

// Exercise the actual meshes and pivot hierarchy independently of WebGL.
const file=readFileSync(new URL('../public/openarm/arm.glb',import.meta.url));
const {scene:library}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.length));
const root=new Group();
const arm=makeSkillsArm(root, library, new MeshStandardMaterial(), new MeshStandardMaterial());
function position(pose, cargo=null) {
  arm.move({...SKILLS_HOME,...pose},cargo);
  root.updateMatrixWorld(true);
  return arm.tool.getWorldPosition(new Vector3());
}

test('the arm points to each marked bearing and lands on both parcel stands',()=>{
  const axis=new Vector3(0,0,1);
  for(const turn of [-20,0,20]) {
    const q=new Quaternion().setFromAxisAngle(axis,MathUtils.degToRad(turn));
    const target=reach.clone().applyQuaternion(q);
    const actual=position({turn});
    assert.ok(actual.distanceTo(target)<1e-5);
    assert.ok(arm.tool.getWorldQuaternion(new Quaternion()).angleTo(q.multiply(hand))<1e-5);
    if(turn!==0) {
      for(const held of [false,true]) {
        assert.ok(position({turn,gripper:0},{held,remaining:1}).distanceTo(target)<1e-5);
      }
    }
  }
});

test('a lifted parcel clears the bench and remains centred in the moving grip',()=>{
  for(let turn=-19;turn<=19;turn++) {
    const middle=position({turn,gripper:0},{held:true});
    assert.ok(middle.z>reach.z);
    if(turn===0) assert.ok(middle.z>reach.z+crateSize);
  }
  // Transform the rubber pads into the grasp frame to measure physical
  // clearance, independently of the command angle or animation state.
  function gap(gripper,cargo) {
    position({turn:-20,gripper},cargo);
    const local=arm.tool.matrixWorld.clone().invert();
    const edges=[Infinity,Infinity];
    for(const [i,name] of ['finger_inner','finger_outer'].entries()) {
      root.getObjectByName(name).traverse(mesh=>{
        if(mesh.material?.name!=='pad') return;
        const points=mesh.geometry.attributes.position;
        const vertex=new Vector3();
        for(let j=0;j<points.count;j++) {
          vertex.fromBufferAttribute(points,j).applyMatrix4(mesh.matrixWorld).applyMatrix4(local);
          if(vertex.z<crateSize/2) edges[i]=Math.min(edges[i],(i===0?1:-1)*vertex.y);
        }
      });
    }
    assert.ok(Math.abs(edges[0]-edges[1])<.05);
    return edges[0]+edges[1];
  }
  assert.ok(Math.abs(gap(0,null))<.05);
  assert.ok(gap(15,null)>crateSize);
  assert.ok(gap(30,null)>gap(15,null));
  assert.ok(Math.abs(gap(0,{held:true})-crateSize)<.25);
});

test('shoulder, elbow and wrist have distinct motion with clearance at joint limits',()=>{
  const initial=position(SKILLS_START);
  const home=position(SKILLS_HOME);
  assert.ok(home.z>initial.z+100);
  assert.ok(position({shoulder:30}).z>home.z+100);
  assert.ok(position({elbow:30}).x<home.x-100);
  assert.ok(position({wrist:15}).distanceTo(position({wrist:-15}))>60);
  for(const shoulder of [-25,35]) for(const elbow of [-30,45]) {
    for(const wrist of [-35,35]) for(const gripper of [0,30]) {
      position({shoulder,elbow,wrist,gripper});
      assert.ok(new Box3().setFromObject(root,true).min.z>0);
    }
  }
});

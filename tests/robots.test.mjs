import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Box3, Group, Quaternion, Vector3 } from 'three';
import { SKILLS_SERIES, SKILLS_START, SKILLS_HOME } from '../src/learning/skills.js';
import { MISSIONS, MARS_SERIES } from '../src/learning/index.js';
import { MEDICAL_SERIES } from '../src/learning/medical.js';
import { SUTURING_SERIES } from '../src/learning/suturing.js';
import { REEF_SERIES } from '../src/learning/reef.js';
import { robotChoices, singleWithClamp, ROBOTS } from '../src/robots.js';
import { createProgressStore } from '../src/progress.js';
import { makeSkillsSO101, crateSize, grip } from '../src/sim/skills/arm.js';
import { interpolatePose } from '../src/sim/skills/program.js';
import { createSO101, unpackLibrary } from '../src/sim/robots/so101.js';
import { chainPose, pivot, foot, scale, standYaw } from '../src/sim/robots/follower.js';
import { MOUNTS, solveArm } from '../src/sim/suturing/arm-model.js';
import { POSES } from '../src/sim/suturing/engine.js';
import { axes, offsets } from '../src/sim/openarm/kinematics.js';
import { partnerMount, partnerPose } from '../src/sim/robots/partner.js';
import { advance, begin, current, missions, move, select } from '../src/sim/openarm/missions.js';
import { approachMotion, actionMotion } from '../src/sim/openarm/motion.js';

const courses=[SKILLS_SERIES,{id:'field',missions:MISSIONS},MARS_SERIES,MEDICAL_SERIES,SUTURING_SERIES,REEF_SERIES];
const rad=Math.PI/180;
const Z=new Vector3(0,0,1);

test('Each mission supports both single arms and all paired tasks can use two OpenArms',()=>{
  let count=0, choices=0, pairs=0, twins=0;
  for (const {id,missions} of courses) for (const mission of missions) {
    const options=robotChoices(id,mission);
    assert.equal(new Set(options).size,options.length);
    assert.ok(options.every(name=>Object.hasOwn(ROBOTS,name)));
    for (const model of ['openarm','so101']) {
      assert.ok(options.includes(model), mission.id);
      assert.equal(singleWithClamp(id,mission,model),options.includes('dual-openarm'));
    }
    assert.equal(singleWithClamp(id,mission,'dual-openarm'),false);
    count++;
    choices+=options.length;
    pairs+=Number(options.includes('dual-openarm'));
    twins+=Number(options[0]==='dual-openarm');
  }
  assert.deepEqual({count,choices,pairs,twins},{count:53,choices:148,pairs:27,twins:12});
});

test('A mission override survives a change of course default and incompatible choices are ignored',()=>{
  const data=new Map();
  const reopen=()=>createProgressStore(courses,{
    getItem:key=>data.get(key) ?? null, setItem:(key,val)=>data.set(key,val), removeItem:key=>data.delete(key),
  });
  const store=reopen();
  assert.equal(store.robot('mars',0),'so101');
  assert.equal(store.robot('mars',8),'dual-openarm');
  assert.ok(store.setRobot('mars',1,'so101'));
  assert.ok(store.setRobot('mars',0,'openarm',true));
  assert.equal(reopen().robot('mars',1),'so101');
  assert.equal(reopen().robot('mars',9),'openarm');
  assert.equal(store.setRobot('mars',0,'dual-openarm'),false);
  assert.equal(store.setRobot('skills',0,'constructor'),false);
  assert.ok(store.setRobot('suturing',0,'dual-so101',true));
  assert.equal(reopen().robot('suturing',7),'dual-openarm');
  assert.equal(store.robot('mars',-1),null);
  assert.equal(store.robot('field',0),'so101');
  const memory=createProgressStore(courses,null);
  assert.equal(memory.setRobot('reef',0,'so101',true),false);
  assert.equal(memory.robot('reef',1),'so101');
});

function so101Library() {
  const raw=readFileSync(new URL('../public/sim/suturing/arm.bin',import.meta.url));
  const json=JSON.parse(readFileSync(new URL('../public/sim/suturing/arm.json',import.meta.url)));
  return unpackLibrary(json,raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length));
}

test('Both compact SO-101 camera parts follow the palm without adding joints',()=>{
  const library=so101Library();
  for (const base of [...Object.values(MOUNTS),partnerMount]) {
    const arm=createSO101(new Group(),library,base);
    assert.equal(arm.joints.length,6);
    const part=name=>arm.palm.children.find(o=>o.geometry===library.geometries[name]);
    const bracket=part('wrist_camera_mount_so101_v1');
    const camera=part('wrist_camera_so101_v1');
    assert.ok(bracket && camera);
    assert.notEqual(bracket.material,camera.material);
    const pose=[0,-66,63,32,90,0].map(v=>v*rad);
    arm.set(pose);
    const palm=arm.palm.getWorldPosition(new Vector3());
    const lens=camera.localToWorld(new Vector3(0,0,.0265));
    assert.ok(lens.z>palm.z+.04);
    const bounds=new Box3().setFromObject(bracket,true);
    assert.ok(bounds.min.z>palm.z && bounds.max.z<palm.z+.1);
    pose[5]=rad*54;
    arm.set(pose);
    assert.ok(camera.localToWorld(new Vector3(0,0,.0265)).distanceTo(lens)<1e-8);
    pose[4]=rad*45;
    arm.set(pose);
    assert.ok(camera.localToWorld(new Vector3(0,0,.0265)).distanceTo(lens)>.04);
  }
});

test('The SO-101 seats on its own printed base in the factory, at the pad and on guided tasks',()=>{
  const library=so101Library();
  for (const base of [...Object.values(MOUNTS),partnerMount]) {
    const {mount}=createSO101(new Group(),library,base);
    const foot=new Box3().setFromObject(mount,true);
    assert.ok(Math.abs(foot.min.z)<.00001, 'SO-101 base is off the surface');
  }
  // The factory uses millimetres. Check the full CAD, including the jaw
  // in the lesson starter and on either side of its longest extension.
  const stage=new Group(), arm=makeSkillsSO101(stage,library);
  assert.ok(!arm.pedestal);
  function check(pose) {
    arm.move(pose);
    const whole=new Box3().setFromObject(stage,true);
    assert.ok(Math.abs(whole.min.z)<.01, JSON.stringify(pose));
    const claw=new Box3().setFromObject(arm.tool.parent,true);
    assert.ok(claw.min.z>0, 'Gripper entered the mat at '+JSON.stringify(pose));
  }
  check(SKILLS_START);
  check({});
  for(const shoulder of [-25,35]) for(const elbow of [-30,45]) {
    for (const wrist of [-35,0,35]) for(const gripper of [0,10,30]) {
      check({shoulder,elbow,wrist,gripper});
    }
  }
});

test('The hinged SO-101 jaw meets the two station centers and clears a full crate in transit',()=>{
  const arm=makeSkillsSO101(new Group(),so101Library());
  for (const turn of [-20,20]) {
    arm.move({turn,gripper:0},{held:true});
    const target=arm.reach.clone().applyAxisAngle(Z,turn*rad);
    assert.ok(arm.tool.getWorldPosition(new Vector3()).distanceTo(target)<.001);
  }
  arm.move({turn:0,gripper:0},{held:true});
  assert.ok(arm.tool.getWorldPosition(new Vector3()).z-arm.reach.z>crateSize);
});

test('SO-101 fingers clear both parcels on approach and release, and touch both faces at pickup',()=>{
  const stage=new Group(), arm=makeSkillsSO101(stage,so101Library());
  const vertex=new Vector3(), half=crateSize/2;
  for (const station of [-20,20]) {
    const center=arm.reach.clone().applyAxisAngle(Z,station*rad);
    const inverse=new Quaternion().setFromAxisAngle(Z,-station*rad-arm.heading);
    function check(pose,held=false) {
      arm.move(pose,{held,remaining:1});
      stage.updateMatrixWorld(true);
      const edges=[Infinity,Infinity];
      arm.tool.parent.traverse(mesh=>{
        if (!mesh.isMesh) return;
        const xyz=mesh.geometry.attributes.position;
        for (let i=0;i<xyz.count;i++) {
          vertex.fromBufferAttribute(xyz,i).applyMatrix4(mesh.matrixWorld).sub(center).applyQuaternion(inverse);
          if (Math.abs(vertex.x)>=half || Math.abs(vertex.z)>=half) continue;
          const side=vertex.y<0 ? 0 : 1;
          edges[side]=Math.min(edges[side],Math.abs(vertex.y));
        }
      });
      assert.ok(edges.every(gap=>gap>=half-.01),'finger entered parcel at '+pose.turn+'°');
      if (held) assert.ok(edges.every(gap=>gap<=half+.1),'missing grasp contact');
    }
    check({...SKILLS_HOME,turn:station,gripper:0},true);
    const start=station<0 ? SKILLS_HOME : {...SKILLS_HOME,turn:station,gripper:30};
    const end=station<0 ? {...SKILLS_HOME,turn:station} : {...SKILLS_HOME,gripper:30};
    for (let i=0;i<=32;i++) check(interpolatePose(start,end,i/32,{held:false}));
  }
});

// Independent forward transformation in metres, including the compact
// pedestal and the half-turn at the replaceable gripper.
function checkFollower(base,yaw,point,azimuth,elevation,roll) {
  const angles=chainPose(base,yaw,point,azimuth,elevation,roll);
  const q=new Quaternion().setFromAxisAngle(Z,yaw+standYaw)
    .multiply(new Quaternion().setFromAxisAngle(new Vector3(1,0,0),-Math.PI/2));
  const p=new Vector3(0,0,foot);
  const ranges=[[-200,80],[-190,10],[-90,90],[-140,0],[-90,90],[-45,45],[-90,90]];
  angles.forEach((a,i)=>{
    const [min,max]=ranges[i];
    assert.ok(a>=min*rad && a<=max*rad,'joint '+(i+1)+' at '+a/rad+' degrees');
    p.add(new Vector3(...offsets[i]).applyQuaternion(q));
    q.multiply(new Quaternion().setFromAxisAngle(axes[i],a));
  });
  p.add(grip.clone().applyQuaternion(q)).multiplyScalar(scale).add(new Vector3(...base));
  assert.ok(p.distanceTo(new Vector3(...point))<1e-6,'lost tool center at '+point);
}

test('OpenArm reaches each registered practice-pad collet and field transfer heading',()=>{
  for (const [side,list] of Object.entries(POSES)) {
    const mount=MOUNTS[side];
    for (const tcp of Object.values(list)) {
      const pose=solveArm(side,tcp);
      const shaft=new Vector3(...tcp).sub(new Vector3(...pose.points.palm)).normalize();
      const socket=new Vector3(...tcp).addScaledVector(shaft,-.056);
      checkFollower(pivot(mount),mount.yaw,socket.toArray(),Math.atan2(shaft.y,shaft.x),Math.asin(shaft.z));
    }
  }
  for (const angle of [-110,-86,-45,0,45,86,110]) {
    const a=angle*rad;
    checkFollower([0,0,0],0,[.202*Math.cos(a),.202*Math.sin(a),.124],a,-.505);
  }
});

for (const mission of missions) test('SO-101 follows every guided approach and contact in '+mission.id,()=>{
  let state=begin(mission);
  for (const step of mission.steps) {
    const {arm,target:[x,,z]}=current(state);
    const aligned=move(select(state,arm),x,z);
    const result=advance(aligned);
    for (const motion of [approachMotion(aligned,state.poses),actionMotion(aligned,result)]) {
      let previous;
      for (let i=0;i<=70;i++) {
        const frame=motion.at(i/70);
        const pose=partnerPose((frame.poses||frame).right,mission.world==='suturing');
        assert.ok(pose.error<.000011,step.label+' lost contact');
        // Check the five positioning joints separately from the moving jaw.
        if (previous) for (let j=0;j<5;j++) {
          const rate=Math.abs(pose.angles[j]-previous[j])*70000/motion.duration;
          assert.ok(rate<8,step.label+' jump on joint '+j+' at '+rate+' rad/s');
        }
        previous=pose.angles;
      }
    }
    state=result.next;
  }
});

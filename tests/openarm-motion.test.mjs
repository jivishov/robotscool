import test from 'node:test';
import assert from 'node:assert/strict';
import { Quaternion, Vector3 } from 'three';
import { advance, aligned, arms, begin, current, missions, move, select, station, sample, lidTab } from '../src/sim/openarm/missions.js';
import { axes, offsets, mount, solveArm, jawLength, extension as instrumentLength } from '../src/sim/openarm/kinematics.js';

import { actionMotion, approachMotion, needlePose } from '../src/sim/openarm/motion.js';
import { arc, dock, nearEye, nearPoint, onNeedle } from '../src/sim/openarm/needle.js';
import { threadPath } from '../src/sim/openarm/strand.js';

const align = state => {
  const {arm,target:[x,,z]} = current(state);
  return move(select(state,arm),x,z);
};
const commit = state => advance(align(state)).next;

// Forward the solved angles through the actual seven pivots. A passing
// contact test must put the simulated instrument, not just its HUD, on mark.
function verifyPose(poses,fine) {
  const extension=fine ? instrumentLength : 0;
  const joints=[];
  for (const [i,arm] of arms.entries()) {
    const tip=poses[arm].tip, side=i*2-1;
    const rotations=solveArm(side,tip,extension);
    joints.push([...rotations,fine ? .11 : poses[arm].gap]);
    const q=new Quaternion(), p=new Vector3();
    const limits=[[-200,80],[-190,10],[-90,90],[-140,0],[-90,90],[-45,45],[-90,90]];
    rotations.forEach((r,j)=>{
      const degrees=r*180/Math.PI;
      const [min,max]=limits[j];
      assert.ok(degrees>=min && degrees<=max,arm+' at '+tip+' joint '+(j+1)+' angle '+degrees);
      p.add(new Vector3(...offsets[j]).applyQuaternion(q));
      q.multiply(new Quaternion().setFromAxisAngle(axes[j],r));
    });
    p.add(new Vector3(-1.43,0,-jawLength-extension).applyQuaternion(q));
    const actual=new Vector3(side*(mount.halfWidth-p.y),mount.height+p.z,mount.depth-p.x);
    assert.ok(actual.distanceTo(new Vector3(...tip)) < .01,'tip error at '+tip);
  }
  return joints;
}

for (const mission of missions) {
  test(mission.name+' needs both arms and all contacts are reachable',()=>{
    const fine=mission.world==='suturing';
    const used=new Set();
    let state=begin(mission);
    verifyPose(state.poses,fine);
    for (const goal of mission.steps) {
      assert.equal(current(state),goal);
      assert.equal(advance(state),null,'unpositioned tool must not complete '+goal.label);
      const ready=align(state);
      assert.ok(aligned(ready));
      verifyPose(ready.poses,fine);
      if (goal.arm!=='both') {
        used.add(goal.arm);
        const other=arms.find(a=>a!==goal.arm);
        const wrong=select(ready,other);
        assert.equal(advance(wrong),null);
        if (wrong.poses[other].holding) assert.equal(move(wrong,25,5),wrong);
      } else {
        assert.equal(select(ready,'left'),ready);
        const left={...ready.poses.left,tip:[-73,40,0]};
        const right={...ready.poses.right,tip:[73,40,0]};
        assert.equal(advance({...ready,poses:{left,right}}),null);
      }
      const {contact,next}=advance(ready);
      verifyPose(contact,fine);
      verifyPose(next.poses,fine);
      state=next;
    }
    assert.equal(used.size,2);
    assert.equal(current(state),undefined);
    assert.equal(advance(state),null);
    assert.equal(move(state,100,0),state);
    assert.equal(begin(mission).step,0);
  });
}

test('the left grip stays fixed until the right arm seals the sample',()=>{
  const start=begin(missions.find(m=>m.id==='sample'));
  const held=commit(start);
  const loaded=commit(held);
  assert.equal(loaded.poses.right.holding,'Sample');
  const over=move(loaded,12,0);
  const dropped=commit(over);
  assert.equal(dropped.poses.right.holding,'');
  assert.equal(dropped.poses.left,held.poses.left);
  assert.equal(commit(dropped).poses.left.holding,'');
});

test('the sensor moves rigidly between the grippers during transport',()=>{
  const start=begin(missions.find(m=>m.id==='sensor'));
  const carrying=commit(commit(start));
  const {left,right}=move(carrying,29,10).poses;
  assert.equal(right.tip[0]-left.tip[0],station.grip*2);
  assert.deepEqual(right.tip.slice(1),left.tip.slice(1));
  assert.equal(left.holding,'Sensor');
  assert.equal(right.holding,'Sensor');
});

// OpenArm 2.0 joint and pinch-gripper limits, radians per second.
const speeds=[16.755,16.755,5.4454,5.4454,20.944,20.944,20.944,5];
function checkMotion(fine,duration,posesAt) {
  const samples=120;
  let previous=verifyPose(posesAt(0),fine);
  for (let i=1;i<=samples;i++) {
    const poses=posesAt(i/samples);
    const angles=verifyPose(poses,fine);
    for (const [hand,joints] of angles.entries()) {
      for (const [j,angle] of joints.entries()) {
        const speed=Math.abs(angle-previous[hand][j])*samples*1000/duration;
        assert.ok(speed<=speeds[j],arms[hand]+' joint '+(j+1)+' moving at '+speed+' rad/s');
      }
    }
    previous=angles;
  }
}

for (const mission of missions) {
  test(mission.name+' respects joint limits throughout assisted motion and at manual travel bounds',()=>{
    const fine=mission.world==='suturing';
    let state=begin(mission);
    for (const goal of mission.steps) {
      const ready=align(state);
      const result=advance(ready);
      const motion=actionMotion(ready,result);
      const active=select(state,goal.arm);
      for (const x of [-200,0,200]) {
        for (const z of [-100,0,100]) verifyPose(move(active,x,z).poses,fine);
      }
      const approach=approachMotion(ready,state.poses);
      checkMotion(fine,approach.duration,approach.at);
      checkMotion(fine,motion.duration,t=>motion.at(t).poses);
      assert.deepEqual(motion.at(1),result.next);
      state=result.next;
    }
  });
}

function atStep(id,index) {
  let state=begin(missions.find(m=>m.id===id));
  for (let i=0;i<index;i++) state=commit(state);
  const ready=align(state);
  return actionMotion(ready,advance(ready));
}
const samePoint=(a,b)=>assert.ok(Math.hypot(...a.map((x,i)=>x-b[i]))<.001,a+' differs from '+b);

test('basalt follows the closed jaws, falls at Mars gravity, then stays inside the canister',()=>{
  const drop=atStep('sample',2);
  const lower=drop.at(.21);
  samePoint(lower.stone,lower.poses.right.tip);
  assert.equal(lower.poses.right.holding,'Sample');
  const falling=drop.at(.38+100/drop.duration);
  samePoint(falling.stone,[sample.drop[0],sample.drop[1]-18.55,sample.drop[2]]);
  assert.equal(drop.at(.85).stone[1],sample.floor);
  const seal=atStep('sample',3);
  for (const t of [.25,.4,.5,.6,.69]) {
    const f=seal.at(t);
    samePoint(f.poses.left.tip,sample.handle);
    samePoint(f.poses.right.tip,lidTab(f.lid));
    const [,y,z]=f.poses.right.tip;
    assert.ok(Math.abs(Math.hypot(y-sample.hinge[1],z-sample.hinge[2])-Math.hypot(sample.tabHeight,sample.tabRadius))<.001);
  }
});

test('station lands before either gripper opens',()=>{
  const deploy=atStep('sensor',2);
  for (let i=0;i<100;i++) {
    const {poses,step}=deploy.at(i/100);
    const [x,y,z]=poses.left.tip;
    if (step===2) {
      assert.ok(y>=station.height);
      assert.equal(poses.left.gap,deploy.at(0).poses.left.gap);
      assert.equal(poses.right.gap,deploy.at(0).poses.right.gap);
      samePoint(poses.right.tip,[x+2*station.grip,y,z]);
    }
  }
  samePoint(deploy.at(.46).poses.left.tip,[station.offset-station.grip,station.height,station.to]);
});

for (const mission of missions.filter(m=>m.bites)) {
  test(mission.name+' has a continuous curved pass, supported handoff and parked needle',()=>{
    for (const [i,b] of mission.bites.entries()) {
      const pass=atStep(mission.id,1+2*i);
      const pull=atStep(mission.id,2+2*i);
      samePoint(onNeedle(needlePose(pass.at(.25)),0),b.entry);
      for (const t of [.25,.5,.75,1]) {
        const f=pass.at(t);
        samePoint(onNeedle(needlePose(f),nearEye),f.poses[b.driver].tip);
      }
      const handoff=pull.at(.21);
      const needle=needlePose(handoff);
      samePoint(onNeedle(needle,nearEye),handoff.poses[b.driver].tip);
      samePoint(onNeedle(needle,nearPoint),handoff.poses[b.receiver].tip);
      assert.ok(onNeedle(needle,arc/2)[1]<b.entry[1]);
      samePoint(onNeedle(needlePose(pull.at(.64)),arc),b.exit);
      for (let j=0;j<=100;j++) {
        const f=pull.at(j/100);
        const n=needlePose(f);
        samePoint(threadPath(f,n).at(-1),onNeedle(n,arc));
      }
    }
    const park=atStep(mission.id,mission.steps.length-2);
    const zone=dock(mission.bites.at(-1).side);
    for (const t of [.59,.8,1]) {
      const needle=needlePose(park.at(t));
      for (let i=0;i<=20;i++) {
        const [x,y,z]=onNeedle(needle,arc*i/20);
        assert.ok(Math.abs(x-zone.centre[0])<28);
        assert.ok(Math.abs(y-zone.centre[1])<.01);
        assert.ok(Math.abs(z-zone.centre[2]-8)<11);
      }
    }
    const tie=atStep(mission.id,mission.steps.length-1);
    assert.ok(tie.at(.65).poses.right.tip[0]>tie.at(.33).poses.right.tip[0]);
    assert.ok(tie.at(.65).poses.left.tip[0]<tie.at(.33).poses.left.tip[0]);
    samePoint(onNeedle(needlePose(tie.at(1)),arc),zone.eye);
  });
}

test('the mattress thread does not cross the return marks before the second pull',()=>{
  const firstPull=atStep('mattress',2);
  const secondPass=atStep('mattress',3);
  const secondPull=atStep('mattress',4);
  const [,second]=firstPull.at(0).mission.bites;
  const hasReturn=frame=>threadPath(frame,needlePose(frame)).some(
    ([,y,z])=>Math.abs(z-second.z)<.01 && y<32);
  for (let i=0;i<=50;i++) {
    assert.equal(hasReturn(firstPull.at(i/50)),false);
    assert.equal(hasReturn(secondPass.at(i/50)),false);
  }
  assert.equal(hasReturn(secondPull.at(1)),true);
});

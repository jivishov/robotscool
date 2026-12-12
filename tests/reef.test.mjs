import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Quaternion, Vector3 } from 'three';
import { reefProgram, reefCommand, startSurvey } from '../src/sim/reef/model.js';
import { handle, surveys, surveyFor } from '../src/sim/reef/sites.js';
import { REEF_SERIES, checkReefMission } from '../src/learning/reef.js';
import { axes, offsets, mount, solveArm, jawLength } from '../src/sim/openarm/kinematics.js';
import { partnerPose } from '../src/sim/robots/partner.js';

const programs=JSON.parse(readFileSync(new URL('reef-programs.json',import.meta.url)));
const source=id=>programs[id].join('\n');
function play(mission,program,variant=0,inspect=()=>{}) {
  let model=startSurvey(mission,variant),response;
  const commands=reefProgram(program), log=[];
  for (let op=commands.next(); !op.done; op=commands.next(response)) {
    const before=structuredClone(model);
    const result=reefCommand(model,op.value);
    assert.deepEqual(model,before,'a pending command must not commit state');
    inspect(result);
    if (result.value!==undefined) log.push(result.value);
    model=result.next;
    response=result.value;
  }
  return {...model,logValues:log,status:'complete'};
}
function grade(cell) {
  return checkReefMission(cell.mission.id,{state:{openarm:cell}});
}
const limits=[[-200,80],[-190,10],[-90,90],[-140,0],[-90,90],[-45,45],[-90,90]];
const rates=[16.755,16.755,5.4454,5.4454,20.944,20.944,20.944,5];

function checkContact(pose,sign) {
  const values=solveArm(sign,pose.tip,0,true);
  const q=new Quaternion(),p=new Vector3();
  values.forEach((r,j)=>{
    const deg=r*180/Math.PI;
    const [min,max]=limits[j];
    assert.ok(deg>=min && deg<=max,'OpenArm joint '+(j+1)+' at '+deg+'° for '+pose.tip);
    p.add(new Vector3(...offsets[j]).applyQuaternion(q));
    q.multiply(new Quaternion().setFromAxisAngle(axes[j],r));
  });
  p.add(new Vector3(-1.43,0,-jawLength).applyQuaternion(q));
  const tip=new Vector3(sign*(mount.halfWidth-p.y),mount.height+p.z,mount.depth-p.x);
  assert.ok(tip.distanceTo(new Vector3(...pose.tip))<.01,'OpenArm pin '+pose.tip);
  if (sign===1) assert.ok(partnerPose(pose,false).error<.000011,'SO-101 pin '+pose.tip);
  return [...values,pose.gap];
}

function verifyMotion({motion}) {
  const previous={};
  for (let i=0;i<=64;i++) {
    const frame=motion.at(i/64);
    if (frame.cargo) assert.deepEqual(frame.positions[frame.cargo],frame.poses.right.tip);
    for (const side of ['left','right']) {
      const pose=frame.poses[side];
      const values=checkContact(pose,side==='left'?-1:1);
      if (frame.flying) {
        const target=handle(frame.mission.carrier,side,frame.center);
        assert.ok(target.every((x,j)=>Math.abs(pose.tip[j]-x)<1e-7),'both grips stay attached');
      }
      if (i>0) values.forEach((v,j)=>{
        const rate=Math.abs(previous[side][j]-v)*64000/motion.duration;
        assert.ok(rate<=rates[j],side+' axis '+j+' speed '+rate);
      });
      previous[side]=values;
    }
  }
}

for (const mission of surveys) {
  const id=mission.id;
  test(mission.name+' accepts a single program under both sets of survey conditions',()=>{
    const a=play(mission,source(id),0,verifyMotion);
    const b=play(mission,source(id),1,verifyMotion);
    assert.notDeepEqual(a.logValues,b.logValues);
    for (const state of [a,b]) {
      assert.equal(grade(state).passed,true);
      assert.equal(grade({...state,status:'stopped'}).passed,false);
      assert.equal(grade({...state,status:'blocked'}).passed,false);
      assert.equal(grade(state).criteria.length,3);
      assert.equal(state.cargo,null);
      assert.equal(state.braced,false);
      assert.equal(state.flying,false);
    }
    if (id==='reef-filter') assert.deepEqual(a.logValues,[1.4,5.6]);
    if (id==='reef-return') {
      assert.equal(a.log.dock,100);
      assert.deepEqual(a.positions.blue,[a.center[0],a.center[1]+10,a.center[2]]);
      assert.deepEqual(b.positions.gold,[b.center[0],b.center[1]+10,b.center[2]]);
    }
    if (id==='reef-sort') {
      assert.equal(a.delivered.loop,'heavy');
      assert.equal(b.delivered.loop,'light');
    }
    if (id==='reef-light') assert.equal(b.delivered.tile,'arch');
    if (id==='reef-sound') assert.deepEqual(b.center,mission.carrier.sites.east);
    if (id==='reef-net' || id==='reef-return')
      verifyLift(mission,source(id).replace('height + 20','130'));
  });
  test(mission.name+' gives useful feedback for the starter and requires physical evidence',()=>{
    const lesson=REEF_SERIES.missions.find(item=>item.id===id);
    assert.deepEqual(lesson.scene,{setting:'reef',openarm:id});
    assert.ok(!lesson.blocks && lesson.hints.length===3 && lesson.reference.length>=6);
    if (id==='reef-net' || id==='reef-sort') {
      assert.throws(()=>play(mission,lesson.starter),id==='reef-net'?/20 mm/:/50 g/);
    } else {
      const result=grade(play(mission,lesson.starter));
      assert.ok(!result.passed && result.message);
    }
    assert.equal(checkReefMission(id).passed,false);
    const incomplete=id==='reef-sort' ? source(id).replace(', "float"','') : programs[id].slice(0,-1).join('\n');
    assert.equal(grade(play(mission,incomplete)).passed,false);
  });
}

function verifyLift(mission,code) {
  assert.equal(grade(play(mission,code,0,verifyMotion)).passed,true);
}
const reject=(id,old,replacement,expected,variant=0)=>
  assert.throws(()=>play(surveyFor(id),source(id).replace(old,replacement),variant),expected);

test('rejects mismatched readings, lost support, sloped landings and unsafe clearance at the correct step',()=>{
  reject('reef-power','read(site)','12',/Compare the sensors/);
  reject('reef-power','"right", cell','"right", "blue"',/10.8 V/);
  reject('reef-power','grip("left")','',/station can slide/);
  reject('reef-plume','"right", vial','"right", "reef"',/cloudy sample/);
  reject('reef-light','"right", shelf','"right", "west"',/between 80 and 140/);
  reject('reef-net','height + 20','height + 19',/20 mm/);
  reject('reef-net','height + 20','131',/130 mm/);
  reject('reef-net','lift("both", height + 20)','lift("right")',/level/);
  reject('reef-net','move("both", "bin")','move("left", "bin")',/tip down/);
  reject('reef-filter','"right", "screen"','"right", "spare"',/occupied/);
  reject('reef-sort','>= 50','> 50',/exactly 50/);
  reject('reef-sound','"both", landing','"both", "east"',/tip/);
  reject('reef-return','"right", pod','"right", "gold"',/dry one/);
  reject('reef-return','move("right", pod)','move("right", "handle")\nlift("both",110)',/Pack the dry pod/);
});

test('survey commands are bounded and cannot evaluate arbitrary code',()=>{
  const mission=surveys[0];
  for (const src of ['import os', 'read("constructor")','read("__proto__")','read(["blue"])',
    'move("constructor", "blue")','reading = read("gold")\nif reading > 11:\nread("blue")',
    'reading = read("blue").constructor()', 'if "12" >= 12:\n    read("blue")',
    'for n in [1,2,3,4,5,6,7,8,9,10,11,12,13]:\n    for v in [1,2,3,4,5,6,7,8,9,10,11,12,13]:\n        read("blue")']) {
    assert.throws(()=>play(mission,src),err=>Number.isInteger(err.line));
  }
  const alt=source('reef-power').replace('move("left", "rail")\ngrip("left")\nmove("right", cell)',
    'with parallel():\n    move("right", cell)\n    move("left", "rail")\ngrip("left")');
  assert.equal(grade(play(mission,alt)).passed,true);
});

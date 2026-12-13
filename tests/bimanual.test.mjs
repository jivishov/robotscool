import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Group, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { makePair } from '../src/sim/openarm/arm.js';
import { facingPair } from '../src/sim/openarm/bimanual.js';
import { solveArm } from '../src/sim/openarm/kinematics.js';
import { stationAngles } from '../src/sim/robots/measured.js';
import { arms, advance, begin, missions, move, select } from '../src/sim/openarm/missions.js';
import { startSurvey } from '../src/sim/reef/model.js';
import { surveys } from '../src/sim/reef/sites.js';

const file = readFileSync(new URL('../public/openarm/bimanual.glb', import.meta.url));
const {scene} = await new GLTFLoader().parseAsync(file.buffer, '');
const model = scene.getObjectByName('openarm_body_link0');
const close = (actual, expected) => assert.ok(actual.distanceTo(new Vector3(...expected)) < 1e-6,
  actual.toArray() + ' vs ' + expected);

test('the official bimanual preset keeps both shoulders, wrist cameras and selective mirrors', () => {
  const body = model.clone();
  const sources = [];
  let triangles = 0, driven = 0;
  body.traverse(node => {
    if (node.userData.source) sources.push(node.userData.source);
    if (node.isMesh) triangles += node.geometry.index.count / 3;
    if (node.userData.axis) driven++;
  });
  assert.equal(sources.length, 25);
  assert.equal(new Set(sources).size, 14);
  assert.equal(triangles, 231178);
  assert.equal(driven, 18);
  const position = name => body.getObjectByName('openarm_'+name).getWorldPosition(new Vector3());
  close(position('body_zed_camera_center'), [.068645,.000967,.814038]);
  for (const [i,side] of arms.entries()) {
    const sign = i ? -1 : 1;
    close(position(side+'_base_link'), [0,sign*.030,.697]);
    close(position(side+'_camera_base_link'), [.025806,sign*.182799,.190161]);
    for (let n = 1; n <= 6; n++) {
      const link = body.getObjectByName('openarm_'+side+'_link'+n+'_visual');
      assert.equal(link.scale.y, side==='left' && n!==3 && n!==4 ? -1 : 1);
    }
  }
});

function checkLimits(body) {
  body.traverse(({userData,quaternion:q}) => {
    if (!userData.axis) return;
    const [x,y,z] = userData.axis;
    const angle = 2*Math.atan2(x*q.x+y*q.y+z*q.z,q.w);
    const [lo,hi] = userData.limits;
    assert.ok(lo<=angle && angle<=hi, userData.joint+' at '+angle);
  });
}

// Measure the centre between the pinch pads through the actual glTF pivots.
// Suturing adds either a 64 mm forceps or a 56 mm pivot collet.
const tip = (wrist, length) => wrist.localToWorld(new Vector3(-.00143,0,-.159-length));

test('the guided workcell reaches the programmed grips with the complete URDF tree', () => {
  const body = model.clone();
  const updates = makePair(new Group(),body);
  for (const mission of [...missions,...surveys]) {
    const fine = mission.world==='suturing', reef = mission.world==='reef';
    function check(poses) {
      for (const [i,side] of arms.entries()) {
        updates[i](poses[side],fine,reef);
        const wrist = body.getObjectByName('openarm_'+side+'_ee_base_link');
        close(tip(wrist,fine ? .064 : 0),poses[side].tip);
      }
      checkLimits(body);
    }
    let state = reef ? startSurvey(mission) : begin(mission);
    check(state.poses);
    if (reef) continue;
    for (const {arm,target:[x,,z]} of mission.steps) {
      const {contact,next} = advance(move(select(state,arm),x,z));
      check(contact);
      check(next.poses);
      state = next;
    }
  }
});

test('the full-size robot faces the learner on the two original metre-scale benches', () => {
  const colors = {left:0xff8844, right:0x16a999};
  const bayou = facingPair(new Group(),model.clone(),colors,.308,.442);
  const pad = facingPair(new Group(),model.clone(),colors,.370,.228);
  for (const [i,side] of arms.entries()) {
    const sign = i*2-1;
    const home = [sign*.188523,i ? -.170543 : .192543,.174439];
    bayou[side].set(stationAngles(side,home),.4);
    close(tip(bayou[side].wrist,0),home);
    pad[side].set(solveArm(sign,[122*sign,120,-25],56),.088);
    close(tip(pad[side].wrist,.056),[.122*sign,-.025,.120]);
  }
  checkLimits(bayou.body);
  checkLimits(pad.body);
});

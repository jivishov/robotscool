import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import loadMujoco from '@mujoco/mujoco';
import { MedicalWorld } from '../src/sim/medical-engine.js';
import { SO101_BASE_Z } from '../src/sim/joints.js';
import { objectNames } from '../src/sim/object-names.js';
import { compileProgram } from '../src/learning/python.js';
import { MEDICAL_MISSIONS, MEDICAL_SERIES } from '../src/learning/medical.js';
import { checkMedicalMission } from '../src/learning/medical-checks.js';

const ASSETS = new URL('../public/sim/', import.meta.url);
let world, singleArm;

before(async () => {
  // Use the installed single-threaded WebAssembly runtime and the same local
  // XMLs/meshes as the browser. The second model maps the original arm meshes.
  const mj = await loadMujoco();
  mj.FS.mkdir('/robot');
  mj.FS.mkdir('/robot/assets');
  const arm = await readFile(new URL('so101_lab_arm.xml', ASSETS), 'utf8');
  const files = ['so101_lab_arm.xml', 'classroom.xml', 'medical-lab.xml',
    ...[...arm.matchAll(/<mesh\s+file="([^"]+)"/g)].map(match => 'assets/' + match[1])];
  for (const file of files) {
    mj.FS.writeFile('/robot/' + file, await readFile(new URL(file, ASSETS)));
  }
  singleArm = mj.MjModel.mj_loadXML('/robot/classroom.xml');
  const lab = mj.MjModel.mj_loadXML('/robot/medical-lab.xml');
  world = new MedicalWorld(mj, lab, { model: singleArm, geomNames: objectNames(singleArm, 'geom') });
});
after(() => {
  world?.dispose();
  singleArm?.delete();
});

const pair = (left, right) => 'with together():\n    ' + left + '\n    ' + right;
const pickup = 'left.move(PICKUP)', output = 'right.move(OUTPUT)';
const leftIn = 'left.move(EXCHANGE)', leftOut = 'left.move(HOME)', rightIn = 'right.move(EXCHANGE)';
const start = pair(pickup, output);
const stage = ['left.close()', leftIn, 'left.open()', leftOut];
const receive = [rightIn, 'right.close()', output, 'right.open()'];
const dispatch = [pair(pickup, rightIn), 'right.close()', pair(leftOut, output), 'right.open()'];
const alternatives = [
  { id: 'med-left', correct: [pickup], nearMiss: [output, 'right.move(HOME)', pickup] },
  { id: 'med-right', correct: [output, 'right.close()', 'right.open()'], nearMiss: ['right.close()', output, 'right.open()'] },
  { id: 'med-together', correct: [start], nearMiss: [pickup, output] },
  { id: 'med-cradle', correct: [pickup, ...stage], nearMiss: [pickup, leftIn, 'left.open()', leftOut] },
  { id: 'med-relay', correct: receive, nearMiss: receive.slice(0, -1) },
  { id: 'med-clearance', correct: [leftIn, leftOut, rightIn], nearMiss: [pair(leftIn, rightIn)] },
  { id: 'med-dispatch', correct: dispatch, nearMiss: [pair(pickup, rightIn), 'right.close()', leftOut, output, 'right.open()'] },
  { id: 'med-finale', correct: [start, ...stage, ...receive], nearMiss: [pickup, output, ...stage, ...receive] }
];

function execute(id, lines) {
  const mission = MEDICAL_MISSIONS.find(m => m.id === id);
  const program = compileProgram(lines.join('\n'), 'medical');
  world.configure(mission.scene);
  world.reset();
  const trace = [];
  for (const beat of program.commands) {
    world.advance(world.startBeat(beat.actions));
    const state = world.state();
    trace.push({ ...beat, state });
    if (state.medical.impact) break;
  }
  const context = { program: mission.mode === 'sliders' ? null : program, trace, state: world.state() };
  return { context, result: checkMedicalMission(id, context) };
}

test('both native SO-101 bases meet the work mat at their compiled STL undersides', () => {
  const mesh = objectNames(singleArm, 'mesh').indexOf('base_so101_v2');
  assert.ok(mesh >= 0);
  const base = singleArm.geom_dataid.indexOf(mesh);
  const start = singleArm.mesh_vertadr[mesh] * 3;
  const xyz = singleArm.mesh_vert.subarray(start, start + singleArm.mesh_vertnum[mesh] * 3);
  for (const side of ['left', 'right']) {
    const id = world.maps[side][base];
    const [a,b,c] = world.data.geom_xmat.subarray(9*id+6, 9*id+9);
    const z = world.data.geom_xpos[id*3+2];
    let bottom = Infinity;
    for (let i=0; i<xyz.length; i+=3) {
      bottom = Math.min(bottom, z + a*xyz[i] + b*xyz[i+1] + c*xyz[i+2]);
    }
    assert.ok(Math.abs(bottom - SO101_BASE_Z) < 1e-6, side);
  }
});

test('both wrist cameras sit above the grippers and see the pinch point at home', () => {
  const { model, data } = world;
  const cameras = objectNames(model, 'cam'), bodies = objectNames(model, 'body');
  for (const side of ['left', 'right']) {
    const id = cameras.indexOf(side + '/wrist_cam');
    assert.equal(bodies[model.cam_bodyid[id]], side + '/wrist_camera');
    const palm = bodies.indexOf(side + '/gripper');
    const lens = data.cam_xpos.subarray(id*3, id*3+3);
    assert.ok(lens[2] > data.xpos[palm*3+2] + .04, side);
    const tip = world.arms[side].tip;
    const delta = Array.from(lens, (v,i) => data.site_xpos[tip*3+i] - v);
    // The optical axis is the negative third column of cam_xmat.
    const depth = delta.reduce((acc,v,i) => acc - v*data.cam_xmat[9*id+3*i+2], 0);
    assert.ok(depth / Math.hypot(...delta) > Math.cos(model.cam_fovy[id]*Math.PI/360));
  }
});

test('eight ordered teaching-lab chapters expose checkable goals, graduated hints and runnable Python starters', () => {
  assert.deepEqual(MEDICAL_SERIES.missions.map(m => m.id), alternatives.map(m => m.id));
  for (const mission of MEDICAL_MISSIONS) {
    assert.equal(mission.hints.length, 3);
    assert.ok(mission.goals.length >= 2 && mission.goals.length <= 3);
    if (mission.mode === 'python') assert.ok(compileProgram(mission.starter, 'medical').commands.length);
    assert.equal(checkMedicalMission(mission.id).passed, false);
  }
});

for (const {id, correct, nearMiss} of alternatives) {
  test(id + ' rejects a near miss and passes the corrected run after reset in MuJoCo', () => {
    const failure = execute(id, nearMiss);
    assert.equal(failure.result.passed, false, failure.result.message);
    if (id === 'med-clearance') {
      assert.equal(failure.context.state.medical.impact.kind, 'arm-arm');
      assert.match(failure.result.message, /touched/);
    }
    const attempt = execute(id, correct);
    assert.ok(attempt.result.passed, attempt.result.message);
    assert.equal(attempt.context.state.medical.impact, null);
    assert.ok(attempt.result.criteria.every(c => c.met));
  });
}

test('grouped source needs a matching measured beat with overlapping joint motion', () => {
  const repeat = execute('med-together', [pickup, output, start]);
  assert.ok(repeat.context.trace[2].state.medical.overlapTicks > 0);
  assert.equal(repeat.result.passed, false, 'two shoulders lifted at stations that had already been reached');
  const { context } = execute('med-together', [start]);
  assert.ok(context.trace[0].state.medical.overlapTicks > 0);
  const grade = patch => checkMedicalMission('med-together', { ...context, ...patch }).passed;
  assert.equal(grade({ program: null }), false);
  assert.equal(grade({ program: compileProgram([pickup, output].join('\n'), 'medical') }), false);
  const trace = structuredClone(context.trace);
  trace[0].state.medical.overlapTicks = 0;
  assert.equal(grade({ trace }), false);
});

test('a trace of the full relay must preserve custody, order, and stable contact at the finish', () => {
  const { context } = execute('med-finale', [start, ...stage, ...receive]);
  const grade = patch => checkMedicalMission('med-finale', { ...context, ...patch }).passed;
  for (const index of [1, 2, 6, 7]) {
    const trace = structuredClone(context.trace);
    const side = index < 3 ? 'left' : 'right';
    assert.equal(trace[index].state.medical.sample.heldBy, side);
    trace[index].state.medical.arms[side].grip = false;  // absent bilateral jaw contact
    assert.equal(grade({ trace }), false);
  }
  for (const missing of [3, 4, 5, 8]) {
    assert.equal(grade({ trace: context.trace.filter((_, i) => i !== missing) }), false);
  }
  for (const patch of [{ stable: false }, { support: null }, { heldBy: 'right' }]) {
    const state = structuredClone(context.state);
    Object.assign(state.medical.sample, patch);
    assert.equal(grade({ state }), false);
  }
});

test('an early visit to the shared cradle stays visible even if a later visit occurs in order', () => {
  const { result } = execute('med-clearance', [rightIn, 'right.move(HOME)', leftIn, leftOut, rightIn]);
  assert.equal(result.passed, false);
  assert.equal(result.criteria[0].met, true);
  assert.equal(result.criteria[1].met, false);
});

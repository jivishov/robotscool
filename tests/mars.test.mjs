import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JOINTS } from '../src/sim/joints.js';
import { ROUTES } from '../src/sim/routes.js';
import { compileProgram, admitMove } from '../src/learning/python.js';
import { checkMission } from '../src/learning/checks.js';
import { MISSIONS, MARS_MISSIONS, MARS_SERIES } from '../src/learning/missions.js';

const home = Object.fromEntries(JOINTS.map(j => [j.name, j.home]));
const empty = { held: false, wasLifted: false, delivered: false };
const gripping = { ...empty, held: true };
const airborne = { ...gripping, wasLifted: true };
const delivered = { held: false, wasLifted: true, delivered: true };
const programs = [
  '',
  'start = 32\narm.wrist(start - 20)',
  'arm.base(20)\narm.gripper(18)\narm.gripper(58)',
  'for sector in range(3):\n    arm.base(-30 + sector * 30)',
  'dock = -66\narm.shoulder(dock - 10)\narm.base(-35)\narm.shoulder(dock)',
  'arm.gripper(-8)\narm.shoulder(-76)',
  'arm.gripper(-8)\nif arm.holding():\n    arm.shoulder(-76)\narm.base(30)\narm.shoulder(-66)\narm.gripper(54)',
  'dock = -66\narm.shoulder(dock - 16)\narm.base(30)\narm.shoulder(dock)\narm.gripper(-8)\narm.shoulder(dock - 16)\narm.base(-35)\narm.shoulder(dock)\narm.gripper(54)'
];
const contacts = [
  [], [], [], [], [],
  [gripping, airborne],
  [gripping, airborne, airborne, airborne, delivered],
  [empty, empty, empty, gripping, airborne, airborne, airborne, delivered]
];

// Fixtures isolate the grader: browser_mars.py exercises MuJoCo itself.
function run(source, cargoSamples = []) {
  const program = compileProgram(source);
  let state = { joints: { ...home }, cargo: empty };
  const trace = [], decisions = [];
  for (const row of program.commands) {
    if (!admitMove(row, decisions, () => state.cargo.held)) continue;
    state = {
      joints: { ...state.joints, [row.joint]: row.value },
      cargo: cargoSamples[row.index] ?? state.cargo
    };
    trace.push({ ...row, state });
  }
  return { program, decisions, trace, state };
}
function parked(index) {
  const { target, distanceCm } = ROUTES[index];
  return {
    x: target.x, y: target.y, heading: target.heading, speed: 0, turnRate: 0,
    chapter: index + 1, aligned: true, parked: true, target, traveledDistance: distanceCm / 100
  };
}

function atStation(index, context) {
  const rover = parked(index);
  return {
    ...context, state: { ...context.state, rover },
    trace: context.trace?.map(row => ({ ...row, state: { ...row.state, rover } }))
  };
}

function grade(index, context) { return checkMission(MARS_MISSIONS[index].id, atStation(index, context)); }

test('Mars keeps its eight rover routes and continues with two OpenArm missions', () => {
  assert.equal(MISSIONS.length, 8);
  assert.equal(ROUTES.length, 8);
  assert.equal(MARS_MISSIONS.length, 10);
  assert.equal(MARS_SERIES.missions, MARS_MISSIONS);
  const ids = [...MISSIONS, ...MARS_MISSIONS].map(m => m.id);
  assert.equal(new Set(ids).size, 18);
  MARS_MISSIONS.forEach((m, i) => {
    assert.equal(m.scene.setting, 'mars');
    assert.equal(m.scene.chapter, i + 1);
    assert.equal(new Set(m.hints).size, 3);
    assert.equal(m.mode, i ? 'python' : 'sliders');
  });
  assert.equal(MARS_MISSIONS[ROUTES.length - 1].scene.route, 'return');
  assert.deepEqual(MARS_MISSIONS.slice(ROUTES.length).map(m => m.scene.openarm), ['sample', 'sensor']);
});

test('relay checks both measured axes rather than just control targets', () => {
  const targets = { base: -30, roll: 45 };
  assert.equal(grade(0, { state: { joints: home, targets } }).passed, false);
  assert.deepEqual(grade(0, { state: { joints: { ...home, base: -30 } } }).criteria.map(c => c.met), [true,false]);
  assert.equal(grade(0, { state: { joints: targets } }).passed, true);
});

for (const [i, m] of MARS_MISSIONS.slice(0, ROUTES.length).entries()) {
  if (!i) continue;
  test('Mars solution: ' + m.title, () => {
    assert.equal(grade(i, run(programs[i], contacts[i])).passed, true);
    assert.equal(grade(i, { state: { joints: { ...home, ...m.targets }, cargo: delivered } }).passed, false);
  });
}

test('lens correction must use a saved starting tilt', () => {
  const context = run('start = 32\narm.wrist(12 + 0 * start)');
  assert.deepEqual(grade(1, context).criteria.map(c => c.met), [true, false]);
  const blocked = run(programs[1]);
  blocked.trace[0].state.joints.wrist = 32;
  assert.equal(grade(1, blocked).passed, false);
});

test('the gripper must try both openings at the packing station', () => {
  const wrong = run('arm.gripper(18)\narm.base(20)\narm.gripper(58)');
  assert.deepEqual(grade(2, wrong).criteria.map(c => c.met), [true, false]);
});

test('three measured headings need one active, angle-changing loop index', () => {
  const literal = run('arm.base(-30)\narm.base(0)\narm.base(30)');
  assert.deepEqual(grade(3, literal).criteria.map(c => c.met), [true,false]);
  const decorative = run('angle = -30\nfor sector in range(3):\n    arm.base(angle + 0 * sector)\n    angle = angle + 30');
  assert.deepEqual(grade(3, decorative).criteria.map(c => c.met), [true,false]);
  const intermediate = run('for i in range(3):\n    bearing = (i - 1) * 30\n    arm.base(bearing)');
  assert.equal(grade(3, intermediate).passed, true);
});

test('repeating a correct ridge route after an unsafe crossing fails', () => {
  assert.equal(grade(4, run(MARS_MISSIONS[4].starter)).passed, false);
  const context = run('arm.base(-3)\n' + programs[4]);
  assert.deepEqual(grade(4, context).criteria.map(c => c.met), [false, true]);
});

test('capsule needs both actual grip and later lift at the source', () => {
  assert.equal(grade(5, run(programs[5])).passed, false);
  assert.equal(grade(5, run(programs[5], [gripping, gripping])).passed, false);
  const lost = run(programs[5] + '\narm.gripper(54)', [gripping, airborne, { ...empty, wasLifted:true }]);
  assert.equal(grade(5, lost).passed, false);
});

test('only a positive contact decision guarding the first physical lift counts', () => {
  const unguarded = programs[6].replace('if arm.holding():\n    ', '');
  assert.deepEqual(grade(6, run(unguarded, contacts[6])).criteria.map(c => c.met), [false,true]);
  const wrongMove = unguarded.replace('arm.base(30)', 'if arm.holding():\n    arm.base(30)');
  assert.equal(grade(6, run(wrongMove, contacts[6])).passed, false);
  const context = run(programs[6], contacts[6]);
  assert.equal(grade(6, { ...context, decisions: [] }).passed, false);
  assert.equal(grade(6, { ...context, decisions: [{ ...context.decisions[0], value:false }] }).passed, false);
  const skipped = run('if arm.holding():\n    arm.shoulder(-76)');
  assert.equal(skipped.trace.length, 0);
  assert.equal(skipped.state.joints.shoulder, home.shoulder);
  assert.match(grade(6, skipped).message, /false.*skipped/);
});

test('return transfer needs open approach, two high turns, shared setting, physical landing', () => {
  assert.equal(grade(7, run(programs[7])).passed, false);
  const stillHeld = [...contacts[7].slice(0, -1), airborne];
  assert.equal(grade(7, run(programs[7], stillHeld)).passed, false);
  const direct = programs[7].replaceAll('dock - 16', '-82').replaceAll('arm.shoulder(dock)', 'arm.shoulder(-66)');
  assert.deepEqual(grade(7, run(direct, contacts[7])).criteria.map(c => c.met), [true,true,false]);
  const earlyMove = run('arm.base(30)\n' + programs[7], [empty, ...contacts[7]]);
  assert.deepEqual(grade(7, earlyMove).criteria.map(c => c.met), [false,false,true]);
  assert.equal(grade(7, run(programs[6], contacts[6])).passed, false);
});

test('driving starts at the previous science stop, with real distance between each pair', () => {
  ROUTES.forEach((leg, index) => {
    if (index) assert.deepEqual(leg.start, ROUTES[index - 1].target);
    const displacement = Math.hypot(leg.target.x - leg.start.x, leg.target.y - leg.start.y);
    assert.ok(Math.abs(displacement * 100 - leg.distanceCm) < 0.01);
    assert.ok(leg.distanceCm >= 15);
    assert.equal(leg.chapter, MARS_MISSIONS[index].scene.chapter);
  });
});

test('correct arm state at a wrong stop, without travel, while moving, or without Park cannot pass', () => {
  for (let i = 0; i < ROUTES.length; i++) {
    const mission = MARS_MISSIONS[i];
    const context = atStation(i, i ? run(programs[i], contacts[i]) : {state:{joints:{base:-30, roll:45}}});
    const dock = context.state.rover;
    assert.ok(checkMission(mission.id, context).passed);
    for (const invalid of [
      undefined, {...dock, chapter:0}, {...dock, x:dock.x + 0.02}, {...dock, heading:dock.heading + 8},
      {...dock, speed:0.08}, {...dock, turnRate:4}, {...dock, aligned:false},
      {...dock, target:ROUTES[(i + 1) % ROUTES.length].target}, {...dock, parked:false},
      {...dock, traveledDistance:0}
    ]) {
      const result = checkMission(mission.id, {...context, state:{...context.state,rover:invalid}});
      assert.equal(result.passed, false);
      assert.equal(result.navigation.met, false);
      assert.ok(result.criteria.every(c => !c.met));
    }
  }
});

test('arm work at an earlier stop cannot be replayed after driving and parking', () => {
  const context = atStation(2, run(programs[2]));
  context.trace[1].state = {...context.trace[1].state, rover:parked(1)};
  const result = checkMission('mars-seal', context);
  assert.equal(result.passed, false);
  assert.equal(result.navigation.met, true);
  assert.match(result.message, /again.*parked/);
});

test('progress feedback distinguishes a wrong location, wrong heading and a missing brake', () => {
  const rover = parked(1);
  const status = patch => checkMission('mars-horizon', {state:{rover:{...rover,...patch}}}).message;
  assert.match(status({x:rover.x + 0.3}), /30 cm away/);
  assert.match(status({heading:rover.heading + 15}), /15° right/);
  assert.match(status({heading:rover.heading - 15}), /15° left/);
  assert.match(status({parked:false}), /Choose Park/);
});

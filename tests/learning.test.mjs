import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MISSIONS, compileProgram, checkMission, LearnerError, pythonForJoint } from '../src/learning/index.js';
import { JOINTS } from '../src/sim/joints.js';

// Measured-state fixtures isolate grading from the real MuJoCo integration suite.
const home = Object.fromEntries(JOINTS.map(joint => [joint.name, joint.home]));
const programs = [
  '',
  'arm.base(-25)',
  'arm.base(25)\narm.base(-25)\narm.base(0)',
  'arm.gripper(20)\narm.gripper(70)',
  'span = 35\narm.base(span)\narm.base(-span)',
  'for pulse in range(3):\n    arm.gripper(15)\n    arm.gripper(65)',
  'arm.base(-40)\narm.gripper(65)\narm.base(0)',
  'dock = -66\narm.gripper(-8)\narm.shoulder(dock - 10)\narm.base(30)\narm.shoulder(dock)\narm.gripper(54)'
];

function trial(source, cargoReports = []) {
  const program = compileProgram(source);
  const joints = { ...home };
  const trace = program.commands.map(cmd => {
    joints[cmd.joint] = cmd.value;
    return { ...cmd, state: { joints: { ...joints }, cargo: cargoReports[cmd.index] ?? {} } };
  });
  return { program, trace, state: trace.at(-1).state };
}

const reports = [
  { held: true, wasLifted: false }, { held: true, wasLifted: true },
  { held: true, wasLifted: true }, { held: true, wasLifted: true },
  { held: false, wasLifted: true, delivered: true }
];

test('first mission checks measured joints, with tolerance for small physical settling errors', () => {
  const first = MISSIONS[0].id;
  let report = checkMission(first, { state: { joints: home, targets: { base: 30, gripper: 25 } } });
  assert.equal(report.passed, false);
  report = checkMission(first, { state: { joints: { base: 29.8, gripper: 26.1 } } });
  assert.equal(report.passed, true);
  assert.ok(report.criteria.every(c => c.met));
});

for (const [i, mission] of MISSIONS.entries()) {
  if (!i) continue;
  test(mission.title + ' accepts its completed route', () => {
    const context = trial(programs[i], i === 7 ? reports : []);
    assert.equal(checkMission(mission.id, context).passed, true);
  });
  test(mission.title + ' rejects direct manual positioning with no completed program', () => {
    assert.equal(checkMission(mission.id, { state: { joints: { ...home, ...mission.targets }, cargo: reports[4] } }).passed, false);
  });
}

test('sequencing checks intermediate actual poses and their order', () => {
  const id = MISSIONS[2].id;
  assert.equal(checkMission(id, trial('arm.base(-25)\narm.base(25)\narm.base(0)')).passed, false);
  const context = trial(programs[2]);
  context.trace[0].state.joints.base = 10;
  assert.equal(checkMission(id, context).passed, false);
  assert.equal(checkMission(id, trial('arm.base(0)')).passed, false);
});

test('a saved value must drive both mirror moves even if literal waypoints are right', () => {
  const id = MISSIONS[4].id;
  const literals = trial('span = 35\narm.base(35)\narm.base(-35)');
  assert.deepEqual(checkMission(id, literals).criteria.map(c => c.met), [true, false]);
  const redefined = trial('span = 35\narm.base(span)\nspan = -35\narm.base(span)');
  assert.equal(checkMission(id, redefined).passed, false);
  const canceled = trial('span = 35\narm.base(35 + span * 0)\narm.base(span - span - 35)');
  assert.equal(checkMission(id, canceled).passed, false);
  const unrelated = trial('spare = 0\narm.base(spare + 35)\narm.base(spare - 35)');
  assert.equal(checkMission(id, unrelated).passed, false);
  const alias = trial('span = 35\nother = -span\narm.base(span)\narm.base(other)');
  assert.equal(checkMission(id, alias).passed, true);
});

test('loop checkpoint requires the pulses to come from three iterations of one loop', () => {
  const pair = 'arm.gripper(15)\narm.gripper(65)\n';
  const id = MISSIONS[5].id;
  assert.deepEqual(checkMission(id, trial(pair.repeat(3))).criteria.map(c => c.met), [true, false]);
  const once = trial('for pulse in range(1):\n    arm.gripper(15)\n    arm.gripper(65)\n' + pair.repeat(2));
  assert.equal(checkMission(id, once).passed, false);
  assert.equal(checkMission(id, trial(programs[5] + '\n' + pair)).passed, false);
});

test('repair requires the gripper to open while still at the negative station', () => {
  const wrong = trial('arm.base(-40)\narm.base(30)\narm.gripper(65)\narm.base(0)');
  assert.equal(checkMission(MISSIONS[6].id, wrong).passed, false);
  assert.throws(() => compileProgram(MISSIONS[6].starter), e => e instanceof LearnerError && e.line === 2 && e.message.includes('gripper'));
  assert.equal(checkMission(MISSIONS[6].id, trial(programs[6])).passed, true);
});

test('transfer requires a physical lift and landing plus a shared shoulder setting', () => {
  const id = MISSIONS[7].id;
  assert.equal(checkMission(id, trial(programs[7])).passed, false);
  const airborne = reports.map(({ delivered, ...rest }) => rest);
  assert.equal(checkMission(id, trial(programs[7], airborne)).passed, false);
  const literal = programs[7].replace('arm.shoulder(dock - 10)', 'arm.shoulder(-76)');
  assert.deepEqual(checkMission(id, trial(literal, reports)).criteria.map(c => c.met), [true, false, true]);
});

test('Python arithmetic, variables, loop indices, comments, and indentation', () => {
  const source = [
    '# Tune the cycle', 'start = 2 + 3 * 4', 'for i in range(2):',
    '    arm.base(start + i)', '    for j in range(1):', '        arm.wrist(-(4 + 5))',
    'arm.roll(90) # finish'
  ].join('\r\n');
  assert.deepEqual(compileProgram(source).commands.map(c => c.value), [14, -9, 15, -9, 90]);
  assert.equal(pythonForJoint('shoulder', -65.9), 'arm.shoulder(-66)');
  assert.throws(() => pythonForJoint('missing', 0), TypeError);
});

test('all six joints share physics limits with the Python interface', () => {
  for (const joint of JOINTS) {
    assert.equal(compileProgram(pythonForJoint(joint.name, joint.max)).commands[0].value, joint.max);
    assert.equal(compileProgram(pythonForJoint(joint.name, joint.min)).commands[0].value, joint.min);
    assert.throws(() => compileProgram(pythonForJoint(joint.name, joint.max + 1)), LearnerError);
  }
});

test('unsupported operations have line-specific errors, with no partial command plan', () => {
  const badLines = [
    'import os', 'fetch(1)', 'arm.base(window.location)', 'arm.base([1])', 'open("a")',
    'while True:', 'arm.base(3); arm.base(4)', 'arm.base(missing)', 'arm.unknown(0)',
    'arm.base(4.5)', 'arm.base(3 ** 2)', 'arm.base(110 + 1)', 'arm.base(4', 'if = 9'
  ];
  for (const text of badLines) {
    assert.throws(() => compileProgram('arm.base(0)\n' + text), e => e instanceof LearnerError && e.line === 2, text);
  }
  assert.equal(compileProgram('arm.base(0)').commands.length, 1);
});

test('source, nesting, arithmetic, repeat counts, output and interpreter work are bounded', () => {
  const bad = [
    '', 'x = 0', '#'.repeat(3601), '\n'.repeat(65), 'x'.repeat(151),
    'for i in range(13):\n    arm.base(0)', 'for i in range(-1):\n    arm.base(0)',
    'for i in range(12):\n  for j in range(12):\n    arm.base(0)',
    'for i in range(2):\n  for j in range(2):\n    for k in range(2):\n      arm.base(0)',
    'for i in range(12):\n  for j in range(12):\n    x = (10 + 5) * (20 + 2) + (13 - 1)\narm.base(0)',
    'arm.base(' + '('.repeat(25) + '0' + ')'.repeat(25) + ')', 'x = 999 * 999\narm.base(x)',
    'for i in range(2):', 'for i in range(2):\n\tarm.base(2)', '  arm.base(0)'
  ];
  for (const text of bad) assert.throws(() => compileProgram(text), LearnerError, text);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  SKILLS_HOME, SKILLS_START, SKILLS_MISSIONS, SKILLS_SERIES, compileSkillsProgram, checkSkillsMission
} from '../src/learning/skills.js';
import { compileProgram, LearnerError } from '../src/learning/python.js';
import { startSkills, finishCommand } from '../src/sim/skills/program.js';

const inspect = 'turn(-20)\nwait(1)\nturn(0)\nwait(1)\nturn(20)\nwait(1)';
const trip = 'turn(-20)\nclose_gripper()\nturn(20)\nopen_gripper()';
const solutions = {
  'skills-home': 'home()',
  'skills-shoulder': 'shoulder(30)',
  'skills-elbow': 'elbow(30)',
  'skills-gripper': 'open_gripper()\nclose_gripper()',
  'skills-timed': 'shoulder(30)\nwait(1)\nhome()',
  'skills-wave': 'for i in range(3):\n    wrist(15)\n    wrist(-15)',
  'skills-inspect': inspect,
  'skills-place': 'bin_angle = 20\nturn(-20)\nclose_gripper()\nturn(bin_angle)\nopen_gripper()\nhome()',
  'skills-relay': 'for i in range(2):\n    turn(-20)\n    close_gripper()\n    turn(20)\n    open_gripper()\nhome()',
  'skills-factory': inspect + '\nturn(-20)\nclose_gripper()\nturn(20)\nwait(1)\nopen_gripper()\nhome()'
};

function attempt(id, source) {
  const mission = SKILLS_MISSIONS.find(m => m.id === id);
  const cell = compileSkillsProgram(source).reduce(finishCommand, startSkills(mission.scene));
  return grade(id, cell);
}

function grade(id, cell, status = 'complete') {
  const skills = {...cell, status};
  return {skills, ...checkSkillsMission(id, {state: {skills}})};
}

test('the toy factory introduces Python through six block lessons and four Python-only missions', () => {
  assert.equal(SKILLS_SERIES.id, 'skills');
  assert.equal(SKILLS_SERIES.title, 'Python Skills');
  assert.deepEqual(SKILLS_SERIES.missions.map(m => m.id), Object.keys(solutions));
  for (const [i, m] of SKILLS_MISSIONS.entries()) {
    assert.equal(m.mode, 'python');
    assert.equal(m.scene.setting, 'skills');
    assert.equal(m.scene.chapter, i + 1);
    assert.equal(!!m.blocks, i < 6);
    assert.equal(!!m.blockStarter, i >= 2 && i < 6);
    assert.equal(m.hints.length, 3);
    assert.ok(m.tutorial && m.reference.length && m.goals.length);
    assert.deepEqual(startSkills(m.scene).pose, i ? SKILLS_HOME : SKILLS_START);
    assert.equal(checkSkillsMission(m.id).passed, false);
    if (i < 2) assert.equal(m.starter, '');
    else assert.equal(attempt(m.id, m.starter).passed, false, m.id);
  }
});

for (const [id, source] of Object.entries(solutions)) {
  test(id + ' credits completed runs and rejects halted or blocked ones', () => {
    const result = attempt(id, source);
    assert.ok(result.passed, result.message);
    assert.ok(result.criteria.every(c => c.met));
    for (const status of ['running', 'blocked', 'stopped']) {
      assert.equal(grade(id, result.skills, status).passed, false);
    }
  });
}

test('the checkpoints use actual angles, finger order and pauses in the raised pose', () => {
  assert.equal(attempt('skills-home', 'shoulder(0)').passed, false);
  assert.equal(attempt('skills-shoulder', 'shoulder(30)\nhome()').passed, false);
  assert.equal(attempt('skills-elbow', 'shoulder(30)\nelbow(30)').passed, false);
  assert.equal(attempt('skills-elbow', 'shoulder(30)\nshoulder(0)\nelbow(30)').passed, false);
  assert.equal(attempt('skills-gripper', 'close_gripper()\nopen_gripper()').passed, false);
  assert.equal(attempt('skills-timed', 'wait(1)\nshoulder(30)\nhome()').passed, false);
  assert.equal(attempt('skills-timed', 'shoulder(30)\nhome()\nwait(1)').passed, false);
  const replaced = attempt('skills-timed', solutions['skills-timed']).skills;
  replaced.trace[1].pose.shoulder = 0;
  assert.equal(grade('skills-timed', replaced).passed, false);
});

test('a wave needs both tilts in each of three iterations of one loop', () => {
  const id = 'skills-wave';
  const pair = 'wrist(15)\nwrist(-15)\n';
  assert.equal(attempt(id, pair.repeat(3)).passed, false);
  assert.equal(attempt(id, solutions[id].replace('range(3)', 'range(2)')).passed, false);
  assert.equal(attempt(id, 'for k in range(3):\n    wrist(15)\nwrist(-15)').passed, false);
  assert.equal(attempt(id, 'tilt = 15\nfor k in range(3):\n    wrist(tilt)\n    wrist(-tilt)').passed, true);
});

test('inspection needs a wait at each stop in order', () => {
  assert.equal(attempt('skills-inspect', inspect.replace('turn(0)\nwait(1)', 'turn(0)')).passed, false);
  assert.equal(attempt('skills-inspect', inspect.replace('turn(-20)', 'turn(20)')).passed, false);
  assert.equal(attempt('skills-inspect', 'for i in range(3):\n    turn(i * 20 - 20)\n    wait(2)').passed, true);
});

test('a saved value must really control a successful delivery', () => {
  const id = 'skills-place';
  const literal = attempt(id, 'bin_angle = 20\n' + trip + '\nhome()');
  assert.equal(literal.skills.cargo.delivered, 1);
  assert.deepEqual(literal.criteria.map(c => c.met), [true, false, true]);
  assert.equal(attempt(id, solutions[id].replace('turn(bin_angle)', 'turn(20 + bin_angle * 0)')).passed, false);
  assert.equal(attempt(id, solutions[id].replace('turn(bin_angle)', 'turn(20)\nturn(bin_angle)')).passed, false);
  assert.equal(attempt(id, solutions[id].replaceAll('bin_angle', 'storage')).passed, true);
  const misplaced = attempt(id, solutions[id].replace('turn(bin_angle)', 'turn(-bin_angle)'));
  assert.equal(misplaced.skills.cargo.misplaced, true);
  assert.equal(misplaced.passed, false);
  assert.match(misplaced.message, /storage/);
  assert.equal(attempt(id, 'elbow(30)\n' + solutions[id]).passed, false);
  assert.equal(attempt(id, 'turn(-20)\nclose_gripper()\nhome()').skills.cargo.misplaced, true);
});

test('relay requires two verified trips within a shared loop and home afterward', () => {
  const id = 'skills-relay';
  const twice = attempt(id, trip + '\n' + trip + '\nhome()');
  assert.equal(twice.skills.cargo.delivered, 2);
  assert.equal(twice.passed, false);
  assert.equal(attempt(id, solutions[id].replace('home()', '    home()')).passed, false);
  assert.equal(attempt(id, solutions[id].replace('range(2)', 'range(3)')).passed, false);
  assert.equal(attempt(id, solutions[id].replace('turn(-20)', 'turn(0)')).passed, false);
});

test('mini factory must inspect before pickup and settle while still holding the crate', () => {
  const id = 'skills-factory';
  const noPause = attempt(id, inspect + '\n' + trip + '\nwait(1)\nhome()');
  assert.deepEqual(noPause.criteria.map(c => c.met), [true, false, true]);
  const lateScan = solutions[id].slice(inspect.length + 1).replace('home()', inspect + '\nhome()');
  assert.equal(attempt(id, lateScan).passed, false);
  assert.equal(attempt(id, solutions[id].replace('open_gripper()', 'turn(0)\nturn(20)\nopen_gripper()')).passed, false);
  assert.equal(attempt(id, solutions[id].replace('home()', 'wait(1)')).passed, false);
});

test('the classroom parser preserves source lines, bounds angles and isolates the command vocabulary', () => {
  const atLine = line => e => e instanceof LearnerError && e.line === line && !!e.message;
  const limits = {turn: [-30, 30], shoulder: [-25, 35], elbow: [-30, 45], wrist: [-35, 35], wait: [1, 3]};
  for (const [name, [low, high]] of Object.entries(limits)) {
    assert.deepEqual(compileSkillsProgram(name + '(' + low + ')\n' + name + '(' + high + ')').map(c => c.value), [low, high]);
    for (const n of [low - 1, high + 1]) {
      assert.throws(() => compileSkillsProgram('home()\n' + name + '(' + n + ')'), atLine(2));
    }
  }
  for (const line of ['open_gripper(2)', 'home(0)', 'wait()', 'turn = 1', 'arm.base(0)', 'rover.park()', 'import os', 'while True:']) {
    assert.throws(() => compileSkillsProgram('# test\n' + line), atLine(2));
  }
  assert.throws(() => compileProgram('shoulder(10)', 'mars'), atLine(1));
  assert.throws(() => compileSkillsProgram('for i in range(13):\n    home()'), atLine(1));
  assert.throws(() => compileSkillsProgram('for i in range(12):\n    for j in range(12):\n        home()'), atLine(3));
  assert.deepEqual(compileSkillsProgram(solutions['skills-wave']).map(c => c.line), [2, 3, 2, 3, 2, 3]);
});

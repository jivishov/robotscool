import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compileProgram, admitMove, LearnerError } from '../src/learning/python.js';

test('a grip check samples once per entry and a repeated check samples again', () => {
  const { commands } = compileProgram([
    'for i in range(2):',
    '    if arm.holding():',
    '        arm.gripper(54)',
    '        arm.shoulder(-76)',
    'arm.base(0)',
  ].join('\n'));
  const decisions = [];
  const samples = [false, true];
  const allowed = commands.filter(command => admitMove(command, decisions, () => samples.shift()));
  assert.deepEqual(allowed.map(command => command.joint), ['gripper', 'shoulder', 'base']);
  assert.deepEqual(decisions.map(check => check.value), [false, true]);
  assert.equal(decisions[0].line, 2);
  assert.notEqual(decisions[0].id, decisions[1].id);
  assert.equal(samples.length, 0);
});

test('grip checks validate bounded moves before execution and reject other expressions', () => {
  for (const source of [
    'if arm.holding(1):\n    arm.base(5)',
    'if window.confirm():\n    arm.base(5)',
    'if arm.holding():\n    x = 12',
    'if arm.holding():\n    arm.base(111)',
    'if arm.holding():\narm.base(5)',
    'if arm.holding():\n    if arm.holding():\n        arm.base(5)',
  ]) assert.throws(() => compileProgram(source), LearnerError, source);
});

test('the survey compiler distinguishes moves driven by a loop index from canceled expressions', () => {
  const { commands } = compileProgram([
    'step = 15',
    'for mark in range(3):',
    '    bearing = (mark - 1) * step',
    '    arm.base(bearing)',
    '    arm.roll(80 + mark * 0)',
    '    arm.elbow(60 + mark - mark)',
  ].join('\n'));
  assert.deepEqual(commands.filter(move => move.joint === 'base').map(move => move.value), [-15, 0, 15]);
  for (const move of commands) {
    assert.deepEqual(move.loopIndexes, move.joint === 'base' ? [2] : []);
  }
});

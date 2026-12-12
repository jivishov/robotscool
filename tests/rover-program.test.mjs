import test from 'node:test';
import assert from 'node:assert/strict';
import {compileProgram} from '../src/learning/python.js';

test('route programs compile signed local moves before the original arm trace', () => {
  const {commands} = compileProgram('step = 10\nrover.turn(-15)\nfor hop in range(2):\n    rover.drive(step)\nrover.park()\narm.base(step)');
  assert.deepEqual(commands.slice(0,4).map(c => [c.index,c.rover,c.value]), [
    [0,'turn',-15],[1,'drive',10],[2,'drive',10],[3,'park',null]
  ]);
  assert.equal(commands[4].index,4);
  assert.deepEqual(commands[4].variables,['step']);
});

test('navigation syntax, distance, order and total work are checked before any movement', () => {
  for (const input of ['rover.park(5)', 'rover.drive()', 'rover.drive(101)', 'rover.turn(-181)',
    'rover = 3','rover.move(5)','rover.drive(5, 7)','arm.base(0)\nrover.park()',
    'if arm.holding():\n    rover.park()', 'for i in range(4):\n    rover.drive(100)',
    'for i in range(4):\n    rover.turn(180)', 'rover.drive(window.location)']) {
    assert.throws(() => compileProgram(input), { name: 'LearnerError' }, input);
  }
});

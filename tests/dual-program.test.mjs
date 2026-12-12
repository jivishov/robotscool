import test from 'node:test';
import assert from 'node:assert/strict';
import {compileProgram} from '../src/learning/python.js';

const compile = source => compileProgram(source, 'medical');

test('together groups exactly two independent actuator requests with one source line', () => {
  const p = compile('left.open()\nwith together():\n    right.move(OUTPUT)\n    left.move(PICKUP)\nright.close()');
  assert.deepEqual(p.commands, [
    {index: 0, line: 1, actions: [{arm: 'left', action: 'open'}]},
    {index: 1, line: 2, actions: [
      {arm: 'right', action: 'move', target: 'OUTPUT'}, {arm: 'left', action: 'move', target: 'PICKUP'}]},
    {index: 2, line: 5, actions: [{arm: 'right', action: 'close'}]},
  ]);
  assert.equal(compile('n = 2\nfor beat in range(n):\n    with together():\n        left.open()\n        right.close()').commands.length, 2);
});

test('lab grammar validates activity, argument, side, group shape and budget before moving', () => {
  const invalid = [
    'left = 1\nleft.open()', 'for right in range(2):\n    left.open()',
    'right.move(PICKUP)', 'left.move(OUTPUT)', 'left.move("HOME")', 'left.move(HOME + 1)', 'left.close(2)',
    'arm.base(2)', 'rover.park()', 'left.destroy()', 'with together():\n    left.open()',
    'with together():\n    left.move(HOME)\n    left.close()',
    'with together():\n    left.open()\n    right.open()\n    left.close()',
    'with together():\n    for i in range(2):\n        right.close()\n    left.open()',
    'for i in range(12):\n    for j in range(6):\n        left.open()',
  ];
  for (const code of invalid) assert.throws(() => compile(code), {name: 'LearnerError'}, code);
  assert.throws(() => compileProgram('left.open()'), /Bayou Shift/);
  // Existing Field Crew drafts may already use 'left' as an angle variable.
  assert.equal(compileProgram('left = 15\narm.base(left)').commands[0].value, 15);
});

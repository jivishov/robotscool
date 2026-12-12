import assert from 'node:assert/strict';
import test from 'node:test';
import {
  OPENARM_MARS, OPENARM_SUTURING, checkOpenArmMission, compileOpenArmProgram,
  openArmCommand, openArmCue
} from '../src/learning/openarm.js';
import { compileSuturingProgram, ProgramError } from '../src/learning/suturing-python.js';
import { begin, missions } from '../src/sim/openarm/missions.js';

const firstDraw = `move("left", "tab")
grip("left")
move("right", "B1")
drive("right", "A1")
move("left", "catch")
draw("left")`;
const programs = {
  sample: `move("left", "handle")
grip("left")
move("right", "basalt")
lift("right")
move("right", "opening")
drop("right")
move("right", "lid")
seal("right")`,
  sensor: `move("left", "handle")
grip("left")
move("right", "handle")
lift("right")
move("both", "marker")
deploy("both")`,
  interrupted: firstDraw + `
move("left", "rest")
park("left")
move("both", "knot")
tighten("both")`,
  mattress: firstDraw + `
move("left", "A2")
drive("left", "B2")
move("right", "catch")
draw("right")
move("right", "rest")
park("right")
move("both", "knot")
tighten("both")`
};

const start = id => begin(missions.find(m => m.id === id));
const execute = (state, source) => compileOpenArmProgram(source)
  .reduce((cell, action) => openArmCommand(cell, action).next, state);
const grade = (lesson, cell, status = 'complete', error) =>
  checkOpenArmMission(lesson.id, {state: {openarm: {...cell, status, error}}});
const errorAt = (line, message) => error =>
  error instanceof ProgramError && error.line === line && message.test(error.message);

for (const lesson of [...OPENARM_MARS, ...OPENARM_SUTURING]) {
  const id = lesson.scene.openarm;
  test(lesson.title + ' has a runnable guide and earns each goal only after contact', () => {
    assert.equal(lesson.mode, 'python');
    assert.equal(lesson.hints.length, 3);
    assert.equal(lesson.goals.length, 3);
    assert.equal(checkOpenArmMission(lesson.id).passed, false);
    let cell = start(id);
    for (const line of programs[id].split('\n')) {
      assert.equal(openArmCue(cell).command, line);
      assert.ok(lesson.reference.some(([command]) => command === line), line);
      assert.equal(grade(lesson, cell).passed, false);
      const action = compileOpenArmProgram(line)[0];
      const {next, contact} = openArmCommand(cell, action);
      assert.equal(!!contact, action.kind !== 'move');
      assert.equal(next.step, cell.step + Number(!!contact));
      cell = next;
    }
    const result = grade(lesson, cell);
    assert.equal(openArmCue(cell), null);
    assert.equal(result.passed, true, result.message);
    assert.ok(result.criteria.every(c => c.met));
    if (lesson.rubrics) assert.deepEqual(result.criteria.map(c => c.domain), lesson.rubrics);
    assert.equal(grade(lesson, cell, 'stopped').passed, false);
    assert.equal(grade(lesson, cell, 'running').passed, false);
    assert.throws(() => execute(cell, 'grip("left")'), errorAt(1, /extra command/));
    const blocked = grade(lesson, cell, 'blocked', 'Extra command on the last line.');
    assert.equal(blocked.passed, false);
    assert.match(blocked.message, /Extra command/);
  });

  test(lesson.title + ' starter makes partial progress and has a clear next step', () => {
    let cell = start(id);
    let error;
    for (const action of compileOpenArmProgram(lesson.starter)) {
      try {
        cell = openArmCommand(cell, action).next;
      } catch (e) {
        assert.ok(e instanceof ProgramError);
        assert.equal(e.line, action.line);
        error = e.message;
        break;
      }
    }
    const result = grade(lesson, cell, error ? 'blocked' : 'complete', error);
    assert.equal(result.passed, false);
    assert.ok(result.criteria.some(c => c.met));
    assert.ok(result.message.includes(openArmCue(cell).command), result.message);
  });
}

test('an approach needs real tool alignment and both linked tips must stay in place', () => {
  const poised = execute(start('sensor'), programs.sensor.split('\n').slice(0, -1).join('\n'));
  for (const arm of ['left', 'right']) {
    const shifted = structuredClone(poised);
    shifted.poses[arm].tip[0] += 4;
    assert.throws(() => execute(shifted, 'deploy("both")'), errorAt(1, /Line up/));
  }
  assert.throws(() => execute(start('sample'), 'grip("left")'), errorAt(1, /handle/));
  assert.throws(() => execute(start('sensor'), OPENARM_MARS[1].starter), errorAt(6, /pair/));
  assert.equal(grade(OPENARM_MARS[0], execute(start('sensor'), programs.sensor)).passed, false);
});

test('parallel initial approaches and loops work without requiring a particular program', () => {
  const finish = `grip("left")
lift("right")
with parallel():
    move("right", "marker")
    move("left", "marker")
deploy("both")`;
  for (const approach of [
    'with parallel():\n    move("left", "handle")\n    move("right", "handle")',
    "hands = ['right', 'left']\nfor hand in hands:\n    move(hand, 'handle')"
  ]) {
    const cell = execute(start('sensor'), approach + '\n' + finish);
    assert.ok(grade(OPENARM_MARS[1], cell).passed);
  }
});

test('wrong needle exit, return arm or knot timing calls out the error line', () => {
  assert.throws(() => execute(start('interrupted'), firstDraw.replace('A1', 'A2')), errorAt(4, /A1/));
  assert.throws(() => execute(start('mattress'), firstDraw + '\nmove("right", "A2")'), errorAt(7, /left/));
  assert.throws(() => execute(start('mattress'), firstDraw + '\ntighten("both")'), errorAt(7, /A2/));
});

test('the bounded classroom parser keeps command sets separate and gives source lines', () => {
  assert.throws(() => compileOpenArmProgram('# pad\nanchor("left")'), errorAt(2, /OpenArm/));
  assert.throws(() => compileSuturingProgram('seal("right")'), errorAt(1, /workcell/));
  assert.throws(() => compileOpenArmProgram('move("left")'), errorAt(1, /2 argument/));
  assert.throws(() => compileOpenArmProgram('grip = "left"\ngrip(grip)'), errorAt(1, /variable/));
  assert.throws(() => compileOpenArmProgram('import os\nos.system("whoami")'), errorAt(1, /command/));
  const list = '[' + Array(16).fill('1').join(',') + ']';
  assert.throws(() => compileOpenArmProgram(`for a in ${list}:\n    for b in ${list}:\n        grip("left")`),
    errorAt(3, /at most 160/));
});

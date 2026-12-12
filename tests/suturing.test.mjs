import assert from 'node:assert/strict';
import test from 'node:test';
import { compileProgram } from '../src/learning/python.js';
import { SUTURING_MISSIONS, SUTURING_PATTERNS, checkSuturingMission } from '../src/learning/suturing.js';
import { createEngine } from '../src/sim/suturing/engine.js';
import { lessonPrograms } from './suturing-programs.js';

const padLessons = SUTURING_MISSIONS.slice(0, 7);

function makeWorkcell(options = {}) {
  let elapsed = 0;
  return createEngine({ speed: 12, frame: async () => (elapsed += 20), ...options });
}

async function attempt(mission, source, answer, engine = makeWorkcell()) {
  engine.reset(mission.scene);
  const suturing = await engine.run(source);
  return { suturing, ...checkSuturingMission(mission.id, { state: { suturing }, answer }) };
}

test('the original pad lessons lead into two OpenArm lessons on the same map', () => {
  assert.equal(SUTURING_MISSIONS.length, 9);
  assert.deepEqual(SUTURING_MISSIONS.slice(7).map(m => m.scene.openarm), ['interrupted', 'mattress']);
  for (const m of SUTURING_MISSIONS) {
    assert.equal(m.scene.setting, 'suturing');
    assert.equal(m.mode, 'python');
    assert.equal(m.hints.length, 3);
    assert.equal(m.goals.length, m.rubrics.length);
    assert.equal(checkSuturingMission(m.id).passed, false);
  }
});

test('the seven standalone lessons retain their starters, pattern targets and independent rubric dimensions', () => {
  assert.deepEqual(padLessons.map(m => m.id), Object.keys(lessonPrograms));
  assert.deepEqual(padLessons.map(m => m.scene.targets), ['ready', 'ready', 'handoff', 'none', 'none', 'none', 'handoff']);
  assert.deepEqual(SUTURING_PATTERNS.map(p => p.id), ['separate', 'continuous', 'crossed']);
  for (const m of padLessons) {
    // The independent challenge intentionally starts with a blank exercise.
    if (m.id !== 'challenge') assert.ok(compileProgram(m.starter, 'suturing').commands.length > 0);
  }
  const finale = padLessons.at(-1);
  assert.deepEqual(finale.rubrics, ['recognition', 'construction', 'coordination', 'coordination']);
  assert.deepEqual(finale.targetPaths, [['A2', 'B3'], ['A3', 'B2']]);
});

for (const mission of padLessons) {
  test('the port runs and checks the standalone ' + mission.id + ' programs', async () => {
    const fixture = lessonPrograms[mission.id];
    const engine = makeWorkcell();
    const wrong = await attempt(mission, fixture.wrong, fixture.choice, engine);
    assert.equal(wrong.passed, false);
    assert.ok(wrong.message.length);
    const result = await attempt(mission, fixture.correct, fixture.choice, engine);
    assert.ok(result.passed, result.message);
    assert.equal(result.suturing.status, 'complete');
    assert.ok(result.criteria.every(item => item.met));
    assert.deepEqual(result.criteria.map(item => item.domain), mission.rubrics);
  });
}

test('the original challenge separates recognition, thread geometry and coordinated handling', async () => {
  const m = padLessons.at(-1);
  const p = lessonPrograms.challenge;
  for (const [code, answer, expected] of [
    [p.correct, p.wrongChoice, [false, true, true, true]],
    [p.correct, null, [false, true, true, true]],
    [p.wrong, p.choice, [true, false, true, true]],
    [p.correctGeometryWrongHandling, p.choice, [true, true, false, false]],
    [p.unsafeExchange, p.choice, [true, false, false, false]],
    [p.correct.replace('with parallel():\n    ', '').replace('\n    move("right", "handoff")', '\nmove("right", "handoff")'), p.choice, [true, true, false, true]],
  ]) {
    const result = await attempt(m, code, answer);
    assert.equal(result.passed, false);
    assert.deepEqual(result.criteria.map(check => check.met), expected);
  }
  const reversed = p.correct.replace('["A2","B3"]', '["B2","A3"]').replace('["A3","B2"]', '["B3","A2"]');
  assert.equal((await attempt(m, reversed, p.choice)).passed, true);
});

test('a correct-looking pad earns no completion if the run later blocks or stops', async () => {
  const m = SUTURING_MISSIONS[0], code = lessonPrograms.orient.correct;
  const blocked = await attempt(m, code + '\nanchor("left")');
  assert.equal(blocked.suturing.status, 'blocked');
  assert.equal(blocked.suturing.line, 3);
  assert.ok(blocked.criteria.every(c => c.met));
  assert.equal(blocked.passed, false);
  assert.match(blocked.message, /marked site/);

  const engine = makeWorkcell({ onEvent(event) {
    if (event.type === 'move' && event.arm === 'right') engine.stop();
  }});
  const halted = await attempt(m, code, null, engine);
  assert.equal(halted.suturing.status, 'stopped');
  assert.ok(halted.criteria.every(c => c.met));
  assert.equal(halted.passed, false);
});

test('endpoint reuse cannot manufacture movement overlap', async () => {
  const result = await attempt(SUTURING_MISSIONS[1], lessonPrograms.parallel.wrong + '\n' + lessonPrograms.parallel.correct);
  assert.equal(result.suturing.status, 'complete');
  assert.equal(result.passed, false);
  assert.deepEqual(result.criteria.map(c => c.met), [true, false]);
});

test('suturing grammar accepts the original five commands and stays bounded and course-local', () => {
  const compile = source => compileProgram(source, 'suturing').commands;
  const cmds = compile('poses = ["A1", "B1"]\nfor p in poses:\n    move("left", p)\n    anchor("left")\nfinish("left")');
  assert.deepEqual(cmds.map(c => c.kind), ['move', 'anchor', 'move', 'anchor', 'finish']);
  assert.deepEqual(compile('move_to("left", -34, 0, 63)')[0].args, ['left', -34, 0, 63]);
  assert.deepEqual(compile(lessonPrograms.parallel.correct)[0].moves.map(m => m.line), [2, 3]);
  for (const code of [
    'move("left", "ready")\ngetattr("left", "ready")',
    'move("left", unknown)', 'while True:\n    anchor("left")', 'import math', 'arm.base(0)',
    'with parallel():\n    move("left", "ready")\n    move("left", "home")',
    '#'.repeat(8193), '#\n'.repeat(161), 'a'.repeat(257),
    'for p in [' + Array(17).fill('"A1"').join(',') + ']:\n    move("left", p)',
    'row = [' + Array(16).fill('"A1"').join(',') + ']\nfor a in row:\n    for b in row:\n        move("left", b)'
  ]) assert.throws(() => compile(code), error => Number.isInteger(error.line));
  assert.throws(() => compileProgram('anchor("left")', 'medical'));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { MISSIONS, MARS_SERIES } from '../src/learning/missions.js';
import { MEDICAL_SERIES } from '../src/learning/medical.js';
import { SKILLS_SERIES } from '../src/learning/skills.js';
import { SUTURING_SERIES } from '../src/learning/suturing.js';
import { createProgressStore, LEGACY_KEY, MAX_DRAFT } from '../src/progress.js';

const course = (id, ids) => ({id, missions: ids.map(id => ({id}))});
// The shared mission ID catches accidental lookups outside the active series.
const catalog = [
  course('field', ['contact', 'sweep', 'delivery']),
  course('mars', ['contact', 'sample', 'handoff']),
];
const skillsFirst = [{
  id: 'skills',
  missions: [{id: 'contact', blocks: ['home']}, {id: 'sweep', blocks: ['shoulder']}, {id: 'plan'}],
}, ...catalog];
const first = {current: 0, completed: []};

test('a pattern choice belongs to its quiz and survives reload independently of the code draft', () => {
  const disk = localStore();
  const quiz = {id: 'suturing', missions: [{id: 'challenge', quiz: {options: [{id: 'crossed'}, {id: 'separate'}]}}]};
  const courses = [...catalog, quiz];
  const store = createProgressStore(courses, disk);
  assert.equal(store.answer('suturing', 0), '');
  assert.equal(store.setAnswer('suturing', 0, 'separate'), true);
  assert.equal(store.setDraft('suturing', 0, '# in progress'), true);
  assert.equal(store.setAnswer('suturing', 0, 'unknown'), false);
  assert.equal(store.setAnswer('field', 0, 'crossed'), false);
  const restored = createProgressStore(courses, disk);
  assert.equal(restored.answer('suturing', 0), 'separate');
  assert.equal(restored.setAnswer('suturing', 0, ''), true);
  assert.equal(restored.answer('suturing', 0), '');
  assert.equal(restored.draft('suturing', 0), '# in progress');
  assert.deepEqual(restored.read().courses.field, first);
});

function localStore() {
  const entries = new Map();
  return {
    getItem(key) { return entries.get(key) ?? null; },
    setItem(key, value) { entries.set(key, String(value)); },
    removeItem(key) { entries.delete(key); },
    clear() { entries.clear(); },
  };
}

test('a new course opens independently, tracks its last visit and resumes after reload', () => {
  const disk = localStore();
  const store = createProgressStore(catalog, disk);
  assert.deepEqual(store.read(), {activeSeries: 'field', courses: {field: first, mars: first}});
  assert.equal(store.complete('field', 0), true);
  assert.equal(store.select('field', 1), true);
  assert.equal(store.select('mars'), true);
  assert.equal(store.select('mars', 1), false);
  assert.equal(store.complete('mars', 2), false);
  assert.deepEqual(createProgressStore(catalog, disk).read(), {
    activeSeries: 'mars', courses: {field: {current: 1, completed: [0]}, mars: first},
  });
  assert.equal(store.select('field'), true);
  assert.equal(store.read().courses.field.current, 1);
});

test('migration snapshots only Field’s contiguous v4 completions once and leaves the legacy key intact', () => {
  const disk = localStore();
  const original = JSON.stringify({current: 'delivery', completed: ['old', 'contact', 'delivery']});
  disk.setItem(LEGACY_KEY, original);
  const store = createProgressStore(catalog, disk);
  assert.equal(disk.getItem(LEGACY_KEY), original);
  assert.deepEqual(store.read().courses, {field: {current: 1, completed: [0]}, mars: first});
  assert.equal(store.select('field', 0), true);
  assert.equal(store.select('mars'), true);
  disk.setItem(LEGACY_KEY, JSON.stringify({current: 'delivery', completed: ['contact', 'sweep', 'delivery']}));
  assert.deepEqual(createProgressStore(catalog, disk).read(), {
    activeSeries: 'mars', courses: {field: {current: 0, completed: [0]}, mars: first},
  });
});

test('an existing v4 revisit is restored, including after the entire course is complete', () => {
  const disk = localStore();
  disk.setItem(LEGACY_KEY, JSON.stringify({current: 'sweep', completed: ['contact','sweep','delivery']}));
  assert.deepEqual(createProgressStore(catalog, disk).read().courses.field, {current: 1, completed: [0,1,2]});
});

test('new learners start in Skills even when an old Field save is missing or invalid', () => {
  for (const raw of [null, '', '{', '{}', 'null', JSON.stringify({completed: ['retired']}), 'x'.repeat(50_000)]) {
    const disk = localStore();
    if (raw !== null) disk.setItem(LEGACY_KEY, raw);
    const expected = {activeSeries: 'skills', courses: {skills: first, field: first, mars: first}};
    const store = createProgressStore(skillsFirst, disk);
    assert.deepEqual(store.read(), expected);
    assert.deepEqual(createProgressStore(skillsFirst, disk).read(), expected);
  }
});

test('Field migration follows the course ID even when Skills comes first and shares mission IDs', () => {
  const disk = localStore();
  const raw = JSON.stringify({current: 'sweep', completed: ['contact', 'sweep']});
  disk.setItem(LEGACY_KEY, raw);
  const store = createProgressStore(skillsFirst, disk);
  const field = {current: 1, completed: [0, 1]};
  assert.deepEqual(store.read(), {activeSeries: 'field', courses: {skills: first, field, mars: first}});
  assert.equal(disk.getItem(LEGACY_KEY), raw);
  assert.equal(store.select('skills', 1), false);
  assert.equal(store.select('skills', 0), true);
  assert.equal(store.complete('skills', 0), true);
  disk.setItem(LEGACY_KEY, JSON.stringify({completed: ['contact', 'sweep', 'delivery']}));
  assert.deepEqual(createProgressStore(skillsFirst, disk).read(), {
    activeSeries: 'skills', courses: {skills: {current: 0, completed: [0]}, field, mars: first},
  });
});

test('a saved v2 course choice takes priority over imported Field progress after Skills is added', () => {
  const disk = localStore();
  const prefix = 'robotscool.progress.v2:';
  disk.setItem(prefix + 'legacy', JSON.stringify({current: 'sweep', completed: ['contact']}));
  disk.setItem(prefix + 'course:field:done:sweep', '1');
  disk.setItem(prefix + 'course:field:current', 'delivery');
  disk.setItem(prefix + 'course:field:draft:delivery', 'arm.base(-15)');
  disk.setItem(prefix + 'active', 'mars');
  const store = createProgressStore(skillsFirst, disk);
  assert.deepEqual(store.read(), {
    activeSeries: 'mars', courses: {skills: first, field: {current: 2, completed: [0, 1]}, mars: first},
  });
  assert.equal(store.draft('field', 2), 'arm.base(-15)');
  assert.equal(store.select('field'), true);
  assert.equal(createProgressStore(skillsFirst, disk).read().activeSeries, 'field');
});

test('malformed, missing or oversized data safely starts at the first mission', () => {
  for (const raw of ['', '{', 'null', '{}', '[]', JSON.stringify({completed: ['retired']}), 'z'.repeat(50_000)]) {
    const disk = localStore();
    disk.setItem(LEGACY_KEY, raw);
    disk.setItem('robotscool.progress.v2:active', '__proto__');
    disk.setItem('robotscool.progress.v2:course:field:current', 'delivery');
    disk.setItem('robotscool.progress.v2:course:field:done:delivery', '1');
    const store = createProgressStore(catalog, disk);
    assert.deepEqual(store.read(), {activeSeries: 'field', courses: {field: first, mars: first}});
    assert.equal(store.select('retired'), false);
    assert.equal(store.complete('mars', -1), false);
    assert.equal(store.select('field', 0.5), false);
  }
});

test('drafts preserve text including empty edits across switches; reset clears only one mission', () => {
  const disk = localStore();
  const store = createProgressStore(catalog, disk);
  assert.equal(store.setDraft('field', 0, ''), true);
  assert.equal(store.complete('field', 0), true);
  assert.equal(store.select('field', 1), true);
  assert.equal(store.setDraft('field', 1, 'arm.base(-15)\n'), true);
  assert.equal(store.select('mars'), true);
  assert.equal(store.setDraft('mars', 0, 'arm.base(2)'), true);
  const resumed = createProgressStore(catalog, disk);
  assert.equal(resumed.draft('field', 0), '');
  assert.equal(resumed.draft('field', 1), 'arm.base(-15)\n');
  assert.equal(resumed.draft('mars', 0), 'arm.base(2)');
  assert.equal(resumed.clearDraft('mars', 0), true);
  assert.equal(store.draft('mars', 0), null);
  assert.equal(store.draft('field', 0), '');
  assert.equal(store.draft('field', 1), 'arm.base(-15)\n');
});

test('a stale tab cannot erase another course, draft, completion or latest navigation', () => {
  const disk = localStore();
  const a = createProgressStore(catalog, disk);
  const b = createProgressStore(catalog, disk);
  a.read(); b.read();
  a.complete('field', 0);
  b.select('mars', 0);
  b.complete('mars', 0);
  a.complete('field', 1);
  a.setDraft('field', 0, 'draft A');
  b.setDraft('mars', 0, 'draft B');
  b.select('mars', 1);
  a.complete('field', 0);
  a.clearDraft('field', 0);
  assert.deepEqual(a.read(), {
    activeSeries: 'mars', courses: {
      field: {current: 0, completed: [0,1]}, mars: {current: 1, completed: [0]},
    },
  });
  assert.equal(a.draft('mars', 0), 'draft B');
  assert.equal(b.draft('field', 0), null);
});

test('block workspaces and editor modes survive reloads separately from Python drafts', () => {
  const disk = localStore();
  const store = createProgressStore(skillsFirst, disk);
  const blocks = {
    mode: 'blocks', source: 'home()',
    workspace: {version: 1, mission: 'contact', stacks: [{commands: [{kind: 'home'}]}]},
  };
  const code = {mode: 'code', source: '', workspace: {version: 1, mission: 'sweep', stacks: [{commands: []}]}};
  assert.equal(store.blocks('skills', 0), null);
  assert.equal(store.setBlocks('skills', 0, blocks), true);
  assert.equal(store.setDraft('skills', 0, '# handwritten\nhome()'), true);
  assert.equal(store.complete('skills', 0), true);
  assert.equal(store.setBlocks('skills', 1, code), true);
  const restored = createProgressStore(skillsFirst, disk);
  assert.deepEqual(restored.blocks('skills', 0), blocks);
  assert.deepEqual(restored.blocks('skills', 1), code);
  assert.equal(restored.blocks('field', 0), null);
  assert.equal(restored.setBlocks('skills', 0, null), true);
  assert.equal(store.blocks('skills', 0), null);
  assert.deepEqual(store.blocks('skills', 1), code);
  assert.equal(store.draft('skills', 0), '# handwritten\nhome()');
  assert.deepEqual(store.read().courses.skills.completed, [0]);
});

test('block storage rejects invalid snapshots and keeps unsaved edits after a disk failure', () => {
  const disk = localStore();
  const store = createProgressStore(skillsFirst, disk);
  const key = 'robotscool.progress.v2:course:skills:blocks:contact';
  for (const raw of ['{', 'null', '123', '"invalid"', '[]', JSON.stringify({text: 'x'.repeat(50_000)})]) {
    disk.setItem(key, raw);
    assert.equal(store.blocks('skills', 0), null);
  }
  assert.equal(store.setBlocks('retired', 0, {}), false);
  assert.equal(store.setBlocks('skills', -1, {}), false);
  assert.equal(store.setBlocks('skills', 2, {}), false);
  assert.equal(store.setBlocks('field', 0, {}), false);
  const saved = {mode: 'blocks', source: '', workspace: null};
  assert.equal(store.setBlocks('skills', 0, saved), true);
  const circular = {};
  circular.self = circular;
  for (const invalid of ['bad', [], circular, {text: 'x'.repeat(50_000)}]) {
    assert.equal(store.setBlocks('skills', 0, invalid), false);
  }
  assert.deepEqual(JSON.parse(disk.getItem(key)), saved);
  disk.setItem = disk.removeItem = () => { throw new Error('Quota exceeded'); };
  const edited = {...saved, mode: 'code'};
  assert.equal(store.setBlocks('skills', 0, edited), false);
  assert.deepEqual(store.blocks('skills', 0), edited);
  assert.deepEqual(createProgressStore(skillsFirst, disk).blocks('skills', 0), saved);
  assert.equal(store.setBlocks('skills', 0, null), false);
  assert.equal(store.blocks('skills', 0), null);
});

test('storage failures keep local progress, selection and Python changes usable', () => {
  const disk = localStore();
  const store = createProgressStore(catalog, disk);
  disk.setItem = disk.removeItem = () => { throw new Error('Quota exceeded'); };
  assert.equal(store.complete('mars', 0), false);
  assert.equal(store.select('mars', 1), false);
  assert.equal(store.setDraft('mars', 1, 'arm.base(8)'), false);
  assert.deepEqual(store.read(), {activeSeries: 'mars', courses: {field: first, mars: {current: 1, completed: [0]}}});
  assert.equal(store.draft('mars', 1), 'arm.base(8)');
  assert.equal(store.clearDraft('mars', 1), false);
  assert.equal(store.draft('mars', 1), null);
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  try {
    Object.defineProperty(globalThis, 'localStorage', {configurable: true, get() { throw new Error('Disabled'); }});
    const disabled = createProgressStore(catalog);
    assert.deepEqual(disabled.read().courses.field, first);
    assert.equal(disabled.setDraft('field', 0, 'arm.base(0)'), false);
    assert.equal(disabled.draft('field', 0), 'arm.base(0)');
  } finally {
    if (descriptor) Object.defineProperty(globalThis, 'localStorage', descriptor);
    else delete globalThis.localStorage;
  }
});

test('draft storage bounds disk input and keeps oversized edits available in the current tab', () => {
  const disk = localStore();
  const store = createProgressStore(catalog, disk);
  const key = 'robotscool.progress.v2:course:field:draft:contact';
  const accepted = '#'.repeat(MAX_DRAFT);
  const over = accepted + 'x';
  assert.equal(store.setDraft('field', 0, accepted), true);
  assert.equal(store.setDraft('field', 0, over), false);
  assert.equal(store.draft('field', 0), over);
  assert.equal(disk.getItem(key), accepted);
  assert.equal(store.clearDraft('field', 0), true);
  disk.setItem(key, over);
  assert.equal(store.draft('field', 0), null);
  assert.equal(store.setDraft('field', 0, 12), false);
  assert.equal(store.setDraft('missing-course', 0, 'test'), false);
  assert.equal(store.draft('field', 100), null);
});

test('storage events include v5 writes and storage clearing; later legacy updates are ignored', () => {
  const disk = localStore();
  const store = createProgressStore(catalog, disk);
  assert.equal(store.isStorageKey('robotscool.progress.v2:active'), true);
  assert.equal(store.isStorageKey(null), true);
  assert.equal(store.isStorageKey(LEGACY_KEY), false);
  assert.equal(store.isStorageKey('another.app'), false);
  store.complete('field', 0);
  disk.clear();
  assert.deepEqual(store.read().courses.field, first);
});

test('existing v2 saves unlock the next OpenArm lesson while preserving earlier work', () => {
  const disk = localStore();
  const courses = [SKILLS_SERIES, {id: 'field', missions: MISSIONS}, MARS_SERIES, MEDICAL_SERIES, SUTURING_SERIES];
  const ids = courses.flatMap(c => c.missions.map(m => m.id));
  assert.equal(SKILLS_SERIES.missions.length, 10);
  assert.equal(ids.length, 45);
  assert.equal(new Set(ids).size, ids.length);
  // Use the previous release's disk keys, independent of the current catalog.
  const original = {
    mars: ['mars-carrier', 'mars-horizon', 'mars-seal', 'mars-fan', 'mars-clearance', 'mars-lift', 'mars-interlock', 'mars-return'],
    suturing: ['orient', 'parallel', 'exchange', 'separate', 'continuous', 'debug', 'challenge'],
  };
  for (const [id, missions] of Object.entries(original)) {
    const key = 'robotscool.progress.v2:course:' + id + ':';
    for (const mission of missions) disk.setItem(key + 'done:' + mission, '1');
    disk.setItem(key + 'current', missions.at(-1));
    disk.setItem(key + 'draft:' + missions.at(-1), '# ' + id + ' draft');
  }
  disk.setItem('robotscool.progress.v2:course:suturing:answer:challenge', 'crossed');
  const store = createProgressStore(courses, disk);
  assert.deepEqual(store.read().courses.skills, first);
  assert.equal(store.answer('suturing', 6), 'crossed');
  for (const [id, missions] of Object.entries(original)) {
    const next = missions.length;
    assert.deepEqual(store.read().courses[id], {current: next - 1, completed: missions.map((_, i) => i)});
    assert.equal(store.draft(id, next - 1), '# ' + id + ' draft');
    assert.equal(store.draft(id, next), null);
    assert.equal(store.select(id, next + 1), false);
    assert.equal(store.select(id, next), true);
    assert.equal(store.complete(id, next), true);
    assert.equal(store.select(id, next + 1), true);
    const restored = createProgressStore(courses, disk);
    assert.equal(restored.read().courses[id].current, next + 1);
    assert.equal(restored.draft(id, next - 1), '# ' + id + ' draft');
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import az from '../src/i18n/az.js';

// This test file runs in its own Node process. Load the same localized lesson
// modules the browser constructs, then drop the minimal browser fixture.
globalThis.window = {location: {href: 'https://example.org/lab/?lang=az'}};
const {
  chooseLocale, decimal, locale, localizedUrl, localizeStarter, resolveLocale,
  tr, translate, translatorFor,
} = await import('../src/i18n/index.js');
delete globalThis.window;

test('an explicit language wins over a saved language, then the browser and English', () => {
  assert.equal(locale, 'az');
  assert.equal(resolveLocale('az-Latn-AZ', 'en', 'en-GB'), 'az');
  assert.equal(resolveLocale('en', 'az', 'az-AZ'), 'en');
  assert.equal(resolveLocale('', 'AZ', 'en-GB'), 'az');
  assert.equal(resolveLocale('__proto__', 'constructor', 'az_AZ'), 'az');
  assert.equal(resolveLocale('xyz', null, 'fr-FR'), 'en');
  assert.equal(chooseLocale(), 'en');

  const browser = {
    location: {href: 'https://example.org/?lang=az-AZ'},
    navigator: {language: 'en-US'},
    localStorage: {
      getItem(key) { return this[key]; },
      setItem(key, value) { this[key] = value; },
    },
  };
  assert.equal(chooseLocale(browser), 'az');
  assert.equal(browser.localStorage['robotscool.language'], 'az');
  browser.location.href = 'https://example.org/?lang=unknown';
  assert.equal(chooseLocale(browser), 'az');
  assert.equal(browser.localStorage['robotscool.language'], 'az');
  Object.defineProperty(browser, 'localStorage', {get() { throw Error('blocked'); }});
  assert.equal(chooseLocale(browser), 'en');
  browser.location.href = 'https://example.org/?lang=az';
  assert.equal(chooseLocale(browser), 'az');
});

test('language links keep the deployment path, course and view', () => {
  const url = 'https://example.org/lab/v2/?series=mars&lang=en#map';
  assert.equal(localizedUrl(url), 'https://example.org/lab/v2/?series=mars&lang=az#map');
  assert.equal(localizedUrl(url, 'invalid'), url);
});

test('fallback and substitution use only the indicated keys and do not re-parse learner text', async () => {
  const english = await translatorFor('en');
  assert.equal(english('Language'), 'Language');
  assert.equal(tr('Language'), 'Dil');
  assert.equal(tr('constructor'), 'constructor');
  assert.equal(tr('No translation for {name}', {name: 'a{b}', b: 'B'}), 'No translation for a{b}');
  assert.equal(translate({a: '{two} {one} {missing}'}, 'a', {one: 0, two: '$&'}), '$& 0 {missing}');
  assert.equal(tr('Value {toString}', {}), 'Value {toString}');
});

test('every Azerbaijani catalog is included once and retains variables, Blockly tokens and markup', () => {
  const dir = new URL('../src/i18n/az/', import.meta.url);
  const merged = {};
  const tokens = text => (text.match(/\{\w+\}|%\d+|<\/?[a-z]+>/gi) || []).sort();
  for (const file of readdirSync(dir).filter(file => file.endsWith('.json'))) {
    const entries = JSON.parse(readFileSync(new URL(file, dir), 'utf8'));
    for (const [key, message] of Object.entries(entries)) {
      assert.ok(!Object.hasOwn(merged, key), `Duplicate in ${file}: ${key}`);
      assert.ok(typeof message === 'string' && message.trim(), key);
      assert.deepEqual(tokens(message), tokens(key), key);
      merged[key] = message;
    }
  }
  assert.deepEqual(merged, az);
});

test('all six course catalogs cover every mission and translate only comments in starter code', async () => {
  const { MISSIONS, MARS_SERIES } = await import('../src/learning/index.js');
  const { SKILLS_SERIES } = await import('../src/learning/skills.js');
  const { MEDICAL_SERIES } = await import('../src/learning/medical.js');
  const { SUTURING_SERIES } = await import('../src/learning/suturing.js');
  const { REEF_SERIES } = await import('../src/learning/reef.js');
  const courses = [SKILLS_SERIES, {missions: MISSIONS}, MARS_SERIES, MEDICAL_SERIES, SUTURING_SERIES, REEF_SERIES];
  const missions = courses.flatMap(course => course.missions);
  assert.equal(new Set(missions.map(mission => mission.id)).size, 53);
  const messages = new Set(Object.values(az));
  for (const course of courses) {
    for (const text of [course.title, course.intro, course.summary, course.endingTitle, course.ending].filter(Boolean)) {
      assert.ok(messages.has(text), text);
    }
  }
  for (const mission of missions) {
    const copy = [mission.title, mission.shortTitle, mission.concept, mission.brief,
      mission.objective, mission.tutorial, mission.success, ...mission.goals, ...mission.hints];
    for (const text of copy.filter(Boolean)) assert.ok(messages.has(text), `${mission.id} · ${text}`);
    const source = mission.starter ?? '';
    const localized = localizeStarter(source).split('\n');
    for (const [index, line] of source.split('\n').entries()) {
      if (/^\s*#\s*\S/.test(line)) {
        assert.ok(messages.has(localized[index].replace(/^\s*#\s*/, '')), line);
      } else {
        assert.equal(localized[index], line);
      }
    }
  }
});

test('numbers are formatted for the UI while Python and stored sensor names stay unchanged', async () => {
  const { compileProgram, pythonForJoint } = await import('../src/learning/index.js');
  const { displayReading, surveys } = await import('../src/sim/reef/sites.js');
  assert.equal(decimal(12.5), '12,5');
  const state = {mission: surveys[0], log: {blue: 10.8}};
  assert.equal(displayReading(state, 'blue'), '10,8 V');
  assert.equal(displayReading(state, 'gold'), '—');
  assert.equal(pythonForJoint('base', 15), 'arm.base(15)');
  const { commands } = compileProgram('# İlk hərəkət\narm.base(15)');
  assert.equal(commands[0].joint, 'base');
  assert.equal(commands[0].value, 15);
  assert.throws(() => compileProgram('# Sınaq\nhome(90)', 'skills'),
    error => error.line === 2 && error.message.includes('mötərizə') && error.message.includes('home()'));
});

test('single-arm paired lessons adapt Azerbaijani case endings without changing the right arm', async () => {
  const { clampInstructions } = await import('../src/i18n/tools.js');
  assert.equal(clampInstructions('Sol qolu və sağ qolu'), 'Sol sıxacı və sağ qolu');
  assert.equal(clampInstructions('Sol qolun yanında iki qolla'), 'Sol sıxacın yanında iki alətlə');
  assert.equal(clampInstructions('Qolların hərəkəti'), 'Alətlərin hərəkəti');
});

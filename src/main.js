import { localizeDocument, localizeStarter, tr } from './i18n/index.js';
import { ROBOTS, robotChoices, singleWithClamp } from './robots.js';
import { mountUI } from './ui/main.js';
import { JOINTS } from './sim/joints.js';
import { SKILLS_SERIES, checkSkillsMission } from './learning/skills.js';
import { MISSIONS, MARS_SERIES, checkMission, compileProgram, admitMove, pythonForJoint } from './learning/index.js';
import { MEDICAL_SERIES } from './learning/medical.js';
import { checkMedicalMission } from './learning/medical-checks.js';
import { SUTURING_SERIES, checkSuturingMission } from './learning/suturing.js';
import { REEF_SERIES, checkReefMission } from './learning/reef.js';
import { isDocked } from './sim/routes.js';
import { createProgressStore } from './progress.js';

localizeDocument(document);

const series = [SKILLS_SERIES, {
  id: 'field', title: tr('Field Crew'),
  summary: tr('Send your first robot signal and program a parcel delivery.'),
  intro: tr('Join the crew at the workbench. Steer the arm, write its first signal, then program a sample delivery.'),
  endingTitle: tr('Field sample delivered'),
  ending: tr('Your crew received the parcel on pad B. Both jaws let go and the sample stayed put.'),
  missions: MISSIONS,
}, MARS_SERIES, MEDICAL_SERIES, SUTURING_SERIES, REEF_SERIES].map(course => ({
  ...course,
  missions: course.missions.map(m => ({
    ...m, starter: localizeStarter(m.starter), steps: m.goals, mode: m.mode === 'python' ? 'code' : 'sliders',
  })),
}));
const store = createProgressStore(series);
// The site opens on the last series' map. Keep existing direct lesson links
// and the keyboard shortcut to the controls on the workbench.
const launchUrl = new URL(window.location.href);
const linkedSeries = series.find(course => course.id === launchUrl.searchParams.get('series'));
let browsing = launchUrl.hash === '#map' ||
  (!linkedSeries && !['#workbench', '#control-desk'].includes(launchUrl.hash));
if (linkedSeries) store.select(linkedSeries.id);
let progress = store.read();
let seriesId = progress.activeSeries;
let missions = series.find(course => course.id === seriesId).missions;
let index = progress.courses[seriesId].current;
let mission = missions[index];
let robot = store.robot(seriesId, index);
let sim;
let loading = false;
let sceneReady = false;
let pendingConfiguration = false;
let sceneGeneration = 0;
let loadError = '';
let version = 0;
let busy = false;
let mode = mission.mode;
let feedback = null;
let hintCount = 0;
let activeLine = null;
let criteria = [];
const homeTargets = () => Object.fromEntries(JOINTS.map(j => [j.name, j.home]));
let values = homeTargets();
let previewJoints = [...(mission.joints || [])];
let previewJoint = null;
let medical = null;
let suturing = null;
let openarm = null;
let skills = null;
let blocks, blockSource, blockError;
let blockRevision = 0;
function workbench(id = seriesId, lesson = mission) {
  if (id === 'skills') return 'skills';
  return id === 'suturing' || lesson.scene?.openarm ? 'guided' : 'physics';
}
const usesWorkcell = () => workbench() !== 'physics';
let patternAnswer = store.answer(seriesId, index);
let suturingRunCode = null;
let workcellSpeed = 1;
let surveyVariant = 0;
// Optional second test. Only compare successful runs of the exact same
// source on the same mission and equipment in this visit.
let surveySolutions = [];
let labHistory = [];
let draft = store.draft(seriesId, index);
let code = draft ?? startingCode();
if (draft !== null) mode = 'code';
restoreBlocks();
let saveWarning = '';
let program = null;
let trace = [];
let decisions = [];
let holding = null;
let rover = null;
let roverBusy = false;
let lastRoverCode = '';

// Short examples use different angles from the answer so pupils can adapt them.
const references = {
  'first-contact': [
    ['arm.base(10)', tr('Turn the base to 10°.')],
    ['arm.gripper(40)', tr('Set the jaw angle to 40°.')],
  ],
  'speak-python': [
    ['arm.base(15)', tr('Point the base to the positive side.')],
    ['arm.base(-15)', tr('Point the base to the negative side.')],
  ],
  'sweep-the-bench': [
    ['arm.base(15)', tr('One line sends the arm to one angle.')],
    ['arm.base(0)', tr('Put this on a new line to return to center.')],
  ],
  'size-the-gap': [
    ['arm.gripper(10)', tr('A smaller angle closes the jaw.')],
    ['arm.gripper(60)', tr('A larger angle opens it wider.')],
  ],
  'mirror-moves': [
    ['span = 10', tr('Save a number with a name.')],
    ['arm.base(-span)', tr('Use the opposite of the saved angle.')],
  ],
  'signal-in-threes': [
    ['for turn in range(2):', tr('Repeat the indented lines twice.')],
    ['    arm.gripper(40)', tr('Indent each move that belongs to the loop.')],
  ],
  'repair-the-route': [
    ['arm.base(-10)', tr('A minus sign changes the direction.')],
    ['arm.gripper(40)', tr('The command name has two p’s.')],
  ],
  'special-delivery': [
    ['arm.gripper(-8)', tr('Close around the parcel. Open at 54°.')],
    ['arm.shoulder(dock)', tr('Lower the shoulder to your saved angle.')],
    ['arm.base(30)', tr('Turn from pad A to pad B.')],
  ],
};

const ui = mountUI(document.getElementById('app'), {
  onRobot, onJoint, onCode, onMode, onBlocks, onRun, onCheck, onReset, onRestoreWork, onUseBlocks,
  onMission, onSeries, onRover, onMedical, onSuturing,
  startsOnMap: browsing,
  onMapChange(open) {
    browsing = open;
    // A reload can restore an explicitly opened lesson without making it
    // the landing page for the next visit to the site.
    const url = new URL(window.location.href);
    url.hash = open ? 'map' : 'workbench';
    history.replaceState(history.state, '', url);
    if (!open) {
      if (pendingConfiguration) {
        configureMission();
        if (mission.mode === 'sliders' && draft === null) code = startingCode();
        criteria = recognitionOnly();
      }
      if (!sim && !loading && !loadError) return loadArm();
      render();
    }
  },
  hasWork(next) {
    // Completing a lesson unlocks the next one. It does not start it.
    if (next === index && (busy || hintCount || feedback?.kind === 'error' || labHistory.length || lastRoverCode || previewJoint)) return true;
    const saved = store.blocks(seriesId, next);
    return store.draft(seriesId, next) !== null || !!store.answer(seriesId, next) ||
      saved?.workspace?.stacks?.length > 1 || (typeof saved?.source === 'string' && saved.source !== missions[next]?.starter);
  },
  onCamera: action => sim?.setView(action),
  onLocateSensor: site => sim?.locateSensor?.(site),
  onRetryLoad() {
    if (!loadError || loading) return;
    ++sceneGeneration;
    sim?.dispose();
    sim = null;
    loadArm();
  },
  onHint() {
    hintCount = Math.min(mission.hints.length, hintCount + 1);
    render();
  },
});

function recordWrite(saved) {
  if (!saved) saveWarning = tr('Some changes are available in this tab only.');
}

function previewCode() {
  if (seriesId === 'medical') return labHistory.join('\n');
  return previewJoints.map(name => pythonForJoint(name, Math.round(values[name]))).join('\n');
}

function startingCode() {
  return mission.mode === 'sliders' ? previewCode() : mission.starter;
}

function grade(context) {
  if (seriesId === 'reef') return checkReefMission(mission.id,context);
  if (seriesId === 'skills') return checkSkillsMission(mission.id, context);
  if (seriesId === 'suturing') return checkSuturingMission(mission.id, {...context, answer: patternAnswer});
  return seriesId === 'medical'
    ? checkMedicalMission(mission.id, context)
    : checkMission(mission.id, context);
}

// The selected answer is evidence on its own. An edited draft has no arm or
// strand evidence until that exact program has run in this practice pad.
function recognitionOnly() {
  if (!mission.quiz || !patternAnswer || !sim) return [];
  return grade({state: sim.getState()}).criteria.map(item => ({
    ...item, met: item.domain === 'recognition' && item.met,
  }));
}

function onSkillsReadings(snapshot) {
  if (pendingConfiguration) return;
  skills = snapshot;
  if (busy && skills.status === 'running') {
    activeLine = skills.line;
    criteria = grade({state: {skills}}).criteria;
    render();
  }
}

function onReadings(joints, measuredRover, measuredMedical, measuredSuturing, measuredOpenArm) {
  if (pendingConfiguration) return;
  if (mission.scene?.openarm) {
    openarm = measuredOpenArm;
    if (busy && openarm?.status === 'running') {
      activeLine = openarm.line;
      criteria = grade({state: {openarm}}).criteria;
      render();
    }
    return;
  }
  if (seriesId === 'suturing') {
    suturing = measuredSuturing || null;
    // The shared dock still describes the outgoing mission during setMission.
    // Publish the new pad to it after the matching lesson has rendered.
    if (sceneReady) ui.setSuturing?.(suturing);
    if (busy && suturing?.status === 'running' && suturing.line !== activeLine) {
      activeLine = suturing.line;
      render();
    }
    return;
  }
  medical = measuredMedical || null;
  if (seriesId === 'medical') {
    ui.setMedical?.(medical);
    return;
  }
  rover = measuredRover || null;
  ui.setReadings(joints);
  ui.setRover(rover);
  if (mission.scene?.cargo && seriesId === 'mars' && sim) {
    const contact = sim.getState().cargo?.held === true;
    if (contact !== holding) {
      holding = contact;
      // setMission publishes its initial reading synchronously, before the
      // incoming joint targets and starter replace the previous workcell.
      if (sceneReady) render();
    }
  }
  if (!sceneReady || mission.mode !== 'sliders' || mode !== 'sliders' || busy) return;
  const measured = checkMission(mission.id, {state: {joints, rover}}).criteria;
  if (measured.some((step, i) => step.met !== Boolean(criteria[i]?.met))) {
    criteria = measured;
    render();
  }
}

function render() {
  ui.render({
    series: series.map(course => ({ ...course, completed: progress.courses[course.id].completed })),
    seriesId, missions, missionIndex: index, completed: progress.courses[seriesId].completed, mode, code, holding,
    joints: JOINTS.map(j => ({
      id: j.name, label: j.label, min: j.min, max: j.max, value: Math.round(values[j.name]),
      unit: '°', guided: Boolean(mission.joints?.includes(j.name)), target: mission.targets?.[j.name],
    })),
    preview: previewCode(), previewJoint, feedback, activeLine,
    stepChecks: criteria.map(c => c.met),
    hint: hintCount ? mission.hints[hintCount - 1] : '',
    hintCount, hintTotal: mission.hints.length, commandReference: mission.reference ?? references[mission.id],
    robot, skills, blockRevision, blocks, blockSource, blockError, hasDraft: draft !== null,
    busy, roverBusy, rover, medical, suturing, openarm, patternAnswer, lastRoverCode, ready: sceneReady, loadError, saveWarning,
  });
}

function cancelAttempt() {
  version++;
  program = null;
  trace = [];
  decisions = [];
  activeLine = null;
  criteria = [];
  feedback = null;
  busy = false;
  roverBusy = false;
  lastRoverCode = '';
  labHistory = [];
  suturingRunCode = null;
}

function openMission(course, next) {
  if (!Number.isInteger(next) || next < 0 || next >= course.missions.length || next > progress.courses[course.id].completed.length) return;
  cancelAttempt();
  const nextRobot = store.robot(course.id, next);
  if (workbench(course.id, course.missions[next]) !== workbench() || (course.id === 'skills' && nextRobot !== robot)) {
    ++sceneGeneration;
    sim?.dispose();
    sim = null;
    values = homeTargets();
    sceneReady = false;
    loadError = '';
  }
  robot = nextRobot;
  surveyVariant = 0;
  surveySolutions = [];
  seriesId = course.id;
  missions = course.missions;
  index = next;
  mission = missions[index];
  draft = store.draft(seriesId, index);
  patternAnswer = store.answer(seriesId, index);
  mode = draft === null ? mission.mode : 'code';
  restoreBlocks();
  hintCount = 0;
  previewJoints = [...(mission.joints || [])];
  previewJoint = null;
  holding = null;
  medical = null;
  suturing = null;
  openarm = null;
  skills = null;
  rover = null;
  // Reuse a warm simulator across compatible lessons. Selecting a course on
  // the map must not fetch its scenery or publish the previous rig's readings.
  pendingConfiguration = browsing && !!sim;
  if (pendingConfiguration) {
    ++sceneGeneration;
    sceneReady = false;
    loadError = '';
  } else if (sim) configureMission();
  code = mission.blocks && (mode === 'blocks' || draft === null) ? blockSource : draft ?? startingCode();
  criteria = recognitionOnly();
  recordWrite(store.select(seriesId, index));
  progress = store.read();
  if (!sim) loadArm();
  render();
}

// A change of hardware starts a fresh attempt. Keep edits, hints and
// completed missions, but never mix evidence from two different robots.
function onRobot(choice, remember) {
  if (busy || roverBusy || !robotChoices(seriesId, mission).includes(choice)) return;
  recordWrite(store.setRobot(seriesId, index, choice, remember));
  if (choice === robot) { render(); return; }
  robot = choice;
  surveySolutions = [];
  cancelAttempt();
  ++sceneGeneration;
  sceneReady = false;
  if (seriesId === 'skills') {
    sim?.dispose();
    sim = null;
  }
  skills = openarm = medical = suturing = rover = holding = null;
  if (sim) configureMission();
  else loadArm();
  if (mission.mode === 'sliders' && draft === null) code = previewCode();
  criteria = recognitionOnly();
  render();
}

function onMission(next) {
  openMission(series.find(course => course.id === seriesId), next);
}

function onSeries(id) {
  const course = series.find(item => item.id === id);
  if (!course || id === seriesId) return;
  progress = store.read();
  if (linkedSeries) {
    const url = new URL(window.location.href);
    url.searchParams.set('series', id);
    history.replaceState(history.state, '', url);
  }
  openMission(course, progress.courses[id].current);
}

function savedWork() {
  return {draft, code, mode, blocks, blockSource, blockError, patternAnswer};
}

function onUseBlocks() {
  if (busy || !mission.blocks || mode !== 'code' || !blockSource || blockError || blockSource === code) return;
  const restore = savedWork();
  onCode(blockSource);
  feedback = {kind: 'info', text: tr('Copied your blocks into Python.'), restore};
  render();
}

function onReset() {
  if (!sim) return;
  // Keep one recovery point only as long as this reset message is visible.
  // Physical state, completed steps and other evidence are never restored.
  const edited = draft !== null || patternAnswer || blockError || (mission.blocks && blockSource !== mission.starter);
  const restore = edited ? savedWork() : feedback?.restore;
  cancelAttempt();
  sim.reset();
  values = sim.getState().targets || {};
  previewJoints = [...(mission.joints || [])];
  previewJoint = null;
  draft = null;
  recordWrite(store.clearDraft(seriesId, index));
  if (mission.blocks) {
    recordWrite(store.setBlocks(seriesId, index, null));
    restoreBlocks();
  }
  if (mission.quiz) {
    patternAnswer = '';
    recordWrite(store.setAnswer(seriesId, index, ''));
  }
  code = startingCode();
  let message = tr('Back at the starting pose. Try another move.');
  if (seriesId === 'skills') message = ROBOTS[robot].label + (' ' + tr('is back at the start. Try another program.'));
  if (rover) message = tr('Back at departure. Your rover is ready to drive.');
  if (seriesId === 'medical') message = tr('Both arms are home. The practice block is back at its starting station.');
  if (seriesId === 'suturing') message = tr('Both arms are home. The practice pad is clear and the starter is ready.');
  if (mission.scene?.openarm) message = tr('Both arms are home. The starter program is ready.');
  if (singleWithClamp(seriesId, mission, robot)) message = tr('The arm and clamp are home. The starter is ready.');
  feedback = {kind: 'info', text: message, restore};
  render();
}

function onRestoreWork() {
  if (busy || roverBusy || !feedback?.restore) return;
  ({draft, code, mode, blocks, blockSource, blockError, patternAnswer} = feedback.restore);
  if (draft !== null) recordWrite(store.setDraft(seriesId, index, draft));
  if (mission.blocks) {
    blockRevision++;
    saveBlocks();
  }
  if (mission.quiz) recordWrite(store.setAnswer(seriesId, index, patternAnswer));
  criteria = recognitionOnly();
  feedback = {kind:'info', text:tr('Work restored. Run your program to check it again.')};
  render();
}

// Manual driving and Python replay share one physical rover. Braking interrupts
// the pending wheel command at its current pose. Superseded promises stay silent.
async function onRover(action, value) {
  if (!sim || seriesId !== 'mars' || usesWorkcell() || busy || (roverBusy && action !== 'park')) return;
  const current = ++version;
  trace = [];
  decisions = [];
  program = null;
  criteria = [];
  feedback = null;
  roverBusy = true;
  lastRoverCode = 'rover.' + action + '(' + (action === 'park' ? '' : value) + ')';
  render();
  try {
    await sim.roverCommand(action, value);
    if (current !== version) return;
    const state = sim.getState();
    rover = state.rover;
    values = state.targets;
    if (action === 'park') {
      const nav = checkMission(mission.id, {state}).navigation;
      feedback = { kind: 'info', text: nav.met ? nav.message + (' ' + tr('Your arm is ready.')) : nav.message };
    }
  } catch (err) {
    if (current === version) reportError(err);
  } finally {
    if (current === version) { roverBusy = false; render(); }
  }
}

function describeImpact(line) {
  const result = grade({state: sim.getState(), trace, program});
  criteria = result.criteria;
  reportError({line, message: result.message});
}

function writeLabBeat(actions) {
  const lines = actions.map(move => move.arm + '.' + move.action + '(' + (move.target || '') + ')');
  return lines.length === 1 ? lines[0] : 'with together():\n    ' + lines.join('\n    ');
}

async function onMedical(arm, action, target) {
  if (!sim || busy || seriesId !== 'medical' || medical?.impact) return;
  const current = ++version;
  // A Python retry starts at home. Keep manual history playable from that
  // same start and bounded by the interpreter limit.
  if (trace.reduce((count, beat) => count + beat.actions.length, 0) >= 64) {
    feedback = {kind: 'info', text: tr('This rehearsal has 64 actions. Reset the bench to start a fresh one.')};
    render();
    return;
  }
  const move = action === 'move' ? {arm, action, target} : {arm, action};
  const actions = [move];
  program = null;
  feedback = null;
  busy = true;
  render();
  try {
    const state = await sim.medicalBeat(actions);
    if (current !== version) return;
    medical = state.medical;
    trace.push({index: trace.length, actions, state});
    labHistory.push(writeLabBeat(actions));
    if (mission.mode === 'sliders' && draft === null) code = previewCode();
    criteria = grade({state, trace}).criteria;
    if (medical.impact) describeImpact();
  } catch (err) {
    if (current === version) reportError(err);
  } finally {
    if (current === version) { busy = false; render(); }
  }
}

function onJoint(name, value) {
  if (!sim || busy || roverBusy) return;
  if (rover && !isDocked(rover)) {
    feedback = {kind: 'info', text: checkMission(mission.id, {state: sim.getState()}).navigation.message};
    render();
    return;
  }
  const degrees = Number(value);
  sim.setJoint(name, degrees);
  values[name] = degrees;
  // Keep a short, executable preview of the pose instead of recording every drag event.
  if (!previewJoints.includes(name)) previewJoints.push(name);
  previewJoint = name;
  // The guided slider mission starts a new Python example only when a joint changes.
  // Looking back at the sliders leaves a learner's edits in the editor.
  if (mission.mode === 'sliders' && draft === null) code = previewCode();
  feedback = null;
  program = null;
  trace = [];
  render();
}

// A Python draft can contain syntax the block palette cannot express. Keep
// both documents and use generated Python until the learner makes a text edit.
function restoreBlocks() {
  blockRevision++;
  const saved = mission.blocks && store.blocks(seriesId, index);
  blocks = saved?.workspace ?? null;
  blockSource = typeof saved?.source === 'string' ? saved.source : mission.blocks ? mission.starter : '';
  if (mission.blocks && (saved?.mode !== 'code' || draft === null)) code = blockSource;
  blockError = '';
  if (mission.blocks && saved?.mode !== 'code') mode = 'blocks';
}

function saveBlocks() {
  recordWrite(store.setBlocks(seriesId, index, {workspace: blocks, mode, source: blockSource}));
}

function onBlocks(source, snapshot, error, initial) {
  if (!mission.blocks || busy) return;
  blocks = snapshot;
  blockSource = source;
  blockError = error;
  if (!initial) {
    saveBlocks();
    criteria = [];
    feedback = null;
  }
  if (mode === 'blocks') code = blockSource;
  render();
}

function onMode(next) {
  if (mission.blocks && !busy && ['blocks','code'].includes(next) && mode !== next) {
    mode = next;
    code = mode === 'blocks' ? blockSource : draft ?? blockSource;
    // Save the generated text when switching to Python so it can be
    // restored without loading Blockly on the next visit.
    saveBlocks();
    criteria = [];
    feedback = null;
    render();
    return;
  }
  if (busy || roverBusy || !['sliders','code'].includes(next) || mode === next) return;
  if (usesWorkcell()) return;
  mode = next;
  criteria = [];
  feedback = null;
  if (next === 'sliders' && mission.mode === 'sliders' && sim) {
    criteria = grade({state: sim.getState(), trace}).criteria;
  }
  render();
}

function onCode(text) {
  if (busy) return;
  code = text;
  draft = text;
  recordWrite(store.setDraft(seriesId, index, text));
  criteria = recognitionOnly();
  feedback = null;
  program = null;
  suturingRunCode = null;
  if (seriesId !== 'medical') trace = [];
  render();
}

function reportResult() {
  const result = grade({ state: sim.getState(), trace, program, decisions });
  criteria = result.criteria;
  feedback = {kind: result.passed ? 'success' : 'error', text: result.message};
  if (result.passed && seriesId === 'reef') {
    surveySolutions[surveyVariant] = code;
    const other = 1 - surveyVariant;
    const proven = surveySolutions[other] === code;
    feedback.text += proven
      ? (' ' + tr('The same program passed surveys A and B.'))
      : ' ' + tr('Try survey {variant} to test this code on new readings.', {variant: other ? 'B' : 'A'});
  }
  if (result.passed && !progress.courses[seriesId].completed.includes(index)) {
    recordWrite(store.complete(seriesId, index));
    progress = store.read();
  }
}

function reportError(err) {
  if (err?.name === 'AbortError') return;
  const line = Number.isInteger(err.line) ? err.line : undefined;
  const detail = err.message || tr('Reset the arm and try this move again.');
  feedback = {kind: 'error', text: line ? tr('Line {number}', {number: line}) + ' · ' + detail : detail, line};
}

function onSuturing(action, value) {
  if (!usesWorkcell() || !sim) return;
  if (action === 'survey' && seriesId === 'reef' && sceneReady && !busy) {
    cancelAttempt();
    surveyVariant = 1 - surveyVariant;
    configureMission();
    feedback = {kind:'info',text:tr('Survey {variant} loaded. The readings have changed. Run your program again to test it.', {variant: surveyVariant ? 'B' : 'A'})};
    render();
    return;
  }
  if (action === 'speed' && [0.5, 1, 2].includes(value)) {
    workcellSpeed = value;
    sim.setWorkcellSpeed(value);
    return;
  }
  if (action === 'stop' && busy) {
    sim.stopWorkcell();
    return;
  }
  if (action !== 'pattern' || busy || !mission.quiz) return;
  if (value !== '' && !mission.quiz.options.some(option => option.id === value)) return;
  patternAnswer = value;
  recordWrite(store.setAnswer(seriesId, index, value));
  const state = sim.getState();
  if (suturingRunCode === code && state.suturing?.status === 'complete') {
    reportResult();
  } else {
    criteria = suturingRunCode === code ? grade({state}).criteria : recognitionOnly();
  }
  render();
}

async function onCheck() {
  if (!sceneReady || busy || roverBusy) return;
  if (mode === 'code' || mode === 'blocks') return onRun();
  if (mission.mode === 'code') {
    criteria = [];
    feedback = {kind:'info', text:tr('Switch to Python and run your commands to check this mission.')};
    render();
    return;
  }
  if (seriesId === 'medical') {
    reportResult();
    render();
    return;
  }
  const current = ++version;
  feedback = null;
  busy = true;
  render();
  try {
    await sim.settle();
    if (current === version) reportResult();
  } catch (err) {
    if (current === version) reportError(err);
  } finally {
    if (current === version) { busy = false; render(); }
  }
}

async function onRun() {
  if (!sceneReady || busy || roverBusy) return;
  if (mode === 'blocks' && (blockError || !blockSource.trim())) {
    feedback = {kind:'info', text: blockError || tr('Tap a block to connect it under Start. Then run your blocks.')};
    render();
    return;
  }
  const current = ++version;
  feedback = null;
  criteria = [];
  program = null;
  if (seriesId !== 'medical') trace = [];
  decisions = [];
  try {
    if (usesWorkcell()) {
      busy = true;
      suturingRunCode = null;
      sim.reset();
      criteria = recognitionOnly();
      render();
      const state = await sim.runWorkcell(code);
      if (current !== version) return;
      suturing = state.suturing;
      openarm = state.openarm;
      const result = state.skills ?? openarm ?? suturing;
      suturingRunCode = code;
      if (result.status === 'complete') {
        reportResult();
      } else {
        criteria = grade({state}).criteria;
        if (result.status === 'blocked') reportError({line: result.line, message: result.error});
        else feedback = {kind: 'info', text: state.skills ? tr('Stopped. Run again to start over.') : tr('Stopped. The tips hold their last checked positions. Run your code to start again.')};
      }
      return;
    }
    program = compileProgram(code, seriesId);
    if (seriesId === 'medical') {
      busy = true;
      labHistory = [];
      trace = [];
      sim.reset();
      for (const command of program.commands) {
        activeLine = command.line;
        render();
        const state = await sim.medicalBeat(command.actions);
        if (current !== version) return;
        medical = state.medical;
        trace.push({...command, state});
        labHistory.push(writeLabBeat(command.actions));
        if (medical.impact) { describeImpact(command.line); return; }
      }
      reportResult();
      return;
    }
    const travel = program.commands.find(command => command.rover);
    if (travel && seriesId !== 'mars') {
      reportError({line: travel.line, message: tr('Rover commands drive the Mars Relay vehicle. Here, use arm commands.')});
      return;
    }
    busy = true;
    if (seriesId !== 'mars' || travel) sim.reset();
    else {
      const nav = checkMission(mission.id, {state: sim.getState()}).navigation;
      if (!nav.met) { feedback = {kind: 'info', text: nav.message}; return; }
      sim.resetArm();
    }
    values = sim.getState().targets || {};
    let attemptedArm = false;
    for (const command of program.commands) {
      activeLine = command.line;
      if (command.rover) {
        lastRoverCode = 'rover.' + command.rover + '(' + (command.value ?? '') + ')';
        render();
        await sim.roverCommand(command.rover, command.value);
        if (current !== version) return;
        rover = sim.getState().rover;
        continue;
      }
      if (!attemptedArm && seriesId === 'mars') {
        const nav = checkMission(mission.id, {state: sim.getState()}).navigation;
        if (!nav.met) { reportError({line: command.line, message: nav.message}); return; }
      }
      attemptedArm = true;
      if (!admitMove(command, decisions, () => sim.getState().cargo?.held)) continue;
      values[command.joint] = command.value;
      render();
      await sim.command(command.joint, command.value);
      if (current !== version) return;
      trace.push({ ...command, state: sim.getState() });
    }
    if (!attemptedArm && travel) {
      const nav = checkMission(mission.id, {state: sim.getState()}).navigation;
      feedback = {kind: 'info', text: nav.met ? nav.message + (' ' + tr('Now use the arm to finish the science task.')) : nav.message};
    } else reportResult();
  } catch (err) {
    if (current === version) reportError(err);
  } finally {
    if (current === version) {
      activeLine = null;
      busy = false;
      render();
    }
  }
}

function sceneError(error) {
  sceneReady = false;
  const reason = String(error?.message || error || tr('The model could not start.')).slice(0, 180);
  loadError = (tr('The robot lab could not start.') + ' ') + reason + (' ' + tr('Reload the model to try again.'));
}

function configureMission() {
  const generation = ++sceneGeneration;
  pendingConfiguration = false;
  sceneReady = false;
  loadError = '';
  try {
    sim.setMission({...mission.scene, robot, surveyVariant});
    sim.setView(mission.scene?.view ?? 'home');
    values = sim.getState().targets || {};
    if (usesWorkcell()) sim.setWorkcellSpeed(workcellSpeed);
    // These workcells load their own articulated CAD. A learner should be able
    // to watch the arms before a run can earn credit.
    sim.whenViewReady().then(() => {
      if (generation !== sceneGeneration) return;
      sceneReady = true;
      render();
    }, error => {
      if (generation !== sceneGeneration) return;
      sceneError(error);
      render();
    });
  } catch (error) {
    sceneError(error);
  }
}

async function loadArm() {
  if (sim || loading || browsing) return;
  loading = true;
  loadError = '';
  render();
  const kind = workbench();
  const loadedRobot = robot;
  const generation = sceneGeneration;
  const superseded = () => generation !== sceneGeneration || browsing;
  try {
    // Load only the simulator this lesson uses. Check again when the
    // request finishes because a learner can switch during a download.
    if (kind === 'skills') {
      const {createSkillsWorkbench} = await import('./sim/skills/workbench.js');
      if (superseded()) return;
      sim = await createSkillsWorkbench(ui.viewport, onSkillsReadings, loadedRobot);
    } else if (kind === 'guided') {
      const {createGuidedWorkbench} = await import('./sim/guided.js');
      if (superseded()) return;
      sim = createGuidedWorkbench(ui.viewport, onReadings);
    } else {
      const {createSimulation} = await import('./sim/index.js');
      if (superseded()) return;
      sim = await createSimulation(ui.viewport, undefined, onReadings);
    }
    if (superseded()) {
      sim.dispose();
      sim = null;
      return;
    }
    configureMission();
    if (mission.quiz) criteria = recognitionOnly();
  } catch (err) {
    sim?.dispose();
    sim = null;
    if (superseded()) return;
    sceneError(err);
    console.error(tr('RobotScool could not open the workbench.'), err);
  } finally {
    loading = false;
    if (!sim && !loadError) loadArm();
    else render();
  }
}

window.addEventListener('storage', event => {
  if (!store.isStorageKey(event.key)) return;
  progress = store.read();
  render();
});

if (browsing) {
  render();
  ui.showMap();
} else loadArm();

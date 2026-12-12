import { advance, aligned, current, move, select } from '../sim/openarm/missions.js';
import { compileWorkcellProgram, ProgramError } from './suturing-python.js';

const brace = 'move("left", "handle")\ngrip("left")';
const steady = 'move("left", "tab")\ngrip("left")';
const firstPass = steady + '\nmove("right", "B1")\ndrive("right", "A1")';
const firstDraw = firstPass + '\nmove("left", "catch")\ndraw("left")';

export const OPENARM_MARS = [
  {
    id: 'mars-openarm-sample', title: 'Sample return', concept: 'Shared handling', mode: 'python',
    brief: 'Pip has the core. Now use the OpenArm pair at Return Gate to pack the basalt. Hold the canister steady while you load it and close the lid.',
    objective: 'Use Left as a brace while Right packs the sample.',
    goals: ['Grip the handle with Left.', 'Lift the basalt with Right.', 'Drop it into the canister and seal the lid.'],
    checkpoints: [1, 2, 4],
    hints: [
      'Run the starter. Which arm can still move while the canister stays steady?',
      'Move Right to "basalt" and lift. Carry it to "opening" before you drop it. The lid has a separate tab.',
      'After drop("right"), add move("right", "lid") and seal("right") on separate lines.'
    ],
    starter: brace + '\nmove("right", "basalt")\n# Lift and carry to the opening.\n# Drop the rock and seal the lid.',
    scene: {setting: 'mars', chapter: 9, openarm: 'sample'},
    reference: [
      ['move("left", "handle")', 'Line up Left with the canister handle.'],
      ['grip("left")', 'Keep holding while Right works.'],
      ['move("right", "basalt")', 'Bring Right above the rock.'],
      ['lift("right")', 'Close the jaws and raise the rock.'],
      ['move("right", "opening")', 'Carry the rock above the canister.'],
      ['drop("right")', 'Open the jaws to let the rock fall.'],
      ['move("right", "lid")', 'Aim at the tab on the lid.'],
      ['seal("right")', 'Follow the hinge and release both grips.']
    ],
    success: 'Basalt packed. Left held the canister steady until Right swung the lid shut.'
  },
  {
    id: 'mars-openarm-sensor', title: 'Seismic station', concept: 'Paired motion', mode: 'python',
    brief: 'A seismometer listens for marsquakes. At Ember Station, carry it to the ring with both arms. Keep the two handles level until all three feet touch down.',
    objective: 'Program a level lift, a paired move and a landing.',
    goals: ['Grip the left handle.', 'Take the right handle and lift together.', 'Land on the marker before letting go.'],
    checkpoints: [1, 2, 3],
    hints: [
      'Watch the lift. What would happen if only one arm moved toward the marker?',
      'The sensor joins the arms. Use "both" as the arm name to move the pair.',
      'After the lift, use move("both", "marker") followed by deploy("both").'
    ],
    starter: brace + '\nmove("right", "handle")\nlift("right")\n# Keep the load level. Fix this move.\nmove("right", "marker")\ndeploy("both")',
    scene: {setting: 'mars', chapter: 10, openarm: 'sensor'},
    reference: [
      ['move("left", "handle")', 'Line up Left with its handle.'],
      ['grip("left")', 'Hold the first handle.'],
      ['move("right", "handle")', 'Bring Right over the other handle.'],
      ['lift("right")', 'Take the second handle. Both arms lift together.'],
      ['move("both", "marker")', 'Keep the handles the same distance apart.'],
      ['deploy("both")', 'Lower the instrument, then open both grippers.'],
      ['with parallel():', 'Try moving to the handles together. Indent one move per arm before the first grip.']
    ],
    success: 'The green light is on. You moved both handles together and landed the instrument on its three feet.'
  }
];

const padCommands = [
  ['move("left", "tab")', 'Line up on the practice pad tab.'],
  ['grip("left")', 'Hold the pad steady.'],
  ['move("right", "B1")', 'Bring the needle point to the right bank.'],
  ['drive("right", "A1")', 'Follow the curved guide to the opposite bank.'],
  ['move("left", "catch")', 'Release the tab and line up with the exposed point.'],
  ['draw("left")', 'Catch the needle and pull the thread through in one OpenArm action.']
];
function knotCommands(holder) {
  return [
    ['move("' + holder + '", "rest")', 'Bring the needle to its magnetic rest.'],
    ['park("' + holder + '")', 'Secure the needle and separate the thread.'],
    ['move("both", "knot")', 'Bring the two ends together.'],
    ['tighten("both")', 'Pull the ends apart to seat the knot.']
  ];
}

export const OPENARM_SUTURING = [
  {
    id: 'suturing-openarm-interrupted', title: 'Interrupted stitch', concept: 'Needle control', mode: 'python',
    brief: 'Try the OpenArm practice pad. Right starts with the needle. Left steadies the pad, then catches the point. Park the needle so both arms can pull on the thread.',
    objective: 'Use one pass and one knot to close the middle of the silicone gap.',
    goals: ['Steady the pad with Left.', 'Draw the thread from B1 to A1.', 'Park the needle and tighten one knot.'],
    checkpoints: [1, 3, 5], rubrics: ['coordination', 'construction', 'coordination'],
    targetPaths: [['B1', 'A1']],
    hints: [
      'Watch which side the point comes out on. A is on the left, B on the right.',
      'Move Left to "catch". On OpenArm, draw("left") catches the point and pulls the thread through.',
      'Move Left to "rest" and use park("left"). Then move "both" to "knot" and call tighten("both").'
    ],
    starter: firstPass + '\n# Catch and draw with Left.\n# Park the needle, then tighten the knot.',
    scene: {setting: 'suturing', openarm: 'interrupted'},
    reference: [...padCommands, ...knotCommands('left')],
    success: 'One pass, one knot. The edges meet at the stitch and stay apart farther along the practice pad.'
  },
  {
    id: 'suturing-openarm-mattress', title: 'Mattress stitch', concept: 'Reversing roles', mode: 'python',
    brief: 'Use one strand for two passes. Cross the back row from B1 to A1. Bring the needle back across the front row from A2 to B2, then draw both sides together.',
    objective: 'Reverse the arm roles on the second pass before tying one knot.',
    goals: ['Draw the first pass from B1 to A1.', 'Return from A2 to B2 with the same thread.', 'Park with Right and tighten one knot.'],
    checkpoints: [3, 5, 7], rubrics: ['construction', 'construction', 'coordination'],
    targetPaths: [['B1', 'A1', 'A2', 'B2']],
    hints: [
      'Watch the first draw. Which arm now holds the needle? That arm starts the return pass.',
      'Move Left to "A2" and drive toward "B2". Move Right to "catch" and use draw("right").',
      'Keep the strand open until both passes are done. Move Right to "rest", call park("right"), then move both ends to "knot" and tighten.'
    ],
    starter: firstDraw + '\n\n# Swap roles. Add the return pass.\n\nmove("right", "rest")\npark("right")\nmove("both", "knot")\ntighten("both")',
    scene: {setting: 'suturing', openarm: 'mattress'},
    reference: [...padCommands,
      ['move("left", "A2")', 'Start the return pass at the front left mark.'],
      ['drive("left", "B2")', 'Bring the point out at the front right mark.'],
      ['move("right", "catch")', 'Line up Right with the point.'],
      ['draw("right")', 'Pull the same thread through the second row.'],
      ...knotCommands('right')],
    success: 'Two passes share one strand. You swapped the arm roles and closed the span between the rows.'
  }
];

// Named approaches use the same measured targets and linked grips as the
// renderer. The row names are local to the training fixture in each lesson.
const hold = {target: 'handle', verb: 'grip'};
const sensor = {target: 'handle', verb: 'lift'};
const tab = {target: 'tab', verb: 'grip'};
const across = {target: 'B1', verb: 'drive', exit: 'A1'};
const draw = {target: 'catch', verb: 'draw'};
const rest = {target: 'rest', verb: 'park'};
const knot = {target: 'knot', verb: 'tighten'};
const stations = {
  sample: [hold, {target: 'basalt', verb: 'lift'}, {target: 'opening', verb: 'drop'}, {target: 'lid', verb: 'seal'}],
  sensor: [hold, sensor, {target: 'marker', verb: 'deploy'}],
  interrupted: [tab, across, draw, rest, knot],
  mattress: [tab, across, draw, {target: 'A2', verb: 'drive', exit: 'B2'}, draw, rest, knot]
};

const signatures = new Map([
  ['move', 2], ['grip', 1], ['lift', 1], ['drop', 1], ['seal', 1],
  ['deploy', 1], ['drive', [1, 2]], ['draw', 1], ['park', 1], ['tighten', 1]
]);
export function compileOpenArmProgram(source) {
  return compileWorkcellProgram(source, signatures, 'Use an OpenArm command from the guide, such as grip("left").');
}

export function openArmCue(state) {
  if (!state?.mission) return null;
  const goal = current(state);
  if (!goal) return null;
  const {arm, label} = goal;
  const {target, verb, exit} = stations[state.mission.id][state.step];
  const command = aligned(select(state, arm))
    ? verb + '("' + arm + '"' + (exit ? ', "' + exit + '"' : '') + ')'
    : 'move("' + arm + '", "' + target + '")';
  return {arm, target, label, command};
}

function fail(action, message) {
  throw new ProgramError(message, action.line);
}

function approach(state, action) {
  const [arm, target] = action.args;
  const cue = openArmCue(state);
  // On Mars either free gripper can approach its pickup before Left closes.
  // Once the second handle is held, a linked move keeps the full span rigid.
  const preposition = state.mission.world === 'mars' && state.step === 0 && arm === 'right';
  const index = preposition ? 1 : state.step;
  const goal = state.mission.steps[index];
  const station = stations[state.mission.id][index];
  if (arm !== goal.arm) {
    if (goal.arm === 'both') fail(action, 'The arms are working as a pair. Use ' + cue.command + '.');
    fail(action, 'Use the ' + goal.arm + ' arm for the ' + goal.label.toLowerCase() + '. Try ' + cue.command + '.');
  }
  if (target !== station.target) {
    fail(action, 'Move to "' + station.target + '" for the ' + goal.label.toLowerCase() + '.');
  }
  const [x,,z] = goal.target;
  return move(select(state, arm), x, z);
}

// A move returns an approach pose. A contact returns both the shared contact
// pose and the new state, so the workbench can animate the physical handoff.
export function openArmCommand(state, action) {
  const cue = openArmCue(state);
  if (!cue) fail(action, 'The task is complete. Remove the extra command and run again.');
  if (action.kind === 'move') return {next: approach(state, action)};
  if (action.kind === 'parallel') {
    const [left, right] = ['left', 'right'].map(arm => action.moves.find(m => m.args[0] === arm));
    if (!left || !right) fail(action, 'Use one move for "left" and one for "right" inside parallel().');
    if (cue.arm === 'both') {
      for (const part of action.moves) {
        if (part.args[1] !== cue.target) fail(part, 'Both arms need to move to "' + cue.target + '".');
      }
      return {next: approach(state, {args: ['both', cue.target], line: action.line})};
    }
    if (state.mission.world !== 'mars' || state.step !== 0) {
      fail(action, 'One arm is holding the work steady. Try ' + cue.command + '.');
    }
    return {next: approach(approach(state, right), left)};
  }

  const [arm, exit] = action.args;
  const station = stations[state.mission.id][state.step];
  if (arm !== cue.arm || action.kind !== station.verb) {
    fail(action, 'Check the arm and the order of moves. Try ' + cue.command + '.');
  }
  if (exit !== undefined && exit !== station.exit) {
    fail(action, 'From ' + cue.target + ', guide the needle to "' + station.exit + '" on the opposite bank.');
  }
  const result = advance(select(state, arm));
  if (!result) fail(action, 'Line up with the ' + cue.label.toLowerCase() + ' first. Try ' + cue.command + '.');
  return result;
}

const lessons = [...OPENARM_MARS, ...OPENARM_SUTURING];
export function checkOpenArmMission(id, {state} = {}) {
  const lesson = lessons.find(item => item.id === id);
  if (!lesson) throw new RangeError('Unknown OpenArm mission: ' + id);
  const cell = state?.openarm?.mission?.id === lesson.scene.openarm ? state.openarm : null;
  const step = cell?.step ?? 0;
  const criteria = lesson.goals.map((label, i) => ({
    label, met: step >= lesson.checkpoints[i], ...(lesson.rubrics ? {domain: lesson.rubrics[i]} : {})
  }));
  const passed = cell?.status === 'complete' && step === stations[lesson.scene.openarm].length && criteria.every(c => c.met);
  let message;
  if (passed) message = lesson.success;
  else if (!cell) message = 'Run your Python to try this mission.';
  else if (cell.status === 'blocked') message = cell.error || 'Check the last command and run again.';
  else if (cell.status === 'stopped') message = 'Stopped. Run from the beginning to check the whole program.';
  else {
    const cue = openArmCue(cell);
    message = cue ? 'Next, try ' + cue.command + '.' : 'Wait for the arms to finish.';
  }
  return {passed, criteria, message};
}

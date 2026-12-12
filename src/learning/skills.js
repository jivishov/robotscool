// The launch path moves from single actions to the inspection and delivery
// challenges in Units J and P. Blocks and hand-written Python share one runtime.
import { compileProgram } from './python.js';

export const SKILLS_HOME = {turn: 0, shoulder: 0, elbow: 0, wrist: 0, gripper: 15};
export const SKILLS_START = {turn: 0, shoulder: -20, elbow: 25, wrist: -15, gripper: 0};

export function compileSkillsProgram(source) {
  return compileProgram(source, 'skills').commands;
}

const home = ['home()', 'Return all joints to their home angles.'];
const open = ['open_gripper()', 'Spread the fingers to release a crate.'];
const close = ['close_gripper()', 'Bring the fingers together to grip a crate.'];
const pause = ['wait(1)', 'Hold the current pose for one second. Try 1, 2 or 3.'];
const turn = ['turn(-20)', 'Face the intake at −20°. Center is 0° and storage is 20°.'];
const bin = ['bin_angle = 20', 'Save the storage angle under a name.'];
const carry = ['turn(bin_angle)', 'Turn to the angle stored in bin_angle.'];
const scan = 'turn(-20)\nwait(1)\nturn(0)\nwait(1)\nturn(20)\nwait(1)';

export const SKILLS_MISSIONS = [
  {
    id: 'skills-home', title: 'Home pose', concept: 'Function calls',
    brief: 'Welcome to the toy factory! Your OpenArm robot is halfway through a move. Send it home before the first delivery arrives.',
    tutorial: 'A function is a named action. The parentheses in home() tell Python to run it. This action needs nothing inside them.',
    objective: 'Add Home under Start, then run the program.',
    goals: ['Send the arm to its home pose.'],
    hints: [
      'Find Home in the block tray. Tap it to put it under Start.',
      'Look at the Python. One Home block writes one line of code.',
      'Run home() and watch the bent arm return to its starting pose.'
    ],
    blocks: ['home'], starter: '', reference: [home],
    success: 'The arm is home. You ran your first Python function.'
  },
  {
    id: 'skills-shoulder', title: 'Shoulder lift', concept: 'Arguments',
    brief: 'The packing line is warming up. Test the shoulder, the joint that raises the whole arm.',
    tutorial: 'The number inside shoulder(15) is an argument. It tells the shoulder which angle to reach, in degrees.',
    objective: 'Set the shoulder to 30° and leave it there.',
    goals: ['Lift the shoulder to 30°.'],
    hints: [
      'Add a Shoulder block and watch which number appears in Python.',
      'Tap the number in the block under Start to edit the angle.',
      'Run shoulder(30). A Home block after the lift would lower it again.'
    ],
    blocks: ['shoulder', 'home'], starter: '',
    reference: [['shoulder(15)', 'Set the shoulder angle between −25° and 35°.'], home],
    success: 'The shoulder lifted to 30°. Changing one argument changed the pose.'
  },
  {
    id: 'skills-elbow', title: 'Bend the elbow', concept: 'Joint angles',
    brief: 'Now test the hinge in the middle of the arm. Fold the forearm farther while the shoulder stays level.',
    tutorial: 'Each joint has its own function. An angle is a target. Running elbow(15) twice still leaves the elbow at 15°.',
    objective: 'Change the elbow target to 30° and keep the shoulder at 0°.',
    goals: ['Bend the elbow to 30°.', 'Keep the shoulder at 0°.'],
    hints: [
      'Run the starter and find the joint that bends.',
      'Edit the number in the Elbow block. Adding another copy would repeat the same target.',
      'Try elbow(30) on its own.'
    ],
    blocks: ['elbow', 'shoulder', 'home'], starter: 'elbow(15)', blockStarter: [{kind: 'elbow', value: 15}],
    reference: [['elbow(15)', 'Set the elbow angle between −30° and 45°.'], ['shoulder(0)', 'Level the shoulder.'], home],
    success: 'The elbow bent to 30° while the shoulder stayed level.'
  },
  {
    id: 'skills-gripper', title: 'Gripper motion', concept: 'Sequence',
    brief: 'Check the two fingers before they handle any toys. Open them wide, then close them together.',
    tutorial: 'Python reads one line at a time, from top to bottom. The order of the blocks sets the order of the actions.',
    objective: 'Open the gripper and finish with it closed.',
    goals: ['Open the gripper.', 'Close it after opening it.'],
    hints: [
      'The first block is in place. Run it to see the fingers spread.',
      'Which action belongs below Open gripper?',
      'Run open_gripper() and then close_gripper() on the next line.'
    ],
    blocks: ['open_gripper', 'close_gripper', 'home'], starter: 'open_gripper()', blockStarter: [{kind: 'open_gripper'}],
    reference: [open, close, home],
    success: 'The fingers opened, then closed. Your sequence sets the order.'
  },
  {
    id: 'skills-timed', title: 'Timed moves', concept: 'Pauses',
    brief: 'The line inspector needs a second to check the raised arm. Give them time to look before the arm comes down.',
    tutorial: 'wait(1) pauses the program for one second. The arm keeps its current pose until the next line runs.',
    objective: 'Lift to 30°, pause there for one second, then go home.',
    goals: ['Raise the shoulder to 30°.', 'Wait one second while raised.', 'Finish at home.'],
    hints: [
      'Run the two blocks. When should the inspector get a closer look?',
      'Drag Wait into the gap between Shoulder and Home.',
      'Look for shoulder(30), wait(1) and home() on three lines in that order.'
    ],
    blocks: ['shoulder', 'wait', 'home'], starter: 'shoulder(30)\nhome()',
    blockStarter: [{kind: 'shoulder', value: 30}, {kind: 'home'}],
    reference: [['shoulder(30)', 'Raise the arm.'], pause, home],
    success: 'The inspector got a full second to check the lift before the arm went home.'
  },
  {
    id: 'skills-wave', title: 'Repeat a wave', concept: 'Repetition',
    brief: 'Give the factory crew three waves to signal that the station is ready. Each wave needs a wrist tilt in both directions.',
    tutorial: 'Repeat makes a loop. In Python, range(3) makes the loop run three times. Indented lines belong to the loop.',
    objective: 'Repeat two wrist targets, 15° then −15°, three times.',
    goals: ['Repeat wrist angles of 15° then −15°.', 'Run exactly three full waves.'],
    hints: [
      'Watch the starter. Repeating the same angle leaves the wrist in one place.',
      'Place a second Wrist block inside Repeat, just below the first.',
      'Set the second angle to -15. Both wrist lines should have the same indent.'
    ],
    blocks: ['repeat', 'wrist', 'home'], starter: 'for i in range(3):\n    wrist(15)',
    blockStarter: [{kind: 'repeat', value: 3, body: [{kind: 'wrist', value: 15}]}],
    reference: [['for i in range(3):', 'Repeat the indented lines three times.'], ['    wrist(15)', 'Tilt the wrist between −35° and 35°.'], ['    wrist(-15)', 'A minus sign tilts it the other way.'], home],
    success: 'Three waves from two wrist commands. The loop repeated both moves.'
  },
  {
    id: 'skills-inspect', title: 'Inspect the line', concept: 'Editing angles',
    brief: 'Time to type in Python. The inspection program visits the intake twice and misses storage. Repair the last turn.',
    tutorial: 'Edit the argument in turn() directly. A negative angle faces left, zero faces center and a positive angle faces right.',
    objective: 'Pause at −20°, 0° and 20°, in that order.',
    goals: ['Pause at the left intake.', 'Pause at the center.', 'Pause at storage on the right.'],
    hints: [
      'Run the program and watch where each wait happens.',
      'Compare the first and last turn. A single sign changes the direction.',
      'Change the last turn to turn(20). Keep wait(1) after it.'
    ],
    starter: 'turn(-20)\nwait(1)\nturn(0)\nwait(1)\nturn(-20)\nwait(1)',
    reference: [turn, ['turn(0)', 'Use a turn angle from −30° to 30°.'], pause],
    success: 'All three stations checked. One edit sent the final turn to the other side.'
  },
  {
    id: 'skills-place', title: 'Pick and place', concept: 'Variables', crates: 1,
    brief: 'The first crate of toys has arrived at the left intake. Give the storage angle a name and carry the crate across.',
    tutorial: 'A variable gives a value a name. Python reads bin_angle = 20 as “save 20 in bin_angle”. Use that name inside turn().',
    objective: 'Grip at −20°, turn to a saved 20° angle, release and go home.',
    goals: ['Grip the crate at −20°.', 'Use a variable to deliver at 20°.', 'Return home after delivery.'],
    hints: [
      'Run the starter. The fingers should be holding the crate at the intake.',
      'The first line saves the number you need. Put bin_angle between the parentheses of turn().',
      'Add turn(bin_angle), open_gripper() and home() on separate lines.'
    ],
    starter: 'bin_angle = 20\nturn(-20)\nclose_gripper()\n# Carry the crate to storage.',
    reference: [bin, turn, close, carry, open, home],
    success: 'One crate in storage. Python used the angle you saved to find the bin.'
  },
  {
    id: 'skills-relay', title: 'Two-crate relay', concept: 'Counted loops', crates: 2,
    brief: 'Two toy crates are waiting at the intake. Turn one delivery into a loop so the robot handles both.',
    tutorial: 'With range(2), the loop counter i takes the values 0 and 1. Indent each repeated line by four spaces. After the loop, start at the left edge again.',
    objective: 'Repeat the full delivery twice in one loop, then go home.',
    goals: ['Deliver the first crate.', 'Use one loop for both trips.', 'Go home after the loop.'],
    hints: [
      'Run the starter. How many times does it travel from intake to storage?',
      'Add the loop header from the guide. Indent the four lines from turn(-20) to open_gripper().',
      'Leave home() at the left edge so it runs once after both trips.'
    ],
    starter: 'turn(-20)\nclose_gripper()\nturn(20)\nopen_gripper()\nhome()',
    reference: [
      ['for i in range(2):', 'Run the indented lines twice.'],
      ['    turn(-20)', 'Start each trip at the intake.'],
      ['    close_gripper()', 'Pick up the next crate.'],
      ['    turn(20)', 'Carry it to storage.'],
      ['    open_gripper()', 'Release the crate.'],
      home
    ],
    success: 'Both crates arrived. One loop handled two trips before the arm went home.'
  },
  {
    id: 'skills-factory', title: 'Mini factory', concept: 'Debugging', crates: 1,
    brief: 'The last crate holds a fragile toy. Two mistakes slipped into the delivery code. Check the whole line, then let the crate settle at storage before opening the fingers.',
    tutorial: 'Debugging means finding and fixing mistakes. A program can run and still do the wrong thing. Check where the arm is and what it holds at each pause.',
    objective: 'Inspect all three stops, deliver gently at 20° and finish home.',
    goals: ['Inspect left, center and right.', 'Pick up at −20° and pause at 20° before release.', 'Deliver the crate and go home.'],
    hints: [
      'Watch the three inspection stops. Then follow the two turns in the delivery.',
      'The first delivery turn finds the crate. Change the second turn to reach storage on the right.',
      'After close_gripper(), use turn(20), wait(1), open_gripper() and home() in that order.'
    ],
    starter: scan + '\n\n# Deliver the fragile toy.\nturn(-20)\nclose_gripper()\nturn(-20)\nopen_gripper()\nwait(1)\nhome()',
    reference: [turn, pause, close, ['turn(20)', 'Face storage with the crate.'], open, home],
    success: 'Inspection complete. You fixed the destination and gave the fragile crate time to settle before release.'
  }
].map(({crates = 0, ...lesson}, i) => ({
  ...lesson, mode: 'python', scene: {setting: 'skills', chapter: i + 1, crates}
}));

export const SKILLS_SERIES = {
  id: 'skills', title: 'Python Skills',
  summary: 'Start with blocks, read the Python they write and program an OpenArm to deliver toy crates.',
  intro: 'It’s your first shift at the toy factory. Get the robot ready, inspect the line and carry crates from intake to storage. Start with blocks and switch to typing Python.',
  endingTitle: 'Ready for the next shift',
  ending: 'You started with home() and finished with a factory routine. You can now give the arm a target, repeat deliveries and fix mistakes in Python.',
  missions: SKILLS_MISSIONS
};

// Check the executed poses, not just the last line or the text in the editor.
function wasRepeated(actions, count, length) {
  return actions.length === count * length && actions[0].loops.some(loop =>
    loop.count === count && actions.every((action, i) => action.loops.some(other =>
      other.line === loop.line && other.iteration === Math.floor(i / length))));
}

function inspection(trace) {
  const stops = [-20, 0, 20];
  let next = 0;
  for (const action of trace) {
    if (action.kind === 'wait' && action.pose.turn === stops[next]) next++;
    if (next === stops.length) break;
  }
  return next;
}

// Record only real pickups and drops. A second close on an already held
// crate, or opening an empty gripper over the bin, cannot count as a trip.
function deliveries(trace) {
  const trips = [];
  let turn, trip;
  for (const [i, action] of trace.entries()) {
    const previous = trace[i - 1]?.cargo;
    if (action.kind === 'turn') {
      turn = action;
      if (trip && trace[i - 1].pose.turn !== action.pose.turn) trip.destination = action;
    }
    if (action.kind === 'close_gripper' && action.cargo?.held && !previous?.held) {
      trip = {intake: turn, pickup: action, start: i};
      trips.push(trip);
    }
    if (!trip) continue;
    if (action.kind === 'open_gripper' && action.cargo?.delivered > previous?.delivered) {
      trip.release = action;
      trip = null;
    } else {
      // Moving again after settling needs a fresh pause at storage.
      trip.pause = action.kind === 'wait' && action.pose.turn === 20 && action.cargo?.held;
    }
  }
  return trips;
}

function assess(id, {trace, pose, cargo}) {
  const home = trace.at(-1)?.kind === 'home' && Object.entries(SKILLS_HOME).every(([k, v]) => pose[k] === v);
  const reached = (joint, angle) => trace.findIndex(action => action.kind === joint && action.pose[joint] === angle);
  switch (id) {
    case 'skills-home':
      return [[home, 'Finish with home() to reset every joint.']];
    case 'skills-shoulder':
      return [[reached('shoulder', 30) >= 0 && pose.shoulder === 30, 'Set the shoulder to 30° and leave the arm raised.']];
    case 'skills-elbow':
      return [
        [reached('elbow', 30) >= 0 && pose.elbow === 30, 'Change the elbow target to 30°.'],
        [trace.every(a => a.pose.shoulder === 0), 'Use the elbow alone. Remove the shoulder move.']
      ];
    case 'skills-gripper': {
      const opened = trace.findIndex(a => a.kind === 'open_gripper' && a.pose.gripper === 30);
      return [
        [opened >= 0, 'Start by opening the fingers wide.'],
        [opened >= 0 && trace.slice(opened + 1).some(a => a.kind === 'close_gripper') && pose.gripper === 0,
          'Close the gripper on the line below open_gripper().']
      ];
    }
    case 'skills-timed': {
      const lift = reached('shoulder', 30);
      const held = trace.some((a, i) => i > lift && a.kind === 'wait' && a.value === 1 && a.pose.shoulder === 30);
      return [
        [lift >= 0, 'Raise the shoulder to 30° before the pause.'],
        [held, 'Wait for 1 second between the lift and the return home.'],
        [home, 'Go home at the end so the arm comes back down.']
      ];
    }
    case 'skills-wave': {
      const waves = trace.filter(a => a.kind === 'wrist');
      const pair = waves[0]?.pose.wrist === 15 && waves[1]?.pose.wrist === -15 &&
        waves[0].loops.some(loop => waves[1].loops.some(other => loop.line === other.line && loop.iteration === other.iteration));
      return [
        [pair, 'Put Wrist 15 and Wrist -15 inside the same Repeat block.'],
        [wasRepeated(waves, 3, 2) && waves.every((a, i) => a.pose.wrist === (i % 2 ? -15 : 15)),
          'Set Repeat to 3 with exactly two wrist moves inside.']
      ];
    }
    case 'skills-inspect': {
      const stops = inspection(trace);
      return [
        [stops >= 1, 'Use turn(-20) and pause at the left intake.'],
        [stops >= 2, 'After the left pause, turn to 0° and wait.'],
        [stops === 3, 'After the center pause, turn to positive 20° and wait.']
      ];
    }
  }

  const trips = cargo ? deliveries(trace) : [];
  const [first, second] = trips;
  const stored = cargo && !cargo.held && !cargo.misplaced && cargo.remaining === 0;
  if (id === 'skills-place') {
    return [
      [first, 'Face the intake at −20° before you call close_gripper().'],
      [first?.release && first.destination?.bindings.some(b => b.value === 20),
        'Save 20 in a variable, turn using its name while holding the crate, then open the gripper.'],
      [stored && cargo.delivered === 1 && home, 'After releasing the crate at storage, add home().']
    ];
  }
  if (id === 'skills-relay') {
    const looped = second?.release && wasRepeated(trips.flatMap(t => [t.intake, t.pickup, t.destination, t.release]), 2, 4);
    return [
      [first?.release, 'Close the fingers at −20°, then open them at 20°.'],
      [looped && stored && cargo.delivered === 2, 'Use range(2) and indent both turns and both gripper commands.'],
      [home && !trace.at(-1).loops.length, 'Place home() at the left edge below the loop.']
    ];
  }
  return [
    [inspection(trace.slice(0, first?.start)) === 3, 'Pause at −20°, 0° and 20° before picking up the crate.'],
    [first?.pause, 'Grip at −20°. At storage, wait while the fingers still hold the toy.'],
    [first?.release && stored && cargo.delivered === 1 && home, 'Open at 20° and finish with home().']
  ];
}

export function checkSkillsMission(id, {state} = {}) {
  const lesson = SKILLS_MISSIONS.find(m => m.id === id);
  if (!lesson) throw new RangeError('Unknown skills mission: ' + id);
  const cell = state?.skills;
  const checks = cell?.trace?.length ? assess(id, cell) : [];
  const criteria = lesson.goals.map((label, i) => ({label, met: !!checks[i]?.[0]}));
  const missing = criteria.findIndex(c => !c.met);
  const passed = cell?.status === 'complete' && !cell.cargo?.misplaced && missing === -1;
  let message = lesson.objective;
  if (passed) message = lesson.success;
  else if (cell?.status === 'blocked') message = cell.error;
  else if (cell?.status === 'stopped') message = 'Stopped. Run from the start to check the whole routine.';
  else if (cell?.cargo?.misplaced) message = 'The crate missed storage. Keep the gripper closed until the arm faces 20°.';
  else if (checks[missing]) message = checks[missing][1];
  return {passed, criteria, message};
}

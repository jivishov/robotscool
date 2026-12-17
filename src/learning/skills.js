import { tr } from '../i18n/index.js';
// The launch path moves from single actions to the inspection and delivery
// challenges in Units J and P. Blocks and hand-written Python share one runtime.
import { compileProgram } from './python.js';

export const SKILLS_HOME = {turn: 0, shoulder: 0, elbow: 0, wrist: 0, gripper: 15};
export const SKILLS_START = {turn: 0, shoulder: -20, elbow: 25, wrist: -15, gripper: 0};

export function compileSkillsProgram(source) {
  return compileProgram(source, 'skills').commands;
}

const home = ['home()', tr('Return all joints to their home angles.')];
const open = ['open_gripper()', tr('Spread the fingers to release a crate.')];
const close = ['close_gripper()', tr('Bring the fingers together to grip a crate.')];
const pause = ['wait(1)', tr('Hold the current pose for one second. Try 1, 2 or 3.')];
const turn = ['turn(-20)', tr('Face the intake at −20°. Center is 0° and storage is 20°.')];
const bin = ['bin_angle = 20', tr('Save the storage angle under a name.')];
const carry = ['turn(bin_angle)', tr('Turn to the angle stored in bin_angle.')];
const scan = 'turn(-20)\nwait(1)\nturn(0)\nwait(1)\nturn(20)\nwait(1)';

export const SKILLS_MISSIONS = [
  {
    id: 'skills-home', title: tr('Home pose'), concept: tr('Function calls'),
    brief: tr('Welcome to the toy factory! Your OpenArm robot is halfway through a move. Send it home before the first delivery arrives.'),
    tutorial: tr('A function is a named action. The parentheses in home() tell Python to run it. This action needs nothing inside them.'),
    objective: tr('Add Home under Start, then run the program.'),
    goals: [tr('Send the arm to its home pose.')],
    hints: [
      tr('Find Home in the block tray. Tap it to put it under Start.'),
      tr('Look at the Python. One Home block writes one line of code.'),
      tr('Run home() and watch the bent arm return to its starting pose.')
    ],
    blocks: ['home'], starter: '', reference: [home],
    success: tr('The arm is home. You ran your first Python function.')
  },
  {
    id: 'skills-shoulder', title: tr('Shoulder lift'), concept: tr('Arguments'),
    brief: tr('The packing line is warming up. Test the shoulder, the joint that raises the whole arm.'),
    tutorial: tr('The number inside shoulder(15) is an argument. It tells the shoulder which angle to reach, in degrees.'),
    objective: tr('Set the shoulder to 30° and leave it there.'),
    goals: [tr('Lift the shoulder to 30°.')],
    hints: [
      tr('Add a Shoulder block and watch which number appears in Python.'),
      tr('Tap the number in the block under Start to edit the angle.'),
      tr('Run shoulder(30). A Home block after the lift would lower it again.')
    ],
    blocks: ['shoulder', 'home'], starter: '',
    reference: [['shoulder(15)', tr('Set the shoulder angle between −25° and 35°.')], home],
    success: tr('The shoulder lifted to 30°. Changing one argument changed the pose.')
  },
  {
    id: 'skills-elbow', title: tr('Bend the elbow'), concept: tr('Joint angles'),
    brief: tr('Now test the hinge in the middle of the arm. Fold the forearm farther while the shoulder stays level.'),
    tutorial: tr('Each joint has its own function. An angle is a target. Running elbow(15) twice still leaves the elbow at 15°.'),
    objective: tr('Change the elbow target to 30° and keep the shoulder at 0°.'),
    goals: [tr('Bend the elbow to 30°.'), tr('Keep the shoulder at 0°.')],
    hints: [
      tr('Run the starter and find the joint that bends.'),
      tr('Edit the number in the Elbow block. Adding another copy would repeat the same target.'),
      tr('Try elbow(30) on its own.')
    ],
    blocks: ['elbow', 'shoulder', 'home'], starter: 'elbow(15)', blockStarter: [{kind: 'elbow', value: 15}],
    reference: [['elbow(15)', tr('Set the elbow angle between −30° and 45°.')], ['shoulder(0)', tr('Level the shoulder.')], home],
    success: tr('The elbow bent to 30° while the shoulder stayed level.')
  },
  {
    id: 'skills-gripper', title: tr('Gripper motion'), concept: tr('Sequence'),
    brief: tr('Check the two fingers before they handle any toys. Open them wide, then close them together.'),
    tutorial: tr('Python reads one line at a time, from top to bottom. The order of the blocks sets the order of the actions.'),
    objective: tr('Open the gripper and finish with it closed.'),
    goals: [tr('Open the gripper.'), tr('Close it after opening it.')],
    hints: [
      tr('The first block is in place. Run it to see the fingers spread.'),
      tr('Which action belongs below Open gripper?'),
      tr('Run open_gripper() and then close_gripper() on the next line.')
    ],
    blocks: ['open_gripper', 'close_gripper', 'home'], starter: 'open_gripper()', blockStarter: [{kind: 'open_gripper'}],
    reference: [open, close, home],
    success: tr('The fingers opened, then closed. Your sequence sets the order.')
  },
  {
    id: 'skills-timed', title: tr('Timed moves'), concept: tr('Pauses'),
    brief: tr('The line inspector needs a second to check the raised arm. Give them time to look before the arm comes down.'),
    tutorial: tr('wait(1) pauses the program for one second. The arm keeps its current pose until the next line runs.'),
    objective: tr('Lift to 30°, pause there for one second, then go home.'),
    goals: [tr('Raise the shoulder to 30°.'), tr('Wait one second while raised.'), tr('Finish at home.')],
    hints: [
      tr('Run the two blocks. When should the inspector get a closer look?'),
      tr('Drag Wait into the gap between Shoulder and Home.'),
      tr('Look for shoulder(30), wait(1) and home() on three lines in that order.')
    ],
    blocks: ['shoulder', 'wait', 'home'], starter: 'shoulder(30)\nhome()',
    blockStarter: [{kind: 'shoulder', value: 30}, {kind: 'home'}],
    reference: [['shoulder(30)', tr('Raise the arm.')], pause, home],
    success: tr('The inspector got a full second to check the lift before the arm went home.')
  },
  {
    id: 'skills-wave', title: tr('Repeat a wave'), concept: tr('Repetition'),
    brief: tr('Give the factory crew three waves to signal that the station is ready. Each wave needs a wrist tilt in both directions.'),
    tutorial: tr('Repeat makes a loop. In Python, range(3) makes the loop run three times. Indented lines belong to the loop.'),
    objective: tr('Repeat two wrist targets, 15° then −15°, three times.'),
    goals: [tr('Repeat wrist angles of 15° then −15°.'), tr('Run exactly three full waves.')],
    hints: [
      tr('Watch the starter. Repeating the same angle leaves the wrist in one place.'),
      tr('Place a second Wrist block inside Repeat, just below the first.'),
      tr('Set the second angle to -15. Both wrist lines should have the same indent.')
    ],
    blocks: ['repeat', 'wrist', 'home'], starter: 'for i in range(3):\n    wrist(15)',
    blockStarter: [{kind: 'repeat', value: 3, body: [{kind: 'wrist', value: 15}]}],
    reference: [['for i in range(3):', tr('Repeat the indented lines three times.')], ['    wrist(15)', tr('Tilt the wrist between −35° and 35°.')], ['    wrist(-15)', tr('A minus sign tilts it the other way.')], home],
    success: tr('Three waves from two wrist commands. The loop repeated both moves.')
  },
  {
    id: 'skills-inspect', title: tr('Inspect the line'), concept: tr('Editing angles'),
    brief: tr('Time to type in Python. The inspection program visits the intake twice and misses storage. Repair the last turn.'),
    tutorial: tr('Edit the argument in turn() directly. A negative angle faces left, zero faces center and a positive angle faces right.'),
    objective: tr('Pause at −20°, 0° and 20°, in that order.'),
    goals: [tr('Pause at the left intake.'), tr('Pause at the center.'), tr('Pause at storage on the right.')],
    hints: [
      tr('Run the program and watch where each wait happens.'),
      tr('Compare the first and last turn. A single sign changes the direction.'),
      tr('Change the last turn to turn(20). Keep wait(1) after it.')
    ],
    starter: 'turn(-20)\nwait(1)\nturn(0)\nwait(1)\nturn(-20)\nwait(1)',
    reference: [turn, ['turn(0)', tr('Use a turn angle from −30° to 30°.')], pause],
    success: tr('All three stations checked. One edit sent the final turn to the other side.')
  },
  {
    id: 'skills-place', title: tr('Pick and place'), concept: tr('Variables'), crates: 1,
    brief: tr('The first crate of toys has arrived at the left intake. Give the storage angle a name and carry the crate across.'),
    tutorial: tr('A variable gives a value a name. Python reads bin_angle = 20 as “save 20 in bin_angle”. Use that name inside turn().'),
    objective: tr('Grip at −20°, turn to a saved 20° angle, release and go home.'),
    goals: [tr('Grip the crate at −20°.'), tr('Use a variable to deliver at 20°.'), tr('Return home after delivery.')],
    hints: [
      tr('Run the starter. The fingers should be holding the crate at the intake.'),
      tr('The first line saves the number you need. Put bin_angle between the parentheses of turn().'),
      tr('Add turn(bin_angle), open_gripper() and home() on separate lines.')
    ],
    starter: 'bin_angle = 20\nturn(-20)\nclose_gripper()\n# Carry the crate to storage.',
    reference: [bin, turn, close, carry, open, home],
    success: tr('One crate in storage. Python used the angle you saved to find the bin.')
  },
  {
    id: 'skills-relay', title: tr('Two-crate relay'), concept: tr('Counted loops'), crates: 2,
    brief: tr('Two toy crates are waiting at the intake. Turn one delivery into a loop so the robot handles both.'),
    tutorial: tr('With range(2), the loop counter i takes the values 0 and 1. Indent each repeated line by four spaces. After the loop, start at the left edge again.'),
    objective: tr('Repeat the full delivery twice in one loop, then go home.'),
    goals: [tr('Deliver the first crate.'), tr('Use one loop for both trips.'), tr('Go home after the loop.')],
    hints: [
      tr('Run the starter. How many times does it travel from intake to storage?'),
      tr('Add the loop header from the guide. Indent the four lines from turn(-20) to open_gripper().'),
      tr('Leave home() at the left edge so it runs once after both trips.')
    ],
    starter: 'turn(-20)\nclose_gripper()\nturn(20)\nopen_gripper()\nhome()',
    reference: [
      ['for i in range(2):', tr('Run the indented lines twice.')],
      ['    turn(-20)', tr('Start each trip at the intake.')],
      ['    close_gripper()', tr('Pick up the next crate.')],
      ['    turn(20)', tr('Carry it to storage.')],
      ['    open_gripper()', tr('Release the crate.')],
      home
    ],
    success: tr('Both crates arrived. One loop handled two trips before the arm went home.')
  },
  {
    id: 'skills-factory', title: tr('Mini factory'), concept: tr('Debugging'), crates: 1,
    brief: tr('The last crate holds a fragile toy. Two mistakes slipped into the delivery code. Check the whole line, then let the crate settle at storage before opening the fingers.'),
    tutorial: tr('Debugging means finding and fixing mistakes. A program can run and still do the wrong thing. Check where the arm is and what it holds at each pause.'),
    objective: tr('Inspect all three stops, deliver gently at 20° and finish home.'),
    goals: [tr('Inspect left, center and right.'), tr('Pick up at −20° and pause at 20° before release.'), tr('Deliver the crate and go home.')],
    hints: [
      tr('Watch the three inspection stops. Then follow the two turns in the delivery.'),
      tr('The first delivery turn finds the crate. Change the second turn to reach storage on the right.'),
      tr('After close_gripper(), use turn(20), wait(1), open_gripper() and home() in that order.')
    ],
    starter: scan + '\n\n# Deliver the fragile toy.\nturn(-20)\nclose_gripper()\nturn(-20)\nopen_gripper()\nwait(1)\nhome()',
    reference: [turn, pause, close, ['turn(20)', tr('Face storage with the crate.')], open, home],
    success: tr('Inspection complete. You fixed the destination and gave the fragile crate time to settle before release.')
  }
].map(({crates = 0, ...lesson}, i) => ({
  ...lesson, mode: 'python', scene: {setting: 'skills', chapter: i + 1, crates}
}));

export const SKILLS_SERIES = {
  id: 'skills', title: tr('Python Skills'),
  summary: tr('Start with blocks, read the Python they write and program an OpenArm to deliver toy crates.'),
  intro: tr('It’s your first shift at the toy factory. Get the robot ready, inspect the line and carry crates from intake to storage. Start with blocks and switch to typing Python.'),
  endingTitle: tr('Ready for the next shift'),
  ending: tr('You started with home() and finished with a factory routine. You can now give the arm a target, repeat deliveries and fix mistakes in Python.'),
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
      return [[home, tr('Finish with home() to reset every joint.')]];
    case 'skills-shoulder':
      return [[reached('shoulder', 30) >= 0 && pose.shoulder === 30, tr('Set the shoulder to 30° and leave the arm raised.')]];
    case 'skills-elbow':
      return [
        [reached('elbow', 30) >= 0 && pose.elbow === 30, tr('Change the elbow target to 30°.')],
        [trace.every(a => a.pose.shoulder === 0), tr('Use the elbow alone. Remove the shoulder move.')]
      ];
    case 'skills-gripper': {
      const opened = trace.findIndex(a => a.kind === 'open_gripper' && a.pose.gripper === 30);
      return [
        [opened >= 0, tr('Start by opening the fingers wide.')],
        [opened >= 0 && trace.slice(opened + 1).some(a => a.kind === 'close_gripper') && pose.gripper === 0,
          tr('Close the gripper on the line below open_gripper().')]
      ];
    }
    case 'skills-timed': {
      const lift = reached('shoulder', 30);
      const held = trace.some((a, i) => i > lift && a.kind === 'wait' && a.value === 1 && a.pose.shoulder === 30);
      return [
        [lift >= 0, tr('Raise the shoulder to 30° before the pause.')],
        [held, tr('Wait for 1 second between the lift and the return home.')],
        [home, tr('Go home at the end so the arm comes back down.')]
      ];
    }
    case 'skills-wave': {
      const waves = trace.filter(a => a.kind === 'wrist');
      const pair = waves[0]?.pose.wrist === 15 && waves[1]?.pose.wrist === -15 &&
        waves[0].loops.some(loop => waves[1].loops.some(other => loop.line === other.line && loop.iteration === other.iteration));
      return [
        [pair, tr('Put Wrist 15 and Wrist -15 inside the same Repeat block.')],
        [wasRepeated(waves, 3, 2) && waves.every((a, i) => a.pose.wrist === (i % 2 ? -15 : 15)),
          tr('Set Repeat to 3 with exactly two wrist moves inside.')]
      ];
    }
    case 'skills-inspect': {
      const stops = inspection(trace);
      return [
        [stops >= 1, tr('Use turn(-20) and pause at the left intake.')],
        [stops >= 2, tr('After the left pause, turn to 0° and wait.')],
        [stops === 3, tr('After the center pause, turn to positive 20° and wait.')]
      ];
    }
  }

  const trips = cargo ? deliveries(trace) : [];
  const [first, second] = trips;
  const stored = cargo && !cargo.held && !cargo.misplaced && cargo.remaining === 0;
  if (id === 'skills-place') {
    return [
      [first, tr('Face the intake at −20° before you call close_gripper().')],
      [first?.release && first.destination?.bindings.some(b => b.value === 20),
        tr('Save 20 in a variable, turn using its name while holding the crate, then open the gripper.')],
      [stored && cargo.delivered === 1 && home, tr('After releasing the crate at storage, add home().')]
    ];
  }
  if (id === 'skills-relay') {
    const looped = second?.release && wasRepeated(trips.flatMap(t => [t.intake, t.pickup, t.destination, t.release]), 2, 4);
    return [
      [first?.release, tr('Close the fingers at −20°, then open them at 20°.')],
      [looped && stored && cargo.delivered === 2, tr('Use range(2) and indent both turns and both gripper commands.')],
      [home && !trace.at(-1).loops.length, tr('Place home() at the left edge below the loop.')]
    ];
  }
  return [
    [inspection(trace.slice(0, first?.start)) === 3, tr('Pause at −20°, 0° and 20° before picking up the crate.')],
    [first?.pause, tr('Grip at −20°. At storage, wait while the fingers still hold the toy.')],
    [first?.release && stored && cargo.delivered === 1 && home, tr('Open at 20° and finish with home().')]
  ];
}

export function checkSkillsMission(id, {state} = {}) {
  const lesson = SKILLS_MISSIONS.find(m => m.id === id);
  if (!lesson) throw new RangeError(tr('Unknown skills mission: {id}', {id}));
  const cell = state?.skills;
  const checks = cell?.trace?.length ? assess(id, cell) : [];
  const criteria = lesson.goals.map((label, i) => ({label, met: !!checks[i]?.[0]}));
  const missing = criteria.findIndex(c => !c.met);
  const passed = cell?.status === 'complete' && !cell.cargo?.misplaced && missing === -1;
  let message = lesson.objective;
  if (passed) message = lesson.success;
  else if (cell?.status === 'blocked') message = cell.error;
  else if (cell?.status === 'stopped') message = tr('Stopped. Run from the start to check the whole routine.');
  else if (cell?.cargo?.misplaced) message = tr('The crate missed storage. Keep the gripper closed until the arm faces 20°.');
  else if (checks[missing]) message = checks[missing][1];
  return {passed, criteria, message};
}

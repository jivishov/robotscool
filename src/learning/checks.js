import { tr } from '../i18n/index.js';
import { checkOpenArmMission } from './openarm.js';
import { MISSIONS, MARS_MISSIONS } from './missions.js';
import { atTargetAngle } from '../sim/joints.js';
import { DOCK_TOLERANCE, ROUTES, isDocked, signedDegrees } from '../sim/routes.js';

function pose(state, joint, angle) { return atTargetAngle(state?.joints?.[joint], angle); }
function measuredRows(program, trace) {
  // Pair the move that ran with its own settled physics sample. The requested
  // angle alone cannot earn a checkpoint, even when the program is correct.
  if (!Array.isArray(program?.commands)) return [];
  let previous = -1;
  const rows = [];
  for (const event of trace || []) {
    const move = program.commands[event.index];
    if (!move || !move.joint || event.index <= previous || move.joint !== event.joint || move.value !== event.value || !event.state) continue;
    rows.push({ ...move, state: event.state });
    previous = event.index;
  }
  return rows;
}

function route(rows, steps) {
  const found = [];
  for (const row of rows) {
    const step = steps[found.length];
    if (!step) break;
    const [joint, angle, companion] = step;
    if (row.joint === joint && pose(row.state, joint, angle) &&
        (!companion || pose(row.state, ...companion))) found.push(row);
  }
  return found;
}

function sameBinding(first, second, sharedValue) {
  return !!first?.bindings?.some(binding => binding.value === sharedValue &&
    second?.bindings?.some(other => other.key === binding.key));
}

function repeatedPair(rows) {
  if (rows.length !== 6) return false;
  // Every opening and closing must belong to its corresponding pass through
  // the same loop. Unrelated loops elsewhere in the program do not count.
  return rows[0].loops.some(frame => frame.count === 3 && rows.every((row, index) =>
    row.loops.some(f => f.line === frame.line && f.count === 3 && f.iteration === Math.floor(index / 2))));
}

function feedback(mission, flags, messages, hasRun) {
  const criteria = mission.goals.map((label, index) => ({ label, met: Boolean(flags[index]) }));
  const missing = criteria.findIndex(item => !item.met);
  return {
    passed: missing < 0,
    message: missing < 0 ? mission.success : hasRun ? messages[missing] : tr('Run your Python to see which steps the arm reaches.'),
    criteria
  };
}

function turnedAtClearance(rows, angle) {
  let lastTarget = 0;
  for (const row of rows) {
    if (row.joint !== 'base' || row.value === lastTarget) continue;
    if (!pose(row.state, 'shoulder', angle)) return false;
    lastTarget = row.value;
  }
  return true;
}

function marsReturn(rows, state) {
  const at = (row, joint, angle) => row.joint === joint && pose(row.state, joint, angle);
  const onB = row => pose(row.state, 'base', 30);
  const onA = row => pose(row.state, 'base', -35);
  const held = row => row.state.cargo?.held;
  const open = row => !held(row) && row.state.joints.gripper >= 40;
  // Detect the ordered physical milestones. The grip deliberately uses jaw
  // contact: a solid parcel prevents the jaw from reaching its requested angle.
  const stages = [
    row => at(row, 'shoulder', -82) && open(row),
    row => at(row, 'base', 30) && pose(row.state, 'shoulder', -82) && open(row),
    row => at(row, 'shoulder', -66) && onB(row) && !held(row),
    row => row.joint === 'gripper' && onB(row) && held(row),
    row => at(row, 'shoulder', -82) && onB(row) && held(row) && row.state.cargo.wasLifted,
    row => at(row, 'base', -35) && pose(row.state, 'shoulder', -82) && held(row),
    row => at(row, 'shoulder', -66) && onA(row) && held(row),
    row => row.joint === 'gripper' && onA(row) && row.state.cargo?.delivered
  ];
  const found = [];
  for (const row of rows) {
    if (stages[found.length]?.(row)) found.push(row);
  }
  const safe = turnedAtClearance(rows, -82);
  const sharedDock = found[0]?.bindings.some(binding => binding.value === -66 &&
    [2, 4, 6].every(i => found[i]?.bindings.some(other => other.key === binding.key)));
  return [
    found.length >= 2 && turnedAtClearance(rows.filter(row => row.index <= found[1].index), -82),
    found.length >= 6 && safe,
    found.length === stages.length && sharedDock && state?.cargo?.delivered
  ];
}

// Use world position, wheel travel and motion sampled by the engine. A selected
// station or requested drive distance alone cannot establish that the rover arrived.
function arrival(route, rover) {
  const target = route.target;
  const label = tr('Park at {place}.', {place: target.name});
  function result(message) { return {met: false, label, message}; }
  if (rover?.chapter !== route.chapter || rover?.target?.name !== target.name || !Number.isFinite(rover.x) || !Number.isFinite(rover.y)) {
    return result(tr('Start at {from} and drive to {to}.', {from: route.start.name, to: target.name}));
  }
  const remaining = Math.hypot(rover.x - target.x, rover.y - target.y);
  const angle = signedDegrees(target.heading - rover.heading);
  if (remaining > DOCK_TOLERANCE.distance) {
    const bearing = Math.atan2(target.y - rover.y, target.x - rover.x) * 180 / Math.PI;
    const turn = signedDegrees(bearing - rover.heading);
    const range = tr('{place} is {distance} cm away.', {place: target.name, distance: Math.round(remaining * 100)}) + ' ';
    if (Math.abs(turn) > DOCK_TOLERANCE.heading)
      return result(range + tr('Turn {angle}° {side} to face the marker.', {angle: Math.round(Math.abs(turn)), side: turn > 0 ? tr('left') : tr('right')}));
    return result(range + tr('Drive toward the marker, then check the heading before parking.'));
  }
  if (!Number.isFinite(angle) || Math.abs(angle) > DOCK_TOLERANCE.heading) {
    if (!Number.isFinite(angle)) return result(tr('Line up the rover with the heading marker at {place}.', {place: target.name}));
    return result(tr('You reached {place}. Turn {angle}° {side} to line up with the parking mark.', {place: target.name, angle: Math.round(Math.abs(angle)), side: angle > 0 ? tr('left') : tr('right')}));
  }
  // A settled start and a settled finish may each sit at the edge of a mark.
  const minimumTravel = route.distanceCm / 100 - 2 * DOCK_TOLERANCE.distance;
  if (!Number.isFinite(rover.traveledDistance) || rover.traveledDistance + 1e-6 < minimumTravel) {
    return result(tr('Drive the leg from {from} to {to} before using the arm.', {from: route.start.name, to: target.name}));
  }
  if (!isDocked(rover)) {
    return result(tr('You are lined up at {place}. Choose Park and let the wheels stop.', {place: target.name}));
  }
  return {met: true, label, message: tr('Parked at {place}.', {place: target.name})};
}

export function checkMission(id, context = {}) {
  const mission = MISSIONS.find(m => m.id === id) ?? MARS_MISSIONS.find(m => m.id === id);
  if (!mission) throw new RangeError(tr('Unknown mission: {id}', {id}));
  if (mission.scene.openarm) return checkOpenArmMission(id, context);
  const rows = measuredRows(context.program, context.trace);
  if (mission.scene.setting !== 'mars') return armResult(mission, context, rows);
  const leg = ROUTES[mission.scene.chapter - 1];
  const navigation = arrival(leg, context.state?.rover);
  // Observe where each arm command actually ran. Parking after executing a
  // program at the previous outpost cannot complete science at this station.
  const offSiteWork = navigation.met && rows.some(row => !arrival(leg, row.state.rover).met);
  if (!navigation.met || offSiteWork) {
    return {
      passed: false, navigation, criteria: mission.goals.map(label => ({ label, met: false })),
      message: offSiteWork ? tr('Run the arm program again while the rover stays parked at {place}.', {place: leg.target.name}) : navigation.message
    };
  }
  return { ...armResult(mission, context, rows), navigation };
}

function armResult(mission, context, rows) {
  const { state } = context;
  const id = mission.id;
  const hasRun = rows.length > 0;
  const complete = (flags, messages) => feedback(mission, flags, messages, hasRun);
  switch (id) {
    case 'mars-carrier':
      return feedback(mission, [pose(state, 'base', -30), pose(state, 'roll', 45)], [
        tr('The relay is on the negative side. Move Base turn toward −30°.'),
        tr('The base found the ring. Set Wrist roll to 45° to line up the antenna.')
      ], true);
    case 'mars-horizon': {
      const [tilt] = route(rows, [['wrist', 12]]);
      return complete([tilt && pose(state, 'wrist', 12), tilt?.bindings.some(binding => binding.value === 32)], [
        tr('Start at 32° and take away 20°. Which wrist angle is left?'),
        tr('The lens angle is right. Put your saved 32° starting angle inside the wrist calculation.')
      ]);
    }
    case 'mars-seal': {
      const path = route(rows, [['base', 20], ['gripper', 18, ['base', 20]], ['gripper', 58, ['base', 20]]]);
      return complete([path.length >= 1, path.length === 3 && pose(state, 'base', 20) && pose(state, 'gripper', 58)], [
        tr('Face the packing station first. Its base heading is 20°.'),
        tr('Stay at 20° while the jaw makes both gaps. The narrow 18° opening comes before the wide 58° opening.')
      ]);
    }
    case 'mars-fan': {
      const path = route(rows, [['base', -30], ['base', 0], ['base', 30]]);
      const indexed = path.length === 3 && path[0].loops.some(loop =>
        loop.count === 3 && path.every((row, i) => row.loopIndexes?.includes(loop.line) &&
          row.loops.some(frame => frame.line === loop.line && frame.iteration === i)));
      return complete([path.length === 3 && rows.filter(row => row.joint === 'base').length === 3 && pose(state, 'base', 30), indexed], [
        tr('The scanner needs all three sectors, in order. Start at −30°, add 30° to reach zero, then add 30° again.'),
        tr('The headings work. Use the changing loop counter in the base angle so one loop calculates all three turns.')
      ]);
    }
    case 'mars-clearance': {
      const path = route(rows, [['shoulder', -76], ['base', -35, ['shoulder', -76]], ['shoulder', -66, ['base', -35]]]);
      return complete([path.length >= 2 && turnedAtClearance(rows, -76), path.length === 3 && sameBinding(path[0], path[2], -66) &&
        pose(state, 'base', -35) && pose(state, 'shoulder', -66)], [
        tr('Read your first base move. Raise the shoulder to −76° before any turn, then cross to −35°.'),
        tr('On the far side, lower to −66°. Both shoulder commands should use the same saved docking angle.')
      ]);
    }
    case 'mars-lift': {
      const grip = rows.find(row => row.joint === 'gripper' && row.state.cargo?.held && pose(row.state, 'base', 0));
      const lift = rows.some(row => grip && row.index > grip.index && row.joint === 'shoulder' && pose(row.state, 'shoulder', -76) &&
        row.state.cargo?.held && row.state.cargo.wasLifted && pose(row.state, 'base', 0));
      return complete([!!grip, lift && state?.cargo?.held && pose(state, 'shoulder', -76) && pose(state, 'base', 0)], [
        tr('Keep the arm over A and close the fingers around the capsule before lifting.'),
        tr('The fingers found the capsule. Raise the shoulder to −76° and leave the fingers closed above A.')
      ]);
    }
    case 'mars-interlock': {
      const lift = rows.find(row => row.state.cargo?.wasLifted);
      const guard = lift?.guard;
      const admitted = guard?.sensor === 'holding' && context.decisions?.some(test =>
        test.id === guard.id && test.line === guard.line && test.sensor === 'holding' && test.value === true);
      const firstRise = rows.find(row => row.joint === 'shoulder' && row.state.joints.shoulder < -69);
      const safeLift = admitted && firstRise === lift && lift.joint === 'shoulder' && pose(lift.state, 'shoulder', -76) && lift.state.cargo.held;
      const delivered = rows.some(row => row.joint === 'gripper' && row.state.cargo?.delivered) && state?.cargo?.delivered;
      const messages = [
        context.decisions?.some(test => !test.value) && !lift
          ? tr('The grip check read false, so the lift was skipped. Close the jaw on the capsule before checking contact.')
          : tr('Put the shoulder lift under if arm.holding(): so real contact at both fingers gives it permission to rise.'),
        tr('Keep holding the capsule through the 30° turn. Lower it to −66° on B, then open the fingers.')
      ];
      return feedback(mission, [safeLift, delivered], messages, hasRun || Boolean(context.decisions?.length));
    }
    case 'mars-return':
      return complete(marsReturn(rows, state), [
        tr('The sample now starts on B. Approach with the jaw open and the shoulder at −82° before turning to 30°.'),
        tr('Lower to −66° on B and grip. Lift back to −82° before turning with the capsule to the rover at −35°.'),
        tr('Use the same saved −66° dock setting for both lifts and both landings. Open the gripper after lowering on A.')
      ]);
    case 'first-contact':
      return feedback(mission, [pose(state, 'base', 30), pose(state, 'gripper', 25)], [
        tr('Watch the base angle as you move its slider toward 30°.'),
        tr('The base is on target. Narrow the jaw until the gripper reads 25°.')
      ], true);
    case 'speak-python': {
      const path = route(rows, [['base', -25]]);
      return complete([path.length === 1 && pose(state, 'base', -25)], [tr('The base needs to finish at −25°. Check the minus sign in your command.')]);
    }
    case 'sweep-the-bench': {
      const path = route(rows, [['base', 25], ['base', -25], ['base', 0]]);
      return complete([path.length >= 1, path.length >= 2, path.length === 3 && pose(state, 'base', 0)], [
        tr('Start your route by pointing to 25°.'), tr('After visiting 25°, the arm needs to cross to −25°.'), tr('Both stations are done. Send the base back to 0° last.')
      ]);
    }
    case 'size-the-gap': {
      const path = route(rows, [['gripper', 20], ['gripper', 70]]);
      return complete([path.length >= 1, path.length === 2 && pose(state, 'gripper', 70)], [
        tr('The narrow gap comes first. Give the first gripper command a 20° angle.'), tr('The narrow gap worked. Use a second gripper command to finish at 70°.')
      ]);
    }
    case 'mirror-moves': {
      const path = route(rows, [['base', 35], ['base', -35]]);
      return complete([path.length === 2 && pose(state, 'base', -35), sameBinding(path[0], path[1], 35)], [
        tr('Point to 35°, then its mirror angle, −35°. Check the saved value and the order.'),
        tr('The route works. Put the same saved angle inside both commands, with a minus sign on the return move.')
      ]);
    }
    case 'signal-in-threes': {
      const pulseSteps = Array.from({ length: 6 }, (_, i) => ['gripper', i % 2 === 0 ? 15 : 65]);
      const path = route(rows, pulseSteps);
      const exact = path.length === 6 && rows.filter(row => row.joint === 'gripper').length === 6 && pose(state, 'gripper', 65);
      return complete([exact, repeatedPair(path)], [
        tr('Count the pulses. Each one needs a move to 15° and back to 65°, for exactly three pairs.'),
        tr('The pulses worked. Place both moves inside the same loop so its three turns make the signal.')
      ]);
    }
    case 'repair-the-route': {
      const path = route(rows, [['base', -40], ['gripper', 65, ['base', -40]], ['base', 0]]);
      return complete([path.length >= 1, path.length >= 2, path.length === 3 && pose(state, 'base', 0) && pose(state, 'gripper', 65)], [
        tr('Check the sign of the first turn. The station is on the −40° side.'),
        tr('The arm found the station. While it is there, open the gripper to 65°.'), tr('Keep the jaw open and park the base at 0° last.')
      ]);
    }
    case 'special-delivery': {
      // The block stops the jaws before the commanded closing angle. Grade
      // the actual grip, lift, release and pad contact sensed by MuJoCo.
      const lift = rows.find(row => row.state.cargo?.wasLifted);
      const shoulders = rows.filter(row => row.joint === 'shoulder');
      const reused = shoulders.some((up, i) => up.state.cargo?.wasLifted && up.state.cargo?.held &&
        shoulders.slice(i + 1).some(down => down.state.joints.shoulder > up.state.joints.shoulder + 3 && sameBinding(up, down, -66)));
      return complete([!!lift, reused, rows.some(row => row.joint === 'gripper' && row.state.cargo?.delivered) && !!state?.cargo?.delivered], [
        tr('Close the jaw around the parcel before lifting the shoulder. Watch for space under the parcel.'),
        tr('Use the same saved docking angle in the lift and lower commands. Subtract 10 for the lift.'),
        tr('Keep the jaw closed while turning to B. Lower the parcel to docking height there, then open the jaw.')
      ]);
    }
  }
}

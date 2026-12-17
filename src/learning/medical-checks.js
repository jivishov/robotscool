import { tr } from '../i18n/index.js';
import { MEDICAL_MISSIONS } from './medical.js';

const at = (m, side, station) => m?.arms?.[side]?.waypoint === station;
const jawNear = (m, side, angle) => Math.abs(m?.arms?.[side]?.joints?.gripper - angle) <= 3;
const gripping = (m, side) => m?.arms?.[side]?.grip === true && m?.sample?.heldBy === side;
const placed = (m, station) => m?.sample?.support === station && m.sample.stable && m.sample.heldBy === null;
const action = (row, side, verb, target) => row.actions.some(a => a.arm === side && a.action === verb && a.target === target);
const reached = (row, side, target) => action(row, side, 'move', target) && at(row.m, side, target);
const paired = (row, left, right) => row.actions.length === 2 && row.m.overlapTicks > 0 &&
  row.fromLeft && row.fromLeft !== left && row.fromRight && row.fromRight !== right &&
  reached(row, 'left', left) && reached(row, 'right', right);
const took = (row, side, station) => action(row, side, 'close') && at(row.m, side, station) && gripping(row.m, side);
const carried = (row, side, station) => reached(row, side, station) && gripping(row.m, side);
const released = (row, side, station) => action(row, side, 'open') && at(row.m, side, station) &&
  jawNear(row.m, side, 54) && placed(row.m, station);

// A waypoint is a measured pose. A row links that pose to the particular
// action(s) that ran in that beat. Manual checks use the same settled snapshots.
function measuredRows({ program, trace = [] }, manual) {
  if (!manual && !Array.isArray(program?.commands)) return [];
  let previous = -1;
  let fromLeft = 'HOME', fromRight = 'HOME';
  const rows = [];
  for (const row of trace) {
    if (!row.state?.medical || !row.actions?.length || !Number.isInteger(row.index) || row.index <= previous) continue;
    if (program) {
      const requested = program.commands?.[row.index]?.actions;
      if (requested?.length !== row.actions.length || !requested.every(a => action(row, a.arm, a.action, a.target))) continue;
    }
    const m = row.state.medical;
    // Repeating the same waypoint still raises and lowers the shoulder. That
    // movement alone cannot demonstrate paired travel between two stations.
    const consecutive = row.index === previous + 1;
    rows.push({ actions: row.actions, m, index: row.index, fromLeft: consecutive && fromLeft, fromRight: consecutive && fromRight });
    previous = row.index;
    fromLeft = m.arms.left.waypoint;
    fromRight = m.arms.right.waypoint;
  }
  return rows;
}

// Each checkpoint consumes a new beat. Checking requested moves alone could
// otherwise award the exercise even when the fingers missed the block.
function milestones(rows, ...steps) {
  const found = [];
  for (const row of rows) {
    if (steps[found.length]?.(row)) found.push(row);
  }
  return found;
}

function firstRightVisitAfter(rows, clear) {
  const visit = rows.find(row => action(row, 'right', 'move', 'EXCHANGE'));
  return clear && visit && clear.index < visit.index;
}

const collectLeft = row => took(row, 'left', 'PICKUP');
const carryLeft = row => carried(row, 'left', 'EXCHANGE');
const stageLeft = row => released(row, 'left', 'EXCHANGE');
const clearLeft = row => reached(row, 'left', 'HOME') && placed(row.m, 'EXCHANGE');
const collectRight = row => took(row, 'right', 'EXCHANGE');
const carryRight = row => carried(row, 'right', 'OUTPUT');
const deliverRight = row => released(row, 'right', 'OUTPUT');

export function checkMedicalMission(id, context = {}) {
  const mission = MEDICAL_MISSIONS.find(entry => entry.id === id);
  if (!mission) throw new RangeError(tr('Unknown lab mission: {id}', {id}));
  const manual = mission.mode === 'sliders';
  const { state, trace = [] } = context;
  const m = state?.medical;
  const rows = measuredRows(context, manual);

  function result(flags, messages) {
    const criteria = mission.goals.map((label, i) => ({ label, met: Boolean(flags[i]) }));
    const missing = criteria.findIndex(c => !c.met);
    return { criteria, passed: missing === -1, message: missing === -1 ? mission.success : messages[missing] };
  }
  const impact = m?.impact || trace.find(row => row.state?.medical?.impact)?.state.medical.impact;
  if (impact) {
    const message = impact.kind === 'arm-arm'
      ? tr('The arms touched and stopped. Give one arm time to leave EXCHANGE before the other enters. Edit your plan and try again.')
      : tr('An arm touched a fixture and stopped. Check the station and clear the shared space before trying again.');
    return result([], [message]);
  }
  if (!manual && !rows.length) return result([], [tr('Run your Python to see where the arms travel and what holds the block.')]);

  switch (id) {
    case 'med-left':
      return result([at(m, 'left', 'PICKUP') && jawNear(m, 'left', 54), at(m, 'right', 'HOME') && rows.every(row => at(row.m, 'right', 'HOME'))], [
        tr('Choose Left and send it to PICKUP with its jaw open.'),
        tr('Right moved away from HOME. Reset the rehearsal and move just Left.')
      ]);
    case 'med-right': {
      const stages = milestones(rows,
        row => reached(row, 'right', 'OUTPUT'),
        row => action(row, 'right', 'close') && at(row.m, 'right', 'OUTPUT') && jawNear(row.m, 'right', -8) && !gripping(row.m, 'right'),
        row => action(row, 'right', 'open') && at(row.m, 'right', 'OUTPUT') && jawNear(row.m, 'right', 54));
      return result([stages.length >= 2, stages.length === 3 && at(m, 'right', 'OUTPUT') && jawNear(m, 'right', 54)], [
        tr('Move Right to OUTPUT first, then close its jaw while it is over the empty tray.'),
        tr('Right closed at the tray. Open its jaw there to finish the rehearsal.')
      ]);
    }
    case 'med-together':
      return result([at(m, 'left', 'PICKUP') && at(m, 'right', 'OUTPUT'), rows.some(row => paired(row, 'PICKUP', 'OUTPUT'))], [
        tr('Each arm needs its own destination. Send Left to PICKUP and Right to OUTPUT.'),
        tr('Both arms arrived. Put their moves inside one together block so they travel at the same time.')
      ]);
    case 'med-cradle': {
      const stages = milestones(rows, collectLeft, carryLeft, stageLeft, clearLeft);
      return result([stages.length >= 2, stages.length === 4 && at(m, 'left', 'HOME') && placed(m, 'EXCHANGE')], [
        stages.length ? tr('Keep Left holding the block on its trip to EXCHANGE.') : tr('Move Left to PICKUP, then close its jaw around the block.'),
        tr('Open Left at EXCHANGE. Once the cradle supports the block, move Left HOME.')
      ]);
    }
    case 'med-relay': {
      const stages = milestones(rows, collectRight, carryRight, deliverRight);
      return result([stages.length >= 1, stages.length === 3 && placed(m, 'OUTPUT')], [
        tr('This block starts on EXCHANGE. Move Right there and close its jaw around the block.'),
        tr('Keep Right holding the block until it reaches OUTPUT. Open there and let the tray support it.')
      ]);
    }
    case 'med-clearance': {
      const stages = milestones(rows, row => reached(row, 'left', 'EXCHANGE'), row => reached(row, 'left', 'HOME'),
        row => reached(row, 'right', 'EXCHANGE') && at(row.m, 'left', 'HOME'));
      const open = rows.every(row => jawNear(row.m, 'left', 54) && jawNear(row.m, 'right', 54));
      return result([stages.length >= 2 && open, stages.length === 3 && firstRightVisitAfter(rows, stages[1]) &&
        at(m, 'left', 'HOME') && at(m, 'right', 'EXCHANGE')], [
        open ? tr('Let Left visit EXCHANGE first, then send it HOME to clear the cradle.') : tr('Leave both jaws open during this empty rehearsal.'),
        tr('Wait until Left has reached HOME before sending Right to EXCHANGE.')
      ]);
    }
    case 'med-dispatch': {
      const stages = milestones(rows, row => paired(row, 'PICKUP', 'EXCHANGE'), collectRight,
        row => paired(row, 'HOME', 'OUTPUT') && gripping(row.m, 'right'), deliverRight);
      return result([stages.length >= 1, stages.length === 4 && placed(m, 'OUTPUT') && at(m, 'left', 'HOME')], [
        tr('Start with one together block. Send Left to PICKUP while Right moves to EXCHANGE.'),
        stages.length < 2 ? tr('Close Right on the staged block before the return trip.') :
          stages.length < 3 ? tr('Keep Right gripping the block. Pair its trip to OUTPUT with Left’s trip HOME.') :
            tr('Right has reached OUTPUT with the block. Open its jaw so the tray takes the weight.')
      ]);
    }
    case 'med-finale': {
      const stages = milestones(rows, row => paired(row, 'PICKUP', 'OUTPUT'), collectLeft, carryLeft, stageLeft, clearLeft,
        row => reached(row, 'right', 'EXCHANGE') && at(row.m, 'left', 'HOME'), collectRight, carryRight, deliverRight);
      const safe = firstRightVisitAfter(rows, stages[4]);
      return result([stages.length >= 1, stages.length >= 5 && (!rows.some(row => action(row, 'right', 'move', 'EXCHANGE')) || safe),
        stages.length === 9 && safe && placed(m, 'OUTPUT')], [
        tr('Use one together block to send Left to PICKUP and Right to OUTPUT.'),
        stages.length < 3 ? tr('Close Left around the pickup block and keep holding it on the trip to EXCHANGE.') :
          tr('Release the block onto EXCHANGE and send Left HOME before Right visits the cradle.'),
        stages.length < 7 ? tr('Right can now reach EXCHANGE and close around the waiting block.') :
          tr('Carry the block to OUTPUT with Right. Open over the tray and leave the block resting there.')
      ]);
    }
  }
}

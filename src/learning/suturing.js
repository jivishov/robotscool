import { tr } from '../i18n/index.js';
import { OPENARM_SUTURING, checkOpenArmMission } from './openarm.js';
import { lessons, padMap, patternCatalog } from './suturing-lessons.js';

export { padMap as SUTURING_PAD_MAP, patternCatalog as SUTURING_PATTERNS };

const move = ['move("left", "ready")', tr('Bring the needle arm to its ready mark.')];
const parallel = ['with parallel():', tr('Indent one move for each arm to start their travel together.')];
const handoff = ['transfer("left", "right")', tr('Pass the needle once both jaws are at their handoff marks.')];
const entry = ['move("left", "A1")', tr('Line up the needle arm over an entry guide.')];
const across = ['drive("left")', tr('Drive under the seam to the guide directly across from the entry.')];
const exit = ['drive("left", "B2")', tr('Choose an exit on the opposite bank. A different row makes a diagonal.')];
const lineUp = ['move("right", "catch")', tr('Line up the receiving jaw with the emerged needle.')];
const catchNeedle = ['catch_shuttle("right")', tr('Close the receiving jaw on the needle at the exit.')];
const draw = ['draw("right")', tr('Draw the thread through. The receiver returns the needle to the driver.')];
const finish = ['finish("left")', tr('Use the bench clip to finish this strand. The next pass starts a fresh one.')];
const routine = [lineUp, catchNeedle, draw, finish];
const tipMarkers = { orient: 'ready', parallel: 'ready', exchange: 'handoff', challenge: 'handoff' };

const guidance = {
  orient: {
    reference: [move, ['move("right", "home")', tr('Each arm has its own home and ready marks.')]],
    feedback: [tr('Move Left to its ready mark.'), tr('Left is ready. Bring Right to its mark too.')],
    success: tr('Both tips are at their own ready markers.')
  },
  parallel: {
    reference: [parallel, move],
    feedback: [tr('Bring both tips to their ready marks.'), tr('Both arrived. Put their moves in the same parallel block and watch their travel overlap.')],
    success: tr('Both arms traveled toward ready at the same time.')
  },
  exchange: {
    reference: [parallel, handoff, ['move("left", "home")', tr('Give the new holder room by parking the empty arm.')]],
    feedback: [tr('Line up at the handoff marks and transfer the needle to Right.'), tr('Right has the needle. Send the empty left arm home.')],
    success: tr('Right holds the needle and the empty left arm is home.')
  },
  separate: {
    reference: [entry, across, ...routine],
    feedback: [tr('Look for a drawn pass on each row. After a drive, line up the other jaw, catch the needle and draw it through.'), tr('The row passes are present. Finish each strand before moving to the next entry.')],
    success: tr('Three passes crossed under the seam. Three separate clipped bridges sit above it.')
  },
  continuous: {
    reference: [entry, across, ...routine],
    feedback: [tr('Keep the same strand open while you draw a pass across each row.'), tr('Follow the thread from one exit to the next entry. Clip once after the third row.')],
    success: tr('One running strand connects three curved passes with two links across the surface.')
  },
  debug: {
    reference: [entry, exit, ...routine],
    feedback: [tr('Use four guides on rows 1 and 2. Draw and finish each stitch separately.'), tr('Both stitches are present. Change the exits so each curved pass reaches the other row.')],
    success: tr('Two independent stitches cross between rows 1 and 2.')
  },
  challenge: {
    reference: [parallel, handoff, entry, exit, ...routine],
    feedback: [
      tr('Trace the two routes in the target diagram, then choose the matching name.'),
      tr('Check both diagonals against the target on rows 2 and 3. Draw and finish each stitch.'),
      tr('Move to the handoff marks together, then pass the needle from Right to Left.'),
      tr('After the handoff send Right home. Use Left to drive both passes and Right to catch and draw each one.')
    ],
    success: tr('Pattern identified, both stitches drawn and the two-arm handoff complete.')
  }
};

export const SUTURING_MISSIONS = lessons.map(lesson => ({
  ...lesson,
  concept: lesson.eyebrow,
  goals: lesson.objectives,
  mode: 'python',
  scene: {
    setting: 'suturing', holder: lesson.setup.holder, targets: tipMarkers[lesson.id] ?? 'none',
    ...(lesson.targetPaths ? { view: 'pad' } : {}),
  },
  rubrics: lesson.domains.map((domain, index) => lesson.quiz && index === 0
    ? 'recognition' : domain === 'motion' ? 'coordination' : 'construction'),
  reference: guidance[lesson.id].reference,
  success: guidance[lesson.id].success
})).concat(OPENARM_SUTURING);

export const SUTURING_SERIES = {
  id: 'suturing', title: tr('Suturing Lab'),
  summary: tr('Team up two arms to guide a curved needle through a split practice pad.'),
  intro: tr('One arm guides the needle under the seam. The other catches it and draws the thread through. Practice three patterns on a synthetic pad, then guide two OpenArm robots through an interrupted stitch and a mattress stitch.'),
  endingTitle: tr('Two passes, one knot'),
  ending: tr('You guided the needle across the practice pad and back. The arms traded roles, parked the needle and tightened the two ends together.'),
  missions: SUTURING_MISSIONS
};

export function checkSuturingMission(id, { state, answer = null } = {}) {
  const mission = SUTURING_MISSIONS.find(item => item.id === id);
  if (!mission) throw new RangeError(tr('Unknown suturing mission: {id}', {id}));
  if (mission.scene.openarm) return checkOpenArmMission(id, { state });
  const workcell = state?.suturing;
  const checks = workcell ? mission.assess(workcell, answer) : [];
  const criteria = mission.goals.map((label, index) => ({
    label, domain: mission.rubrics[index], met: Boolean(checks[index]?.met)
  }));
  const missing = criteria.findIndex(check => !check.met);
  const passed = workcell?.status === 'complete' && !workcell.passage && missing < 0;
  let message;
  if (passed) message = mission.success;
  else if (workcell?.status === 'blocked') message = workcell.error;
  else if (workcell?.status === 'stopped') message = tr('The program stopped. Replay it from the start to check your work.');
  else if (workcell?.status === 'complete' && workcell.passage) message = workcell.passage.stage === 'captured'
    ? tr('The receiver has the needle. Use draw to pull the thread through.')
    : tr('The tip is waiting at the exit. Line up the receiving arm, catch the needle and draw the thread through.');
  else if (missing >= 0 && workcell?.status === 'complete') message = guidance[id].feedback[missing];
  else message = tr('Run your Python to check the arms and the pad.');
  return { criteria, passed, message };
}

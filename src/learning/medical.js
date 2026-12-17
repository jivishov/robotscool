import { tr } from '../i18n/index.js';
// Fictional Houston training lab. All handling tasks use one rigid practice block.
export const MEDICAL_MISSIONS = [
  {
    id: 'med-left', title: tr('Open the lab'), concept: tr('Choose an arm'), mode: 'sliders',
    brief: tr('The yellow practice block stands in for a specimen carrier. Find it at PICKUP, then send Left there with its jaw open while Right stays home.'),
    objective: tr('Move Left to PICKUP and keep Right at HOME.'),
    goals: [tr('Bring Left to PICKUP with an open jaw.'), tr('Leave Right at HOME.')],
    hints: [
      tr('Each arm has its own name in the controls. Find the one marked Left.'),
      tr('PICKUP is a destination. Moving Left takes it to that mark without moving Right.'),
      tr('Choose Left, move it to PICKUP and leave the jaw open. Look for left.move(PICKUP) in the Python mirror.')
    ],
    starter: '', joints: [], targets: {}, scene: {setting:'medical',chapter:1,sample:'PICKUP'},
    reference: [['left.move(PICKUP)', tr('Move the left arm to the pickup mark.')], ['left.open()', tr('Open the left jaw.')]],
    success: tr('Left reached the block. Right stayed at home. The name before the dot chose which arm moved.')
  },
  {
    id: 'med-right', title: tr('Check the exit'), concept: tr('Action sequence'), mode: 'sliders',
    brief: tr('OUTPUT is where Right will leave the carrier. Rehearse with an empty jaw and watch the three commands appear in the Python mirror.'),
    objective: tr('Send Right to OUTPUT and test its jaw there.'),
    goals: [tr('Move Right to OUTPUT and close its empty jaw.'), tr('Open Right again at the tray.')],
    hints: [
      tr('The tray marked OUTPUT belongs to Right. Watch which arm moves when you select it.'),
      tr('At the tray, close the jaw once and open it again. The order matters for a handoff.'),
      tr('Use right.move(OUTPUT), right.close(), then right.open(). You can make all three moves with the controls.')
    ],
    starter: '', joints: [], targets: {}, scene: {setting:'medical',chapter:2,sample:'PICKUP'},
    reference: [['right.move(OUTPUT)', tr('Point Right at the display tray.')], ['right.close()', tr('Close the right jaw.')], ['right.open()', tr('Open it again.')]],
    success: tr('Right reached the tray, closed and opened. You wrote a three-command rehearsal with the controls.')
  },
  {
    id: 'med-together', title: tr('Two at once'), concept: tr('Simultaneous moves'), mode: 'python',
    brief: tr('Both lanes are clear. Left can reach the carrier while Right checks the tray. Put their two moves in one together block.'),
    objective: tr('Move Left to PICKUP and Right to OUTPUT at the same time.'),
    goals: [tr('Reach PICKUP with Left and OUTPUT with Right.'), tr('Make the two arms move at the same time.')],
    hints: [
      tr('Run the starter once. Does Right start while Left is still moving?'),
      tr('with together(): starts one shared step. Indent one move for each arm beneath it.'),
      tr('Put with together(): above the two moves. Give left.move(PICKUP) and right.move(OUTPUT) four spaces each.')
    ],
    starter: 'left.move(PICKUP)\nright.move(OUTPUT)', joints: [], targets: {}, scene: {setting:'medical',chapter:3,sample:'PICKUP'},
    reference: [['with together():', tr('Start both indented moves together.')], ['    left.move(PICKUP)', tr('Left stays in the pickup lane.')], ['    right.move(OUTPUT)', tr('Right stays in the output lane.')]],
    success: tr('Both arms traveled at once. Their separate destinations let them share time while keeping their own space.')
  },
  {
    id: 'med-cradle', title: tr('Stage the block'), concept: tr('Grip and release'), mode: 'python',
    brief: tr('Who holds the carrier when Left lets go? Stage the block in the middle and watch the support reading change from Left to EXCHANGE.'),
    objective: tr('Pick up the block, release it on EXCHANGE, then move Left HOME.'),
    goals: [tr('Grip at PICKUP and carry the block to EXCHANGE.'), tr('Leave it resting in the cradle and send Left HOME.')],
    hints: [
      tr('A closed jaw can miss the block. Move to PICKUP first and check which arm holds it after closing.'),
      tr('Keep the left jaw closed on the trip to EXCHANGE. Open it while the block is over the cradle.'),
      tr('After left.move(PICKUP) and left.close(), use left.move(EXCHANGE), left.open() and left.move(HOME).')
    ],
    starter: 'left.move(PICKUP)\nleft.close()\n# Stage the block and clear the cradle', joints: [], targets: {}, scene: {setting:'medical',chapter:4,sample:'PICKUP'},
    reference: [['left.close()', tr('Close on the block at pickup.')], ['left.move(EXCHANGE)', tr('Carry the block to the shared cradle.')]],
    success: tr('The cradle supports the block. Left is clear, so another arm can take its turn.')
  },
  {
    id: 'med-relay', title: tr('Take the handoff'), concept: tr('Read the setup'), mode: 'python',
    brief: tr('Your carrier is waiting in the cradle. Pick up where Left finished and let Right deliver it to the receiving tray.'),
    objective: tr('Move the block from EXCHANGE to OUTPUT with Right.'),
    goals: [tr('Grip the waiting block at EXCHANGE with Right.'), tr('Carry it to OUTPUT and leave it on the tray.')],
    hints: [
      tr('Look for the block before running your code. On this shift it starts in the middle.'),
      tr('Send Right to EXCHANGE with an open jaw. Close there, then move to the output tray.'),
      tr('Use right.move(EXCHANGE), right.close(), right.move(OUTPUT) and right.open(), each on a new line.')
    ],
    starter: 'right.move(EXCHANGE)\n# Take the block to the display', joints: [], targets: {}, scene: {setting:'medical',chapter:5,sample:'EXCHANGE'},
    reference: [['right.move(EXCHANGE)', tr('Reach the shared cradle.')], ['right.open()', tr('Release at the output tray.')]],
    success: tr('EXCHANGE, Right, then OUTPUT. You traced the carrier to its receiving tray across two shifts.')
  },
  {
    id: 'med-clearance', title: tr('Untangle the plan'), concept: tr('Shared space'), mode: 'python',
    brief: tr('Now rehearse a transfer-board drill for robotic assistants. The starter sends both grippers to one cradle. Keep both jaws open and give each arm a turn.'),
    objective: tr('Let each arm visit EXCHANGE in turn. Keep the jaws open.'),
    goals: [tr('Visit EXCHANGE with Left, then send Left HOME.'), tr('Move Right to EXCHANGE with Left clear.')],
    hints: [
      tr('Trace the starter with one finger for each arm. Where would both fingers land?'),
      tr('The middle has room for one arm. Use separate moves and add a trip home for Left between the visits.'),
      tr('Use left.move(EXCHANGE), left.move(HOME), then right.move(EXCHANGE). Run your repaired plan.')
    ],
    starter: 'with together():\n    left.move(EXCHANGE)\n    right.move(EXCHANGE)', joints: [], targets: {}, scene: {setting:'medical',chapter:6,sample:'PICKUP'},
    reference: [['left.move(HOME)', tr('Clear the middle before Right enters.')], ['right.move(EXCHANGE)', tr('Take the next turn at the cradle.')]],
    success: tr('Both arms visited the cradle without touching. The move home gave Right enough room to enter.')
  },
  {
    id: 'med-dispatch', title: tr('Clear for dispatch'), concept: tr('Coordinated carry'), mode: 'python',
    brief: tr('The blunt practice block is staged. Pair the approach, then bring Left home while Right carries the block to the tray.'),
    objective: tr('Coordinate two pairs of moves around one real grip.'),
    goals: [tr('Together, move Left to PICKUP and Right to EXCHANGE.'), tr('Grip with Right. Carry to OUTPUT as Left goes HOME, then release.')],
    hints: [
      tr('Plan three parts. Both arms travel, Right grips, then both arms travel again.'),
      tr('Close Right after the first pair has settled. Keep the jaw closed during the second pair.'),
      tr('After right.close(), add a together block with left.move(HOME) and right.move(OUTPUT). Put right.open() below the block with no indent.')
    ],
    starter: 'with together():\n    left.move(PICKUP)\n    right.move(EXCHANGE)\nright.close()\n# Coordinate the return trip', joints: [], targets: {}, scene: {setting:'medical',chapter:7,sample:'EXCHANGE'},
    reference: [['right.close()', tr('Grip the staged block before the paired trip.')], ['with together():', tr('Use a new block for the second pair of moves.')]],
    success: tr('Left returned home while Right carried the block. The tray supported it after the right jaw opened.')
  },
  {
    id: 'med-finale', title: tr('Inside the Loop'), concept: tr('Full relay'), mode: 'python',
    brief: tr('The Bayou Science Fair has opened its doors. Give the visitors a full relay. Start together in separate lanes, pass the block through the cradle and finish on the display tray.'),
    objective: tr('Run the whole handoff from PICKUP through EXCHANGE to OUTPUT.'),
    goals: [tr('Send Left to PICKUP and Right to OUTPUT together.'), tr('Stage the block and clear Left before Right enters.'), tr('Have Right carry the block and release it on OUTPUT.')],
    hints: [
      tr('Use the paired approach you practiced. The two arms can start together because they head to different stations.'),
      tr('After Left grips, move it to EXCHANGE and open its jaw. Send Left HOME before Right takes the block.'),
      tr('Right finishes with right.move(EXCHANGE), right.close(), right.move(OUTPUT) and right.open(). Watch which surface supports the block at the end.')
    ],
    starter: 'with together():\n    left.move(PICKUP)\n    right.move(OUTPUT)\n# Left stages the block. Right takes it from there.', joints: [], targets: {}, scene: {setting:'medical',chapter:8,sample:'PICKUP'},
    reference: [['left.move(EXCHANGE)', tr('Bring the block to the shared cradle.')], ['left.move(HOME)', tr('Clear the cradle after releasing.')], ['right.move(OUTPUT)', tr('Bring the gripped block to the display tray.')]],
    success: tr('The block rests on the fair display. Your pair shared the work, took turns in the middle and completed a real handoff.')
  }
];

export const MEDICAL_SERIES = {
  id: 'medical', title: tr('Bayou Shift'),
  summary: tr('Trace a practice carrier and coordinate two Houston training arms.'),
  intro: tr('Your shift starts at a fictional simulation center near Houston’s Texas Medical Center. Track a dummy specimen carrier from pickup to receiving, then rehearse with two robotic assistants on a transfer board. The Bayou Science Fair is coming to see the run.'),
  endingTitle: tr('The exhibit is open'),
  ending: tr('A visitor points to the empty cradle. “Why did Left back away?” You can show them. Right had space to enter because your program cleared the middle. The practice block reached the display, and the Bayou Shift crew hands the bench to its first guest.'),
  missions: MEDICAL_MISSIONS
};

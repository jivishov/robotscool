// Fictional Houston training lab. All handling tasks use one rigid practice block.
export const MEDICAL_MISSIONS = [
  {
    id: 'med-left', title: 'Open the lab', concept: 'Choose an arm', mode: 'sliders',
    brief: 'The yellow practice block stands in for a specimen carrier. Find it at PICKUP, then send Left there with its jaw open while Right stays home.',
    objective: 'Move Left to PICKUP and keep Right at HOME.',
    goals: ['Bring Left to PICKUP with an open jaw.', 'Leave Right at HOME.'],
    hints: [
      'Each arm has its own name in the controls. Find the one marked Left.',
      'PICKUP is a destination. Moving Left takes it to that mark without moving Right.',
      'Choose Left, move it to PICKUP and leave the jaw open. Look for left.move(PICKUP) in the Python mirror.'
    ],
    starter: '', joints: [], targets: {}, scene: {setting:'medical',chapter:1,sample:'PICKUP'},
    reference: [['left.move(PICKUP)', 'Move the left arm to the pickup mark.'], ['left.open()', 'Open the left jaw.']],
    success: 'Left reached the block. Right stayed at home. The name before the dot chose which arm moved.'
  },
  {
    id: 'med-right', title: 'Check the exit', concept: 'Action sequence', mode: 'sliders',
    brief: 'OUTPUT is where Right will leave the carrier. Rehearse with an empty jaw and watch the three commands appear in the Python mirror.',
    objective: 'Send Right to OUTPUT and test its jaw there.',
    goals: ['Move Right to OUTPUT and close its empty jaw.', 'Open Right again at the tray.'],
    hints: [
      'The tray marked OUTPUT belongs to Right. Watch which arm moves when you select it.',
      'At the tray, close the jaw once and open it again. The order matters for a handoff.',
      'Use right.move(OUTPUT), right.close(), then right.open(). You can make all three moves with the controls.'
    ],
    starter: '', joints: [], targets: {}, scene: {setting:'medical',chapter:2,sample:'PICKUP'},
    reference: [['right.move(OUTPUT)', 'Point Right at the display tray.'], ['right.close()', 'Close the right jaw.'], ['right.open()', 'Open it again.']],
    success: 'Right reached the tray, closed and opened. You wrote a three-command rehearsal with the controls.'
  },
  {
    id: 'med-together', title: 'Two at once', concept: 'Simultaneous moves', mode: 'python',
    brief: 'Both lanes are clear. Left can reach the carrier while Right checks the tray. Put their two moves in one together block.',
    objective: 'Move Left to PICKUP and Right to OUTPUT at the same time.',
    goals: ['Reach PICKUP with Left and OUTPUT with Right.', 'Make the two arms move at the same time.'],
    hints: [
      'Run the starter once. Does Right start while Left is still moving?',
      'with together(): starts one shared step. Indent one move for each arm beneath it.',
      'Put with together(): above the two moves. Give left.move(PICKUP) and right.move(OUTPUT) four spaces each.'
    ],
    starter: 'left.move(PICKUP)\nright.move(OUTPUT)', joints: [], targets: {}, scene: {setting:'medical',chapter:3,sample:'PICKUP'},
    reference: [['with together():', 'Start both indented moves together.'], ['    left.move(PICKUP)', 'Left stays in the pickup lane.'], ['    right.move(OUTPUT)', 'Right stays in the output lane.']],
    success: 'Both arms traveled at once. Their separate destinations let them share time while keeping their own space.'
  },
  {
    id: 'med-cradle', title: 'Stage the block', concept: 'Grip and release', mode: 'python',
    brief: 'Who holds the carrier when Left lets go? Stage the block in the middle and watch the support reading change from Left to EXCHANGE.',
    objective: 'Pick up the block, release it on EXCHANGE, then move Left HOME.',
    goals: ['Grip at PICKUP and carry the block to EXCHANGE.', 'Leave it resting in the cradle and send Left HOME.'],
    hints: [
      'A closed jaw can miss the block. Move to PICKUP first and check which arm holds it after closing.',
      'Keep the left jaw closed on the trip to EXCHANGE. Open it while the block is over the cradle.',
      'After left.move(PICKUP) and left.close(), use left.move(EXCHANGE), left.open() and left.move(HOME).'
    ],
    starter: 'left.move(PICKUP)\nleft.close()\n# Stage the block and clear the cradle', joints: [], targets: {}, scene: {setting:'medical',chapter:4,sample:'PICKUP'},
    reference: [['left.close()', 'Close on the block at pickup.'], ['left.move(EXCHANGE)', 'Carry the block to the shared cradle.']],
    success: 'The cradle supports the block. Left is clear, so another arm can take its turn.'
  },
  {
    id: 'med-relay', title: 'Take the handoff', concept: 'Read the setup', mode: 'python',
    brief: 'Your carrier is waiting in the cradle. Pick up where Left finished and let Right deliver it to the receiving tray.',
    objective: 'Move the block from EXCHANGE to OUTPUT with Right.',
    goals: ['Grip the waiting block at EXCHANGE with Right.', 'Carry it to OUTPUT and leave it on the tray.'],
    hints: [
      'Look for the block before running your code. On this shift it starts in the middle.',
      'Send Right to EXCHANGE with an open jaw. Close there, then move to the output tray.',
      'Use right.move(EXCHANGE), right.close(), right.move(OUTPUT) and right.open(), each on a new line.'
    ],
    starter: 'right.move(EXCHANGE)\n# Take the block to the display', joints: [], targets: {}, scene: {setting:'medical',chapter:5,sample:'EXCHANGE'},
    reference: [['right.move(EXCHANGE)', 'Reach the shared cradle.'], ['right.open()', 'Release at the output tray.']],
    success: 'EXCHANGE, Right, then OUTPUT. You traced the carrier to its receiving tray across two shifts.'
  },
  {
    id: 'med-clearance', title: 'Untangle the plan', concept: 'Shared space', mode: 'python',
    brief: 'Now rehearse a transfer-board drill for robotic assistants. The starter sends both grippers to one cradle. Keep both jaws open and give each arm a turn.',
    objective: 'Let each arm visit EXCHANGE in turn. Keep the jaws open.',
    goals: ['Visit EXCHANGE with Left, then send Left HOME.', 'Move Right to EXCHANGE with Left clear.'],
    hints: [
      'Trace the starter with one finger for each arm. Where would both fingers land?',
      'The middle has room for one arm. Use separate moves and add a trip home for Left between the visits.',
      'Use left.move(EXCHANGE), left.move(HOME), then right.move(EXCHANGE). Run your repaired plan.'
    ],
    starter: 'with together():\n    left.move(EXCHANGE)\n    right.move(EXCHANGE)', joints: [], targets: {}, scene: {setting:'medical',chapter:6,sample:'PICKUP'},
    reference: [['left.move(HOME)', 'Clear the middle before Right enters.'], ['right.move(EXCHANGE)', 'Take the next turn at the cradle.']],
    success: 'Both arms visited the cradle without touching. The move home gave Right enough room to enter.'
  },
  {
    id: 'med-dispatch', title: 'Clear for dispatch', concept: 'Coordinated carry', mode: 'python',
    brief: 'The blunt practice block is staged. Pair the approach, then bring Left home while Right carries the block to the tray.',
    objective: 'Coordinate two pairs of moves around one real grip.',
    goals: ['Together, move Left to PICKUP and Right to EXCHANGE.', 'Grip with Right. Carry to OUTPUT as Left goes HOME, then release.'],
    hints: [
      'Plan three parts. Both arms travel, Right grips, then both arms travel again.',
      'Close Right after the first pair has settled. Keep the jaw closed during the second pair.',
      'After right.close(), add a together block with left.move(HOME) and right.move(OUTPUT). Put right.open() below the block with no indent.'
    ],
    starter: 'with together():\n    left.move(PICKUP)\n    right.move(EXCHANGE)\nright.close()\n# Coordinate the return trip', joints: [], targets: {}, scene: {setting:'medical',chapter:7,sample:'EXCHANGE'},
    reference: [['right.close()', 'Grip the staged block before the paired trip.'], ['with together():', 'Use a new block for the second pair of moves.']],
    success: 'Left returned home while Right carried the block. The tray supported it after the right jaw opened.'
  },
  {
    id: 'med-finale', title: 'Inside the Loop', concept: 'Full relay', mode: 'python',
    brief: 'The Bayou Science Fair has opened its doors. Give the visitors a full relay. Start together in separate lanes, pass the block through the cradle and finish on the display tray.',
    objective: 'Run the whole handoff from PICKUP through EXCHANGE to OUTPUT.',
    goals: ['Send Left to PICKUP and Right to OUTPUT together.', 'Stage the block and clear Left before Right enters.', 'Have Right carry the block and release it on OUTPUT.'],
    hints: [
      'Use the paired approach you practiced. The two arms can start together because they head to different stations.',
      'After Left grips, move it to EXCHANGE and open its jaw. Send Left HOME before Right takes the block.',
      'Right finishes with right.move(EXCHANGE), right.close(), right.move(OUTPUT) and right.open(). Watch which surface supports the block at the end.'
    ],
    starter: 'with together():\n    left.move(PICKUP)\n    right.move(OUTPUT)\n# Left stages the block. Right takes it from there.', joints: [], targets: {}, scene: {setting:'medical',chapter:8,sample:'PICKUP'},
    reference: [['left.move(EXCHANGE)', 'Bring the block to the shared cradle.'], ['left.move(HOME)', 'Clear the cradle after releasing.'], ['right.move(OUTPUT)', 'Bring the gripped block to the display tray.']],
    success: 'The block rests on the fair display. Your pair shared the work, took turns in the middle and completed a real handoff.'
  }
];

export const MEDICAL_SERIES = {
  id: 'medical', title: 'Bayou Shift',
  summary: 'Trace a practice carrier and coordinate two Houston training arms.',
  intro: 'Your shift starts at a fictional simulation center near Houston’s Texas Medical Center. Track a dummy specimen carrier from pickup to receiving, then rehearse with two robotic assistants on a transfer board. The Bayou Science Fair is coming to see the run.',
  endingTitle: 'The exhibit is open',
  ending: 'A visitor points to the empty cradle. “Why did Left back away?” You can show them. Right had space to enter because your program cleared the middle. The practice block reached the display, and the Bayou Shift crew hands the bench to its first guest.',
  missions: MEDICAL_MISSIONS
};

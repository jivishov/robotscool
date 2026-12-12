import { OPENARM_MARS } from './openarm.js';

// The control room, station, and rover in this adventure are fictional.
export const MARS_MISSIONS = [
  {
    id: 'mars-carrier', title: 'Find the carrier', concept: 'Joint control', mode: 'sliders',
    brief: '“Kite, do you copy?” Drive from Ember Base to Whisper Dish. Park by the relay, aim the arm at the ring and roll the wrist to catch the signal.',
    objective: 'Set the base to −30° and the wrist roll to 45°.',
    goals: ['Point the base at −30°.', 'Set Wrist roll to 45°.'],
    hints: [
      'Drive forward to the parking mark and choose Park. Now try Base turn. Which way takes the arm toward the relay ring?',
      'A negative base angle points to the other side of zero. Stop when the ring shows a check.',
      'Leave Base turn at −30°. Move Wrist roll to 45°, then check the mission.'
    ],
    starter: '', joints: ['base', 'roll'], targets: {base: -30, roll: 45}, scene: {setting: 'mars', chapter: 1, targetAngle: -30},
    reference: [['arm.base(-10)', 'Aim ten degrees to the negative side.'], ['arm.roll(60)', 'Rotate the wrist without turning the base.']],
    success: 'Ember comes through loud and clear. Your wheels brought the arm to the dish. Two joints lined up its antenna.'
  },
  {
    id: 'mars-horizon', title: 'Level the lens', concept: 'Angle correction', mode: 'python',
    brief: 'Horizon Rim overlooks the trail ahead. At the lookout, lower the wrist-mounted lens by 20° from its saved 32° tilt.',
    objective: 'Save the starting angle of 32°. Use it to move the wrist to 12°.',
    goals: ['Tilt the wrist to 12°.', 'Use the saved 32° starting angle.'],
    hints: [
      'Picture turning a dial down by 20°. Would its new number be bigger or smaller?',
      'Python can do math inside a command. If start holds 32, then start - 20 gives the new angle.',
      'Set start = 32 on one line. On the next, write arm.wrist(start - 20).'
    ],
    starter: 'start = 32\narm.wrist(start)', joints: ['wrist'], targets: {wrist: 12}, scene: {setting: 'mars', chapter: 2, targetAngle: null},
    reference: [['start = 32', 'Give the starting angle a name.'], ['arm.wrist(start - 5)', 'Turn five degrees down from that angle.']],
    success: 'The lens mount is at 12°. You gave Python a starting angle and a correction. It worked out the new tilt.'
  },
  {
    id: 'mars-seal', title: 'Size the sample', concept: 'Parameters', mode: 'python',
    brief: 'A narrow capsule and a wide sleeve need different grips. Pull up at the Basalt Flats packing station to try both openings.',
    objective: 'At the 20° packing station, set the gripper to 18°, then 58°.',
    goals: ['Turn to the packing station at 20°.', 'There, make an 18° gap, then a 58° gap.'],
    hints: [
      'The arm needs to reach the packing station before it tries either gap.',
      'Write a base command first. Use arm.gripper twice, changing the angle parameter for the second opening.',
      'Run arm.base(20), then arm.gripper(18), then arm.gripper(58), each on its own line.'
    ],
    starter: 'arm.base(20)\n# Try the two openings here', joints: ['base', 'gripper'], targets: {base: 20, gripper: 58}, scene: {setting: 'mars', chapter: 3, targetAngle: 20},
    reference: [['arm.base(10)', 'Face a station first.'], ['arm.gripper(40)', 'Choose the gap using the angle inside the parentheses.']],
    success: 'Both sizes checked at the packing station. The command stayed the same while its angle changed.'
  },
  {
    id: 'mars-fan', title: 'Map the drift', concept: 'Loop index', mode: 'python',
    brief: 'Three trails split at Dune Fan. Park at the fork and sweep all three headings for drifted dust. The loop counter goes from 0 to 1 to 2.',
    objective: 'Use the loop counter to scan −30°, 0° and 30°.',
    goals: ['Scan −30°, then 0°, then 30°.', 'Use the loop counter to calculate each turn.'],
    hints: [
      'The scan starts at −30°. How many degrees does each new heading add?',
      'Multiply the counter by 30 to get 0, 30 and 60. Add each result to the starting heading of −30°.',
      'Under for sector in range(3): indent this line by four spaces: arm.base(-30 + sector * 30).'
    ],
    starter: 'for sector in range(3):\n    arm.base(-30)', joints: ['base'], targets: {base: 30}, scene: {setting: 'mars', chapter: 4, targetAngle: null},
    reference: [['for sector in range(3):', 'On each pass, sector gets the next number, starting at zero.'], ['    arm.base(sector * 10)', 'This example visits 0°, 10° and 20°.']],
    success: 'Three sectors mapped from one spot. Your loop changed the arm’s heading while the rover stayed parked.'
  },
  {
    id: 'mars-clearance', title: 'Cross the ridge', concept: 'Safe sequencing', mode: 'python',
    brief: 'Red Saddle is a narrow pass. Park beside the ridge and repair the arm’s route. Lift the shoulder before the base turns across.',
    objective: 'Repair the route. Use dock = −66 for both shoulder moves.',
    goals: ['Lift to −76° before turning to −35°.', 'Lower to −66° using the same saved dock angle.'],
    hints: [
      'Read the first move after dock = -66. Would the arm turn while the shoulder is still low?',
      'Move the lifting line above the base turn. Subtract 10 from dock for the lift and use dock again to lower.',
      'After dock = -66, run arm.shoulder(dock - 10), arm.base(-35) and arm.shoulder(dock), in that order.'
    ],
    starter: 'dock = -66\narm.base(-35)\narm.shoulder(dock - 10)\narm.shoulder(dock)', joints: ['base', 'shoulder'], targets: {base: -35, shoulder: -66}, scene: {setting: 'mars', chapter: 5, targetAngle: -35},
    reference: [['dock = -66', 'Save the shoulder angle at pad height.'], ['arm.shoulder(dock - 5)', 'Subtract degrees from dock to lift the shoulder.']],
    success: 'Ridge crossed. You repaired the order so the arm rose before the turn, then returned to the saved docking height.'
  },
  {
    id: 'mars-lift', title: 'Free the capsule', concept: 'Grasp and lift', mode: 'python',
    brief: 'A field capsule sits in Glass Hollow. Drive alongside pad A and lift the capsule so Houston can inspect its underside.',
    objective: 'Grip at −8°, then lift the shoulder to −76°. Hold the sample above pad A.',
    goals: ['Grip the capsule on pad A at 0°.', 'Lift to −76° and keep the capsule held.'],
    hints: [
      'Lifting first leaves the capsule on the pad. Which joint needs to move before the shoulder?',
      'Ask the gripper for −8°. The solid capsule stops the fingers when both sides touch it.',
      'Try arm.gripper(-8), then arm.shoulder(-76). Leave the fingers closed.'
    ],
    starter: 'arm.gripper(54)\n# Raise the shoulder after gripping', joints: ['gripper', 'shoulder'], targets: {base: 0, shoulder: -76}, scene: {setting: 'mars', chapter: 6, cargo: true},
    reference: [['arm.gripper(-8)', 'Request a firm close around the capsule.'], ['arm.shoulder(-76)', 'Raise the shoulder above pad A.']],
    success: 'Daylight under the capsule. Both fingers held it clear of pad A. Houston can inspect the base from here.'
  },
  {
    id: 'mars-interlock', title: 'Trust the grip', concept: 'Sensor condition', mode: 'python',
    brief: 'A dust sample waits at Cache Spur. Park at the cache and use jaw contact to decide when the arm can lift it onto pad B.',
    objective: 'Use if arm.holding(): to guard the lift. Turn to 30°, lower and release on B.',
    goals: ['Put the −76° lift inside a true grip check.', 'Release the capsule on B at 30°.'],
    hints: [
      'arm.holding() reads contact at the jaws. What should the arm do if the fingers close around empty space?',
      'Close at −8°. Put the lifting command under if arm.holding(): with four spaces in front. The arm skips indented moves when the reading is false.',
      'After the guarded lift, use arm.base(30), arm.shoulder(-66) and arm.gripper(54) to land the capsule on B.'
    ],
    starter: 'arm.gripper(-8)\n# Add the sensor check before the lift\narm.shoulder(-76)\narm.base(30)\narm.shoulder(-66)\narm.gripper(54)',
    joints: ['base', 'shoulder', 'gripper'], targets: {base: 30}, scene: {setting: 'mars', chapter: 7, cargo: true},
    reference: [['if arm.holding():', 'Run the indented moves only when both jaws touch the sample.'], ['    arm.shoulder(-76)', 'Four spaces place the lift inside the check.']],
    success: 'The dust sample is on B. Both fingers felt it before the lift. Pip radios from Return Gate for the final core.'
  },
  {
    id: 'mars-return', title: 'Catch the rover', concept: 'Return transfer', mode: 'python',
    brief: 'One last drive to Return Gate. Pip’s rock core waits on B at 30°. Carry it high and lower it onto the pickup pad at −35°.',
    objective: 'Travel at −82°. Use dock = −66 for the pickup and release. Load the capsule onto A.',
    goals: ['Approach B at 30°, jaw open, shoulder at −82°.', 'Grip on B, then carry at −82° to −35°.', 'Use one dock setting and release on A.'],
    hints: [
      'Trace the trip with an empty hand first. Lift, turn to B, lower and grip. Lift again before turning back to A.',
      'Save dock = -66. Use dock - 16 for both high turns and dock for both landings. Close at −8° and open at 54°.',
      'After setting dock, use shoulder(dock - 16), base(30), shoulder(dock), gripper(-8), shoulder(dock - 16), base(-35), shoulder(dock), gripper(54). Put arm. before each command.'
    ],
    starter: 'dock = -66\n# Approach pad B with the jaw open\n# Pick up the capsule\n# Carry it high and release on A', joints: ['base', 'shoulder', 'gripper'], targets: {base: -35}, scene: {setting: 'mars', chapter: 8, cargo: true, route: 'return'},
    reference: [['arm.shoulder(dock - 16)', 'Use the higher clearance for either turn.'], ['arm.shoulder(dock)', 'Return to pad height.'], ['arm.gripper(54)', 'Release after lowering the sample.']],
    success: 'Core ready for pickup. Your wheels reached Return Gate, and your arm set the capsule on the dock. Over to Pip.'
  },
  ...OPENARM_MARS,
];

export const MARS_SERIES = {
  id: 'mars', title: 'Mars Relay',
  summary: 'Drive a rover across eight sites, then use two OpenArm robots to collect basalt and deploy a sensor.',
  intro: 'You’re Kite at a fictional Houston Mission Control. A storm cut Ember Station’s sample run short. Drive your survey rover across eight sites and use its arm at each stop. Meet Pip at Return Gate, then switch to a pair of OpenArm robots for two field tasks.',
  endingTitle: 'Station online',
  ending: 'Pip radios from Return Gate. “Core aboard, basalt sealed. We’re listening for marsquakes.” Your rover made every stop, and the two arms placed the seismometer together.',
  missions: MARS_MISSIONS
};

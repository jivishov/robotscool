import { tr } from '../i18n/index.js';
// Learners see the first hint first. The final hint gives a concrete next move.
export const MISSIONS = [
  {
    id: 'first-contact', title: tr('First contact'), concept: tr('Joint control'), mode: 'sliders',
    brief: tr('Send your field crew a robot hello. Aim at the ring with the Base turn slider, then squeeze the gripper.'),
    objective: tr('Set the base to 30° and the gripper to 25°.'),
    goals: [tr('Turn the base to 30°.'), tr('Set the gripper to 25°.')],
    hints: [
      tr('Try a little turn. Which number changes in the Python line when you move the base?'),
      tr('Aim for 30°. Look for a check inside the ring when the base lines up. Use the arrow keys for tiny turns.'),
      tr('Keep Base turn at 30°. Set Gripper to 25° for a small squeeze, then choose Check mission.')
    ],
    starter: '', joints: ['base', 'gripper'], targets: { base: 30, gripper: 25 }, scene: { targetAngle: 30 },
    success: tr('First signal sent. You aimed with the base and squeezed with the gripper. Each Python command set one joint angle.')
  },
  {
    id: 'speak-python', title: tr('Speak Python'), concept: tr('Your first command'), mode: 'python',
    brief: tr('Your crew marked a second station. Can one line of Python turn the arm to face it?'),
    objective: tr('Change the base command to point to −25°, then run it.'),
    goals: [tr('Run a base command that reaches −25°.')],
    hints: [
      tr('Find 30 in the starter line. Before you run it, guess which way the arm will turn.'),
      tr('Keep arm.base. A minus sign before the angle sends the arm to the other side of zero.'),
      tr('Type arm.base(-25), then run your code.')
    ],
    starter: 'arm.base(30)', joints: ['base'], targets: { base: -25 }, scene: { targetAngle: -25 },
    success: tr('The arm found the station on the other side. The minus sign changed the direction of its turn.')
  },
  {
    id: 'sweep-the-bench', title: tr('Sweep the bench'), concept: tr('Sequencing'), mode: 'python',
    brief: tr('Scan both sides of camp. Python follows your route one line at a time, from top to bottom.'),
    objective: tr('Scan 25°, then −25°, then park at 0°.'),
    goals: [tr('Point to 25°.'), tr('Turn across to −25°.'), tr('Return to 0° last.')],
    hints: [
      tr('Picture the movement before you run it. Which station should the arm visit first?'),
      tr('Write one arm.base(...) command for each stop. The second angle carries a minus sign.'),
      tr('Use arm.base(25) on line 1, arm.base(-25) on line 2, and arm.base(0) on line 3.')
    ],
    starter: 'arm.base(25)\n# Add the other two stops', joints: ['base'], targets: { base: 0 }, scene: { targetAngle: null },
    success: tr('The arm visited both stations before parking. Changing the order would change its route.')
  },
  {
    id: 'size-the-gap', title: tr('Size the gap'), concept: tr('Parameters'), mode: 'python',
    brief: tr('Test the gripper before your first pickup. Its angle parameter sets the gap between the fingers.'),
    objective: tr('Use the same gripper command twice, first at 20°, then at 70°.'),
    goals: [tr('Make a narrow gap at 20°.'), tr('Open the jaw to 70°.')],
    hints: [
      tr('A smaller gripper angle brings the fingers closer. A larger angle spreads them apart.'),
      tr('Keep arm.gripper on both lines. Change the numbers inside the parentheses.'),
      tr('Start with arm.gripper(20). Follow it with arm.gripper(70).')
    ],
    starter: 'arm.gripper(40)\narm.gripper(40)', joints: ['gripper'], targets: { gripper: 70 }, scene: { targetAngle: null },
    success: tr('Gripper tested. You used the same command twice. Changing its angle gave you two different gaps.')
  },
  {
    id: 'mirror-moves', title: tr('Mirror moves'), concept: tr('Variables'), mode: 'python',
    brief: tr('The survey route has a station on each side. Save one angle to give both turns the same reach.'),
    objective: tr('Store 35 in a variable. Use it to turn to 35° and then −35°.'),
    goals: [tr('Visit 35°, then −35°.'), tr('Use one saved angle for both moves.')],
    hints: [
      tr('A variable gives a number a name. Imagine changing span from 20 to 35. Where would arm.base(span) point?'),
      tr('Use the name inside both base commands. A minus sign in front of a name flips the direction.'),
      tr('Set span = 35. The next two lines are arm.base(span) and arm.base(-span).')
    ],
    starter: 'span = 20\narm.base(span)\n# Turn to the matching station on the other side', joints: ['base'], targets: { base: -35 }, scene: { targetAngle: -35 },
    success: tr('Both stations shared one setting. Changing that one number would resize the whole sweep.')
  },
  {
    id: 'signal-in-threes', title: tr('Signal in threes'), concept: tr('Loops'), mode: 'python',
    brief: tr('Send the crew an all-clear with three gripper pulses. A loop repeats the indented lines underneath it.'),
    objective: tr('Use one loop to move the jaw to 15° and back to 65°, three times.'),
    goals: [tr('Make three 15° → 65° pulses.'), tr('Repeat the pair with one loop.')],
    hints: [
      tr('One pulse needs two moves. The jaw narrows to 15°, then opens to 65°.'),
      tr('range(3) gives the loop three turns. Indent both jaw commands under the line ending with a colon.'),
      tr('Write for pulse in range(3): followed by arm.gripper(15) and arm.gripper(65), each on its own line with four spaces in front.')
    ],
    starter: 'for pulse in range(1):\n    arm.gripper(15)\n    # Open the jaw again here', joints: ['gripper'], targets: { gripper: 65 }, scene: { targetAngle: null },
    success: tr('Three signals sent. The two moves inside your loop made six jaw movements.')
  },
  {
    id: 'repair-the-route', title: tr('Repair the route'), concept: tr('Debugging'), mode: 'python',
    brief: tr('Your crew found a broken scan route. Run the code and use the line number to find the first bug.'),
    objective: tr('Fix two mistakes so the arm points to −40°, opens to 65°, and parks at 0°.'),
    goals: [tr('Reach the station at −40°.'), tr('Open the gripper to 65° there.'), tr('Park the base at 0°.')],
    hints: [
      tr('Run the starter. The error points to a joint name the arm cannot read. Compare its spelling with the mission instructions.'),
      tr('Once the spelling is fixed, read the first angle. Which way will the arm turn? Run it and check your guess.'),
      tr('Change arm.griper to arm.gripper on line 2. Change 40 to -40 on line 1 and run the repaired route.')
    ],
    starter: 'arm.base(40)\narm.griper(65)\narm.base(0)', joints: ['base', 'gripper'], targets: { base: 0, gripper: 65 }, scene: { targetAngle: -40 },
    success: tr('The arm opened its jaw at the station and parked at zero. Fixing the name made it run. Fixing the sign sent it the right way.')
  },
  {
    id: 'special-delivery', title: tr('Special delivery'), concept: tr('Transfer challenge'), mode: 'python',
    brief: tr('Your crew needs its sample parcel on pad B. The shoulder docks at −66°. Subtract 10° to lift the parcel clear of pad A.'),
    objective: tr('Save the docking angle in a variable. Grip, lift, turn to 30°, lower, and release on B.'),
    goals: [tr('Grip and lift the parcel clear of A.'), tr('Use one saved angle to lift and lower.'), tr('Leave the parcel resting on pad B.')],
    hints: [
      tr('Picture carrying a cup. What needs to happen before you turn? Keep the fingers closed while the parcel travels.'),
      tr('Grip at −8°. Use dock - 10 to lift and dock to lower. Save the 54° opening for pad B.'),
      tr('After dock = -66, use these on separate lines: arm.gripper(-8), arm.shoulder(dock - 10), arm.base(30), arm.shoulder(dock), arm.gripper(54).')
    ],
    starter: 'dock = -66\n# Grip the parcel\n# Lift, turn, then lower\n# Release on pad B', joints: ['base', 'shoulder', 'gripper'], targets: { base: 30 }, scene: { cargo: true },
    success: tr('Sample delivered. Your saved angle lowered the parcel to pad B before the fingers let go.')
  }
];

export { MARS_MISSIONS, MARS_SERIES } from './mars.js';

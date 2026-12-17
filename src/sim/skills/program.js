import { tr } from '../../i18n/index.js';
import { SKILLS_HOME, SKILLS_START } from '../../learning/skills.js';

export function startSkills(scene) {
  return {
    pose: {...(scene.chapter === 1 ? SKILLS_START : SKILLS_HOME)},
    cargo: scene.crates ? {remaining: scene.crates, held: false, delivered: 0, misplaced: false} : null,
    status: 'idle', trace: [], line: null, error: null,
  };
}

// The two stands sit on the same arc as the gripper at its home height.
// A command only counts as a pickup or delivery at the corresponding stand.
function atStand(pose, angle) {
  return pose.turn === angle && pose.shoulder === 0 && pose.elbow === 0 && pose.wrist === 0;
}

export function finishCommand(state, command) {
  const {kind, value} = command;
  const pose = {...state.pose};
  const cargo = state.cargo && {...state.cargo};
  switch (kind) {
    case 'turn': case 'shoulder': case 'elbow': case 'wrist':
      pose[kind] = value;
      break;
    case 'close_gripper':
      if (cargo && cargo.remaining > 0 && !cargo.misplaced && atStand(pose, -20) && pose.gripper > 0) {
        cargo.held = true;
      }
      pose.gripper = 0;
      break;
    case 'open_gripper':
      if (cargo?.held) {
        cargo.held = false;
        if (atStand(pose, 20)) {
          cargo.remaining--;
          cargo.delivered++;
        } else cargo.misplaced = true;
      }
      pose.gripper = 30;
      break;
    case 'home':
      if (cargo?.held) {
        cargo.held = false;
        cargo.misplaced = true;
      }
      Object.assign(pose, SKILLS_HOME);
      break;
    case 'wait': break;
    default: throw new Error(tr('Unknown OpenArm command.'));
  }
  const event = {...command, pose, cargo};
  return {...state, pose, cargo, trace: [...state.trace, event]};
}

export function playbackDuration(from, to, command) {
  if (command.kind === 'wait') return command.value * 1000;
  const distance = Math.max(...Object.keys(from).map(key => Math.abs(to[key] - from[key])));
  return Math.max(460, 330 + distance * 14);
}

function ease(t) {
  t = Math.max(0, Math.min(1, t));
  return t * t * (3 - 2 * t);
}

export function interpolatePose(from, to, time, cargo) {
  const t = ease(time);
  const pose = Object.fromEntries(Object.keys(from).map(key => [key, from[key] + (to[key] - from[key]) * t]));
  if (cargo && !cargo.held && from.turn !== to.turn) {
    // Withdraw first, pan above the stations, then lower in place. A
    // simultaneous sweep drives the fixed SO-101 finger through the box.
    pose.shoulder += 14 * ease(4 * Math.min(time, 1 - time));
    pose.turn = from.turn + (to.turn - from.turn) * ease(2 * time - .5);
  }
  return pose;
}

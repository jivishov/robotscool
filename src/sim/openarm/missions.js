// Targets and tool-centre positions in mm. Finger opening is in radians.
import { bite, dock, padHeight, carryAngle, clearAngle, startAngle, receiveAngle } from './needle.js';
export const arms = ['left', 'right'];
export const pose = (tip, gap, holding = '', angle) => ({ tip, gap, holding, angle });
const rest = (sign, fine = false) => pose([sign * (fine ? 109 : 180), fine ? 68 : 91, fine ? 18 : 32], fine ? .35 : .52);
const task = (arm, target, label, action, contact, release, options = {}) =>
  ({ arm, target, label, action, contact, release, ...options });

export const sample = {
  handle: [-135, 60, -25], stone: [79, 30, 18], opening: [-49, 83, -25],
  hinge: [-49, 83, -72], tabRadius: 106, tabHeight: 6, drop: [-49,123,-25], floor:44
};
export function lidTab(fraction) {
  const [x,y,z]=sample.hinge;
  const a=fraction*Math.PI/2, r=sample.tabRadius, h=sample.tabHeight;
  return [x, y+r*Math.cos(a)+h*Math.sin(a), z+r*Math.sin(a)-h*Math.cos(a)];
}
const { handle, stone, opening, drop } = sample;
const brace = pose(handle, .115, 'Canister');
const rock = tip => pose(tip, .307, 'Sample');
const collect = {
  id: 'sample', world: 'mars', name: 'Sample return',
  steps: [
    task('left', handle, 'Canister handle', 'Grip handle', { left: brace }, { left: brace }),
    task('right', stone, 'Basalt sample', 'Lift sample', { right: rock(stone) }, { right: rock([79, 141, 18]) }),
    task('right', opening, 'Canister opening', 'Drop sample', { right: rock(drop) },
      { right: pose([46, 152, -32], .48) }, { height: 141, travel: [-30, 18] }),
    task('right', lidTab(0), 'Lid tab', 'Seal canister', { right: pose(lidTab(0), .10, 'Lid') },
      { left: rest(-1), right: rest(1) }, { height: 204, travel: [-84, -48] })
  ]
};

export const station = { grip: 110, from: 46, start: 34, to: -65, offset: -60, height: 60, carry: 153 };
function lift(y,z,x) {
  const grip = sign => pose([x + sign*station.grip, y, z], .115, 'Sensor');
  return {left:grip(-1),right:grip(1)};
}
const down = lift(station.height, station.from, station.start);
const deploy = {
  id: 'sensor', world: 'mars', name: 'Seismic station',
  steps: [
    task('left', down.left.tip, 'Left handle', 'Grip handle', { left: down.left }, { left: down.left }),
    task('right', down.right.tip, 'Right handle', 'Lift sensor', down, lift(station.carry,station.from,station.start)),
    task('both', [station.offset,0,station.to], 'Survey marker', 'Deploy sensor', lift(station.height,station.to,station.offset),
      { left: rest(-1), right: rest(1) }, { height: station.carry, span: station.grip, travel: [-72,62] })
  ]
};

const needle = (tip,angle) => pose(tip,.042,'Needle',angle);
const thread = tip => pose(tip,.033,'Thread');
function closure(double) {
  const bites=double ? [bite(1,-28),bite(-1,28)] : [bite(1,0)];
  const last=bites.at(-1);
  const anchor=pose([-46,38,bites[0].z],.32,'Pad tab');
  const steps=[task('left',anchor.tip,'Pad tab','Steady pad',{ left:anchor },{ left:anchor })];
  for (const b of bites) {
    const {driver,receiver,start,entry,drive,take,side,z}=b;
    // The guided point for a pass is the sharp tip, offset from the jaws
    // holding the body. Both tools stay on the needle until the transfer.
    steps.push(task(driver,entry,'Entry mark','Pass needle',
      { [driver]:needle(start,startAngle) }, { [driver]:needle(drive,receiveAngle) },
      {kind:'pass',bite:b,offset:start[0]-entry[0],height:start[1]+12}));
    const release=b===last ? {
      [receiver]:needle([-side*63,94,z],clearAngle),
      [driver]:thread(double ? [31,53,-33] : [68,55,0])
    } : { left:needle([-61,79,z],carryAngle), right:pose([64,68,z],.35) };
    steps.push(task(receiver,take,'Needle tip','Pull through',
      { [receiver]:needle(take,receiveAngle) },release,{kind:'pull',bite:b}));
  }
  const slot=dock(last.side);
  steps.push(task(last.receiver,slot.grip,'Needle rest','Park needle',
    { [last.receiver]:needle(slot.grip,slot.rest.angle) },
    { [last.receiver]:thread([slot.eye[0],57,slot.eye[2]]) },
    {kind:'park',bite:last,height:96}));
  const knot=double?28:11;
  steps.push(task('both',[knot,padHeight+3,0],'Knot position','Tighten knot',
    { left:thread([knot-12,44,0]),right:thread([knot+12,44,0]) },
    { left:rest(-1,true),right:rest(1,true) },{kind:'tie',height:57,span:12}));
  return {
    id:double?'mattress':'interrupted', world:'suturing', bites, knot,
    name:double?'Mattress stitch':'Interrupted stitch',
    steps
  };
}

export const missions = [collect, deploy, closure(false), closure(true)];

export function begin(mission) {
  const fine = mission.world === 'suturing';
  return {
    mission, step: 0, active: 'left',
    poses: { left: rest(-1,fine), right: fine ? needle([97,75,15],carryAngle) : rest(1) }
  };
}
export const current = state => state.mission.steps[state.step];
export function aligned(state) {
  const goal = current(state);
  if (!goal || goal.arm !== state.active) return false;
  return arms.every((hand,i)=>{
    if (goal.arm !== 'both' && goal.arm !== hand) return true;
    const [x,,z] = state.poses[hand].tip;
    const targetX = goal.target[0]+(goal.offset || 0)+(goal.span || 0)*(2*i-1);
    return Math.hypot(x-targetX,z-goal.target[2]) < 1;
  });
}

// Limit travel on the approach plane to keep the wrist in range.
export function move(state, x, z) {
  const goal = current(state);
  if (!goal) return state;
  const { active, poses } = state;
  const fine = state.mission.world === 'suturing';
  const correct = active === goal.arm;
  if (!correct && poses[active].holding) return state;
  const limit = (v,min,max) => Math.min(max,Math.max(v,min));
  const [far,near] = correct && goal.travel || [-72,85];
  z = limit(z,far,near);
  if (active === 'both') x = limit(x,-64,64);
  else {
    const bound=correct && goal.target[0]<0 && active==='right' ? -62 :
      correct && goal.kind==='pass' ? 18 : fine ? 16 : 40;
    x=active==='left' ? limit(x,-162,-bound) : limit(x,bound,162);
  }
  const y = correct && goal.height || (fine ? 64 : 114);
  const next = { ...poses };
  for (const [i,hand] of arms.entries()) {
    if (active !== 'both' && active !== hand) continue;
    const offset = active === 'both' ? (2*i-1)*goal.span : correct && goal.offset || 0;
    const tip=[x+offset,y,z];
    if (correct && goal.kind==='pull') next[hand]=pose(tip,.35);
    else if (correct && goal.kind==='pass') {
      const distance=Math.hypot(x-goal.target[0],z-goal.target[2]);
      next[hand]=needle(tip,startAngle+(carryAngle-startAngle)*Math.min(1,distance/76));
    }
    else next[hand]={ ...poses[hand],tip };
  }
  return { ...state, poses:next };
}

export function select(state, active) {
  const goal = current(state);
  if (!goal || goal.arm === 'both' || !arms.includes(active)) return state;
  return { ...state, active };
}

export function advance(state) {
  if (!aligned(state)) return null;
  const goal = current(state);
  const contact = { ...state.poses, ...goal.contact };
  const poses = { ...state.poses, ...goal.release };
  const step = state.step+1;
  const active = state.mission.steps[step]?.arm === 'both' ? 'both' : state.active;
  return { contact, next: { ...state, step, active, poses } };
}

import { arms, current, pose, lidTab, sample } from './missions.js';
import { arc, nearPoint, nearEye, startAngle, receiveAngle, clearAngle, carryAngle, held, track, onNeedle, dock } from './needle.js';

export const mix=(a,b,t)=>a+(b-a)*t;
const line=(a,b,t)=>a.map((n,i)=>mix(n,b[i],t));
export function phase(t,from=0,to=1) {
  const f=Math.max(0,Math.min(1,(t-from)/(to-from)));
  return f*f*(3-2*f);
}
function interpolate(a,b,t) {
  if (t===0) return a;
  if (t===1) return b;
  const angle=a.angle==null || b.angle==null ? a.angle??b.angle : mix(a.angle,b.angle,t);
  return pose(line(a.tip,b.tip,t),mix(a.gap,b.gap,t),t<.5?a.holding:b.holding,angle);
}
export function blend(from,to,t) {
  return {left:interpolate(from.left,to.left,t),right:interpolate(from.right,to.right,t)};
}

// Open the supporting forceps before leaving the pad tab. The other hand
// holds still at the entry until the receiving tool has a secure grip.
export function approachMotion(state,from=state.poses) {
  const arm=state.active;
  const opening=current(state).kind==='pull' && from[arm].holding==='Pad tab';
  return {duration:opening?540:460,at(t) {
    if (!opening) return blend(from,state.poses,phase(t));
    const poses=blend(from,state.poses,phase(t,.24,1));
    poses[arm]={
      ...poses[arm],gap:mix(from[arm].gap,state.poses[arm].gap,phase(t,0,.24)),
      holding:t<.24?'Pad tab':''
    };
    return poses;
  }};
}

// Descend with the original opening, then close with the tool stationary.
function grasp(from,contact,t) {
  const poses=blend(from,contact,phase(t,0,.68));
  for (const hand of arms) {
    poses[hand]={...poses[hand],gap:mix(from[hand].gap,contact[hand].gap,phase(t,.68,1))};
  }
  return poses;
}
function withdraw(contact,to,t) {
  const poses=blend(contact,to,phase(t,.3,1));
  for (const hand of arms) {
    poses[hand]={...poses[hand],gap:mix(contact[hand].gap,to[hand].gap,phase(t,0,.3))};
  }
  return poses;
}

const dropTime=1020;
export function fallHeight(seconds) {
  // Millimetres, measured from the grasp centre. Martian surface gravity.
  return Math.max(sample.floor,sample.drop[1]-.5*3710*Math.max(0,seconds)**2);
}
function mars(state,{contact,next},t) {
  if (state.mission.id==='sample' && state.step===2) {
    const poses=blend(state.poses,contact,phase(t,0,.31));
    poses.right={...poses.right,gap:mix(contact.right.gap,.52,phase(t,.31,.48))};
    const away=blend(poses,next.poses,phase(t,.60,1));
    if (t>=.38) away.right={...away.right,holding:''};
    const stone=t<.38 ? away.right.tip : [sample.drop[0],fallHeight((t-.38)*dropTime/1000),sample.drop[2]];
    return {...state,poses:away,stone};
  }
  if (state.mission.id==='sample' && state.step===3) {
    if (t<.25) return {...state,poses:grasp(state.poses,contact,t/.25)};
    const lid=phase(t,.25,.69);
    const closed={...contact,right:{...contact.right,tip:lidTab(lid)}};
    return {...state,lid,poses:withdraw(closed,next.poses,(t-.69)/.31)};
  }
  if (state.mission.id==='sensor' && state.step===2) {
    if (t<.46) return {...state,poses:blend(state.poses,contact,phase(t,0,.46))};
    return {...next,poses:withdraw(contact,next.poses,(t-.46)/.54)};
  }
  if (t<.55) return {...state,poses:grasp(state.poses,contact,t/.55)};
  return {...next,poses:blend(contact,next.poses,phase(t,.55,1))};
}

export function needlePose(state) {
  if (state.needle) return state.needle;
  const goal=current(state);
  const b=goal?.bite || state.mission.bites[0];
  if (goal?.kind==='tie' || !goal) return dock(state.mission.bites.at(-1).side).rest;
  const taking=goal.kind==='park';
  const hand=state.poses[taking?b.receiver:b.driver];
  return held(hand.tip,b.side,hand.angle,taking?nearPoint:nearEye);
}

// After pulling the first mattress pass clear, the opposite forceps
// support the middle of the needle while it turns for the return pass.
function regrasp(b,from,to,t) {
  const middle=arc/2;
  const supported=[-24,79,b.z];
  const start=held(from.left.tip,1,clearAngle,nearPoint);
  const end=held(to.left.tip,-1,carryAngle,nearEye);
  const u=phase(t,.32,.68);
  const needle=held(supported,1,mix(clearAngle,carryAngle,u),middle);
  needle.yaw=Math.PI*u;
  const right=pose(supported,.042,'Needle');
  const poses={
    right:t<.5 ? grasp(from,{...from,right},t/.30).right : withdraw({...to,right},to,(t-.68)/.32).right,
    left:pose(line(onNeedle(needle,nearPoint),onNeedle(needle,nearEye),u),.042+.26*Math.sin(u*Math.PI),'Needle')
  };
  // Back away from the supporting tip as the body rotates.
  if (t>.32 && t<.68) poses.left.tip[0]-=24*Math.sin(u*Math.PI);
  if (t<.18) {
    needle.grip=line(onNeedle(start,middle),supported,phase(t,0,.18));
    poses.left={...poses.left,tip:onNeedle(needle,nearPoint)};
  } else if (t>.74) {
    needle.grip=line(supported,onNeedle(end,middle),phase(t,.74,1));
    poses.left={...poses.left,tip:onNeedle(needle,nearEye)};
  }
  return {poses,needle};
}

function pull(state,{contact,next},b,t) {
  if (t<.21) return {...state,poses:grasp(state.poses,contact,t/.21)};
  const {driver,receiver,side,z}=b;
  const returning=b!==state.mission.bites.at(-1);
  const open=pose([side*52,62,z],.35);
  const angle=mix(receiveAngle,clearAngle,phase(t,.32,.64));
  const tip=track(side,z,angle,nearPoint);
  const poses={
    [receiver]:pose(tip,.042,'Needle',angle),
    [driver]:withdraw(contact,{...contact,[driver]:open},(t-.21)/.29)[driver]
  };
  const needle=held(tip,side,angle,nearPoint);
  if (t<.64) return {...state,poses,needle};
  if (returning) return {...state,threaded:true,...regrasp(b,poses,next.poses,(t-.64)/.36)};
  const target=next.poses[driver];
  // Pick up the loose end only once the curved body has cleared the pad.
  const tail=looseEnd(state.mission);
  const atTail={...target,tip:tail};
  const moving=blend(poses,next.poses,phase(t,.64,.89));
  moving[driver]=t<.91 ? grasp(poses,{...poses,[driver]:atTail},(t-.64)/.27)[driver] :
    interpolate(atTail,target,phase(t,.91,1));
  return {...state,threaded:true,poses:moving,needle:{...needle,grip:moving[receiver].tip},tail:t>=.91?moving[driver].tip:tail};
}

export const looseEnd=mission=>mission.bites.length===2?[40,35,-42]:[34,34,65];

function park(state,{contact,next},b,t) {
  const hand=b.receiver, slot=dock(b.side);
  const raised={...contact[hand],tip:[slot.grip[0],96,slot.grip[2]]};
  const rolled=interpolate(state.poses[hand],raised,phase(t,0,.28));
  const resting=interpolate(rolled,contact[hand],phase(t,.28,.58));
  const needle=held(resting.tip,b.side,resting.angle,nearPoint,slot.rest.roll*phase(t,0,.28));
  const poses={...contact,[hand]:resting};
  if (t>.58) {
    const open={...resting,gap:.32};
    const eye=pose(slot.eye,.033,'Thread');
    if (t<.70) poses[hand]=interpolate(resting,open,phase(t,.58,.70));
    else if (t<.92) {
      const u=phase(t,.70,.92);
      poses[hand]=pose(line(open.tip,eye.tip,u),mix(open.gap,eye.gap,phase(t,.86,.92)));
      poses[hand].tip[1]+=13*Math.sin(u*Math.PI);
    } else poses[hand]=interpolate(eye,next.poses[hand],phase(t,.92,1));
  }
  return {...state,poses,needle,cut:t>=.92};
}

function stitch(state,result,goal,t) {
  const {contact,next}=result, b=goal.bite;
  if (goal.kind==='pass') {
    if (t<.25) return {...state,poses:blend(state.poses,contact,phase(t,0,.25))};
    const angle=mix(startAngle,receiveAngle,phase(t,.25,1));
    const hand=pose(track(b.side,b.z,angle,nearEye),.042,'Needle',angle);
    return {...state,poses:{...contact,[b.driver]:hand}};
  }
  if (goal.kind==='pull') return pull(state,result,b,t);
  if (goal.kind==='park') return park(state,result,b,t);
  if (goal.kind==='tie') {
    const closure=phase(t,.32,.73);
    const poses=blend(state.poses,contact,phase(t,0,.30));
    // Tension comes from separating both instruments, before releasing the ends.
    const tension={};
    for (const [i,arm] of arms.entries()) {
      const [x,y,z]=poses[arm].tip;
      tension[arm]=pose([x+(2*i-1)*closure*35,y+closure*7,z],.033,'Thread');
    }
    return {...state,poses:withdraw(tension,next.poses,(t-.76)/.24),closure,
      tie:phase(t,.19,.44),trim:phase(t,.76,.86)};
  }
  return {...state,poses:grasp(state.poses,contact,t)};
}

// Sample an action at an absolute time. Reduced motion, interrupted
// playback and a slow frame rate all have the same terminal state.
export function actionMotion(state,result) {
  const goal=current(state);
  const fine=state.mission.world==='suturing';
  let duration;
  if (fine) {
    const pull=goal.bite===state.mission.bites.at(-1)?1770:2730;
    duration=({pass:1160,pull,park:1560,tie:1460})[goal.kind] || 620;
  } else {
    const times=state.mission.id==='sample' ? [750,1020,dropTime,1710] : [750,1020,1210];
    duration=times[state.step];
  }
  return {duration,at(t) {
    if (t>=1) return result.next;
    return fine ? stitch(state,result,goal,t) : mars(state,result,t);
  }};
}

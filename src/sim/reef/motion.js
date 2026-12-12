import { handle } from './sites.js';

export const openAt = tip=>({tip,gap:.38,holding:''});
export const home = side=>openAt([side==='left'?-196:196,109,32]);
export const above = ([x,,z],height=151)=>[x,height,z];
export const paired = (carrier,center)=>Object.fromEntries(['left','right'].map(side=>
  [side,{tip:handle(carrier,side,center),gap:.125,holding:carrier.kind}]));

const mix=(a,b,t)=>a+(b-a)*t;
const point=(from,to,t)=>to.map((x,i)=>mix(from[i],x,t));

function sample(from,to,t) {
  const poses={};
  for (const side of ['left','right']) {
    const a=from.poses[side], b=to.poses[side];
    poses[side]={tip:point(a.tip,b.tip,t),gap:mix(a.gap,b.gap,t),holding:a.holding};
  }
  return {...from,poses,
    center:from.center && point(from.center,to.center,t),
    positions:Object.fromEntries(Object.keys(from.positions).map(id=>[id,point(from.positions[id],to.positions[id],t)])),
  };
}

// Commands consist of separately timed moves, grips and releases. A model is
// committed only once every segment has finished. Carrying frames are rigid
// transforms, including the pod nested in the recovery case on the last dive.
export function trajectory(start) {
  let current=start, duration=0;
  const clips=[];
  function step(ms,patch,hands={}) {
    const poses={...current.poses,...hands};
    const next={...current, ...patch,poses,positions:{...current.positions,...patch.positions}};
    if (next.cargo) next.positions[next.cargo]=poses.right.tip;
    if (next.center && next.mission.ports.socket) {
      for (const id of Object.keys(next.delivered)) {
        next.positions[id]=[next.center[0],next.center[1]+10,next.center[2]];
      }
    }
    clips.push({from:current,to:next,ms,end:duration+=ms});
    current=next;
  }
  function result(message,value) {
    return {
      next:current,message,value,
      motion:{duration,at(fraction) {
        if (fraction>=1) return current;
        const time=Math.max(0,fraction*duration);
        const seg=clips.find(c=>time<c.end);
        const t=1-(seg.end-time)/seg.ms;
        return sample(seg.from,seg.to,t*t*(3-2*t));
      }},
    };
  }
  return {step,result};
}

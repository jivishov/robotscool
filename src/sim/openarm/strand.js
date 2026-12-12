import { current } from './missions.js';
import { arc, onNeedle, startAngle, clearAngle, track } from './needle.js';
import { looseEnd, mix } from './motion.js';

const point=(a,b,t)=>a.map((n,i)=>mix(n,b[i],t));
function slack(a,b,amount) {
  const p=point(a,b,.5);
  const length=Math.hypot(...a.map((n,i)=>b[i]-n));
  p[1]=Math.max(34.5,p[1]-Math.min(length*.24,14));
  p[2]+=Math.min(length*.32,amount);
  return p;
}

// Route the strand from the free tail, under each completed bite, to the
// swage. While pulling, feed only as much thread as has entered the pad.
export function threadPath(state,needle) {
  const {mission,poses}=state;
  const goal=current(state);
  const last=mission.bites.at(-1);
  const tying=goal?.kind==='tie' || !goal;
  const parked=tying || goal.kind==='park';
  const eye=onNeedle(needle,arc);
  const tail=parked ? poses[last.driver].tip : state.tail || looseEnd(mission);
  const end=tying || state.cut ? poses[last.receiver].tip : eye;
  const tie=goal ? state.tie||0 : 1, trim=goal ? state.trim||0 : 1;
  const knot=[mission.knot,35,0];
  const near=point(tail,[mission.knot+8,35,-6],trim);
  const far=point(end,[mission.knot-6,35,7],trim);
  const path=[near];
  const first=mission.bites[0];
  const single=mission.bites.length===1;

  for (const b of mission.bites) {
    const here=goal?.bite===b;
    const complete=parked || (b===first && goal?.bite===last && !single) || (here && state.threaded);
    const pulling=here && goal.kind==='pull';
    const entered=pulling && needle.angle+arc<=startAngle;
    if (!complete && !entered) {
      const from=path.at(-1);
      if (b===first) {
        const loose=Math.min(1,Math.max(0,(needle.angle+arc-startAngle)/1.1));
        const loop=single ? [64,34.5,63] : [72,34.5,8];
        // Keep slack on the pad until the swage approaches the entry.
        path.push(point(slack(from,eye,8),loop,loose),
          point(point(from,eye,.72),slack(loop,eye,10),loose));
      } else path.push(slack(from,eye,7));
      path.push(eye);
      return path;
    }
    if (b===first) {
      path.push(point(slack(near,b.entry,7),knot,tie));
      if (tie>0) path.push(point(point(path.at(-1),b.entry,.5),[mission.knot+2,35,-3],tie));
    } else {
      path.push([-21,35,-17],[-22,35,0],[-21,35,17]);
    }
    path.push(b.entry);
    // Use the same arc for the tunnel and the needle. The central span lies
    // below the silicone instead of bridging the open slit above the pad.
    const a=complete ? clearAngle+arc : needle.angle+arc;
    for (let i=1;i<=6;i++) path.push(track(b.side,b.z,mix(startAngle,a,i/6),0));
    if (!complete) return path;
  }
  const finish=path.at(-1);
  const slackEnd=slack(finish,far,6);
  if (single && far[0]<-40) slackEnd[2]=Math.max(12,slackEnd[2]);
  path.push(point(slackEnd,knot,tie),far);
  return path;
}

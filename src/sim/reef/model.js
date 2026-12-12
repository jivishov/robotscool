import { ProgramError, iterateWorkcellProgram } from '../../learning/suturing-python.js';
import { reading, displayReading, handle, landingPosition } from './sites.js';
import { home, openAt, above, paired, trajectory } from './motion.js';

const signatures=new Map([['read',1],['move',2],['grip',1],['lift',[1,2]],['place',1]]);
export function reefProgram(source,onDecision) {
  return iterateWorkcellProgram(source,signatures,'Use read, move, grip, lift or place. See the command guide for examples.',onDecision);
}
const sides=['left','right'];
const keys=Object.keys;
const cap=word=>word[0].toUpperCase()+word.slice(1);
const has=(object,key)=>typeof key==='string' && Object.hasOwn(object,key);
const fail=(action,message)=>{throw new ProgramError(message,action.line);};

export function startSurvey(mission,variant=0) {
  return {
    mission,variant,log:{},focus:null,logCount:0,
    poses:{left:home('left'),right:home('right')},
    positions:Object.fromEntries(Object.entries(mission.items).map(([id,item])=>[id,item.point])),
    center:mission.carrier?.origin,at:{left:null,right:null},braced:false,
    cargo:null,delivered:{},flying:false,landed:false,verified:false,
  };
}

export function missingReadings({mission,log}) {
  return keys(mission.sensors).filter(id=>id!=='dock' && !has(log,id));
}
export function deliveryCount(state) {
  return keys(state.delivered).length;
}
export function complete(state) {
  const {mission}=state;
  return deliveryCount(state)===mission.deliveries && (!mission.carrier || state.landed)
    && (!mission.verify || state.verified) && !missingReadings(state).length;
}

function access(state,name,action) {
  if (!has(state.log,name)) fail(action,'Take a reading first with read("'+name+'").');
  return state.log[name];
}

function pickupCheck(state,id,action) {
  const {mission}=state;
  if (!state.braced) fail(action,'The station can slide. Hold the '+(mission.brace?.name ?? 'handle')+' with Left before lifting.');
  const missing=missingReadings(state);
  if (['reef-power','reef-plume','reef-return'].includes(mission.id)) {
    const needed=missing.filter(key=>key!==mission.clearance);
    if (needed.length) fail(action,'Compare the sensors before you pick. Still missing '+needed.join(' and ')+'.');
  }
  if (mission.id==='reef-power' && state.log[id]<12)
    fail(action,cap(id)+' reads '+displayReading(state,id)+'. The buoy needs at least 12 V. Compare the two cells.');
  if (mission.id==='reef-plume' && state.log[id]<=8)
    fail(action,cap(id)+' reads '+displayReading(state,id)+'. Look for the cloudy sample above 8 NTU.');
  if (mission.id==='reef-return' && state.log[id]>=40)
    fail(action,'The '+id+' pod reads '+displayReading(state,id)+'. Use the dry one below 40% relative humidity.');
  if (mission.id==='reef-filter') {
    access(state,'intake',action);
    if (id==='spare' && !state.delivered.screen) fail(action,'The intake is occupied. Move the clogged screen to the tray first.');
  }
  if (mission.id==='reef-sort') access(state,id,action);
}

function placementCheck(state,id,port,action) {
  const {mission}=state;
  if (mission.id==='reef-light') {
    if (missingReadings(state).length) fail(action,'Compare all three light readings before setting down the tile.');
    if (state.log[port]<80 || state.log[port]>140) {
      fail(action,cap(port)+' measures '+state.log[port]+'. For this tile, choose a spot between 80 and 140, including both ends.');
    }
  }
  if (mission.id==='reef-filter' && (id==='screen' ? port!=='tray' : port!=='intake'))
    fail(action,'The clogged screen belongs in the tray. The spare fits the intake.');
  if (mission.id==='reef-sort' && (state.log[id]>=50)!==(port==='heavy'))
    fail(action,'The '+id+' weighs '+displayReading(state,id)+'. Items at exactly 50 g go to heavy too. Check your comparison.');
}

function liftPair(state,action,plan) {
  const {mission:m,at}=state;
  if (!m.carrier) fail(action,'This station needs a steady Left. Use Right to lift the item.');
  if (state.flying) fail(action,'The load is already clear. Carry it with move("both", ...).');
  if (deliveryCount(state)!==m.deliveries) fail(action,'Pack the dry pod into the socket before you lift the case.');
  if (!state.braced || at.right!=='handle') fail(action,'Grip the left handle and line up Right at its handle before lifting together.');
  if (missingReadings(state).length) fail(action,'Read '+missingReadings(state).join(' and ')+' before the lift.');
  const height=action.args[1] ?? (m.clearance?null:83);
  if (!Number.isFinite(height)) fail(action,'Give the clearance in millimeters, for example lift("both", 90).');
  if (m.clearance && height<state.log[m.clearance]+20)
    fail(action,'The ridge is '+state.log[m.clearance]+' mm high. Add 20 mm so the load clears it.');
  if (height<65 || height>130) fail(action,'The hoist can carry the load at 65 to 130 mm above the deck.');
  const center=above(state.center,55+height);
  plan.step(255,{},paired(m.carrier,state.center));
  plan.step(595,{center,flying:true},paired(m.carrier,center));
  return plan.result('Lift both ends · '+height+' mm of clearance');
}

function carry(state,action,port,plan) {
  const {mission:m}=state;
  if (!state.flying) fail(action,'Line up each tool at its handle, then lift the load with both.');
  if (!has(m.carrier.sites,port)) fail(action,'Choose a landing site from '+keys(m.carrier.sites).join(', ')+'.');
  const center=above(m.carrier.sites[port],state.center[1]);
  plan.step(720,{center,at:{left:port,right:port}},paired(m.carrier,center));
  return plan.result('Keep both ends level over '+port);
}

function lowerPair(state,action,plan) {
  const {mission:m,at}=state;
  const port=at.right;
  if (!state.flying || !has(m.carrier.sites,port)) fail(action,'Move the lifted load to a landing site with both tools first.');
  if (m.id==='reef-sound' && state.log[port]>5)
    fail(action,cap(port)+' slopes '+displayReading(state,port)+'. Above 5° the recorder might tip. Check the other site.');
  const center=m.carrier.sites[port];
  const closed=paired(m.carrier,center);
  plan.step(550,{center},closed);
  plan.step(240,{flying:false,landed:true,braced:false},Object.fromEntries(sides.map(s=>[s,openAt(closed[s].tip)])));
  plan.step(285,{},Object.fromEntries(sides.map(s=>[s,openAt(above(closed[s].tip))])));
  plan.step(400,{at:{left:null,right:null}},{left:home('left'),right:home('right')});
  return plan.result('Set the '+m.carrier.kind+' down at '+port+' and release both grips');
}

function approach(state,action) {
  const [side,target]=action.args;
  const {mission:m}=state;
  if (!sides.includes(side)) fail(action,'Use "left" or "right" for each approach.');
  if (state.flying) fail(action,'One end would tip down. Move the suspended load with "both".');
  if (side==='left') {
    if (state.braced) fail(action,'Left is supporting the station. Keep it still and work with Right.');
    const name=m.brace?.name ?? 'handle';
    if (target!==name) fail(action,'Left steadies the '+name+'. Try move("left", "'+name+'").');
    return openAt(above(m.brace?.point ?? handle(m.carrier,side)));
  }
  if (state.cargo) {
    if (!has(m.ports,target)) fail(action,'Carry the '+state.cargo+' to '+keys(m.ports).join(' or ')+'.');
    return {...state.poses.right,tip:above(landingPosition(state,target),163)};
  }
  if (target==='handle' && m.carrier) return openAt(above(handle(m.carrier,side)));
  if (!has(m.items,target)) {
    const allowed=keys(m.items).filter(id=>!state.delivered[id]);
    if (m.carrier) allowed.push('handle');
    fail(action,'Right is empty. Move it to '+allowed.join(', ')+'.');
  }
  if (state.delivered[target]) fail(action,'You already placed the '+target+'. Look for the next item.');
  if (m.deliveries===deliveryCount(state)) fail(action,'Everything is packed. Move Right to the handle.');
  return openAt(above(state.positions[target]));
}

export function reefCommand(state,action) {
  const {mission:m}=state;
  const plan=trajectory(state);
  const {kind,args=[]}=action;
  const [side,site]=args;
  if (kind==='read') {
    if (!has(m.sensors,side)) fail(action,'Choose a sensor from '+keys(m.sensors).join(', ')+'.');
    const value=reading(state,side);
    const log={...state.log,[side]:value};
    const verified=state.verified || (side===m.verify && (side==='intake'?value>=5:value===100));
    plan.step(360,{log,focus:side,logCount:state.logCount+1,verified});
    return plan.result(cap(side)+' · '+displayReading({...state,log},side),value);
  }
  if (complete(state) || state.landed || (!m.carrier && deliveryCount(state)===m.deliveries))
    fail(action,m.verify && !state.verified ? 'Check your repair with read("'+m.verify+'").':'All equipment is in place. Remove the extra movement.');
  if (kind==='move' || kind==='parallel') {
    const moves=kind==='parallel'?action.moves:[action];
    if (kind==='move' && side==='both') return carry(state,action,site,plan);
    if (kind==='parallel' && !sides.every(s=>moves.some(part=>part.args[0]===s)))
      fail(action,'Use one move for Left and one for Right.');
    const at={...state.at},hands={};
    for (const move of moves) {
      const [arm,name]=move.args;
      const hand=approach(state,move);
      hands[arm]=hand;
      at[arm]=name;
    }
    plan.step(440,{at},hands);
    return plan.result(moves.map(move=>cap(move.args[0])+' to '+move.args[1]).join(' + '));
  }
  if (kind==='grip') {
    const name=m.brace?.name ?? 'handle';
    if (side!=='left' || state.at.left!==name || state.braced)
      fail(action,'Move Left to the '+name+' and grip it once. Right closes when you use lift.');
    const point=m.brace?.point ?? handle(m.carrier,'left');
    plan.step(320,{}, {left:openAt(point)});
    plan.step(230,{braced:true},{left:{tip:point,gap:.125,holding:name}});
    return plan.result('Left holds the '+name);
  }
  if (kind==='lift') {
    if (side==='both') return liftPair(state,action,plan);
    if (m.carrier && m.deliveries===deliveryCount(state)) fail(action,'One tool cannot hold this load level. Lift with "both".');
    if (side!=='right' || args.length!==1) fail(action,'Use lift("right") to pick up a small item.');
    if (state.cargo) fail(action,'Right already holds the '+state.cargo+'. Move to its destination.');
    const id=state.at.right;
    if (!has(m.items,id)) fail(action,'Line up Right over an item before lifting it.');
    pickupCheck(state,id,action);
    const tip=state.positions[id];
    const closed={tip,gap:.103,holding:id};
    plan.step(360,{},{right:openAt(tip)});
    plan.step(220,{cargo:id},{right:closed});
    plan.step(430,{},{right:{...closed,tip:above(tip,163)}});
    return plan.result('Lift the '+id+' by its cap');
  }
  if (kind==='place') {
    if (side==='both') return lowerPair(state,action,plan);
    const id=state.cargo,port=state.at.right;
    if (side!=='right' || !id) fail(action,state.flying?'Lower both handles together with place("both").':'Lift an item with Right before placing it.');
    if (!has(m.ports,port)) fail(action,'Carry the '+id+' over a destination first.');
    placementCheck(state,id,port,action);
    const tip=landingPosition(state,port);
    plan.step(385,{},{right:{...state.poses.right,tip}});
    const delivered={...state.delivered,[id]:port};
    const done=keys(delivered).length===m.deliveries && !m.carrier;
    plan.step(215,{delivered,cargo:null},{right:openAt(tip)});
    plan.step(300,{},{right:openAt(above(tip))});
    if (done) {
      plan.step(215,{braced:false},{left:openAt(state.poses.left.tip)});
      plan.step(315,{},{left:openAt(above(state.poses.left.tip))});
      plan.step(300,{at:{left:null,right:null}},{left:home('left'),right:home('right')});
    }
    return plan.result('Seat '+id+' in '+port+(done?' and release the brace':''));
  }
  fail(action,'Choose a reef command from the guide.');
}

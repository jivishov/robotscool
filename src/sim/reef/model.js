import { tr } from '../../i18n/index.js';
import { ProgramError, iterateWorkcellProgram } from '../../learning/suturing-python.js';
import { reading, displayReading, handle, landingPosition } from './sites.js';
import { home, openAt, above, paired, trajectory } from './motion.js';

const signatures=new Map([['read',1],['move',2],['grip',1],['lift',[1,2]],['place',1]]);
export function reefProgram(source,onDecision) {
  return iterateWorkcellProgram(source,signatures,tr('Use read, move, grip, lift or place. See the command guide for examples.'),onDecision);
}
const sides=['left','right'];
const keys=Object.keys;
const cap=word=>sides.includes(word) ? tr(word === 'left' ? 'Left' : 'Right') :
  (tr(word) === word ? word[0].toUpperCase()+word.slice(1) : tr(word));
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
  if (!has(state.log,name)) fail(action,tr('Take a reading first with read("{name}").', {name}));
  return state.log[name];
}

function pickupCheck(state,id,action) {
  const {mission}=state;
  if (!state.braced) fail(action,tr('The station can slide. Hold the {part} with Left before lifting.', {part: mission.brace?.name ?? 'handle'}));
  const missing=missingReadings(state);
  if (['reef-power','reef-plume','reef-return'].includes(mission.id)) {
    const needed=missing.filter(key=>key!==mission.clearance);
    if (needed.length) fail(action,tr('Compare the sensors before you pick. Still missing {sites}.', {sites: needed.join(' ' + tr('and') + ' ')}));
  }
  if (mission.id==='reef-power' && state.log[id]<12)
    fail(action,tr('{site} reads {reading}. The buoy needs at least 12 V. Compare the two cells.', {site: cap(id), reading: displayReading(state,id)}));
  if (mission.id==='reef-plume' && state.log[id]<=8)
    fail(action,tr('{site} reads {reading}. Look for the cloudy sample above 8 NTU.', {site: cap(id), reading: displayReading(state,id)}));
  if (mission.id==='reef-return' && state.log[id]>=40)
    fail(action,tr('The {id} pod reads {reading}. Use the dry one below 40% relative humidity.', {id, reading: displayReading(state,id)}));
  if (mission.id==='reef-filter') {
    access(state,'intake',action);
    if (id==='spare' && !state.delivered.screen) fail(action,tr('The intake is occupied. Move the clogged screen to the tray first.'));
  }
  if (mission.id==='reef-sort') access(state,id,action);
}

function placementCheck(state,id,port,action) {
  const {mission}=state;
  if (mission.id==='reef-light') {
    if (missingReadings(state).length) fail(action,tr('Compare all three light readings before setting down the tile.'));
    if (state.log[port]<80 || state.log[port]>140) {
      fail(action,tr('{site} measures {reading}. For this tile, choose a spot between 80 and 140, including both ends.', {site: cap(port), reading: state.log[port]}));
    }
  }
  if (mission.id==='reef-filter' && (id==='screen' ? port!=='tray' : port!=='intake'))
    fail(action,tr('The clogged screen belongs in the tray. The spare fits the intake.'));
  if (mission.id==='reef-sort' && (state.log[id]>=50)!==(port==='heavy'))
    fail(action,tr('The {id} weighs {reading}. Items at exactly 50 g go to heavy too. Check your comparison.', {id, reading: displayReading(state,id)}));
}

function liftPair(state,action,plan) {
  const {mission:m,at}=state;
  if (!m.carrier) fail(action,tr('This station needs a steady Left. Use Right to lift the item.'));
  if (state.flying) fail(action,tr('The load is already clear. Carry it with move("both", ...).'));
  if (deliveryCount(state)!==m.deliveries) fail(action,tr('Pack the dry pod into the socket before you lift the case.'));
  if (!state.braced || at.right!=='handle') fail(action,tr('Grip the left handle and line up Right at its handle before lifting together.'));
  if (missingReadings(state).length) fail(action,tr('Read {sites} before the lift.', {sites: missingReadings(state).join(' ' + tr('and') + ' ')}));
  const height=action.args[1] ?? (m.clearance?null:83);
  if (!Number.isFinite(height)) fail(action,tr('Give the clearance in millimeters, for example lift("both", 90).'));
  if (m.clearance && height<state.log[m.clearance]+20)
    fail(action,tr('The ridge is {height} mm high. Add 20 mm so the load clears it.', {height: state.log[m.clearance]}));
  if (height<65 || height>130) fail(action,tr('The hoist can carry the load at 65 to 130 mm above the deck.'));
  const center=above(state.center,55+height);
  plan.step(255,{},paired(m.carrier,state.center));
  plan.step(595,{center,flying:true},paired(m.carrier,center));
  return plan.result(tr('Lift both ends · {height} mm of clearance', {height}));
}

function carry(state,action,port,plan) {
  const {mission:m}=state;
  if (!state.flying) fail(action,tr('Line up each tool at its handle, then lift the load with both.'));
  if (!has(m.carrier.sites,port)) fail(action,tr('Choose a landing site from {sites}.', {sites: keys(m.carrier.sites).join(', ')}));
  const center=above(m.carrier.sites[port],state.center[1]);
  plan.step(720,{center,at:{left:port,right:port}},paired(m.carrier,center));
  return plan.result(tr('Keep both ends level over {port}', {port}));
}

function lowerPair(state,action,plan) {
  const {mission:m,at}=state;
  const port=at.right;
  if (!state.flying || !has(m.carrier.sites,port)) fail(action,tr('Move the lifted load to a landing site with both tools first.'));
  if (m.id==='reef-sound' && state.log[port]>5)
    fail(action,tr('{site} slopes {reading}. Above 5° the recorder might tip. Check the other site.', {site: cap(port), reading: displayReading(state,port)}));
  const center=m.carrier.sites[port];
  const closed=paired(m.carrier,center);
  plan.step(550,{center},closed);
  plan.step(240,{flying:false,landed:true,braced:false},Object.fromEntries(sides.map(s=>[s,openAt(closed[s].tip)])));
  plan.step(285,{},Object.fromEntries(sides.map(s=>[s,openAt(above(closed[s].tip))])));
  plan.step(400,{at:{left:null,right:null}},{left:home('left'),right:home('right')});
  return plan.result(tr('Set the {item} down at {port} and release both grips', {item: tr(m.carrier.kind), port}));
}

function approach(state,action) {
  const [side,target]=action.args;
  const {mission:m}=state;
  if (!sides.includes(side)) fail(action,tr('Use "left" or "right" for each approach.'));
  if (state.flying) fail(action,tr('One end would tip down. Move the suspended load with "both".'));
  if (side==='left') {
    if (state.braced) fail(action,tr('Left is supporting the station. Keep it still and work with Right.'));
    const name=m.brace?.name ?? 'handle';
    if (target!==name) fail(action,tr('Left steadies the {name}. Try move("left", "{name}").', {name}));
    return openAt(above(m.brace?.point ?? handle(m.carrier,side)));
  }
  if (state.cargo) {
    if (!has(m.ports,target)) fail(action,tr('Carry the {item} to {ports}.', {item: state.cargo, ports: keys(m.ports).join(' ' + tr('or') + ' ')}));
    return {...state.poses.right,tip:above(landingPosition(state,target),163)};
  }
  if (target==='handle' && m.carrier) return openAt(above(handle(m.carrier,side)));
  if (!has(m.items,target)) {
    const allowed=keys(m.items).filter(id=>!state.delivered[id]);
    if (m.carrier) allowed.push('handle');
    fail(action,tr('Right is empty. Move it to {sites}.', {sites: allowed.join(', ')}));
  }
  if (state.delivered[target]) fail(action,tr('You already placed the {item}. Look for the next item.', {item: target}));
  if (m.deliveries===deliveryCount(state)) fail(action,tr('Everything is packed. Move Right to the handle.'));
  return openAt(above(state.positions[target]));
}

export function reefCommand(state,action) {
  const {mission:m}=state;
  const plan=trajectory(state);
  const {kind,args=[]}=action;
  const [side,site]=args;
  if (kind==='read') {
    if (!has(m.sensors,side)) fail(action,tr('Choose a sensor from {sensors}.', {sensors: keys(m.sensors).join(', ')}));
    const value=reading(state,side);
    const log={...state.log,[side]:value};
    const verified=state.verified || (side===m.verify && (side==='intake'?value>=5:value===100));
    plan.step(360,{log,focus:side,logCount:state.logCount+1,verified});
    return plan.result(cap(side)+' · '+displayReading({...state,log},side),value);
  }
  if (complete(state) || state.landed || (!m.carrier && deliveryCount(state)===m.deliveries))
    fail(action,m.verify && !state.verified ? tr('Check your repair with read("{sensor}").', {sensor: m.verify}):tr('All equipment is in place. Remove the extra movement.'));
  if (kind==='move' || kind==='parallel') {
    const moves=kind==='parallel'?action.moves:[action];
    if (kind==='move' && side==='both') return carry(state,action,site,plan);
    if (kind==='parallel' && !sides.every(s=>moves.some(part=>part.args[0]===s)))
      fail(action,tr('Use one move for Left and one for Right.'));
    const at={...state.at},hands={};
    for (const move of moves) {
      const [arm,name]=move.args;
      const hand=approach(state,move);
      hands[arm]=hand;
      at[arm]=name;
    }
    plan.step(440,{at},hands);
    return plan.result(moves.map(move=>tr('{arm} to {site}', {arm: cap(move.args[0]), site: move.args[1]})).join(' + '));
  }
  if (kind==='grip') {
    const name=m.brace?.name ?? 'handle';
    if (side!=='left' || state.at.left!==name || state.braced)
      fail(action,tr('Move Left to the {name} and grip it once. Right closes when you use lift.', {name}));
    const point=m.brace?.point ?? handle(m.carrier,'left');
    plan.step(320,{}, {left:openAt(point)});
    plan.step(230,{braced:true},{left:{tip:point,gap:.125,holding:name}});
    return plan.result(tr('Left holds the {name}', {name}));
  }
  if (kind==='lift') {
    if (side==='both') return liftPair(state,action,plan);
    if (m.carrier && m.deliveries===deliveryCount(state)) fail(action,tr('One tool cannot hold this load level. Lift with "both".'));
    if (side!=='right' || args.length!==1) fail(action,tr('Use lift("right") to pick up a small item.'));
    if (state.cargo) fail(action,tr('Right already holds the {item}. Move to its destination.', {item: state.cargo}));
    const id=state.at.right;
    if (!has(m.items,id)) fail(action,tr('Line up Right over an item before lifting it.'));
    pickupCheck(state,id,action);
    const tip=state.positions[id];
    const closed={tip,gap:.103,holding:id};
    plan.step(360,{},{right:openAt(tip)});
    plan.step(220,{cargo:id},{right:closed});
    plan.step(430,{},{right:{...closed,tip:above(tip,163)}});
    return plan.result(tr('Lift the {item} by its cap', {item: id}));
  }
  if (kind==='place') {
    if (side==='both') return lowerPair(state,action,plan);
    const id=state.cargo,port=state.at.right;
    if (side!=='right' || !id) fail(action,state.flying?tr('Lower both handles together with place("both").'):tr('Lift an item with Right before placing it.'));
    if (!has(m.ports,port)) fail(action,tr('Carry the {item} over a destination first.', {item: id}));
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
    return plan.result(tr(done ? 'Seat {item} in {port} and release the brace' : 'Seat {item} in {port}', {item:id, port}));
  }
  fail(action,tr('Choose a reef command from the guide.'));
}

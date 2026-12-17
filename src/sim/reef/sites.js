import { decimal, tr } from '../../i18n/index.js';
// The deck frame is Y up in millimetres. Each position is the center of
// a grooved lifting cap. Scenarios A and B use different simulated survey
// data, with the same instruments, placement rules and program interface.
const sensor=(unit,a,b)=>({unit,values:[a,b]});
const item=(kind,x,z,color)=>({kind,point:[x,55,z],color});
const brace=(name,point=[-142,61,0])=>({name,point});
const carrier=(kind,sites,half=91)=>({kind,sites,half,origin:[0,55,69]});
const frontPair=(kind)=>({
  blue:item(kind,28,65,0x318be6), gold:item(kind,131,65,0xffad19),
});

export const surveys = [
  {
    id:'reef-power', name:tr('Wake the buoy'), measure:tr('Voltage'), rule:tr('At least 12 V'),
    sensors:{blue:sensor('V',10.8,12.7),gold:sensor('V',12.5,11.3)},
    brace:brace('rail',[-140,62,-33]), items:frontPair('cell'),
    ports:{socket:[-34,55,-33]},
    deliveries:1,
  },
  {
    id:'reef-plume', name:tr('Trace the plume'), measure:tr('Turbidity'), rule:tr('Above 8 NTU'),
    sensors:{pier:sensor('NTU',3,11),inlet:sensor('NTU',14,6),reef:sensor('NTU',2,3)},
    brace:brace('lid',[-142,67,-39]),
    items:{pier:item('vial',-14,64,0x55bee4),inlet:item('vial',69,64,0xff8e4d),reef:item('vial',152,64,0x69deac)},
    ports:{cooler:[-41,55,-39]},
    deliveries:1,
  },
  {
    id:'reef-net', name:tr('Ghost gear'), measure:tr('Obstacle'), rule:tr('Height + 20 mm'),
    sensors:{ridge:sensor('mm',74,91)},
    carrier:carrier('net',{bin:[0,55,-71]}),
    clearance:'ridge',
  },
  {
    id:'reef-light', name:tr('Find the light'), measure:tr('Light · PAR'), rule:tr('80 to 140 inclusive'),
    sensors:{west:sensor('',61,167),arch:sensor('',178,80),east:sensor('',121,55)},
    brace:brace('rack',[-158,56,-49]),
    items:{tile:item('tile',73,61,0xff7650)},
    ports:{west:[-56,55,-49],arch:[41,55,-49],east:[138,55,-49]},
    deliveries:1,
  },
  {
    id:'reef-filter', name:tr('Restore flow'), measure:tr('Flow'), rule:tr('Verify ≥ 5 L/min'),
    sensors:{intake:sensor(tr('L/min'),1.4,2.3)},
    brace:brace('gate',[-151,67,-40]),
    items:{screen:item('screen',-39,-40,0xe18045),spare:item('screen',130,55,0x8fdbbf)},
    ports:{tray:[104,55,-55],intake:[-39,55,-40]},
    deliveries:2, verify:'intake',
  },
  {
    id:'reef-sort', name:tr('Sort the drift'), measure:tr('Mass'), rule:tr('Heavy if ≥ 50 g'),
    sensors:{cap:sensor(tr('g'),12,25),loop:sensor(tr('g'),50,38),float:sensor(tr('g'),41,50)},
    brace:brace('rail',[-157,61,-44]),
    items:{cap:item('cap',-23,67,0xfadd57),loop:item('loop',67,67,0x2caaa7),float:item('float',157,67,0xff6c3e)},
    ports:{light:[-39,55,-46],heavy:[96,55,-46]},
    deliveries:3,
  },
  {
    id:'reef-sound', name:tr('Listen to the reef'), measure:tr('Slope'), rule:tr('At most 5°'),
    sensors:{west:sensor('°',4,11),east:sensor('°',9,5)},
    carrier:carrier('recorder',{west:[-63,55,-59],east:[63,55,-59]},92),
  },
  {
    id:'reef-return', name:tr('Bring it home'), measure:tr('Recovery'), rule:tr('Dry pod · ridge + 20 mm'),
    sensors:{blue:sensor(tr('% RH'),26,73),gold:sensor(tr('% RH'),81,35),ridge:sensor('mm',82,95),dock:sensor('%',0,0)},
    items:{blue:item('pod',62,-75,0x318be6),gold:item('pod',151,-75,0xf4b426)},
    ports:{socket:[0,65,69]},
    carrier:carrier('case',{dock:[-80,55,-65]},88),
    clearance:'ridge', deliveries:1,verify:'dock',
  },
].map((item,index)=>({chapter:index+1,world:'reef',items:{},ports:{},deliveries:0,...item}));

export const surveyFor = id=>surveys.find(item=>item.id===id);

export function reading(state,key) {
  const {mission,variant}=state;
  if (!Object.hasOwn(mission.sensors,key)) return;
  if (key==='intake' && state.delivered.spare==='intake') return [5.6,6.1][variant];
  if (key==='dock' && state.landed) return 100;
  return mission.sensors[key].values[variant];
}

export function displayReading(state,key) {
  const {unit}=state.mission.sensors[key];
  const measured=state.log[key];
  return measured===undefined?'—':decimal(measured, Number.isInteger(measured) ? 0 : 1) + (!unit || unit==='%' || unit==='°' ? '' : ' ') + unit;
}

// Locate a physical sensor without revealing a value before a read.
// The pod and cell labels follow the item after it is picked up.
export function sensorMarker(state,site) {
  const {mission}=state;
  if (!Object.hasOwn(mission.sensors,site)) return null;
  let target;
  if (site==='ridge') target=[-123,17+reading(state,site),0];
  else if (Object.hasOwn(state.positions,site)) target=state.positions[site];
  else target=mission.ports[site] ?? mission.carrier?.sites[site];
  const measured=Object.hasOwn(state.log,site);
  const label=measured ? tr(site)+' · '+displayReading(state,site) : 'read("'+site+'")';
  return {arm:'sensor',target,label};
}

export const handle=(carrier,side,center=carrier.origin)=>
  [center[0]+(side==='left'?-carrier.half:carrier.half),center[1],center[2]];

export function landingPosition(state,port) {
  const [x,y,z]=state.mission.ports[port];
  if (state.mission.id!=='reef-sort') return [x,y,z];
  const count=Object.values(state.delivered).filter(dest=>dest===port).length;
  return [x+(count?26:-26),y,z];
}

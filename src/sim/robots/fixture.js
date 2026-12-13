import * as T from 'three';
import { group, box, cylinder, black, steel, rubber, material, decal } from '../openarm/model.js';

const alloy = material(0x8096a4,.67,.31);
const carbon = material(0x273948,.33,.36);
const stripe = material(0xfba231,.35,.32);

// A powered, three-axis slide can support one end of a workpiece on a
// single-arm bench. X telescopes, Y runs on rails and Z sets the carriage
// height. The axis names here use metres and the same Z-up frame as MuJoCo.
export function makeRailClamp(parent, {x=-.253, centre=0, span=.33, floor=0, fine=false, pad=false, color=0xff8041}={}) {
  const assembly=group(parent);
  assembly.name='Powered rail clamp';
  assembly.userData.layer='arm';
  const mm=group(assembly);
  mm.scale.setScalar(.001);
  const accent=material(color,.25,.38);
  const rail=group(mm,1000*x,1000*centre,0);
  const travel=1000*span, baseZ=1000*floor;
  box(rail,carbon,53,travel+27,10-baseZ,0,0,(10+baseZ)/2,3);
  box(rail,alloy,48,travel+20,5,0,0,12,2);
  box(rail,rubber,9,travel,4,0,0,15);
  for (const side of [-1,1]) {
    cylinder(rail,steel,3.8,travel,side*15,0,19,18);
    box(rail,black,53,14,20,0,side*(travel/2+5),16,3);
    for (const dx of [-18,18]) cylinder(rail,alloy,3.5,2,dx,side*(travel/2+5),26,6).rotation.x=Math.PI/2;
  }
  const sled=group(mm,x*1000,0,0);
  box(sled,black,62,68,16,0,0,24,5);
  box(sled,accent,57,64,8,0,0,35,3);
  box(sled,carbon,36,44,73,0,0,74,4);
  box(sled,steel,38,46,5,0,0,111,2);
  box(sled,black,35,4,28,0,-23,66,2);
  decal(sled,'L',26,18,'#1b2b38','#ffefd0',0,-25.1,66).rotation.x=Math.PI/2;
  for (const dx of [-11,11]) box(sled,alloy,4,3,45,dx,-22,83,1);
  const riser=box(sled,alloy,27,29,1,0,0,0);
  const beam=group(sled);
  box(beam,carbon,45,49,36,0,0,0,5);
  box(beam,accent,52,53,9,0,0,14,2);
  const runner=box(beam,alloy,1,23,22,0,0,0);
  const track=box(beam,black,1,24,6,0,0,0);
  const stop=group(beam);
  box(stop,carbon,36,34,35,0,0,0,4);
  box(stop,accent,24,36,27,0,0,0,4);
  const socket=group(mm);
  const vertical=(mat,r,h,z,n=24)=> {
    const obj=cylinder(socket,mat,r,h,0,0,z,n);
    obj.rotation.x=Math.PI/2;
    return obj;
  };
  vertical(steel,7,48,65);
  vertical(carbon,14,21,47);
  vertical(stripe,14.5,4,52);
  const fingers=[];
  if (fine) {
    vertical(steel,3,33,24);
    vertical(black,5,5,12);
    if (!pad) for (const side of [-1,1]) {
      const finger=group(socket);
      box(finger,steel,2.7,5,14,0,0,7,1);
      box(finger,rubber,3,4,6,0,0,2);
      fingers.push({side,finger});
    }
  } else {
    const crossbar=box(socket,carbon,88,22,11,0,0,37,3);
    const collar=box(socket,alloy,80,24,4,0,0,39);
    for (const side of [-1,1]) {
      const finger=group(socket);
      box(finger,steel,9,16,40,0,0,17,1.8);
      box(finger,rubber,3,15,23,-side*5,0,3,1);
      box(finger,accent,13,23,9,0,0,29,1.4);
      fingers.push({side,finger});
    }
    crossbar.name='Clamp actuator';
    collar.name='Clamp guide';
  }
  function set(target, opening, yaw=0) {
    const [tx,ty,tz]=target.map(v=>v*1000);
    const length=tx-1000*x, lift=tz+85;
    sled.position.y=ty;
    beam.position.z=lift;
    riser.scale.z=Math.max(0, lift-92);
    riser.position.z=(lift+92)/2;
    for (const bar of [runner,track]) {
      bar.scale.x=Math.abs(length);
      bar.position.x=.5*length;
    }
    stop.position.x=length;
    socket.position.set(tx,ty,tz);
    socket.rotation.z=yaw;
    for(const {side,finger} of fingers) finger.position.x=side*(1000*opening/2+(fine?1.5:6.5));
  }
  return {root:assembly, socket, set};
}

// The Mars, reef and knot stations use millimetres, with Y pointing up.
export function workcellMount(parent) {
  const basis=group(parent);
  basis.rotation.x=-Math.PI/2;
  basis.scale.setScalar(1000);
  return basis;
}
export const workcellPoint=([x,y,z])=>[x/1000,-z/1000,y/1000];
export function workcellClamp(parent) {
  const basis=workcellMount(parent);
  const common={x:-.257,span:.245};
  const large=makeRailClamp(basis,common);
  const small=makeRailClamp(basis,{...common,x:-.208, fine:true});
  return ({tip,gap},fine)=>{
    small.root.visible=fine;
    large.root.visible=!fine;
    const width=fine ? .049*Math.sin(.65*gap) : .182*Math.sin(gap);
    (fine?small:large).set(workcellPoint(tip),width);
  };
}

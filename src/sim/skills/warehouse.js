import { tr } from '../../i18n/index.js';
import * as T from 'three';
import { box, cylinder, decal, group, material, mesh, black, steel, white, rubber, hose } from '../openarm/model.js';
import { crateSize } from './arm.js';

export const orange = material(0xff8527,.16,.34);
export const teal = material(0x0ab49f,.2,.36);
const paint = material(0x29425a,.25,.47);
const alloy = material(0x8a9ea8,.57,.39);
const paper = material(0xf5c788,.02,.6);
const rad = T.MathUtils.degToRad;
// Face the long edge of the bench toward the student. The arm works
// diagonally across it, separating the two stations in the front view.
export const benchHeading = 34;
const angle = rad(benchHeading);

function drum(parent, finish, radius, height, x,y,z, sides=48) {
  const obj = cylinder(parent,finish,radius,height,x,y,z,sides);
  obj.rotation.x=Math.PI/2;
  return obj;
}

function printed(parent,w,h,z,width,paint,x=0) {
  const canvas=document.createElement('canvas');
  canvas.width=width;
  canvas.height=Math.round(h*width/w);
  const c=canvas.getContext('2d');
  c.scale(width/w,width/w);
  c.translate(w/2,h/2);
  paint(c);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  map.anisotropy=8;
  const plane=mesh(parent,new T.PlaneGeometry(w,h),material(0xffffff,.02,.7,{map}),x,0,z);
  plane.castShadow=false;
  return plane;
}

function dial(c, arm) {
  const w=974,h=766;
  c.fillStyle='#174652';
  c.fillRect(-w/2,-h/2,w,h);
  c.lineWidth=1;
  c.strokeStyle='#35616b';
  c.beginPath();
  for (let x=-480;x<=480;x+=30) { c.moveTo(x,-380); c.lineTo(x,380); }
  for (let y=-390;y<=390;y+=30) { c.moveTo(-480,y); c.lineTo(480,y); }
  c.stroke();
  c.lineWidth=2;
  c.strokeStyle='#60939b';
  c.beginPath();
  c.roundRect(-w/2+11,-h/2+11,w-22,h-22,18);
  c.stroke();
  c.save();
  c.translate(-160*Math.cos(angle),-160*Math.sin(angle));
  c.rotate(angle);
  for(let j=0; j<4; j++) {
    c.beginPath();
    c.lineWidth = j===0 ? 3 : 1.6;
    c.strokeStyle = j===0 ? '#aad5cd' : '#407881';
    c.arc(0,0,139+j*57,0,Math.PI*2);
    c.stroke();
  }
  for(let i=-180;i<180;i+=5) {
    c.save();
    c.rotate(rad(i));
    c.fillStyle=i%30===0?'#bde5d5':'#7fb2af';
    c.fillRect(139, -1.1, i%30===0 ? 16 : 8, 2.2);
    c.restore();
  }
  const r=arm.reach.x;
  c.strokeStyle='#8ebfbe';
  c.lineWidth=3;
  c.beginPath(); c.arc(0,0,r,rad(-30),rad(30)); c.stroke();
  for(const deg of [-20,0,20]) {
    c.save();
    c.rotate(rad(-deg));
    const ink=deg===0 ? '#d1e8de' : deg<0 ? '#ffba66' : '#6ee2ce';
    c.strokeStyle=ink;
    c.setLineDash([8,9]);
    c.beginPath(); c.moveTo(160,0); c.lineTo(r-52,0); c.stroke();
    c.setLineDash([]);
    c.translate(r,0);
    c.lineWidth=3;
    c.beginPath(); c.arc(0,0,45,0,2*Math.PI); c.stroke();
    c.fillStyle='#174652';
    c.fill();
    c.fillStyle=ink;
    c.fillRect(-16,-1.5,32,3); c.fillRect(-1.5,-16,3,32);
    // Keep the three labels to the right of their matching targets.
    c.rotate(rad(deg)-angle);
    c.translate(100,0);
    c.textAlign='center'; c.textBaseline='middle';
    c.font='bold 31px sans-serif';
    c.fillText((deg>0?'+':'')+deg+'°',0,0);
    c.restore();
  }
  const grounding=arm.pedestal ? c.createRadialGradient(0,0,78,0,0,152)
    : c.createRadialGradient(-18,0,22,-18,0,72);
  grounding.addColorStop(0,'#041726dd');
  grounding.addColorStop(1,'#04172600');
  c.fillStyle=grounding;
  c.fillRect(-155,-155,310,310);
  c.restore();
  c.fillStyle='#a4d4d0';
  c.font='bold 24px sans-serif';
  c.fillText(arm.label,-296,328);
  c.fillStyle='#ffb251';
  for(let i=0;i<5;i++) c.fillRect(-296+10*i,290,6,6);
}

function wood(c) {
  let n=24514;
  const random=()=>((n=(1664525*n+1013904223)>>>0)/4294967296);
  c.fillStyle='#e7bd89';
  c.fillRect(-1000,-650,2000,1300);
  for (let j=-650;j<650;j+=100) {
    c.fillStyle=random()>.5?'#9f734c18':'#ffe6bc3c';
    c.fillRect(-1000,j,2000,100);
    c.fillStyle='#84522c32'; c.fillRect(-1000,j,2000,2);
    for(let i=0;i<92;i++) {
      const f=random()*100+j;
      const x=-1300+random()*2150;
      c.strokeStyle=i%3===0?'#90583422':'#ffefcf44';
      c.lineWidth=1+random()*2;
      c.beginPath();c.moveTo(x,f);c.quadraticCurveTo(x+230,f+random()*12,x+500*random()+160,f);c.stroke();
    }
  }
}

function openArmFooting(parent, pedestal) {
  const plate=group(parent);
  plate.rotation.z=angle;
  box(plate,black,185,181,11,0,0,6,5);
  box(plate,alloy,181,177,10,0,0,14,4);
  for(const x of [-72,72]) for (const y of [-70,70]) {
    drum(plate,steel,10,2,x,y,20);
    drum(plate,black,7,5,x,y,22,6);
    drum(plate,alloy,3,1,x,y,25,6);
  }
  drum(plate,rubber,86,12,0,0,24);
  drum(plate,paint,81,52,0,0,53);
  drum(plate,teal,82,9,0,0,70);
  drum(plate,white,75,30,0,0,pedestal-18);
  drum(plate,steel,70,6,0,0,pedestal-3);
  for (let i=0;i<24;i++) {
    const vent=group(plate);
    vent.rotation.z=i*Math.PI/12;
    if (i>2 && i<22) box(vent,rubber,7,3,23,0,-81,47,1);
  }
  box(plate,black,83,12,30,0,-79,47,4);
  decal(plate,'OpenArm',75,24,'#161e2a','#f6f5e8',0,-85.2,47).rotation.x=Math.PI/2;
  for(const x of [-105,-87]) {
    hose(parent,rubber,7,[[x+35,0,48],[x-10,6,45],[x-62,20,9],[x-159,56,8],[x-266,147,8],[x-445,105,8],[x-518,82,8]],48);
    box(parent,black,35,12,17,x+22,0,48,3);
  }
  drum(parent,black,36,9,-626,84,0);
  drum(parent,paint,30,5,-626,84,6);
}

// A shallow warehouse set. Everything is solid geometry, so side and
// top views reveal the same bins, worktop and hardware in perspective.
function room(parent) {
  const wall=material(0x739ca1,.02,.9);
  const trim=material(0x356779,.2,.57);
  const timber=material(0xd5a87c,.1,.63);
  const rack=group(parent,160,690,0);
  box(rack,wall,4300,20,2400,0,210,500);
  for(let i=-8;i<=8;i++) box(rack,trim,4,2,485,i*51,198,130);
  box(rack,trim,4300,24,26,0,190,90);
  for (const side of [-1,1]) {
    const bay=group(rack,side*681,80,0);
    for(const x of [-254,254]) {
      box(bay,trim,21,224,1270,x,0,420,3);
      box(bay,alloy,25,14,1270,x,-111,420,3);
    }
    for(let row=-1;row<4;row++){
      const z=row*237+8;
      box(bay,timber,495,226,25,0,0,z,4);
      box(bay,trim,494,12,33,0,-115,z,2);
      box(bay,white,57,3,21,-3,-122,z,1);
      for(let j=0;j<6;j++) box(bay,paint,3,2,13,j*5-18,-124,z);
      for(const direction of [-1,1]) {
        const parcel=group(bay,115*direction,-2,z+15);
        const h=126+((row+direction+2)%3)*27;
        const coated=(row+direction+2)%3===2;
        box(parcel,coated?paint:timber,203,174,h,0,0,h/2,4);
        if (coated) {
          box(parcel,trim,207,178,17,0,0,h,3);
          box(parcel,black,58,4,14,0,-87,h*.7,2);
        } else {
          box(parcel,paper,40,175,h+1,0,0,h/2,1);
          box(parcel,white,55,4,30,-52,-87,h*.42);
          for(let j=0;j<4;j++) box(parcel,alloy,3,3,20,j*6-68,-89,h*.42);
          box(parcel,alloy,16,3,2,-39,-89,h*.42+6);
        }
      }
    }
  }
  for(let j=-2;j<=2;j++) {
    const window=group(rack,j*160,193,630);
    box(window,material(0xfcf7df,.02,.95,{emissive:0x695b46}),144,15,476,0,0,0);
    box(window,trim,155,20,16,0,-2,10);
  }
  box(rack,white,829,30,20,0,177,386);
  box(rack,white,829,30,20,0,177,987);
  box(rack,trim,840,52,20,0,180,371);
}

export function makeWarehouse(scene, arm) {
  const bench=group(scene,160,0,0);
  bench.rotation.z=angle;
  const parent=group(bench,-160,0,0);
  room(parent);
  box(parent,paint,1930,1250,58,160,0,-72,20);
  box(parent,paper,2000,1300,39,160,0,-27,11);
  printed(parent,2000,1300,-7,1536,wood,160);
  box(parent,rubber,980,772,7,160,0,-3.8,3);
  printed(parent,974,766,0,2048,c=>dial(c,arm),160);
  if (arm.pedestal) openArmFooting(scene,arm.pedestal);
}

const side=crateSize;

function elevator(parent, sign, r, level) {
  const stand=group(parent);
  stand.rotation.z=rad(sign*20);
  const lift=group(stand,r,0,0);
  const band=sign<0 ? orange : teal;
  const ink=sign<0 ? '#ffaf54' : '#6ee2ce';
  const height=level-side/2;
  drum(lift,rubber,45,12,0,0,6);
  drum(lift,steel,41,8,0,0,15);
  drum(lift,paint,36,34,0,0,35);
  drum(lift,band,37,9,0,0,48);
  drum(lift,steel,21,height-74,0,0,(height-74)/2+52);
  for(const x of [-22,22]) drum(lift,paint,6,height-74,x,0,(height-74)/2+52,12);
  drum(lift,band,32,13,0,0,height-21);
  drum(lift,black,34,8,0,0,height-11);
  drum(lift,white,18,7,0,0,height-3.5);
  if(sign>0) {
    const tray=group(lift);
    tray.rotation.z=-Math.PI/4;
    box(tray,paint,64,120,8,0,64,36,3);
    box(tray,teal,56,63,4,0,91,41,2);
  }
  const label=group(lift);
  label.rotation.z=angle-rad(sign*20);
  box(label,paint,72,18,35,0,-20,height*.59,5);
  decal(label,sign<0?tr('IN'):tr('OUT'),61,30,'#273848',ink,0,-29.1,height*.59).rotation.x=Math.PI/2;
  return lift;
}

function carton(parent) {
  const crate=group(parent);
  crate.userData.layer='arm';
  box(crate,orange,side,side,side,0,0,0,3);
  box(crate,paper,11,side+.3,side+.3,0,0,0,2);
  box(crate,black,1,side-4,.6,0,0,side/2+.2);
  box(crate,white,1,14,10,side/2,0,-2);
  return crate;
}

export function makeCargo(parent, {tool,reach,hand,heading}) {
  const r=reach.x, level=reach.z;
  const stations=group(parent);
  const pickup=elevator(stations,-1,r,level);
  const drop=elevator(stations,1,r,level);
  const incoming=carton(pickup);
  const delivered=carton(drop);
  for(const crate of [incoming,delivered]) {
    crate.rotation.z=heading;
    crate.position.z=level;
  }
  const carried=carton(tool);
  // The SO-101 hierarchy stores metres, the factory set stores millimetres.
  carried.scale.setScalar(1 / tool.getWorldScale(new T.Vector3()).x);
  carried.quaternion.copy(hand).invert().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),heading));
  const spare=carton(drop);
  spare.position.set(64,64,43+side/2);
  spare.rotation.z=-.35;
  const stray=carton(stations);
  stray.position.set(r,0,side/2);
  stray.rotation.z=.72;
  return cargo => {
    const changed=stations.visible!==!!cargo;
    stations.visible=!!cargo;
    incoming.visible=!!cargo && cargo.remaining>0 && !cargo.held && !cargo.misplaced;
    carried.visible=!!cargo?.held;
    delivered.visible=!!cargo && cargo.delivered>0 && cargo.remaining===0;
    spare.visible=!!cargo && (cargo.delivered>1 || cargo.delivered===1 && cargo.remaining>0);
    stray.visible=!!cargo?.misplaced;
    return changed;
  };
}

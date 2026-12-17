import { locale, tr } from '../../i18n/index.js';
import * as T from 'three';
import {
  mesh, group, box, cylinder, ring, hose, decal, shadow, material, grain,
  white, steel, orange, rubber, black, gold,
} from '../openarm/model.js';
import { floorLevel } from '../openarm/kinematics.js';
import { reading } from './sites.js';
import { complete } from './model.js';

// The orange lifting pins and the blue transport sockets have the same
// sizes in every scene. Y is up. All dimensions are in millimetres.
const dark=material(0x102c39,.48,.34), teal=material(0x138e97,.34,.28);
const safety=material(0xffb320,.27,.32), ivory=material(0xe4efe4,.28,.42);
const green=material(0x54ffd3,.08,.17,{emissive:0x0b9672});
const amber=material(0xffbc43,.16,.25,{emissive:0xc4510d});
const graphite=material(0x405867,.43,.39);

function bolt(parent,x,y,z,r=2.8) {
  cylinder(parent,steel,r,1.7,x,y,z,6);
  cylinder(parent,dark,r*.46,1,x,y+.8,z,6);
}
function print(parent,label,x,y,z,w,h=14,color='#152f41') {
  decal(parent,tr(label).toLocaleUpperCase(locale),w,h,color,'#ffffe8',x,y,z).rotation.x=-Math.PI/2;
}
function pin(parent,x,y,z,mat=safety,large=false) {
  const lug=group(parent,x,y,z);
  const r=large?11.3:9.4;
  cylinder(lug,steel,r*.75,19,0,-18,0,20);
  cylinder(lug,mat,r,25,0,0,0,24);
  for (const h of [-9,-4,1,6,11]) ring(lug,rubber,r-.5,.83,0,h,0);
  cylinder(lug,steel,r+1,3.2,0,14,0,24);
  cylinder(lug,mat,r-1,2.1,0,16,0,24);
  bolt(lug,0,17.5,0,3.6);
}

function base(root,m,chapter,elevated) {
  const deck=group(root);
  const coating=material(0x214e61,.32,.49,{bumpMap:grain(4),bumpScale:.16});
  shadow(deck,573,348,0,7,.46);
  box(deck,black,405,7,252,0,5,0,3);
  box(deck,graphite,411,9,256,0,10,0,4);
  box(deck,coating,401,4,249,0,15,0,2);
  for (let x=-182;x<=182;x+=13) {
    box(deck,graphite,1.5,.6,x%2===0?8:4,x,17.2,-114);
    if (Math.abs(x)>82) box(deck,steel,1.6,.7,x%2===0?9:5,x,17.2,114);
  }
  for (const side of [-1,1]) {
    box(deck,steel,8,14,235,side*199,19,0,3);
    box(deck,safety,10,7,115,side*199,25,0,2);
    for (const z of [-1,1]) {
      box(deck,dark,28,18,45,side*196,13,z*105,5);
      box(deck,safety,25,7,41,side*196,24,z*105,2.8);
      for (const n of [-12,12]) bolt(deck,side*196,28,z*105+n,3.6);
    }
    for (const z of [-70,70]) cylinder(deck,black,14,8,side*184,4,z);
    for (const x of [105,119,133,147,161])
      box(deck,steel,8,4,3,side*x,11,128);
  }
  for (const sign of [-1,1]) {
    // Recessed ventilation slots and a rubber shoe on each runner.
    box(deck,rubber,22,5,247,sign*169,2.5,0,2);
    box(deck,dark,78,7,3,sign*64,9,128,1);
    for (let x=30;x<103;x+=6) box(deck,graphite,2.5,6,2,sign*x,9,130);
  }
  box(deck,dark,158,3,18,0,18,116,1.5);
  print(deck,tr('Beacon')+'   /   R0'+chapter,0,19.6,116,113,14);
  for (const x of [-71,71]) bolt(deck,x,20,116);
  // Cable trunk and pressure-resistant beacon. Geometric connectors give
  // the left hand a visible load path into the rack.
  const bx=-176,bz=-91;
  cylinder(deck,dark,18,13,bx,23,bz);
  cylinder(deck,safety,15,44,bx,48,bz);
  for (const h of [33,62,68]) ring(deck,rubber,15,1.9,bx,h,bz);
  cylinder(deck,steel,13,7,bx,73,bz);
  cylinder(deck,dark,12,17,bx,84,bz);
  const lamp=cylinder(deck,amber,12.6,12,bx,85,bz);
  cylinder(deck,dark,13.6,4,bx,93,bz);
  cylinder(deck,steel,4,7,bx,98,bz);
  cylinder(deck,dark,1.75,32,bx,116,bz);
  cylinder(deck,orange,2.25,9,bx,131,bz);
  hose(deck,rubber,3.1,[[bx,34,bz],[bx+25,24,bz-7],[-112,21,-103],[-81,23,-89],[-72,19,-66]],16);
  hose(deck,safety,1.65,[[bx,37,bz],[bx+22,27,bz-10],[-105,21,-107],[-76,21,-90],[-66,20,-69]],16);
  // Drop the lines over the raised bench lip. The compact setups
  // sit on the sand so their cables trail behind the carriage instead.
  if (elevated) {
    for (const [mat,r,dx] of [[dark,5.2,0],[orange,2.5,12]]) {
      hose(deck,mat,r,[[-154+dx,13,-125],[-154+dx,13,-143],[-161+dx,r,-177],
        [-162+dx,r,-202],[-163+dx,-3,-221],[-164+dx,-22,-230],[-171+dx,-275,-223],
        [-205+dx,floorLevel+45,-242],[-247+dx,floorLevel+10,-273],[-362+dx,floorLevel+r,-295],
        [-623,floorLevel+r,-272+dx],[-1800,floorLevel+r,-290+dx]],96);
    }
  } else {
    hose(deck,dark,5.2,[[-154,13,-125],[-154,13,-143],[-173,6,-161],[-223,5.2,-163],
      [-306,5.2,-155],[-470,5.2,-176],[-740,5.2,-109],[-1200,5.2,-156]],64);
    hose(deck,orange,2.5,[[-142,12,-125],[-143,8,-150],[-172,3,-172],[-223,2.5,-174],
      [-306,2.5,-166],[-470,2.5,-187],[-740,2.5,-120],[-1200,2.5,-167]],64);
  }
  for (let i=0;i<4;i++) cylinder(deck,i===3?graphite:steel,7.6,7,-154,13,-126-5*i,12).rotation.x=Math.PI/2;
  if (m.brace) {
    const {point:[x,y,z],name}=m.brace;
    box(deck,dark,48,12,50,x,23,z,5);
    box(deck,teal,41,6,46,x,31,z,2.7);
    for(const dx of [-14,14]) bolt(deck,x+dx,35,z);
    box(deck,steel,Math.abs(x),7,11,x/2,21,z,3);
    pin(deck,x,y,z,orange,true);
    print(deck,name,x,17.4,z+40,62,17,'#793a20');
  }
  return lamp;
}

function landing(root,name,[x,,z],m) {
  const dock=group(root,x,17.3,z);
  if (m.id==='reef-sort' || m.id==='reef-sound') {
    const width=m.id==='reef-sort'?108:112;
    box(dock,name==='heavy'?safety:teal,width,5,68,0,2.5,0,2);
    box(dock,dark,width-7,2,61,0,4.5,0);
    for (const sign of [-1,1]) {
      box(dock,steel,width,10,4,0,6,sign*31,1.5);
      if (m.id==='reef-sort') ring(dock,ivory,23,1.2,sign*26,5.6,0);
    }
  } else {
    cylinder(dock,black,34,5,0,2.5,0);
    cylinder(dock,steel,33,2,0,6,0);
    cylinder(dock,dark,30,1.4,0,7,0);
    ring(dock,name==='tray'?orange:teal,31,3,0,9,0);
    ring(dock,white,23,1,0,8,0);
    for (let i=0;i<4;i++) {
      const stripe=group(dock);
      stripe.rotation.y=i*Math.PI/2;
      box(stripe,safety,5,2,11,0,8.7,23);
    }
    for (const x of [-9,9]) cylinder(dock,gold,3,3,x,9,0,12);
  }
  print(dock,name,0,.3,43,Math.max(53,name.length*11),15,'#11666f');
  if (m.id==='reef-filter' && name==='intake') print(dock,'screen',0,.3,-43,60,15);
}

function smallLoad(parent,name,item) {
  const [x,y,z]=item.point;
  const root=group(parent,x,y,z);
  const mat=material(item.color,.26,.31);
  if (name!=='screen') {
    cylinder(parent,graphite,25,5,x,19.5,z);
    ring(parent,steel,24,1.6,x,22,z);
    print(parent,name,x,17.65,z+32,Math.max(39,10*name.length),15);
  }
  pin(root,0,0,0,mat);
  const body=group(root,0,-23,0);
  if (item.kind==='screen') {
    cylinder(body,steel,21,18,0,0,0);
    for(let a=0;a<20;a++) {
      const fin=group(body);
      fin.rotation.y=a*Math.PI/10;
      box(fin,name==='screen'?mat:dark,3,14,3,0,0,21);
    }
    for (const h of [-9,9]) ring(body,mat,21,2.2,0,h,0);
    if (name==='screen') for (let i=0;i<12;i++) {
      const rock=mesh(body,new T.IcosahedronGeometry(3,0),i%2?orange:graphite,13*Math.cos(i*2),7,13*Math.sin(i*2));
      rock.rotation.x=i;
    }
  } else if(item.kind==='tile') {
    box(body,white,57,8,36,0,-4,0,3);
    box(body,teal,53,6,34,0,1,0,2);
    for (const sign of [-1,1]) {
      const branch=group(body,sign*20,0,3);
      hose(branch,mat,3.6,[[0,0,0],[0,8,2],[sign*4,15,1],[sign*3,20,3]],9);
      hose(branch,mat,2.4,[[0,10,2],[-sign*6,14,2],[-sign*5,19,1]],7);
    }
  } else if (['cap','loop','float'].includes(item.kind)) {
    cylinder(body,steel,16,4,0,7,0);
    if (item.kind==='loop') {
      for (let i=-2;i<3;i++) ring(body,mat,18,2.5,0,i*3.8,0);
      for (const sign of [-1,1]) box(body,safety,7,22,6,sign*17,0,0,2);
    } else if (item.kind==='float') {
      mesh(body,new T.SphereGeometry(18,20,14),mat).scale.y=.66;
      ring(body,white,17.8,2.5,0,0,0);
    } else {
      cylinder(body,mat,17,15,0,-2,0,16);
      ring(body,steel,16,1.6,0,4,0);
    }
  } else {
    const vial=item.kind==='vial';
    const r=vial?15:20;
    cylinder(body,mat,r,21,0,0,0);
    cylinder(body,vial?ivory:dark,r+.4,vial?8:6,0,-1,0);
    ring(body,steel,r,1.5,0,10,0);
    ring(body,rubber,r,1.5,0,-10,0);
    if (!vial) for (const sign of [-1,1]) {
      cylinder(body,gold,3,4,sign*14,11,0,16);
      box(body,white,2,12,2,sign*10,0,17);
    }
  }
  return root;
}

function ridge(parent) {
  const root=group(parent,0,17,0);
  const grit=grain(1);
  const stones=[0xb69779,0x967863,0x6a8270,0x958575].map(color=>
    material(color,.015,.92,{bumpMap:grit,bumpScale:.19}));
  // Fractured limestone. Use the same profile in both surveys, scaled
  // against the graduated staff so the visual peak matches the readout.
  for (let i=-5;i<=5;i++) {
    const height=i===0 ? .99 : .53+.19*Math.sin(i*6.94);
    const geometry=new T.IcosahedronGeometry(1,parent.userData.software ? 2 : 5);
    const p=geometry.attributes.position;
    for (let j=0;j<p.count;j++) {
      const x=p.getX(j),y=p.getY(j),z=p.getZ(j);
      const relief=1+.095*Math.sin(x*7+z*5+i)*Math.cos(7*y+i)+.054*Math.cos(13*y+7*z+i);
      p.setXYZ(j,(x*relief+.14*y)*20,Math.max(0,.47+.51*y*relief),z*13*relief);
    }
    geometry.computeBoundingBox();
    geometry.scale(1,height/geometry.boundingBox.max.y,1);
    geometry.computeVertexNormals();
    mesh(root,geometry,stones[(i+5)%4],22*i,0,Math.sin(i)*4);
    for (const sign of [-1,1]) {
      const fragment=mesh(root,new T.IcosahedronGeometry(1,1),stones[(i+9+sign)%4],
        i*22+sign*7,.04,sign*(14+Math.sin(i)*3));
      fragment.scale.set(8+4*Math.cos(i),.068+.035*Math.sin(2*i),5.5);
      fragment.rotation.y=i;
    }
  }
  // Calibrated striped staff beside the ridge. Its cap is the highest point.
  cylinder(root,dark,4.1,1,-123,.5,0,12);
  for (let i=0;i<5;i++) cylinder(root,i%2?black:safety,4.5,.2,-123,.1+i*.2,0,12);
  return root;
}

function largeLoad(parent,carrier) {
  const root=group(parent,...carrier.origin);
  const {half,kind}=carrier;
  for (const sign of [-1,1]) {
    pin(root,half*sign,0,0,sign===1?teal:orange,true);
    box(root,steel,35,8,22,sign*(half-12),-25,0,3);
  }
  if (kind==='net') {
    const rope=material(0x67c4a6,.1,.68);
    // The recovered mesh sags toward the center of the lifting frame.
    const point=(x,z)=>[x,-23-12*Math.cos(x*.018)*Math.cos(z*.047),z];
    for(const sign of [-1,1]) {
      hose(root,rope,3.7,[[-half,-24,0],[-78,-24,sign*28],[0,-26,sign*29],[78,-24,sign*28],[half,-24,0]],16);
      for(let x=-60;x<=60;x+=30) cylinder(root,safety,5.5,12,x,-24,sign*28,12).rotation.z=Math.PI/2;
    }
    for (let n=-6;n<=6;n++) hose(root,rope,1.6,[-28,0,28].map(z=>point(n*12,z)),7);
    for(let n=-2;n<=2;n++) hose(root,rope,1.55,[-78,0,78].map(x=>point(x,n*10)),10);
    for (const dx of [-74,74]) box(root,safety,5,5,56,dx,-23,0,2);
  } else {
    const recorder=kind==='recorder';
    box(root,black,150,9,59,0,-31,0,4);
    box(root,safety,149,21,56,0,-18,0,6);
    box(root,dark,146,5,56,0,-7,0,2.3);
    for (const x of [-62,62]) {
      box(root,steel,8,27,60,x,-17,0,3);
      for (const z of [-19,19]) bolt(root,x,-3,z,3.7);
    }
    if (recorder) {
      cylinder(root,teal,26,13,0,0,0);
      cylinder(root,black,21,28,0,15,0);
      for (let i=0;i<5;i++) ring(root,graphite,21,1.5,0,9+4*i,0);
      cylinder(root,steel,21,5,0,30,0);
      mesh(root,new T.SphereGeometry(17,24,14),dark,0,32,0).scale.y=.77;
      for (let i=0;i<4;i++) box(root,teal,19,4,3,40,-4,-12+i*8,1.4);
      for (let i=0;i<2;i++) cylinder(root,green,3.2,3,-41,-3,-8+i*16,12);
    } else {
      ring(root,teal,27,3,0,-3,0);
      cylinder(root,rubber,23,2,0,-3,0);
      print(root,'socket',0,-1.9,0,48,14);
      for (const x of [-41,41]) for (let i=0;i<4;i++) box(root,steel,12,3,4,x,-4,-15+i*9,1.5);
    }
  }
  return root;
}

export function makeReef(parent,m,elevated) {
  const chapter=m.chapter;
  const lamp=base(parent,m,chapter,elevated);
  const obstacle=m.clearance && ridge(parent);
  const payload=m.carrier && largeLoad(parent,m.carrier);
  const items=Object.entries(m.items).map(([name,item])=>[name,smallLoad(parent,name,item)]);
  for (const [id,point] of Object.entries(m.ports)) {
    if (!m.carrier) landing(parent,id,point,m);
  }
  if (m.carrier) for (const [name,point] of Object.entries(m.carrier.sites)) {
    if (m.id==='reef-sound') landing(parent,name,point,m);
    else {
      const stand=group(parent,point[0],17,point[2]);
      const w=m.id==='reef-net'?226:205;
      box(stand,teal,w,4,74,0,2,0,2);
      box(stand,dark,w-10,4,64,0,3,0,2);
      for (const side of [-1,1]) {
        box(stand,steel,w,9,4,0,6,side*36,1);
        box(stand,safety,7,13,76,side*w/2,7,0,2);
      }
      print(stand,name,0,5.5,0,70,21);
    }
  }
  return state=>{
    lamp.material=complete(state)?green:amber;
    if (obstacle) obstacle.scale.y=reading(state,m.clearance);
    if (payload) payload.position.set(...state.center);
    for (const [name,obj] of items) obj.position.set(...state.positions[name]);
  };
}

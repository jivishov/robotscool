import { tr } from '../../i18n/index.js';
import * as T from 'three';
import { v, mesh, group, box, ring, cylinder, shadow, grain, decal, material, black, white, orange, steel, gold, rubber } from './model.js';
import { sample, station } from './missions.js';

function basalt(parent) {
  const geometry = new T.IcosahedronGeometry(1,29);
  const positions = geometry.attributes.position;
  const p = v(), color = new T.Color(), dust = new T.Color(0x966448), colors = [];
  const {sin,cos} = Math;
  for (let i=0; i<positions.count; i++) {
    p.fromBufferAttribute(positions,i);
    const {x,y,z} = p;
    const ridge = sin(4*x+2*z)*cos(6*y-z) + .4*sin(9*z+5*y)*cos(13*x) + .28*cos(20*y+13*x-8*z);
    const fleck = .5+.5*sin(58*x+33*y)*cos(95*z-53*y);
    // Fracture planes and mineral bands break up the spherical silhouette.
    p.multiplyScalar(1+.094*ridge+.038*fleck);
    p.y=Math.max(-.87,Math.min(.78-.25*x+.14*z,p.y));
    p.x=Math.min(.77+.1*y-.23*z,Math.max(-.94+.29*z,p.x));
    p.z=Math.min(.75-.15*x+.18*y+.04*ridge,p.z);
    positions.setXYZ(i,p.x*35+4*y,p.y*34.4,p.z*28);
    color.set(0x211f23).lerp(dust,.32+.14*ridge+.11*sin(18*x+27*y+ridge)).multiplyScalar(.61+fleck*.72);
    colors.push(color.r,color.g,color.b);
  }
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  return mesh(parent,geometry,material(parent.userData.software?0x765443:0xffffff,.07,.85,{vertexColors:true,bumpMap:grain(2),bumpScale:.25}));
}

// A raised, knurled lug gives the two pads opposed contact surfaces.
// The bracket sits below the grasp, clear of the closing fingers.
function handle(parent,sign,x,y,z) {
  const lug=group(parent,x,y,z);
  box(lug,black,48,9,22,-sign*18,-31,0,3);
  box(lug,steel,45,5,18,-sign*18,-27,0,2);
  cylinder(lug,steel,7,30,0,-13,0);
  cylinder(lug,orange,10.5,32,0,0,0);
  for (let i=-3;i<=3;i++) ring(lug,rubber,10.3,.65,0,4*i,0);
  cylinder(lug,steel,11.3,3,0,16,0);
  cylinder(lug,orange,9.5,1,0,18,0);
  cylinder(lug,black,4,1,0,18.5,0,6);
  cylinder(lug,steel,2,1,0,19,0,6);
}

export function makeCanister(root) {
  const stone = basalt(root);
  const footprint = shadow(root,86,69,sample.stone[0],sample.stone[2]);
  const can = group(root,sample.opening[0],0,sample.opening[2]);
  shadow(can,150,147,0,0);
  cylinder(can,black,50,9,0,5,0);
  cylinder(can,steel,52,5,0,10,0);
  const casing = new T.CylinderGeometry(47,47,65,64,1,true);
  mesh(can,casing,white,0,44,0);
  // The inside must face inwards even in the single-sided CPU renderer.
  const liner = new T.LatheGeometry([new T.Vector2(42.3,77),new T.Vector2(42.3,12)],64);
  mesh(can,liner,material(0x343233,.7,.44));
  cylinder(can,black,44,4,0,12,0);
  for (const h of [16,20,68,72]) ring(can,h>50?steel:black,47,1.7,0,h,0);
  ring(can,orange,46.5,4,0,76,0);
  ring(can,steel,45,3,0,80,0);
  for (let i=0; i<12; i++) {
    const brace=group(can);
    brace.rotation.y=(i+.5)*Math.PI/6;
    box(brace,steel,3,43,5,0,44,47,1);
    cylinder(brace,black,1.25,1.4,0,83,45,6);
  }
  box(can,black,42,26,6,0,44,47,2);
  decal(can,'SR–01',36,15,'#202328','#ffffff',0,44,50.2);
  box(can,orange,14,2,1,0,34,50);
  handle(root,-1,...sample.handle);
  for (const side of [-1,1]) {
    const stripe = group(can);
    stripe.rotation.y=side*.52;
    box(stripe,orange,9,30,2,0,44,47,1);
    for (let j=0;j<4;j++) box(stripe,black,9,2,2,0,38+4*j,47.3);
  }
  cylinder(can,black,7,55,0,83,-47).rotation.z=Math.PI/2;
  const cap=group(root,...sample.hinge);
  cylinder(cap,white,48,8,0,3,47);
  ring(cap,steel,46,3,0,6,47);
  ring(cap,rubber,43,2.6,0,-2,47);
  cylinder(cap,black,37,3,0,-2,47);
  cylinder(cap,steel,33,3.5,0,-2,47);
  ring(cap,black,28,1.4,0,-4,47);
  cylinder(cap,rubber,25,1,0,-4,47);
  ring(cap,steel,20,.75,0,-4.6,47);
  cylinder(cap,steel,17,1.5,0,-4.3,47);
  for (let i=0;i<8;i++) {
    const angle=i*Math.PI/4;
    cylinder(cap,black,1.65,2,31*Math.cos(angle),-4,47+31*Math.sin(angle),6);
  }
  box(cap,steel,19,6,26,0,4,88,2);
  box(cap,orange,17,14,20,0,sample.tabHeight,sample.tabRadius,3);
  for(let i=-2;i<=2;i++) box(cap,black,15,1,1,0,13,sample.tabRadius+i*3);
  for(const x of [-5,5]) cylinder(cap,rubber,1.6,1,x,7.2,84,6);
  decal(cap,tr('SAMPLE'),54,15,'#161a20','#efefec',0,7.2,45).rotation.x=-Math.PI/2;

  return ({step,poses,stone:position,lid=step===4?1:0})=>{
    cap.rotation.x=-(Math.PI/2)*(1-lid);
    const location=position || (step<2 ? sample.stone : step===2 ? poses.right.tip :
      [sample.drop[0],sample.floor,sample.drop[2]]);
    stone.position.set(...location);
    footprint.material.opacity=.78*Math.max(0,1-(location[1]-sample.stone[1])/47);
    footprint.visible=step<=2 && footprint.material.opacity>0;
  };
}

export function makeSensor(root) {
  const {grip,from,to,offset,height,start}=station;
  const marker=group(root,offset,.3,to);
  ring(marker,gold,78,1.6,0,0,0);
  ring(marker,white,11,1,0,0,0);
  for (const a of [0,Math.PI/2]) box(marker,white,2,1,36,0,0,0).rotation.y=a;
  for (let i=0;i<4;i++) {
    const tick=group(marker);
    tick.rotation.y=i*Math.PI/2;
    box(tick,white,6,1,32,0,1,76);
    box(tick,orange,6,1,10,0,1,94);
  }
  const base=group(root);
  const footprint=shadow(root,225,150,0,from);
  cylinder(base,black,74,9,0,18,0,12);
  cylinder(base,steel,68,9,0,25,0,12);
  // Gold thermal blanket under the retaining bands.
  const foil=gold.clone();
  foil.roughness=.44;
  foil.bumpMap=grain(1);
  foil.bumpScale=.12;
  const blanket=new T.CylinderGeometry(61,61,38,160,16,true);
  const p=blanket.attributes.position;
  for (let i=0;i<p.count;i++) {
    const a=Math.atan2(p.getZ(i),p.getX(i)), h=p.getY(i);
    const r=61+.45*Math.sin(43*a+.25*h)+.26*Math.sin(78*a-.19*h)+.33*Math.cos(33*a+.6*h);
    p.setXYZ(i,r*Math.cos(a),h,r*Math.sin(a));
  }
  blanket.computeVertexNormals();
  mesh(base,blanket,foil,0,45,0);
  cylinder(base,white,63,11,0,66,0);
  ring(base,black,62,2,0,61,0);
  ring(base,orange,62,2,0,69,0);
  cylinder(base,steel,48,5,0,73,0);
  cylinder(base,black,43,5,0,76,0);
  decal(base,'SEIS–02',64,18,'#1b1c21','#fafafa',0,78.6,3).rotation.x=-Math.PI/2;
  const status=material(0x383329,.13,.24);
  cylinder(base,status,5,2,0,79,22);
  for (let i=0;i<16;i++) {
    const bar=group(base);
    bar.rotation.y=i*Math.PI/8;
    box(bar,steel,3,34,4,0,45,61,1);
    cylinder(bar,black,2.1,1.7,0,72,56,6);
  }
  for (const sign of [-1,1]) {
    handle(base,sign,sign*grip,height,0);
    box(base,black,18,36,58,sign*66,43,0,5);
  }
  // Three feet define a stable contact plane even on unlevel ground.
  for (let i=0; i<3; i++) {
    const foot=group(base);
    foot.rotation.y=i*2*Math.PI/3+Math.PI/3;
    cylinder(foot,rubber,11,5,0,2.5,66);
    cylinder(foot,steel,9,3,0,6,66);
    cylinder(foot,black,5,10,0,11,66);
    cylinder(foot,steel,7,2,0,12,66);
  }
  return ({step,poses})=>{
    const placed=step===3;
    if (step===2) {
      const [x,y,z]=poses.left.tip;
      base.position.set(x+grip,y-height,z);
    } else base.position.set(placed?offset:start,0,placed?to:from);
    footprint.position.set(base.position.x,.1,base.position.z);
    footprint.material.opacity=Math.max(0,.75-base.position.y/105);
    footprint.visible=footprint.material.opacity>0;
    status.emissive.set(placed ? 0x21ff75 : 0xff6410);
    status.emissiveIntensity=placed?2.5:1;
    if (root.userData.software) status.color.copy(status.emissive);
    marker.visible=!placed;
  };
}

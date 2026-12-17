import { tr } from '../../i18n/index.js';
import * as T from 'three';
import { v, mesh, group, box, cylinder, shadow, grain, decal, hose, material, black, steel, rubber } from './model.js';
import { padHeight, arc, held, dock, onNeedle } from './needle.js';
import { needlePose } from './motion.js';
import { threadPath } from './strand.js';
import { current } from './missions.js';

function silicone(parent, sign, mat, bites) {
  const geometry = new T.PlaneGeometry(118,178,68,106);
  geometry.rotateX(-Math.PI/2);
  const vertices = geometry.attributes.position;
  const closed = vertices.clone();
  const colors = [];
  const color = new T.Color(), lipColour=new T.Color(0x8e3f3c);
  for (let i=0; i<vertices.count; i++) {
    const z = vertices.getZ(i);
    // Fold the innermost three strips down into the recessed channel.
    const radial = 59+sign*vertices.getX(i);
    const bevel = 3*118/68;
    const wall = Math.max(0,1-radial/bevel);
    const d = Math.max(0,(radial-bevel)*118/(118-bevel));
    const slit = Math.max(0,1-(z/71)**2);
    const lip = (1-d/118)**4*slit;
    const edge = Math.max(0,1-d/6)*slit;
    // A mattress loop distributes tension along its two external strands.
    // A single interrupted stitch only draws together its own neighbourhood.
    const dz = Math.max(0,bites[0].z-z,z-bites.at(-1).z);
    const tension = Math.exp(-((dz/35)**2));
    const ripple = .21*Math.sin(z*.25+d*.3)*lip;
    const indent = Math.max(...bites.map(b=>Math.exp(-(((z-b.z)/5)**2+((d-15)/4)**2))));
    const roll = Math.max(0,1-Math.min(118-d,89-Math.abs(z))/4);
    const x = sign*d + .8*Math.sin(z*.073)*lip;
    const y = padHeight+ripple+2.2*lip-2.5*edge**2-6*wall*slit-1.6*roll**2-.3*indent;
    vertices.setXYZ(i,x+sign*6*lip*(1-wall),y,z);
    const fold = tension*lip*(.42*Math.sin(z*.53+sign*d*.31)-.85+.7*edge)-1.15*indent;
    closed.setXYZ(i,x+sign*(6-5.8*tension)*lip*(1-wall),y+fold,z);
    color.set(0xd38a71).lerp(lipColour,edge*.95+indent*.22);
    color.multiplyScalar(1-.18*roll-.07*(d/118)**3-.045*Math.cos(z*.045+sign*d*.021)-.62*wall*slit);
    colors.push(color.r,color.g,color.b);
  }
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geometry.setAttribute('position',closed);
  geometry.computeVertexNormals();
  geometry.morphAttributes.normal=[geometry.attributes.normal.clone()];
  geometry.setAttribute('position',vertices);
  geometry.morphAttributes.position=[closed];
  geometry.computeVertexNormals();
  const half = mesh(parent,geometry,mat);
  const open = parent.userData.software && vertices.clone();
  let previous=0;
  return amount=>{
    if (amount===previous) return;
    previous=amount;
    // The software renderer reads positions directly, without a morph shader.
    if (open) {
      for (let i=0; i<vertices.array.length; i++) {
        vertices.array[i]=open.array[i]+amount*(closed.array[i]-open.array[i]);
      }
    } else half.morphTargetInfluences[0]=amount;
  };
}

function makeNeedle(parent) {
  const local=held([0,0,0],1,0,0);
  const curve=new T.CatmullRomCurve3(Array.from({length:33},(_,i)=>v(...onNeedle(local,arc*i/32))));
  const geometry=new T.TubeGeometry(curve,64,1.05,12,false);
  const p=geometry.attributes.position;
  const vertex=v();
  for (let i=0; i<=64; i++) {
    const centre=curve.getPointAt(i/64);
    for (let j=0;j<=12;j++) {
      const n=i*13+j;
      vertex.fromBufferAttribute(p,n).lerp(centre,1-Math.min(1,.035+i/12));
      p.setXYZ(n,vertex.x,vertex.y,vertex.z);
    }
  }
  geometry.computeVertexNormals();
  const needle=mesh(parent,geometry,material(0xe8ebef,.93,.17));
  return spec=>{
    needle.position.set(...onNeedle(spec,0));
    needle.rotation.set(spec.roll,spec.yaw,spec.angle,'YXZ');
  };
}

export function makePad(root,mission) {
  const frame = material(0x254153,.4,.3);
  const ink = material(0x12274b,.26,.26);
  const siliconeMat = material(root.userData.software?0xd38a71:0xffffff,.01,.49,{vertexColors:true,bumpMap:grain(1),bumpScale:.115});
  shadow(root,415,292,0,0,.83);
  box(root,rubber,273,8,213,0,4,0,4);
  box(root,steel,272,10,212,0,11,0,5);
  box(root,frame,269,15,209,0,18,0,6);
  const base=material(0xd08163);
  box(root,material(0x702f2e),17,1,146,0,25.5,0);
  for (const side of [-1,1]) box(root,base,109.9,15,177.9,63*side,23.1,0,2).castShadow=false;
  for (const side of [-1,1]) box(root,base,22,12,16,0,24.5,81*side,2).castShadow=false;
  const halves=[-1,1].map(sign=>silicone(root,sign,siliconeMat,mission.bites));
  for (const sign of [-1,1]) {
    for (const end of [-1,1]) {
      cylinder(root,steel,4,2,126*sign,25,96*end);
      cylinder(root,black,1.7,2,126*sign,25.1,96*end,6);
    }
    for(let i=-9;i<=9;i++) box(root,steel,i%5===0?7:3,.5,.68,126*sign,25.5,i*9);
  }
  decal(root,tr('SUTURE  /  TRAINER'),72,10,'#1b313d','#eef6f8',-68,25.6,97).rotation.x=-Math.PI/2;
  const tab=group(root,-46,padHeight,mission.bites[0].z);
  const peach=material(0xc67658,.02,.57);
  box(tab,peach,13,10,8,0,4,0,2);
  for (let i=-2;i<=2;i++) box(tab,peach,1.3,1.8,7,2.5*i,8,0,.6);
  for (const b of mission.bites) {
    for (const mark of [b.entry,b.exit]) cylinder(root,ink,1.95,.9,...mark,24);
  }
  const slot=dock(mission.bites.at(-1).side);
  const rest=group(root,...slot.centre);
  box(rest,steel,70,3,30,0,-2.8,9,2);
  box(rest,frame,67,1.5,28,0,-1.75,9,1);
  const bed=material(0x3d6074,.23,.47);
  box(rest,bed,64,.6,25,0,-1.18,9,.3);
  for (const sign of [-1,1]) {
    box(rest,black,1.5,1,16,sign*30,-.8,9,.4);
    box(rest,steel,.7,1,16,sign*30,-.65,9);
  }
  box(rest,frame,38,1,8,0,-3,-9,1);
  decal(rest,tr('NEEDLE'),34,6,'#1b313d','#eef6f8',0,-2.4,-9).rotation.x=-Math.PI/2;
  const drawNeedle=makeNeedle(root);
  const knot=group(root,mission.knot,35,0);
  hose(knot,ink,1.02,[[-3,0,2],[2,.4,-1],[1,1.6,-2.6],[-1,2,0],[1,1,2],[3,0,-3]]);
  hose(knot,ink,.89,[[0,0,-3],[2,1,0],[0,2.2,1],[-2,1,0],[0,0,-1]]);
  let strand;
  return state=>{
    const done=!current(state);
    tab.scale.y=state.poses.left.holding==='Pad tab' ? .81 : 1;
    const needle=needlePose(state);
    drawNeedle(needle);
    knot.scale.setScalar(done ? 1 : state.tie||0);
    knot.visible=knot.scale.x>0;
    for (const deform of halves) deform(done?1:state.closure||0);
    const points=threadPath(state,needle);
    if (strand) {
      root.remove(strand);
      strand.geometry.dispose();
    }
    strand=hose(root,ink,.91,points,Math.max(48,points.length*5));
  };
}

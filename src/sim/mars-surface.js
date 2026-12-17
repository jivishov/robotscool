import { locale, tr } from '../i18n/index.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { makeStationInstrument } from './science-sites.js';

// The drive corridor is the model's level contact plane. Rocks and relief sit
// outside it. Geometry, station markers and soil use world-space metres.
function rng(seed) {
  return () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
function finish(color, roughness = .87, metalness = .05) {
  return new THREE.MeshStandardMaterial({color, roughness, metalness});
}
function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
  const object = new THREE.Mesh(geometry, material);
  object.position.set(x, y, z);
  object.castShadow = object.receiveShadow = true;
  parent.add(object);
  return object;
}
function soilTexture() {
  const size = 640, c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d'), image = ctx.createImageData(size,size), random = rng(92304);
  const grids = [5, 14, 44, 103].map(n => ({n, values:Float32Array.from({length:n*n}, random)}));
  function noise(grid, x, y) {
    const {n, values} = grid, gx = x*n/size, gy = y*n/size, i = Math.floor(gx), j = Math.floor(gy);
    let u = gx-i, v = gy-j; u=u*u*(3-2*u); v=v*v*(3-2*v);
    const a=values[j*n+i], b=values[j*n+(i+1)%n], d=values[((j+1)%n)*n+i], e=values[((j+1)%n)*n+(i+1)%n];
    return (a+(b-a)*u)*(1-v)+(d+(e-d)*u)*v;
  }
  for(let y=0;y<size;y++) for(let x=0;x<size;x++) {
    const broad=noise(grids[0],x,y), body=noise(grids[1],x,y);
    const ripple=Math.sin((x*7+y*17)*Math.PI*2/size+body*11+broad*16);
    const dust = (broad-.5)*21+(body-.5)*11+(noise(grids[2],x,y)-.5)*10+(noise(grids[3],x,y)-.5)*8+(random()-.5)*19+ripple*1.6;
    const i=(y*size+x)*4;
    image.data[i]=170+dust;image.data[i+1]=113+dust*.88;image.data[i+2]=81+dust*.72;image.data[i+3]=255;
  }
  ctx.putImageData(image,0,0);
  for(let i=0;i<2400;i++) {
    const x=random()*size,y=random()*size,r=.35+random()**3*3;
    ctx.fillStyle='rgba(76,47,40,.24)';ctx.beginPath();ctx.ellipse(x+r*.34,y+r*.4,r*1.15,r*.55,.3,0,7);ctx.fill();
    ctx.fillStyle=random()>.55?'#bc947a':'#99715c';ctx.beginPath();ctx.moveTo(x-r,y);ctx.lineTo(x-r*.35,y-r*.62);ctx.lineTo(x+r*.75,y-r*.42);ctx.lineTo(x+r,y+r*.31);ctx.lineTo(x,y+r*.52);ctx.fill();
  }
  const texture=new THREE.CanvasTexture(c);
  texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(12,12);
  texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;
  return texture;
}
function rockGeometry(random) {
  // Four uneven rings give the stones a chipped, partly buried base and a
  // weathered, flat-sided cap. Neighbouring stones never share a silhouette.
  const points=[],idx=[], n=6+Math.floor(random()*4), outline=Array.from({length:n},()=>.64+random()*.50);
  const heights=Array.from({length:n},()=>.69+random()*.47), lean=(random()-.5)*.8;
  for(let row=0;row<5;row++) for(let j=0;j<n;j++) {
    const a=(j+.055*row)*Math.PI*2/n, r=outline[j]*[.83,1,.89,.59,.28][row]*(.94+random()*.09);
    points.push(Math.cos(a)*r+lean*row/4, Math.sin(a)*r,[-.21,.11,.43,.77,.91][row]*heights[j]);
    if(row<4) {
      const i=row*n+j, k=row*n+(j+1)%n;
      idx.push(i,k,k+n,i,k+n,i+n);
    }
    if(row===4 && j>0 && j<n-1) idx.push(row*n,row*n+j,row*n+j+1);
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(points,3));g.setIndex(idx);
  g.computeVertexNormals();
  const out=g.toNonIndexed();g.dispose();
  const average=out.attributes.normal.array.slice();out.computeVertexNormals();
  const v=out.attributes.position.array, normals=out.attributes.normal.array, uv=[];
  const normal=new THREE.Vector3();
  for(let i=0;i<v.length;i+=3) {
    const nx=Math.abs(normals[i]),ny=Math.abs(normals[i+1]),nz=Math.abs(normals[i+2]);
    const u=nx>nz && nx>ny?v[i+1]:v[i];
    const t=nz>nx && nz>ny?v[i+1]:v[i+2];
    uv.push(.5+u*.39,.5+t*.39);
    normal.set(normals[i]*.30+average[i]*.70,normals[i+1]*.30+average[i+1]*.70,normals[i+2]*.30+average[i+2]*.70).normalize().toArray(normals,i);
  }
  out.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));return out;
}
function placard(label) {
  const c=document.createElement('canvas');c.width=512;c.height=142;
  const ctx=c.getContext('2d');
  ctx.fillStyle='#e7d6b0';ctx.fillRect(0,0,c.width,c.height);
  ctx.fillStyle='#303b40';ctx.fillRect(9,9,494,124);
  ctx.fillStyle='#f7d67b';ctx.fillRect(20,23,16,90);ctx.fillStyle='#fff4d9';
  ctx.font='bold 43px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label.toLocaleUpperCase(locale),265,75,430);
  const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({map});
}
function station() {
  const group=new THREE.Group(), steel=finish('#615d58',.63,.38), pale=finish('#e1dac3',.6,.2), amber=finish('#eaa348');
  const rotor=new THREE.Group();group.add(rotor);
  const ringMat=finish('#eee1bb');
  for(let i=0;i<8;i++){
    const arc=mesh(rotor,new THREE.RingGeometry(.157,.161,8,1,i*Math.PI/4+.08,.50),ringMat,0,0,.0015);arc.castShadow=false;
  }
  const post=new THREE.Group();rotor.add(post);post.position.set(.125,.205,0);
  mesh(post,new THREE.CylinderGeometry(.030,.042,.020,8).rotateX(Math.PI/2),steel,0,0,.01);
  mesh(post,new THREE.CylinderGeometry(.008,.011,.185,10).rotateX(Math.PI/2),pale,0,0,.10);
  for(const z of [.06,.115,.143]) mesh(post,new THREE.CylinderGeometry(.010,.010,.014,12).rotateX(Math.PI/2),amber,0,0,z);
  const plate=mesh(post,new THREE.BoxGeometry(.145,.009,.048),steel,0,-.014,.151);
  const face=mesh(post,new THREE.PlaneGeometry(.14,.044),placard(tr('WHISPER DISH')),0,-.019,.151);
  face.rotation.x=Math.PI/2;
  const sphere=mesh(post,new THREE.SphereGeometry(.011,12,8),amber,0,0,.207);
  let instrument;
  return {group, set(target,chapter){
    group.position.set(target.x,target.y,0);
    rotor.rotation.z=THREE.MathUtils.degToRad(target.heading||0);
    post.position.set(chapter>=6?.408:.125,chapter>=6?.245:.205,0);
    face.material.map.dispose();face.material.dispose();face.material=placard(target.name || tr('Ember Station'));
    plate.receiveShadow=sphere.receiveShadow=true;
    if(instrument){rotor.remove(instrument);instrument.traverse(n=>n.geometry?.dispose());}
    instrument=makeStationInstrument(chapter);instrument.position.set(.141,.285,0);rotor.add(instrument);
  }};
}

export function makeMarsSurface() {
  const root=new THREE.Group(), field=new THREE.Group();root.add(field);
  const soil=finish('#ffffff',.98,0);soil.map=soilTexture();
  soil.transparent=true;soil.userData.distanceFade=true;
  soil.onBeforeCompile=shader=>{
    shader.vertexShader='varying float soilDepth;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nsoilDepth = -mvPosition.z;');
    shader.fragmentShader='varying float soilDepth;\n'+shader.fragmentShader.replace('#include <alphamap_fragment>','#include <alphamap_fragment>\ndiffuseColor.a *= 1.0-smoothstep(1.35,3.90,soilDepth);');
  };
  const ground=mesh(field,new THREE.PlaneGeometry(10,10,36,36),soil,0,0,-.0006);
  ground.castShadow=false;
  const mark=station();root.add(mark.group);
  const rockColors=['#8e7f71','#ae9b87','#92847b','#b49d81','#987e6e'];
  const rocks=new THREE.Group();field.add(rocks);
  const shapes=rockColors.map(color=>finish(color,.98,0));
  let existingKey='';
  function configure(route,chapter){
    const start=route?.start || {x:0,y:0,heading:0};
    const target=route?.target || {x:.45,y:0,heading:0,name:tr('Whisper Dish')};
    mark.set(target,chapter);
    const key=[start.x,start.y,target.x,target.y,chapter].join(':');
    if(key===existingKey)return;existingKey=key;
    rocks.traverse(node=>node.geometry?.dispose());rocks.clear();
    const mx=(start.x+target.x)*.5,my=(start.y+target.y)*.5;
    ground.position.set(mx,my,-.0006);
    // Register the repeating image in world coordinates as missions change.
    soil.map.offset.set(mx*1.2,my*1.2);
    const random=rng(30437+chapter*313),batches=rockColors.map(()=>[]), base=Array.from({length:10},()=>rockGeometry(random));
    const axisX=target.x-start.x,axisY=target.y-start.y,len=Math.max(.01,axisX**2+axisY**2);
    for(let i=0;i<155;i++) {
      const x=mx+(random()-.5)*4.8,y=my+(random()-.5)*4.8;
      const f=THREE.MathUtils.clamp(((x-start.x)*axisX+(y-start.y)*axisY)/len,0,1);
      if(Math.hypot(x-start.x-axisX*f,y-start.y-axisY*f)<.32)continue;
      const size=.007+random()**4*.145,g=base[i%base.length].clone();
      g.scale(size*(.70+random()),size*(.65+random()*.5),size*(.3+random()*.53));
      g.rotateZ(random()*Math.PI*2);g.translate(x,y,-.0008);
      batches[i%rockColors.length].push(g);
    }
    batches.forEach((parts,i)=>{if(parts.length){
      const cluster=mesh(rocks,mergeGeometries(parts),shapes[i]);
      cluster.geometry.userData.smoothRock=true;
      cluster.userData.soilShadow=true;parts.forEach(g=>g.dispose());
    }});
    base.forEach(g=>g.dispose());
  }
  function loadSoil(url,onReady) {
    const image=new Image();
    image.onload=()=>{
      const previous=soil.map;
      const canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height;
      const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);
      ctx.globalAlpha=.21;ctx.translate(canvas.width,0);ctx.rotate(Math.PI/2);ctx.drawImage(image,0,0);
      ctx.resetTransform();ctx.globalAlpha=1;
      ctx.fillStyle='rgba(142,111,87,.26)';ctx.fillRect(0,0,canvas.width,canvas.height);
      const map=new THREE.CanvasTexture(canvas);map.wrapS=map.wrapT=THREE.RepeatWrapping;
      map.repeat.set(17,17);map.offset.copy(previous.offset);map.anisotropy=6;map.colorSpace=THREE.SRGBColorSpace;
      soil.map=map;soil.needsUpdate=true;previous.dispose();
      // Micro-relief from the same local regolith photograph gives near stones
      // grain under raking light while their geometry carries the large facets.
      const detail=document.createElement('canvas');detail.width=detail.height=192;
      const d=detail.getContext('2d');d.drawImage(image,172,200,172,172,0,0,192,192);
      const grain=d.getImageData(0,0,192,192);
      for(let i=0;i<grain.data.length;i+=4){
        const t=(grain.data[i]-153)*.65+208;
        grain.data[i]=t;grain.data[i+1]=t;grain.data[i+2]=t;
      }
      d.putImageData(grain,0,0);
      const micro=new THREE.CanvasTexture(detail);micro.colorSpace=THREE.SRGBColorSpace;
      for(const mat of shapes){mat.map=micro;mat.needsUpdate=true;}
      onReady();
    };
    image.src=url;
  }
  return {root,configure,loadSoil};
}

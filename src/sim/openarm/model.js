import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const v = (...xyz) => new T.Vector3(...xyz);
export function add(parent, object, x=0, y=0, z=0) {
  object.position.set(x,y,z);
  parent.add(object);
  return object;
}
export const group = (parent,...pos) => add(parent,new T.Group(),...pos);
export const material = (color, metalness=.1, roughness=.4, extra={}) =>
  new T.MeshStandardMaterial({ color, metalness, roughness, ...extra });
export const black = material(0x20252b,.45,.32);
export const rubber = material(0x181b20,.05,.62);
export const steel = material(0xb5c0c5,.93,.24);
export const white = material(0xe7e7e1,.28,.32);
export const orange = material(0xfd6418,.32,.32);
export const gold = material(0xe6aa46,.86,.29);

export function mesh(parent, geometry, mat,...pos) {
  const obj = add(parent,new T.Mesh(geometry,mat),...pos);
  obj.castShadow = obj.receiveShadow = true;
  return obj;
}
export function box(parent, mat, width,height,depth, x,y,z, radius=0) {
  const geometry = radius ? new RoundedBoxGeometry(width,height,depth,2,radius) : new T.BoxGeometry(width,height,depth);
  return mesh(parent,geometry,mat,x,y,z);
}
export function cylinder(parent,mat,radius,height,x,y,z,segments=48) {
  return mesh(parent,new T.CylinderGeometry(radius,radius,height,segments),mat,x,y,z);
}
export function ring(parent,mat,radius,tube,x,y,z) {
  const obj = mesh(parent,new T.TorusGeometry(radius,tube,10,64),mat,x,y,z);
  obj.rotation.x = Math.PI/2;
  return obj;
}
export function hose(parent,mat,radius,points,segments=32) {
  const curve = new T.CatmullRomCurve3(points.map(p=>v(...p)));
  return mesh(parent,new T.TubeGeometry(curve,segments,radius,9,false),mat);
}
export function decal(parent,text,w,h,bg,fg,x,y,z) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = Math.ceil(512*h/w);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0,0,512,canvas.height);
  ctx.fillStyle = fg;
  ctx.font = 'bold '+ Math.round(canvas.height*.7) +'px Arial';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.fillText(text,256,canvas.height*.53,480);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const plane = mesh(parent,new T.PlaneGeometry(w,h),material(0xffffff,.16,.46,{map, transparent:true}),x,y,z);
  plane.castShadow = false;
  return plane;
}

// A soft occlusion footprint complements the directional shadow at contact.
export function shadow(parent,width,depth,x,z,opacity=.75) {
  const canvas = document.createElement('canvas');
  canvas.width=canvas.height=128;
  const ctx=canvas.getContext('2d');
  const g=ctx.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'#000');
  g.addColorStop(.6,'rgba(0,0,0,.85)');
  g.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=g;
  ctx.fillRect(0,0,128,128);
  const mat=new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,opacity,depthWrite:false});
  mat.map.userData.printedOverlay=true;
  const obj = add(parent,new T.Mesh(new T.PlaneGeometry(width,depth),mat),x,.1,z);
  obj.rotation.x=-Math.PI/2;
  return obj;
}

export function grain(repeats = 1) {
  const size = 256;
  const data = new Uint8Array(size*size);
  for (let i=0; i<data.length; i++) data[i]=T.MathUtils.seededRandom()*255;
  const texture = new T.DataTexture(data,size,size,T.RedFormat);
  texture.wrapS=texture.wrapT=T.RepeatWrapping;
  texture.repeat.set(repeats,repeats);
  texture.magFilter=T.LinearFilter;
  texture.needsUpdate=true;
  return texture;
}

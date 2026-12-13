import * as T from 'three';
import { group, box, cylinder, steel, black, rubber, material, shadow } from '../openarm/model.js';
import { solveMounted } from '../suturing/arm-model.js';
import { createSO101 } from './so101.js';
import { SO101_PACKED_BASE_Z } from '../joints.js';
import { workcellMount, workcellPoint } from './fixture.js';

// Bench orientation gives the short SO-101 enough reach for both the near
// handle and the far edge of the sample container. Its claw is asymmetric.
export const partnerMount = {position:[.270,-.195,-SO101_PACKED_BASE_Z],yaw:Math.atan2(.195,-.270)};
const rad = T.MathUtils.degToRad;
const stops = [[0,-10],[.0158,0],[.0285,10],[.037,19.7],[.0457,30],[.054,38],[.069,50],[.080,66]];
function openingAngle(distance) {
  const index=stops.findIndex(([width])=>width>=distance);
  if(index<0) return rad(stops.at(-1)[1]);
  if(index===0) return rad(stops[0][1]);
  const [x,a]=stops[index-1], [y,b]=stops[index];
  return rad(a+(b-a)*(distance-x)/(y-x));
}
export function partnerPose({tip,gap},fine) {
  const opening=fine ? .017 : Math.min(.080,.182*Math.sin(gap));
  const offset=fine ? 0 : opening/2-.0079;
  const target=workcellPoint(tip);
  // Keep 15 mm in reserve as the case lid swings up.
  const pose=solveMounted(partnerMount,target,-47,fine ? .158 : .087,offset-.0001778,.235);
  return {...pose, offset, angles:[...pose.angles,openingAngle(opening)]};
}

export function workcellSO101(parent,library) {
  const basis=workcellMount(parent);
  const arm=createSO101(basis,library,partnerMount,0x139c93);
  shadow(parent,166,156,1000*partnerMount.position[0]-16,-1000*partnerMount.position[1]-12,.48);
  const adapter=group(arm.palm);
  adapter.scale.setScalar(.001);
  const paint=material(0x10a094,.24,.36);
  cylinder(adapter,steel,5.4,46,0,0,-112).rotation.x=Math.PI/2;
  cylinder(adapter,black,8,20,0,0,-104).rotation.x=Math.PI/2;
  cylinder(adapter,paint,8.5,4,0,0,-111).rotation.x=Math.PI/2;
  cylinder(adapter,black,3.5,10,0,0,-134).rotation.z=Math.PI/2;
  const prongs = [-1,1].map(sign=>{
    const jaw=group(adapter,0,sign*2,-134);
    box(jaw,steel,4,3.5,25,0,0,-12,.5);
    box(jaw,rubber,3.8,1,7,0,-sign*1.7,-20);
    return jaw;
  });
  return (pose,fine)=>{
    const {angles}=partnerPose(pose,fine);
    arm.set(angles);
    adapter.visible=fine;
    prongs[0].rotation.x=-pose.gap*.65;
    prongs[1].rotation.x=pose.gap*.65;
  };
}

// The 3/8-circle needle crosses the two marks along one circular track.
// Angle runs from the sharp point to the swage, in radians. Positions in mm.
export const padHeight = 32;
const radius = 30, halfWidth = 18, surface = padHeight + 1;
export const arc = 3*Math.PI/4;
export const nearPoint = .19, nearEye = arc-.19;
const entryAngle = -Math.acos(halfWidth/radius);
const exitAngle = -Math.PI-entryAngle;
export const receiveAngle = -(Math.PI+arc)/2;
export const clearAngle = exitAngle-arc;
export const carryAngle = -2.05;
export const startAngle = entryAngle;
const centreY = surface+Math.sqrt(radius**2-halfWidth**2);

export function track(side, z, angle, index) {
  return [side*radius*Math.cos(angle+index),centreY+radius*Math.sin(angle+index),z];
}

// Local frame pinned to a particular point on the curved body. This keeps
// the mesh and its attached strand together through the handoff and roll.
export function held(grip, side, angle, index, roll=0) {
  return {grip, yaw:side===1 ? 0 : Math.PI, angle,index,roll};
}
export function onNeedle({grip,yaw,angle,index,roll},u) {
  const dx=radius*(Math.cos(angle+u)-Math.cos(angle+index));
  const dy=radius*(Math.sin(angle+u)-Math.sin(angle+index));
  const dz=dy*Math.sin(roll);
  return [grip[0]+dx*Math.cos(yaw)+dz*Math.sin(yaw),
          grip[1]+dy*Math.cos(roll),
          grip[2]-dx*Math.sin(yaw)+dz*Math.cos(yaw)];
}

export function bite(side,z) {
  const driver=side===1?'right':'left';
  const receiver=side===1?'left':'right';
  return {
    side, z, driver, receiver,
    entry: [side*halfWidth,surface,z], exit:[-side*halfWidth,surface,z],
    start:track(side,z,entryAngle,nearEye),
    drive:track(side,z,receiveAngle,nearEye),
    take:track(side,z,receiveAngle,nearPoint),
    clear:track(side,z,clearAngle,nearPoint)
  };
}

// A recessed magnetic needle counter sits outside the practice area.
export function dock(side) {
  const centre=[-side*79,35.5,28];
  const rest=held(centre,side,receiveAngle,arc/2,side*Math.PI/2);
  return {centre, rest, grip:onNeedle(rest,nearPoint), eye:onNeedle(rest,arc)};
}

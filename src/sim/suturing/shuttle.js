import { Matrix4, Quaternion, Vector3 } from "three";

// A rigid 36 mm radius teaching shuttle. Its full arc is 59.4 mm long.
export const RADIUS = 0.036;
export const SWEEP = 1.65;
export const CHORD = 2 * RADIUS * Math.sin(SWEEP / 2);
const SEGMENTS = 24;
const up = new Vector3(0, 0, 1);
const point = (v) => new Vector3(...v);

function orientation(x, z) {
  const y = z.clone().cross(x).normalize();
  return new Quaternion().setFromRotationMatrix(
    new Matrix4().makeBasis(x, y, x.clone().cross(y)),
  );
}

export function neutralRotation(eyeSide) {
  return orientation(new Vector3(eyeSide === "left" ? 1 : -1, 0, 0), up);
}

export function guidedRoute(start, end) {
  const a = point(start), b = point(end);
  const chord = a.distanceTo(b);
  const along = b.clone().sub(a).normalize();
  const halfAngle = Math.asin(chord / (2 * RADIUS));
  const center = a.lerp(b, 0.5).addScaledVector(up, RADIUS * Math.cos(halfAngle));
  const at = (angle) => center.clone()
    .addScaledVector(along, RADIUS * Math.sin(angle))
    .addScaledVector(up, -RADIUS * Math.cos(angle));
  return {
    halfAngle,
    pose(angle) {
      const eye = at(angle - SWEEP), tip = at(angle);
      const x = tip.clone().sub(eye).normalize();
      const bow = at(angle - SWEEP / 2).sub(eye.clone().lerp(tip, 0.5)).normalize();
      return { eye: eye.toArray(), tip: tip.toArray(), rotation: orientation(x, bow) };
    },
  };
}

const shape = Array.from({ length: SEGMENTS + 1 }, (_, i) => {
  const angle = -SWEEP / 2 + SWEEP * i / SEGMENTS;
  return new Vector3(
    CHORD / 2 + RADIUS * Math.sin(angle), 0,
    RADIUS * (Math.cos(angle) - Math.cos(SWEEP / 2)),
  );
});

export function placeShuttle(grip, end, rotation) {
  const origin = point(grip);
  const offset = end === "tip" ? shape.at(-1) : end === "middle" ? shape[SEGMENTS / 2] : shape[0];
  const points = shape.map(p => p.clone().sub(offset).applyQuaternion(rotation).add(origin).toArray());
  return { points, eye: points[0], tip: points.at(-1), middle: points[SEGMENTS / 2], heldAt: end };
}

export function topBridge(a, b, lift = 0.0025) {
  return Array.from({ length: 9 }, (_, i) => {
    const t = i / 8;
    const p = a.map((v, j) => v + (b[j] - v) * t);
    p[2] += lift * Math.sin(Math.PI * t);
    return p;
  });
}

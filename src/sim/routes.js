import { tr } from '../i18n/index.js';
// Distances on the scaled Mars teaching landscape (meters in world space).
const legs = [
  [tr('Whisper Dish'), 20, 0],
  [tr('Horizon Rim'), 60, 15],
  [tr('Basalt Flats'), 70, -15],
  [tr('Dune Fan'), 80, 30],
  [tr('Red Saddle'), 60, -30],
  [tr('Glass Hollow'), 80, 15],
  [tr('Cache Spur'), 70, -15],
  [tr('Return Gate'), 100, -30],
];

export const DOCK_TOLERANCE = Object.freeze({
  distance: 0.012,
  heading: 3,
  speed: 0.006,
  turnRate: 1,
});
export function signedDegrees(angle) {
  return ((((angle + 180) % 360) + 360) % 360) - 180;
}

let prior = { name: tr('Ember Base'), x: 0, y: 0, heading: 0 };
export const ROUTES = legs.map(([name, distanceCm, turnDegrees], index) => {
  const start = prior;
  const heading = start.heading + turnDegrees;
  const radians = (heading * Math.PI) / 180;
  const target = {
    name,
    x: start.x + (distanceCm * Math.cos(radians)) / 100,
    y: start.y + (distanceCm * Math.sin(radians)) / 100,
    heading,
  };
  prior = target;
  return { chapter: index + 1, start, target, distanceCm, turnDegrees };
});

export function isDocked(rover) {
  return Boolean(
    rover?.aligned &&
      rover.parked &&
      rover.speed <= DOCK_TOLERANCE.speed &&
      Math.abs(rover.turnRate) <= DOCK_TOLERANCE.turnRate
  );
}

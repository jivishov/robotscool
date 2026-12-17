import { tr } from '../i18n/index.js';
// Shoulder-pan axis in the mounted SO-101 base frame, in meters.
export const PAN_PIVOT_X = 0.0388353;
// Underside relative to the MJCF origin. The native STL seats at -2.4 mm.
// The compact classroom mesh has a few vertices another 0.2 mm lower.
export const SO101_BASE_Z = -0.0024;
export const SO101_PACKED_BASE_Z = -0.0026;

// Whole-degree classroom controls inside the SO-101's calibrated limits.
export const JOINTS = [
  { name: 'base', label: tr('Base turn'), joint: 'shoulder_pan', min: -110, max: 110, home: 0 },
  {
    name: 'shoulder',
    label: tr('Shoulder lift'),
    joint: 'shoulder_lift',
    min: -100,
    max: 100,
    home: -66,
  },
  { name: 'elbow', label: tr('Elbow bend'), joint: 'elbow_flex', min: -96, max: 96, home: 63 },
  { name: 'wrist', label: tr('Wrist bend'), joint: 'wrist_flex', min: -95, max: 95, home: 32 },
  { name: 'roll', label: tr('Wrist roll'), joint: 'wrist_roll', min: -157, max: 162, home: 90 },
  { name: 'gripper', label: tr('Gripper'), joint: 'gripper', min: -10, max: 100, home: 54 },
];

// Use the measured angle (in degrees) for both the bench cue and lesson checks.
export function atTargetAngle(measured, target) {
  return Number.isFinite(measured) && Math.abs(measured - target) <= 2;
}

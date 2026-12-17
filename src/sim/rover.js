import { tr } from '../i18n/index.js';
import { DOCK_TOLERANCE, signedDegrees } from './routes.js';

const RAD = Math.PI / 180;
export const ARM_MOUNT = [0.034846, 0.000231, 0.08994]; // Ground frame, meters.
// URDF-derived drive directions and moment arms from pinned RoboBuddy LeKiwi.
const WHEELS = [
  ['base_left_wheel', -0.866025, 0.5, 0.109842],
  ['base_back_wheel', 0, -1, 0.119842],
  ['base_right_wheel', 0.866025, 0.5, 0.110242],
];

export function place(pose, x, y) {
  const a = pose.heading * RAD;
  return [pose.x + x * Math.cos(a) - y * Math.sin(a), pose.y + x * Math.sin(a) + y * Math.cos(a)];
}
export function stationWorld(route, x, y) {
  return place(route.target, ARM_MOUNT[0] + x, ARM_MOUNT[1] + y);
}
const clamp = (v, m) => Math.max(-m, Math.min(m, v));

export class RoverDrive {
  constructor(engine, bodies, joints, actuators) {
    this.engine = engine;
    const { model } = engine;
    this.anchor = model.body_mocapid[bodies.indexOf('parking_anchor')];
    this.body = bodies.indexOf('lekiwi_base');
    this.floor = engine.geomNames.indexOf('worktop');
    this.supportWheel = engine.geomNames.map((name) => {
      if (!name.includes('_roller_')) return -1;
      return ['left', 'back', 'right'].findIndex((side) => name.startsWith('lekiwi_' + side + '_'));
    });
    const base = joints.indexOf('lekiwi_base_free');
    this.q = model.jnt_qposadr[base];
    this.v = model.jnt_dofadr[base];
    this.wheels = WHEELS.map(([name, dx, dy, r]) => ({
      dx,
      dy,
      r,
      q: model.jnt_qposadr[joints.indexOf(name)],
      actuator: actuators.indexOf(name),
    }));
  }

  spawn(route) {
    const { data } = this.engine;
    this.route = route;
    const { x, y, heading } = route.start;
    const a = heading * RAD;
    data.qpos.set([x, y, 0.0508, Math.cos(a / 2), 0, 0, Math.sin(a / 2)], this.q);
    this.reference = { x, y, heading };
    this.lastX = x;
    this.lastY = y;
    this.traveled = 0;
    this.parked = false;
    this.inMotion = false;
  }

  yaw(matrix) {
    const i = 9 * this.body;
    return Math.atan2(matrix[i + 3], matrix[i]);
  }

  control(data) {
    const i = this.body * 3;
    const p = data.xpos;
    const x = p[i],
      y = p[i + 1];
    this.traveled += Math.hypot(x - this.lastX, y - this.lastY);
    this.lastX = x;
    this.lastY = y;
    if (this.parked) {
      for (const wheel of this.wheels) data.ctrl[wheel.actuator] = 0;
      return;
    }
    const yaw = this.yaw(data.xmat);
    const c = Math.cos(yaw),
      s = Math.sin(yaw);
    const dx = this.reference.x - x,
      dy = this.reference.y - y;
    const scale = Math.min(5, 0.2 / Math.max(1e-9, Math.hypot(dx, dy)));
    const vx = scale * (c * dx + s * dy),
      vy = scale * (-s * dx + c * dy);
    const w = clamp(4 * RAD * signedDegrees(this.reference.heading - yaw / RAD), 1.2);
    const ctrl = data.ctrl;
    for (const wheel of this.wheels)
      ctrl[wheel.actuator] = clamp((wheel.dx * vx + wheel.dy * vy + wheel.r * w) / 0.0508, 4.60061);
  }

  canSetBrake(state) {
    const { data } = this.engine;
    const upright = data.xmat[this.body * 9 + 8];
    if (Math.abs(state.axle[2] - 0.0508) > 0.006 || upright < Math.cos(8 * RAD)) return false;
    // A stable contact pair supports the rover before its ideal ground brace can engage.
    let wheels = 0;
    const contacts = data.contact;
    for (let i = 0; i < contacts.size(); i++) {
      const c = contacts.get(i);
      const other = c.geom1 === this.floor ? c.geom2 : c.geom2 === this.floor ? c.geom1 : -1;
      c.delete();
      if (this.supportWheel[other] >= 0) wheels |= 1 << this.supportWheel[other];
    }
    contacts.delete();
    return Boolean(wheels & (wheels - 1));
  }

  start(action, value) {
    const state = this.state();
    if (action === 'park') {
      if (!this.canSetBrake(state))
        throw new Error(tr('Let the rover settle level on its wheels before parking.'));
      // An interrupted drive brakes at its measured pose. Parking never seeks the science stop.
      if (this.inMotion) this.reference = { x: state.x, y: state.y, heading: state.heading };
      const { data } = this.engine;
      data.mocap_pos.set(state.axle, this.anchor * 3);
      data.mocap_quat.set(state.quaternion, this.anchor * 4);
      data.eq_active[0] = 1;
      this.parked = true;
      this.inMotion = false;
      return 550;
    }
    const limit = action === 'drive' ? 100 : 180;
    if (action !== 'drive' && action !== 'turn') throw new Error(tr('Use drive, turn or park.'));
    if (!Number.isFinite(value) || Math.abs(value) > limit)
      throw new RangeError(
        action === 'drive'
          ? tr('Drive between −100 and 100 centimetres.')
          : tr('Turn between −180° and 180°.')
      );
    const from =
      this.inMotion ||
      Math.hypot(state.x - this.reference.x, state.y - this.reference.y) > 0.006 ||
      Math.abs(signedDegrees(state.heading - this.reference.heading)) > 2
        ? state
        : this.reference;
    const [x, y] = action === 'drive' ? place(from, value / 100, 0) : [from.x, from.y];
    const heading = signedDegrees(from.heading + (action === 'turn' ? value : 0));
    this.reference = { x, y, heading };
    this.engine.data.eq_active[0] = 0;
    this.parked = false;
    this.inMotion = true;
    // Leave time for acceleration, slip and closed-loop settling. Only wheel torques
    // move the free chassis; even a blocked wheel cannot teleport the rover to the reference.
    return (
      Math.ceil((action === 'drive' ? Math.abs(value) / 19 : Math.abs(value) / 58) * 500) + 660
    );
  }

  state() {
    const { data } = this.engine;
    const p = this.body * 3,
      q = this.body * 4;
    const axle = Array.from(data.xpos.subarray(p, p + 3));
    const quaternion = Array.from(data.xquat.subarray(q, q + 4));
    const heading = this.yaw(data.xmat) / RAD;
    const target = this.route.target;
    const positionError = Math.hypot(target.x - axle[0], target.y - axle[1]);
    const headingError = signedDegrees(target.heading - heading);
    const vel = data.qvel;
    const speed = Math.hypot(vel[this.v], vel[this.v + 1]),
      turnRate = vel[this.v + 5] / RAD;
    const inRange = positionError <= DOCK_TOLERANCE.distance;
    return {
      x: axle[0],
      y: axle[1],
      z: 0,
      heading,
      speed,
      turnRate,
      axle,
      quaternion,
      traveledDistance: this.traveled,
      wheelAngles: this.wheels.map((w) => data.qpos[w.q]),
      parked:
        this.parked &&
        speed <= DOCK_TOLERANCE.speed &&
        Math.abs(turnRate) <= DOCK_TOLERANCE.turnRate,
      aligned: inRange && Math.abs(headingError) <= DOCK_TOLERANCE.heading,
      inRange,
      target,
      positionError,
      headingError,
      chapter: this.route.chapter,
    };
  }
}

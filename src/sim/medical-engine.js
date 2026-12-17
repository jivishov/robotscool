import { tr } from '../i18n/index.js';
import { JOINTS } from './joints.js';
import { objectNames } from './object-names.js';

const RAD = Math.PI / 180;
const SIDES = ['left', 'right'];
const STATIONS = ['PICKUP', 'EXCHANGE', 'OUTPUT'];
const POSES = {
  HOME: [-86, -82, 63, 32, 90],
  PICKUP: [-55, -66, 63, 32, 90],
  EXCHANGE: [0, -66, 63, 32, 90],
  OUTPUT: [-55, -66, 63, 32, 90],
};
const ALLOWED = { left: ['HOME', 'PICKUP', 'EXCHANGE'], right: ['HOME', 'OUTPUT', 'EXCHANGE'] };
const PHASE_TICKS = 350;
const vector = (array, id, n = 3) => Array.from(array.subarray(id * n, id * n + n));

// Both copies come from the same SO-101 MJCF, with separately named bodies,
// joints and actuators; no sample attachment or scripted contact override exists.
export class MedicalWorld {
  constructor(mj, model, field) {
    this.mj = mj;
    this.model = model;
    this.data = new mj.MjData(model);
    this.version = mj.mj_versionString();
    this.geomNames = objectNames(model, 'geom');
    const bodies = objectNames(model, 'body'),
      joints = objectNames(model, 'jnt');
    const actuators = objectNames(model, 'actuator'),
      sites = objectNames(model, 'site');
    this.arms = {};
    this.maps = {};
    const fieldBodies = objectNames(field.model, 'body');
    for (const side of SIDES) {
      const ids = {};
      for (const j of JOINTS) {
        const id = joints.indexOf(side + '/' + j.joint);
        ids[j.name] = {
          q: model.jnt_qposadr[id],
          v: model.jnt_dofadr[id],
          actuator: actuators.indexOf(side + '/' + j.joint),
        };
      }
      this.arms[side] = { ids, tip: sites.indexOf(side + '/pinch_center') };
      this.maps[side] = Array.from(field.model.geom_bodyid, (body, id) => {
        const named = field.geomNames[id];
        if (named === 'sample' || named === 'worktop') return this.geomNames.indexOf(named);
        const dst = bodies.indexOf(side + '/' + fieldBodies[body]);
        return dst < 0 ? -1 : model.body_geomadr[dst] + id - field.model.body_geomadr[body];
      });
    }
    this.jointIds = this.arms.left.ids;
    this.geomSide = this.geomNames.map((name) => SIDES.find((s) => name.startsWith(s + '/')));
    this.sampleGeom = this.geomNames.indexOf('sample');
    this.sampleBody = bodies.indexOf('sample');
    this.sampleJoint = joints.indexOf('sample_free');
    this.caps = STATIONS.map((s) => this.geomNames.indexOf(s + '_cap'));
    this.configure({});
    this.reset();
  }

  configure(scene) {
    this.startSupport = scene.sample === 'EXCHANGE' ? 'EXCHANGE' : 'PICKUP';
  }
  roverState() {
    return null;
  }
  setJoint() {
    throw new Error(tr('Choose a hand and a marked station for this workbench.'));
  }
  startRover() {
    throw new Error(tr('Driving is available on the Mars workbench.'));
  }
  finishRover() {}
  resetArm() {
    this.reset();
  }

  reset() {
    const { mj, model, data } = this;
    mj.mj_resetData(model, data);
    for (const side of SIDES) {
      JOINTS.forEach((j, i) => {
        const a = this.arms[side].ids[j.name];
        data.ctrl[a.actuator] = data.qpos[a.q] = (i === 5 ? 54 : POSES.HOME[i]) * RAD;
      });
    }
    if (this.startSupport === 'EXCHANGE') {
      const q = model.jnt_qposadr[this.sampleJoint];
      data.qpos.set([0.003, 0.012, 0.124, 1, 0, 0, 0], q);
    }
    this.tick = 0;
    this.beat = 0;
    this.overlap = 0;
    this.phase = 0;
    this.sequence = [];
    this.paired = false;
    this.impact = null;
    this.events = [];
    this.lastSample = null;
    mj.mj_forward(model, data);
    for (let i = 0; i < 180; i++) mj.mj_step(model, data);
    this.fixtures = Object.fromEntries(
      STATIONS.map((station, i) => {
        const id = this.caps[i];
        const xyz = vector(data.geom_xpos, id);
        xyz[2] += model.geom_size[id * 3 + 1];
        return [station, xyz];
      })
    );
    this.observe();
  }

  startBeat(actions) {
    if (this.impact)
      throw new Error(tr('The arms have stopped. Reset the workbench before trying again.'));
    if (
      !Array.isArray(actions) ||
      !actions.length ||
      actions.length > 2 ||
      new Set(actions.map((a) => a.arm)).size !== actions.length
    )
      throw new Error(tr('Use one action per hand in a beat.'));
    for (const a of actions) {
      if (!SIDES.includes(a.arm) || !['move', 'open', 'close'].includes(a.action))
        throw new Error(tr('Choose a hand, then move, open or close it.'));
      if (a.action === 'move' && !ALLOWED[a.arm].includes(a.target))
        throw new Error(tr('That station is outside this hand’s working area.'));
    }
    this.beat++;
    this.paired = actions.length === 2;
    this.movingAxes = { left: [], right: [] };
    this.overlap = 0;
    this.phase = 0;
    this.phaseAge = 0;
    const count = actions.some((a) => a.action === 'move') ? 3 : 1;
    this.sequence = Array.from({ length: count }, () => []);
    for (const { arm, action, target } of actions) {
      const ids = this.arms[arm].ids;
      if (action === 'move') {
        // Lift the sample above its fixture before turning between stations.
        this.sequence[0].push([arm, ids.shoulder, -82]);
        this.sequence[1].push([arm, ids.base, POSES[target][0]]);
        this.sequence[2].push([arm, ids.shoulder, POSES[target][1]]);
      } else this.sequence[0].push([arm, ids.gripper, action === 'open' ? 54 : -8]);
    }
    return PHASE_TICKS * count;
  }

  advance(steps) {
    for (let i = 0; i < steps && !this.impact && this.phase < this.sequence.length; i++) {
      if (this.phaseAge === 0) {
        // Set both arms' targets before advancing their shared physics clock.
        for (const [side, axis, angle] of this.sequence[this.phase]) {
          const target = angle * RAD;
          // Residual motion on an unrelated axis belongs to its earlier command.
          const axes = this.movingAxes[side];
          if (target !== this.data.ctrl[axis.actuator] && !axes.includes(axis.v)) axes.push(axis.v);
          this.data.ctrl[axis.actuator] = target;
        }
      }
      this.mj.mj_step(this.model, this.data);
      this.tick++;
      if (
        this.paired &&
        SIDES.every((side) =>
          this.movingAxes[side].some((v) => Math.abs(this.data.qvel[v]) > 2 * RAD)
        )
      )
        this.overlap++;
      this.observe();
      if (++this.phaseAge === PHASE_TICKS) {
        this.phaseAge = 0;
        this.phase++;
      }
    }
  }

  observe() {
    const { data } = this;
    const jaw = { left: 0, right: 0 };
    let support = null;
    const contacts = data.contact;
    for (let i = 0; i < contacts.size(); i++) {
      const contact = contacts.get(i);
      const a = contact.geom1,
        b = contact.geom2,
        distance = contact.dist;
      contact.delete();
      if (distance > 0) continue;
      const sa = this.geomSide[a],
        sb = this.geomSide[b];
      if (a === this.sampleGeom || b === this.sampleGeom) {
        const other = a === this.sampleGeom ? b : a;
        const side = this.geomSide[other],
          name = this.geomNames[other];
        if (side && name.includes('/fixed_jaw_pad')) jaw[side] |= 1;
        if (side && name.includes('/moving_jaw_pad')) jaw[side] |= 2;
        const cap = this.caps.indexOf(other);
        if (cap >= 0) support = STATIONS[cap];
      } else if (!this.impact) {
        const fixture = sa ? this.geomNames[b] : this.geomNames[a];
        const interArm = sa && sb && sa !== sb;
        const hitFixture =
          (sa || sb) &&
          (fixture === 'worktop' || fixture.endsWith('_cap') || fixture.endsWith('_stem'));
        if (interArm || hitFixture)
          this.impact = {
            kind: interArm ? 'arm-arm' : 'fixture',
            arms: [sa, sb].filter(Boolean),
            geoms: [this.geomNames[a], this.geomNames[b]],
            tick: this.tick,
          };
      }
    }
    contacts.delete();
    const heldBy = SIDES.find((s) => jaw[s] === 3) ?? null;
    const position = vector(data.xpos, this.sampleBody);
    if (
      support &&
      Math.hypot(position[0] - this.fixtures[support][0], position[1] - this.fixtures[support][1]) >
        0.032
    )
      support = null;
    const previous = this.lastSample;
    if (previous && this.events.length < 128) {
      if (previous.heldBy !== heldBy) {
        if (previous.heldBy)
          this.events.push({ type: 'release', arm: previous.heldBy, tick: this.tick });
        if (heldBy) this.events.push({ type: 'grasp', arm: heldBy, tick: this.tick });
      }
      if (support && previous.support !== support)
        this.events.push({ type: 'support', station: support, tick: this.tick });
      if (heldBy && previous.position[2] <= 0.148 && position[2] > 0.148)
        this.events.push({ type: 'lift', arm: heldBy, tick: this.tick });
    }
    this.lastSample = { position, heldBy, support };
    this.grips = { left: jaw.left === 3, right: jaw.right === 3 };
  }

  medicalState() {
    const { data } = this;
    const arms = {};
    for (const side of SIDES) {
      const { ids, tip } = this.arms[side];
      const joints = Object.fromEntries(
        JOINTS.map((j) => [j.name, data.qpos[ids[j.name].q] / RAD])
      );
      const waypoint =
        ALLOWED[side].find((w) =>
          POSES[w].every((v, i) => Math.abs(joints[JOINTS[i].name] - v) <= 2.5)
        ) ?? null;
      const p = vector(data.site_xpos, tip),
        center = this.fixtures.EXCHANGE;
      arms[side] = {
        joints,
        waypoint,
        tip: p,
        grip: this.grips[side],
        inExchange: Math.hypot(p[0] - center[0], p[1] - center[1]) <= 0.055,
      };
    }
    const v = this.model.jnt_dofadr[this.sampleJoint];
    const stable =
      !!this.lastSample.support &&
      Math.hypot(...data.qvel.subarray(v, v + 3)) < 0.012 &&
      Math.hypot(...data.qvel.subarray(v + 3, v + 6)) < 0.35;
    return {
      arms,
      sample: { ...this.lastSample, position: [...this.lastSample.position], stable },
      fixtures: this.fixtures,
      clearance: Math.hypot(...arms.left.tip.map((v, i) => v - arms.right.tip[i])),
      beat: this.beat,
      tick: this.tick,
      overlapTicks: this.overlap,
      impact: this.impact,
      events: [...this.events],
    };
  }

  state() {
    const medical = this.medicalState();
    const targets = Object.fromEntries(
      JOINTS.map((j) => [j.name, this.data.ctrl[this.jointIds[j.name].actuator] / RAD])
    );
    return {
      medical,
      joints: medical.arms.left.joints,
      targets,
      cargo: null,
      rover: null,
      simTime: this.data.time,
      version: this.version,
      gravity: -9.81,
    };
  }

  dispose() {
    this.data.delete();
    this.model.delete();
  }
}

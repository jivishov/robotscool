import { tr } from '../i18n/index.js';
import loadMujoco from '@mujoco/mujoco';
import wasmUrl from '@mujoco/mujoco/mujoco.wasm?url';
import { objectNames } from './object-names.js';
export { objectNames } from './object-names.js';
import { MedicalWorld } from './medical-engine.js';
import { JOINTS, PAN_PIVOT_X } from './joints.js';

import { ARM_MOUNT, RoverDrive, stationWorld } from './rover.js';
import { ROUTES, isDocked } from './routes.js';

const DEG = Math.PI / 180;
const FILES = ['classroom.xml', 'so101_lab_arm.xml', 'mars-rover.xml', 'medical-lab.xml'];

async function fetchFile(name) {
  const response = await fetch(`${import.meta.env.BASE_URL}sim/${name}`);
  if (!response.ok) throw new Error(tr('The workbench could not load {name}.', {name}));
  return new Uint8Array(await response.arrayBuffer());
}

// MuJoCo's single-threaded MEMFS setup follows LabBench's MujocoLabWasmEngine.
export async function loadEngine(onProgress) {
  const [mj, scene, arm, mars, medical] = await Promise.all([
    loadMujoco({ locateFile: () => wasmUrl }),
    ...FILES.map(fetchFile),
  ]);
  const meshes = [...new TextDecoder().decode(arm).matchAll(/<mesh\s+file="([^"]+)"/g)].map(
    (m) => m[1]
  );
  mj.FS.mkdir('/robot');
  mj.FS.mkdir('/robot/assets');
  mj.FS.writeFile('/robot/classroom.xml', scene);
  mj.FS.writeFile('/robot/mars-rover.xml', mars);
  mj.FS.writeFile('/robot/medical-lab.xml', medical);
  mj.FS.writeFile('/robot/so101_lab_arm.xml', arm);
  await Promise.all(
    meshes.map(async (name) => {
      mj.FS.writeFile(`/robot/assets/${name}`, await fetchFile(`assets/${name}`));
    })
  );
  onProgress?.(tr('Preparing the arm…'));
  function compile(filename, mobile) {
    const model = mj.MjModel.mj_loadXML('/robot/' + filename);
    return new ClassroomEngine(mj, model, new mj.MjData(model), mobile);
  }
  const field = compile('classroom.xml', false);
  let rover;
  try {
    rover = compile('mars-rover.xml', true);
    return new Worlds(field, rover);
  } catch (error) {
    rover?.dispose();
    field.dispose();
    throw error;
  }
}

class ClassroomEngine {
  constructor(mj, model, data, mobile) {
    this.mj = mj;
    this.model = model;
    this.data = data;
    this.jointIds = {};
    const jointNames = objectNames(model, 'jnt');
    const actuatorNames = objectNames(model, 'actuator');
    for (const j of JOINTS) {
      this.jointIds[j.name] = {
        definition: j,
        q: model.jnt_qposadr[jointNames.indexOf(j.joint)],
        actuator: actuatorNames.indexOf(j.joint),
      };
    }
    this.geomNames = objectNames(model, 'geom');
    this.sampleGeom = this.geomNames.indexOf('sample');
    const bodies = objectNames(model, 'body');
    this.sampleBody = bodies.indexOf('sample');
    this.stationAOffset = bodies.indexOf('station_a') * 3;
    this.stationBOffset = bodies.indexOf('station_b') * 3;
    this.stationAHome = Array.from(
      model.body_pos.subarray(this.stationAOffset, this.stationAOffset + 3)
    );
    this.capA = this.geomNames.indexOf('stand_a');
    this.capB = this.geomNames.indexOf('stand_b');
    this.sampleJoint = jointNames.indexOf('sample_free');
    this.tipSite = objectNames(model, 'site').indexOf('pinch_center');
    this.stands = this.geomNames.flatMap((name, id) => (name.startsWith('stand_') ? [id] : []));
    this.destinationCap = this.capB;
    this.mobile = mobile;
    this.drive = mobile ? new RoverDrive(this, bodies, jointNames, actuatorNames) : null;
    this.route = mobile ? ROUTES[0] : null;
    this.returnRoute = false;
    this.fixtureChanged = false;
    this.options = model.opt;
    this.version = mj.mj_versionString();
    this.cargoMode = false;
    this.reset();
  }

  // Rotate a fixture about the same measured pan axis that the CAD and mat use.
  // The calibrated source offset leaves room for the fixed jaw on approach.
  atBearing(degrees, lateralOffset) {
    const angle = degrees * DEG,
      radius = this.stationAHome[0] - PAN_PIVOT_X;
    return [
      PAN_PIVOT_X + radius * Math.cos(angle) + lateralOffset * Math.sin(angle),
      -radius * Math.sin(angle) + lateralOffset * Math.cos(angle),
    ];
  }

  configure(scene = {}) {
    this.cargoMode = Boolean(scene.cargo);
    this.returnRoute = this.mobile && this.cargoMode && scene.route === 'return';
    this.destinationCap = this.returnRoute ? this.capA : this.capB;
    if (this.mobile) {
      this.route = ROUTES[(scene.chapter ?? 1) - 1] ?? ROUTES[0];
      const a = this.returnRoute ? this.atBearing(-35, this.stationAHome[1]) : this.stationAHome;
      this.model.body_pos.set(stationWorld(this.route, a[0], a[1]), this.stationAOffset);
      this.model.body_pos.set(stationWorld(this.route, 0.2141, -0.101), this.stationBOffset);
      this.fixtureChanged = true;
    }
  }

  resetArm() {
    if (!this.drive) {
      this.reset();
      return;
    }
    if (!isDocked(this.drive.state()))
      throw new Error(tr('Drive to the science stop, line up and park before using the arm.'));
    // Only the arm and science setup restart. Preserve the integrated chassis pose,
    // velocity, wheel phases, brake reference and accumulated route distance.
    this.resetPayload(false);
  }

  reset() {
    const { mj, model, data } = this;
    // mj_setConst aggregates geom collision masks into body-level broad-phase masks.
    // Refresh them after enabling the stands, including when the route itself is unchanged.
    const mask = this.cargoMode ? 1 : 0;
    if (this.fixtureChanged || model.geom_contype[this.capA] !== mask) {
      for (const g of this.stands) model.geom_contype[g] = model.geom_conaffinity[g] = mask;
      mj.mj_setConst(model, data);
      this.fixtureChanged = false;
    }
    mj.mj_resetData(model, data);
    this.drive?.spawn(this.route);
    this.resetPayload(this.mobile);
  }

  resetPayload(stowed) {
    const { mj, model, data } = this;
    for (const j of JOINTS) {
      const { q, actuator } = this.jointIds[j.name];
      data.qpos[q] = data.ctrl[actuator] = (stowed && j.name === 'shoulder' ? -82 : j.home) * DEG;
      data.qvel[model.jnt_dofadr[model.actuator_trnid[2 * actuator]]] = 0;
    }
    const sample = model.jnt_qposadr[this.sampleJoint];
    const velocity = model.jnt_dofadr[this.sampleJoint];
    data.qvel.fill(0, velocity, velocity + 6);
    data.qpos.set(model.qpos0.subarray(sample, sample + 7), sample);
    if (!this.cargoMode) data.qpos[sample] = this.mobile ? -8 : 2;
    else if (this.mobile) {
      const local = this.returnRoute ? this.atBearing(30, 0.007) : [0.241, 0.009];
      const [x, y] = stationWorld(this.route, ...local);
      const a = ((this.route.target.heading - (this.returnRoute ? 30 : 0)) * DEG) / 2;
      data.qpos.set([x, y, 0.124 + ARM_MOUNT[2], Math.cos(a), 0, 0, Math.sin(a)], sample);
    }
    mj.mj_forward(model, data);
    this.wasLifted = false;
    this.advance(240);
  }

  startRover(action, value) {
    if (!this.drive) throw new Error(tr('The rover is part of Mars Relay.'));
    const holding = this.cargoMode && this.readCargo().held;
    const steps = this.drive.start(action, value);
    const shoulder = this.jointIds.shoulder.actuator;
    if (action !== 'park' && !holding) this.data.ctrl[shoulder] = -82 * DEG;
    // Lower the open arm into its working pose only at the correct science stop.
    if (action === 'park' && !holding && this.drive.state().aligned)
      this.data.ctrl[shoulder] = -66 * DEG;
    return steps;
  }

  finishRover() {
    if (this.drive) this.drive.inMotion = false;
  }

  roverState() {
    return this.drive?.state() ?? null;
  }

  setJoint(name, value) {
    if (this.drive && !isDocked(this.drive.state()))
      throw new Error(tr('Line up at the science stop and park the rover before using the arm.'));
    const entry = this.jointIds[name];
    if (!entry || !Number.isFinite(value))
      throw new Error(tr('Choose a joint and a number of degrees.'));
    const { min, max } = entry.definition;
    if (value < min || value > max)
      throw new RangeError(tr('Keep {name} between {min}° and {max}°.', {name, min, max}));
    this.data.ctrl[entry.actuator] = value * DEG;
  }

  advance(steps) {
    for (let i = 0; i < steps; i++) {
      if (this.drive && i % 5 === 0) this.drive.control(this.data);
      this.mj.mj_step(this.model, this.data);
    }
    if (this.cargoMode) this.cargo = this.readCargo();
  }

  readCargo() {
    const pos = Array.from(this.data.xpos.subarray(this.sampleBody * 3, this.sampleBody * 3 + 3));
    let fixed = false,
      moving = false,
      onDestination = false;
    const contacts = this.data.contact;
    for (let i = 0; i < contacts.size(); i++) {
      const c = contacts.get(i);
      const other =
        c.geom1 === this.sampleGeom ? c.geom2 : c.geom2 === this.sampleGeom ? c.geom1 : -1;
      const name = this.geomNames[other] ?? '';
      fixed ||= name.startsWith('fixed_jaw_pad');
      moving ||= name.startsWith('moving_jaw_pad');
      onDestination ||= other === this.destinationCap;
      c.delete();
    }
    contacts.delete();
    const held = fixed && moving;
    this.wasLifted ||= held && pos[2] > 0.144 + (this.mobile ? ARM_MOUNT[2] : 0);
    const adr = this.model.jnt_dofadr[this.sampleJoint];
    const speed = Math.hypot(...this.data.qvel.subarray(adr, adr + 3));
    const cap = this.destinationCap * 3;
    const centered =
      Math.hypot(pos[0] - this.data.geom_xpos[cap], pos[1] - this.data.geom_xpos[cap + 1]) < 0.025;
    return {
      position: pos,
      held,
      wasLifted: this.wasLifted,
      delivered: onDestination && !fixed && !moving && centered && speed < 0.01,
    };
  }

  state() {
    const joints = {},
      targets = {};
    for (const j of JOINTS) {
      const { q, actuator } = this.jointIds[j.name];
      joints[j.name] = this.data.qpos[q] / DEG;
      targets[j.name] = this.data.ctrl[actuator] / DEG;
    }
    const adr = this.tipSite * 3;
    return {
      joints,
      targets,
      tip: Array.from(this.data.site_xpos.subarray(adr, adr + 3)),
      cargo: this.cargoMode
        ? { ...this.cargo }
        : { position: null, held: false, wasLifted: false, delivered: false },
      simTime: this.data.time,
      version: this.version,
      gravity: this.options.gravity[2],
      rover: this.roverState(),
    };
  }

  dispose() {
    this.options.delete();
    this.data.delete();
    this.model.delete();
  }
}

// Field Lab keeps its original fixed-bed model. The Mars model contains a free
// LeKiwi chassis, three motorized wheels, 36 passive rollers, and the same arm.
class Worlds {
  constructor(field, mars) {
    this.field = field;
    this.mars = mars;
    this.current = field;
    const fieldBodies = objectNames(field.model, 'body'),
      marsBodies = objectNames(mars.model, 'body');
    this.mobileGeom = Array.from(field.model.geom_bodyid, (body, id) => {
      const mobileBody = marsBodies.indexOf(fieldBodies[body]);
      const ordinal = id - field.model.body_geomadr[body];
      return mars.model.body_geomadr[mobileBody] + ordinal;
    });
  }
  armGeomId(id, side = 'left') {
    if (this.medical && this.current === this.medical) return this.medical.maps[side][id];
    return this.current === this.mars ? this.mobileGeom[id] : id;
  }
  configure(scene = {}) {
    if (scene.setting === 'medical') {
      if (!this.medical) {
        const mj = this.field.mj;
        this.medical = new MedicalWorld(
          mj,
          mj.MjModel.mj_loadXML('/robot/medical-lab.xml'),
          this.field
        );
      }
      this.current = this.medical;
    } else this.current = scene.setting === 'mars' ? this.mars : this.field;
    this.current.configure(scene);
  }
  medicalState() {
    return this.current.medicalState?.() ?? null;
  }
  startMedicalBeat(actions) {
    if (!this.medical || this.current !== this.medical)
      throw new Error(tr('Choose the two-arm workbench.'));
    return this.current.startBeat(actions);
  }
  get stoppedOnImpact() {
    return Boolean(this.current.impact);
  }
  get model() {
    return this.current.model;
  }
  get data() {
    return this.current.data;
  }
  get mj() {
    return this.current.mj;
  }
  get sampleJoint() {
    return this.current.sampleJoint;
  }
  get geomNames() {
    return this.current.geomNames;
  }
  get jointIds() {
    return this.current.jointIds;
  }
  get version() {
    return this.current.version;
  }
  get route() {
    return this.current.route;
  }
  roverState() {
    return this.current.roverState();
  }
  startRover(action, value) {
    return this.current.startRover(action, value);
  }
  finishRover() {
    this.current.finishRover();
  }
  advance(steps) {
    this.current.advance(steps);
  }
  setJoint(name, value) {
    this.current.setJoint(name, value);
  }
  state() {
    return this.current.state();
  }
  reset() {
    this.current.reset();
  }
  resetArm() {
    this.current.resetArm();
  }
  dispose() {
    this.field.dispose();
    this.mars.dispose();
    this.medical?.dispose();
  }
}

import * as THREE from 'three';
import { SO101_BASE_Z } from './joints.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { drum, makeMedicalRoom, part, ply, sign } from './medical-room.js';

const padNames = ['PICKUP', 'EXCHANGE', 'OUTPUT'];
const padColors = ['#42877a', '#c2964d', '#bd795e'];
const sharedRadius = 0.055; // Same horizontal radius as the physical center occupancy check.

function align(mesh, data, id) {
  const origin = data.geom_xpos,
    rotation = data.geom_xmat,
    p = id * 3,
    r = id * 9;
  mesh.matrix.set(
    rotation[r],
    rotation[r + 1],
    rotation[r + 2],
    origin[p],
    rotation[r + 3],
    rotation[r + 4],
    rotation[r + 5],
    origin[p + 1],
    rotation[r + 6],
    rotation[r + 7],
    rotation[r + 8],
    origin[p + 2],
    0,
    0,
    0,
    1,
  );
  mesh.matrixWorldNeedsUpdate = true;
}

// Keep all visual jaws and moving links rigidly registered to their own
// compiled MuJoCo geom. The two arms share the same immutable CAD buffers.
function attachArm(group, fieldLinks, side, engine) {
  const shell = ply(side === 'left' ? '#2eaaa1' : '#e58163', 0.39, 0.13);
  return fieldLinks.map(({ id, object }) => {
    const mobile = object.clone(false);
    if (object.userData.shell) mobile.material = shell;
    mobile.matrixAutoUpdate = false;
    group.add(mobile);
    return { id: engine.armGeomId(id, side), object: mobile, side };
  });
}

function fixturePositions(engine) {
  const model = engine.model;
  return Object.fromEntries(
    padNames.map((name) => {
      const geom = engine.geomNames.indexOf(name + '_cap'),
        b = model.geom_bodyid[geom] * 3,
        i = geom * 3;
      return [
        name,
        [
          model.body_pos[b] + model.geom_pos[i],
          model.body_pos[b + 1] + model.geom_pos[i + 1],
          model.body_pos[b + 2] + model.geom_pos[i + 2] + model.geom_size[i + 1],
        ],
      ];
    }),
  );
}

function stationFixture(parent, name, pos, index) {
  const group = new THREE.Group(),
    trim = ply(padColors[index], 0.48, 0.24);
  const steel = ply('#819898', 0.39, 0.53),
    ink = ply('#4c6266', 0.6, 0.24),
    pale = ply('#d9ddd1', 0.54, 0.15);
  const top = pos[2];
  group.position.set(pos[0], pos[1], 0);
  parent.add(group);
  part(group, new RoundedBoxGeometry(0.058, 0.052, 0.005 - SO101_BASE_Z, 2, 0.0035), ink, 0, 0, (0.005 + SO101_BASE_Z) / 2);
  part(group, new RoundedBoxGeometry(0.053, 0.048, 0.004, 2, 0.002), pale, 0, 0, 0.006);
  // The metallic stem and cap match the measured cylindrical receiving surface.
  part(group, drum(0.012, top - 0.016, 16), steel, 0, 0, (top - 0.012) * 0.5);
  // An anodized protective shroud around the lower post keeps the fixture
  // anchored visually, while the full gripping envelope above remains clear.
  const shroud = part(
    group,
    new THREE.CylinderGeometry(0.017, 0.027, 0.063, 8).rotateX(Math.PI / 2),
    steel,
    0,
    0,
    0.039,
  );
  shroud.rotation.z = Math.PI / 8;
  const front = part(
    group,
    new RoundedBoxGeometry(0.032, 0.002, 0.047, 1, 0.001),
    trim,
    0,
    -0.02,
    0.037,
  );
  front.rotation.x = -0.14;
  for (const z of [0.021, 0.026, 0.031])
    part(group, new THREE.BoxGeometry(0.02, 0.001, 0.0014), ink, 0, -0.022, z);
  part(group, drum(0.014, 0.005, 16), ink, 0, 0, 0.074);
  part(
    group,
    new THREE.CylinderGeometry(0.028, 0.013, 0.013, 20).rotateX(Math.PI / 2),
    steel,
    0,
    0,
    top - 0.0145,
  );
  part(group, drum(0.032, 0.008, 32), ink, 0, 0, top - 0.004);
  part(group, drum(0.0321, 0.0022, 32), trim, 0, 0, top - 0.0046);
  part(group, drum(0.0316, 0.0007, 32), pale, 0, 0, top - 0.0003);
  const rehearsal = new THREE.Group();
  group.add(rehearsal);
  for (let k = 0; k < 3; k++) {
    const a = (k * 2 * Math.PI) / 3 + Math.PI / 6,
      x = 0.026 * Math.cos(a),
      y = 0.026 * Math.sin(a);
    part(
      rehearsal,
      new THREE.RingGeometry(0.0022, 0.0034, 16),
      steel,
      x,
      y,
      top + 0.00009,
    ).castShadow = false;
    part(rehearsal, new THREE.CircleGeometry(0.0022, 16), ink, x, y, top + 0.0001).castShadow =
      false;
  }
  // Floating labels would misidentify the site at an oblique viewing angle.
  // These are small inclined ID plates attached directly to the station foot.
  const labelX = [-0.031, -0.03, 0.021][index];
  part(
    group,
    new THREE.BoxGeometry(Math.abs(labelX) + 0.018, 0.037, 0.004),
    ink,
    labelX / 2,
    -0.029,
    0.005,
  );
  const badge = new THREE.Group();
  badge.position.set(labelX, -0.047, 0.016);
  badge.rotation.x = 0.86;
  group.add(badge);
  const w = index === 1 ? 0.068 : 0.06;
  part(badge, new RoundedBoxGeometry(w + 0.004, 0.022, 0.003, 1, 0.0015), ink);
  const face = part(
    badge,
    new THREE.PlaneGeometry(w, 0.019),
    sign(name, '#27474d', '#fbf3d8'),
    0,
    0,
    0.0016,
  );
  face.castShadow = false;
  return rehearsal;
}

function practiceBlock() {
  const group = new THREE.Group();
  const shell = ply('#ffce55', 0.47, 0.09),
    ID = ply('#344f58', 0.52, 0.13),
    paper = ply('#f7ebbc', 0.61, 0.04);
  part(group, new RoundedBoxGeometry(0.032, 0.032, 0.0357, 2, 0.002), shell);
  part(
    group,
    new RoundedBoxGeometry(0.0321, 0.0321, 0.0035, 2, 0.0009),
    ply('#ffe39a', 0.51, 0.13),
    0,
    0,
    0.01625,
  );
  part(group, new RoundedBoxGeometry(0.032, 0.032, 0.0013, 1, 0.0004), ID, 0, 0, 0.0138);
  // A colored band and asymmetric face markings reveal real rotation as well
  // as translation when the padded jaws lift or release the training block.
  part(group, new RoundedBoxGeometry(0.03205, 0.03205, 0.0045, 1, 0.001), ID, 0, 0, -0.01);
  for (const side of [-1, 1]) {
    const panel = part(
      group,
      new THREE.PlaneGeometry(0.019, 0.0105),
      ID,
      0,
      side * 0.016025,
      0.004,
    );
    panel.rotation.x = (-side * Math.PI) / 2;
    const glass = part(
      group,
      new THREE.PlaneGeometry(0.016, 0.0078),
      ply('#90b4ad', 0.33, 0.17),
      0,
      side * 0.01605,
      0.004,
    );
    glass.rotation.x = (-side * Math.PI) / 2;
    const face = part(
      group,
      new THREE.PlaneGeometry(0.0047, 0.0047),
      paper,
      -0.003,
      side * 0.016075,
      0.004,
    );
    face.rotation.x = (-side * Math.PI) / 2;
    face.rotateZ(Math.PI / 4);
  }
  const tag = part(group, new THREE.CircleGeometry(0.0052, 6), ID, 0, 0, 0.01805);
  tag.castShadow = false;
  group.matrixAutoUpdate = false;
  return group;
}

function zoneSignal(parent, position) {
  const root = new THREE.Group(),
    ink = new THREE.MeshBasicMaterial({ color: '#c19959', toneMapped: false });
  root.position.set(position[0], position[1], -0.0022);
  for (let i = 0; i < 4; i++) {
    const arc = part(
      root,
      new THREE.RingGeometry(
        sharedRadius - 0.0018,
        sharedRadius + 0.0004,
        14,
        1,
        i * Math.PI * 0.5 + 0.1,
        Math.PI * 0.5 - 0.2,
      ),
      ink,
    );
    arc.castShadow = false;
  }
  parent.add(root);
  return ink;
}

export class MedicalView {
  constructor(engine, fieldLinks) {
    this.root = new THREE.Group();
    const fixed = new THREE.Group(),
      moving = new THREE.Group(),
      stations = new THREE.Group();
    this.root.add(fixed, moving);
    moving.userData.layer = 'arm';
    fixed.add(stations);
    const position = fixturePositions(engine);
    const room = makeMedicalRoom(position, sharedRadius, [
      [-0.241, 0],
      [0.241, 0.022],
    ]);
    this.room = room;
    fixed.add(room.root);
    this.board = room.board;
    this.stations = stations;
    this.rehearsal = padNames.map((name, index) =>
      stationFixture(stations, name, position[name], index),
    );
    this.signal = zoneSignal(moving, position.EXCHANGE);
    this.links = [
      ...attachArm(moving, fieldLinks, 'left', engine),
      ...attachArm(moving, fieldLinks, 'right', engine),
    ];
    const sample = practiceBlock();
    moving.add(sample);
    this.links.push({ id: engine.geomNames.indexOf('sample'), object: sample });
    this.update(engine);
  }

  configure(chapter) {
    this.room.setChapter(chapter);
    for (const collar of this.rehearsal) collar.visible = chapter >= 6;
  }

  update(engine) {
    for (const { id, object } of this.links) align(object, engine.data, id);
    const state = engine.medicalState();
    const arms = state?.arms;
    const occupied = arms?.left?.inExchange ? 'left' : arms?.right?.inExchange ? 'right' : 'free';
    const code = state?.impact ? 'stop' : occupied;
    if (code !== this.code) {
      this.signal.color.set(
        { left: '#18766d', right: '#c26547', free: '#c19959', stop: '#b64244' }[code],
      );
      this.code = code;
    }
  }
}

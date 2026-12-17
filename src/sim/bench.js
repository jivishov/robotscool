import { tr } from '../i18n/index.js';
import { atTargetAngle, PAN_PIVOT_X, SO101_BASE_Z } from './joints.js';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export function material(color, roughness = 0.62, metalness = 0.12) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function part(parent, geometry, finish, x, y, z) {
  const mesh = new THREE.Mesh(geometry, finish);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function cylinder(radius, height, sides = 48) {
  return new THREE.CylinderGeometry(radius, radius, height, sides).rotateX(Math.PI / 2);
}

const MAT_WIDTH = 0.547;
const MAT_DEPTH = 0.356;
const MAT_CENTER_X = 0.12;

/** Screen-printed direction scale registered to the calibrated shoulder-pan axis. */
function printBearingScale(ctx, width, height, mars) {
  ctx.save();
  ctx.translate(width * (0.5 + (PAN_PIVOT_X - MAT_CENTER_X) / MAT_WIDTH), height / 2);
  ctx.scale(width / MAT_WIDTH, height / MAT_DEPTH);
  const radius = 0.177;
  const rad = Math.PI / 180;
  for (const side of [-1, 1]) {
    const color = side < 0 ? '#a1b8fc' : '#ffc789';
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    // A trail of five-degree hashes leads toward the signed arrowhead. The moving
    // pointer crosses this inner scale and ends on the separate, outer goal track.
    ctx.beginPath();
    ctx.arc(0, 0, radius, side * 3 * rad, side * 48 * rad, side < 0);
    ctx.lineWidth = 0.0038;
    ctx.stroke();
    for (let degrees = 5; degrees <= 45; degrees += 5) {
      const a = side * degrees * rad;
      const major = degrees % 15 === 0;
      const end = radius - (major ? 0.014 : 0.008);
      ctx.beginPath();
      ctx.moveTo(radius * Math.cos(a), radius * Math.sin(a));
      ctx.lineTo(end * Math.cos(a), end * Math.sin(a));
      ctx.lineWidth = major ? 0.0032 : 0.0015;
      ctx.stroke();
    }
    ctx.save();
    ctx.rotate(side * 48 * rad);
    ctx.beginPath();
    ctx.moveTo(radius - 0.007, -side * 0.004);
    ctx.lineTo(radius + 0.007, -side * 0.004);
    ctx.lineTo(radius, side * 0.012);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // A signed terminal identifies each direction independently of its color.
    const a = side * 59 * rad;
    const x = radius * Math.cos(a),
      y = radius * Math.sin(a);
    ctx.beginPath();
    ctx.moveTo(x - 0.014, y - 0.013);
    ctx.lineTo(x + 0.009, y - 0.013);
    ctx.lineTo(x + 0.014, y - 0.008);
    ctx.lineTo(x + 0.014, y + 0.013);
    ctx.lineTo(x - 0.014, y + 0.013);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#233844';
    ctx.lineWidth = 0.0035;
    ctx.beginPath();
    ctx.moveTo(x - 0.0075, y);
    ctx.lineTo(x + 0.0075, y);
    if (side > 0) {
      ctx.moveTo(x, y - 0.0075);
      ctx.lineTo(x, y + 0.0075);
    }
    ctx.stroke();
  }
  ctx.fillStyle = '#fff0d4';
  ctx.fillRect(radius - 0.012, -0.0013, 0.021, 0.0026);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  // Stamp in pixel space to preserve crisp lettering on high-density displays.
  ctx.scale(0.001, 0.001);
  ctx.font = 'bold 21px monospace';
  ctx.fillText('0°', (radius - 0.03) * 1000, -2);

  // A small printed key identifies the scale from the learner's side of the kit.
  // Its split dial uses the same two inks as the bearing marks across the mat.
  ctx.translate(-32, 120);
  ctx.fillStyle = '#263b51';
  ctx.strokeStyle = '#b0c4d1';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(97, 0);
  ctx.lineTo(104, 7);
  ctx.lineTo(104, 23);
  ctx.lineTo(0, 23);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.lineWidth = 2.4;
  for (const [start, end, color] of [
    [145, 267, '#a1b8fc'],
    [273, 395, '#ffc789'],
  ]) {
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.arc(12, 13, 7, start * rad, end * rad);
    ctx.stroke();
  }
  ctx.strokeStyle = '#fff0d4';
  ctx.beginPath();
  ctx.moveTo(12, 14);
  ctx.lineTo(15, 8);
  ctx.stroke();
  ctx.textAlign = 'left';
  ctx.font = mars ? 'bold 10px monospace' : 'bold 14px monospace';
  ctx.fillStyle = '#fff0d4';
  ctx.fillText(mars ? tr('EMBER STATION') : tr('BASE TURN'), 23, 12, 77);
  ctx.restore();
}

// Contour ink describes the fictional survey site on the flat work mat. The physics
// surface remains planar so these printed ridges never masquerade as colliders.
function printSurveyContours(ctx, width, height) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(35, 35, width - 70, height - 70);
  ctx.clip();
  const landforms = [
    [0.08, 0.35, 0.16, 0.23],
    [0.83, 0.18, 0.21, 0.17],
    [0.5, 0.84, 0.28, 0.12],
  ];
  for (const [cx, cy, rx, ry] of landforms) {
    for (let band = 1; band <= 7; band++) {
      const r = 0.26 + band * 0.12;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const a = (i * Math.PI) / 50;
        const ridges = r * (1 + 0.12 * Math.sin(3 * a + cx * 8) + 0.07 * Math.cos(5 * a + cy * 6));
        const x = (cx + rx * ridges * Math.cos(a)) * width,
          y = (cy + ry * ridges * Math.sin(a)) * height;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = band % 3 === 0 ? 'rgba(244,170,118,.55)' : 'rgba(235,160,120,.33)';
      ctx.lineWidth = band % 3 === 0 ? 3.0 : 1.6;
      ctx.stroke();
    }
  }
  ctx.restore();
}

function markingTexture(mars = false) {
  // Three pixels per millimetre keeps the 20 mm grid square on the
  // 547 × 356 mm mat and the printed ruler in real centimetres.
  const pixelsPerMeter = 3000;
  const width = Math.round(MAT_WIDTH * pixelsPerMeter),
    height = Math.round(MAT_DEPTH * pixelsPerMeter);
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = mars ? '#613f3e' : '#344a60';
  ctx.fillRect(0, 0, width, height);
  const step = 0.02 * pixelsPerMeter,
    left = (width - 26 * step) / 2,
    top = (height - 16 * step) / 2;
  if (mars) printSurveyContours(ctx, width, height);
  ctx.strokeStyle = mars ? '#735455' : '#475e76';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  for (let x = left; x <= width - left; x += step) {
    ctx.moveTo(x, top);
    ctx.lineTo(x, height - top);
  }
  for (let y = top; y <= height - top; y += step) {
    ctx.moveTo(left, y);
    ctx.lineTo(width - left, y);
  }
  ctx.stroke();
  ctx.strokeStyle = mars ? '#ad8574' : '#7891a5';
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  for (let x = left; x <= width - left; x += step * 2) {
    for (let y = top; y <= height - top; y += step * 2) {
      ctx.moveTo(x - 4, y);
      ctx.lineTo(x + 4, y);
      ctx.moveTo(x, y - 4);
      ctx.lineTo(x, y + 4);
    }
  }
  ctx.stroke();
  // Metric graduations and fixture registration marks engraved into the work mat.
  ctx.fillStyle = '#a3b6be';
  ctx.font = '21px monospace';
  for (let x = left; x <= width - left; x += step) {
    ctx.fillRect(x, height - 32, 2, 8);
    if ((x - left) % (step * 4) === 0)
      ctx.fillText(String(((x - left) / step) * 2), x + 5, height - 20);
  }
  ctx.fillText(tr('cm'), width - left - 36, height - 20);
  printBearingScale(ctx, width, height, mars);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function makeBench(scene) {
  const bottom = material('#212d40', 0.56, 0.34),
    edge = material('#4b5f78', 0.38, 0.48);
  const slab = new RoundedBoxGeometry(0.56, 0.369, 0.015, 3, 0.006);
  const mat = part(scene, slab, bottom, 0.12, 0, -0.018);
  part(scene, new RoundedBoxGeometry(0.558, 0.367, 0.010, 3, 0.0035), edge, 0.12, 0, SO101_BASE_Z - 0.0051);
  const top = new THREE.MeshStandardMaterial({
    map: markingTexture(),
    roughness: 0.9,
    metalness: 0.06,
  });
  part(scene, new THREE.PlaneGeometry(MAT_WIDTH, MAT_DEPTH), top, MAT_CENTER_X, 0, SO101_BASE_Z);
  const screw = material('#acbac0', 0.35, 0.7);
  const hole = material('#202d3a', 0.9);
  for (const x of [-0.148, 0.388])
    for (const y of [-0.171, 0.171]) {
      part(scene, cylinder(0.0045, 0.0019, 20), screw, x, y, SO101_BASE_Z + 0.0009);
      part(scene, cylinder(0.0019, 0.0009, 6), hole, x, y, SO101_BASE_Z + 0.0021);
    }
  const backing = Object.assign(document.createElement('canvas'), { width: 256, height: 256 });
  const context = backing.getContext('2d');
  const glow = context.createRadialGradient(126, 130, 9, 126, 130, 126);
  glow.addColorStop(0, '#304156');
  glow.addColorStop(0.52, '#243245');
  glow.addColorStop(1, '#162238');
  context.fillStyle = glow;
  context.fillRect(0, 0, 256, 256);
  const groundMap = new THREE.CanvasTexture(backing);
  groundMap.colorSpace = THREE.SRGBColorSpace;
  const ground = new THREE.MeshStandardMaterial({ map: groundMap, roughness: 0.97 });
  const floor = part(scene, new THREE.PlaneGeometry(2.15, 2.15, 4, 4), ground, 0.12, 0, -0.026);
  floor.castShadow = false;
  const earthMap = top.map;
  let marsMap;
  return {
    slab: mat,
    setMars(mars) {
      const map = mars ? (marsMap ??= markingTexture(true)) : earthMap;
      if (top.map === map) return false;
      top.map = map;
      return true;
    },
    dispose() {
      earthMap.dispose();
      marsMap?.dispose();
      top.map = null;
    },
  };
}

function stamp(text, color) {
  const el = Object.assign(document.createElement('canvas'), { width: 192, height: 96 });
  const c = el.getContext('2d');
  c.fillStyle = color;
  c.textBaseline = 'middle';
  c.textAlign = 'center';
  c.font = 'bold 44px monospace';
  c.fillText(text, 96, 48, 184);
  const tex = new THREE.CanvasTexture(el);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
}

export function makeGuide() {
  const root = new THREE.Group();
  const positions = [];
  const radius = 0.253,
    yaw = PAN_PIVOT_X;
  for (let a = -110; a <= 110; a += 5) {
    const r = (a * Math.PI) / 180;
    if (Math.abs(Math.sin(r) * radius) > 0.162) continue;
    const len = a % 30 === 0 ? 0.01 : 0.004;
    positions.push(
      yaw + Math.cos(r) * (radius - len),
      -Math.sin(r) * (radius - len),
      0.001,
      yaw + Math.cos(r) * radius,
      -Math.sin(r) * radius,
      0.001
    );
  }
  const marks = new THREE.BufferGeometry();
  marks.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  root.add(
    new THREE.LineSegments(
      marks,
      new THREE.LineBasicMaterial({ color: '#789590', transparent: true, opacity: 0.75 })
    )
  );
  const sectors = new THREE.Group();
  const sectorInk = new THREE.MeshBasicMaterial({ color: '#ffd0a1', toneMapped: false });
  for (const degrees of [-30, 0, 30]) {
    const a = (degrees * Math.PI) / 180;
    const x = yaw + Math.cos(a) * 0.232,
      y = -Math.sin(a) * 0.232;
    part(sectors, new THREE.RingGeometry(0.01, 0.0125, 6), sectorInk, x, y, 0.0014).castShadow =
      false;
    const label = degrees > 0 ? `+${degrees}°` : `${degrees}°`;
    part(
      sectors,
      new THREE.PlaneGeometry(0.074, 0.033),
      stamp(label, '#ffdab2'),
      x + 0.039,
      y,
      0.0014
    ).castShadow = false;
  }
  sectors.visible = false;
  root.add(sectors);
  const marker = new THREE.Group();
  root.add(marker);
  const pointer = new THREE.Group();
  root.add(pointer);
  pointer.position.set(yaw, 0, 0.0015);
  const pointerInk = new THREE.MeshBasicMaterial({ color: '#fff0bd', toneMapped: false });
  const dot = part(pointer, new THREE.CircleGeometry(0.004, 24), pointerInk, 0.232, 0, 0);
  dot.castShadow = false;
  const dashPositions = [];
  for (let x = 0.107; x < 0.222; x += 0.012) dashPositions.push(x, 0, 0, x + 0.006, 0, 0);
  const dotted = new THREE.BufferGeometry();
  dotted.setAttribute('position', new THREE.Float32BufferAttribute(dashPositions, 3));
  pointer.add(
    new THREE.LineSegments(
      dotted,
      new THREE.LineBasicMaterial({ color: '#babda3', transparent: true, opacity: 0.7 })
    )
  );
  const light = new THREE.MeshBasicMaterial({ color: '#b5e781', toneMapped: false });
  const ring = part(marker, new THREE.RingGeometry(0.0155, 0.018, 48), light, 0, 0, 0);
  ring.castShadow = false;
  for (let i = 0; i < 4; i++) {
    const angle = (Math.PI / 2) * i;
    const tick = part(
      marker,
      new THREE.PlaneGeometry(0.005, 0.0015),
      light,
      0.02 * Math.cos(angle),
      0.02 * Math.sin(angle),
      0
    );
    tick.rotation.z = angle;
    tick.castShadow = false;
  }
  // An illuminated patch and a solid dark tick remain legible on the printed ring
  // in the low home view. Both lie within its footprint, including when seen from above.
  const confirmed = new THREE.Group();
  marker.add(confirmed);
  const green = new THREE.MeshBasicMaterial({ color: '#a9ecc2', toneMapped: false });
  const ink = new THREE.MeshBasicMaterial({ color: '#113f35', toneMapped: false });
  part(confirmed, new THREE.CircleGeometry(0.0153, 48), green, 0, 0, 0.0003).castShadow = false;
  const check = new THREE.Shape();
  check.moveTo(-0.0112, 0.001);
  check.lineTo(-0.008, 0.0043);
  check.lineTo(-0.0035, -0.0022);
  check.lineTo(0.0072, 0.0098);
  check.lineTo(0.0107, 0.0065);
  check.lineTo(-0.0037, -0.0095);
  check.closePath();
  const tick = part(confirmed, new THREE.ShapeGeometry(check), ink, 0, 0, 0.0006);
  tick.rotation.z = 0.38;
  tick.castShadow = false;
  confirmed.visible = false;
  let label, targetAngle;
  return {
    root,
    update(baseRadians) {
      pointer.rotation.z = -baseRadians;
      confirmed.visible =
        marker.visible && atTargetAngle(THREE.MathUtils.radToDeg(baseRadians), targetAngle);
      dot.visible = !confirmed.visible;
    },
    set(angle, scanSectors = false) {
      sectors.visible = scanSectors;
      targetAngle = angle;
      if (label) {
        marker.remove(label);
        label.material.map.dispose();
        label.material.dispose();
        label.geometry.dispose();
        label = null;
      }
      marker.visible = Number.isFinite(angle);
      pointer.visible = marker.visible || scanSectors;
      if (!marker.visible) return;
      const a = (angle * Math.PI) / 180;
      marker.position.set(yaw + Math.cos(a) * 0.232, -Math.sin(a) * 0.232, 0.0014);
      label = part(
        marker,
        new THREE.PlaneGeometry(0.079, 0.039),
        stamp(`${angle}°`, '#def5b8'),
        0.044,
        0,
        0
      );
      label.castShadow = false;
    },
  };
}

function stationBadge(key) {
  const canvas = Object.assign(document.createElement('canvas'), { width: 144, height: 128 });
  const c = canvas.getContext('2d');
  c.beginPath();
  c.moveTo(15, 5);
  c.lineTo(118, 5);
  c.lineTo(138, 25);
  c.lineTo(138, 111);
  c.lineTo(127, 122);
  c.lineTo(15, 122);
  c.lineTo(5, 112);
  c.lineTo(5, 15);
  c.closePath();
  c.fillStyle = key === 'A' ? '#a6baff' : '#ddf26e';
  c.fill();
  c.lineWidth = 7;
  c.strokeStyle = '#253246';
  c.stroke();
  c.fillStyle = '#202d44';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = 'bold 87px sans-serif';
  c.fillText(key, 72, 68);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false });
}

export function dressStand(object, key) {
  const metal = material('#37445a', 0.34, 0.56),
    cap = material('#4e6274', 0.65, 0.18);
  // The MuJoCo anchor for each plinth is the center of its top cap.
  const plinth = new THREE.Group();
  plinth.position.z = -0.049;
  object.add(plinth);
  const half = 0.053;
  part(plinth, cylinder(0.025, 0.008 - SO101_BASE_Z), metal, 0, 0, -half + 0.004 + SO101_BASE_Z / 2);
  part(plinth, cylinder(0.009, 0.089, 18), metal, 0, 0, 0);
  part(plinth, cylinder(0.026, 0.008), cap, 0, 0, half - 0.004);
  part(
    plinth,
    cylinder(0.0262, 0.0015),
    material(key === 'A' ? '#9db2f5' : '#ddf26e'),
    0,
    0,
    half - 0.0045
  );
  const label = part(
    plinth,
    new THREE.PlaneGeometry(0.042, 0.021),
    stamp(key, '#e9f1d9'),
    key === 'A' ? 0.038 : 0,
    key === 'A' ? 0 : -0.038,
    -half + SO101_BASE_Z + 0.0003
  );
  label.castShadow = false;
  // The delivery stands carry matching clip-on station flags. The original floor
  // letters stay visible overhead while the flags face the home camera.
  // Put A's flag to the right of the post so B's cap cannot mask it.
  const offset = key === 'A' ? 0.022 : 0;
  if (offset) part(plinth, new THREE.BoxGeometry(offset, 0.005, 0.009), metal, offset/2, -0.006, 0.001);
  const badge = part(
    plinth,
    new THREE.PlaneGeometry(0.032, 0.029),
    stationBadge(key),
    offset,
    -0.011,
    0.001
  );
  badge.rotation.x = Math.PI * 0.45;
  badge.castShadow = false;
}

export function sampleMesh() {
  const cube = new THREE.Group();
  part(
    cube,
    new RoundedBoxGeometry(0.032, 0.032, 0.036, 3, 0.002),
    material('#bbda76', 0.5, 0.03),
    0,
    0,
    0
  );
  const label = part(
    cube,
    new THREE.PlaneGeometry(0.026, 0.013),
    stamp('+', '#46602e'),
    0,
    0,
    0.0181
  );
  label.castShadow = false;
  return cube;
}

// Printed on the simulated container during Mars sample operations.
export function coreLabel(sample) {
  const label = part(
    sample,
    new THREE.PlaneGeometry(0.03, 0.019),
    stamp(tr('CORE'), '#34412e'),
    0,
    -0.01615,
    0.001
  );
  label.rotation.x = Math.PI / 2;
  label.castShadow = false;
  label.visible = false;
  return label;
}

// The capsule has the same square grip faces and height as the free collider.
// The narrow metal ends and inset specimen window identify it at arm scale.
export function dressMarsSample() {
  const group=new THREE.Group();
  const metal=material('#c0beae',.47,.47), bronze=material('#c79557',.48,.36);
  const shell=material('#efe2b5',.53,.16), seal=material('#454b47',.61,.1);
  part(group,new RoundedBoxGeometry(.0318,.0318,.0346,2,.0021),shell,0,0,0);
  for(const sign of [-1,1]){
    part(group,new RoundedBoxGeometry(.032,.032,.003,1,.0008),metal,0,0,sign*.0165);
    part(group,new THREE.BoxGeometry(.03185,.03185,.0013),bronze,0,0,sign*.0118);
  }
  part(group,new THREE.BoxGeometry(.012,.00075,.012),seal,-.006,-.0158,.0002);
  part(group,new THREE.BoxGeometry(.008,.00045,.009),material('#9d5e40'),-.006,-.01622,.0002);
  const label=part(group,new THREE.PlaneGeometry(.012,.007),stamp(tr('CORE'),'#303b39'),.007,-.01615,.001);
  label.rotation.x=Math.PI/2;label.castShadow=false;
  return group;
}

export function dressMarsStand(key) {
  const g=new THREE.Group(),steel=material('#79786c',.47,.48),stone=material('#9c8872',.82,.09);
  const trim=material(key==='A'?'#acc3cc':'#d6c583',.53,.27),dark=material('#4d514d');
  part(g,cylinder(.0255,.008),stone,0,0,-.1878);
  part(g,cylinder(.009,.173,12),steel,0,0,-.095);
  const flat=new THREE.CylinderGeometry(.013,.030,.030,6).rotateX(Math.PI/2);
  part(g,flat,stone,0,0,-.174);
  for(const z of [-.15,-.088,-.035]) part(g,cylinder(.0107,.004,12),dark,0,0,z);
  part(g,new THREE.CylinderGeometry(.024,.012,.012,10).rotateX(Math.PI/2),steel,0,0,-.010);
  part(g,cylinder(.026,.008,20),dark,0,0,0);
  part(g,cylinder(.0262,.002,20),trim,0,0,-.0012);
  const flag=part(g,new THREE.PlaneGeometry(.029,.026),stationBadge(key),0,-.012,-.041);
  flag.rotation.x=Math.PI/2;
  return g;
}

import { tr } from '../i18n/index.js';
import * as THREE from 'three';
import { SO101_BASE_Z } from './joints.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const W = 0.78,
  D = 0.49;
const teal = '#14756f',
  coral = '#a24b38',
  ink = '#304c53';
export const ply = (color, roughness = 0.64, metalness = 0.11) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

export function part(parent, geometry, material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function rounded(w, d, h, r) {
  return new RoundedBoxGeometry(w, d, h, 2, r);
}
export function drum(radius, height, n = 24) {
  return new THREE.CylinderGeometry(radius, radius, height, n).rotateX(Math.PI / 2);
}
function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return { c, ctx: c.getContext('2d') };
}
function texture(c) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
export function sign(text, background, foreground) {
  const { c, ctx } = canvas(384, 96);
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, 384, 96);
  ctx.fillStyle = foreground;
  ctx.font = '700 56px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 192, 50, 356);
  return new THREE.MeshBasicMaterial({ map: texture(c), toneMapped: false });
}

function cityWindow() {
  const { c, ctx } = canvas(1280, 384);
  const sky = ctx.createLinearGradient(0, 0, 0, 360);
  sky.addColorStop(0, '#b9d6d8');
  sky.addColorStop(0.73, '#dce8df');
  sky.addColorStop(1, '#f1e7cb');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, c.width, c.height);
  // A softly frosted, fictional city view. Overlapping blocks and glazing
  // suggest the Houston research district without copying a specific building.
  let seed = 38312;
  const random = () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const glow = ctx.createRadialGradient(245, 170, 6, 245, 170, 340);
  glow.addColorStop(0, 'rgba(255,245,215,.55)');
  glow.addColorStop(1, 'rgba(255,255,230,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, c.width, c.height);
  for (let pass = 0; pass < 2; pass++) {
    let x = -40;
    while (x < 1320) {
      const width = 20 + random() * 60,
        gap = 8 + random() * 23;
      const cluster = 0.4 + (0.6 * (1 + Math.cos((x - 200) * 0.013))) / 2;
      const height = 22 + random() * 105 * cluster + pass * 21;
      const baseline = 303 + pass * 21,
        y = baseline - height;
      ctx.fillStyle = pass ? '#8da8a8' : '#b4c9c6';
      ctx.fillRect(x, y, width, height);
      ctx.fillStyle = pass ? '#a3b9b5' : '#bfcec9';
      ctx.beginPath();
      ctx.moveTo(x + width, y);
      ctx.lineTo(x + width + 10, y + 5);
      ctx.lineTo(x + width + 10, baseline);
      ctx.lineTo(x + width, baseline);
      ctx.fill();
      if (random() > 0.55) ctx.fillRect(x + width * 0.25, y - 5 - random() * 13, width * 0.42, 17);
      ctx.fillStyle = pass ? '#baccc3' : '#c8d5cd';
      for (let row = y + 9; row < baseline; row += 7) ctx.fillRect(x + 3, row, width - 6, 1.65);
      x += width + gap;
    }
  }
  for (let pass = 0; pass < 3; pass++) {
    ctx.fillStyle = ['#adbeb0', '#91ac9b', '#799b8c'][pass];
    for (let i = 0; i < 115; i++) {
      const x = random() * 1340 - 30,
        r = 10 + random() * 22;
      ctx.beginPath();
      ctx.ellipse(x, 330 + pass * 15 + random() * 11, r * 1.6, r, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const softened = canvas(1280, 384);
  softened.ctx.filter = 'blur(1.4px)';
  softened.ctx.drawImage(c, -2, -2, 1284, 388);
  softened.ctx.filter = 'none';
  softened.ctx.fillStyle = 'rgba(228,242,233,.15)';
  softened.ctx.fillRect(0, 0, 1280, 384);
  const view = texture(softened.c);
  view.wrapS = THREE.RepeatWrapping;
  view.repeat.x = 2.15;
  view.offset.x = (1 - view.repeat.x) / 2;
  return new THREE.MeshBasicMaterial({ map: view, toneMapped: false });
}

function workSurface(fixtures, exchangeRadius) {
  const { c, ctx } = canvas(W * 2300, D * 2300),
    px = (x) => (x / W + 0.5) * c.width,
    py = (y) => (0.5 - y / D) * c.height;
  ctx.fillStyle = '#d8e5df';
  ctx.fillRect(0, 0, c.width, c.height);
  const sheen = ctx.createLinearGradient(0, 0, c.width, c.height);
  sheen.addColorStop(0, '#b6cac1');
  sheen.addColorStop(0.49, '#acbfb7');
  sheen.addColorStop(1, '#a5bbb1');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = 'rgba(60,100,90,.28)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = -0.38; x <= 0.38; x += 0.025)
    for (let y = -0.22; y <= 0.22; y += 0.025) {
      if (Math.abs(x) < 0.18 && Math.abs(y) < 0.13) continue;
      const i = px(x),
        j = py(y);
      ctx.moveTo(i - 3, j);
      ctx.lineTo(i + 3, j);
      ctx.moveTo(i, j - 3);
      ctx.lineTo(i, j + 3);
    }
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(55,91,85,.50)';
  ctx.beginPath();
  ctx.roundRect(11, 11, c.width - 22, c.height - 22, 20);
  ctx.stroke();
  // A pair of reusable silicone rehearsal fields identifies each hand's
  // station without implying there is a physical wall between the manipulators.
  for (const [i, name] of ['PICKUP', 'OUTPUT'].entries()) {
    const [x, y] = fixtures[name];
    const rx = px(x) - 105,
      ry = py(y) - 103;
    ctx.fillStyle = i ? 'rgba(168,106,89,.12)' : 'rgba(64,127,120,.12)';
    ctx.strokeStyle = i ? 'rgba(137,96,78,.50)' : 'rgba(62,112,108,.53)';
    ctx.beginPath();
    ctx.roundRect(rx, ry, 210, 206, 21);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 7]);
    ctx.beginPath();
    ctx.roundRect(rx + 8, ry + 8, 194, 190, 17);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  const keys = ['PICKUP', 'EXCHANGE', 'OUTPUT'];
  const route = keys.map((key) => fixtures[key]);
  const mid = route[1];
  ctx.fillStyle = 'rgba(229,185,91,.13)';
  ctx.strokeStyle = '#b69b66';
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 9]);
  ctx.beginPath();
  ctx.ellipse(
    px(mid[0]),
    py(mid[1]),
    (exchangeRadius / W) * c.width,
    (exchangeRadius / D) * c.height,
    0,
    0,
    Math.PI * 2,
  );
  ctx.fill();
  ctx.stroke();
  ctx.setLineDash([]);
  for (let i = 0; i < 2; i++) {
    const a = route[i],
      b = route[i + 1],
      ax = px(a[0]),
      ay = py(a[1]),
      bx = px(b[0]),
      by = py(b[1]);
    const x = ax + (bx - ax) * 0.5,
      y = ay + (by - ay) * 0.5;
    ctx.strokeStyle = i ? '#ad7661' : '#588a7c';
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 8]);
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.atan2(by - ay, bx - ax));
    ctx.fillStyle = ctx.strokeStyle;
    ctx.beginPath();
    ctx.moveTo(7, 0);
    ctx.lineTo(-5, -5);
    ctx.lineTo(-5, 5);
    ctx.fill();
    ctx.restore();
  }
  for (const [i, key] of keys.entries()) {
    const pos = fixtures[key],
      x = px(pos[0]),
      y = py(pos[1]),
      r = (0.039 / W) * c.width;
    ctx.strokeStyle = [teal, '#95753f', coral][i];
    ctx.lineWidth = 3;
    ctx.beginPath();
    if (i === 0) ctx.arc(x, y, r, 0, Math.PI * 2);
    else if (i === 1) {
      ctx.moveTo(x, y - r);
      ctx.lineTo(x + r, y);
      ctx.lineTo(x, y + r);
      ctx.lineTo(x - r, y);
      ctx.closePath();
    } else ctx.roundRect(x - r, y - r, r * 2, r * 2, 9);
    ctx.stroke();
  }
  return texture(c);
}

function plaque(parent, label, x, y, width, bg, fg) {
  const signFace = part(
    parent,
    new THREE.PlaneGeometry(width, 0.018),
    sign(label, bg, fg),
    x,
    y,
    SO101_BASE_Z + 0.0004,
  );
  signFace.castShadow = false;
}

export function makeMedicalRoom(
  fixtures,
  exchangeRadius = 0.065,
  bases = [
    [-0.241, 0],
    [0.241, 0.01],
  ],
) {
  const root = new THREE.Group();
  const mineral = ply('#dddcd0', 0.51, 0.13),
    alloy = ply('#849393', 0.37, 0.5);
  // The mat top sits at the same height as the shared LabBench floor.
  part(
    root,
    rounded(W + 0.052, D + 0.045, 0.028, 0.009),
    ply('#5e7472', 0.53, 0.27),
    0,
    0,
    -0.0288,
  );
  part(root, rounded(W + 0.049, D + 0.042, 0.016, 0.007), mineral, 0, 0, -0.013);
  part(root, rounded(W + 0.004, D + 0.005, 0.004, 0.003), ply('#96aca2'), 0, 0, SO101_BASE_Z - 0.0021);
  const board = part(
    root,
    new THREE.PlaneGeometry(W, D),
    new THREE.MeshStandardMaterial({
      map: workSurface(fixtures, exchangeRadius),
      roughness: 0.86,
      metalness: 0.06,
    }),
    0,
    0,
    SO101_BASE_Z,
  );
  board.castShadow = false;
  for (const [i, side] of [tr('LEFT'), tr('RIGHT')].entries()) {
    const [x, y] = bases[i],
      color = i ? coral : teal;
    plaque(root, side, x + (i ? -0.034 : 0.034), y - 0.072, 0.06, color, '#fff7d9');
  }
  // Bake the soft contact shadows into the floor, under the actual feet.
  const { c, ctx } = canvas(510, 480);
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.translate(c.width / 2, c.height / 2);
  ctx.scale(200, -200);
  ctx.fillStyle = '#a1aeae';
  ctx.filter = 'blur(11px)';
  ctx.fillRect(-W / 2, -D / 2, W, D);
  ctx.fillStyle = '#657373';
  ctx.filter = 'blur(2.5px)';
  const feet = [];
  for (const x of [-0.338, 0.338])
    for (const y of [-0.203, 0.203]) {
      feet.push(part(root, rounded(0.076, 0.048, 0.064, 0.006), alloy, x, y, -0.074));
      ctx.fillRect(x - 0.038, y - 0.024, 0.076, 0.048);
    }
  const finish = ply('#a9bdb7', 0.79, 0.1);
  finish.map = texture(c);
  const floor = part(
    root,
    new THREE.PlaneGeometry(2.55, 2.4, 4, 4),
    finish,
    0,
    0,
    -0.106,
  );
  floor.castShadow = false;
  // Continue the floor beyond the baked contact patch in the wide view.
  const surround = part(floor, new THREE.PlaneGeometry(9, 9, 12, 12),
    ply('#a9bdb7', 0.79, 0.1), 0, 0, -.0003);
  surround.castShadow = false;
  const backdrop = new THREE.Group();
  root.add(backdrop);
  const backY = 0.351;
  const wall = part(backdrop, new THREE.BoxGeometry(2.9, 0.035, 0.7), ply('#c5d7ce', 0.8), 0, backY + 0.03, 0.2);
  const glass = part(backdrop, new THREE.PlaneGeometry(2.82, 0.37), cityWindow(), 0, backY, 0.155);
  glass.rotation.x = Math.PI / 2;
  glass.castShadow = glass.receiveShadow = false;
  const frame = ply('#a5b7b2', 0.43, 0.37);
  part(backdrop, new THREE.BoxGeometry(2.8, 0.017, 0.008), frame, 0, backY - 0.01, -0.026);
  for (const x of [-1.02, -0.411, 0.43, 1.02])
    part(backdrop, new THREE.BoxGeometry(0.008, 0.013, 0.38), frame, x, backY - 0.008, 0.155);
  // A secondary instrument counter anchors the sill in the room.
  const sillY = 0.324, sillDepth = 0.07;
  part(backdrop, rounded(2.4, sillDepth, 0.024, 0.004), mineral, 0, sillY, -0.044);
  const programPlate = part(
    root,
    new THREE.PlaneGeometry(0.136, 0.026),
    sign(tr('BAYOU SHIFT'), '#38585a', '#e9e9ce'),
    -0.208,
    -0.157,
    SO101_BASE_Z + 0.0004,
  );
  programPlate.castShadow = false;
  const exercise = part(
    root,
    new THREE.PlaneGeometry(0.124, 0.018),
    sign(tr('CARRIER RELAY'), '#c1cfc4', '#314d50'),
    -0.208,
    -0.182,
    SO101_BASE_Z + 0.0004,
  );
  exercise.castShadow = false;
  const relay = exercise.material,
    practice = sign(tr('COORDINATION'), '#c1cfc4', '#314d50');
  return {
    root,
    board,
    setStand(base) {
      // Make room behind the worktop for the shared OpenArm column.
      backdrop.position.y = base == null ? 0 : .23;
      surround.visible = base != null;
      wall.scale.set(base == null ? 1 : 3, 1, base == null ? 1 : 2.5);
      floor.position.z = base ?? -.106;
      for (const foot of feet) {
        foot.position.z = (floor.position.z - .042) / 2;
        foot.scale.z = (-.042 - floor.position.z) / .064;
      }
    },
    setCamera(camera) {
      // Cut away the wall as we orbit behind the window sill.
      backdrop.visible = camera.position.y < backdrop.position.y + sillY - sillDepth / 2;
    },
    setChapter(chapter) {
      exercise.material = chapter >= 6 ? practice : relay;
    },
    dispose() {
      const idle = exercise.material === practice ? relay : practice;
      idle.map.dispose();
      idle.dispose();
    },
  };
}

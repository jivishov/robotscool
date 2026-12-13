import { MathUtils, Matrix4, Vector3 } from 'three';

// Fit a physical height at the focus plane. Distance and height share
// units, so the same lens calculation works for metre and millimetre sets.
export function framePerspective(camera, aspect, height, distance) {
  camera.aspect = aspect;
  camera.fov = MathUtils.radToDeg(2 * Math.atan(height / (2 * distance)));
  camera.updateProjectionMatrix();
}

// Fixed roll keeps the horizon level, including directly overhead where
// the usual lookAt direction and the world up axis would be parallel.
export function focusZUp(camera, target, yaw, elevation, distance) {
  camera.rotation.set(Math.PI / 2 - elevation, 0, yaw, 'ZXY');
  camera.position.set(0, 0, distance).applyQuaternion(camera.quaternion).add(target);
  camera.updateMatrixWorld();
}

const benchDistance = 1.95;

// Support points stay on the visible geometry, even for an oblique thin link. Using the
// corners of its axis-aligned box would add a large empty volume around the elbows.
const supports = new WeakMap();
const directions = [];
for (let x = -1; x <= 1; x++) {
  for (let y = -1; y <= 1; y++) {
    for (let z = -1; z <= 1; z++) {
      if (x || y || z) directions.push([x, y, z]);
    }
  }
}

function outline(geometry) {
  if (supports.has(geometry)) return supports.get(geometry);
  const positions = geometry.attributes.position.array;
  const points = new Set();
  for (const [x, y, z] of directions) {
    let best = -Infinity, index = 0;
    for (let i = 0; i < positions.length; i += 3) {
      const score = x * positions[i] + y * positions[i + 1] + z * positions[i + 2];
      if (score > best) { best = score; index = i; }
    }
    points.add(index);
  }
  const result = Array.from(points, i => new Vector3().fromArray(positions, i));
  supports.set(geometry, result);
  return result;
}

function extent() {
  return { left: Infinity, right: -Infinity, bottom: Infinity, top: -Infinity };
}

function include(bounds, x, y) {
  bounds.left = Math.min(bounds.left, x);
  bounds.right = Math.max(bounds.right, x);
  bounds.bottom = Math.min(bounds.bottom, y);
  bounds.top = Math.max(bounds.top, y);
}

function requiredHeight(box, ratio) {
  return Math.max((box.top - box.bottom) / 0.88, (box.right - box.left) / (ratio * 0.90));
}

function centerWithin(ideal, low, high) {
  return Math.max(low, Math.min(high, ideal));
}

export class CameraFraming {
  constructor(camera, controls) {
    this.camera = camera;
    this.controls = controls;
    this.localToView = new Matrix4();
    this.point = new Vector3();
    this.right = new Vector3();
    this.up = new Vector3();
    controls.addEventListener('start', () => { this.preset = null; });
  }

  setPreset(preset, medical) {
    this.preset = preset;
    this.medical = medical;
    this.needsFit = true;
  }

  resetAim() {
    // Perspective depends on depth. Always fit from the same starting
    // point, even when loading a model or resizing triggers a second fit.
    const elevation = this.preset === 'top' ? Math.PI / 2 - 1e-6 : MathUtils.degToRad(this.medical ? 35 : 32);
    this.controls.target.set(this.medical ? 0 : .125, 0, this.medical ? .105 : .085);
    this.camera.position.set(0, -Math.cos(elevation), Math.sin(elevation))
      .multiplyScalar(benchDistance).add(this.controls.target);
    this.controls.update();
  }

  resize(ratio) {
    this.ratio = ratio;
    this.needsFit = true;
    this.setHeight(this.height ?? 0.32);
  }

  setHeight(height) {
    this.height = height;
    framePerspective(this.camera, this.ratio, height, benchDistance);
  }

  update(links, guides, slab) {
    if (!this.preset || !this.ratio) return;
    if (this.preset === 'robot') {
      if (!this.needsFit) return;
      this.controls.target.set(0, .12, .115);
      this.camera.position.set(-.94, -2.06, .88);
      this.controls.update();
      this.setHeight(Math.max(1.11, 1.22/this.ratio));
      this.needsFit = false;
      return;
    }
    if (this.needsFit) this.resetAim();
    this.camera.updateMatrixWorld();
    const working = extent();
    const measure = (root, box) => root.traverseVisible(node => {
      if (!node.geometry) return;
      const transform = this.localToView.multiplyMatrices(this.camera.matrixWorldInverse, node.matrixWorld);
      for (const vertex of outline(node.geometry)) {
        this.point.copy(vertex).applyMatrix4(transform);
        const scale = benchDistance / -this.point.z;
        include(box, this.point.x * scale, this.point.y * scale);
      }
    });
    for (const { object } of links) measure(object, working);
    measure(guides, working);

    if (!this.needsFit) {
      // Leave the workbench still during normal moves. Widen the view only when an
      // exploratory pose would cross an edge. A user-controlled camera stays put.
      const guardHeight = Math.max(
        Math.abs(working.top), Math.abs(working.bottom),
        Math.abs(working.left) / this.ratio, Math.abs(working.right) / this.ratio
      ) * 2.06;
      const next = Math.max(this.presetHeight, guardHeight);
      if (Math.abs(next - this.height) > 0.0004) this.setHeight(next);
      return;
    }

    const full = { ...working };
    measure(slab, full);
    // Frame the perimeter as well as the arm. All four corners give a
    // reliable reference for depth, even on narrow portrait screens.
    const height = requiredHeight(full, this.ratio);
    const width = height * this.ratio;
    const x = centerWithin((full.left + full.right) / 2,
      working.right - width * 0.45, working.left + width * 0.45);
    const y = centerWithin((full.bottom + full.top) / 2,
      working.top - height * 0.455, working.bottom + height * 0.425);
    this.right.setFromMatrixColumn(this.camera.matrixWorld, 0).multiplyScalar(x);
    this.up.setFromMatrixColumn(this.camera.matrixWorld, 1).multiplyScalar(y);
    this.controls.target.add(this.right).add(this.up);
    this.camera.position.add(this.right).add(this.up);
    this.controls.update();
    this.presetHeight = height;
    this.setHeight(height);
    this.needsFit = false;
  }
}

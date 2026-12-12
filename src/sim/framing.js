import { Matrix4, Vector3 } from 'three';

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

  setPreset(preset) {
    this.preset = preset;
    this.needsFit = true;
  }

  resize(ratio) {
    this.ratio = ratio;
    this.needsFit = true;
    this.setHeight(this.height ?? 0.32);
  }

  setHeight(height) {
    this.height = height;
    const h = height * 0.5, w = h * (this.ratio ?? 1);
    Object.assign(this.camera, { left: -w, right: w, top: h, bottom: -h });
    this.camera.updateProjectionMatrix();
  }

  update(links, guides, slab) {
    if (!this.preset || !this.ratio) return;
    this.camera.updateMatrixWorld();
    const working = extent();
    const measure = (root, box) => root.traverseVisible(node => {
      if (!node.geometry) return;
      const transform = this.localToView.multiplyMatrices(this.camera.matrixWorldInverse, node.matrixWorld);
      for (const vertex of outline(node.geometry)) {
        this.point.copy(vertex).applyMatrix4(transform);
        include(box, this.point.x, this.point.y);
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
    const workHeight = requiredHeight(working, this.ratio);
    const bedHeight = requiredHeight(full, this.ratio);
    // Top is an overview of the entire real mat. At the home angle, use the slack in
    // the frame for its border while keeping the arm, labels and task objects large.
    const height = this.preset === 'top' ? bedHeight : Math.min(bedHeight, workHeight * 1.035);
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

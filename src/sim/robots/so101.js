import { tr } from '../../i18n/index.js';
import * as T from 'three';

// The compact MJCF mesh library is shared by the pad, factory and field tools.
// File coordinates and mount positions are always in metres.
export async function loadSO101() {
  const base = import.meta.env.BASE_URL + 'sim/suturing/';
  const responses = await Promise.all(['arm.json', 'arm.bin'].map(file => fetch(base + file)));
  if (!responses.every(r => r.ok)) throw new Error(tr('SO-101 model could not be loaded.'));
  return unpackLibrary(await responses[0].json(), await responses[1].arrayBuffer());
}

export function unpackLibrary(data, buffer) {
  const geometries = Object.fromEntries(Object.entries(data.meshes).map(([name, meta]) =>
    [name, unpackMesh(meta, buffer, data.positionScale)]));
  return {data, geometries};
}

function unpackMesh(meta, buffer, scale) {
  const packed = new Int16Array(buffer, meta.offset, meta.vertices * 3);
  const xyz = Float32Array.from(packed, (v) => v * scale);
  const indices = new Uint16Array(
    buffer,
    meta.offset + packed.byteLength,
    meta.indices,
  );
  const geom = new T.BufferGeometry();
  geom.setAttribute("position", new T.BufferAttribute(xyz, 3));
  geom.setIndex(new T.BufferAttribute(indices, 1));
  geom.computeVertexNormals();
  geom.userData.compiledCAD = true;
  return geom;
}
function filePose(obj, node) {
  obj.position.set(...node.pos);
  const [w, x, y, z] = node.quat;
  obj.quaternion.set(x, y, z, w).normalize();
}
export function createSO101(parent, {data, geometries}, base, color = '#e9652e') {
  const mount = new T.Group();
  mount.name = 'SO-101';
  mount.userData.layer = 'arm';
  mount.position.set(...base.position);
  mount.rotation.z = base.yaw;
  parent.add(mount);
  const plastic = new T.MeshStandardMaterial({color, roughness:.48});
  const motor = new T.MeshStandardMaterial({color:'#313e45', roughness:.58, metalness:.2});
  const joints = [];
  function loadBody(frame, node) {
    const joint = new T.Group();
    filePose(joint, node);
    frame.add(joint);
    const link = new T.Group();
    joint.add(link);
    if (node.name !== 'base') joints.push(link);
    for (const part of node.geoms) {
      const mesh = new T.Mesh(geometries[part.mesh],
        part.mesh.startsWith('sts3215') || part.material === 'so101_motor' ? motor : plastic);
      mesh.castShadow = mesh.receiveShadow = true;
      filePose(mesh, part);
      link.add(mesh);
    }
    for (const child of node.children) loadBody(link, child);
  }
  loadBody(mount, data.body);
  function set(angles) {
    joints.forEach((joint,i) => joint.rotation.z = angles[i]);
  }
  return {mount, joints, palm:joints[4], set};
}

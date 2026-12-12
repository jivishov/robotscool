import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();
const point = a => new T.Vector3(...a);

// Blender exports standard Y-up glTF. Flatten the static authored transforms into
// the pad's Z-up metric frame here so both renderers can share exact cut geometry.
export async function readPracticeModel(bytes) {
  const {scene} = await loader.parseAsync(bytes, '');
  scene.rotation.x = Math.PI / 2;
  scene.updateMatrixWorld(true);
  const group = new T.Group();
  scene.traverse(node => {
    if (!node.isMesh) return;
    const geometry = node.geometry.clone().applyMatrix4(node.matrixWorld);
    if (geometry.index && node.matrixWorld.determinant() < 0) {
      const idx = geometry.index.array;
      for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i+1]] = [idx[i+1], idx[i]];
    }
    const mesh = new T.Mesh(geometry, node.material);
    mesh.name = node.name;
    mesh.castShadow = !/mark_|label_/.test(node.name);
    mesh.receiveShadow = true;
    group.add(mesh);
    node.geometry.dispose();
  });
  return group;
}

// Strip away fixture faces between the camera and the trajectory. Retain real
// aperture walls. Each solid's intersections also give its filled cut face.
function sectionMesh(mesh, plane, direction) {
  const geometry = mesh.geometry;
  const pos = geometry.getAttribute('position'), indices = geometry.index?.array;
  const positions = [], segments = new Map();
  const verts = i => new T.Vector3().fromBufferAttribute(pos, indices ? indices[i] : i);
  const emit = (a,b,c) => positions.push(...a.toArray(), ...b.toArray(), ...c.toArray());
  const key = p => p.toArray().map(v => Math.round(v*1e7)).join(',');
  const count = indices?.length ?? pos.count;
  for (let i = 0; i < count; i += 3) {
    const tri = [verts(i),verts(i+1),verts(i+2)], clipped = [], cuts = [];
    for (let j = 0; j < 3; j++) {
      const a = tri[j], b = tri[(j+1)%3];
      const da = plane.distanceToPoint(a), db = plane.distanceToPoint(b);
      if (da <= 0) clipped.push(a);
      if ((da < 0) !== (db < 0)) {
        const p = a.clone().lerp(b, da/(da-db));
        clipped.push(p);
        cuts.push(p);
      }
    }
    for (let j = 1; j+1 < clipped.length; j++) emit(clipped[0],clipped[j],clipped[j+1]);
    if (cuts.length === 2 && key(cuts[0]) !== key(cuts[1])) {
      for (let j=0; j<2; j++) {
        const k = key(cuts[j]);
        if (!segments.has(k)) segments.set(k, {p:cuts[j], neighbors:[]});
        segments.get(k).neighbors.push(key(cuts[1-j]));
      }
    }
  }
  for (const [first, vertex] of segments) {
    if (vertex.used || vertex.neighbors.length !== 2) continue;
    const loop=[];
    let k=first, last=null;
    while (segments.has(k) && !segments.get(k).used) {
      const v=segments.get(k);
      v.used=true;
      loop.push(v.p);
      const next=v.neighbors.find(n=>n!==last);
      last=k; k=next;
    }
    if (k !== first || loop.length < 3) continue;
    const outline=loop.map(v=>new T.Vector2(v.dot(direction),v.z));
    for (const [a,b,c] of T.ShapeUtils.triangulateShape(outline, [])) {
      // Face the exposed (camera) side on the newly cut surface.
      const va=loop[a], vb=loop[b], vc=loop[c];
      if (vb.clone().sub(va).cross(vc.clone().sub(va)).dot(plane.normal) < 0) emit(va,vc,vb);
      else emit(va,vb,vc);
    }
  }
  if (!positions.length) return null;
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.computeVertexNormals();
  const result=new T.Mesh(g,mesh.material);
  result.castShadow=mesh.castShadow;
  result.receiveShadow=true;
  return result;
}

export function createPracticeFixture(stage, invalidate) {
  const section = new T.Group();
  stage.add(section);
  let full, stamp='';
  function clear() {
    for (const child of [...section.children]) {
      section.remove(child);
      child.geometry.dispose();
    }
  }
  return {
    attach(model) { full=model; stage.add(full); invalidate(); },
    showCut(enabled, entry, exit) {
      const a = point(entry), b = point(exit);
      const dir = b.clone().sub(a).setZ(0).normalize();
      if (dir.x<0) dir.negate();
      const normal = new T.Vector3(-dir.y,dir.x,0);
      const middle = a.lerp(b,.5);
      if (full) {
        full.visible = !enabled;
        const next = enabled ? entry.join(',')+'|'+exit.join(',') : '';
        if (next !== stamp) {
          clear();
          if (enabled) {
            const plane = new T.Plane().setFromNormalAndCoplanarPoint(normal,middle.clone().addScaledVector(normal,-.0016));
            for (const child of full.children) {
              if (/^mark_|^label_/.test(child.name)) continue;
              const half=sectionMesh(child,plane,dir);
              if (half) section.add(half);
            }
          }
          stamp=next;
          invalidate();
        }
        section.visible=enabled;
      }
      return {middle,yaw:Math.atan2(normal.x,normal.y)};
    }
  };
}

export function attachShuttle(visual, pose) {
  if (!pose?.points) { visual.visible=false; return; }
  visual.visible=true;
  const eye=point(pose.eye), tip=point(pose.tip);
  const along=tip.clone().sub(eye).normalize();
  const crown=point(pose.points[Math.floor(pose.points.length/2)]).sub(eye.clone().lerp(tip,.5)).normalize();
  visual.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(along,crown,along.clone().cross(crown)));
  visual.position.copy(eye);
}

const toPath = coords => coords.map(point);
function replacementTube(parent, coords, radius, material) {
  const path = toPath(coords).filter((v,i,all) => !i || v.distanceToSquared(all[i-1]) > 1e-12);
  if (path.length < 2) return;
  const curve = new T.CatmullRomCurve3(path, false, 'centripetal');
  const geo = new T.TubeGeometry(curve,Math.max(10,Math.min(48,path.length*2)),radius,7,false);
  const mesh=new T.Mesh(geo,material);
  mesh.castShadow=true;
  parent.add(mesh);
}
function clearLines(group) {
  for (const child of [...group.children]) {
    group.remove(child);
    child.geometry.dispose();
  }
}

export function createFilament(stage) {
  const settled = new T.Group(), loose = new T.Group();
  settled.userData.layer=loose.userData.layer='guide';
  stage.add(settled,loose);
  const thread = new T.MeshStandardMaterial({color:'#49366f',roughness:.67,metalness:.02});
  const radius=.00063;
  const fastener = new T.MeshStandardMaterial({color:'#47585e',metalness:.35,roughness:.48});
  let stamp='',live='';
  return state => {
    const next=JSON.stringify(state.strands);
    if (next!==stamp) {
      stamp=next;
      clearLines(settled);
      for (const strand of state.strands) {
        const passes=strand.passes || [];
        for (let i=0;i<passes.length;i++) {
          const pass=passes[i];
          if (i) replacementTube(settled,strand.links[i-1],radius,thread);
          replacementTube(settled,pass.threadTrace?.length ? pass.threadTrace : pass.trace,radius,thread);
        }
        if (strand.closure?.length) replacementTube(settled,strand.closure,radius,thread);
        if (strand.finished && strand.clip) {
          const clip=new T.Mesh(new T.BoxGeometry(.0035,.00165,.00145),fastener);
          clip.position.copy(point(strand.clip));
          clip.position.z+=.0007;
          settled.add(clip);
        }
      }
    }
    const active = state.strands.at(-1);
    const eye=state.shuttle?.eye;
    if (!eye || (active?.finished && !state.passage)) {
      clearLines(loose); live=""; return;
    }
    const pass=state.passage;
    const tailStart=!active?.finished && active?.passes?.at(-1)?.exit;
    const key=JSON.stringify([eye,pass?.threadTrace,tailStart]);
    if (key===live) return;
    live=key;
    clearLines(loose);
    // The eye pulls the filament. The leading tip never lays thread by itself.
    const drawn=pass?.threadTrace || [];
    const from=drawn.length ? drawn[0] : eye;
    if (pass?.link?.length) {
      replacementTube(loose,pass.link,radius,thread);
      if (!drawn.length) replacementTube(loose,[pass.link.at(-1),eye],radius,thread);
    } else if (tailStart) {
      const mid=point(tailStart).lerp(point(from),.5);
      mid.z=Math.max(.025,mid.z-.007);
      replacementTube(loose,[tailStart,mid.toArray(),from],radius,thread);
    } else {
      const sign=state.holder==='left' ? -1 : 1;
      const z=Math.max(.025,from[2]-.017);
      replacementTube(loose,[[from[0]+sign*.022,from[1]+.008,z],
        [from[0]+sign*.011,from[1]+.004,z],from],radius,thread);
    }
    if (drawn.length) replacementTube(loose,[...drawn,eye],radius,thread);
  };
}

// The fixed SO-101 tool sleeve ends 11 mm behind the TCP. A ball-seated chuck
// carries two short jaws from there to the actual point the solver controls.
export function createChucks(stage) {
  const hubMaterial=new T.MeshStandardMaterial({color:'#48616a',metalness:.27,roughness:.4});
  const jawMaterial=new T.MeshStandardMaterial({color:'#a8bcc1',metalness:.28,roughness:.42});
  const padMaterial=new T.MeshStandardMaterial({color:'#3a4f59',metalness:.18,roughness:.55});
  const axisY=new T.Vector3(0,1,0);
  function bar(mesh,a,b) {
    const delta=b.clone().sub(a);
    mesh.position.copy(a).lerp(b,.5);
    mesh.scale.y=delta.length();
    mesh.quaternion.setFromUnitVectors(axisY,delta.normalize());
  }
  const chucks={};
  for (const side of ['left','right']) {
    const mount=new T.Group();
    mount.userData.layer='arm';
    stage.add(mount);
    const bearing=new T.Mesh(new T.SphereGeometry(.0030,16,10),hubMaterial);
    mount.add(bearing);
    const pair=[-1,1].map(sign=>{
      const jaw=new T.Mesh(new T.CylinderGeometry(.00098,.00158,1,9),jawMaterial);
      const pad=new T.Mesh(new T.CylinderGeometry(.00105,.00102,1,8),padMaterial);
      mount.add(jaw,pad);
      return {sign,jaw,pad};
    });
    chucks[side]={bearing,pair};
  }
  return (state,poses) => {
    for(const side of ['left','right']) {
      const pose=poses[side];
      if(!pose) continue;
      const {bearing,pair}=chucks[side],arm=state.arms[side];
      const tcp=point(arm.position), back=point(pose.points.palm).sub(tcp).normalize();
      const hub=tcp.clone().addScaledVector(back,.011);
      bearing.position.copy(hub);
      const normal=new T.Vector3(back.y,-back.x,0).normalize();
      if (!normal.lengthSq()) normal.set(1,0,0);
      const tool=state.shuttle;
      if(tool?.points) {
        let near=0, distance=Infinity;
        tool.points.forEach((p,i)=>{
          const d=(p[0]-tcp.x)**2+(p[1]-tcp.y)**2+(p[2]-tcp.z)**2;
          if (d < distance) {distance=d;near=i;}
        });
        if(distance<.014**2) {
          const next=near===tool.points.length-1?near-1:near+1;
          const tangent=point(tool.points[next]).sub(point(tool.points[near])).normalize();
          const swivel=back.clone().cross(tangent);
          if(swivel.lengthSq()>.008) normal.copy(swivel.normalize());
        }
      }
      const gap=.00114+.00365*(arm.jawAmount ?? (arm.jaw==='open'?1:0));
      for(const {sign,jaw,pad} of pair) {
        const root=hub.clone().addScaledVector(normal,sign*.0019);
        const end=tcp.clone().addScaledVector(normal,sign*gap);
        const thumb=end.clone().addScaledVector(back,.0027);
        bar(jaw,root,thumb);
        bar(pad,thumb,end);
      }
    }
  };
}

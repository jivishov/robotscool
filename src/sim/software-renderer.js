import { tr } from '../i18n/index.js';
import { BufferGeometry, BufferAttribute, Frustum, Matrix3, Matrix4, Vector3 } from 'three';

// These are decimated copies of the compiled CAD meshes, in MuJoCo's local geom frames.
// They affect display detail only. Both renderers use the same full model and physics data.
export async function loadReducedMeshes(count) {
  const response = await fetch(`${import.meta.env.BASE_URL}sim/lod.bin`);
  if (!response.ok) throw new Error(tr('The reduced-detail arm meshes could not be loaded.'));
  const bytes = await response.arrayBuffer();
  const header = new DataView(bytes);
  let offset = 0;
  const meshes = [];
  for (let i = 0; i < count; i++) {
    const verts = header.getUint32(offset, true),
      faces = header.getUint32(offset + 4, true);
    offset += 8;
    const position = new Float32Array(bytes, offset, verts * 3);
    offset += position.byteLength;
    const index = new Uint32Array(bytes, offset, faces * 3);
    offset += index.byteLength;
    const mesh = new BufferGeometry();
    mesh.setAttribute('position', new BufferAttribute(position, 3));
    mesh.setIndex(new BufferAttribute(index, 1));
    mesh.computeVertexNormals();
    mesh.userData.compiledCAD = true;
    meshes.push(mesh);
  }
  if (offset !== bytes.byteLength) throw new Error(tr('The reduced mesh data did not match the arm.'));
  return meshes;
}

const opaque = (r, g, b) => (255 << 24) | (b << 16) | (g << 8) | r;
const byte = (v) => Math.min(255, Math.max(0, v)) | 0;
const sun = new Vector3(-0.45, -0.45, 0.77).normalize();
const rim = new Vector3(0.27, 0.74, 0.62).normalize();

// CPU triangle rasterizer. A depth buffer resolves intersecting links and hollow
// gripper jaws. The static worktop is cached between camera changes. Drawing sleeps at rest.
export class SoftwareRenderer {
  constructor(canvas) {
    this.domElement = canvas;
    canvas.dataset.renderer = 'canvas2d';
    this.ctx = canvas.getContext('2d', { alpha: false });
    if (!this.ctx) throw new Error(tr('Canvas 2D is unavailable.'));
    this.cameraMatrix = new Matrix4();
    this.frustum = new Frustum();
    this.eye = new Vector3();
    this.halfway = new Vector3();
    this.savedCamera = new Matrix4();
    this.combined = new Matrix4();
    this.normalMatrix = new Matrix3();
    this.normal = new Vector3();
    this.geometry = new WeakMap();
    this.texture = new WeakMap();
    this.objectBuffers = new WeakMap();
    this.inverseW = new WeakMap();
    this.smoothLight = new WeakMap();
  }

  invalidateBench() {
    this.cached = false;
  }

  setSize(width, height) {
    const scale = Math.min(1.45, 1300 / width, 760 / height);
    const w = Math.max(1, Math.round(width * scale)),
      h = Math.max(1, Math.round(height * scale));
    if (w === this.width && h === this.height) return;
    this.width = this.domElement.width = w;
    this.height = this.domElement.height = h;
    this.frame = this.ctx.createImageData(w, h);
    this.pixels = new Uint32Array(this.frame.data.buffer);
    this.depth = new Float32Array(w * h);
    this.staticPixels = new Uint32Array(w * h);
    this.staticDepth = new Float32Array(w * h);
    this.shadow = new Uint8Array(w * h);
    this.cached = false;
  }

  meshData(mesh) {
    const geo = mesh.geometry;
    let spec = this.geometry.get(geo);
    if (spec) return spec;
    const xyz = geo.attributes.position.array;
    const indices = geo.index?.array;
    const count = indices?.length ?? xyz.length / 3;
    spec = { xyz, indices, count, uv: geo.attributes.uv?.array };
    if (geo.userData.compiledCAD || geo.userData.smoothRock) {
      const normal = geo.attributes.normal;
      spec.smooth = normal.array;
      // The single arm stores normals as signed normalized shorts. Decode
      // them just once, without changing the geometry shared with WebGL.
      if (normal.normalized) {
        spec.smooth = new Float32Array(normal.count * 3);
        for (let i = 0; i < normal.count; ++i) {
          spec.smooth[i * 3] = normal.getX(i);
          spec.smooth[i * 3 + 1] = normal.getY(i);
          spec.smooth[i * 3 + 2] = normal.getZ(i);
        }
      }
      // Both OpenArm GLBs include baked linear, greyscale ambient occlusion.
      // Convert its intensity to display space outside the render loop.
      const color = geo.attributes.color;
      if (color && geo.userData.compiledCAD) {
        spec.occlusion = new Float32Array(color.count);
        for (let i = 0; i < color.count; ++i) spec.occlusion[i] = Math.sqrt(color.getX(i));
      }
    }
    if (mesh.isMesh) {
      const normals = new Float32Array(count);
      for (let i = 0; i < count; i += 3) {
        const a = 3 * (indices?.[i] ?? i),
          b = 3 * (indices?.[i + 1] ?? i + 1),
          c = 3 * (indices?.[i + 2] ?? i + 2);
        const ux = xyz[b] - xyz[a],
          uy = xyz[b + 1] - xyz[a + 1],
          uz = xyz[b + 2] - xyz[a + 2];
        const vx = xyz[c] - xyz[a],
          vy = xyz[c + 1] - xyz[a + 1],
          vz = xyz[c + 2] - xyz[a + 2];
        const x = uy * vz - uz * vy,
          y = uz * vx - ux * vz,
          z = ux * vy - uy * vx;
        const inv = 1 / (Math.hypot(x, y, z) || 1);
        normals[i] = x * inv;
        normals[i + 1] = y * inv;
        normals[i + 2] = z * inv;
      }
      spec.normals = normals;
    }
    this.geometry.set(geo, spec);
    return spec;
  }

  texels(map) {
    if (!map) return null;
    let pixels = this.texture.get(map);
    if (!pixels) {
      const src = map.image;
      // Downsample the finely engraved mat before texturing to avoid flickering thin lines.
      const scale = Math.min(1, 680 / src.width);
      const mip = Object.assign(document.createElement('canvas'), {
        width: Math.round(src.width * scale),
        height: Math.round(src.height * scale),
      });
      const context = mip.getContext('2d');
      context.imageSmoothingQuality = 'high';
      context.drawImage(src, 0, 0, mip.width, mip.height);
      pixels = context.getImageData(0, 0, mip.width, mip.height);
      this.texture.set(map, pixels);
    }
    return pixels;
  }

  project(mesh, cast = false) {
    const spec = this.meshData(mesh),
      xyz = spec.xyz;
    let screen = this.objectBuffers.get(mesh);
    if (!screen) {
      screen = new Float32Array(xyz.length);
      this.objectBuffers.set(mesh, screen);
      this.inverseW.set(mesh, new Float32Array(xyz.length / 3));
    }
    const inverseW = this.inverseW.get(mesh);
    const e = this.combined.multiplyMatrices(this.cameraMatrix, mesh.matrixWorld).elements;
    const midX = this.width / 2,
      midY = this.height / 2;
    if (cast) {
      const camera = this.cameraMatrix.elements,
        world = mesh.matrixWorld.elements;
      // Project the sun's rays onto the mat. A depth test clips the shadow to its receivers.
      for (let i = 0; i < xyz.length; i += 3) {
        const x = xyz[i],
          y = xyz[i + 1],
          z = xyz[i + 2];
        const plane = this.shadowPlane;
        const h = world[2] * x + world[6] * y + world[10] * z + world[14] - plane;
        const u = world[0] * x + world[4] * y + world[8] * z + world[12] + h * this.castX;
        const v = world[1] * x + world[5] * y + world[9] * z + world[13] + h * this.castY;
        const w = inverseW[i / 3] = 1 / (camera[3]*u+camera[7]*v+camera[11]*plane+camera[15]);
        screen[i] = ((camera[0] * u + camera[4] * v + camera[8] * plane + camera[12])*w + 1) * midX;
        screen[i + 1] =
          (1 - (camera[1] * u + camera[5] * v + camera[9] * plane + camera[13])*w) * midY;
        screen[i + 2] = (camera[2] * u + camera[6] * v + camera[10] * plane + camera[14])*w;
      }
    } else {
      for (let i = 0; i < xyz.length; i += 3) {
        const x = xyz[i],
          y = xyz[i + 1],
          z = xyz[i + 2];
        const w = inverseW[i / 3] = 1 / (e[3]*x + e[7]*y + e[11]*z + e[15]);
        screen[i] = (1 + (e[0] * x + e[4] * y + e[8] * z + e[12])*w) * midX;
        screen[i + 1] = (1 - (e[1] * x + e[5] * y + e[9] * z + e[13])*w) * midY;
        screen[i + 2] = (e[2] * x + e[6] * y + e[10] * z + e[14])*w;
      }
    }
    return screen;
  }

  lineSegments(screen, mat) {
    const hex = mat.color.getHex();
    const rgb = opaque(hex >> 16, (hex >> 8) & 255, hex & 255);
    for (let i = 0; i < screen.length; i += 6) {
      const dx = screen[i + 3] - screen[i],
        dy = screen[i + 4] - screen[i + 1],
        dz = screen[i + 5] - screen[i + 2];
      const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy))));
      for (let k = 0; k <= steps; k++) {
        const t = k / steps,
          x = Math.round(screen[i] + dx * t),
          y = Math.round(screen[i + 1] + dy * t);
        if (x < 0 || y < 0 || x >= this.width || y >= this.height) continue;
        const pixel = y * this.width + x,
          z = screen[i + 2] + dz * t;
        if (z <= this.depth[pixel] + 0.00002) {
          this.pixels[pixel] = rgb;
          this.depth[pixel] = z;
        }
      }
    }
  }

  draw(mesh, shadowPass = false) {
    // An elbow outside the frame can still cast a shadow onto the bench.
    if (!shadowPass && mesh.geometry.userData.compiledCAD && !this.frustum.intersectsObject(mesh)) return;
    const spec = this.meshData(mesh),
      screen = this.project(mesh, shadowPass),
      mat = mesh.material;
    if (mesh.isLineSegments) {
      this.lineSegments(screen, mat);
      return;
    }
    // Both metre-to-millimetre mounts and nonuniform scales (the reef
    // ridge and telescoping clamp) need the inverse transpose for light.
    const normals = this.normalMatrix.getNormalMatrix(mesh.matrixWorld);
    const reflected = mesh.matrixWorld.determinant() < 0;
    const hex = mat.color.getHex(),
      red = hex >> 16,
      green = (hex >> 8) & 255,
      blue = hex & 255;
    const tex = this.texels(mat.map),
      faceNormals = spec.normals,
      indices = spec.indices;
    const inverseW=this.inverseW.get(mesh);
    const printedOverlay = tex && mat.map.userData.printedOverlay;
    const repeats=tex && (mat.map.repeat.x!==1 || mat.map.repeat.y!==1);
    const vertexNormals = !shadowPass && spec.smooth;
    let smooth;
    if (vertexNormals) {
      smooth = this.smoothLight.get(mesh);
      if (!smooth) {
        smooth = new Float32Array(vertexNormals.length / 3);
        this.smoothLight.set(mesh, smooth);
      }
      const half = this.halfway, eye = this.eye;
      const gloss = (1 - mat.roughness) * (1 + mat.metalness);
      const strength = gloss * 52 / Math.max(42, red, green, blue);
      for (let j = 0; j < vertexNormals.length; j += 3) {
        const x = vertexNormals[j],
          y = vertexNormals[j + 1],
          z = vertexNormals[j + 2];
        const { x:nx, y:ny, z:nz } = this.normal.set(x,y,z).applyNormalMatrix(normals);
        const key = Math.max(0, nx * sun.x + ny * sun.y + nz * sun.z),
          back = Math.max(0, nx * rim.x + ny * rim.y + nz * rim.z);
        const diffuse = .57 + .47 * key + .15 * back + .14 * Math.max(0, nz);
        if (spec.occlusion) {
          // The broad reflection moves with the camera. A grazing rim keeps
          // the black motor shells distinct from the column in profile.
          const grazing = 1 - Math.min(1, Math.abs(nx*eye.x + ny*eye.y + nz*eye.z));
          const specular = Math.max(0, nx*half.x + ny*half.y + nz*half.z);
          const s2 = specular * specular, s4 = s2 * s2, s8 = s4 * s4;
          const reflection = strength * (s8*s8 + .69*grazing*grazing*(.25 + back));
          smooth[j / 3] = (diffuse + reflection) * (.16 + .84 * spec.occlusion[j / 3]);
        } else smooth[j / 3] = diffuse;
      }
    }
    for (let i = 0; i < spec.count; i += 3) {
      const v0 = indices?.[i] ?? i,
        v1 = indices?.[i + 1] ?? i + 1,
        v2 = indices?.[i + 2] ?? i + 2;
      const a = v0 * 3,
        b = v1 * 3,
        c = v2 * 3;
      if (inverseW[v0]<=0 || inverseW[v1]<=0 || inverseW[v2]<=0) continue;
      const ax = screen[a],
        ay = screen[a + 1],
        az = screen[a + 2];
      const bx = screen[b] - ax,
        by = screen[b + 1] - ay,
        bz = screen[b + 2] - az;
      const cx = screen[c] - ax,
        cy = screen[c + 1] - ay,
        cz = screen[c + 2] - az;
      const area = bx * cy - by * cx;
      if (reflected ? area <= 0.001 : area >= -0.001) continue;
      const left = Math.max(0, Math.ceil(ax + Math.min(0, bx, cx) - 0.5));
      const right = Math.min(this.width - 1, Math.floor(ax + Math.max(0, bx, cx) - 0.5));
      const top = Math.max(0, Math.ceil(ay + Math.min(0, by, cy) - 0.5));
      const bottom = Math.min(this.height - 1, Math.floor(ay + Math.max(0, by, cy) - 0.5));
      if (left > right || top > bottom) continue;
      let shade = 1,
        shine = 0;
      if (!shadowPass && !mat.isMeshBasicMaterial) {
        const x = faceNormals[i],
          y = faceNormals[i + 1],
          z = faceNormals[i + 2];
        const { x:nx, y:ny, z:nz } = this.normal.set(x,y,z).applyNormalMatrix(normals);
        const key = Math.max(0, nx * sun.x + ny * sun.y + nz * sun.z);
        const back = Math.max(0, nx * rim.x + ny * rim.y + nz * rim.z);
        shade = 0.52 + 0.49 * key + 0.16 * back + 0.14 * Math.max(0, nz);
        shine = (4 + 36 * (1 - mat.roughness)) * Math.pow(key, 9);
      }
      let s0 = shade,
        sb = 0,
        sc = 0;
      if (smooth) {
        const fx = faceNormals[i],
          fy = faceNormals[i + 1],
          fz = faceNormals[i + 2];
        const aligned = (v) =>
          fx * vertexNormals[v] + fy * vertexNormals[v + 1] + fz * vertexNormals[v + 2] > 0.74;
        s0 = aligned(a) ? smooth[v0] : shade;
        sb = (aligned(b) ? smooth[v1] : shade) - s0;
        sc = (aligned(c) ? smooth[v2] : shade) - s0;
        shine = spec.occlusion ? 4 : shine + 8;
      }
      const fill = opaque(
        byte(red * shade + shine),
        byte(green * shade + shine),
        byte(blue * shade + shine)
      );
      const inv = 1 / area,
        bStep = cy * inv,
        cStep = -by * inv;
      const uv = spec.uv;
      const u0 = tex ? uv[2 * v0] : 0,
        vv0 = tex ? uv[2 * v0 + 1] : 0;
      const ub = tex ? uv[2 * v1] - u0 : 0,
        uc = tex ? uv[2 * v2] - u0 : 0;
      const vb = tex ? uv[2 * v1 + 1] - vv0 : 0,
        vc = tex ? uv[2 * v2 + 1] - vv0 : 0;
      for (let y = top; y <= bottom; y++) {
        let bWeight = ((left + 0.5 - ax) * cy - (y + 0.5 - ay) * cx) * inv;
        let cWeight = (bx * (y + 0.5 - ay) - by * (left + 0.5 - ax)) * inv;
        for (
          let x = left, pixel = y * this.width + left;
          x <= right;
          x++, pixel++, bWeight += bStep, cWeight += cStep
        ) {
          if (bWeight < 0 || cWeight < 0 || bWeight + cWeight > 1) continue;
          const depth = az + bz * bWeight + cz * cWeight;
          if (shadowPass) {
            if (!this.shadow[pixel] && (Math.abs(depth - this.depth[pixel]) < 0.00065 ||
                (this.floorBackdrop && this.depth[pixel] === Infinity))) {
              this.shadow[pixel] = 1;
              const col = this.pixels[pixel];
              this.pixels[pixel] = opaque(
                (col & 255) * 0.7,
                ((col >> 8) & 255) * 0.72,
                ((col >> 16) & 255) * 0.74
              );
            }
          } else if (depth <= this.depth[pixel]) {
            if (tex) {
              // Perspective-correct every texture, including single printed
              // grids. Affine UVs kink straight lines at the triangle seam.
              const wb=bWeight*inverseW[v1], wc=cWeight*inverseW[v2];
              const norm=(1-bWeight-cWeight)*inverseW[v0]+wb+wc;
              let tu=u0+(ub*wb+uc*wc)/norm, tv=vv0+(vb*wb+vc*wc)/norm, fade=0;
              if (repeats) {
                tu=tu*mat.map.repeat.x+mat.map.offset.x;
                tv=tv*mat.map.repeat.y+mat.map.offset.y;
                tu-=Math.floor(tu);tv-=Math.floor(tv);
                if(mat.userData.distanceFade){
                  const t=Math.max(0,Math.min(1,(1/norm-1.35)/2.55));
                  fade=t*t*(3-2*t);
                }
              }
              const u = Math.min(
                tex.width - 1,
                Math.max(0, (tu * tex.width) | 0)
              );
              const v = Math.min(
                tex.height - 1,
                Math.max(0, ((printedOverlay ? tv : 1 - tv) * tex.height) | 0)
              );
              const j = 4 * (v * tex.width + u);
              if (printedOverlay) {
                const alpha = mat.opacity * tex.data[j + 3] / 255;
                if (alpha === 0) continue;
                fade = 1 - alpha;
              } else if (tex.data[j + 3] < 100) continue;
              const light=(smooth ? s0+sb*bWeight+sc*cWeight : shade)*(1-fade);
              const backdrop=fade?this.pixels[pixel]:0;
              this.pixels[pixel] = opaque(
                byte(tex.data[j] * light * (red / 255)+(backdrop&255)*fade),
                byte(tex.data[j + 1] * light * (green / 255)+(backdrop>>8&255)*fade),
                byte(tex.data[j + 2] * light * (blue / 255)+(backdrop>>16&255)*fade)
              );
            } else if (smooth) {
              const factor = s0 + sb * bWeight + sc * cWeight;
              this.pixels[pixel] = opaque(
                byte(red * factor + shine),
                byte(green * factor + shine),
                byte(blue * factor + shine)
              );
            } else this.pixels[pixel] = fill;
            this.depth[pixel] = depth;
          }
        }
      }
    }
  }

  render(scene, camera) {
    if (!this.frame) return;
    scene.updateMatrixWorld(true);
    camera.updateMatrixWorld();
    this.cameraMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    this.frustum.setFromProjectionMatrix(this.cameraMatrix);
    this.eye.setFromMatrixColumn(camera.matrixWorld, 2).normalize();
    this.halfway.copy(this.eye).add(sun).normalize();
    const changed = !this.cached || !this.cameraMatrix.equals(this.savedCamera);
    this.shadowPlane = scene.userData.shadowPlane ?? 0;
    this.castX = scene.userData.castX ?? .5;
    this.castY = scene.userData.castY ?? .4;
    this.floorBackdrop = scene.userData.floorBackdrop;
    const layers = { bench: [], guide: [], arm: [] };
    function collect(node, inherited) {
      if (!node.visible) return;
      const layer = node.userData.layer ?? inherited;
      if (node.isMesh || node.isLineSegments) layers[layer].push(node);
      for (const child of node.children) collect(child, layer);
    }
    collect(scene, 'bench');
    if (changed) {
      if(scene.background?.image) {
        this.ctx.drawImage(scene.background.image,0,0,this.width,this.height);
        this.pixels.set(new Uint32Array(this.ctx.getImageData(0,0,this.width,this.height).data.buffer));
      } else {
        const color=scene.background?.getHex() ?? 0x173033;
        this.pixels.fill(opaque(color>>16, (color>>8)&255, color&255));
      }
      this.depth.fill(Infinity);
      for (const mesh of layers.bench) this.draw(mesh);
      if(scene.background?.image) {
        this.shadow.fill(0);
        for(const mesh of layers.bench) {
          if (mesh.userData.soilShadow || (this.floorBackdrop && mesh.castShadow)) this.draw(mesh,true);
        }
      }
      this.staticPixels.set(this.pixels);
      this.staticDepth.set(this.depth);
      this.savedCamera.copy(this.cameraMatrix);
      this.cached = true;
    } else {
      this.pixels.set(this.staticPixels);
      this.depth.set(this.staticDepth);
    }
    this.shadow.fill(0);
    for (const mesh of layers.guide) this.draw(mesh);
    for (const mesh of layers.arm) if (mesh.castShadow) this.draw(mesh, true);
    for (const mesh of layers.arm) this.draw(mesh);
    this.ctx.putImageData(this.frame, 0, 0);
  }

  dispose() {
    this.frame =
      this.staticPixels =
      this.depth =
      this.staticDepth =
      this.pixels =
      this.shadow =
        null;
  }
}

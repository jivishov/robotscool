import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CameraFraming } from './framing.js';
import { objectNames } from './engine.js';
import { makeBench, makeGuide, material, dressStand, sampleMesh, dressMarsSample, dressMarsStand } from './bench.js';
import { makeMarsRover } from './rover-model.js';
import { makeMarsSurface } from './mars-surface.js';
import { MarsHorizon } from './mars-horizon.js';
import { RoverCamera } from './rover-camera.js';
import { ROUTES } from './routes.js';
import { MedicalView } from './medical-view.js';

// Render the meshes after MuJoCo's mesh compiler has applied STL scale, centering and alignment.
// Geometry lives in the same Z-up frame as geom_xpos/geom_xmat. Shared servo meshes are cached.
function cadGeometry(model, id) {
  const start = model.mesh_vertadr[id] * 3,
    count = model.mesh_vertnum[id] * 3;
  const fa = model.mesh_faceadr[id] * 3,
    fc = model.mesh_facenum[id] * 3;
  const geometry = new THREE.BufferGeometry();
  const vertices = new Float32Array(model.mesh_vert.subarray(start, start + count));
  const faces = new Uint32Array(model.mesh_face.subarray(fa, fa + fc));
  geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
  geometry.setIndex(new THREE.BufferAttribute(faces, 1));
  geometry.computeVertexNormals();
  return geometry;
}

export async function createWorkbenchView(host, engine) {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', {
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  });
  if (gl) {
    const renderer = new THREE.WebGLRenderer({
      canvas,
      context: gl,
      antialias: true,
      alpha: false,
    });
    canvas.dataset.renderer = 'webgl2';
    return new WorkbenchView(host, engine, renderer);
  }
  const { SoftwareRenderer, loadReducedMeshes } = await import('./software-renderer.js');
  const meshes = await loadReducedMeshes(engine.model.nmesh);
  return new WorkbenchView(host, engine, new SoftwareRenderer(canvas), meshes);
}

export class WorkbenchView {
  constructor(host, engine, renderer, cache = []) {
    this.host = host;
    this.engine = engine;
    this.renderer = renderer;
    if (renderer.isWebGLRenderer) {
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.65));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
    }
    const canvas = this.renderer.domElement;
    canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:none';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Live SO-101 robot arm on the simulation workbench');
    this.host.appendChild(canvas);
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#173033');
    this.scene.fog = new THREE.FogExp2('#173033', 0.18);
    if (renderer.isWebGLRenderer) {
      const room = new RoomEnvironment();
      const generator = new THREE.PMREMGenerator(this.renderer);
      this.environment = generator.fromScene(room, 0.025, 0.1, 100, { size: 64 });
      this.scene.environment = this.environment.texture;
      this.scene.environmentIntensity = 0.26;
      room.dispose();
      generator.dispose();
    }
    this.camera = new THREE.OrthographicCamera(-0.36, 0.36, 0.2, -0.2, 0.01, 8);
    this.fieldCamera=this.camera;
    this.marsCamera=new THREE.PerspectiveCamera(35,1,.015,60);
    this.marsCamera.up.set(0,0,1);
    this.camera.up.set(0, 0, 1);
    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enablePan = false;
    this.controls.minZoom = 0.65;
    this.controls.maxZoom = 2.5;
    this.controls.maxPolarAngle = Math.PI * 0.485;
    this.controls.minPolarAngle = 0.001;
    this.controls.addEventListener('change', () => {
      this.dirty = true;
    });
    this.framing = new CameraFraming(this.camera, this.controls);
    this.chase=new RoverCamera(this.marsCamera,this.controls);
    this.controls.addEventListener('start',()=>{if(this.mars)this.chase.orbit();});
    this.setView('home');
    const sky = new THREE.HemisphereLight('#fff8e8', '#91a8a6', 1.3);
    sky.position.set(0, 0, 1);
    this.scene.add(sky);
    const key = new THREE.DirectionalLight('#fff0d5', 2.55);
    key.position.set(-0.36, -0.4, 0.69);
    key.target.position.set(0.1, 0, 0);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, {
      left: -0.49,
      right: 0.49,
      top: 0.49,
      bottom: -0.49,
      near: 0.1,
      far: 1.9,
    });
    key.shadow.bias = -0.00016;
    key.shadow.normalBias = 0.00055;
    key.shadow.radius = 3;
    this.scene.add(key, key.target);
    const rim = new THREE.DirectionalLight('#c0e4ee', 1.9);
    rim.position.set(0.25, 0.5, 0.5);
    this.scene.add(rim);
    this.sun=key;this.sky=sky;this.rim=rim;
    this.field=new THREE.Group();this.scene.add(this.field);
    this.bench = makeBench(this.field);
    this.slab = this.bench.slab;
    this.guide = makeGuide();
    this.guide.root.userData.layer = 'guide';
    this.scene.add(this.guide.root);
    const { model } = engine;
    const names = objectNames(model, 'mat');
    const materials = {
      so101_yellow: material('#df5825', 0.36, 0.1),
      so101_motor: material('#2e3339', 0.39, 0.3),
      modulino_pcb: material('#136265', 0.45, 0.16),
      qtpy_pcb: material('#24292d'),
      tof_lens: material('#591e3a', 0.25, 0.2),
    };
    this.links = [];
    this.props = [];
    for (let id = 0; id < model.ngeom; id++) {
      if (model.geom_group[id] >= 3) continue;
      let object;
      const name = engine.geomNames[id];
      if (name === 'sample') {
        object = sampleMesh();
        const fieldChildren=[...object.children];
        const marsSample=dressMarsSample();object.add(marsSample);
        object.userData.variants={field:fieldChildren,mars:[marsSample]};
      } else if (name === 'stand_a' || name === 'stand_b') {
        object = new THREE.Group();
        dressStand(object, name === 'stand_a' ? 'A' : 'B');
        const fieldChildren=[...object.children];
        const marsStand=dressMarsStand(name==='stand_a'?'A':'B');object.add(marsStand);
        object.userData.variants={field:fieldChildren,mars:[marsStand]};
      } else {
        const type = model.geom_type[id],
          mat = materials[names[model.geom_matid[id]]];
        if (!mat) continue;
        let geometry;
        if (type === 7) {
          const meshId = model.geom_dataid[id];
          geometry = cache[meshId] ??= cadGeometry(model, meshId);
        } else if (type === 6) {
          const s = model.geom_size.subarray(id * 3, id * 3 + 3);
          geometry = new THREE.BoxGeometry(s[0] * 2, s[1] * 2, s[2] * 2);
        } else continue;
        object = new THREE.Mesh(geometry, mat);
        object.castShadow = object.receiveShadow = true;
        object.userData.shell = mat === materials.so101_yellow;
      }
      if (name === 'sample' || name.startsWith('stand_')) this.props.push(object);
      object.userData.layer = 'arm';
      object.matrixAutoUpdate = false;
      this.links.push({ id, object });
      this.scene.add(object);
    }
    this.setGuide({ targetAngle: 30 });
    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(host);
    this.resize();
    this.render(true);
  }

  resize() {
    const w = this.host.clientWidth,
      h = this.host.clientHeight;
    if (!w || !h) return;
    this.framing.resize(w / h);
    this.chase.resize(w/h);
    this.renderer.setSize(w, h, false);
    this.dirty = true;
  }

  setGuide(config) {
    this.framing.needsFit = true;
    const mars = config.setting === 'mars';
    const medical = config.setting === 'medical';
    const changed=!!this.mars!==mars || !!this.medical!==medical;
    this.mars=mars;
    this.medical=medical;
    if(medical && !this.clinic) {
      const fieldArms=this.links.filter(({object})=>!this.props.includes(object));
      this.clinic=new MedicalView(this.engine,fieldArms);
      this.scene.add(this.clinic.root);
    }
    if(this.clinic)this.clinic.root.visible=medical;
    if(medical)this.clinic.configure(config.chapter);
    for(const {object} of this.links)object.visible=!medical;
    if(mars && !this.rover) {
      this.rover=makeMarsRover(()=>{this.dirty=true;});
      this.rover.ready.catch(error=>{console.error('Rover CAD could not load',error);});
      this.surface=makeMarsSurface();this.horizon=new MarsHorizon();
      this.horizon.onLoad=()=>{this.dirty=true;this.renderer.invalidateBench?.();};
      this.horizon.photoConfig={horizontalDegrees:132,horizon:.20};
      this.horizon.load(import.meta.env.BASE_URL+'mars/curiosity-ridgeline.webp');
      this.surface.loadSoil(import.meta.env.BASE_URL+'mars/curiosity-regolith.webp',this.horizon.onLoad);
      this.scene.add(this.surface.root,this.rover.root);
    }
    this.field.visible=!mars && !medical;
    if(this.rover){this.rover.root.visible=mars;this.surface.root.visible=mars;}
    if(mars) {
      this.route=ROUTES[(config.chapter||1)-1];
      this.surface.configure(this.route,config.chapter||1);
      this.chase.reset('home');
    }
    if(changed) {
      this.camera=mars?this.marsCamera:this.fieldCamera;this.controls.object=this.camera;
      this.controls.minDistance=.27;this.controls.maxDistance=2;
      this.scene.background=mars?this.horizon.texture:new THREE.Color(medical?'#c6d9d1':'#173033');
      this.scene.fog=mars?new THREE.FogExp2('#ba967c',.13):new THREE.FogExp2(medical?'#c5d6ce':'#173033',.18);
      this.sky.color.set(mars?'#ffe9cf':'#fff8e8');this.sky.groundColor.set(mars?'#a17c69':medical?'#a4c8bd':'#91a8a6');
      this.sun.color.set(mars?'#ffebca':medical?'#fff3dd':'#fff0d5');
      this.rim.intensity=mars?.95:medical?1.21:1.9;
      this.renderer.domElement.setAttribute('aria-label',mars?'Mars landscape with a moving three-wheel LeKiwi rover and its SO-101 science arm':medical?'Bayou Shift training lab with independent teal Left and coral Right robot arms and a yellow practice block':'Live SO-101 robot arm on the simulation workbench');
      if(!mars){this.sun.position.set(-.36,-.4,.69);this.sun.target.position.set(.1,0,0);this.setView('home');}
    }
    this.guide.root.position.set(0,0,0);this.guide.root.rotation.z=0;
    this.renderer.invalidateBench?.();
    this.guide.set(config.targetAngle, mars && config.chapter === 4);
    this.guide.root.visible = !medical && !config.cargo;
    for (const p of this.props) {
      p.visible = !medical && !!config.cargo;
      for(const child of p.userData.variants.field)child.visible=!mars;
      for(const child of p.userData.variants.mars)child.visible=mars;
    }
    this.config=config;
    this.dirty = true;
  }

  setView(name) {
    if(this.mars){this.chase.reset(name);this.dirty=true;return;}
    this.framing.setPreset(name === 'top' ? 'top' : 'home');
    this.controls.target.set(this.medical ? 0 : .125, 0, this.medical ? .105 : .085);
    this.camera.position
      .copy(this.controls.target)
      .add(
        name === 'top' ? new THREE.Vector3(0, -0.003, 0.92) : this.medical ? new THREE.Vector3(.32,-.87,.44) : new THREE.Vector3(0.28, -0.7, 0.245)
      );
    this.camera.zoom = 1;
    this.camera.updateProjectionMatrix();
    this.controls.update();
    this.dirty = true;
  }

  render(moving) {
    if (!moving && !this.dirty) return;
    if(this.medical) {
      this.clinic.update(this.engine);
      this.scene.updateMatrixWorld();
      this.framing.update(this.clinic.links,this.clinic.stations,this.clinic.board);
      this.renderer.render(this.scene,this.camera);
      this.dirty=false;
      return;
    }
    this.guide.update(this.engine.data.qpos[this.engine.jointIds.base.q]);
    if(this.mars) {
      const pose=this.engine.roverState();
      this.rover.update(pose);this.chase.update(pose,this.route);
      const angle=THREE.MathUtils.degToRad(pose.heading);
      this.guide.root.rotation.z=angle;
      this.guide.root.position.set(pose.x+.034846*Math.cos(angle)-.000231*Math.sin(angle),pose.y+.034846*Math.sin(angle)+.000231*Math.cos(angle),.005);
      this.guide.root.visible=!this.config.cargo && !!pose.aligned && !!pose.parked;
      this.horizon.draw(this.camera);
      this.sun.position.set(pose.x-.48,pose.y-.54,.83);this.sun.target.position.set(pose.x,pose.y,0);
    }
    const p = this.engine.data.geom_xpos,
      r = this.engine.data.geom_xmat;
    for (const { id, object } of this.links) {
      const actual=this.mars ? this.engine.armGeomId(id) : id;
      const i = actual * 3,
        j = actual * 9;
      object.matrix.set(
        r[j],
        r[j + 1],
        r[j + 2],
        p[i],
        r[j + 3],
        r[j + 4],
        r[j + 5],
        p[i + 1],
        r[j + 6],
        r[j + 7],
        r[j + 8],
        p[i + 2],
        0,
        0,
        0,
        1
      );
      object.matrixWorldNeedsUpdate = true;
    }
    this.scene.updateMatrixWorld();
    if(!this.mars)this.framing.update(this.links, this.guide.root, this.slab);
    this.renderer.render(this.scene, this.camera);
    this.dirty = false;
  }

  dispose() {
    this.bench.dispose();
    this.clinic?.room.dispose();
    this.observer.disconnect();
    this.controls.dispose();
    const resources = new Set();
    this.scene.traverse((object) => {
      if (object.geometry) resources.add(object.geometry);
      if (object.material) {
        resources.add(object.material);
        if (object.material.map) resources.add(object.material.map);
      }
    });
    for (const resource of resources) resource.dispose();
    this.environment?.dispose();
    this.horizon?.texture.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}

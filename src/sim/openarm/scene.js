import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SoftwareRenderer } from '../software-renderer.js';
import { makeArm } from './arm.js';
import { v, group, add } from './model.js';
import { makeCanister, makeSensor } from './mars.js';
import { makePad } from './suturing.js';
import { arms } from './missions.js';

const assets = `${import.meta.env.BASE_URL}openarm/`;

// Outdoor hardware should reflect the same sky and soil as the camera sees.
// The lab uses a cool drape under the room's ceiling panels.
function makeEnvironment(renderer, world, landscape) {
  const pmrem = new T.PMREMGenerator(renderer);
  const lab = world === 'suturing';
  const env = lab ? new RoomEnvironment() : new T.Scene();
  if (lab) {
    const drape = add(env,new T.Mesh(new T.PlaneGeometry(33,32),
      new T.MeshStandardMaterial({color:0x146178})),0,1,0);
    drape.rotation.x = -Math.PI / 2;
  } else {
    const sky = add(env,new T.Mesh(new T.SphereGeometry(14,64,32),
      new T.MeshBasicMaterial({side:T.BackSide,map:landscape})));
    sky.material.color.setRGB(1.08,1.85,2.95);
    sky.position.y = -5;
    sky.rotation.y = 1.1;
  }
  // Only the brushed robot finishes sample this reflection probe. Keep it
  // small to avoid an expensive six-face blur on classroom laptops.
  const target = pmrem.fromScene(env,.02,.1,100,{size:128});
  if (lab) env.dispose();
  else {
    env.children[0].material.dispose();
    env.children[0].geometry.dispose();
  }
  pmrem.dispose();
  return target;
}

// Use the same crop in both renderers. The CPU renderer samples a bitmap
// directly, so apply the texture's UV window once when the viewport resizes.
function fitBackdrop(scene, renderer, texture, aspect) {
  const { image } = texture;
  const ratio = aspect / (image.width / image.height);
  const w = Math.min(1, ratio), h = Math.min(1, 1 / ratio);
  if (renderer.isWebGLRenderer) {
    texture.repeat.set(w, h);
    texture.offset.set((1-w)/2, (1-h)/2);
    scene.background = texture;
  } else {
    const crop = document.createElement('canvas');
    crop.width = renderer.width;
    crop.height = renderer.height;
    crop.getContext('2d').drawImage(image,
      image.width*(1-w)/2, image.height*(1-h)/2, image.width*w, image.height*h,
      0, 0, crop.width, crop.height);
    scene.background = { image: crop };
    renderer.invalidateBench();
  }
}

// Three.js can clip the shoulder mount behind the near plane. Keep the
// same cutoff in RobotScool's triangle rasterizer, including close-ups.
class OpenArmSoftwareRenderer extends SoftwareRenderer {
  render(scene, camera) {
    this.near = camera.near;
    super.render(scene, camera);
  }

  project(mesh, cast) {
    const result = super.project(mesh, cast);
    const inv = this.inverseW.get(mesh);
    for (let i = 0; i < inv.length; i++) {
      if (inv[i] > 1 / this.near) inv[i] = -1;
    }
    return result;
  }
}

export async function createView(surface, onResize = () => {}) {
  const loader = new T.TextureLoader();
  const [{scene:library},mars,suturing] = await Promise.all([
    new GLTFLoader().loadAsync(assets + 'arm.glb'),
    loader.loadAsync(assets + 'mars.webp'),
    loader.loadAsync(assets + 'suturing.webp')
  ]);
  const backdrops = { mars, suturing };
  for (const map of Object.values(backdrops)) map.colorSpace = T.SRGBColorSpace;

  // GLB vertices are in metres. Use millimetres at unit scale so both the
  // GPU and CPU normal transformations see a rigid joint frame.
  library.traverse(node => {
    if (node.isMesh) node.geometry.scale(1000,1000,1000);
  });
  const canvas = document.createElement('canvas');
  canvas.setAttribute('role','img');
  canvas.setAttribute('aria-label','Two OpenArm manipulators and mission equipment');
  canvas.style.cssText = 'display:block;width:100%;height:100%;outline-offset:-3px';
  canvas.dataset.workcell = 'openarm';
  canvas.dataset.model = 'cad';
  const gl = canvas.getContext('webgl2', { antialias:true, powerPreference:'high-performance' });
  const renderer = gl
    ? new T.WebGLRenderer({canvas, context:gl, antialias:true})
    : new OpenArmSoftwareRenderer(canvas);
  if (gl) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFShadowMap;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    canvas.dataset.renderer = 'webgl2';
  }
  surface.append(canvas);
  const camera = new T.PerspectiveCamera(40,1,243,2500);
  const scene = new T.Scene();
  const reflections = new Map();
  const stage = group(scene);
  // The shared software renderer lights Z-up equipment. Apply the same
  // rigid rotation to the scene and camera, leaving all tool paths intact.
  if (!gl) {
    stage.userData.layer = 'guide';
    stage.rotation.x = Math.PI/2;
    stage.add(camera);
    stage.updateMatrixWorld();
  }
  const key = add(scene,new T.DirectionalLight());
  key.castShadow = true;
  key.shadow.mapSize.set(1536,1536);
  Object.assign(key.shadow.camera,{left:-510,right:510,bottom:-510,top:510,near:150,far:1900});
  key.shadow.normalBias = .45;
  key.shadow.bias = -.00022;
  key.shadow.radius = 3;
  const fill = add(scene,new T.HemisphereLight());
  const rim = add(scene,new T.DirectionalLight(),470,380,-270);
  const plane = add(stage,new T.Mesh(new T.PlaneGeometry(4000,4000),
    new T.ShadowMaterial({color:0x160c09,opacity:.64,depthWrite:false})));
  plane.rotation.x = -Math.PI/2;
  plane.visible = !!gl;
  plane.receiveShadow = true;
  plane.renderOrder = -1;
  const updateArms = arms.map((_,i)=>makeArm(stage,library,i*2-1));
  const fixtures = new Map();
  let fine, sensor, fixture, backdrop, width, height, closeUp=false;
  let lastFrame, disposed=false;

  function setup(mission) {
    if (disposed) return;
    closeUp = false;
    fine = mission.world==='suturing';
    sensor = mission.id==='sensor';
    backdrop = backdrops[mission.world];
    if (gl) {
      if (!reflections.has(mission.world)) {
        reflections.set(mission.world,makeEnvironment(renderer,mission.world,backdrop));
      }
      scene.environment = reflections.get(mission.world).texture;
    }
    if (!fixtures.has(mission.id)) {
      const holder = group(stage);
      holder.userData.software = !gl;
      const update = fine ? makePad(holder,mission) :
        sensor ? makeSensor(holder) : makeCanister(holder);
      fixtures.set(mission.id,{holder,update});
    }
    fixture = fixtures.get(mission.id);
    for (const entry of fixtures.values()) entry.holder.visible=entry===fixture;
    key.position.set(...(fine ? [-390,950,-120] : [-550,580,-430]));
    key.color.set(fine?0xe2f8ff:0xffbd86);
    key.intensity=fine ? 2.25 : 4.1;
    fill.color.set(fine?0xd6efff:0xffede5);
    fill.groundColor.set(fine?0x216482:0xd36433);
    fill.intensity=fine ? .65 : .85;
    rim.color.set(fine?0x9ddfff:0xffcb9f);
    rim.intensity=fine ? .77 : .56;
    plane.material.opacity=fine ? .40 : .57;
    scene.environmentIntensity=fine ? .51 : .65;
    lastFrame=null;
    size();
  }

  function size() {
    width=surface.clientWidth;
    height=surface.clientHeight;
    if (disposed || !width || !height || !fixture) return;
    const aspect=width/height;
    if (gl) renderer.setPixelRatio(Math.min(devicePixelRatio || 1,2,Math.sqrt(2600000/(width*height))));
    renderer.setSize(width,height,false);
    fitBackdrop(scene,renderer,backdrop,aspect);
    camera.aspect=aspect;
    const distance=fine?558:550;
    const pitch=(fine?45:39)*Math.PI/180;
    const aimY = fine ? (closeUp ? 10 : 40) : sensor ? 45 : 79;
    // Keep both wrist housings visible in the narrow school workbench.
    // Close-up still frames all the sites needed for the current task.
    const fieldWidth = fine ? 645 : 815;
    const fieldHeight = Math.max(fine ? 423 : 467, fieldWidth/aspect);
    camera.position.set(0,aimY+distance*Math.sin(pitch),distance*Math.cos(pitch));
    camera.rotation.set(-pitch,0,0);
    camera.fov=T.MathUtils.radToDeg(2*Math.atan(fieldHeight/(2*distance)));
    camera.zoom=closeUp ? (fine ? 1.65 : sensor ? 1.42 : 1.8) : 1;
    canvas.dataset.view=closeUp?'close':'home';
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    if (lastFrame) renderer.render(scene,camera);
    onResize();
  }

  function project(tip) {
    const point=stage.localToWorld(v(...tip)).project(camera);
    return [(point.x+1)*width/2,(1-point.y)*height/2];
  }
  function draw(state) {
    if (disposed || !fixture) return;
    updateArms.forEach((update,i)=>update(state.poses[arms[i]],fine));
    fixture.update(state);
    if (width && height) renderer.render(scene,camera);
    lastFrame=state;
  }

  const observer = new ResizeObserver(size);
  observer.observe(surface);
  const restore = () => {
    if (lastFrame) draw(lastFrame);
  };
  canvas.addEventListener('webglcontextrestored', restore);
  function dispose() {
    if (disposed) return;
    disposed=true;
    observer.disconnect();
    canvas.removeEventListener('webglcontextrestored', restore);
    const resources = new Set([...reflections.values(),mars,suturing,key.shadow]);
    scene.traverse(node=>{
      if (!node.isMesh) return;
      resources.add(node.geometry);
      resources.add(node.material);
      if (node.material.map) resources.add(node.material.map);
      if (node.material.bumpMap) resources.add(node.material.bumpMap);
    });
    resources.forEach(resource=>resource.dispose());
    renderer.dispose();
    canvas.remove();
  }
  return {setup,draw,project,zoom(on){if (closeUp !== on) {closeUp=on;size();}},dispose};
}

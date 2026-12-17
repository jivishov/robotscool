import { tr } from '../../i18n/index.js';
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SoftwareRenderer } from '../software-renderer.js';
import { framePerspective } from '../framing.js';
import { presetCamera } from '../camera-input.js';
import { workcellClamp } from '../robots/fixture.js';
import { workcellSO101 } from '../robots/partner.js';
import { loadSO101 } from '../robots/so101.js';
import { ROBOTS } from '../../robots.js';
import { makeArm, makePair } from './arm.js';
import { loadBimanual } from './bimanual.js';
import { makeStand } from './stand.js';
import { v, group, add } from './model.js';
import { makeCanister, makeSensor } from './mars.js';
import { makePad } from './suturing.js';
import { makeReef } from '../reef/fixtures.js';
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
    if (world!=='reef') sky.material.color.setRGB(1.08,1.85,2.95);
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
function fitBackdrop(scene, renderer, texture, aspect, view) {
  const { image } = texture;
  const ratio = aspect / (image.width / image.height);
  // In plan view the horizon is outside the frame. Crop toward the
  // seafloor, regolith or sterile drape beneath the equipment.
  const scale = view === 'top' ? .44 : view === 'close' ? .68 : 1;
  const w = scale * Math.min(1, ratio), h = scale * Math.min(1, 1 / ratio);
  const y = (view === 'top' ? .77 : view === 'close' ? .66 : .5) - h / 2;
  if (renderer.isWebGLRenderer) {
    texture.repeat.set(w, h);
    texture.offset.set((1-w)/2, 1-h-y);
    scene.background = texture;
  } else {
    const crop = document.createElement('canvas');
    crop.width = renderer.width;
    crop.height = renderer.height;
    crop.getContext('2d').drawImage(image,
      image.width*(1-w)/2, image.height*y, image.width*w, image.height*h,
      0, 0, crop.width, crop.height);
    scene.background = { image: crop };
    renderer.invalidateBench();
  }
}

export async function createView(surface, onResize = () => {}, robot = 'dual-openarm', world) {
  const loader = new T.TextureLoader();
  const solo = robot !== 'dual-openarm';
  const worlds=world ? [world] : ['mars','suturing'];
  const [library,...backgrounds] = await Promise.all([
    !solo ? loadBimanual() : robot === 'so101' ? loadSO101() : new GLTFLoader().loadAsync(assets + 'arm.glb').then(model=>model.scene),
    ...worlds.map(id=>loader.loadAsync(assets+id+'.webp'))
  ]);
  const backdrops = Object.fromEntries(worlds.map((id,i)=>[id,backgrounds[i]]));
  for (const map of Object.values(backdrops)) map.colorSpace = T.SRGBColorSpace;

  // GLB vertices are in metres. Use millimetres at unit scale so both the
  // GPU and CPU normal transformations see a rigid joint frame.
  if (solo) library.traverse?.(node => {
    if (!node.isMesh) return;
    node.geometry.scale(1000,1000,1000);
  });
  const canvas = document.createElement('canvas');
  canvas.setAttribute('role','img');
  canvas.dataset.robot = robot;
  canvas.setAttribute('aria-label', tr('{robot} and mission equipment', {robot: solo ? tr('{robot} with powered left clamp', {robot: ROBOTS[robot].name}) : ROBOTS[robot].name}));
  canvas.style.cssText = 'display:block;width:100%;height:100%;outline-offset:-3px';
  canvas.dataset.workcell = 'openarm';
  canvas.dataset.model = 'cad';
  const gl = canvas.getContext('webgl2', { antialias:true, powerPreference:'high-performance' });
  const renderer = gl
    ? new T.WebGLRenderer({canvas, context:gl, antialias:true})
    : new SoftwareRenderer(canvas);
  if (gl) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFShadowMap;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    canvas.dataset.renderer = 'webgl2';
  }
  surface.append(canvas);
  // A longer working distance reduces near-edge enlargement. The camera
  // looks down over the arms, leaving the shoulder bar below the frame.
  const distance = 1000;
  const camera = new T.PerspectiveCamera(30,1,100,3500);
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
  // Small receiver faces keep the shadow coordinates stable when the
  // camera is over the floor and the nearest edge is behind the lens.
  const plane = add(stage,new T.Mesh(new T.PlaneGeometry(4000,4000,8,8),
    new T.ShadowMaterial({color:0x160c09,opacity:.64,depthWrite:false})));
  plane.rotation.x = -Math.PI/2;
  plane.visible = !!gl;
  plane.receiveShadow = true;
  plane.renderOrder = -1;
  const setSurface = solo ? null : makeStand(stage);
  const updateArms = solo ? [
    workcellClamp(stage),
    robot === 'so101' ? workcellSO101(stage,library) : makeArm(stage,library,1)
  ] : makePair(stage,library);
  if (!solo) plane.position.y = library.position.y;
  const fixtures = new Map();
  let fine, sensor, reef, fixture, backdrop, width, height, view='home';
  let lastFrame, disposed=false;
  const orbit = presetCamera(canvas, frameCamera, () => setView('home'));

  function setup(mission) {
    if (disposed) return;
    orbit.reset();
    view = 'home';
    fine = mission.world==='suturing';
    sensor = mission.id==='sensor';
    reef = mission.world==='reef';
    canvas.dataset.world=mission.world;
    setSurface?.(mission.world);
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
      const update = reef ? makeReef(holder,mission,!solo) : fine ? makePad(holder,mission) :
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
    if (reef) {
      key.position.set(160,910,-290);
      key.color.set(0xacf3ff);
      key.intensity=3.45;
      fill.color.set(0xc6f4ff);
      fill.groundColor.set(0x4796ae);
      fill.intensity=1.16;
      rim.color.set(0x92f9ff);
      rim.intensity=1.2;
      plane.material.color.set(0x063344);
      plane.material.opacity=.42;
      scene.environmentIntensity=.66;
    }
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
    fitBackdrop(scene,renderer,backdrop,aspect,view);
    const full = !solo && view === 'robot';
    // The display on the reef deck sits 17 mm above the table. In Full
    // robot view cast onto the ground below the feet instead.
    scene.userData.shadowPlane = full ? plane.position.y : reef ? 17 : 0;
    scene.userData.floorBackdrop = full;
    scene.userData.castX = -key.position.x / key.position.y;
    scene.userData.castY = key.position.z / key.position.y;
    if (!solo && gl) {
      // The taller view includes the full length of the floor shadows.
      const span = full ? 1040 : 510;
      Object.assign(key.shadow.camera,{left:-span,right:span,top:span,bottom:-span,far:full ? 2700 : 1900});
      key.shadow.camera.updateProjectionMatrix();
    }
    canvas.dataset.view=view;
    frameCamera();
  }

  function frameCamera() {
    if (disposed || !width || !height || !fixture) return;
    const aspect = width / height, full = !solo && view === 'robot';
    const top = view === 'top', closeUp = view === 'close';
    if (full) {
      // Use a local rotation in both renderers. The fallback camera is
      // parented to a Z-up stage, so world-space lookAt would roll it.
      const range = 2180;
      const [yaw, pitch] = orbit.angles(Math.PI-.39,.28,.07);
      camera.rotation.set(-pitch,yaw,0,'YXZ');
      camera.position.set(0,0,range).applyQuaternion(camera.quaternion).add(v(0,-165,178));
      framePerspective(camera,aspect,Math.max(1280,1300/aspect)/orbit.zoom,range);
    } else {
      const follower = robot==='so101';
      const [yaw,pitch] = orbit.angles(0, T.MathUtils.degToRad(top ? 90 : follower ? 49 : solo ? 57 : 66), .68, .95);
      const aimY = top ? 26 : closeUp ? (fine ? 10 : 49) : follower ? 79 : 105;
      // A single SO-101 includes its bench-mounted base in the overview.
      const overview = follower ? [830,610] : fine ? [645,423] : [670,467];
      const detail = fine ? [391,256] : [reef ? 530 : sensor ? 574 : 453,324];
      const plan = fine ? [446,310] : [640,404];
      const [span,rise] = top ? plan : closeUp ? detail : overview;
      const fieldHeight = Math.max(rise,span/aspect);
      camera.rotation.set(-pitch,yaw,0,'YXZ');
      camera.position.set(0,0,distance).applyQuaternion(camera.quaternion);
      camera.position.y += aimY;
      // On tall displays add headroom above the work instead of bringing
      // the crossbar under the camera into the bottom of the shot.
      const clearance = solo ? (closeUp ? 192 : 230) : (closeUp ? 156 : 215);
      if (!follower && !top) camera.translateY(Math.max(0,fieldHeight/2-clearance));
      framePerspective(camera,aspect,fieldHeight/orbit.zoom,distance);
    }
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
    updateArms.forEach((update,i)=>update(state.poses[arms[i]],fine,reef));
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
    orbit.dispose();
    observer.disconnect();
    canvas.removeEventListener('webglcontextrestored', restore);
    const resources = new Set([...reflections.values(),...backgrounds,key.shadow]);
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
  function setView(name) {
    const unchanged = view === name && !canvas.hasAttribute('data-adjusted');
    orbit.reset();
    if (unchanged) return;
    view=name;
    size();
  }
  return {setup,draw,project,dispose,setView};
}

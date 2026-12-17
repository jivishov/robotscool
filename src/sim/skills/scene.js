import { tr } from '../../i18n/index.js';
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SoftwareRenderer } from '../software-renderer.js';
import { focusZUp, framePerspective } from '../framing.js';
import { presetCamera } from '../camera-input.js';
import { add } from '../openarm/model.js';
import { loadSO101 } from '../robots/so101.js';
import { makeSkillsArm, makeSkillsSO101 } from './arm.js';
import { makeWarehouse, makeCargo, orange, teal, benchHeading } from './warehouse.js';

function lighting(scene, renderer) {
  const key=add(scene,new T.DirectionalLight(0xfff0d2,2.73),-470,-570,1040);
  key.castShadow=true;
  key.shadow.mapSize.set(1536,1536);
  Object.assign(key.shadow.camera,{left:-950,right:950,bottom:-950,top:950,near:180,far:2000});
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.normalBias=.32;
  key.shadow.bias=-.00023;
  key.shadow.radius=3;
  const sky=add(scene,new T.HemisphereLight(0xecf9ff,0xe0b092,.7));
  sky.position.set(0,0,1);
  add(scene,new T.DirectionalLight(0xfffada,.72),180,480,370);
  const pmrem=new T.PMREMGenerator(renderer);
  const room=new RoomEnvironment();
  const reflections=pmrem.fromScene(room,.04,.1,100,{size:128});
  room.dispose();
  pmrem.dispose();
  scene.environment=reflections.texture;
  scene.environmentRotation.x=Math.PI/2;
  scene.environmentIntensity=.5;
  scene.fog=new T.Fog(0x8ab2b8,1950,4050);
  return () => { key.shadow.dispose(); reflections.dispose(); };
}

const views={
  home: {yaw:benchHeading, pitch:31, height:740, width:775},
  top: {yaw:benchHeading, pitch:90, height:720, width:785},
  side: {yaw:0, pitch:9, height:645, width:740},
  detail: {yaw:benchHeading, pitch:42, height:345, width:348}
};

export async function createSkillsView(surface, robot='openarm') {
  const so = robot === 'so101';
  const library=so ? await loadSO101() : (await new GLTFLoader().loadAsync(import.meta.env.BASE_URL+'openarm/arm.glb')).scene;
  const canvas=document.createElement('canvas');
  canvas.setAttribute('role','img');
  canvas.dataset.robot=robot;
  canvas.setAttribute('aria-label',tr('{robot} at the warehouse practice bench', {robot: so ? 'SO-101' : 'OpenArm 2.0'}));
  canvas.style.cssText='display:block;width:100%;height:100%;';
  canvas.dataset.workcell='skills';
  canvas.dataset.model='cad';
  canvas.dataset.view='home';
  const gl=canvas.getContext('webgl2',{antialias:true,powerPreference:'high-performance'});
  const renderer=gl ? new T.WebGLRenderer({canvas,context:gl,antialias:true}) : new SoftwareRenderer(canvas);
  const scene=new T.Scene();
  scene.background=new T.Color(0xa3c6c9);
  scene.userData.shadowPlane=0;
  if (gl) {
    renderer.shadowMap.enabled=true;
    renderer.shadowMap.type=T.PCFShadowMap;
    renderer.toneMapping=T.ACESFilmicToneMapping;
    canvas.dataset.renderer='webgl2';
  }
  const release=gl ? lighting(scene,renderer) : null;
  const camera=new T.PerspectiveCamera(30,1,40,5100);
  const arm=so ? makeSkillsSO101(scene,library) : makeSkillsArm(scene,library,orange,teal,!gl);
  makeWarehouse(scene,arm);
  const updateCargo=makeCargo(scene,arm);
  surface.append(canvas);
  let width, height, lastPose, lastCargo, disposed=false;
  const orbit = presetCamera(canvas, render, () => setView('home'));

  function render() {
    if (disposed || !width || !height) return;
    const view=views[canvas.dataset.view];
    const target=so ? new T.Vector3(120,0,124) : new T.Vector3(155,0,177);
    const landmarks=arm.landmarks.map(part=>part.getWorldPosition(new T.Vector3()));
    if(view===views.detail) target.copy(landmarks[2]).lerp(landmarks[3],.67);
    if(view===views.top) target.set(145,0,90);
    const [yaw,pitch] = orbit.angles(T.MathUtils.degToRad(view.yaw), T.MathUtils.degToRad(view.pitch), .12, 1.18);
    const distance=1600;
    focusZUp(camera,target,yaw,pitch,distance);
    let field=Math.max(view.height,view.width/camera.aspect)*(so ? .76 : 1);
    // Pull back only when a long reach would cross the edge of the shot.
    if(view!==views.detail) {
      for(const point of landmarks) {
        point.applyMatrix4(camera.matrixWorldInverse);
        const span=Math.max(Math.abs(point.y)+75,(Math.abs(point.x)+87)/camera.aspect);
        field=Math.max(field,2*distance*span/-point.z);
      }
    }
    // Leave room for the camera strip below the factory's −20° mark.
    if (view === views.home && width > 480) {
      const margin = T.MathUtils.clamp(62 / height - .075, .015, .1);
      camera.translateY(-field * margin / orbit.zoom);
    }
    framePerspective(camera,camera.aspect,field/orbit.zoom,distance);
    renderer.render(scene,camera);
  }
  function resize() {
    if(width===surface.clientWidth && height===surface.clientHeight) return;
    width=surface.clientWidth;
    height=surface.clientHeight;
    if(disposed || !width || !height) return;
    camera.aspect=width/height;
    if(gl) renderer.setPixelRatio(Math.min(devicePixelRatio||1,2,Math.sqrt(2600000/(width*height))));
    renderer.setSize(width,height,false);
    render();
  }
  function draw(pose,cargo) {
    if(disposed) return;
    // Pauses and repeat runs often leave the scene unchanged. Avoid a
    // second shadow pass when only the active line in the editor changed.
    if(lastPose && Object.keys(pose).every(key=>lastPose[key]===pose[key]) &&
      (!cargo ? !lastCargo : lastCargo && Object.keys(cargo).every(key=>lastCargo[key]===cargo[key]))) return;
    lastPose=pose;
    lastCargo=cargo;
    if(updateCargo(cargo) && !gl) renderer.invalidateBench();
    arm.move(pose,cargo);
    render();
  }
  function setView(name) {
    const unchanged = canvas.dataset.view === name && !canvas.hasAttribute('data-adjusted');
    orbit.reset();
    if (unchanged) return;
    canvas.dataset.view=Object.hasOwn(views,name)?name:'home';
    render();
  }
  const observer=new ResizeObserver(resize);
  observer.observe(surface);
  canvas.addEventListener('webglcontextrestored',render);
  // setMission draws the first pose before the initial resize notification.

  function dispose() {
    if(disposed) return;
    disposed=true;
    orbit.dispose();
    observer.disconnect();
    canvas.removeEventListener('webglcontextrestored',render);
    const resources=new Set();
    scene.traverse(node=>{
      if(!node.isMesh) return;
      resources.add(node.geometry);
      resources.add(node.material);
      if(node.material.map) resources.add(node.material.map);
    });
    resources.forEach(resource=>resource.dispose());
    release?.();
    renderer.dispose();
    canvas.remove();
  }
  return {draw,setView,dispose};
}

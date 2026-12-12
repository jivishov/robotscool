import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

function material(color,metalness=.17,roughness=.62) { return new THREE.MeshStandardMaterial({color,metalness,roughness}); }
function part(parent,geometry,mat,position) {
  const mesh=new THREE.Mesh(geometry,mat);mesh.position.fromArray(position);mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
function panelMap() {
  const c=document.createElement('canvas');c.width=320;c.height=110;
  const ctx=c.getContext('2d'),g=ctx.createLinearGradient(0,0,320,110);
  g.addColorStop(0,'#29425e');g.addColorStop(.4,'#395777');g.addColorStop(1,'#24384c');
  ctx.fillStyle=g;ctx.fillRect(0,0,320,110);
  for(let i=0;i<12;i++){ctx.fillStyle=i%3?'#77939f':'#c6b99e';ctx.fillRect(i*27,0,i%3?1:2,110);}
  for(let i=0;i<6;i++){ctx.fillStyle='#708392';ctx.fillRect(0,i*19,320,1);}
  const m=new THREE.CanvasTexture(c);m.colorSpace=THREE.SRGBColorSpace;return m;
}
function mastAssembly(parent) {
  // Student expedition kit, fixed to the electronics bay behind the original
  // arm mount. This low mast and sun panel are visual payloads.
  const cream=material('#ded7be',.21),black=material('#32383b',.26), alloy=material('#a5a9a4',.56);
  const lens=material('#254558',.62,.18),highlight=material('#79a9b5',.55,.24);
  const box=(x,y,z)=>new THREE.BoxGeometry(x,y,z);
  const cylinder=(r,h)=>new THREE.CylinderGeometry(r,r,h,16).rotateX(Math.PI/2);
  const mount=new THREE.Group();mount.position.set(-.053,.039,.048);parent.add(mount);
  part(mount,box(.035,.030,.012),black,[0,0,0]);
  part(mount,cylinder(.008,.087),alloy,[0,0,.044]);
  for(const z of [.011,.041,.081])part(mount,cylinder(.009,.005),black,[0,0,z]);
  part(mount,box(.046,.057,.022),cream,[.002,0,.093]);
  part(mount,box(.003,.052,.017),black,[.026,0,.094]);
  for(const y of [-.015,.015]){
    part(mount,new THREE.CylinderGeometry(.007,.008,.007,14).rotateZ(-Math.PI/2),black,[.030,y,.094]);
    part(mount,new THREE.CylinderGeometry(.005,.005,.002,14).rotateZ(-Math.PI/2),lens,[.034,y,.094]);
    part(mount,new THREE.SphereGeometry(.0016,6,4),highlight,[.035,y-.001,.096]);
  }
  const bracket=new THREE.Group();bracket.position.set(-.059,-.050,.054);bracket.rotation.z=.11;parent.add(bracket);
  part(bracket,box(.097,.047,.004),cream,[0,0,0]);
  const cells=new THREE.MeshStandardMaterial({map:panelMap(),roughness:.43,metalness:.27});
  part(bracket,new THREE.PlaneGeometry(.092,.043),cells,[0,0,.0021]);
}
export function makeMarsRover(onReady) {
  const root=new THREE.Group();root.userData.layer='arm';
  mastAssembly(root);
  const wheels=[], rest=[];
  const ready=new GLTFLoader().loadAsync(import.meta.env.BASE_URL+'sim/lekiwi/lekiwi.glb').then(({scene})=>{
    const base=scene.getObjectByName('lekiwi');
    root.add(base);
    base.traverse(node=>{
      if(node.isMesh){node.castShadow=node.receiveShadow=true;}
      if(['left_wheel','back_wheel','right_wheel'].includes(node.name)){
        const i=['left_wheel','back_wheel','right_wheel'].indexOf(node.name);
        wheels[i]=node;rest[i]=node.quaternion.clone();
      }
    });
    onReady();
  });
  const spin=new THREE.Quaternion();
  const axis=new THREE.Vector3(0,0,1);
  return {root,ready,update(state) {
    root.position.fromArray(state.axle||[state.x,state.y,.0508]);
    const q=state.quaternion;
    if(q) root.quaternion.set(q[1],q[2],q[3],q[0]);
    else root.rotation.z=THREE.MathUtils.degToRad(state.heading||0);
    wheels.forEach((wheel,i)=>{
      const w=state.wheelAngles?.[i]||0;
      wheel.quaternion.copy(rest[i]).multiply(spin.setFromAxisAngle(axis,w));
    });
  }};
}

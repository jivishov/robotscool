import { CanvasTexture, PlaneGeometry } from 'three';
import { floorLevel } from './kinematics.js';
import { black, box, cylinder, grain, group, material, mesh, rubber, shadow, steel } from './model.js';

// Etched centimetre divisions with a longer mark every 50 mm. Keep
// the ruler on the physical surface so it follows perspective and zoom.
function ruler(stand) {
  const canvas = document.createElement('canvas');
  canvas.width = 840;
  canvas.height = 24;
  const c = canvas.getContext('2d');
  c.fillStyle = '#ecf4f2';
  for (let i = -20; i <= 20; i++) c.fillRect(419 + i*20, 0, 2, i%5 ? 7 : 15);
  c.fillRect(20,0,800,1);
  const map = new CanvasTexture(canvas);
  map.userData.printedOverlay = true;
  const ink = material(0xffffff,.1,.5,{map,transparent:true,opacity:.53,depthWrite:false});
  const marks = mesh(stand,new PlaneGeometry(420,12),ink,0,.04,-188);
  marks.rotation.x = -Math.PI/2;
  marks.castShadow = false;
  return marks;
}

// The shoulder is 697 mm above the mounting plate and 228 mm over the
// work surface. Keep the same raised bench under every camera.
export function makeStand(stage) {
  const stand = group(stage);
  stand.userData.layer = 'bench';
  const base = group(stand, 0, floorLevel, 0);
  const height = -floorLevel;
  const frame = material(0x465662,.46,.36);
  const top = material(0xffffff,.1,.4,{bumpMap:grain(4),bumpScale:.22});
  box(stand,top,532,12,414,0,-6.15,0,5);
  box(stand,steel,528,6,410,0,-13,0,3);
  box(stand,black,510,18,390,0,-24,0,3);
  shadow(base,360,430,0,398,.62);
  for (const sign of [-1,1]) {
    box(base,frame,24,22,344,sign*229,96,0,3);
    box(base,steel,460,17,18,0,96,sign*171,2);
    for (const z of [-171,171]) {
      const x = sign*229;
      shadow(base,124,110,x,z,.6);
      cylinder(base,rubber,26,10,x,5,z);
      cylinder(base,steel,17,17,x,18,z);
      box(base,frame,32,height-51,32,x,(height-9)/2,z,3);
      box(base,steel,17,height-77,2,x,(height-9)/2,z+Math.sign(z)*16);
      for (const y of [27,height-44]) box(base,black,36,22,36,x,y,z,3);
      cylinder(stand,steel,6,1.6,x,.1,z,16);
      cylinder(stand,black,2.7,1,x,.67,z,6);
    }
  }
  const marks = ruler(stand);
  const surfaces = {
    practice:[0xc6d6dc,.04,.65],
    reef:[0x27545a,.18,.63],
    mars:[0x414959,.46,.52],
    suturing:[0x194758,.04,.81],
  };
  return world => {
    marks.visible = world !== 'practice';
    const [color, metalness, roughness] = surfaces[world];
    top.color.setHex(color);
    top.metalness = metalness;
    top.roughness = roughness;
  };
}

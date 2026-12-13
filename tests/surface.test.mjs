import test from 'node:test';
import assert from 'node:assert/strict';
import { BoxGeometry, Group, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry,
  Raycaster, Scene, Texture, Vector2, Vector3 } from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CameraFraming, focusZUp, framePerspective } from '../src/sim/framing.js';
import { SoftwareRenderer } from '../src/sim/software-renderer.js';

test('The bench cameras keep both long edges level and preserve scale overhead',()=>{
  for (const medical of [false,true]) for (const aspect of [.75,1.2,2]) {
    const camera=new PerspectiveCamera(20,aspect,.25,8);
    camera.up.set(0,0,1);
    const controls=new OrbitControls(camera);
    const frame=new CameraFraming(camera,controls);
    const [width,depth,x]=medical ? [.78,.49,0] : [.56,.369,.12];
    const slab=new Mesh(new PlaneGeometry(width,depth));
    slab.position.x=x;
    slab.updateMatrixWorld();
    const arm=new Mesh(new BoxGeometry(.24,.11,.27));
    arm.position.set(x,0,.135);
    arm.updateMatrixWorld();
    frame.resize(aspect);
    for (const mode of ['home','top']) {
      frame.setPreset(mode,medical);
      frame.update([{object:arm}],new Group(),slab);
      const first=[...camera.position.toArray(),camera.fov];
      frame.resize(aspect);
      frame.update([{object:arm}],new Group(),slab);
      assert.deepEqual([...camera.position.toArray(),camera.fov],first,'repeated fits must not move the bench');
      camera.updateMatrixWorld();
      const corner=(a,b)=>{
        const p=new Vector3(x+a*width/2,b*depth/2,0).project(camera);
        assert.ok(Math.abs(p.x)<1 && Math.abs(p.y)<1,'cropped bench corner');
        return new Vector2(p.x*aspect,p.y);
      };
      const a=corner(-1,-1), b=corner(1,-1), c=corner(1,1), d=corner(-1,1);
      assert.ok(Math.abs(a.y-b.y)<1e-6 && Math.abs(c.y-d.y)<1e-6);
      const taper=a.distanceTo(b)/d.distanceTo(c);
      if (mode==='home') assert.ok(taper>1 && taper<1.25,'excessive near-edge enlargement');
      else {
        assert.ok(Math.abs(taper-1)<1e-6);
        assert.ok(Math.abs(a.distanceTo(b)/a.distanceTo(d)-width/depth)<1e-6);
        assert.ok(Math.abs(a.x-d.x)<1e-6);
      }
    }
  }
});

test('Software-rendered worktop markings agree with ray intersections across both triangles',()=>{
  // A linear UV ramp makes a bent or discontinuous printed grid measurable.
  const texture=new Texture();
  const scene=new Scene();
  const board=new Mesh(new PlaneGeometry(.55,.36),new MeshBasicMaterial({map:texture}));
  scene.add(board);
  const camera=new PerspectiveCamera(20,1,.02,4);
  const ctx={createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData(){}};
  const renderer=new SoftwareRenderer({dataset:{},getContext:()=>ctx});
  renderer.setSize(350,260);
  const data=new Uint8ClampedArray(256*256*4);
  for (let i=0;i<data.length/4;i++) data.set([i%256,i>>8,0,255],i*4);
  renderer.texture.set(texture,{width:256,height:256,data});
  const {width,height}=renderer;
  framePerspective(camera,width/height,.58,1);
  const ray=new Raycaster();
  for (const [yaw,elev] of [[0,.65],[.52,.72],[0,Math.PI/2]]) {
    focusZUp(camera,new Vector3(),yaw,elev,1);
    renderer.render(scene,camera);
    const counts=[0,0];
    for (let y=0;y<height;y+=17) for(let x=0;x<width;x+=17) {
      ray.setFromCamera(new Vector2(2*(x+.5)/width-1,1-2*(y+.5)/height),camera);
      const hit=ray.intersectObject(board)[0];
      if (!hit) continue;
      counts[hit.faceIndex]++;
      const pixel=renderer.pixels[y*width+x];
      assert.ok(Math.abs((pixel&255)-256*hit.uv.x)<1.01,'U drift');
      assert.ok(Math.abs((pixel>>8&255)-256*(1-hit.uv.y))<1.01,'V drift');
    }
    assert.ok(counts.every(n=>n>30));
  }
  renderer.dispose();
});

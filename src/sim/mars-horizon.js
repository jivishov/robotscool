import * as THREE from 'three';

// Distant relief is angularly registered to the camera. Near rocks, stations
// and soil live in the world and show parallax as the rover moves.
export class MarsHorizon {
  constructor() {
    this.canvas=document.createElement('canvas');this.canvas.width=1024;this.canvas.height=512;
    this.ctx=this.canvas.getContext('2d');this.texture=new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace=THREE.SRGBColorSpace;this.texture.generateMipmaps=false;
    this.texture.minFilter=THREE.LinearFilter;this.sight=new THREE.Vector3();
  }
  load(url) {
    const image=new Image();
    image.onload=()=>{this.photo=image;this.lastKey='';this.onLoad?.();};
    image.src=url;
  }
  draw(camera) {
    const {canvas:c,ctx}=this,w=c.width,h=c.height, f=h/(2*Math.tan(THREE.MathUtils.degToRad(camera.fov*.5))/camera.zoom);
    camera.getWorldDirection(this.sight);
    const yaw=Math.atan2(this.sight.y,this.sight.x),down=Math.asin(-this.sight.z);
    const horizon=h*.5-Math.tan(down)*f, key=[Math.round(yaw*1300),Math.round(horizon),Math.round(camera.aspect*100),Math.round(camera.zoom*150)].join(':');
    if(key===this.lastKey)return;this.lastKey=key;
    const sky=ctx.createLinearGradient(0,0,0,Math.max(2,horizon+20));
    sky.addColorStop(0,'#c8b695');sky.addColorStop(.76,'#c6b998');sky.addColorStop(1,'#c4b994');
    ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
    const hFov=2*Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov*.5))/camera.zoom*camera.aspect);
    if(this.photo && this.photoConfig) {
      const meta=this.photoConfig, image=this.photo, stripW=w*THREE.MathUtils.degToRad(meta.horizontalDegrees)/hFov;
      const scale=stripW/image.naturalWidth, stripH=image.naturalHeight*scale*camera.aspect*h/w;
      const y=horizon-stripH*meta.horizon;
      const phase=(yaw/THREE.MathUtils.degToRad(meta.horizontalDegrees)+2)%1;
      let left=w*.5-phase*stripW;
      while(left>0)left-=stripW;
      for(let x=left;x<w;x+=stripW)ctx.drawImage(image,x,y,stripW+.6,stripH);
      ctx.fillStyle='#a2775e';ctx.fillRect(0,y+stripH,w,Math.max(0,h-y-stripH));
    } else {
      // A two-layer, camera-registered relief also covers offline image loading.
      for(const [band,color] of [[0,'#b89781'],[1,'#a17c66']]) {
        ctx.beginPath();ctx.moveTo(0,h);
        for(let x=0;x<=w;x+=3) {
          const a=yaw+(x/w-.5)*hFov;
          const relief=(Math.sin(a*11+band)*.016 +Math.sin(a*24+.7)*.006+Math.sin(a*51+band)*.002);
          ctx.lineTo(x,horizon-f*(relief+.015*(1-band))+band*3);
        }
        ctx.lineTo(w,h);ctx.fillStyle=color;ctx.fill();
      }
    }
    this.texture.needsUpdate=true;
  }
}

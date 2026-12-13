import {MathUtils,Vector3} from 'three';

const direction=new Vector3(), delta=new Vector3(), target=new Vector3(), offset=new Vector3();

// The chase origin follows the measured chassis translation. The orbit keeps
// its world heading: when the learner steers, the rover actually turns in view.
export class RoverCamera {
  constructor(camera,controls) {
    this.camera=camera;this.controls=controls;this.ratio=1;this.mode='home';
  }
  resize(ratio) {
    this.ratio=ratio;this.camera.aspect=ratio;this.camera.updateProjectionMatrix();
  }
  preset(name) {
    this.mode = name === 'arm' || name === 'top' ? name : name === 'rover' ? 'rover' : 'home';
    this.needsFit=true;
  }
  update(pose,route) {
    const docked=Boolean(pose.parked && pose.aligned);
    const type=this.mode==='home' ? (docked?'arm':'rover') : this.mode;
    const x=pose.x,y=pose.y;
    if(this.needsFit || (this.type!==type && !this.userOrbit)) {
      const angle=MathUtils.degToRad(pose.heading || 0);
      const goal=route?.target;
      const leg=goal?Math.hypot(x-goal.x,y-goal.y):0;
      const forward=new Vector3(Math.cos(angle),Math.sin(angle),0);
      target.set(x,y,type==='arm'?.20:.13).addScaledVector(forward,type==='arm'?.17:.062);
      if(type==='rover' && leg>.28) {
        target.x+=(goal.x-x)*.17;target.y+=(goal.y-y)*.17;
      }
      if(type==='top' && goal) {
        target.x=(target.x+goal.x)*.5;target.y=(target.y+goal.y)*.5;target.z=.02;
      }
      if(type==='arm') offset.set(.32,-.66,.22);
      else if(type==='top') offset.set(0,-.000001,Math.max(.83, goal ? Math.hypot(x-goal.x,y-goal.y)*1.6+.52 : .83));
      else if(leg>.28)offset.set(-.74,-.80,.26);
      else offset.set(.22,-.95,.25);
      const cameraBearing = type==='rover' && goal ? MathUtils.degToRad(goal.heading) : angle;
      offset.applyAxisAngle(direction.set(0,0,1),cameraBearing);
      offset.multiplyScalar(Math.max(1,1.24/this.ratio));
      this.controls.target.copy(target);this.camera.position.copy(target).add(offset);
      this.camera.zoom=1;this.camera.updateProjectionMatrix();this.controls.update();
      this.needsFit=false;this.type=type;
    } else if(this.lastX!==undefined) {
      delta.set(x-this.lastX,y-this.lastY,0);
      this.controls.target.add(delta);this.camera.position.add(delta);this.controls.update();
    }
    this.lastX=x;this.lastY=y;
  }
  orbit() { this.userOrbit=true; }
  reset(name) {this.userOrbit=false;this.lastX=undefined;this.preset(name);}
}

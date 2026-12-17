import { tr } from '../../i18n/index.js';
import { Group, MathUtils, Vector3 } from 'three';
import { ROBOTS } from '../../robots.js';
import { ARM_MOUNT, place } from '../rover.js';
import { PAN_PIVOT_X, SO101_BASE_Z } from '../joints.js';
import { facingPair, loadBimanual } from '../openarm/bimanual.js';
import { columnHeight, shoulderOffset, solveGrasp } from '../openarm/kinematics.js';
import { makeRailClamp } from './fixture.js';
import { makeFollower, openArmLibrary, trackPose } from './follower.js';

const centres = {
  left:[-.241+PAN_PIVOT_X,0,SO101_BASE_Z], right:[.241-PAN_PIVOT_X,.022,SO101_BASE_Z],
};

// The near and far stations on this diagonal bench call for different
// approach directions. Follow the measured pinch centres in metres.
const bayou = {depth:.308, height:.442};
const paths = {
  left: {sign:-1, axis:new Vector3(24,7,-11).normalize(), pole:new Vector3(-.1,-1,-.4)},
  right:{sign:1, axis:new Vector3(18,7,-9).normalize(), pole:new Vector3(-.4,-1,-.6)},
};

export function stationAngles(name, [x,y,z]) {
  const {sign,axis,pole} = paths[name];
  const tip = new Vector3(1000*(bayou.depth-y),shoulderOffset-sign*1000*x,1000*(z-bayou.height));
  return solveGrasp(tip,axis,0,pole);
}

// The shared MuJoCo viewport is long-lived. Keep one copy of each optional
// tool, and only load OpenArm geometry if a learner asks for that model.
export class MeasuredTools {
  constructor(view) {
    this.root=new Group();
    this.root.userData.layer='arm';
    view.scene.add(this.root);
    this.view=view;
  }
  configure(robot) {
    const {medical,mars,renderer,clinic,links,props}=this.view;
    const canvas=renderer.domElement;
    const paired=medical && robot.startsWith('dual-');
    const clamp=medical && !paired;
    const follow=robot.endsWith('openarm');
    const label = clamp ? tr('{robot} and powered rail clamp', {robot: ROBOTS[robot].label}) : ROBOTS[robot].label;
    const revision=this.revision=Symbol();
    canvas.dataset.robot=robot;
    canvas.setAttribute('aria-label',mars?tr('LeKiwi rover on Mars with {label}', {label}):medical?tr('Bayou Shift practice bench with {label}', {label}):tr('{label} on the simulation workbench', {label}));
    for (const {object} of links) if (!props.includes(object)) object.visible=!medical && !follow;
    if (medical) for (const {object,side} of clinic.links) {
      if (side) object.visible=!follow && (paired || side==='right');
    }
    if (clamp) this.clamp ??= makeRailClamp(this.root,{x:-.277,centre:.06,span:.39,color:0x15a79b,floor:SO101_BASE_Z});
    if (this.clamp) this.clamp.root.visible=clamp;
    if (this.pair) this.pair.body.visible=false;
    if (medical) clinic.room.setStand(paired && follow ? bayou.height-columnHeight/1000 : null);
    if (this.right) this.right.root.visible=false;
    this.links=[...(medical?clinic.links:links),{object:this.root}];
    if (!follow) return;
    if (paired) {
      this.body ??= loadBimanual().catch(error=>{ this.body=null; throw error; });
      return this.body.then(body=>{
        if (this.revision!==revision) return;
        this.pair ??= facingPair(this.root,body,{left:0x17a698,right:0xf2743d},bayou.depth,bayou.height);
        body.visible=true;
        this.view.framing.needsFit=true;
        this.view.invalidate();
      });
    }
    const install=library=>{
      if (this.revision!==revision) return;
      const software=!renderer.isWebGLRenderer;
      this.right ??= makeFollower(this.root,library,0xf2743d,software);
      this.right.root.visible=true;
      this.view.framing.needsFit=true;
      this.view.invalidate();
    };
    this.library ??= openArmLibrary().catch(error=>{
      this.library=null;
      throw error;
    });
    return this.library.then(install);
  }
  update() {
    const {engine,medical,mars}=this.view;
    if (medical) {
      const {arms,sample}=engine.medicalState();
      for (const side of ['left','right']) {
        if (this.pair?.body.visible) {
          const {tip,joints}=arms[side], held=sample.heldBy===side;
          const width=held ? .036 : MathUtils.clamp(.0158+joints.gripper*.0011,0,.076);
          this.pair[side].set(stationAngles(side,held ? sample.position : tip),Math.asin(width/.182));
          continue;
        }
        const fixture=side==='left' && this.clamp?.root.visible;
        const device=fixture ? this.clamp : this[side];
        if (device?.root.visible) trackPose(device,centres[side],side==='left'?0:Math.PI,
          arms[side],sample.heldBy===side && sample.position,fixture);
      }
    } else if (this.right?.root.visible) {
      const state=engine.state();
      const base=mars ? [...place(state.rover,ARM_MOUNT[0]+PAN_PIVOT_X,ARM_MOUNT[1]),ARM_MOUNT[2]] : [PAN_PIVOT_X,0,SO101_BASE_Z];
      trackPose(this.right,base,mars ? MathUtils.degToRad(state.rover.heading):0,
        state,state.cargo.held && state.cargo.position);
    }
  }
}

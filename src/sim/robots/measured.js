import { Group, MathUtils } from 'three';
import { ROBOTS } from '../../robots.js';
import { ARM_MOUNT, place } from '../rover.js';
import { PAN_PIVOT_X, SO101_BASE_Z } from '../joints.js';
import { makeRailClamp } from './fixture.js';
import { makeFollower, openArmLibrary, trackPose } from './follower.js';

const centres = {
  left:[-.241+PAN_PIVOT_X,0,SO101_BASE_Z], right:[.241-PAN_PIVOT_X,.022,SO101_BASE_Z],
};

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
    const label=ROBOTS[robot].label+(clamp?' and powered rail clamp':'');
    const revision=this.revision=Symbol();
    canvas.dataset.robot=robot;
    canvas.setAttribute('aria-label',mars?'LeKiwi rover on Mars with '+label:medical?'Bayou Shift practice bench with '+label:label+' on the simulation workbench');
    for (const {object} of links) if (!props.includes(object)) object.visible=!medical && !follow;
    if (medical) for (const {object,side} of clinic.links) {
      if (side) object.visible=!follow && (paired || side==='right');
    }
    if (clamp) this.clamp ??= makeRailClamp(this.root,{x:-.277,centre:.06,span:.39,color:0x15a79b,floor:SO101_BASE_Z});
    if (this.clamp) this.clamp.root.visible=clamp;
    if (this.left) this.left.root.visible=false;
    if (this.right) this.right.root.visible=false;
    this.links=[...(medical?clinic.links:links),{object:this.root}];
    if (!follow) return;
    const install=library=>{
      if (this.revision!==revision) return;
      const software=!renderer.isWebGLRenderer;
      this.right ??= makeFollower(this.root,library,0xf2743d,software);
      this.right.root.visible=true;
      if (paired) {
        this.left ??= makeFollower(this.root,library,0x17a698,software,false);
        this.left.root.visible=true;
      }
      this.view.framing.needsFit=this.view.dirty=true;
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

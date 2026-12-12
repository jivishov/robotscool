"""Run the actual browser MuJoCo twin-arm workcell against a Vite development server."""
import argparse
import json
import os
import shutil
from urllib.parse import urljoin

from playwright.sync_api import sync_playwright

CHECK = """async () => {
 const {loadEngine,objectNames}=await import('./src/sim/engine.js');
 const e=await loadEngine();
 const assert=(ok,msg)=>{if(!ok)throw new Error(msg);};
 try{
   const fieldCount=e.model.nu;
   const set=(sample='PICKUP')=>{e.configure({setting:'medical',sample});e.reset();return e.medicalState()};
   const L=(action,target)=>({arm:'left',action,target});
   const R=(action,target)=>({arm:'right',action,target});
   const beat=(...actions)=>{const ticks=e.startMedicalBeat(actions);e.advance(ticks);return e.medicalState()};
   const reset=set();
   const joints=objectNames(e.model,'jnt'),acts=objectNames(e.model,'actuator');
   assert(e.model.nu===12 && joints.includes('sample_free'),'missing two actuated arms and free sample');
   assert(reset.arms.left.waypoint==='HOME' && reset.arms.right.waypoint==='HOME' &&
     reset.sample.support==='PICKUP' && reset.sample.stable && !reset.sample.heldBy,'starting pose');
   // Sample a single common MuJoCo tick on the turn phase, after the initial lift phase.
   // Calibrated single-sided contacts must never set the two-pad holding sensor.
   const blockQ=e.model.jnt_qposadr[e.current.sampleJoint],blockV=e.model.jnt_dofadr[e.current.sampleJoint];
   function placeSample(pos) {
       e.data.qpos.set([...pos,1,0,0,0],blockQ); e.data.qvel.fill(0,blockV,blockV+6);
       e.mj.mj_forward(e.model,e.data);e.current.observe();
   }
   for (const side of ['left','right']) for (const pad of ['fixed','moving']) {
       set();
       const g=e.geomNames.indexOf(side+'/'+pad+'_jaw_pad_4');
       placeSample(e.data.geom_xpos.subarray(g*3,g*3+3));
       const contacts=e.data.contact, saw=new Set();
       for(let i=0;i<contacts.size();i++) {
           const c=contacts.get(i);
           const other=c.geom1===e.current.sampleGeom?c.geom2:c.geom2===e.current.sampleGeom?c.geom1:-1;
           if (other>=0) saw.add(e.geomNames[other]);
           c.delete();
       }
       contacts.delete();
       assert([...saw].some(s=>s.startsWith(side+'/'+pad+'_jaw_pad')),'Missing single-pad test contact');
       assert(e.medicalState().sample.heldBy===null,'One jaw read as holding');
   }
   set();placeSample([.49,.38,.26]);const droppedOff=beat(L('open')).sample;
   assert(!droppedOff.heldBy && !droppedOff.support && !droppedOff.stable &&
       droppedOff.position[2]<.02,'Dropped sample counted as a stable station placement');
   set();
   const simultaneous=e.startMedicalBeat([L('move','PICKUP'),R('move','OUTPUT')]);
   e.advance(350);
   const q=acts.map((_,i)=>e.data.ctrl[i]);
   e.advance(1);
   const changed=acts.filter((n,i)=>Math.abs(e.data.ctrl[i]-q[i])>.01);
   assert(changed.includes('left/shoulder_pan') && changed.includes('right/shoulder_pan'),'targets serialized');
   e.advance(simultaneous-351);
   const paired=e.medicalState();
   assert(paired.overlapTicks>=30 && paired.arms.left.waypoint==='PICKUP' && paired.arms.right.waypoint==='OUTPUT','no simultaneous measured motion');
   const grip=beat(L('close'));assert(grip.sample.heldBy==='left','left grasp');
   const carry=beat(L('move','EXCHANGE'));
   assert(!carry.impact && carry.arms.left.waypoint==='EXCHANGE' && carry.sample.heldBy==='left','left carry');
   const released=beat(L('open'));
   assert(!released.sample.heldBy && released.sample.support==='EXCHANGE' && released.sample.stable,'cradle release');
   const retreated=beat(L('move','HOME'));
   assert(Math.hypot(...released.sample.position.map((x,i)=>x-retreated.sample.position[i]))<.002,'sample followed empty hand');
   beat(R('move','EXCHANGE'));
   const received=beat(R('close'));assert(received.sample.heldBy==='right','right grasp');
   beat(R('move','OUTPUT'));
   const delivered=beat(R('open'));
   assert(!delivered.impact && delivered.sample.support==='OUTPUT' && !delivered.sample.heldBy && delivered.sample.stable,'final placement');
   const liftSides=delivered.events.filter(t=>t.type==='lift').map(t=>t.arm);
   assert(liftSides.includes('left') && liftSides.includes('right'),'sample failed to lift on both sides');

   set('EXCHANGE');
   const ready=beat(L('move','PICKUP'),R('move','EXCHANGE'));
   assert(ready.overlapTicks>10 && ready.sample.support==='EXCHANGE' && !ready.impact,'seeded cradle overlap');
   beat(R('close'));
   const parallelCarry=beat(L('move','HOME'),R('move','OUTPUT'));
   assert(!parallelCarry.impact && parallelCarry.overlapTicks>10 && parallelCarry.sample.heldBy==='right','paired loaded move');
   const dropped=beat(R('open'));
   assert(dropped.sample.support==='OUTPUT' && dropped.sample.stable,'seeded placement');

   set();const serial1=beat(L('move','PICKUP'));const serial2=beat(R('move','OUTPUT'));
   assert(!serial1.overlapTicks && !serial2.overlapTicks,'sequential work credited as parallel');
   set();
   // Supersede a pan in flight with an already-open left jaw and a right close.
   // The moving pan is physically real, but belongs to the previous beat.
   e.startMedicalBeat([L('move','PICKUP')]);e.advance(370);
   const superseded=beat(L('open'),R('close'));
   assert(superseded.overlapTicks===0,'Stale pan credited to unchanged jaw');
   set();
   const stopped=beat(L('move','EXCHANGE'),R('move','EXCHANGE'));
   assert(stopped.impact?.kind==='arm-arm' && stopped.impact.tick<1050,'no collision freeze');
   const frozenTime=e.data.time;e.advance(200);assert(e.data.time===frozenTime,'collision did not freeze physics clock');
   let refused=false;try {beat(L('open'))} catch(_){refused=true}assert(refused,'continued after collision');
   const retry=set();assert(!retry.impact && retry.tick===0 && retry.sample.support==='PICKUP','reset');
   beat(L('move','EXCHANGE'));beat(L('move','HOME'));const pass=beat(R('move','EXCHANGE'));
   assert(!pass.impact,'safe serial retry');
   // Force the left arm against the real pedestal from its side in this test-only
   // fixture perturbation. Confirmation must include a recorded MuJoCo contact pair.
   set();const stem=e.geomNames.indexOf('EXCHANGE_stem');
   const tip=retry.arms.left.tip;
   const body=e.model.geom_bodyid[stem];
   const saved=Array.from(e.model.body_pos.subarray(body*3,body*3+3));
   e.model.body_pos.set([tip[0],tip[1],tip[2]-.04],body*3);
   e.mj.mj_setConst(e.model,e.data);e.reset();
   const fixture=e.medicalState().impact;
   assert(fixture?.kind==='fixture','fixture collision undetected');
   e.model.body_pos.set(saved,body*3);e.mj.mj_setConst(e.model,e.data);
   e.configure({setting:'mars',chapter:1});e.reset();assert(e.state().rover && !e.medicalState(),'Mars restore');
   e.configure({});e.reset();assert(e.model.nu===fieldCount && !e.state().rover && !e.medicalState(),'Field restore');
   return {version:e.version, actuators:acts, simultaneousTargets:changed, overlapTicks:paired.overlapTicks,
     pairedLoadedTicks:parallelCarry.overlapTicks, finalSample:delivered.sample, lifts:liftSides, collision:stopped.impact, fixtureCollision:fixture};
 }finally{e.dispose()}
}"""


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:5173/')
    parser.add_argument('--browser', default=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium'))
    args = parser.parse_args()
    with sync_playwright() as playwright, playwright.chromium.launch(executable_path=args.browser) as browser:
        page = browser.new_page()
        page.goto(urljoin(args.url.rstrip('/') + '/', 'favicon.svg'))
        print(json.dumps(page.evaluate(CHECK), indent=2))


if __name__ == '__main__':
    main()

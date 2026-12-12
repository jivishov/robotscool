"""Check measured MuJoCo motion and the real contact sequence in Chromium.

Start the Vite development server first. The module import uses the project's
source path and is intentionally separate from the production UI test.
"""

import argparse
import json
import os
import shutil
from urllib.parse import urljoin

from playwright.sync_api import sync_playwright

MEASURE = """async () => {
    const {loadEngine, objectNames} = await import('./src/sim/engine.js');
    const {isDocked} = await import('./src/sim/routes.js');
    const e = await loadEngine();
    const transfer = [['gripper',-8],['shoulder',-76],['base',30],['shoulder',-66],['gripper',54]];
    const retrieve = [['shoulder',-82],['base',30],['shoulder',-66],['gripper',-8],
                      ['shoulder',-82],['base',-35],['shoulder',-66],['gripper',54]];
    const closeEnough = (a,b,eps) => Math.hypot(...a.map((v,i)=>v-b[i])) < eps;
    function check(value, message) { if (!value) throw new Error(message); }
    function move(joint,angle) {
        e.setJoint(joint,angle);
        for(let i=0;i<40;i++) e.advance(10);
        return e.state().cargo;
    }
    function roverOp(name,value) {
        const steps=e.startRover(name,value);
        e.advance(steps);
        e.finishRover();
        return e.roverState();
    }
    function blockedAtArm() {
        try { e.setJoint('base',30); return false; }
        catch (err) { return /park/i.test(err.message); }
    }
    function body(name) {
        const id=objectNames(e.model,'body').indexOf(name);
        return Array.from(e.data.xpos.subarray(id*3,id*3+3));
    }
    function checkRoute(chapter) {
        e.configure({setting:'mars',chapter,cargo:chapter>=6,route:chapter===8?'return':undefined});
        e.reset();
        const start=e.roverState(), {distanceCm,turnDegrees}=e.route;
        check(!isDocked(start) && blockedAtArm(), 'Arm available at departure');
        roverOp('park');
        check(!isDocked(e.roverState()) && blockedAtArm(), 'Wrong-place park accepted');
        if(turnDegrees) roverOp('turn',turnDegrees);
        const pad=body('station_a'), mount=body('base'), capsule=body('sample');
        const steps=e.startRover('drive',distanceCm);
        e.advance(Math.floor(steps/3));
        const rolling=e.roverState(), shifted=body('base');
        const chassisDist=Math.hypot(rolling.x-start.x,rolling.y-start.y);
        check(chassisDist>0.035 && rolling.speed>0.015 && !rolling.parked, 'No actual transit');
        check(!closeEnough(rolling.wheelAngles,start.wheelAngles,.2),'Wheel joints failed to spin');
        check(Math.abs(Math.hypot(shifted[0]-mount[0],shifted[1]-mount[1])-chassisDist)<.008,'Arm mount detached');
        check(closeEnough(body('station_a'),pad,1e-10), 'World fixture moved with arm');
        if (chapter>=6) check(closeEnough(body('sample'),capsule,.001), 'Sample moved before the arm arrived');
        e.advance(steps-Math.floor(steps/3));e.finishRover();
        check(!e.roverState().parked && blockedAtArm(), 'Dock bypassed without brake');
        if (chapter===2) {
            roverOp('turn',30);
            roverOp('park');
            check(e.roverState().inRange && !isDocked(e.roverState()) && blockedAtArm(),'Wrong heading accepted');
            roverOp('turn',-30);
        }
        const dock=roverOp('park');
        check(isDocked(dock) && dock.positionError<.002 && Math.abs(dock.headingError)<.5,'Bad measured dock '+chapter);
        return {chapter, start:start.axle, end:dock.axle, errorMm:1000*dock.positionError,
                headingError:dock.headingError, traveledCm:dock.traveledDistance*100,
                rollingSpeed:rolling.speed,rollingWheels:rolling.wheelAngles, parkSpeed:dock.speed};
    }
    function checkTransfer(moves) {
        const log=moves.map(([n,v])=>move(n,v));
        const grip=moves.findIndex(([n,v])=>n==='gripper' && v===-8);
        check(log[grip].held && !log[grip].wasLifted,'Missing simultaneous jaw contacts');
        check(log[grip+1].held && log[grip+1].wasLifted,'Missing measured lift');
        check(log.at(-1).delivered && !log.at(-1).held,'Missing contact with destination on release');
        return {liftMm:1000*(log[grip+1].position[2]-log[grip].position[2]), final:log.at(-1)};
    }
    function drop(scene) {
        e.configure(scene);e.reset();
        const q=e.model.jnt_qposadr[e.sampleJoint],v=e.model.jnt_dofadr[e.sampleJoint];
        e.data.qpos.set([-1,0,.4],q);e.data.qvel.fill(0,v,v+6);
        e.mj.mj_forward(e.model,e.data);e.advance(50);
        return .4-e.data.qpos[q+2];
    }
    try {
        const before=e.state().joints.base;
        move('base',30);
        const after=e.state().joints.base;
        check(Math.abs(before)<.01 && Math.abs(after-30)<.1,'Fixed bench joint motion failed');
        e.configure({cargo:true});e.reset();const field=checkTransfer(transfer);
        const legs=[],science=[];
        let carriedMm;
        for(let ch=1;ch<=8;ch++) {
            legs.push(checkRoute(ch));
            if (ch<6) {move('base',10);continue;}
            if (ch===8) {
                const wrong=transfer.map(([n,v])=>move(n,v));
                check(!wrong[0].held && !wrong.some(s=>s.wasLifted||s.delivered),'Wrong pickup passed');
                const dock=e.roverState();
                e.resetArm();
                check(closeEnough(e.roverState().axle,dock.axle,.0001) &&
                    Math.abs(e.roverState().traveledDistance-dock.traveledDistance)<.001,'Arm retry reset trip');
            }
            science.push(checkTransfer(ch===8?retrieve:transfer));
            if (ch===6) {
                e.resetArm();
                move('gripper',-8);
                const lifted=move('shoulder',-82);
                roverOp('drive',-10);
                const cargo=e.state().cargo;
                carriedMm=1000*Math.hypot(cargo.position[0]-lifted.position[0],cargo.position[1]-lifted.position[1]);
                check(cargo.held && cargo.wasLifted && Math.abs(carriedMm-100)<2,
                      'Held sample did not travel with the moving arm');
            }
        }
        e.reset();
        check(blockedAtArm() && e.roverState().traveledDistance<.003,'Full reset left progress on route');
        // The roller/floor contacts drive the model. With the contact floor removed
        // the wheel servos still spin, but cannot carry the chassis to its target.
        e.configure({setting:'mars',chapter:1});e.reset();
        const floor=objectNames(e.model,'geom').indexOf('worktop');
        const original=e.model.geom_pos[floor*3+2];e.model.geom_pos[floor*3+2]=-100;
        e.mj.mj_setConst(e.model,e.data);e.reset();
        const launch=e.roverState(), count=e.startRover('drive',20);e.advance(Math.min(170,count));
        const airborne=e.roverState();
        let brakeRejected=false;
        try { e.startRover('park'); } catch (err) { brakeRejected=/wheels/i.test(err.message); }
        check(brakeRejected,'Ground brace engaged in free fall');
        e.model.geom_pos[floor*3+2]=original;e.mj.mj_setConst(e.model,e.data);
        check(airborne.axle[2]<launch.axle[2]-.1 && Math.hypot(airborne.x-launch.x,airborne.y-launch.y)<.012,
              'Unexpected chassis propulsion without ground contact');
        check(!closeEnough(airborne.wheelAngles,launch.wheelAngles,.1),'Lifted wheels failed to spin');
        e.configure({});e.reset();check(e.roverState()===null,'Field rover leaked');
        e.configure({cargo:true});e.reset();const restored=checkTransfer(transfer);
        return {version:e.version, field,legs,science,restored,carriedMm,
                earthDrop:drop({}),marsDrop:drop({setting:'mars'}),
                freeChassisDofs:e.mars.model.nv, rollerJoints:objectNames(e.mars.model,'jnt').filter(n=>n.includes('_roller_')).length};
    } finally { e.dispose(); }
}"""


def check_rejected_arm_retry(page, url: str) -> None:
    # An arm-only restart is illegal during travel. Its rejection must leave the
    # original command and the shared animation scheduler running to completion.
    endpoint = urljoin(url.rstrip('/') + '/', 'animated-retry-test')
    page.route(endpoint, lambda route: route.fulfill(content_type='text/html',
        body='<main style="width:480px;height:300px"></main>'))
    page.goto(endpoint)
    result = page.evaluate("""async () => {
        const {createSimulation} = await import('./src/sim/index.js');
        const sim = await createSimulation(document.querySelector('main'));
        try {
            sim.setMission({setting:'mars',chapter:1});
            const driving=sim.roverCommand('drive',20).then(state=>state.rover,err=>err.name);
            while (sim.getState().rover.traveledDistance<.015)
                await new Promise(resolve=>requestAnimationFrame(resolve));
            let refused=false;
            try {sim.resetArm()} catch(err) {refused=/park/i.test(err.message)}
            const arrived=await driving;
            return {refused,arrived};
        } finally {sim.dispose()}
    }""")
    assert result['refused'] and isinstance(result['arrived'], dict), result
    assert result['arrived']['positionError'] < 0.002 and result['arrived']['speed'] < 0.006


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:5173/')
    parser.add_argument('--browser', default=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium'))
    args = parser.parse_args()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=args.browser)
        page = browser.new_page()
        # Use an inert same-origin document so the test owns the one physics instance.
        page.goto(urljoin(args.url.rstrip('/') + '/', 'favicon.svg'))
        result = page.evaluate(MEASURE)
        print(json.dumps(result, indent=2))
        assert result['version'] == '4.1.0'
        assert result['rollerJoints'] == 36
        assert len(result['legs']) == 8
        assert len(result['science']) == 3
        assert 0.048 < result['earthDrop'] < 0.052
        assert 0.018 < result['marsDrop'] < 0.020
        check_rejected_arm_retry(page, args.url)
        browser.close()


if __name__ == '__main__':
    main()

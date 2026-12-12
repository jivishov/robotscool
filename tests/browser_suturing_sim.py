"""Check the integrated workbench's renderer, cancellation and course lifecycle on a Vite server."""
import argparse
import json
import os
from pathlib import Path
import re
import shutil
from urllib.parse import urljoin

from playwright.sync_api import sync_playwright


def exercise(page, url, directory, renderer):
    page.set_default_timeout(180_000)
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
    # An isolated stage runs the public simulation adapter without a second app's render loop.
    page.route('**/__suturing_stage.html', lambda route: route.fulfill(
        content_type='text/html',
        body='<meta charset="utf-8"><style>*{margin:0}main{position:relative;width:100vw;height:100vh}</style><main></main>',
    ))
    page.goto(urljoin(url, '__suturing_stage.html'))
    page.evaluate("""async () => {
        const {createSimulation} = await import('./src/sim/index.js');
        const stage = document.querySelector('main');
        window.sim = await createSimulation(stage);
        const pending = sim.command('base', 15).catch(e => e.name);
        sim.setMission({setting:'suturing', targets:'ready'});
        if (await pending !== 'AbortError') throw Error('Uncancelled dynamics command');
        await sim.whenViewReady();
    }""")
    canvas = page.locator('canvas')
    assert canvas.count() == 1
    assert canvas.get_attribute('data-renderer') == renderer
    assert canvas.get_attribute('data-model') == 'cad'
    assert page.get_by_text('L · ready').is_visible() and page.get_by_text('R · ready').is_visible()
    page.screenshot(path=directory / f'{renderer}-home.png')
    canvas.focus()
    initial = canvas.screenshot()
    canvas.press('ArrowRight')
    page.evaluate('new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))')
    assert canvas.screenshot() != initial, 'Focused keyboard orbit did not move the camera'
    canvas.press('Home')

    result = page.evaluate("""async () => {
        const check = (v,m) => { if(!v) throw Error(m); };
        const c = document.querySelector('canvas');
        const run = async src => (await sim.runSuturing(src)).suturing;
        sim.setSuturingSpeed(12);
        const blocked = await run('move("left", "ready")\\nmove_to("left", -34, 0, 5)');
        check(blocked.status==='blocked' && blocked.line===2 && /obstruction/i.test(blocked.error),'source line on obstacle');
        sim.reset();
        const collided = await run('with parallel():\\n    move("left", "A1")\\n    move("right", "A1")');
        check(collided.status==='blocked' && /collision/i.test(collided.error),'swept arm collision');
        sim.reset();
        sim.setView('follow');
        const job = sim.runSuturing('move("left", "A1")');
        const stopped = sim.stopSuturing().suturing;
        check(stopped.status==='stopped' && (await job).suturing.status==='stopped','stop result');
        sim.reset();
        const cancelled = sim.runSuturing('move("left", "A1")').catch(e => e.name);
        sim.reset();
        check(await cancelled==='AbortError','reset was not atomic');
        check(c.dataset.view==='follow', 'home state unexpectedly changed the chosen camera');
        sim.setMission({setting:'suturing',holder:'right',targets:'handoff'});
        const {lessonPrograms} = await import('./tests/suturing-programs.js');
        const finished = await run(lessonPrograms.challenge.correct);
        check(finished.status==='complete' && finished.holder==='left' && finished.strands.length===2,'full handoff and construction');
        const overlap = finished.events.find(e => e.type==='overlap');
        check(overlap?.ticks>0 && finished.strands.every(s=>s.finished),'simultaneous movement and finished strands');
        const passes = finished.strands.flatMap(s => s.passes);
        check(passes.length===2 && passes.every(p =>
            p.captured && p.drawn && p.entry && p.exit && p.eyeExit && p.minZ < p.entry[2]
        ),'each finished strand must contain a captured and drawn sub-surface pass');
        sim.suturingTargets('none');
        sim.setView('pad');
        await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
        return {renderer:c.dataset.renderer,blockedLine:blocked.line,impact:collided.error,finalHolder:finished.holder,
            strands:finished.strands.map(s=>s.sites),overlapTicks:overlap.ticks};
    }""")
    page.screenshot(path=directory / f'{renderer}-strands.png')
    assert canvas.get_attribute('data-view') == 'pad'
    page.evaluate("sim.setView('side')")
    assert page.get_by_text(re.compile(r'section.*removed', re.I)).is_visible()
    page.screenshot(path=directory / f'{renderer}-section.png')
    page.evaluate("""async () => {
        const check = (v,m) => { if (!v) throw Error(m); };
        for (const camera of ['top','side','follow','orbit']) {
            sim.setView(camera);
            check(document.querySelector('canvas').dataset.view === camera, 'camera: '+camera);
        }
        sim.reset();
        const abandoned = sim.runSuturing('move("right", "ready")').catch(e=>e.name);
        sim.setMission({setting:'medical'});
        check(await abandoned==='AbortError','stale course result');
        check(sim.getState().medical && !sim.getState().suturing,'lost medical');
        sim.setMission({});
        check('base' in sim.getState().joints && !sim.getState().medical,'lost field');
        sim.setMission({setting:'suturing'});
        const loading = sim.whenViewReady();
        sim.setMission({});
        await loading;
        check(document.querySelectorAll('canvas').length===1 && !document.querySelector('[data-workcell=suturing]'),'stale CAD or labels');
        sim.dispose();
        check(!document.querySelector('canvas'),'stale canvas after disposal');
    }""")
    # Return a truncated local CAD response once. Verify the redrawn stage after a retry.
    path = '**/sim/suturing/arm.bin'
    page.route(path, lambda route: route.fulfill(body=b'bad', content_type='application/octet-stream'))
    failure = page.evaluate("""async () => {
        const {createSuturingWorkbench} = await import('./src/sim/suturing/workbench.js');
        const failed = createSuturingWorkbench(document.querySelector('main'));
        failed.configure({});
        let reason = null;
        try { await failed.ready; } catch(error) { reason = error.message; }
        const canvas = document.querySelector('canvas');
        if (!reason || canvas.dataset.model!=='failed' || canvas.getAttribute('aria-label')!==reason ||
            document.querySelector('main p')) throw Error('Source CAD failure was not exposed cleanly');
        failed.dispose();
        return reason;
    }""")
    page.unroute(path)
    page.evaluate("""async () => {
        const {createSuturingWorkbench} = await import('./src/sim/suturing/workbench.js');
        const retry = createSuturingWorkbench(document.querySelector('main'));
        retry.configure({});
        await retry.ready;
        if (document.querySelector('canvas').dataset.model!=='cad') throw Error('CAD retry failed');
        retry.dispose();
    }""")
    result['cadRetryRecovered'] = bool(failure)
    assert not errors, errors
    print(json.dumps(result, indent=2), flush=True)


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--url', default='http://127.0.0.1:5173/')
    cli.add_argument('--browser', default=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium'))
    cli.add_argument('--renderer', choices=['both','webgl2','canvas2d'], default='both')
    cli.add_argument('--screenshots', type=Path, default=Path('/tmp/robotscool-suturing-sim'))
    args = cli.parse_args()
    args.screenshots.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        for requested in ('canvas2d', 'webgl2'):
            if args.renderer not in ('both', requested):
                continue
            flags = ['--disable-webgl'] if requested=='canvas2d' else [
                '--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
            with pw.chromium.launch(executable_path=args.browser,args=flags) as browser:
                page = browser.new_page(viewport={'width':820,'height':480}, reduced_motion='reduce')
                exercise(page, args.url, args.screenshots, requested)

"""Verify map loading, camera recovery, code editing and touch-size workflows."""
from urllib.parse import urlparse

from playwright.sync_api import expect

from browser import action, main
from browser_mars import resume_series, select_series


def settle_layout(page):
    page.evaluate('document.fonts.ready')
    page.evaluate('new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))')


def check_camera(page):
    canvas = page.locator('[data-viewport] canvas:visible')
    home, top = action(page, 'camera-home'), action(page, 'camera-top')
    home.click()
    expect(home).to_have_attribute('aria-pressed', 'true')
    x = top.bounding_box()['x']
    top.click()
    expect(top).to_have_attribute('aria-pressed', 'true')
    assert abs(top.bounding_box()['x'] - x) < .5, 'Switching presets moved the camera buttons'
    home.click()
    canvas.focus()
    settle_layout(page)
    box = canvas.bounding_box()
    crop = {'x':box['x'] + .32 * box['width'], 'y':box['y'] + .2 * box['height'],
            'width':.36 * box['width'], 'height':.6 * box['height']}
    software = canvas.get_attribute('data-renderer') == 'canvas2d'
    def frame():
        settle_layout(page)
        # Compare the complete software raster independently of HTML label
        # antialiasing. A WebGL canvas discards its drawing buffer, so check
        # the unobstructed middle of the composited frame there.
        if software:
            return canvas.evaluate("""async e => {
              const data=e.getContext('2d').getImageData(0,0,e.width,e.height).data;
              return [...new Uint8Array(await crypto.subtle.digest('SHA-256',data))];
            }""")
        return page.screenshot(clip=crop, animations='disabled')
    original = frame()
    for key in ['ArrowRight', '+']:
        canvas.press(key)
        expect(home).to_have_attribute('aria-pressed', 'false')
        assert frame() != original, key
        canvas.press('Home')
        expect(home).to_have_attribute('aria-pressed', 'true')
        assert frame() == original, 'Home must restore the actual rendered view'
    center = (box['x'] + box['width']/2, box['y'] + box['height']/2)
    page.mouse.move(*center)
    page.mouse.down()
    page.mouse.move(center[0] + 62, center[1] + 18, steps=4)
    page.mouse.up()
    expect(home).to_have_attribute('aria-pressed', 'false')
    assert frame() != original
    home.click()
    assert frame() == original
    print('    Camera pixels restored after orbit, zoom and drag.', flush=True)


def check_direct_map(page):
    # Neither a plain visit nor an explicit map link should start a simulator.
    path = page.url.split('?')[0].split('#')[0]
    probe = page.context.new_page()
    requests, errors = [], []
    probe.on('request', lambda req: requests.append(urlparse(req.url).path))
    probe.on('pageerror', lambda error: errors.append(str(error)))
    try:
        probe.goto(path, wait_until='networkidle')
        expect(probe.locator('[data-map]')).to_be_visible()
        expect(probe.locator('[data-workspace]')).to_be_hidden()
        expect(probe.locator('[data-viewport] canvas')).to_have_count(0)
        probe.goto(path + '?series=skills#map', wait_until='networkidle')
        expect(probe.locator('[data-resume-text]')).to_have_text('Start mission 01')
        for course in ['reef','field','medical','mars','suturing','skills']:
            probe.locator('[data-map-series] [data-series-choice=' + course + ']').click()
            expect(probe.locator('#app')).to_have_attribute('data-series', course)
            expect(probe.locator('[data-map]')).to_be_visible()
            assert probe.url.endswith('series=' + course + '#map')
            assert probe.locator('.skip').evaluate('link => link.href') == probe.url
        settle_layout(probe)
        expect(probe.locator('[data-viewport] canvas')).to_have_count(0)
        eager = [p for p in requests if p.endswith(('.wasm','.glb','.gltf','.bin','.stl')) or
                 any(prefix in p for prefix in ['/assets/blocks-','/assets/arm-','/assets/sim-', '/assets/workbench-'])]
        assert not eager, eager
        assert not errors, errors
        print('    Six direct maps without a model, Blockly or MuJoCo request.', flush=True)
    finally:
        probe.close()


def exercise(page, output):
    landing = page.url
    expect(action(page, 'map')).to_have_attribute('aria-current', 'page')
    expect(page.locator('[data-map-title]')).to_have_text('Python Skills')
    expect(page.locator('[data-mission-index]')).to_have_count(10)
    expect(page.locator('[data-resume-text]')).to_have_text('Start mission 01')
    expect(page.locator('[data-viewport] canvas')).to_have_count(0)
    assert page.locator('.skip').evaluate('link => link.href') == landing + '#map'
    settle_layout(page)
    page.screenshot(path=output / 'landing.png')
    check_direct_map(page)
    page.locator('[data-mission-index="0"]').press('Enter')
    expect(page.locator('[data-workspace]')).to_be_visible()
    assert page.url == landing + '#workbench'
    assert page.locator('.skip').evaluate('link => link.href') == landing + '#control-desk'
    page.set_viewport_size({'width':1168,'height':735})
    expect(action(page, 'run')).to_be_enabled(timeout=90_000)
    first = page.locator('.sb-first-step')
    expect(first).to_be_visible()
    check_camera(page)
    expand = page.locator('[data-block-action=expand]')
    expand.press('Enter')
    expect(page.get_by_role('dialog', name='Block editor')).to_be_visible()
    assert page.locator('.masthead').evaluate('e => e.inert')
    page.keyboard.press('Escape')
    expect(expand).to_be_focused()
    assert not page.locator('.masthead').evaluate('e => e.inert')
    first.click()
    expect(page.locator('[data-generated-python] code')).to_have_text('home()')
    expect(first).to_be_hidden()
    page.locator('[data-mode=code]').click()
    editor = page.locator('[data-editor]')
    expect(editor).to_have_value('home()')
    editor.fill('for i in range(2):')
    editor.press('End')
    editor.press('Enter')
    expect(editor).to_have_value('for i in range(2):\n    ')
    editor.press('Control+z')
    expect(editor).to_have_value('for i in range(2):')
    source = '# <em>classroom</em> & 20°\n' + '# plan\n' * 12 + 'home(90)'
    editor.fill(source)
    paint = page.locator('[data-highlight]')
    assert '\n'.join(paint.locator('.paint-source').all_text_contents()) == source
    expect(paint.locator('em')).to_have_count(0)
    expect(paint.locator('.syntax-number')).to_have_text('90')
    compact = editor.bounding_box()
    action(page,'expand-editor').click()
    expect(editor).to_be_focused()
    assert editor.bounding_box()['height'] > compact['height'] + 100
    assert editor.bounding_box()['width'] > compact['width'] + 100
    page.screenshot(path=output / 'expanded.png')
    page.keyboard.press('Escape')
    expect(editor).to_be_focused()
    expect(editor).to_have_value(source)
    action(page,'expand-editor').click()
    editor.press('Control+Enter')
    expect(page.locator('.editor-dialog')).to_be_hidden()
    expect(editor).to_have_attribute('aria-invalid','true')
    expect(page.locator('.active-line')).to_have_text('14')
    action(page,'jump-line').click()
    expect(editor).to_be_focused()
    assert editor.evaluate('e => e.value.slice(e.selectionStart,e.selectionEnd)') == 'home(90)'
    settle_layout(page)
    assert page.locator('.active-line').evaluate("""e=>{
        const box=e.getBoundingClientRect(), ed=document.querySelector('[data-editor]').getBoundingClientRect()
        return box.top>=ed.top-1 && box.bottom<=ed.bottom+1
    }""")
    page.screenshot(path=output / 'jump.png')
    action(page,'use-blocks').click()
    expect(editor).to_have_value('home()')
    action(page,'restore-work').click()
    expect(editor).to_have_value(source)
    action(page,'reset').click()
    action(page,'restore-work').click()
    expect(editor).to_have_value(source)
    page.reload()
    expect(editor).to_have_value(source)
    expect(action(page,'run')).to_be_enabled(timeout=90_000)
    action(page,'map').click()
    expect(page.locator('[data-map]')).to_be_visible()
    page.reload()
    expect(page.locator('[data-map]')).to_be_visible()
    expect(page.locator('[data-resume-text]')).to_have_text('Resume mission 01')
    expect(page.locator('[data-mission-index="0"] .map-status')).to_have_text('Resume mission')
    resume_series(page)
    page.locator('[data-mode=blocks]').click()
    expect(page.locator('[data-generated-python] code')).to_have_text('home()')
    action(page,'run').click()
    expect(page.locator('[data-feedback]')).to_have_attribute('data-kind','success')
    expect(page.locator('[data-action=hint]')).to_be_hidden()
    expect(action(page,'next')).to_be_in_viewport(ratio=1)
    assert page.locator('.lesson-tools').evaluate('e => e.scrollHeight <= e.clientHeight + 1')
    action(page,'map').click()
    expect(page.locator('[data-resume-text]')).to_have_text('Start mission 02')
    expect(page.locator('[data-mission-index="1"] .map-status')).to_have_text('Start mission')
    page.goto(landing, wait_until='domcontentloaded')
    expect(page.locator('[data-map]')).to_be_visible()
    expect(page.locator('[data-progress-label]')).to_have_text('1 / 10')
    expect(page.locator('[data-resume-text]')).to_have_text('Start mission 02')
    print('    Draft, blocks, reset recovery, expanded editor, errors, progress and keyboard passed.', flush=True)

    select_series(page,'reef')
    page.goto(landing, wait_until='domcontentloaded')
    expect(page.locator('[data-map-title]')).to_have_text('Reef Rescue')
    expect(page.locator('[data-viewport] canvas')).to_have_count(0)
    print('    Default map, mission entry, reload and returning progress passed.', flush=True)
    resume_series(page)
    expect(action(page,'run')).to_be_enabled(timeout=90_000)
    check_camera(page)
    expect(page.locator('[data-action=check]')).to_be_hidden()
    assert editor.evaluate('e => e.clientHeight >= 190 && e.scrollWidth <= e.clientWidth + 1')
    starter = editor.input_value()
    for width,height in [(768,1024), (1024,768), (1024,1366), (1366,768), (1536,864), (1920,1080)]:
        page.set_viewport_size({'width':width,'height':height})
        page.evaluate('scrollTo(0,0)')
        settle_layout(page)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert editor.evaluate('e => e.scrollWidth <= e.clientWidth + 1')
        expect(action(page,'camera-home').locator('span')).to_be_visible()
        expect(action(page,'run')).to_be_in_viewport(ratio=1)
        if width < height:
            assert page.evaluate("""() => {
                const stage = document.querySelector('.bench-main').getBoundingClientRect()
                const tools = document.querySelector('.lesson-tools').getBoundingClientRect()
                return Math.abs(stage.bottom - tools.top) <= 1 && stage.width === innerWidth
            }""")
        if width >= 1920:
            assert editor.evaluate("e => parseFloat(getComputedStyle(e).fontSize) >= 16")
        action(page,'expand-editor').click()
        expect(editor).to_be_focused()
        assert page.locator('.editor-dialog').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        page.keyboard.press('Escape')
        expect(editor).to_have_value(starter)
    print('    Tablet rotation, laptop and large desktop editing passed.', flush=True)
    page.set_viewport_size({'width':1168,'height':735})
    for series in ['suturing','field']:
        select_series(page,series)
        resume_series(page)
        expect(page.locator('[data-sim-status]')).to_have_text('Live simulation',timeout=90_000)
        check_camera(page)


if __name__ == '__main__':
    main(exercise, __doc__)

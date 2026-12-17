"""Play all ten opening lessons from fresh progress through real Blockly and Python."""
from pathlib import Path
from playwright.sync_api import expect, Page
from browser import main, action, run_program, advance
from browser_mars import select_series

SCAN = 'turn(-20)\nwait(1)\nturn(0)\nwait(1)\nturn(20)\nwait(1)'
PICK = 'turn(-20)\nclose_gripper()\nturn(20)\nopen_gripper()'
PLACE = 'bin_angle = 20\n' + PICK.replace('turn(20)', 'turn(bin_angle)') + '\nhome()'
RELAY = 'for i in range(2):\n    ' + PICK.replace('\n', '\n    ') + '\nhome()'
FACTORY = SCAN + '\n' + PICK.replace('open_gripper()', 'wait(1)\nopen_gripper()') + '\nhome()'


def play_skills(page: Page, screenshots: Path):
    action(page, 'resume-series').click()
    card = page.locator('[data-mission-title]')
    canvas = page.locator('canvas[data-workcell=skills]')
    python = page.locator('[data-editor]')
    mirror = page.locator('[data-generated-python]')
    number = page.locator('[data-block-value]')
    feedback = page.locator('[data-feedback]')
    run = action(page, 'run')

    def palette(kind):
        return page.locator(f'[data-block-add="{kind}"]')

    def tool(kind):
        return page.locator(f'[data-block-action="{kind}"]')

    def change(value):
        number.fill(str(value))
        number.press('Enter')

    def check_blocks(answers):
        expect(mirror.locator('code')).to_have_text(answers)
        expect(run).to_be_enabled(timeout=90_000)
        run.click()
        expect(feedback).to_have_attribute('data-kind', 'success', timeout=90_000)
        print('Completed with Blockly:', card.inner_text(), flush=True)

    expect(card).to_have_text('Home pose')
    expect(canvas).to_be_visible(timeout=90_000)
    expect(palette('home')).to_be_visible()
    expect(run).to_be_enabled(timeout=90_000)
    expect(page.locator('.blocklySvg').first).to_be_visible()
    expect(page.locator('[data-series-current-name]')).to_have_text('Python Skills')
    expect(page.get_by_role('progressbar')).to_have_attribute('aria-valuemax', '10')
    page.evaluate('document.fonts.ready')
    for width, height in [(1440, 900), (1366, 600), (768, 1024), (390, 844)]:
        page.set_viewport_size({'width': width, 'height': height})
        page.evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
        page.screenshot(path=screenshots / f'home-{width}.png', full_page=True)
    # A learner can watch a run and interrupt it after scrolling to
    # the controls on a phone, even without a hardware keyboard.
    page.emulate_media(reduced_motion='no-preference')
    page.locator('[data-mode=code]').click()
    python.fill('wait(3)\nhome()')
    run.click()
    stop = action(page, 'suture-stop')
    expect(stop).to_be_in_viewport()
    expect(page.locator('[data-language] input:checked')).to_be_disabled()
    expect(page.locator('[data-playback-speed] input:checked')).to_be_enabled()
    expect(canvas).to_be_in_viewport(ratio=0.85)
    stop.click()
    expect(feedback).to_contain_text('Stopped')
    expect(page.get_by_role('progressbar')).to_have_attribute('aria-valuenow', '0')
    page.emulate_media(reduced_motion='reduce')
    page.set_viewport_size({'width': 1440, 'height': 900})
    action(page, 'reset').first.click()
    page.locator('[data-playback-speed] input[value="2"]').check()
    run.click()
    expect(feedback).to_contain_text('Tap a block')
    palette('home').click()
    expect(mirror).to_contain_text('home()')
    page.locator('[data-mode=code]').click()
    expect(python).to_have_value('home()')
    run_program(page, 'shoulder(10)', 'error', 'home()')
    expect(page.locator('[data-skill-readout]')).to_have_text('Away from home')
    run_program(page, 'home(90)', 'error', 'Line 1')
    expect(page.locator('[data-draft-note]')).to_be_visible()
    page.locator('[data-mode=blocks]').click()
    page.reload()
    expect(palette('home')).to_be_visible()
    expect(mirror).to_contain_text('home()')
    page.locator('[data-mode=code]').click()
    expect(python).to_have_value('home(90)')
    page.locator('[data-mode=blocks]').click()
    expect(run).to_be_enabled(timeout=90_000)
    action(page, 'reset').first.click()
    page.locator('[data-playback-speed] input[value="2"]').check()
    expect(mirror).not_to_contain_text('home()')
    palette('home').click()
    check_blocks(['home()'])
    advance(page)

    palette('shoulder').click()
    expect(mirror).to_contain_text('shoulder(15)')
    change(30)
    check_blocks(['shoulder(30)'])
    advance(page)

    change(30)
    check_blocks(['elbow(30)'])
    advance(page)
    palette('close_gripper').click()
    check_blocks(['open_gripper()', 'close_gripper()'])
    advance(page)
    palette('wait').click()
    tool('up').click()
    check_blocks(['shoulder(30)', 'wait(1)', 'home()'])
    advance(page)
    palette('wrist').click()
    change(-15)
    page.screenshot(path=screenshots / 'repeat.png')
    check_blocks(['for i in range(3):', 'wrist(15)', 'wrist(-15)'])
    advance(page)

    for i, code in enumerate((SCAN, PLACE, RELAY, FACTORY)):
        expect(page.locator('[data-block-host]')).to_be_hidden()
        expect(page.locator('[data-mode=blocks]')).to_be_hidden()
        expect(python).to_be_visible()
        run_program(page, python.input_value(), 'error')
        if i == 1:
            expect(page.locator('[data-skill-readout]')).to_have_text('Holding crate')
            page.screenshot(path=screenshots / 'pickup.png')
        run_program(page, code, 'success')
        if i == 2:
            expect(page.locator('[data-skill-readout]')).to_contain_text('2 / 2')
        if i < 3:
            advance(page)
    action(page, 'next').click()
    expect(page.locator('[data-series-ending]')).to_be_visible()
    expect(page.locator('[data-mission-index][data-status=complete]')).to_have_count(10)
    page.screenshot(path=screenshots / 'path.png', full_page=True)
    assert not page.evaluate("performance.getEntriesByType('resource').some(r=>r.name.endsWith('.wasm'))")
    page.locator('[data-mission-index="0"]').click()
    select_series(page, 'field')
    page.locator('[data-mission-index="0"]').click()
    expect(card).to_have_text('First contact')
    expect(page.locator('[data-stage-message]')).to_be_hidden(timeout=120_000)
    expect(page.locator('[data-mode=blocks]')).to_be_hidden()
    expect(canvas).to_have_count(0)
    select_series(page, 'skills')
    page.locator('[data-mission-index="9"]').click()
    expect(run).to_be_enabled(timeout=120_000)
    expect(python).to_have_value(FACTORY)
    expect(page.locator('[data-viewport] canvas')).to_have_count(1)


if __name__ == '__main__':
    main(play_skills, __doc__)

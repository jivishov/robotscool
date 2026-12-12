"""Run the eight Mars rover chapters in Chromium, including campaign switching and real grip sensing."""

from pathlib import Path

from playwright.sync_api import Page, expect

from browser import action, advance, check_start_layout, keyboard_angle, main, run_program
from browser_rover import ROUTES, drive_intro, drive_key, reading, route_program, settled


LEVEL_LENS = 'home = 32\narm.wrist(home - 20)'
SIZE_SAMPLE = 'arm.base(20)\narm.gripper(18)\narm.gripper(58)'
MAP_DRIFT = 'for sector in range(3):\n    arm.base(-30 + sector * 30)'
CROSS_RIDGE = 'dock = -66\narm.shoulder(dock - 10)\narm.base(-35)\narm.shoulder(dock)'
FREE_CAPSULE = 'arm.gripper(-8)\narm.shoulder(-76)'
GRIP_INTERLOCK = ('arm.gripper(-8)\nif arm.holding():\n    arm.shoulder(-76)\n'
                  'arm.base(30)\narm.shoulder(-66)\narm.gripper(54)')
RETURN_CAPSULE = ('dock = -66\narm.shoulder(dock - 16)\narm.base(30)\narm.shoulder(dock)\n'
                  'arm.gripper(-8)\narm.shoulder(dock - 16)\narm.base(-35)\n'
                  'arm.shoulder(dock)\narm.gripper(54)')


def select_series(page: Page, series_id: str):
    action(page, 'series').press('Enter')
    dialog = page.get_by_role('dialog')
    expect(dialog).to_be_visible()
    choice = dialog.locator(f'button[data-series-choice="{series_id}"]')
    choice.press('Enter')
    expect(dialog).not_to_be_visible()
    expect(page.locator('[data-map]')).to_be_visible()
    expect(page.locator('[data-map-title]')).to_be_focused()


def resume_series(page: Page):
    resume = action(page, 'resume-series')
    if not resume.count():
        resume = page.locator('[data-mission-index][data-status="current"]')
    resume.press('Enter')
    expect(page.locator('[data-mission-title]')).to_be_visible()


def photograph(page: Page, destination: Path):
    page.evaluate('document.fonts.ready')
    page.screenshot(path=destination, animations='disabled')


def measured_shoulder(page: Page) -> float:
    readouts = page.get_by_role('region', name='Measured joint angles')
    label = readouts.get_by_text('Shoulder lift', exact=True)
    degrees = label.locator('..').locator('dd').inner_text().removesuffix('°')
    return float(degrees)


def draft_round_trip(page: Page):
    """Keep independently edited field/Mars programs through a change of series and reload."""
    editor = page.get_by_role('textbox', name='Python editor')
    mars_draft = ('# waiting for the next radio pass\nfor scan in range(6):\n'
                  '    arm.wrist(12)\n    arm.wrist(32)')
    mars_draft = route_program(2, mars_draft)
    field_draft = '# field crew draft\narm.base(17)'
    editor.fill(mars_draft)
    editor.press('Control+Enter')
    expect(action(page, 'run')).to_be_disabled()
    select_series(page, 'field')
    expect(page.locator('[data-mission-index][data-status="locked"]')).to_have_count(7)
    resume_series(page)
    page.locator('[data-mode="code"]').click()
    expect(page.locator('[data-feedback]')).to_be_hidden()
    run_program(page, field_draft, 'error')
    expect(page.get_by_role('progressbar')).to_have_attribute('aria-valuenow', '0')
    select_series(page, 'mars')
    expect(page.locator('[data-mission-index][data-status="complete"]')).to_have_count(1)
    resume_series(page)
    expect(editor).to_have_value(mars_draft)
    page.reload(wait_until='domcontentloaded')
    expect(action(page, 'run')).to_be_enabled(timeout=90_000)
    expect(editor).to_have_value(mars_draft)
    select_series(page, 'field')
    resume_series(page)
    if not editor.is_visible():
        page.locator('[data-mode="code"]').click()
    expect(editor).to_have_value(field_draft)
    select_series(page, 'mars')
    resume_series(page)
    expect(editor).to_have_value(mars_draft)
    action(page, 'reset').click()
    expect(editor).not_to_have_value(mars_draft)
    page.reload(wait_until='domcontentloaded')
    expect(action(page, 'run')).to_be_enabled(timeout=90_000)
    expect(editor).not_to_have_value(mars_draft)


def exercise_mars(page: Page, screenshots: Path):
    title = page.locator('[data-mission-title]')
    page.set_viewport_size({'width': 1366, 'height': 650})
    expect(action(page, 'check')).to_be_enabled(timeout=90_000)
    expect(page.locator('[data-rover-dock]')).to_be_hidden()
    select_series(page, 'mars')
    cards = page.locator('[data-mission-index]')
    expect(cards).to_have_count(10)
    expect(page.locator('[data-map-title]')).to_have_text('Mars Relay')
    expect(page.locator('[data-page-summary]')).to_contain_text('Houston')
    expect(page.locator('[data-page-summary]')).to_contain_text('Pip')
    expect(page.locator('[data-page-summary]')).to_contain_text('OpenArm')
    art = cards.locator('.mission-patch').evaluate_all('items => items.map(item => item.innerHTML)')
    assert len(set(art)) == 10, 'Each Mars station should have its own patch'
    hero = page.locator('[data-mission-patch] .mission-patch')
    expect(page.locator('[data-mission-index][data-status="locked"]')).to_have_count(9)
    page.set_viewport_size({'width': 1440, 'height': 770})
    photograph(page, screenshots / 'mars-map-fresh.png')
    page.set_viewport_size({'width': 1366, 'height': 650})
    resume_series(page)
    expect(title).to_have_text('Find the carrier')
    page.wait_for_function("""() => {
        const assets = performance.getEntriesByType('resource').map(entry => new URL(entry.name).pathname);
        return ['mars/curiosity-ridgeline.webp', 'mars/curiosity-regolith.webp', 'sim/lekiwi/lekiwi.glb']
            .every(file => assets.some(path => path.endsWith('/' + file)));
    }""", timeout=120_000)
    check_start_layout(page)
    assert hero.inner_html() == art[0]
    photograph(page, screenshots / 'chapter-1.png')
    drive_intro(page, screenshots)
    check = action(page, 'check')
    check.click()
    expect(page.locator('[data-feedback]')).to_have_attribute('data-kind', 'error')
    keyboard_angle(page, 'base', -30)
    keyboard_angle(page, 'roll', 45)
    check.press('Enter')
    expect(page.locator('[data-feedback]')).to_have_attribute('data-kind', 'success', timeout=60_000)
    advance(page)
    draft_round_trip(page)
    challenges = [
        ('Level the lens', 'arm.wrist(12)', LEVEL_LENS),
        ('Size the sample', 'arm.gripper(18)\narm.gripper(58)\narm.base(20)', SIZE_SAMPLE),
        ('Map the drift', 'arm.base(-30)\narm.base(0)\narm.base(30)', MAP_DRIFT),
        ('Cross the ridge', 'arm.base(-35)\n' + CROSS_RIDGE, CROSS_RIDGE),
        ('Free the capsule', 'arm.shoulder(-76)\narm.gripper(-8)', FREE_CAPSULE),
        ('Trust the grip', GRIP_INTERLOCK.replace('if arm.holding():\n    ', ''), GRIP_INTERLOCK),
        ('Catch the rover', RETURN_CAPSULE.removesuffix('\narm.gripper(54)'), RETURN_CAPSULE),
    ]
    for number, (name, wrong, solution) in enumerate(challenges, 2):
        expect(title).to_have_text(name)
        assert hero.inner_html() == art[number - 1]
        expect(action(page, 'run')).to_be_enabled(timeout=90_000)
        check_start_layout(page)
        photograph(page, screenshots / f'chapter-{number}.png')
        destination, _, distance = ROUTES[number - 1]
        expect(page.locator('[data-rover-target]')).to_contain_text(destination)
        assert abs(reading(page, 'range') - distance) <= 2, (number, distance)
        if number == 2:
            # The longer step is useful as the expedition leaves Ember Base.
            # Confirm real distance after a 15° turn and one long forward move.
            step = page.get_by_role('combobox', name='Drive step size')
            step.select_option('30')
            drive_key(page, 'ArrowLeft')
            drive_key(page, 'ArrowUp')
            assert abs(reading(page, 'range') - (distance - 30)) <= 2
            step.select_option('10')
            action(page, 'reset').click()
            settled(page)
            assert abs(reading(page, 'range') - distance) <= 2
            run_program(page, solution, 'info', destination)
            run_program(page, route_program(number, solution, parking=False), 'error')
            assert reading(page, 'range') <= 2, 'An unparked arrival must still gate arm commands'
        if number == 7:
            sensor = page.locator('[data-holding]')
            guarded_lift = 'if arm.holding():\n    arm.shoulder(-76)'
            run_program(page, route_program(number, guarded_lift), 'error')
            expect(sensor).to_be_visible()
            expect(sensor).to_have_attribute('data-value', 'false')
            assert abs(measured_shoulder(page) + 66) < 2, 'Open jaws must leave the shoulder at home'
            photograph(page, screenshots / 'open-jaw-guard.png')
            run_program(page, wrong, 'error')
        elif number == 8:
            closed_early = RETURN_CAPSULE.replace('arm.gripper(-8)\n', '')
            run_program(page, route_program(number, 'arm.gripper(-8)\n' + closed_early), 'error')
            run_program(page, wrong, 'error')
        else:
            run_program(page, route_program(number, wrong), 'error')
        assert reading(page, 'range') <= 2, (destination, reading(page, 'range'))
        if number in (7, 8):
            photograph(page, screenshots / f'chapter-{number}-retry.png')
        # Arm-only attempts retain a parked rover and restore the local cargo fixture.
        run_program(page, solution, 'success')
        if number == 4:
            photograph(page, screenshots / 'scan-complete.png')
        if number == 6:
            expect(page.locator('[data-holding]')).to_have_attribute('data-value', 'true')
            action(page, 'camera-arm').click()
            photograph(page, screenshots / 'capsule-held.png')
            page.locator('[data-viewport] canvas').screenshot(path=screenshots / 'capsule-held-stage.png')
        if number < 8:
            advance(page)
    expect(page.locator('[data-holding]')).to_have_attribute('data-value', 'false')
    action(page, 'camera-arm').click()
    photograph(page, screenshots / 'mars-delivery.png')
    page.locator('[data-viewport] canvas').screenshot(path=screenshots / 'return-delivery-stage.png')
    expect(page.get_by_role('progressbar')).to_have_attribute('aria-valuenow', '8')
    expect(page.get_by_role('progressbar')).to_have_attribute('aria-valuemax', '10')
    action(page, 'next').press('Enter')
    expect(title).to_have_text('Sample return')
    expect(page.locator('[data-rover-dock]')).to_be_hidden()
    expect(action(page, 'run')).to_be_enabled(timeout=90_000)
    action(page, 'map').press('Enter')
    expect(page.locator('[data-series-ending]')).to_be_hidden()
    expect(page.locator('[data-mission-index][data-status="complete"]')).to_have_count(8)
    expect(cards.nth(8)).to_have_attribute('data-status', 'current')
    expect(cards.nth(9)).to_be_disabled()
    photograph(page, screenshots / 'mars-openarm-unlocked.png')
    cards.nth(7).press('Enter')
    expect(title).to_have_text('Catch the rover')
    page.reload(wait_until='domcontentloaded')
    expect(action(page, 'run')).to_be_enabled(timeout=90_000)
    expect(title).to_have_text('Catch the rover')
    assert abs(reading(page, 'range') - ROUTES[-1][2]) <= 2
    select_series(page, 'field')
    expect(page.locator('[data-mission-index][data-status="complete"]')).to_have_count(0)
    resume_series(page)


if __name__ == '__main__':
    main(exercise_mars, __doc__, start_in_field=True)

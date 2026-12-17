"""Complete Bayou Shift using the visible dual-arm workbench and its physical readouts."""
import json
from pathlib import Path

from playwright.sync_api import Page, expect

from browser import action, advance, check_start_layout, main, run_program
from browser_mars import photograph, resume_series, select_series


def together(first, second):
    return f'with together():\n    {first}\n    {second}'


LEFT_PICKUP = 'left.move(PICKUP)'
LEFT_EXCHANGE = 'left.move(EXCHANGE)'
LEFT_HOME = 'left.move(HOME)'
RIGHT_EXCHANGE = 'right.move(EXCHANGE)'
RIGHT_OUTPUT = 'right.move(OUTPUT)'
RIGHT_HOME = 'right.move(HOME)'
PREPARE = together(LEFT_PICKUP, RIGHT_OUTPUT)
STAGE = '\n'.join([LEFT_PICKUP, 'left.close()', LEFT_EXCHANGE, 'left.open()', LEFT_HOME])
ACCEPT = '\n'.join([RIGHT_EXCHANGE, 'right.close()', RIGHT_OUTPUT, 'right.open()'])
CLEAR_CRADLE = '\n'.join([LEFT_EXCHANGE, LEFT_HOME, RIGHT_EXCHANGE])
DISPATCH = '\n'.join([together(LEFT_PICKUP, RIGHT_EXCHANGE), 'right.close()',
                     together(LEFT_HOME, RIGHT_OUTPUT), 'right.open()'])
FINALE = '\n'.join([PREPARE, 'left.close()', LEFT_EXCHANGE, 'left.open()', LEFT_HOME, ACCEPT])
COLLIDE = together(LEFT_EXCHANGE, RIGHT_EXCHANGE)


def manual(page: Page, side: str, target: str):
    page.locator(f'[data-med-arm="{side}"]').press('Enter')
    move = (page.locator(f'[data-med-action="{target}"]') if target in {'open', 'close'}
            else page.locator(f'[data-med-target="{target}"]'))
    move.press('Enter')
    expect(move).to_be_enabled(timeout=90_000)


def check_manual(page: Page, expected: str):
    action(page, 'check').press('Enter')
    expect(page.locator('[data-feedback]')).to_have_attribute('data-kind', expected, timeout=90_000)


def observe_instruments(page: Page):
    # Read the instruments seen by a learner. No access to engine internals or progress mutation.
    page.evaluate("""() => {
        window.medicalObservations = [];
        if (window.medicalObserver) window.medicalObserver.disconnect();
        function read() {
            const val = (selector, key = 'value') => document.querySelector(selector)?.dataset[key];
            const sample = val('[data-med-sample]');
            const stopped = val('[data-med-status]', 'stopped');
            const left = val('[data-med-grip=left]'), right = val('[data-med-grip=right]');
            const motion = document.querySelector('[data-med-status]').textContent.trim();
            const next = [sample, left, right, stopped, motion];
            const previous = window.medicalObservations.at(-1);
            if (!previous || JSON.stringify(previous) !== JSON.stringify(next)) {
                window.medicalObservations.push(next);
            }
        }
        window.medicalObserver = new MutationObserver(read);
        window.medicalObserver.observe(document.body,
            {subtree: true, attributes: true, childList: true, characterData: true});
        read();
    }""")


def visit_samples(samples, expected):
    """Samples may be free in transit between a gripper and a support."""
    at = 0
    for sample, *_ in samples:
        if sample == expected[at]:
            at += 1
            if at == len(expected):
                return
    raise AssertionError((expected, samples))


def touch_opening(page: Page, screenshots: Path):
    # CDP dispatches a native touch sequence at the displayed button's center.
    previous = page.viewport_size
    page.set_viewport_size({'width': 768, 'height': 1024})
    session = page.context.new_cdp_session(page)
    session.send('Emulation.setTouchEmulationEnabled', {'enabled': True, 'maxTouchPoints': 1})
    assert page.evaluate('navigator.maxTouchPoints') >= 1

    def tap(element):
        element.scroll_into_view_if_needed()
        box = element.bounding_box()
        assert box
        point = {'x': box['x'] + box['width'] / 2, 'y': box['y'] + box['height'] / 2}
        session.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [point]})
        session.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})

    tap(page.locator('[data-med-arm=left]'))
    tap(page.locator('[data-med-target=PICKUP]'))
    expect(page.locator('[data-med-waypoint=left]')).to_have_attribute('data-value', 'PICKUP')
    expect(page.locator('[data-med-waypoint=right]')).to_have_attribute('data-value', 'HOME')
    expect(page.locator('[data-mirror-code]')).to_contain_text(LEFT_PICKUP)
    tap(action(page, 'camera-top'))
    tap(action(page, 'camera-home'))
    tap(action(page, 'hint'))
    expect(page.locator('[data-hint-text]')).to_be_visible()
    # Expanding the hint resizes the canvas. Wait for the browser to repaint the new surface.
    page.evaluate('new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))')
    photograph(page, screenshots / 'medical-tablet.png')
    tap(action(page, 'reset'))
    expect(page.locator('[data-med-waypoint=left]')).to_have_attribute('data-value', 'HOME')
    session.send('Emulation.setTouchEmulationEnabled', {'enabled': False})
    session.detach()
    if previous:
        page.set_viewport_size(previous)


def exercise_medical(page: Page, screenshots: Path):
    page.set_viewport_size({'width': 1366, 'height': 650})
    expect(action(page, 'check')).to_be_enabled(timeout=90_000)
    select_series(page, 'medical')
    expect(page.locator('[data-map-title]')).to_have_text('Bayou Shift')
    expect(page.locator('[data-mission-index]')).to_have_count(8)
    expect(page.locator('[data-status=locked]')).to_have_count(7)
    photograph(page, screenshots / 'medical-map.png')
    resume_series(page)
    expect(page.locator('[data-mission-title]')).to_have_text('Open the lab')
    check_start_layout(page)
    left = page.locator('[data-med-waypoint=left]')
    right = page.locator('[data-med-waypoint=right]')
    status = page.locator('[data-med-status]')
    sample = page.locator('[data-med-sample]')
    expect(left).to_have_attribute('data-value', 'HOME')
    expect(right).to_have_attribute('data-value', 'HOME')
    expect(sample).to_have_attribute('data-value', 'PICKUP')
    photograph(page, screenshots / 'medical-opening.png')
    touch_opening(page, screenshots)
    action(page, 'hint').press('Enter')
    expect(page.locator('[data-hint-text]')).to_be_visible()
    check_manual(page, 'error')
    manual(page, 'left', 'PICKUP')
    expect(left).to_have_attribute('data-value', 'PICKUP')
    expect(right).to_have_attribute('data-value', 'HOME')
    expect(page.locator('[data-mirror-code]')).to_contain_text(LEFT_PICKUP)
    check_manual(page, 'success')
    advance(page)
    check_start_layout(page)
    expect(page.locator('[data-mission-title]')).to_have_text('Check the exit')
    manual(page, 'right', 'OUTPUT')
    check_manual(page, 'error')
    manual(page, 'right', 'close')
    manual(page, 'right', 'open')
    expect(page.locator('[data-med-grip=right]')).to_have_attribute('data-value', 'open')
    check_manual(page, 'success')
    advance(page)

    challenges = [
        ('Two at once', '\n'.join([LEFT_PICKUP, RIGHT_OUTPUT]), PREPARE),
        ('Stage the block', STAGE.replace('left.close()\n', ''), STAGE),
        ('Take the handoff', ACCEPT.removesuffix('\nright.open()'), ACCEPT),
        ('Untangle the plan', COLLIDE, CLEAR_CRADLE),
        ('Clear for dispatch', DISPATCH.replace(together(LEFT_HOME, RIGHT_OUTPUT),
                                               '\n'.join([LEFT_HOME, RIGHT_OUTPUT])), DISPATCH),
        ('Inside the Loop', FINALE.removesuffix('\nright.open()'), FINALE),
    ]
    notes = {}
    for number, (title, wrong, solution) in enumerate(challenges, 3):
        expect(page.locator('[data-mission-title]')).to_have_text(title)
        check_start_layout(page)
        if number == 3:
            # Keep an unfinished concurrent program isolated from both established courses.
            editor = page.locator('[data-editor]')
            draft = '# two workcells\n' + PREPARE
            editor.fill(draft)
            select_series(page, 'field')
            expect(page.locator('[data-status=complete]')).to_have_count(0)
            select_series(page, 'medical')
            resume_series(page)
            expect(editor).to_have_value(draft)
            page.reload(wait_until='domcontentloaded')
            expect(action(page, 'run')).to_be_enabled(timeout=90_000)
            expect(editor).to_have_value(draft)
            action(page, 'reset').press('Enter')
            expect(editor).not_to_have_value(draft)
            run_program(page, 'with together():\n    left.move(PICKUP)', 'error')
        run_program(page, wrong, 'error')
        if number == 3:
            expect(left).to_have_attribute('data-value', 'PICKUP')
            expect(right).to_have_attribute('data-value', 'OUTPUT')
            photograph(page, screenshots / 'sequential-feedback.png')
            # Repeating a parked destination in a pair cannot get credit for joint travel.
            run_program(page, wrong + '\n' + PREPARE, 'error')
        if number == 6:
            expect(status).to_have_attribute('data-stopped', 'true')
            photograph(page, screenshots / 'safety-stop.png')
            action(page, 'reset').press('Enter')
            expect(status).to_have_attribute('data-stopped', 'false')
            expect(left).to_have_attribute('data-value', 'HOME')
            expect(right).to_have_attribute('data-value', 'HOME')
        observe_instruments(page)
        run_program(page, solution, 'success')
        notes[title] = page.evaluate('window.medicalObservations')
        if number == 3:
            assert any('together' in row[-1].lower() for row in notes[title]), notes[title]
        if number in (4, 5, 7, 8):
            path = {4:['PICKUP','LEFT','EXCHANGE'], 5:['EXCHANGE','RIGHT','OUTPUT'],
                    7:['EXCHANGE','RIGHT','OUTPUT'], 8:['PICKUP','LEFT','EXCHANGE','RIGHT','OUTPUT']}[number]
            visit_samples(notes[title], path)
            expect(sample).to_have_attribute('data-value', path[-1])
        if number in (3, 4, 6, 8):
            photograph(page, screenshots / f'medical-{number}-passed.png')
        if number < 8:
            advance(page)
    (screenshots / 'sample-contact-observations.json').write_text(json.dumps(notes, indent=2) + '\n')
    expect(page.get_by_role('progressbar')).to_have_attribute('aria-valuenow', '8')
    action(page, 'next').press('Enter')
    expect(page.locator('[data-series-ending]')).to_be_visible()
    expect(page.locator('[data-status=complete]')).to_have_count(8)
    photograph(page, screenshots / 'medical-ending.png')
    page.reload(wait_until='domcontentloaded')
    # The ending opens #map. A reload keeps the map and the completed lessons.
    expect(page.locator('[data-status=complete]')).to_have_count(8)
    resume_series(page)
    expect(action(page,'run')).to_be_enabled(timeout=90_000)
    expect(page.locator('[data-mission-title]')).to_have_text('Inside the Loop')
    select_series(page, 'mars')
    expect(page.locator('[data-status=complete]')).to_have_count(0)
    select_series(page, 'medical')
    expect(page.locator('[data-status=complete]')).to_have_count(8)
    resume_series(page)


if __name__ == '__main__':
    main(exercise_medical, __doc__, start_in_field=True)

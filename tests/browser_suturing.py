"""Complete seven synthetic-pad lessons through RobotScool's shared map and Python editor."""
import json
from pathlib import Path

from playwright.sync_api import Page, expect

from browser import action, advance, main, run_program
from browser_mars import photograph, resume_series, select_series


READY = 'move("left", "ready")\nmove("right", "ready")'
PARALLEL_READY = 'with parallel():\n    move("left", "ready")\n    move("right", "ready")'
APPROACH = 'with parallel():\n    move("left", "handoff")\n    move("right", "handoff")'
BARS = [('A1', 'B1'), ('A2', 'B2'), ('A3', 'B3')]
ZIGZAG = [('A1', 'B1', 'A2', 'B2', 'A3', 'B3')]
CROSS = [('A1', 'B2'), ('A2', 'B1')]
SHIFTED_CROSS = [('A2', 'B3'), ('A3', 'B2')]


def exchange(giver, receiver):
    return f'{APPROACH}\ntransfer("{giver}", "{receiver}")\nmove("{giver}", "home")'


def build(paths, arm='left'):
    """Program both jaws for each pad crossing; a draw completes one pass."""
    receiver = 'right' if arm == 'left' else 'left'
    commands = []
    for path in paths:
        assert len(path) % 2 == 0
        for entry, exit_site in zip(path[::2], path[1::2]):
            commands.extend([
                f'move("{arm}", "{entry}")',
                f'drive("{arm}", "{exit_site}")',
                f'move("{receiver}", "catch")',
                f'catch_shuttle("{receiver}")',
                f'draw("{receiver}")',
            ])
        commands.append(f'finish("{arm}")')
    return '\n'.join(commands)


def checkpoint_states(page):
    return page.locator('[data-goal-list] li').evaluate_all(
        "items => items.map(el => el.dataset.met === 'true')"
    )


def check_count(page, count):
    expect(page.get_by_role('progressbar')).to_have_attribute('aria-valuenow', str(count))
    expect(page.get_by_role('progressbar')).to_have_attribute('aria-valuemax', '9')


def graph(page, side):
    diagram = page.locator(f'[data-suture-diagram="{side}"]')
    expect(diagram).to_be_visible()
    return diagram.locator('polyline[data-sites]').evaluate_all(
        "strands => strands.map(strand => strand.dataset.sites.trim().split(/\\s+/))"
    )


def canonical(paths):
    # A finished strand can be laid in either direction. Separate strands can be built in any order.
    return sorted(min(tuple(path), tuple(reversed(path))) for path in paths)


def verify_pad(page, expected):
    target = graph(page, 'target')
    actual = graph(page, 'actual')
    assert canonical(actual) == canonical(target) == canonical(expected), (expected, target, actual)
    return actual


def capture_goal_rows(page):
    return page.locator('[data-goal-list] li').evaluate_all(
        "items => items.map(el => ({text:el.innerText.trim(),met:el.dataset.met}))"
    )


def recover_draft(page: Page):
    editor = page.get_by_role('textbox', name='Python editor')
    draft = '# my orientation draft\nmove("right", "ready")'
    editor.fill(draft)
    # Switch through the shared chooser and map, then restore the same editor.
    select_series(page, 'field')
    expect(page.locator('[data-mission-index]')).to_have_count(8)
    expect(page.locator('[data-status=complete]')).to_have_count(0)
    resume_series(page)
    expect(page.locator('[data-mission-title]')).to_have_text('First contact')
    select_series(page, 'suturing')
    resume_series(page)
    expect(editor).to_have_value(draft)
    page.reload(wait_until='domcontentloaded')
    expect(action(page, 'run')).to_be_enabled(timeout=90_000)
    expect(editor).to_have_value(draft)
    action(page, 'reset').press('Enter')
    expect(editor).not_to_have_value(draft)
    check_count(page, 0)


def interrupt_motion(page):
    page.emulate_media(reduced_motion='no-preference')
    try:
        # Several real transitions give a learner time to interrupt even on a fast machine.
        back = PARALLEL_READY.replace('"ready"', '"home"')
        editor = page.get_by_role('textbox', name='Python editor')
        editor.fill('\n'.join([PARALLEL_READY, back] * 3))
        editor.press('Control+Enter')
        action(page, 'suture-stop').press('Enter')
        expect(action(page, 'run')).to_be_enabled(timeout=30_000)
        check_count(page, 1)
        action(page, 'reset').press('Enter')
        expect(editor).not_to_have_value('\n'.join([PARALLEL_READY, back] * 3))
    finally:
        page.emulate_media(reduced_motion='reduce')


def record_geometry(page):
    previous = page.viewport_size
    measurements = []
    for width, height in [(1366, 600), (1280, 650)]:
        page.set_viewport_size({'width': width, 'height': height})
        page.evaluate("new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))")
        measurement = page.locator('.lesson-tools').evaluate("""rail => ({
            width: innerWidth, height: innerHeight,
            pageX: document.documentElement.scrollWidth - innerWidth,
            pageY: document.documentElement.scrollHeight - innerHeight,
            panelY: rail.scrollHeight - rail.clientHeight
        })""")
        assert all(measurement[key] == 0 for key in ('pageX', 'pageY', 'panelY')), measurement
        measurements.append(measurement)
    if previous:
        page.set_viewport_size(previous)
    return measurements


def challenge(page, output, results):
    choice = page.locator('select[data-suture-pattern]')
    expect(choice).to_be_visible()
    editor = page.get_by_role('textbox', name='Python editor')
    draft = '# my final practice sketch\nmove("right", "ready")'
    choice.select_option('continuous')
    editor.fill(draft)
    page.reload(wait_until='domcontentloaded')
    expect(action(page, 'run')).to_be_enabled(timeout=90_000)
    expect(editor).to_have_value(draft)
    expect(choice).to_have_value('continuous')
    check_count(page, 6)
    correct = exchange('right', 'left') + '\n' + build(SHIFTED_CROSS)
    trials = [
        ('Name only', 'crossed', 'move("right", "ready")', [True, False, False, False]),
        ('Early exchange', 'crossed', 'move("right", "handoff")\ntransfer("right", "left")',
         [True, False, False, False]),
        ('Wrong name with valid construction', 'continuous', correct, [False, True, True, True]),
        ('Correct pattern with wrong handler', 'crossed', build(SHIFTED_CROSS, 'right'),
         [True, True, False, False]),
        ('Correct exchange with wrong construction', 'crossed', exchange('right', 'left') + '\n' + build(BARS[1:]),
         [True, False, True, True]),
    ]
    for index, (label, answer, program, expected) in enumerate(trials):
        action(page, 'reset').press('Enter')
        choice.select_option(answer)
        check_count(page, 6)
        message = run_program(page, program, 'error')
        actual = checkpoint_states(page)
        assert actual == expected, (label, actual, expected, message)
        check_count(page, 6)
        counts = {'recognition': (int(expected[0]), 1), 'construction': (int(expected[1]), 1),
                  'coordination': (sum(expected[2:]), 2)}
        for key, (met, total) in counts.items():
            score = page.locator(f'[data-suture-score="{key}"]')
            expect(score).to_have_attribute('data-met', str(met))
            expect(score).to_have_attribute('data-total', str(total))
        results[label] = capture_goal_rows(page)
        if index == 2:
            verify_pad(page, SHIFTED_CROSS)
            photograph(page, output / 'valid-route-wrong-name.png')
        if index == 3:
            verify_pad(page, SHIFTED_CROSS)
            photograph(page, output / 'valid-pad-wrong-handling.png')

    # Both order and drawing direction differ from the reference program.
    alternate = [tuple(reversed(path)) for path in reversed(SHIFTED_CROSS)]
    action(page, 'reset').press('Enter')
    choice.select_option('crossed')
    run_program(page, exchange('right', 'left') + '\n' + build(alternate), 'success')
    assert checkpoint_states(page) == [True, True, True, True]
    results['All three skills'] = capture_goal_rows(page)
    verify_pad(page, SHIFTED_CROSS)
    check_count(page, 7)
    photograph(page, output / 'suturing-complete.png')
    page.locator('[data-suture-inspection]').screenshot(path=output / 'final-graph.png')
    page.locator('[data-suture-scores]').screenshot(path=output / 'final-scores.png')


def exercise_suturing(page: Page, output: Path):
    page.set_viewport_size({'width': 1366, 'height': 600})
    expect(action(page, 'check')).to_be_enabled(timeout=90_000)
    action(page, 'series').press('Enter')
    choices = page.get_by_role('dialog').locator('[data-series-choice]')
    expect(choices).to_have_count(6)
    expect(choices.first).to_have_attribute('data-series-choice', 'skills')
    expect(choices.first).to_contain_text('Python Skills')
    photograph(page, output / 'six-series.png')
    page.get_by_role('dialog').locator('[data-series-choice=suturing]').press('Enter')
    expect(page.locator('[data-map-title]')).to_be_focused()
    expect(page.locator('[data-page-summary]')).to_contain_text('OpenArm')
    expect(page.locator('[data-mission-index]')).to_have_count(9)
    expect(page.locator('[data-status=locked]')).to_have_count(8)
    photograph(page, output / 'suturing-map.png')
    resume_series(page)
    expect(page.locator('[data-mission-title]')).to_have_text('Meet the two arms')
    expect(action(page, 'run')).to_be_enabled(timeout=90_000)
    photograph(page, output / 'suturing-workbench.png')
    initial_layout = record_geometry(page)
    speed = page.get_by_role('group', name='Playback speed')
    normal = speed.locator('input[value="1"]')
    expect(normal).to_be_checked()
    normal.press('ArrowLeft')
    expect(speed.locator('input[value="0.5"]')).to_be_checked()
    page.keyboard.press('ArrowRight')
    page.keyboard.press('ArrowRight')
    expect(speed.locator('input[value="2"]')).to_be_checked()
    for number in range(1, 4):
        action(page, 'hint').press('Enter')
        expect(page.locator('[data-hint-text]')).to_be_visible()
    recover_draft(page)
    speed.locator('input[value="2"]').check()
    run_program(page, 'import os', 'error')
    check_count(page, 0)
    tasks = [
        ('Meet the two arms', 'move("left", "ready")', READY, None),
        ('Move in parallel', READY, PARALLEL_READY, None),
        ('Exchange the needle', 'move("left", "handoff")\ntransfer("left", "right")',
         exchange('left', 'right'), None),
        ('Make interrupted stitches', build(ZIGZAG), build(BARS), BARS),
        ('Sew a running line', build(BARS), build(ZIGZAG), ZIGZAG),
        ('Debug the crossed pair', build(BARS[:2]), build(CROSS), CROSS),
    ]
    results = {}
    layouts = {}
    for index, (title, wrong, correct, target) in enumerate(tasks):
        expect(page.locator('[data-mission-title]')).to_have_text(title)
        expect(action(page, 'run')).to_be_enabled(timeout=90_000)
        speed.locator('input[value="2"]').check()
        layouts[title] = initial_layout if index == 0 else record_geometry(page)
        if index == 1:
            interrupt_motion(page)
        if index == 3:
            expect(page.locator('[data-viewport] canvas')).to_have_attribute('data-view', 'pad')
            for trial in [
                'move("left", "A1")\ndrive("left", "A2")',
                'move("left", "A1")\ndrive("left", "B1")\nfinish("left")',
                'move("left", "A1")\ndrive("left", "B1")\ncatch_shuttle("right")',
            ]:
                run_program(page, trial, 'error')
                check_count(page, index)
                assert not any(checkpoint_states(page)), 'An invalid or unfinished pass earned a stitch'
                action(page, 'reset').press('Enter')
        run_program(page, wrong, 'error')
        rows = checkpoint_states(page)
        assert rows and not all(rows), (title, rows)
        results[title + ' · first attempt'] = capture_goal_rows(page)
        check_count(page, index)
        run_program(page, correct, 'success')
        assert all(checkpoint_states(page)), title
        check_count(page, index + 1)
        results[title + ' · passed'] = capture_goal_rows(page)
        if target is not None:
            verify_pad(page, target)
            photograph(page, output / f'pad-{index + 1}.png')
            page.locator('[data-suture-inspection]').screenshot(path=output / f'graph-{index + 1}.png')
        advance(page)
    expect(page.locator('[data-mission-title]')).to_have_text('Read a new pad layout')
    layouts['Read a new pad layout'] = record_geometry(page)
    speed.locator('input[value="2"]').check()
    challenge(page, output, results)
    (output / 'workbench-layouts.json').write_text(json.dumps(layouts, indent=2) + '\n')
    (output / 'observed-goals.json').write_text(json.dumps(results, indent=2) + '\n')
    action(page, 'next').press('Enter')
    expect(page.locator('[data-mission-title]')).to_have_text('Interrupted stitch')
    expect(action(page, 'run')).to_be_enabled(timeout=90_000)
    action(page, 'map').press('Enter')
    expect(page.locator('[data-series-ending]')).to_be_hidden()
    expect(page.locator('[data-status=complete]')).to_have_count(7)
    expect(page.locator('[data-mission-index="7"]')).to_have_attribute('data-status', 'current')
    expect(page.locator('[data-mission-index="8"]')).to_be_disabled()
    photograph(page, output / 'suturing-openarm-unlocked.png')
    page.locator('[data-mission-index="6"]').press('Enter')
    expect(page.locator('[data-mission-title]')).to_have_text('Read a new pad layout')
    # All other maps and their workbenches remain available.
    for series, total, first_title in [('skills', 10, 'Home pose'), ('mars', 10, 'Find the carrier'),
                                       ('medical', 8, 'Open the lab'), ('field', 8, 'First contact')]:
        select_series(page, series)
        expect(page.locator('[data-mission-index]')).to_have_count(total)
        expect(page.locator('[data-status=complete]')).to_have_count(0)
        resume_series(page)
        expect(page.locator('[data-mission-title]')).to_have_text(first_title)
        expect(page.locator('[data-sim-status]')).to_have_text('Live simulation', timeout=90_000)
        expect(page.locator('[data-viewport] canvas')).to_have_count(1)
    select_series(page, 'suturing')
    expect(page.locator('[data-status=complete]')).to_have_count(7)
    page.reload(wait_until='domcontentloaded')
    expect(page.locator('[data-mission-title]')).to_have_text('Read a new pad layout')
    check_count(page, 7)
    select_series(page, 'field')
    resume_series(page)
    expect(action(page, 'check')).to_be_enabled(timeout=90_000)


if __name__ == '__main__':
    main(exercise_suturing, __doc__, start_in_field=True)

"""Exercise both new chapter pairs from saved original RobotScool v2 progress."""
from pathlib import Path

from playwright.sync_api import Page, expect

from browser import action, advance, main, run_program
from browser_maps import MISSIONS
from browser_mars import photograph, select_series

BRACE = 'move("left", "handle")\ngrip("left")\n'
SAMPLE = (BRACE + 'move("right", "basalt")\nlift("right")\nmove("right", "opening")\n'
          'drop("right")\nmove("right", "lid")\nseal("right")')
SENSOR = (BRACE + 'move("right", "handle")\nlift("right")\nwith parallel():\n'
          '    move("left", "marker")\n    move("right", "marker")\ndeploy("both")')
FIRST = ('move("left", "tab")\ngrip("left")\nmove("right", "B1")\n'
         'drive("right", "A1")\nmove("left", "catch")\ndraw("left")\n')
KNOT = 'move("both", "knot")\ntighten("both")'
INTERRUPTED = FIRST + 'move("left", "rest")\npark("left")\n' + KNOT
MATTRESS = (FIRST + 'move("left", "A2")\ndrive("left", "B2")\nmove("right", "catch")\n'
            'draw("right")\nmove("right", "rest")\npark("right")\n' + KNOT)


def check_view(page, screenshots, chapter):
    expect(action(page, 'run')).to_be_enabled(timeout=120_000)
    canvas = page.locator('canvas[data-workcell=openarm][data-model=cad]')
    expect(canvas).to_be_visible()
    expect(page.locator('[data-viewport] canvas')).to_have_count(1)
    expect(page.locator('[data-model-name]')).to_have_text('Twin OpenArm')
    expect(page.locator('[data-rover-dock]')).to_be_hidden()
    expect(page.locator('.rover-reference')).to_have_count(0)
    expect(page.locator('[data-goal-heading]')).to_have_text('Mission goals')
    expect(page.locator('.openarm-marker')).to_be_visible()
    photograph(page, screenshots / f'{chapter}.png')
    action(page, 'camera-robot').click()
    expect(canvas).to_have_attribute('data-view', 'robot')
    photograph(page, screenshots / f'{chapter}-robot.png')
    action(page, 'camera-pad').click()
    expect(canvas).to_have_attribute('data-view', 'close')
    action(page, 'camera-home').click()
    expect(canvas).to_have_attribute('data-view', 'home')
    page.set_viewport_size({'width': 390, 'height': 844})
    page.wait_for_function("document.documentElement.scrollWidth <= innerWidth + 1")
    page.screenshot(path=screenshots / f'{chapter}-phone.png', full_page=True)
    page.set_viewport_size({'width': 1440, 'height': 960})


def exercise_openarm(page: Page, screenshots: Path):
    page.evaluate("""courses => {
        for (const [course, ids] of Object.entries(courses)) {
            const prefix = 'robotscool.progress.v2:course:' + course + ':';
            for (const id of ids.slice(0, -2)) localStorage.setItem(prefix + 'done:' + id, '1');
            localStorage.setItem(prefix + 'current', ids.at(-3));
        }
    }""", {course: MISSIONS[course] for course in ['mars', 'suturing']})
    editor = page.locator('[data-editor]')
    for course, programs, ending in [
        ('mars', [SAMPLE, SENSOR], 'Station online'),
        ('suturing', [INTERRUPTED, MATTRESS], 'Two passes, one knot')
    ]:
        select_series(page, course)
        ids = MISSIONS[course]
        cards = page.locator('[data-mission-index]')
        expect(cards.nth(-1)).to_be_disabled()
        cards.nth(-2).click()
        for offset, program in enumerate(programs):
            chapter = ids[offset-2]
            check_view(page, screenshots, chapter)
            starter = editor.input_value()
            if offset == 0:
                page.emulate_media(reduced_motion='no-preference')
                page.locator('[data-playback-speed] input[value="0.5"]').check()
                action(page, 'run').click()
                expect(action(page, 'suture-stop')).to_be_visible()
                page.keyboard.press('Escape')
                expect(page.locator('[data-feedback]')).to_contain_text('Stopped')
                page.emulate_media(reduced_motion='reduce')
                page.locator('[data-playback-speed] input[value="2"]').check()
                run_program(page, 'lift("right")', 'error', 'Line 1')
                action(page, 'reset').first.click()
                expect(editor).to_have_value(starter)
            run_program(page, starter, 'error', 'Line' if offset else 'Next')
            expect(action(page, 'next')).to_have_count(0)
            expect(page.locator('[data-goal-list] [data-met=true]').first).to_be_visible()
            editor.fill(program)
            # Exercise cold model startup from an existing draft in each course.
            if offset:
                page.reload()
            expect(editor).to_have_value(program)
            expect(action(page, 'run')).to_be_enabled(timeout=120_000)
            run_program(page, program, 'success')
            expect(page.locator('[data-goal-list] [data-met=true]')).to_have_count(3)
            expect(page.locator('.openarm-marker')).to_be_hidden()
            if course == 'suturing':
                observed = page.locator('[data-suture-diagram=actual] [data-sites]')
                expect(observed).to_have_attribute('data-sites', 'B1 A1 A2 B2' if offset else 'B1 A1')
                expect(page.locator('[data-suture-strands]')).to_contain_text('1 finished strand')
            page.locator('[data-suture-log]').click()
            expect(page.locator('.suture-dialog')).to_contain_text('Program finished')
            page.keyboard.press('Escape')
            photograph(page, screenshots / f'{chapter}-complete.png')
            if not offset:
                advance(page)
        action(page, 'next').click()
        expect(page.locator('[data-map-title]')).to_have_text(ending)
        expect(page.locator('[data-series-ending]')).to_be_visible()
        expect(page.locator('[data-mission-index][data-status=complete]')).to_have_count(len(ids))
        photograph(page, screenshots / f'{course}-map.png')
        # Return to the original simulator, then re-open the saved final chapter.
        cards.nth(-3).click()
        expect(page.locator('[data-sim-status]')).not_to_have_text('Offline')
        expect(page.locator('[data-stage-message]')).to_be_hidden(timeout=120_000)
        expect(page.locator('canvas[data-workcell=openarm]')).to_have_count(0)
        expect(page.locator('[data-rover-dock]' if course == 'mars' else '[data-suture-atlas]')).to_be_visible()
        action(page, 'map').click()
        cards.last.click()
        expect(action(page, 'run')).to_be_enabled(timeout=120_000)
        expect(editor).to_have_value(programs[-1])


if __name__ == '__main__':
    main(exercise_openarm, __doc__)

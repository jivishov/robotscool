"""Solve both Beacon Reef surveys using only the public learner controls."""
import json
from pathlib import Path
from playwright.sync_api import expect

from browser import action, advance, main, run_program
from browser_mars import photograph, resume_series, select_series

programs = json.loads(Path(__file__).with_name("reef-programs.json").read_text())


def check_panel(page, width, height, output, name):
    page.set_viewport_size({'width': width, 'height': height})
    page.evaluate('document.fonts.ready')
    assert page.evaluate("""() => {
        const viewport = document.querySelector('[data-viewport] canvas').getBoundingClientRect()
        return document.documentElement.scrollWidth <= innerWidth + 1 && viewport.width > 290 && viewport.height > 168 &&
            [...document.querySelectorAll('[data-reef-dock], [data-reef-sensors], [data-reef-sensor], [data-reef-swap]')]
                .every(e => e.scrollWidth <= e.clientWidth + 1)
    }"""), (width,height)
    page.screenshot(path=output / f'{name}-{width}.png', full_page=True, animations='disabled')


def exercise_reef(page, output):
    select_series(page, 'reef')
    missions = page.locator('[data-mission-index]')
    expect(missions).to_have_count(8)
    expect(page.locator('[data-status=locked]')).to_have_count(7)
    assert len(set(missions.locator('.mission-patch').evaluate_all("els=>els.map(e=>e.outerHTML)"))) == 8
    photograph(page, output / 'reef-map.png')
    resume_series(page)
    editor = page.locator('[data-editor]')
    dock = page.locator('[data-reef-dock]')
    button = page.locator('[data-reef-swap]')
    expect(action(page, 'run')).to_be_enabled(timeout=120_000)
    expect(dock).to_be_visible()
    expect(page.locator('[data-mode=blocks]')).to_be_hidden()
    expect(page.locator('[data-reef-sensor=blue] dd')).to_have_text('—')
    page.emulate_media(reduced_motion='no-preference')
    page.locator('[data-playback-speed] input[value="0.5"]').check()
    action(page, 'run').click()
    expect(action(page, 'robot')).to_be_disabled()
    expect(button).to_be_disabled()
    action(page, 'suture-stop').click()
    expect(page.locator('[data-feedback]')).to_contain_text('Stopped')
    expect(action(page, 'robot')).to_be_enabled()
    page.emulate_media(reduced_motion='reduce')
    run_program(page, editor.input_value(), 'error', 'next item')
    expect(page.locator('[data-reef-sensor=blue] dd')).to_have_text('10.8 V')
    bad = '\n'.join(programs['reef-power']).replace('move("right", cell)', 'move("right", "blue")')
    run_program(page, bad, 'error', 'needs at least 12 V')
    expect(page.locator('[data-progress-label]')).to_have_text('0 / 8')
    page.reload(wait_until='domcontentloaded')
    expect(editor).to_have_value(bad)
    for index, (name, lines) in enumerate(programs.items()):
        if index:
            advance(page)
        expect(action(page, 'run')).to_be_enabled(timeout=90_000)
        expect(page.locator('[data-viewport] canvas')).to_have_count(1)
        expect(page.locator('[data-world=reef]')).to_have_attribute('data-robot','dual-openarm')
        expect(button).to_have_text('Try survey B')
        expect(page.locator('[data-reef-sensor][data-measured=true]')).to_have_count(0)
        photograph(page,output / f'{name}-start.png')
        for sensor in page.locator('[data-locate-sensor]').all():
            site = sensor.get_attribute('data-locate-sensor')
            sensor.click()
            marker = page.locator('.openarm-marker')
            expect(marker).to_be_visible()
            expect(marker).to_have_text(f'read("{site}")')
            expect(page.locator('[data-reef-sensor][data-measured=true]')).to_have_count(0)
            sensor.click()
            expect(sensor).to_have_attribute('aria-pressed','false')
        if name in ('reef-net', 'reef-return'):
            action(page, 'camera-top').click()
            expect(page.locator('[data-world=reef]')).to_have_attribute('data-view','top')
            photograph(page,output / f'{name}-top.png')
            action(page, 'camera-home').click()
            expect(page.locator('[data-world=reef]')).to_have_attribute('data-view','home')
        if name=='reef-net':
            run_program(page,editor.input_value(),'error','20 mm')
        if name=='reef-sort':
            run_program(page,editor.input_value(),'error','50 g')
        source='\n'.join(lines)
        if name in ['reef-filter','reef-return']:
            run_program(page,'\n'.join(lines[:-1]),'error','verify')
        run_program(page,source,'success')
        expect(dock).to_have_attribute('data-complete','true')
        expect(page.locator('[data-progress-label]')).to_have_text(f'{index+1} / 8')
        before=page.locator('[data-reef-sensors]').inner_text()
        if name=='reef-power':
            page.locator('[data-suture-log]').click()
            expect(page.locator('[data-suture-content]')).to_contain_text('10.8 >= 12 → False')
            expect(page.locator('[data-suture-content]')).to_contain_text('12.5 >= 12 → True')
            page.keyboard.press('Escape')
        if name=='reef-filter':
            page.locator('[data-suture-log]').click()
            expect(page.locator('[data-suture-content]')).to_contain_text('1.4 L/min')
            expect(page.locator('[data-suture-content]')).to_contain_text('5.6 L/min')
            page.keyboard.press('Escape')
        button.click()
        expect(button).to_have_text('Try survey A')
        expect(editor).to_have_value(source)
        expect(dock).to_have_attribute('data-complete','false')
        run_program(page,source,'success')
        expect(page.locator('[data-feedback]')).to_contain_text('The same program passed surveys A and B.')
        assert before!=page.locator('[data-reef-sensors]').inner_text()
        expect(page.locator('[data-progress-label]')).to_have_text(f'{index+1} / 8')
        photograph(page,output / f'{name}-end.png')
        if name=='reef-return':
            expect(page.locator('[data-reef-sensor=dock] dd')).to_have_text('100%')
            for width,height in [(1366,600),(1024,691),(768,1024),(390,844),(320,640)]:
                check_panel(page,width,height,output,name)
            page.set_viewport_size({'width':1440,'height':900})
    action(page,'next').click()
    expect(page.locator('[data-series-ending]')).to_be_visible()
    photograph(page,output / 'reef-restored.png')
    select_series(page, 'field')
    resume_series(page)
    expect(action(page,'check')).to_be_enabled()


if __name__=='__main__':
    main(exercise_reef, __doc__, start_in_field=True)

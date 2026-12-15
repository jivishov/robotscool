"""The arms and Blender fixture must both load before a program can earn credit."""
from playwright.sync_api import expect

from browser import action, main, run_program
from browser_mars import resume_series, select_series


def exercise(page, output):
    expect(action(page, 'check')).to_be_enabled(timeout=90_000)
    held = []
    pattern = '**/sim/suturing/arm.bin'
    page.route(pattern, lambda route: held.append(route))
    select_series(page, 'suturing')
    resume_series(page)
    expect(page.locator('canvas[data-model="loading"]')).to_be_visible()
    expect(action(page, 'run')).to_be_disabled()
    editor = page.get_by_role('textbox', name='Python editor')
    draft = 'move("left", "ready")\nmove("right", "ready")'
    editor.fill(draft)
    editor.press('Control+Enter')
    expect(page.get_by_role('progressbar')).to_have_attribute('aria-valuenow', '0')
    assert len(held) == 1
    held.pop().abort()
    expect(action(page, 'retry')).to_be_visible()
    expect(page.locator('[data-action=check]')).to_be_hidden()
    expect(action(page, 'run')).to_be_disabled()
    expect(page.locator('[data-sim-status]')).to_have_text('Offline')
    page.unroute(pattern)
    # A successful arm retry is insufficient while the practice pad itself is missing.
    pad_asset = '**/sim/suturing/practice-pad.glb'
    page.route(pad_asset, lambda route: route.abort())
    action(page, 'retry').press('Enter')
    expect(page.locator('canvas[data-model="failed"]')).to_be_visible()
    expect(action(page, 'run')).to_be_disabled()
    expect(editor).to_have_value(draft)
    page.unroute(pad_asset)
    action(page, 'retry').press('Enter')
    expect(page.locator('canvas[data-model="cad"]')).to_be_visible()
    expect(action(page, 'run')).to_be_enabled()
    expect(editor).to_have_value(draft)
    run_program(page, draft, 'success')

    # A late failure from a course the learner left must not disable the new bench.
    select_series(page, 'field')
    page.route(pattern, lambda route: held.append(route))
    select_series(page, 'suturing')
    resume_series(page)
    expect(action(page, 'run')).to_be_disabled()
    select_series(page, 'field')
    resume_series(page)
    assert len(held) == 1
    held.pop().abort()
    expect(page.locator('[data-sim-status]')).to_have_text('Live simulation')
    expect(action(page, 'check')).to_be_enabled()
    expect(page.locator('[data-viewport] canvas')).to_have_count(1)


if __name__ == '__main__':
    main(exercise, __doc__, start_in_field=True)

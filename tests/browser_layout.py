"""Check workbench fit, keyboard access and expanded lessons at laptop and tablet sizes."""

import argparse
import os
from pathlib import Path
import shutil

from playwright.sync_api import expect, sync_playwright

from browser import action, keyboard_angle


# CSS viewport and device scale. The two scaled cases approximate a 1902 × 877
# physical viewport at 125% and 150%, allowing for fractional-pixel rounding.
SIZES = [
    (1902, 877, 1), (1522, 702, 1.25), (1268, 585, 1.5), (1440, 770, 1),
    (1366, 650, 1), (1280, 650, 1), (1862, 341, 1), (768, 1024, 1),
    (1862, 900, 1), (1366, 768, 1), (951, 439, 2),
]


def page_overflow(page):
    return page.evaluate('''() => {
        const root = document.scrollingElement;
        return [root.scrollWidth - root.clientWidth, root.scrollHeight - root.clientHeight];
    }''')


def check_expanded_controls(page):
    hint = action(page, 'hint')
    for _ in range(3):
        hint.click()
        expect(page.locator('[data-hint-text]')).to_be_visible()
    all_joints = action(page, 'all-joints')
    all_joints.click()
    sliders = page.locator('input[data-joint]')
    expect(sliders).to_have_count(6)
    reached = set()
    # Start from the disclosure and reverse-tab through its six sliders. Native
    # keyboard navigation must scroll the teaching panel enough to reach each one.
    for _ in range(24):
        page.keyboard.press('Shift+Tab')
        slider = page.locator('input[data-joint]:focus')
        if not slider.count():
            continue
        joint = slider.get_attribute('data-joint')
        expect(slider).to_be_in_viewport(ratio=.95)
        assert slider.evaluate('''e => {
            const r = e.getBoundingClientRect();
            return e.matches(':focus-visible') && document.elementFromPoint(
                r.x + r.width / 2, r.y + r.height / 2) === e;
        }'''), joint
        reached.add(joint)
        if len(reached) == 6:
            break
    assert len(reached) == 6, reached
    assert page_overflow(page) == [0, 0], page_overflow(page)
    all_joints.click()
    expect(sliders).to_have_count(2)


def check_zoomed_keyboard(page):
    targets = {'base': 30, 'gripper': 25}
    reached = set()
    for _ in range(40):
        page.keyboard.press('Tab')
        slider = page.locator('input[data-joint]:focus')
        if slider.count():
            joint = slider.get_attribute('data-joint')
            if joint in targets:
                expect(slider).to_be_in_viewport(ratio=.95)
                keyboard_angle(page, joint, targets[joint])
                reached.add(joint)
        if reached == set(targets):
            break
    assert reached == set(targets), reached
    for _ in range(40):
        page.keyboard.press('Shift+Tab')
        if page.locator('[data-action="check"]:focus').count():
            page.keyboard.press('Enter')
            break
    expect(page.locator('[data-feedback]')).to_have_attribute('data-kind', 'success')
    assert page_overflow(page)[0] == 0


def check_camera_zoom(page, canvas):
    bounds = canvas.bounding_box()
    center = {'x': bounds['x'] + .2 * bounds['width'], 'y': bounds['y'] + .2 * bounds['height'],
              'width': .6 * bounds['width'], 'height': .6 * bounds['height']}
    canvas.hover()
    before = page.screenshot(clip=center)
    page.mouse.wheel(0, -150)
    assert page.screenshot(clip=center) != before, 'The camera wheel should zoom the live scene'
    assert page.evaluate('scrollY') == 0
    action(page, 'camera-home').click()
    assert page.screenshot(clip=center) == before, 'Reset camera should restore the starting view'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:3000/')
    parser.add_argument('--browser', default=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium'))
    parser.add_argument('--screenshots', type=Path)
    args = parser.parse_args()
    if args.screenshots:
        args.screenshots.mkdir(parents=True, exist_ok=True)
    # Force the app's Canvas 2D renderer for a fast, reproducible layout suite.
    # browser.py covers the same learner entry with WebGL enabled and disabled.
    with sync_playwright() as pw, pw.chromium.launch(executable_path=args.browser, args=['--disable-webgl']) as browser:
        for width, height, scale in SIZES:
            with browser.new_context(viewport={'width': width, 'height': height},
                                     device_scale_factor=scale, reduced_motion='reduce') as profile:
                page = profile.new_page()
                page.goto(args.url, wait_until='domcontentloaded')
                check = action(page, 'check')
                expect(check).to_be_enabled(timeout=90_000)
                page.evaluate('document.fonts.ready')
                assert page.evaluate("matchMedia('(prefers-reduced-motion: reduce)').matches")
                canvas = page.locator('[data-viewport] canvas')
                expect(canvas).to_be_in_viewport(ratio=.998)
                bounds = canvas.bounding_box()
                assert bounds and bounds['x'] <= 1 and bounds['y'] <= 64, bounds
                if scale == 2:
                    # At this effective size native vertical scrolling keeps the lesson
                    # readable. Focus must bring both sliders and the check into view.
                    check_zoomed_keyboard(page)
                    print(f'{width} × {height} at 2×, first mission passed using Tab and arrows', flush=True)
                    continue
                assert page_overflow(page) == [0, 0], (width, height, page_overflow(page))
                for name in ('base', 'gripper'):
                    group = page.locator(f'[data-joint-wrap="{name}"]')
                    expect(group.locator('input')).to_be_in_viewport(ratio=.99)
                    expect(group.locator('[data-target-label]')).to_be_in_viewport(ratio=.99)
                expect(check).to_be_in_viewport(ratio=.99)
                # The first lesson bridges hand motion to code. Both generated lines
                # must be readable as soon as the workbench opens.
                commands = page.locator('[data-mirror-code] code')
                expect(commands).to_have_count(2)
                for command in commands.all():
                    expect(command).to_be_in_viewport(ratio=.99)
                if args.screenshots:
                    page.screenshot(path=args.screenshots / f'{width}x{height}@{scale}.png')
                print(f'{width} × {height} at {scale}×, page range {page_overflow(page)}', flush=True)
                if width == 1440:
                    check_camera_zoom(page, canvas)
                if width in (1268, 1366) and height < 700:
                    check_expanded_controls(page)
                if height == 341:
                    for joint, target in [('base', 30), ('gripper', 25)]:
                        keyboard_angle(page, joint, target)
                    assert page.evaluate('scrollY === 0')
                    check.click()
                    expect(page.locator('[data-feedback]')).to_have_attribute('data-kind', 'success')


if __name__ == '__main__':
    main()

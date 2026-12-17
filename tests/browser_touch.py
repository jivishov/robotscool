"""Exercise real touch events in Chromium tablet emulation against the built app."""

import argparse
import os
from pathlib import Path
import shutil

from playwright.sync_api import expect, sync_playwright

from browser import open_field
from browser_rover import rover_button, reading, settled


def drag(session, start, end):
    x, y = start
    dx, dy = end[0] - x, end[1] - y
    def touch(event, points):
        session.send('Input.dispatchTouchEvent', {'type': event, 'touchPoints': points})
    touch('touchStart', [{'x': x, 'y': y}])
    for i in range(1, 7):
        touch('touchMove', [{'x': x + dx * i / 6, 'y': y + dy * i / 6}])
    touch('touchEnd', [])


def phone_robot_picker(browser, url, lang):
    with browser.new_context(viewport={'width': 320, 'height': 640}, has_touch=True,
                             is_mobile=True, reduced_motion='reduce') as context:
        page = context.new_page()
        page.goto(url.rstrip('/')+f'/?series=suturing&lang={lang}', wait_until='domcontentloaded')
        q = page.locator
        for model in ('so101', 'openarm', 'dual-openarm', 'dual-so101'):
            expect(q('[data-sim-status]')).to_have_text('Canlı simulyasiya' if lang == 'az' else 'Live simulation', timeout=90_000)
            q('[data-action=robot]').tap()
            dialog = q('.robot-dialog')
            expect(dialog).to_be_visible()
            assert dialog.evaluate('e=>e.scrollWidth<=e.clientWidth+1 && e.getBoundingClientRect().right<=innerWidth')
            q(f'[data-robot-choice="{model}"]').tap()
            expect(dialog).not_to_be_visible()
            expect(q('#app')).to_have_attribute('data-robot',model)
            expect(q('[data-sim-status]')).to_have_text('Canlı simulyasiya' if lang == 'az' else 'Live simulation', timeout=90_000)
            expect(q('[data-viewport] canvas')).to_have_count(1)
            expect(q('[data-viewport] canvas')).to_have_attribute('data-robot',model)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        print('All four robot choices passed by touch at 320 × 640.')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:3000/')
    parser.add_argument('--browser', default=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium'))
    parser.add_argument('--lang', choices=('az', 'en'), default='en')
    parser.add_argument('--no-webgl', action='store_true')
    parser.add_argument('--screenshot', type=Path, default=Path('/tmp/robotscool-tablet-touch.png'))
    args = parser.parse_args()
    with sync_playwright() as playwright:
        flags = ['--disable-webgl'] if args.no_webgl else ['--use-gl=angle', '--use-angle=swiftshader',
                                                          '--enable-unsafe-swiftshader']
        browser = playwright.chromium.launch(executable_path=args.browser, args=flags)
        context = browser.new_context(viewport={'width': 768, 'height': 1024}, has_touch=True,
                                      is_mobile=True, device_scale_factor=1, reduced_motion='reduce')
        page = context.new_page()
        az = args.lang == 'az'
        open_field(page, f'{args.url}?lang={args.lang}', args.lang)
        expect(page.locator('[data-action="check"]')).to_be_enabled(timeout=90_000)
        assert page.evaluate("navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches")
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        canvas = page.locator('[data-viewport] canvas')
        expect(canvas).to_be_visible()
        session = context.new_cdp_session(page)
        box = canvas.bounding_box()
        # Crop the stage controls, whose focus state changes when the camera button is tapped.
        center = {'x': box['x'] + .16 * box['width'], 'y': box['y'] + .16 * box['height'],
                  'width': .65 * box['width'], 'height': .65 * box['height']}
        before = page.screenshot(clip=center)
        start = (box['x'] + box['width'] * .52, box['y'] + box['height'] * .52)
        drag(session, start, (start[0] + 75, start[1] + 18))
        assert page.screenshot(clip=center) != before, 'A one-finger orbit must change the live view'
        page.get_by_role('button', name='Kameranı sıfırla' if az else 'Reset camera').tap()
        assert page.screenshot(clip=center) == before, 'Reset camera should restore the original view'
        hint = page.locator('[data-action="hint"]')
        hint.tap()
        expect(page.locator('[data-hint-text]')).to_be_visible()
        slider = page.locator('[data-joint="base"]')
        slider.scroll_into_view_if_needed()
        box = slider.bounding_box()
        start = (box['x'] + box['width'] / 2, box['y'] + box['height'] / 2)
        drag(session, start, (start[0] + box['width'] * .22, start[1]))
        angle = int(slider.input_value())
        assert angle > 15, angle
        expect(page.locator('[data-mirror-code]')).to_contain_text(f'arm.base({angle})')
        page.locator('[data-action="reset"]:visible').tap()
        expect(slider).to_have_value('0')
        page.locator('[data-action="map"]').tap()
        expect(page.locator('[data-mission-index]')).to_have_count(8)
        page.locator('[data-mission-index="0"]').tap()
        expect(canvas).to_be_visible()
        page.locator('[data-action="series"]').tap()
        page.get_by_role('dialog').locator('[data-series-choice="mars"]').tap()
        stations = page.locator('[data-mission-index]')
        expect(stations).to_have_count(10)
        assert stations.evaluate_all("""cards => cards.every(card => {
            const r = card.getBoundingClientRect();
            return r.left >= 0 && r.right <= innerWidth;
        })"""), "A Mars station overflows the tablet width"
        page.locator('[data-action="resume-series"]').tap()
        expect(page.locator('[data-mission-title]')).to_have_text('Siqnalı tut' if az else 'Find the carrier')
        start_range = reading(page, 'range')
        rover_button(page, 'forward').tap()
        settled(page)
        assert 7 <= start_range - reading(page, 'range') <= 13
        rover_button(page, 'left').tap()
        settled(page)
        assert 10 <= reading(page, 'heading') <= 20
        rover_button(page, 'park').tap()
        expect(page.locator('[data-joint="base"]')).to_be_disabled()
        page.locator('[data-action=camera-arm]').tap()
        page.locator('[data-action=camera-rover]').tap()
        page.locator('[data-action=hint]').tap()
        expect(page.locator('[data-hint-text]')).to_be_visible()
        args.screenshot.parent.mkdir(parents=True, exist_ok=True)
        page.evaluate('window.scrollTo(0, 0)')
        page.screenshot(path=args.screenshot, full_page=True)
        print(f'Chromium {browser.version}, 768 × 1024. Touch orbit and camera reset passed. '
              f'Slider dragged to {angle}° and reset. Field and Mars chooser, map and hint taps passed.')
        phone_robot_picker(browser, args.url, args.lang)
        browser.close()


if __name__ == '__main__':
    main()

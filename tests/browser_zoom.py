"""Run the opening mission at native Chromium page zoom in disposable profiles."""

import argparse
import json
import math
import os
from pathlib import Path
import shutil
import tempfile

from playwright.sync_api import expect, sync_playwright

from browser import action, keyboard_angle


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:3000/')
    parser.add_argument('--browser', default=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium'))
    args = parser.parse_args()
    with sync_playwright() as pw:
        for zoom in (1.0, 1.25, 1.5, 2.0):
            with tempfile.TemporaryDirectory() as user_dir:
                profile = Path(user_dir) / 'Default'
                profile.mkdir()
                # Chromium stores page zoom in logarithmic steps of 1.2.
                prefs = {'partition': {'default_zoom_level': {'x': math.log(zoom, 1.2)}}}
                (profile / 'Preferences').write_text(json.dumps(prefs))
                with pw.chromium.launch_persistent_context(
                    user_dir, executable_path=args.browser, no_viewport=True, reduced_motion='reduce',
                    args=['--disable-webgl', '--window-size=1902,964'],
                ) as browser:
                    page = browser.pages[0]
                    page.goto(args.url, wait_until='domcontentloaded')
                    check = action(page, 'check')
                    expect(check).to_be_enabled(timeout=90_000)
                    page.evaluate('document.fonts.ready')
                    size = page.evaluate('[innerWidth, innerHeight, devicePixelRatio]')
                    assert math.isclose(size[2], zoom, abs_tol=.01), size
                    assert page.evaluate('document.scrollingElement.scrollWidth <= innerWidth')
                    travel = page.evaluate('document.scrollingElement.scrollHeight - innerHeight')
                    rail = page.locator('.lesson-tools')
                    rail_travel = rail.evaluate('(el) => el.scrollHeight - el.clientHeight')
                    if zoom <= 1.5:
                        assert travel == rail_travel == 0, (size, travel, rail_travel)
                        expect(page.locator('[data-mirror-code]')).to_be_in_viewport(ratio=1)
                    for joint, angle in [('base', 30), ('gripper', 25)]:
                        keyboard_angle(page, joint, angle)
                        expect(page.locator(f'[data-joint="{joint}"]')).to_be_in_viewport(ratio=1)
                    check.focus()
                    expect(check).to_be_in_viewport(ratio=1)
                    check.press('Enter')
                    expect(page.locator('[data-feedback]')).to_have_attribute('data-kind', 'success')
                    print(f'{zoom:.0%}: {size[:2]}, page {travel}px, panel {rail_travel}px, mission passed.',
                          flush=True)


if __name__ == '__main__':
    main()

"""Check the field guide on tablets, laptops and desktop monitors in both languages."""
import argparse
import os
import shutil
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

from browser_maps import AZ_SERIES, SERIES

SIZES = [(744, 1133), (820, 1180), (1024, 768), (1280, 650), (1366, 600), (1440, 770), (1920, 975)]


def check_guide(page, course, name, lang, out):
    q = page.locator
    q(f'[data-map-series] [data-series-choice="{course}"]').click()
    trigger = q('[data-action=guide]')
    trigger.press('Enter')
    dialog = q('.guide-dialog')
    content = dialog.locator('.guide-content')
    expect(dialog).to_have_accessible_name('Bələdçi' if lang == 'az' else 'Field guide')
    expect(dialog.locator('[data-guide-course]')).to_contain_text(name)
    expect(dialog.locator('h3')).to_have_count(4)
    page.evaluate('document.fonts.ready')
    for w, h in SIZES:
        page.set_viewport_size({'width': w, 'height': h})
        page.evaluate('new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))')
        issues = dialog.evaluate("""d => {
          const rect = d.getBoundingClientRect(), c = d.querySelector('.guide-content')
          const bad = []
          if (rect.top < 8 || rect.bottom > innerHeight - 8 || rect.width > innerWidth) bad.push('bounds')
          if (c.scrollWidth > c.clientWidth + 1 || d.scrollHeight > d.clientHeight + 1) bad.push('overflow')
          if (getComputedStyle(c).scrollbarWidth !== 'none' || c.offsetWidth !== c.clientWidth) bad.push('scrollbar')
          if (d.querySelector('.guide-scroll').hidden !== (c.scrollHeight <= c.clientHeight + 1)) bad.push('paging')
          for (const dt of d.querySelectorAll('dt')) {
            const label = dt.nextElementSibling.getBoundingClientRect()
            const key = dt.lastElementChild.getBoundingClientRect()
            if (key.right > label.left - 4 && key.bottom > label.top + 1) bad.push('key overlap')
          }
          return bad
        }""")
        assert not issues, (lang, course, w, h, issues)
        if course == 'skills' and w >= 1280:
            expect(dialog.locator('.guide-scroll')).to_be_hidden()
        if course == 'skills' and w == 1440:
            dialog.screenshot(path=out / f'guide-{lang}.png')
        if course == 'reef' and w == 1280:
            close = dialog.locator('[data-action=close-guide]')
            top = close.bounding_box()
            arrows = dialog.locator('.guide-scroll button')
            expect(arrows.first).to_be_disabled()
            arrows.last.tap()
            expect(arrows.first).to_be_enabled()
            content.press('End')
            expect(arrows.last).to_be_disabled()
            assert close.bounding_box() == top
            expect(dialog.locator('dd').last).to_be_in_viewport()
            arrows.first.click()
            expect(arrows.last).to_be_enabled()
            content.press('Home')
            expect(arrows.first).to_be_disabled()
            content.press('End')
            expect(arrows.last).to_be_disabled()
            page.keyboard.press('Escape')
            expect(trigger).to_be_focused()
            trigger.tap()
            expect(arrows.first).to_be_disabled()
    dialog.locator('[data-action=close-guide]').click()
    expect(dialog).to_be_hidden()


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--url', default='http://127.0.0.1:3000/')
    cli.add_argument('--browser', default=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium'))
    cli.add_argument('--out', type=Path, default=Path('/tmp/robotscool-guide'))
    args = cli.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        with pw.chromium.launch(executable_path=args.browser, args=['--disable-webgl']) as browser:
            for lang, courses in [('az', AZ_SERIES), ('en', SERIES)]:
                page = browser.new_page(reduced_motion='reduce', has_touch=True)
                errors = []
                page.on('pageerror', lambda error: errors.append(str(error)))
                page.goto(args.url.rstrip('/') + '/?lang=' + lang + '#map')
                for course, name in courses.items():
                    check_guide(page, course, name, lang, args.out)
                assert not errors, errors
                page.close()
                print(f'{lang}: {len(courses) * len(SIZES)} guide layouts and scroll controls passed.')

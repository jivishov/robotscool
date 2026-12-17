"""Switch RobotScool languages without losing the lesson, blocks, Python or progress."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import Page, expect
from browser import action, main
from browser_maps import MISSIONS, AZ_SERIES as AZ


def exercise(page: Page, screenshots: Path):
    root = urlsplit(page.url)._replace(query='', fragment='').geturl()
    picker = page.locator('[data-language]')
    title = page.locator('[data-map-title]')
    lesson = page.locator('[data-mission-title]')
    status = page.locator('[data-sim-status]')
    mirror = page.locator('[data-generated-python]')
    python = page.locator('[data-editor]')
    feedback = page.locator('[data-feedback]')

    def switch(code):
        picker.select_option(code)
        expect(page.locator('html')).to_have_attribute('lang', code)
        expect(picker).to_have_value(code)
        assert page.evaluate("localStorage.getItem('robotscool.language')") == code

    expect(title).to_have_text('Python Skills')
    switch('az')
    expect(picker).to_have_accessible_name('Dil')
    expect(title).to_have_text(AZ['skills'])
    assert 'Robototexnika' in page.title()
    # All six maps, including the locked cards, remain available without a reload.
    for key in ['field', 'medical', 'suturing', 'mars', 'reef', 'skills']:
        page.locator(f'[data-map-series] [data-series-choice="{key}"]').click()
        expect(title).to_have_text(AZ[key])
        expect(page.locator('[data-mission-index]')).to_have_count(len(MISSIONS[key]))
        for width in (320, 390, 768, 1024, 1280, 1440):
            page.set_viewport_size({'width': width, 'height': 840})
            page.evaluate('document.fonts.ready')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), (key, width)
            assert picker.evaluate('e => e.getBoundingClientRect().right <= innerWidth + 1'), (key, width)
        if key == 'reef':
            page.screenshot(path=screenshots / 'az-map.png')
    action(page, 'resume-series').click()
    expect(lesson).to_have_text('İlkin mövqe')
    expect(status).to_have_text('Canlı simulyasiya', timeout=90_000)
    action(page, 'hint').click()
    expect(page.locator('[data-hint-text]')).to_contain_text('İlkin mövqe')
    page.locator('[data-block-add=home]').click()
    expect(mirror).to_contain_text('home()')
    page.locator('[data-mode=code]').click()
    draft = '# Mənim qeydim · Keep this comment\nhome(90)'
    python.fill(draft)
    action(page, 'run').click()
    expect(feedback).to_contain_text('Sətir 2')
    expect(feedback).to_contain_text('home()')
    page.screenshot(path=screenshots / 'az-python.png')
    switch('en')
    expect(lesson).to_have_text('Home pose')
    expect(python).to_have_value(draft)
    expect(status).to_have_text('Live simulation', timeout=90_000)
    page.locator('[data-mode=blocks]').click()
    expect(mirror).to_contain_text('home()')
    switch('az')
    expect(status).to_have_text('Canlı simulyasiya', timeout=90_000)
    expect(mirror).to_contain_text('home()')
    page.locator('[data-mode=code]').click()
    expect(python).to_have_value(draft)
    python.fill(draft.replace('90', ''))
    action(page, 'run').click()
    expect(feedback).to_have_attribute('data-kind', 'success', timeout=90_000)
    expect(feedback).to_contain_text('İlk Python funksiyanı')
    expect(page.get_by_role('progressbar')).to_have_attribute('aria-valuenow', '1')
    page.goto(root, wait_until='domcontentloaded')
    expect(title).to_have_text(AZ['skills'])
    switch('en')
    expect(title).to_have_text('Python Skills')
    expect(page.get_by_role('progressbar')).to_have_attribute('aria-valuenow', '1')
    page.goto(root + '?series=field&lang=az', wait_until='domcontentloaded')
    expect(status).to_have_text('Canlı simulyasiya', timeout=90_000)
    expect(lesson).to_have_text('İlk əlaqə')
    expect(page.locator('[data-readouts]')).to_contain_text('Dayağın dönüşü')
    page.screenshot(path=screenshots / 'az-field.png')

    # A tab with blocked storage must never discard an edit silently.
    page.evaluate("""() => {
        Object.defineProperty(window, 'localStorage', {get() { throw Error('blocked') }})
    }""")
    page.locator('[data-mode=code]').click()
    python.fill(draft)
    warnings = []

    def cancel(dialog):
        warnings.append(dialog.message)
        dialog.dismiss()

    page.once('dialog', cancel)
    picker.select_option('en')
    expect(picker).to_have_value('az')
    assert warnings and 'itəcək' in warnings[0]
    expect(python).to_have_value(draft)


if __name__ == '__main__':
    main(exercise, __doc__)

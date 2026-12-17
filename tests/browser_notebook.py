"""Direct Reef entry, sensor labels, guide handout and classroom printing."""
import argparse
from pathlib import Path
import os
import shutil
from playwright.sync_api import expect, sync_playwright


def inspect(page, url, folder):
    errors = []
    requests = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda request: requests.append(request.url))
    page.goto(url.rstrip('/')+'/?series=reef', wait_until='domcontentloaded')
    q = page.locator
    expect(q('[data-sim-status]')).to_have_text('Live simulation',timeout=90_000)
    assert not any('.wasm' in path for path in requests), 'Guided lessons should start independently'
    for width in (320, 390, 1024, 1440):
        page.set_viewport_size({'width':width, 'height':850})
        for site in ('blue','gold'):
            q(f'[data-locate-sensor={site}]').click()
            marker = q('.openarm-marker span')
            expect(marker).to_have_text(f'read("{site}")')
            pos = marker.bounding_box()
            assert pos['x']>=0 and pos['x']+pos['width']<=width, (pos,width)
        page.screenshot(path=folder / f'locate-{width}.png', full_page=True)
    q('[data-action=guide]').click()
    link = q('[data-reef-notebook] a')
    with page.expect_popup() as opened:
        link.click()
    notebook = opened.value
    notebook.on('pageerror', lambda e: errors.append(str(e)))
    expect(notebook.locator('table input')).to_have_count(64)
    expect(notebook.locator('[role=textbox]')).to_have_count(8)
    for width in (320, 390, 768, 1024):
        notebook.set_viewport_size({'width':width,'height':850})
        assert notebook.evaluate("document.documentElement.scrollWidth <= innerWidth")
    notebook.locator('table input').first.fill('10.8')
    notebook.locator('[role=textbox]').first.fill('12 volts meets the minimum.')
    for paper in ('A4','Letter'):
        notebook.pdf(path=folder / f'field-{paper}.pdf', format=paper, print_background=True)
    picker = notebook.locator('[data-language]')
    picker.locator('input[value="az"]').check()
    expect(notebook.locator('html')).to_have_attribute('lang', 'az')
    expect(notebook.locator('h1').first).to_have_text('Rifi xilas et · Sahə dəftəri')
    expect(notebook.locator('table input').first).to_have_accessible_name('Şamandıranı işə sal · A tədqiqatı · Mavi (V)')
    expect(notebook.locator('table input').first).to_have_value('10.8')
    expect(notebook.locator('[role=textbox]').first).to_have_text('12 volts meets the minimum.')
    assert 'lang=az' in notebook.locator('nav a').get_attribute('href')
    for width in (320, 390, 768, 1024):
        notebook.set_viewport_size({'width': width, 'height': 850})
        assert notebook.evaluate("document.documentElement.scrollWidth <= innerWidth")
        notebook.screenshot(path=folder / f'notebook-az-{width}.png')
    for paper in ('A4', 'Letter'):
        notebook.pdf(path=folder / f'field-az-{paper}.pdf', format=paper, print_background=True)
    picker.locator('input[value="en"]').check()
    expect(notebook.locator('h1').first).to_have_text('Reef Rescue field notebook')
    expect(notebook.locator('table input').first).to_have_value('10.8')
    expect(notebook.locator('[role=textbox]').first).to_have_text('12 volts meets the minimum.')
    notebook.close()
    assert not errors, errors
    print('Passed direct dive with no WebAssembly, both sensor labels, notebook forms and two print sizes.')


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--url', default='http://127.0.0.1:5173/')
    cli.add_argument('--browser', default=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium'))
    cli.add_argument('--out', type=Path, default=Path('/tmp/robotscool-notebook'))
    args = cli.parse_args()
    args.out.mkdir(parents=True,exist_ok=True)
    with sync_playwright() as pw:
        with pw.chromium.launch(executable_path=args.browser,args=['--disable-webgl']) as browser:
            inspect(browser.new_page(reduced_motion='reduce'),args.url,args.out)

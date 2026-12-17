"""Check all workbenches in tablet, laptop and large desktop layouts."""
import json

from playwright.sync_api import expect

from browser import action, main
from browser_maps import MISSIONS


SIZES = [
    (744, 1133), (768, 1024), (820, 1180), (834, 1112), (1024, 1366),
    (1024, 700), (1024, 768), (1112, 834), (1180, 820),
    # Include laptop viewports with browser controls and display scaling.
    (1280, 650), (1280, 720), (1366, 600), (1366, 650), (1440, 770),
    (1536, 754), (1536, 864), (1728, 1000), (1920, 975), (1920, 1080),
    (2560, 1350), (2560, 1440),
]

MEASURE = """() => {
  const get = s => document.querySelector(s)
  const visible = e => e && !!e.getClientRects().length
  const shown = s => [...document.querySelectorAll(s)].filter(visible)
  const overflow = e => e.scrollWidth - e.clientWidth
  const issue = []
  const rail = get('.lesson-tools'), input = get('[data-editor]')
  const action = shown('[data-action=run], [data-action=check]')[0]
  const stage = get('.bench-main').getBoundingClientRect()
  const bounds = rail.getBoundingClientRect()
  if (overflow(document.documentElement) > 0) issue.push('page wider than viewport')
  if (!action || action.getBoundingClientRect().bottom > innerHeight + 1) issue.push('primary action')
  if (bounds.left < 1 && Math.abs(bounds.top - stage.bottom) > 1) issue.push('gap below instruments')
  if (shown('.camera-tools button[aria-pressed=true]').length !== 1) issue.push('camera preset')
  if (visible(input)) {
    if (overflow(input) > 1) issue.push('horizontal code scrolling')
    const paint = get('[data-highlight]')
    const height = Math.max(input.clientHeight, paint.offsetHeight)
    if (Math.abs(input.scrollHeight - height) > 2) issue.push('highlight height')
  }
  const groups = [
    '.mission', '.mission-banner', '.mission-actions', '.goals', '.panel-head',
    '.sb-shelf', '.sb-tools', '.editor-actions', '.stage-top', '.stage-bottom',
    '.camera-tools', '.skill-tip', '.skill-lines', '.suture-arm-bar', '.header-inner',
    '.survey', '.series-trigger', '.stage-identity', '.drive-pad', '.joints', '.readout-list',
  ]
  for (const el of shown(groups.join(','))) {
    if (overflow(el) > 2) issue.push(el.className + ' overflow')
  }
  const controls = ['.camera-tools', '.stage-top', '.panel-head', '.header-inner',
                    '.editor-actions', '.mission-actions']
  for (const el of shown(controls.map(s => s + ' button').join(','))) {
    const r = el.getBoundingClientRect(), x = r.x + r.width/2, y = r.y + r.height/2
    if (y < 0 || y >= innerHeight) continue
    if (!el.contains(document.elementFromPoint(x,y))) issue.push('blocked ' + (el.dataset.action || el.innerText))
  }
  return {issue, railOverflow:rail.scrollHeight - rail.clientHeight,
    editor:visible(input) ? input.clientHeight : 0, canvas:get('[data-viewport] canvas').clientHeight}
}"""


def exercise(page, output):
    # A completed local profile opens every starter without mixing drafts.
    page.evaluate("""courses => {
        for (const [series, ids] of Object.entries(courses)) {
            const prefix = 'robotscool.progress.v2:course:' + series + ':done:'
            for (const id of ids) localStorage.setItem(prefix + id, '1')
        }
    }""", MISSIONS)
    page.goto(page.url.split('?')[0].split('#')[0] + '?series=skills#map')
    az = page.locator('html').get_attribute('lang') == 'az'
    results, issues = [], []
    for series, missions in MISSIONS.items():
        page.locator(f'[data-map-series] [data-series-choice="{series}"]').click()
        for i, mission in enumerate(missions):
            page.locator(f'[data-mission-index="{i}"]').press('Enter')
            expect(page.locator('[data-sim-status]')).to_have_text('Canlı simulyasiya' if az else 'Live simulation', timeout=90000)
            page.evaluate('document.fonts.ready')
            if series == 'skills' and i < 6:
                expect(page.locator('[data-block-host] .blocklySvg').first).to_be_visible()
            for w, h in SIZES:
                page.set_viewport_size({'width': w, 'height': h})
                page.evaluate("""() => {
                    scrollTo(0,0)
                    document.querySelector('.lesson-tools').scrollTop = 0
                    return new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))
                }""")
                row = dict(mission=mission, width=w, height=h, **page.evaluate(MEASURE))
                results.append(row)
                if row['issue']:
                    issues.append(row)
                    print('Check', row, flush=True)
                    if len(issues) <= 12:
                        page.screenshot(path=output / f'{mission}-{w}x{h}.png', full_page=True)
            # Leave the final workbench visible for browser.main's renderer
            # and network assertions. The map hides the entire viewport.
            if len(results) < len(SIZES) * sum(map(len, MISSIONS.values())):
                action(page, 'map').press('Enter')
            (output / 'measurements.json').write_text(json.dumps(results, indent=2))
            print(f'{len(results)} layouts through {mission}', flush=True)
    assert not issues, issues


if __name__ == '__main__':
    main(exercise, __doc__)

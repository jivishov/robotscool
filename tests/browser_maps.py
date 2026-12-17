"""Compare the mission maps by their rendered boxes, keyboard flow and progress states."""

import argparse
import base64
import hashlib
import json
import math
import os
import shutil
import tempfile
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


SERIES = {'skills': 'Python Skills', 'field': 'Field Crew', 'mars': 'Mars Relay',
          'medical': 'Bayou Shift', 'suturing': 'Suturing Lab','reef':'Reef Rescue'}
AZ_SERIES = {
    'skills': 'Python dərsləri', 'field': 'Sahə qrupu', 'mars': 'Mars estafeti',
    'medical': 'Bayu növbəsi', 'suturing': 'Tikiş laboratoriyası', 'reef': 'Rifi xilas et',
}
LAPTOPS = [(1902,877), (1440,770), (1366,650), (1280,650), (1366,600)]
MISSIONS = {
    'reef': 'reef-power reef-plume reef-net reef-light reef-filter reef-sort reef-sound reef-return'.split(),
    'skills': 'skills-home skills-shoulder skills-elbow skills-gripper skills-timed skills-wave skills-inspect skills-place skills-relay skills-factory'.split(),
    'field':'first-contact speak-python sweep-the-bench size-the-gap mirror-moves signal-in-threes repair-the-route special-delivery'.split(),
    'mars':'mars-carrier mars-horizon mars-seal mars-fan mars-clearance mars-lift mars-interlock mars-return mars-openarm-sample mars-openarm-sensor'.split(),
    'medical':'med-left med-right med-together med-cradle med-relay med-clearance med-dispatch med-finale'.split(),
    'suturing': 'orient parallel exchange separate continuous debug challenge suturing-openarm-interrupted suturing-openarm-mattress'.split(),
}
REFLOW = [(768,1024), (390,844)]
OVERLAY = (110,56)

MEASURE = r"""() => {
 const q=s=>document.querySelector(s), box=e=>{
  const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height};
 };
 const visible=e=>e.getClientRects().length>0;
 const maps=q('[data-map]'),head=q('[data-map-title]'),grid=q('[data-map-list]'),doc=document.documentElement;
 const progress=q('[data-progress-label]'),count=progress.getBoundingClientRect();
 const bs=[...grid.querySelectorAll('[data-mission-index]')];
 const title=e=>e.getAttribute('aria-label')||e.innerText.trim();
 const info=e=>{const cs=getComputedStyle(e);return {...box(e),font:parseFloat(cs.fontSize)}};
 const overlay=q('[data-qa-owner-overlay]'),o=overlay?.getBoundingClientRect();
 const intersects=r=>o&&Math.min(r.right,o.right)>Math.max(r.left,o.left)&&Math.min(r.bottom,o.bottom)>Math.max(r.top,o.top);
 const clipped=e=>{const r=e.getBoundingClientRect();return r.top<-.5||r.bottom>innerHeight+.5||r.left<-.5||r.right>innerWidth+.5};
 const blocked=e=>{const r=e.getBoundingClientRect();return !e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))};
 const actionable=[...maps.querySelectorAll('button')].filter(visible);
 const nested=[maps,...maps.querySelectorAll('*')].filter(visible).filter(e=>{
  const cs=getComputedStyle(e);return (/auto|scroll/.test(cs.overflowY)&&e.scrollHeight-e.clientHeight>1)||
    (/auto|scroll/.test(cs.overflowX)&&e.scrollWidth-e.clientWidth>1);
 }).map(e=>({element:e.className||e.tagName,y:e.scrollHeight-e.clientHeight,x:e.scrollWidth-e.clientWidth}));
 const cards=bs.map(e=>({name:title(e),status:e.dataset.status,disabled:e.disabled,
   mode:e.querySelector('.map-mode')?.innerText.replace(/\s+/g,' '),
   ...info(e),title:info(e.querySelector('.map-title strong')),concept:info(e.querySelector('.map-title small')),
   badge:info(e.querySelector('.map-status')),icon:box(e.querySelector('.mission-patch')),clipped:clipped(e)}));
 const clippedLabels=bs.flatMap(card=>{
  const r=card.getBoundingClientRect();
  return [...card.querySelectorAll('.map-title strong,.map-title small,.map-status,.map-mode')].filter(label=>{
   const range=document.createRange();range.selectNodeContents(label);
   return [...range.getClientRects()].some(line=>line.left<r.left-1||line.right>r.right+1||line.top<r.top-1||line.bottom>r.bottom+1);
  }).map(title);
 });
 const mapText=[...maps.querySelectorAll('h2,p,strong,small,.map-status')].filter(visible).filter(e=>e.textContent.trim());
 const overlayText=mapText.filter(e=>{const range=document.createRange();range.selectNodeContents(e);
  return [...range.getClientRects()].some(intersects)}).map(title);
 return {language:doc.lang,width:innerWidth,height:innerHeight,dpr:devicePixelRatio,scale:visualViewport.scale,
  overflowX:Math.max(0,doc.scrollWidth-innerWidth),overflowY:Math.max(0,doc.scrollHeight-innerHeight),nested,
  heading:head.innerText,headingBox:info(head),grid:box(grid),columns:getComputedStyle(grid).gridTemplateColumns,
  progress:progress.textContent,progressOverlap:visible(progress)&&(
    count.left<q('.series-trigger').getBoundingClientRect().right ||
    count.right>q('.guide-trigger').getBoundingClientRect().left),
  columnGap:parseFloat(getComputedStyle(grid).columnGap),rowGap:parseFloat(getComputedStyle(grid).rowGap),
  cards,clippedLabels,primary:actionable.filter(e=>!e.dataset.missionIndex).map(e=>({name:title(e),...box(e)})),
  outside:actionable.filter(clipped).map(title),blocked:actionable.filter(e=>!e.disabled&&!clipped(e)&&blocked(e)).map(title),
  overlayControls:actionable.filter(e=>intersects(e.getBoundingClientRect())).map(title),overlayText};
}"""

OVERLAY_JS = """([width,height])=>{
 const e=document.createElement('div');e.dataset.qaOwnerOverlay='true';e.setAttribute('aria-hidden','true');
 Object.assign(e.style,{position:'fixed',right:'0',bottom:'0',width:width+'px',height:height+'px',
  zIndex:'2147483647',background:'rgba(27,30,39,.88)',border:'2px dashed #e4bc75',
  boxSizing:'border-box',color:'white',font:'11px sans-serif',display:'grid',placeItems:'center',
  textAlign:'center',padding:'6px',pointerEvents:'auto'});e.textContent='Modeled owner control';document.body.append(e)
}"""

HIT_CENTER = '''element => {
    const box = element.getBoundingClientRect();
    const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
    return element.contains(hit);
}'''


def settle(page):
    page.evaluate("document.fonts.ready")
    page.evaluate("new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))")


def map_ready(page):
    expect(page.locator('[data-map]')).to_be_visible()
    active = page.locator('[data-map-series] [aria-pressed="true"]').get_attribute('data-series-choice')
    expect(page.locator('[data-map-list] [data-mission-index]')).to_have_count(len(MISSIONS[active]))
    settle(page)


def go_to_course(page, course):
    button = page.locator(f'[data-map-series] [data-series-choice="{course}"]')
    if button.get_attribute('aria-pressed') != 'true':
        button.press('Enter')
    expect(button).to_have_attribute('aria-pressed', 'true')
    map_ready(page)


def check_selector(page, variant, output):
    """Both the map bar and series picker offer all courses in the same order."""
    page.locator('[data-action=series]').press('Enter')
    picker = page.locator('.series-dialog')
    expect(picker).to_be_visible()
    settle(page)
    for group in ['[data-map-series]', '[data-series-choices]']:
        choices = page.locator(group + ' [data-series-choice]')
        assert choices.evaluate_all('els=>els.map(e=>e.dataset.seriesChoice)') == list(SERIES)
    assert picker.evaluate('e=>e.scrollWidth <= e.clientWidth + 1')
    if desktop_fit(variant):
        assert picker.evaluate('e=>e.scrollHeight <= e.clientHeight + 1')
    page.screenshot(path=output / f'{variant}-selector.png', animations='disabled')
    for choice in picker.locator('[data-series-choice]').all():
        choice.scroll_into_view_if_needed()
        assert choice.evaluate(HIT_CENTER)
        assert choice.evaluate('e=>e.scrollWidth <= e.clientWidth + 1')
    page.keyboard.press('Escape')
    expect(picker).to_be_hidden()


def keyboard_entry(page, index):
    """Activate the requested tile by tabbing forward from the heading."""
    page.locator('[data-map-title]').focus()
    tile = page.locator(f'[data-mission-index="{index}"]')
    for _ in range(24):
        page.keyboard.press('Tab')
        if tile.evaluate('e => e === document.activeElement'):
            break
    expect(tile).to_be_focused()
    assert tile.evaluate("e => e.matches(':focus-visible')"), 'Keyboard focus indicator missing'
    assert tile.evaluate(HIT_CENTER), 'Focused tile is covered'
    visible_title = tile.locator('.map-title strong').inner_text()
    accessible_name = tile.get_attribute('aria-label')
    assert visible_title in accessible_name, (visible_title, accessible_name)
    # A concise route label can be followed by the full workbench title in parentheses.
    expected_title = accessible_name.split(' (', 1)[1].split('). ', 1)[0] if ' (' in accessible_name else visible_title
    page.keyboard.press('Enter')
    expect(page.locator('[data-mission-title]')).to_have_text(expected_title)
    page.locator('[data-action=map]').press('Enter')
    map_ready(page)


def capture(page, course, variant, overlay, output, save_image, state):
    map_ready(page)
    page.evaluate("window.scrollTo(0, 0)")
    if overlay:
        page.evaluate(OVERLAY_JS, list(OVERLAY))
    try:
        row = page.evaluate(MEASURE)
        row.update(course=course, variant=variant, overlay=overlay, state=state)
        emblems = page.locator('[data-map-list] .mission-patch').evaluate_all(
            'icons => icons.map(icon => icon.innerHTML)'
        )
        row['iconHashes'] = [hashlib.sha256(svg.encode()).hexdigest() for svg in emblems]
        cards = row['cards']
        mission_count = len(MISSIONS[course])
        assert len(set(row['iconHashes'])) == mission_count
        assert len(cards) == mission_count and all(card['name'] for card in cards)
        if course == 'skills':
            blocks = 'Bloklar' if row['language'] == 'az' else 'Blocks'
            assert [card['mode'] for card in cards] == [blocks + ' + Python'] * 6 + ['Python'] * 4
        else:
            assert not any(card.get('mode') for card in cards)
        done = {'fresh': 0, 'frontier': mission_count - 1, 'finished': mission_count}[state]
        assert row['progress'] == f'{done} / {mission_count}'
        if state == 'fresh':
            assert cards[0]['status'] == 'current'
            assert all(card['disabled'] for card in cards[1:])
        else:
            assert all(not card['disabled'] for card in cards)
            assert cards[-1]['status'] == ('complete' if state == 'finished' else 'current')

        final_tile = page.locator(f'[data-mission-index="{mission_count - 1}"]')
        final_tile.scroll_into_view_if_needed()
        row['lastTileReachable'] = final_tile.evaluate(HIT_CENTER)
        page.evaluate('window.scrollTo(0, 0)')
        if save_image:
            parts = [variant, course]
            if state != 'fresh':
                parts.append(state)
            if overlay:
                parts.append('overlay')
            filename = '-'.join(parts) + '.png'
            if variant.startswith('zoom-'):
                # At native page zoom Playwright's CSS-sized clip captures only part
                # of the surface. An unclipped CDP capture includes the entire window.
                session = page.context.new_cdp_session(page)
                try:
                    image = session.send('Page.captureScreenshot', {
                        'format': 'png', 'fromSurface': True, 'captureBeyondViewport': False,
                    })
                    (output / filename).write_bytes(base64.b64decode(image['data']))
                finally:
                    session.detach()
            else:
                page.screenshot(path=output / filename, animations='disabled')
            row['screenshot'] = filename
        return row
    finally:
        if overlay:
            page.locator('[data-qa-owner-overlay]').evaluate('e => e.remove()')


def inspect(context, url, variants, rows, output, state='fresh', lang='en'):
    if state != 'fresh':
        # Earlier credit makes the final tile accessible through the normal map.
        seed = {}
        for course, missions in MISSIONS.items():
            prefix = f'robotscool.progress.v2:course:{course}:'
            seed[prefix + 'current'] = missions[-1]
            completed = missions if state == 'finished' else missions[:-1]
            seed.update({prefix + 'done:' + mission: '1' for mission in completed})
        context.add_init_script(
            'for (const [key, value] of Object.entries(' + json.dumps(seed) +
            ')) localStorage.setItem(key, value)'
        )

    page = context.new_page()
    page.goto(url.rstrip('/') + '/?series=skills&lang=' + lang + '#map', wait_until='domcontentloaded')
    map_ready(page)
    for variant, size, save_image in variants:
        if size:
            page.set_viewport_size({'width': size[0], 'height': size[1]})
        if save_image and state == 'fresh' and size:
            check_selector(page, variant, output)
        for course in SERIES:
            go_to_course(page, course)
            for overlay in (False, True):
                rows.append(capture(page, course, variant, overlay, output, save_image, state))
            keyboard_entry(page, 0 if state == 'fresh' else len(MISSIONS[course]) - 1)
    page.close()


def desktop_fit(variant):
    return variant.startswith('laptop-') or variant == 'zoom-150'


def uniform_sizes(group):
    """Compare tiles at the same screen size and course-completion state."""
    variant = group[0]['variant']
    problems = []
    # Long story copy may move a grid down on narrow screens after reflow.
    # The three longer routes have a fifth desktop column. Compare each
    # card with its required slot, including the centred four-tile return
    # row in Suturing Lab. Narrow maps flow in reading order.
    for row in group:
        cards, grid = row['cards'], row['grid']
        wide = row['width'] > 960
        columns = math.ceil(len(cards) / 2) if wide else 2
        pitch = (grid['w'] + row['columnGap']) / columns
        for i, card in enumerate(cards):
            line, column = divmod(i, columns)
            if wide and line == 1:
                column = columns - 1 - column - (len(cards) % 2) / 2
            expected = {
                'x': grid['x'] + column * pitch,
                'y': grid['y'] + line * (cards[0]['h'] + row['rowGap']),
                'w': pitch - row['columnGap'],
                'h': cards[0]['h'],
            }
            for key, value in expected.items():
                if abs(card[key] - value) > 1:
                    problems.append(f"{variant} {row['course']} card {i + 1}, misplaced {key}")
    heights = [row['cards'][0]['h'] for row in group]
    if max(heights) - min(heights) > 1:
        problems.append(f'{variant} unequal tile heights')
    dimensions = ['w', 'x', 'y'] if desktop_fit(variant) else ['w', 'x']
    for key in dimensions:
        values = [row['grid'][key] for row in group]
        if max(values) - min(values) > 1:
            problems.append(f'{variant} unequal grid {key}')
    for key in ['w', 'h']:
        values = [card['icon'][key] for row in group for card in row['cards']]
        if max(values) - min(values) > 1:
            problems.append(f'{variant} unequal emblem {key}')
    text_sizes = [[row['headingBox']['font'] for row in group]]
    for part in ['title', 'concept', 'badge']:
        text_sizes.append([row['cards'][0][part]['font'] for row in group])
    for values in text_sizes:
        if max(values) - min(values) > .1:
            problems.append(f'{variant} different type sizes {values}')
    return problems


def check_results(rows, baseline):
    problems = []
    for row in rows:
        tag = f"{row['course']} {row['variant']} {row['state']}"
        if row['overflowX'] or row['nested'] or row['clippedLabels'] or not row['lastTileReachable']:
            problems.append(f'{tag}, clipping or unreachable tile')
        if row['progressOverlap']:
            problems.append(f'{tag}, series progress overlaps a header button')
        if desktop_fit(row['variant']) and any(
            row[key] for key in ('overflowY', 'outside', 'blocked', 'overlayText', 'overlayControls')
        ):
            problems.append(f'{tag}, overflow or obstruction')
        if not baseline and row['state'] == 'fresh':
            az = row['language'] == 'az'
            if row['heading'] != (AZ_SERIES if az else SERIES)[row['course']]:
                problems.append(f'{tag}, missing course title')
            if not any(('Başla' if az else 'Start mission') in button['name'] for button in row['primary']):
                problems.append(f'{tag}, missing start action')
    conditions = {(row['variant'], row['state']) for row in rows}
    for variant, state in conditions:
        group = [row for row in rows if row['variant'] == variant and
                 row['state'] == state and not row['overlay']]
        problems.extend(uniform_sizes(group))
    print(f'{len(rows)} geometry rows, {len(problems)} differences or obstructions')
    if not baseline:
        assert not problems, problems[:16]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:3000/')
    parser.add_argument('--browser', default=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium'))
    parser.add_argument('--out', type=Path, default=Path('/tmp/robotscool-map-checks'))
    parser.add_argument('--lang', choices=('az', 'en'), default='en')
    parser.add_argument('--baseline', action='store_true',
                        help='Record pre-fix geometry without enforcing uniformity')
    args = parser.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)
    rows = []
    with sync_playwright() as playwright:
        chromium = playwright.chromium
        with chromium.launch(executable_path=args.browser, args=['--disable-webgl']) as browser:
            laptops = [(f'laptop-{w}x{h}', (w, h), True) for w, h in LAPTOPS]
            narrow = [(f'reflow-{w}x{h}', (w, h), True) for w, h in REFLOW]
            with browser.new_context(reduced_motion='reduce') as context:
                inspect(context, args.url, laptops + narrow, rows, args.out, lang=args.lang)
            for state in ['frontier', 'finished']:
                with browser.new_context(reduced_motion='reduce') as context:
                    variants = [(tag, size, size == (1366, 600)) for tag, size, _ in laptops]
                    if state == 'finished':
                        variants.append(('reflow-390x844', (390, 844), True))
                    inspect(context, args.url, variants, rows, args.out, state, lang=args.lang)

        # Native page zoom at a fixed window size. Pinch zoom remains at 1.
        for zoom in [1.5, 2.0]:
            with tempfile.TemporaryDirectory() as temporary:
                profile = Path(temporary) / 'Default'
                profile.mkdir()
                preferences = {'partition': {'default_zoom_level': {'x': math.log(zoom, 1.2)}}}
                (profile / 'Preferences').write_text(json.dumps(preferences))
                with chromium.launch_persistent_context(
                    temporary, no_viewport=True, executable_path=args.browser, reduced_motion='reduce',
                    args=['--disable-webgl', '--window-size=1902,964'],
                ) as context:
                    inspect(context, args.url, [(f'zoom-{int(zoom * 100)}', None, True)], rows, args.out, lang=args.lang)
                    assert math.isclose(rows[-1]['dpr'], zoom, abs_tol=.01)
                    assert rows[-1]['scale'] == 1

    (args.out / 'maps.json').write_text(json.dumps(rows, indent=2) + '\n')
    assert all(row['language'] == args.lang for row in rows)
    check_results(rows, args.baseline)


if __name__ == '__main__':
    main()

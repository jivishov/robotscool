"""Open every available robot rig on each mission and run representative programs."""
from pathlib import Path
from playwright.sync_api import Page, expect
from browser import action, main, run_program, SOLUTIONS
from browser_mars import select_series, photograph
from browser_maps import SERIES, MISSIONS
from browser_skills import PLACE
from browser_openarm import SAMPLE, SENSOR, INTERRUPTED, MATTRESS
from browser_medical import FINALE
from browser_suturing import exchange
from browser_reef import programs

# Load a completed local profile so all 53 workbenches can be visited in any
# order. Completion is checked from the visible run result on each replay.
replays={
    'skills-place': {'so101':PLACE},
    'special-delivery': {'openarm':SOLUTIONS[-1]},
    'mars-openarm-sample': {'openarm':SAMPLE,'so101':SAMPLE},
    'mars-openarm-sensor': {'so101':SENSOR},
    'med-finale': {'dual-openarm':FINALE,'openarm':FINALE,'so101':FINALE},
    'exchange': {value:exchange('left','right') for value in ['dual-openarm','openarm','so101']},
    'suturing-openarm-interrupted': {'openarm':INTERRUPTED},
    'suturing-openarm-mattress': {'so101':MATTRESS},
    'reef-return': {value:'\n'.join(programs['reef-return']) for value in ['openarm','so101']},
}


def switch_robot(page, model, remember=False):
    action(page, 'robot').press('Enter')
    dialog = page.locator('.robot-dialog')
    expect(dialog).to_be_visible()
    expect(dialog.locator('[data-robot-choice][aria-pressed=true]')).to_have_count(1)
    if remember:
        dialog.locator('[data-robot-default]').check()
    dialog.locator(f'[data-robot-choice="{model}"]').press('Enter')
    expect(dialog).not_to_be_visible()
    check_model(page,model)


def expect_live(page):
    # Pass --url '…/?lang=az' to replay the entire matrix in Azerbaijani.
    az = page.locator('html').get_attribute('lang') == 'az'
    expect(page.locator('[data-sim-status]')).to_have_text(
        'Canlı simulyasiya' if az else 'Live simulation', timeout=90000)


def check_model(page, model):
    expect_live(page)
    canvas = page.locator('[data-viewport] canvas')
    expect(canvas).to_have_count(1)
    expect(canvas).to_have_attribute('data-robot', model)
    expect(canvas).to_be_visible()
    expect(page.locator('#app')).to_have_attribute('data-robot', model)
    expect(action(page,'robot')).to_be_enabled()


def inspect_robots(page:Page, screenshots:Path):
    action(page,'resume-series').click()
    expect(action(page,'run')).to_be_enabled(timeout=120000)
    page.locator('[data-block-add=home]').click()
    expect(page.locator('[data-generated-python]')).to_contain_text('home()')
    switch_robot(page,'so101',True)
    expect(page.locator('[data-generated-python]')).to_contain_text('home()')
    page.locator('[data-playback-speed] input[value="2"]').check()
    action(page,'run').click()
    expect(page.locator('[data-feedback]')).to_have_attribute('data-kind','success')
    action(page,'next').click()
    check_model(page,'so101')
    page.locator('[data-mode=code]').click()
    draft='home()\nshoulder(5)\n# keep my work'
    page.locator('[data-editor]').fill(draft)
    switch_robot(page,'openarm')
    expect(page.locator('[data-editor]')).to_have_value(draft)
    expect(page.locator('[data-progress-label]')).to_have_text('1 / 10')
    page.reload(wait_until='domcontentloaded')
    check_model(page,'openarm')
    expect(page.locator('[data-editor]')).to_have_value(draft)
    page.evaluate("""courses=>{
        for(const [series,ids] of Object.entries(courses)){
            const p='robotscool.progress.v2:course:'+series+':';
            for(const id of ids) localStorage.setItem(p+'done:'+id,'1');
        }
    }""",MISSIONS)
    page.reload(wait_until='domcontentloaded')
    check_model(page,'openarm')

    opened=0
    for series in SERIES:
        if series!='skills':
            select_series(page,series)
        for i,mission in enumerate(MISSIONS[series]):
            if not page.locator('[data-map]').is_visible():
                action(page,'map').click()
            page.locator(f'[data-mission-index="{i}"]').press('Enter')
            expect_live(page)
            advanced='-openarm-' in mission or series=='reef'
            paired=advanced or series in ['medical','suturing']
            current=page.locator('#app').get_attribute('data-robot')
            action(page,'robot').click()
            choices=page.locator('[data-robot-choice]').evaluate_all("els=>els.map(el=>el.dataset.robotChoice)")
            required={'so101','openarm'}
            if paired:
                required.add('dual-openarm')
            if paired and not advanced:
                required.add('dual-so101')
            assert set(choices)==required, (series,mission,choices)
            if i==0:
                photograph(page,screenshots / f'{series}-picker.png')
            page.keyboard.press('Escape')
            for model in [current]+[c for c in choices if c!=current]:
                if model!=current:
                    switch_robot(page,model)
                else:
                    check_model(page,model)
                overview=action(page,'camera-robot')
                if model=='dual-openarm':
                    expect(overview).to_be_visible()
                    canvas=page.locator('[data-viewport] canvas')
                    overview.click()
                    expect(canvas).to_have_attribute('data-view','robot')
                    action(page,'camera-home').click()
                    expect(canvas).not_to_have_attribute('data-view','robot')
                else:
                    expect(overview).to_be_hidden()
                clamp=paired and not model.startswith('dual')
                assert page.locator('#app').evaluate("e=>e.hasAttribute('data-clamp')")==clamp
                opened+=1
                if i==0:
                    photograph(page,screenshots / f'{series}-{model}.png')
                if model in replays.get(mission,{}):
                    run_program(page,replays[mission][model],'success')
                    photograph(page,screenshots / f'{mission}-{model}-success.png')
            print(f'{opened} robot visits · {mission} · {choices}',flush=True)
    assert opened==148, opened


if __name__=='__main__':
    main(inspect_robots,__doc__)

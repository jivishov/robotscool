"""Exercise manual rover controls and read only the instruments shown to the learner."""

import json
import re
import subprocess
from pathlib import Path

from playwright.sync_api import Page, expect

from browser import action


# Use the same scaled station route that the published map teaches. The checks
# below independently measure the resulting position, heading and arm interlock.
def load_routes():
    root = Path(__file__).resolve().parents[1]
    script = "import { ROUTES } from './src/sim/routes.js'; process.stdout.write(JSON.stringify(ROUTES))"
    result = subprocess.run(['node', '--input-type=module', '-e', script], cwd=root,
                            check=True, capture_output=True, text=True)
    return [(leg['target']['name'], leg['turnDegrees'], leg['distanceCm'])
            for leg in json.loads(result.stdout)]


ROUTES = load_routes()


def route_program(chapter, code, *, parking=True):
    _, turn, distance = ROUTES[chapter - 1]
    moves = []
    if turn:
        moves.append(f'rover.turn({turn})')
    moves.append(f'rover.drive({distance})')
    if parking:
        moves.append('rover.park()')
    if code:
        moves.append(code)
    return '\n'.join(moves)


def rover_button(page, name):
    return page.locator(f'button[data-rover="{name}"]')


def reading(page, item):
    text = page.locator(f'[data-rover-{item}]').inner_text().replace('−', '-')
    value = re.search(r'[-+]?\d+(?:\.\d+)?', text)
    assert value, (item, text)
    return float(value.group())


def settled(page):
    expect(rover_button(page, 'forward')).to_be_enabled(timeout=90_000)


def drive_key(page, key):
    driver = rover_button(page, 'forward')
    expect(driver).to_be_enabled(timeout=90_000)
    driver.press(key)
    settled(page)


def capture(page, output):
    page.screenshot(path=output, animations='disabled')
    canvas = page.locator('[data-viewport] canvas')
    canvas.screenshot(path=output.with_stem(output.stem + '-stage'))
    return {
        'range_cm': reading(page, 'range'), 'heading_degrees': reading(page, 'heading'),
        'phase': page.locator('[data-rover-phase]').inner_text(),
        'destination': page.locator('[data-rover-target]').inner_text()
    }


def drive_intro(page: Page, screenshots: Path):
    dock = page.locator('[data-rover-dock]')
    expect(dock).to_be_visible()
    expect(page.locator('[data-rover-target]')).to_contain_text('Whisper Dish')
    slider = page.locator('[data-joint="base"]')
    expect(slider).to_be_disabled()
    initial_range = reading(page, 'range')
    initial_bearing = reading(page, 'heading')
    assert 18 <= initial_range <= 22, initial_range
    # Setting the brake at Ember Base cannot unlock the arm at Whisper Dish.
    rover_button(page, 'park').press('Enter')
    settled(page)
    expect(slider).to_be_disabled()
    telemetry = {'start': capture(page, screenshots / 'rover-start.png')}

    # Compare scene pixels from the same camera before and after steering.
    stage = page.locator('[data-viewport] canvas')
    action(page, 'camera-rover').click()
    initial_view = stage.screenshot()
    drive_key(page, 'ArrowLeft')
    turn = (reading(page, 'heading') - initial_bearing + 180) % 360 - 180
    assert 10 <= turn <= 20, turn
    assert stage.screenshot() != initial_view
    drive_key(page, 'ArrowRight')
    corrected = (reading(page, 'heading') - initial_bearing + 180) % 360 - 180
    assert abs(corrected) <= 3, corrected

    drive_key(page, 'ArrowUp')
    halfway = reading(page, 'range')
    assert 7 <= halfway <= 13, halfway
    assert stage.screenshot() != initial_view
    telemetry['halfway'] = capture(page, screenshots / 'rover-halfway.png')
    drive_key(page, 'ArrowDown')
    assert abs(reading(page, 'range') - initial_range) <= 2

    # Brake during travel, then reset the full mission to its starting landmark.
    rover_button(page, 'forward').press('ArrowUp')
    rover_button(page, 'park').press('Enter')
    settled(page)
    expect(slider).to_be_disabled()
    action(page, 'reset').click()
    settled(page)
    assert abs(reading(page, 'range') - initial_range) <= 2
    expect(slider).to_be_disabled()

    drive_key(page, 'ArrowUp')
    drive_key(page, 'ArrowUp')
    assert reading(page, 'range') <= 2
    # Arrival alone leaves the arm locked. A parked rover facing away from
    # the stop must also be rejected before the correctly aligned attempt.
    expect(slider).to_be_disabled()
    drive_key(page, 'ArrowLeft')
    drive_key(page, 'p')
    expect(slider).to_be_disabled()
    telemetry['wrong_bearing'] = capture(page, screenshots / 'rover-wrong-bearing.png')
    drive_key(page, 'ArrowRight')
    drive_key(page, 'p')
    expect(slider).to_be_enabled(timeout=90_000)
    telemetry['docked'] = capture(page, screenshots / 'rover-docked.png')
    dock.screenshot(path=screenshots / 'parked-dashboard.png')

    action(page, 'camera-top').click()
    overhead = stage.screenshot()
    action(page, 'camera-arm').click()
    assert stage.screenshot() != overhead
    capture(page, screenshots / 'rover-arm-view.png')
    (screenshots / 'drive-readings.json').write_text(json.dumps(telemetry, indent=2) + '\n')
    action(page, 'camera-rover').click()
    print(f'    Rover range {initial_range:g} → {halfway:g} → {reading(page, "range"):g} cm, '
          f'measured steering {turn:g}°, aligned parking unlocked the mounted arm.', flush=True)

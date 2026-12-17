"""Exercise the built learner portal in a fresh, local Chromium profile.

Run ``python tests/browser.py --help`` for the browser, URL and screenshot options.
"""

import argparse
import os
from pathlib import Path
import shutil
from urllib.parse import parse_qsl, urlencode, urlparse

from playwright.sync_api import Page, expect, sync_playwright


def open_field(page: Page, url: str, lang: str = 'en') -> None:
    """Start the original slider course through its public link, then test normal resume behavior."""
    target = urlparse(url)
    query = [(k, v) for k, v in parse_qsl(target.query, keep_blank_values=True) if k != 'series']
    page.goto(target._replace(query=urlencode(query + [('series', 'field')])).geturl(),
              wait_until='domcontentloaded')
    expect(page.locator('[data-mission-title]')).to_have_text('İlk əlaqə' if lang == 'az' else 'First contact')
    # A persistent ?series=field would mask saved navigation whenever the test reloads.
    page.evaluate('url => history.replaceState(history.state, "", url)',
                  target._replace(query=urlencode(query), fragment='workbench').geturl())


def verify_layout(page: Page, size: tuple[int, int], screenshots: Path) -> None:
    screenshots.mkdir(parents=True, exist_ok=True)
    width, height = size
    page.set_viewport_size({"width": width, "height": height})
    canvas = page.locator("canvas").first
    expect(canvas).to_be_visible()
    bounds = canvas.bounding_box()
    assert bounds and bounds["width"] > 300 and bounds["height"] > 180, bounds
    page.wait_for_function("document.documentElement.scrollWidth <= innerWidth + 1")
    page.evaluate("window.scrollTo(0, 0)")
    page.screenshot(path=screenshots / f"bench-{width}x{height}.png", full_page=True,
                    animations="disabled")


def check_start_layout(page: Page) -> None:
    """Measure a newly opened chapter before expanding help or submitting a program."""
    original = page.viewport_size
    for width, height in [(1440, 770), (1366, 650), (1268, 585)]:
        page.set_viewport_size({"width": width, "height": height})
        page.evaluate("new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")
        geometry = page.locator('.lesson-tools').evaluate("""rail => {
            const root = document.documentElement;
            const visible = [...rail.querySelectorAll('button,input,textarea')]
                .filter(item => item.getClientRects().length);
            return {
                pageX: root.scrollWidth - innerWidth,
                pageY: root.scrollHeight - innerHeight,
                panel: rail.scrollHeight - rail.clientHeight,
                outside: visible.filter(item => {
                    const r = item.getBoundingClientRect();
                    return r.y < -1 || r.bottom > innerHeight + 1 ||
                        r.left < -1 || r.right > innerWidth + 1;
                }).map(item => item.getAttribute('aria-label') || item.textContent.trim())
            };
        }""")
        assert geometry == {'pageX': 0, 'pageY': 0, 'panel': 0, 'outside': []}, (width, height, geometry)
    if original:
        page.set_viewport_size(original)


def action(page: Page, name: str):
    return page.locator(f'button[data-action="{name}"]:visible')


def keyboard_angle(page: Page, joint: str, target: float) -> None:
    slider = page.locator(f'input[type="range"][data-joint="{joint}"]')
    expect(slider).to_be_enabled()
    slider.focus()
    low = float(slider.get_attribute("min"))
    high = float(slider.get_attribute("max"))
    # Page keys make coarse moves. Use single-degree arrow keys to finish.
    page_step = max(1, round((high - low) / 10))
    for _ in range(int(abs(target - float(slider.input_value())) / page_step)):
        page.keyboard.press("PageUp" if target > float(slider.input_value()) else "PageDown")
    difference = target - float(slider.input_value())
    step = float(slider.get_attribute("step") or 1)
    key = "ArrowRight" if difference > 0 else "ArrowLeft"
    for _ in range(round(abs(difference) / step)):
        page.keyboard.press(key)
    expect(slider).to_be_focused()
    assert float(slider.input_value()) == target, (joint, slider.input_value(), target)


def advance(page: Page) -> None:
    title = page.locator("[data-mission-title]")
    previous = title.inner_text()
    action(page, "next").click()
    expect(title).not_to_have_text(previous)
    print(f"  {title.inner_text()}", flush=True)


SOLUTIONS = [
    "arm.base(-25)",
    "arm.base(25)\narm.base(-25)\narm.base(0)",
    "arm.gripper(20)\narm.gripper(70)",
    "span = 35\narm.base(span)\narm.base(-span)",
    "for pulse in range(3):\n    arm.gripper(15)\n    arm.gripper(65)",
    "arm.base(-40)\narm.gripper(65)\narm.base(0)",
    "dock = -66\narm.gripper(-8)\narm.shoulder(dock - 10)\narm.base(30)\narm.shoulder(dock)\narm.gripper(54)",
]


def run_program(page: Page, code: str, outcome: str, detail: str | None = None) -> str:
    az = page.locator('html').get_attribute('lang') == 'az'
    editor = page.get_by_role("textbox", name="Python redaktoru" if az else "Python editor")
    expect(editor).to_be_visible()
    editor.fill(code)
    run = action(page, "run")
    # Once the bench has loaded, interpreting and running code should need no network.
    requests = []
    def record(request):
        if urlparse(request.url).scheme in {"http", "https"}:
            requests.append((request.method, urlparse(request.url).path))
    page.on("request", record)
    editor.press("Control+Enter")
    feedback = page.locator("[data-feedback]")
    # Longer traverses still step real wheel contacts on every rendered frame.
    timeout = 300_000 if "rover.drive(" in code else 90_000
    expect(feedback).to_have_attribute("data-kind", outcome, timeout=timeout)
    expect(run).to_be_enabled(timeout=timeout)
    page.remove_listener("request", record)
    assert not requests, requests
    text = feedback.inner_text()
    if detail:
        assert detail.lower() in text.lower(), (detail, text)
    print(f"    {outcome} · {text.splitlines()[0]}", flush=True)
    return text


def exercise_portal(page: Page, screenshots: Path) -> None:
    feedback = page.locator("[data-feedback]")
    check = action(page, "check")
    title = page.locator("[data-mission-title]")
    print(f"  {title.inner_text()}", flush=True)
    expect(check).to_be_enabled(timeout=90_000)
    check_start_layout(page)
    verify_layout(page, (1440, 960), screenshots)
    verify_layout(page, (768, 1024), screenshots)
    action(page, "map").press("Enter")
    stations = page.locator('[data-mission-index]')
    locked = page.locator('[data-mission-index][data-status="locked"]')
    expect(locked).to_have_count(7)
    for station in locked.all():
        expect(station).to_be_disabled()
        assert "locked" in station.get_attribute("aria-label").lower()
    emblems = stations.locator('.mission-patch[aria-hidden="true"]')
    expect(emblems).to_have_count(8)
    patches = emblems.evaluate_all('items => items.map(item => item.innerHTML)')
    assert len(set(patches)) == 8, "Each station should have its own illustration"
    for _ in range(12):
        if page.locator('[data-mission-index="0"]:focus').count():
            break
        page.keyboard.press("Tab")
    expect(stations.first).to_be_focused()
    page.keyboard.press("Enter")
    hero = page.locator('[data-mission-patch] .mission-patch')
    expect(hero).to_be_visible()
    assert hero.inner_html() == patches[0]
    action(page, "guide").click()
    expect(page.get_by_role("dialog")).to_be_visible()
    page.keyboard.press("Escape")
    expect(page.get_by_role("dialog")).to_have_count(0)
    canvas = page.locator("canvas").first
    home_view = canvas.screenshot()
    action(page, "camera-top").click()
    assert canvas.screenshot() != home_view, "Changing camera should change the rendered pixels"
    action(page, "camera-home").click()
    action(page, "expand").click()
    expect(action(page, "expand")).to_have_attribute("aria-pressed", "true")
    page.keyboard.press("Escape")
    expect(action(page, "expand")).to_have_attribute("aria-pressed", "false")
    check.click()
    expect(feedback).to_have_attribute("data-kind", "error")
    expect(page.get_by_role("progressbar")).to_have_attribute("aria-valuenow", "0")
    action(page, "reset").click()
    page.reload(wait_until="domcontentloaded")
    expect(check).to_be_enabled(timeout=90_000)
    action(page, "map").press("Enter")
    expect(stations.first).to_have_attribute("data-status", "current")
    expect(locked).to_have_count(7)
    expect(page.locator('[data-status="complete"]')).to_have_count(0)
    stations.first.press("Enter")
    hint = action(page, "hint")
    hint.click()
    hint_text = page.locator("[data-hint-text]")
    expect(hint_text).to_be_visible()
    first_hint = hint_text.inner_text()
    hint.click()
    expect(hint_text).not_to_have_text(first_hint)
    second_hint = hint_text.inner_text()
    hint.click()
    expect(hint_text).not_to_have_text(second_hint)
    expect(hint).to_be_disabled()
    keyboard_angle(page, "base", 30)
    goals = page.locator("[data-goal-list] li")
    expect(goals.nth(0)).to_have_attribute("data-met", "true")
    expect(goals.nth(1)).to_have_attribute("data-met", "false")
    expect(page.locator("[data-mirror-code]")).to_contain_text("arm.gripper(54)")
    keyboard_angle(page, "gripper", 25)
    expect(goals.nth(0)).to_have_attribute("data-met", "true")
    expect(goals.nth(1)).to_have_attribute("data-met", "true")
    expect(page.locator("[data-mirror-code]")).to_contain_text("arm.base(30)")
    expect(page.locator("[data-mirror-code]")).to_contain_text("arm.gripper(25)")
    page.locator('[data-mode="code"]').click()
    editor = page.get_by_role("textbox", name="Python editor")
    expect(editor).to_have_value("arm.base(30)\narm.gripper(25)")
    edited_example = "arm.base(30)\n# Try a smaller closing angle\narm.gripper(20)"
    editor.fill(edited_example)
    page.locator('[data-mode="sliders"]').click()
    page.locator('[data-mode="code"]').click()
    expect(editor).to_have_value(edited_example)
    page.locator('[data-mode="sliders"]').click()
    check.click()
    expect(feedback).to_have_attribute("data-kind", "success", timeout=30_000)
    page.set_viewport_size({"width": 1366, "height": 768})
    readouts = page.get_by_role("region", name="Measured joint angles")
    expect(readouts).to_be_visible()
    for label, target in [("Base turn", 30), ("Gripper", 25)]:
        value = readouts.get_by_text(label, exact=True).locator("..").locator("dd").inner_text()
        assert abs(float(value.rstrip("°")) - target) <= 2, (label, value, target)
        print(f"    Measured {label}: {value}", flush=True)
    advance(page)
    check_start_layout(page)
    second = title.inner_text()
    page.reload(wait_until="domcontentloaded")
    expect(title).to_have_text(second, timeout=60_000)
    expect(action(page, "run")).to_be_enabled(timeout=90_000)
    verify_layout(page, (768, 1024), screenshots / "python")
    page.set_viewport_size({"width": 1000, "height": 760})
    starter = editor.input_value()
    for incorrect in ["arm.base(25)", "import os", "arm.base(999)", "arm.base("]:
        run_program(page, incorrect, "error")
    action(page, "reset").click()
    expect(editor).to_have_value(starter)
    editor.fill("for step in range(6):\n    arm.base(20)\n    arm.base(0)")
    editor.press("Control+Enter")
    expect(action(page, "run")).to_be_disabled()
    action(page, "reset").click()
    expect(editor).to_have_value(starter)
    expect(action(page, "run")).to_be_enabled()
    expect(feedback).to_have_attribute("data-kind", "info")
    action(page, "map").click()
    expect(page.locator('[data-status="complete"]')).to_have_count(1)
    expect(page.locator('[data-mission-index="1"]')).to_have_attribute('data-status', 'current')
    page.locator('[data-mission-index="1"]').press('Enter')
    for number, solution in enumerate(SOLUTIONS, start=2):
        assert hero.inner_html() == patches[number - 1], f"Unexpected art for mission {number}"
        if number > 2:
            check_start_layout(page)
        if number == 3:
            run_program(page, "arm.base(0)", "error")
        if number == 4:
            run_program(page, "arm.gripper(20)\narm.gripper(40)", "error")
        if number == 5:
            run_program(page, "arm.base(35)\narm.base(-35)", "error")
        if number == 6:
            run_program(page, "\n".join(["arm.gripper(15)", "arm.gripper(65)"] * 3), "error")
            run_program(page, "for pulse in range(99):\n    arm.gripper(65)", "error")
        if number == 7:
            run_program(page, editor.input_value(), "error")
            expect(editor).to_have_attribute("aria-invalid", "true")
            expect(page.locator(".active-line")).to_have_text("02")
        if number == 8:
            run_program(page, "dock = -66\narm.base(30)\narm.shoulder(dock)\narm.gripper(54)", "error")
        run_program(page, solution, "success")
        if number != 8:
            advance(page)
    page.set_viewport_size({"width": 1440, "height": 960})
    page.evaluate("window.scrollTo(0, 0)")
    page.screenshot(path=screenshots / "delivery.png", full_page=True, animations="disabled")
    expect(page.get_by_role("progressbar")).to_have_attribute("aria-valuenow", "8")
    page.reload(wait_until="domcontentloaded")
    expect(action(page, "run")).to_be_enabled(timeout=90_000)
    expect(title).to_have_text("Special delivery")
    action(page, "map").click()
    expect(page.locator('[data-mission-index][data-status="complete"]')).to_have_count(8)
    page.locator('[data-mission-index="0"]').click()
    expect(title).to_have_text("First contact")


def main(exercise=exercise_portal, description=__doc__, *, start_in_field=False) -> None:
    parser = argparse.ArgumentParser(description=description)
    parser.add_argument("--url", default="http://127.0.0.1:3000/")
    parser.add_argument("--browser", default=os.environ.get("CHROMIUM_PATH") or shutil.which("chromium"),
                        help="Chromium executable, or omit to use Playwright's installed browser")
    parser.add_argument("--no-webgl", action="store_true",
                        help="Disable WebGL to verify the software-rendered bench")
    parser.add_argument("--screenshots", type=Path, default=Path("/tmp/robotscool-browser"))
    args = parser.parse_args()
    args.screenshots.mkdir(parents=True, exist_ok=True)
    expect.set_options(timeout=30_000)
    with sync_playwright() as playwright:
        flags = ["--disable-dev-shm-usage"]
        if args.no_webgl:
            flags.append("--disable-webgl")
        else:
            flags.extend(["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        browser = playwright.chromium.launch(executable_path=args.browser, args=flags)
        context = browser.new_context(viewport={"width": 1440, "height": 960}, reduced_motion="reduce")
        page = context.new_page()
        # Loading a second WebGL scene can compile shaders on CPU-only test machines.
        page.set_default_timeout(90_000)
        if args.no_webgl:
            assert not page.evaluate("!!document.createElement('canvas').getContext('webgl2')")
        page_errors, failed_responses, wasm_responses, external_requests, submissions = [], [], [], [], []
        page.on("pageerror", lambda error: page_errors.append(str(error)))
        origin = urlparse(args.url).netloc

        def record_response(response):
            path = urlparse(response.url).path
            if response.status >= 400:
                failed_responses.append((path, response.status))
            if path.endswith(".wasm"):
                wasm_responses.append((path, response.status))

        def record_request(request):
            url = urlparse(request.url)
            if url.scheme in {"http", "https"} and url.netloc != origin:
                external_requests.append(url.netloc)
            if request.method not in {"GET", "HEAD"}:
                submissions.append((request.method, url.path))

        page.on("response", record_response)
        page.on("request", record_request)
        try:
            if start_in_field:
                open_field(page, args.url)
            else:
                page.goto(args.url, wait_until="domcontentloaded")
            exercise(page, args.screenshots)
        except Exception:
            page.screenshot(path=args.screenshots / "failure.png", full_page=True)
            print(page.locator("body").inner_text(), flush=True)
            print(f"Page errors: {page_errors}; HTTP failures: {failed_responses}", flush=True)
            raise
        if args.no_webgl:
            expect(page.locator('[data-renderer="canvas2d"]')).to_be_visible()
        else:
            assert page.locator("[data-viewport] canvas").evaluate("e => !!e.getContext('webgl2')")
        assert any(status == 200 for _, status in wasm_responses), wasm_responses
        assert all(status in (200, 304) for _, status in wasm_responses), wasm_responses
        assert not page_errors, page_errors
        assert not failed_responses, failed_responses
        assert not external_requests, external_requests
        assert not submissions, submissions
        print(f"Chromium {browser.version}. MuJoCo responses: {wasm_responses}. "
              f"Screenshots: {args.screenshots.resolve()}")
        browser.close()


if __name__ == "__main__":
    main(start_in_field=True)

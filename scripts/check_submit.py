import os, sys
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass
from playwright.sync_api import sync_playwright

SHOTS = os.path.join(os.path.dirname(__file__), "..", "test-artifacts")
BASE = "http://localhost:3000"


def probe(pg, label):
    btns = pg.eval_on_selector_all(
        "#panel-nominate button",
        "els => els.map(e => ({t: (e.textContent||'').trim().slice(0,30), type: e.type, vis: !!(e.offsetWidth||e.offsetHeight)}))",
    )
    submit = pg.locator('#panel-nominate button[type="submit"]')
    print(f"--- {label} ---")
    print("buttons:", btns)
    print("submit count:", submit.count(), "visible:", submit.is_visible() if submit.count() else False)


with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    for w, h, tag in [(1440, 900, "desktop"), (390, 780, "mobile")]:
        pg = b.new_context(viewport={"width": w, "height": h}).new_page()
        pg.goto(f"{BASE}#nominate", wait_until="load")
        pg.wait_for_timeout(800)
        # fill a nominee to mimic the user
        pg.fill('#panel-nominate input[name="nominee-0-fullName"]', "Test")
        probe(pg, tag)
        pg.screenshot(path=os.path.join(SHOTS, f"submit-{tag}.png"), full_page=True)
        pg.close()
    b.close()

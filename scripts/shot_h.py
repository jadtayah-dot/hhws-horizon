import os, sys
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass
from playwright.sync_api import sync_playwright

SHOTS = os.path.join(os.path.dirname(__file__), "..", "test-artifacts")
with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    pg = b.new_context(viewport={"width": 1440, "height": 1000}).new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto("http://localhost:3000#horizon-2025", wait_until="load")
    pg.wait_for_timeout(2500)
    pg.screenshot(path=os.path.join(SHOTS, "upd-horizon.png"))
    print("errors:", errs[:5])
    b.close()

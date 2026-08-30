import os, sys
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass
from playwright.sync_api import sync_playwright

BASE = "http://localhost:3000"
SHOTS = os.path.join(os.path.dirname(__file__), "..", "test-artifacts")

with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    pg = b.new_context(viewport={"width": 1440, "height": 900}).new_page()
    for tab, name in [("organizers", "org"), ("nominate", "nom")]:
        pg.goto(f"{BASE}#{tab}", wait_until="load")
        pg.wait_for_timeout(3500)  # let external images load
        pg.screenshot(path=os.path.join(SHOTS, f"upd-{name}-full.png"), full_page=True)
        print("shot", name)
    b.close()

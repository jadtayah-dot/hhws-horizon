import os, sys
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass
from playwright.sync_api import sync_playwright

SHOTS = os.path.join(os.path.dirname(__file__), "..", "test-artifacts")
with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    pg = b.new_context(viewport={"width": 1366, "height": 850}).new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto("http://localhost:3000#horizon-2025", wait_until="load")
    pg.wait_for_timeout(1500)
    # scroll the featured video into view
    pg.locator("figure video").first.scroll_into_view_if_needed()
    pg.wait_for_timeout(2500)
    info = pg.eval_on_selector(
        "figure video",
        "v => ({w: v.videoWidth, h: v.videoHeight, ready: v.readyState, paused: v.paused, muted: v.muted})",
    )
    print("video:", info)
    print("errors:", errs[:5])
    pg.screenshot(path=os.path.join(SHOTS, "video-desktop.png"))
    # mobile
    pg2 = b.new_context(viewport={"width": 390, "height": 780}).new_page()
    pg2.goto("http://localhost:3000#horizon-2025", wait_until="load")
    pg2.wait_for_timeout(1200)
    pg2.locator("figure video").first.scroll_into_view_if_needed()
    pg2.wait_for_timeout(2000)
    pg2.screenshot(path=os.path.join(SHOTS, "video-mobile.png"))
    b.close()

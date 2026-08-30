import sys
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass
from playwright.sync_api import sync_playwright

BASE = "http://localhost:3000"
with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    pg = b.new_context(viewport={"width": 1440, "height": 900}).new_page()
    errs = []
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(f"{BASE}#organizers", wait_until="load")
    pg.wait_for_timeout(1500)
    # scroll to bottom to trigger lazy images
    pg.evaluate("window.scrollTo(0, document.body.scrollHeight)")
    pg.wait_for_timeout(2500)
    cards = pg.locator("#panel-organizers article").count()
    names = pg.locator("#panel-organizers h4").all_inner_texts()
    imgs = pg.eval_on_selector_all(
        "#panel-organizers img",
        "els => els.map(e => ({alt: e.alt, w: e.naturalWidth, loaded: e.complete && e.naturalWidth>0}))",
    )
    print("article cards:", cards)
    print("headings:", names)
    print("images:", len(imgs), "loaded:", sum(1 for i in imgs if i["loaded"]), "broken:",
          [i["alt"] for i in imgs if not i["loaded"]])
    print("console errors:", errs[:10])
    pg.screenshot(path="test-artifacts/upd-org-bottom.png", full_page=True)
    b.close()

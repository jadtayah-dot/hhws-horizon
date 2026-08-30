import sys
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass
from playwright.sync_api import sync_playwright

BASE = "http://localhost:3000"
with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    pg = b.new_context(viewport={"width": 1280, "height": 720}).new_page()
    all_ok = True
    for tab in ["overview", "about", "nominate", "organizers", "horizon-2025"]:
        pg.goto(f"{BASE}#{tab}", wait_until="load")
        pg.wait_for_timeout(1400)  # allow resize/recalc
        pg.evaluate("window.scrollTo(0,0)")
        pg.wait_for_timeout(300)
        max_scroll = pg.evaluate(
            "Math.max(0, document.documentElement.scrollHeight - window.innerHeight)"
        )
        pg.mouse.move(640, 360)
        # plenty of wheel input to exceed the page height
        for _ in range(40):
            pg.mouse.wheel(0, 800)
            pg.wait_for_timeout(40)
        pg.wait_for_timeout(1500)  # let Lenis settle
        reached = pg.evaluate("window.scrollY")
        ok = reached >= max_scroll - 60
        all_ok = all_ok and ok
        print(
            f"#{tab}: reached {reached:.0f} of max {max_scroll:.0f}  "
            f"{'PASS' if ok else 'FAIL — stops short'}"
        )
    print("\nRESULT:", "ALL PASS" if all_ok else "SOME FAIL")
    b.close()

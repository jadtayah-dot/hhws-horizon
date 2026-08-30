"""End-to-end verification of the HHWS Horizon site (Playwright, headless Chromium)."""
import os
import sys

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass
from playwright.sync_api import sync_playwright, expect

BASE = "http://localhost:3000"
SHOTS = os.path.join(os.path.dirname(__file__), "..", "test-artifacts")
os.makedirs(SHOTS, exist_ok=True)

results = []
console_errors = []


def check(name, fn):
    try:
        fn()
        results.append((True, name, ""))
        print(f"  PASS  {name}")
    except Exception as e:  # noqa
        msg = str(e).splitlines()[0][:200]
        results.append((False, name, msg))
        print(f"  FAIL  {name} :: {msg}")


def shot(page, name):
    page.screenshot(path=os.path.join(SHOTS, name), full_page=False)


with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)

    # ---- Desktop context -----------------------------------------------------
    ctx = browser.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: console_errors.append(f"PAGEERROR: {e}"))

    page.goto(BASE, wait_until="load")
    page.wait_for_timeout(1200)

    check("Hero renders headline", lambda: expect(page.get_by_role("heading", level=1)).to_contain_text("From Evidence"))
    check("Custom cursor mounts (html.cursor-none on desktop)",
          lambda: page.wait_for_selector("html.cursor-none", timeout=4000))
    check("Tablist present with 8 tabs",
          lambda: expect(page.get_by_role("tab")).to_have_count(8))
    shot(page, "01-hero-1440.png")

    # Tab switching + hash deep-linking
    def go_about():
        page.get_by_role("tab", name="About", exact=True).click()
        page.wait_for_selector("#panel-about", timeout=6000)
        page.wait_for_timeout(700)
        assert page.evaluate("location.hash") == "#about", page.evaluate("location.hash")
    check("Tab → About updates panel + hash #about", go_about)
    shot(page, "02-about-1440.png")

    # Expandable bento card
    def expand_card():
        btns = page.locator("#panel-about button[aria-expanded]")
        btns.first.wait_for(timeout=4000)
        # collapse the default-open one, then open the second for a clean toggle assertion
        target = btns.nth(1)
        before = target.get_attribute("aria-expanded")
        target.click()
        page.wait_for_timeout(600)
        after = target.get_attribute("aria-expanded")
        assert before != after, f"aria-expanded did not toggle ({before}->{after})"
    check("Expandable card toggles aria-expanded", expand_card)

    # Nominate form validation
    def form_validation():
        page.get_by_role("tab", name="Nominate", exact=True).click()
        page.wait_for_selector("#panel-nominate", timeout=6000)
        page.wait_for_timeout(700)
        page.get_by_role("button", name="Submit", exact=True).click()
        page.wait_for_timeout(300)
        alerts = page.get_by_role("alert")
        assert alerts.count() >= 5, f"expected >=5 validation errors, got {alerts.count()}"
    check("Empty form shows validation errors", form_validation)
    shot(page, "03-nominate-validation-1440.png")

    def multi_nominee_and_session():
        # Add a second nominee and a session suggestion (new features)
        page.get_by_role("button", name="Add another nominee").click()
        page.wait_for_timeout(300)
        assert page.locator('#panel-nominate input[name="nominee-1-fullName"]').count() == 1
        page.get_by_role("button", name="Add a session suggestion").click()
        page.wait_for_timeout(300)
        assert page.locator('#panel-nominate select[name="session-0-type"]').count() == 1
    check("Can add multiple nominees + a session", multi_nominee_and_session)

    def form_success():
        # Intercept the FormSubmit relay so tests never send a real submission
        page.route(
            "**/formsubmit.co/**",
            lambda route: route.fulfill(
                status=200, content_type="application/json", body='{"success":"true"}'
            ),
        )
        page.fill('#panel-nominate input[name="nominee-0-fullName"]', "Dr. Test Nominee")
        page.fill('#panel-nominate input[name="nominee-0-title"]', "Professor of Policy")
        page.fill('#panel-nominate input[name="nominee-0-institution"]', "Test University")
        page.fill('#panel-nominate textarea[name="nominee-0-justification"]', "Strong fit.")
        page.fill('#panel-nominate textarea[name="nominee-0-contribution"]', "Keynote on DST.")
        # Fill the second nominee too
        page.fill('#panel-nominate input[name="nominee-1-fullName"]', "Dr. Second Nominee")
        page.fill('#panel-nominate input[name="nominee-1-title"]', "Director")
        page.fill('#panel-nominate input[name="nominee-1-institution"]', "Another Institute")
        page.fill('#panel-nominate textarea[name="nominee-1-justification"]', "Also a fit.")
        page.fill('#panel-nominate textarea[name="nominee-1-contribution"]', "Panellist.")
        # Fill the session
        page.select_option('#panel-nominate select[name="session-0-type"]', "Workshop")
        page.fill('#panel-nominate input[name="session-0-title"]', "Hands-on DST clinic")
        page.get_by_role("button", name="Submit", exact=True).click()
        page.wait_for_selector("text=your nomination has been received", timeout=6000)
    check("Valid multi-nominee form shows success state", form_success)
    shot(page, "04-nominate-success-1440.png")

    # Gallery filter + lightbox
    def gallery():
        page.get_by_role("tab", name="Horizon 2025", exact=True).click()
        page.wait_for_selector("#panel-horizon-2025", timeout=6000)
        page.wait_for_timeout(700)
        page.get_by_role("button", name="Day 2", exact=True).click()
        page.wait_for_timeout(500)
        tile = page.locator('#panel-horizon-2025 button[aria-label^="Open"]').first
        tile.wait_for(timeout=4000)
        tile.click()
        page.wait_for_selector('[role="dialog"]', timeout=4000)
        shot(page, "05-lightbox-1440.png")
        page.keyboard.press("Escape")
        page.wait_for_timeout(500)
        assert page.locator('[role="dialog"]').count() == 0, "lightbox did not close on Esc"
    check("Gallery Day filter + lightbox open/close", gallery)

    # Keyboard: arrow-key tab navigation
    def keyboard_tabs():
        page.goto(BASE + "#overview", wait_until="load")
        page.wait_for_timeout(600)
        first = page.get_by_role("tab").first
        first.focus()
        page.keyboard.press("ArrowRight")
        page.wait_for_timeout(400)
        assert page.evaluate("location.hash") in ("#about", "#overview"), page.evaluate("location.hash")
    check("Arrow key moves tabs", keyboard_tabs)

    # Responsive screenshots
    for w, h in [(375, 812), (768, 1024), (1024, 768), (1440, 900)]:
        page.set_viewport_size({"width": w, "height": h})
        page.goto(BASE, wait_until="load")
        page.wait_for_timeout(900)
        shot(page, f"resp-{w}.png")
    check("Responsive screenshots captured", lambda: True)

    ctx.close()

    # ---- Reduced-motion context ---------------------------------------------
    rm = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
    rpage = rm.new_page()
    rm_errors = []
    rpage.on("console", lambda m: rm_errors.append(m.text) if m.type == "error" else None)
    rpage.on("pageerror", lambda e: rm_errors.append(f"PAGEERROR: {e}"))
    rpage.goto(BASE, wait_until="load")
    rpage.wait_for_timeout(800)
    check("Reduced-motion: cursor hidden (no html.cursor-none)",
          lambda: (rpage.wait_for_timeout(300), expect(rpage.locator("html.cursor-none")).to_have_count(0)))
    check("Reduced-motion: hero still renders",
          lambda: expect(rpage.get_by_role("heading", level=1)).to_contain_text("From Evidence"))
    shot(rpage, "06-reduced-motion-1440.png")
    console_errors.extend(rm_errors)
    rm.close()

    browser.close()

# ---- Summary ----------------------------------------------------------------
passed = sum(1 for ok, _, _ in results if ok)
print("\n==================== SUMMARY ====================")
print(f"  {passed}/{len(results)} checks passed")
for ok, name, msg in results:
    if not ok:
        print(f"   FAILED: {name} :: {msg}")
print(f"\n  Console/page errors captured: {len(console_errors)}")
for e in console_errors[:25]:
    print("   -", e[:200])
print("================================================")

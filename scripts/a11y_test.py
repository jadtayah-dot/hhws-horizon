"""axe-core accessibility audit of key panels."""
import os, sys, json
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass
from playwright.sync_api import sync_playwright

BASE = "http://localhost:3000"
AXE = "https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.2/axe.min.js"
PANELS = ["overview", "about", "organizers", "agenda", "speakers", "horizon-2025", "nominate", "practical"]

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_context(viewport={"width": 1440, "height": 900}).new_page()

    total = {}
    for panel in PANELS:
        page.goto(f"{BASE}#{panel}", wait_until="networkidle")
        page.wait_for_timeout(900)
        page.add_script_tag(url=AXE)
        page.wait_for_timeout(300)
        res = page.evaluate(
            """async () => {
                const r = await axe.run(document, {
                    runOnly: ['wcag2a','wcag2aa','wcag21a','wcag21aa'],
                    resultTypes: ['violations']
                });
                return r.violations.map(v => ({id:v.id, impact:v.impact, help:v.help,
                    nodes:v.nodes.length, sample:(v.nodes[0]&&v.nodes[0].target)||[]}));
            }"""
        )
        print(f"\n=== #{panel} : {len(res)} violation type(s) ===")
        for v in res:
            print(f"  [{v['impact']}] {v['id']} x{v['nodes']} — {v['help']}")
            print(f"        e.g. {v['sample']}")
            total[v['id']] = total.get(v['id'], 0) + v['nodes']

    print("\n==================== A11Y TOTALS ====================")
    if not total:
        print("  No WCAG A/AA violations detected.")
    for k, n in sorted(total.items(), key=lambda x: -x[1]):
        print(f"  {k}: {n} node(s)")
    print("====================================================")
    browser.close()

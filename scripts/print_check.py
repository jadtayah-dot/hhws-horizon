import os, sys
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass
import fitz
from playwright.sync_api import sync_playwright

OUT = os.path.join(os.path.dirname(__file__), "..", "test-artifacts")

with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    pg = b.new_context().new_page()
    pg.goto("http://localhost:3000#nominate", wait_until="load")
    pg.wait_for_timeout(1500)
    pdf_path = os.path.join(OUT, "nominate-print.pdf")
    pg.pdf(path=pdf_path, format="A4", print_background=True)
    # also an on-screen desktop shot of the submitted-by alignment
    pg2 = b.new_context(viewport={"width": 1366, "height": 900}).new_page()
    pg2.goto("http://localhost:3000#nominate", wait_until="load")
    pg2.wait_for_timeout(1200)
    pg2.evaluate("window.scrollTo(0, document.body.scrollHeight)")
    pg2.wait_for_timeout(800)
    pg2.screenshot(path=os.path.join(OUT, "nominate-bottom-screen.png"))
    b.close()

# render the generated PDF pages to PNG
doc = fitz.open(pdf_path)
print("pdf pages:", doc.page_count)
for i, page in enumerate(doc):
    pix = page.get_pixmap(matrix=fitz.Matrix(1.4, 1.4))
    pix.save(os.path.join(OUT, f"nprint-{i+1:02d}.png"))
print("done")

"""Fabrique static/cv.pdf depuis cv/cv.html. Usage : python3 cv/pdf.py (demande playwright)."""
from pathlib import Path
from playwright.sync_api import sync_playwright

here = Path(__file__).resolve().parent
with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.goto((here / "cv.html").as_uri())
    page.evaluate("document.fonts.ready")
    page.pdf(path=str(here.parent / "static/cv.pdf"), prefer_css_page_size=True, tagged=True)
    browser.close()

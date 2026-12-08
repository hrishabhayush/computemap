"""List large <img> elements on a page: src, natural size, and on-page rect (css px). usage: imgsrc.py URL [minwidth]"""
import sys, json
from playwright.sync_api import sync_playwright
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'
with sync_playwright() as pw:
    b = pw.chromium.launch(); pg = b.new_context(viewport={'width': 1800, 'height': 1200}, user_agent=UA).new_page()
    pg.goto(sys.argv[1], wait_until='domcontentloaded', timeout=60000); pg.wait_for_timeout(5000)
    mw = int(sys.argv[2]) if len(sys.argv) > 2 else 400
    for i in pg.evaluate("(mw)=>[...document.images].filter(i=>i.naturalWidth>=mw).map(i=>{const r=i.getBoundingClientRect();return [i.currentSrc,i.naturalWidth,i.naturalHeight,Math.round(r.x+scrollX),Math.round(r.y+scrollY),Math.round(r.width),Math.round(r.height)]})", mw): print(json.dumps(i))
    b.close()

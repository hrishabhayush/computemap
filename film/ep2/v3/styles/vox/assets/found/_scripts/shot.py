"""Screenshot a web page and report pixel rects of text passages.
usage: shot.py URL OUT.png [--w 1800] [--maxh 6000] [--find "text" ...] [--wait 3] [--click "text"]
Rects are printed in output-image pixels (device_scale_factor 2). Never alters page content."""
import sys, json, argparse
from playwright.sync_api import sync_playwright
p = argparse.ArgumentParser(); p.add_argument('url'); p.add_argument('out')
p.add_argument('--w', type=int, default=1800); p.add_argument('--maxh', type=int, default=6000)
p.add_argument('--find', action='append', default=[]); p.add_argument('--wait', type=float, default=3)
p.add_argument('--click', action='append', default=[], help='click this visible text first (cookie banners)'); p.add_argument('--top', type=int, default=0, help='css px offset to start clip at'); p.add_argument('--around', help='start clip ~300px above this text')
a = p.parse_args()
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'
JS = """(t) => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
 while (n = w.nextNode()) { const i = n.textContent.indexOf(t); if (i >= 0) { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + t.length);
 const b = r.getBoundingClientRect(); if (b.width > 0) return [b.x + scrollX, b.y + scrollY, b.width, b.height]; } } return null; }"""
with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': a.w, 'height': 1200}, device_scale_factor=2, user_agent=UA, locale='en-US')
    pg = c.new_page(); pg.goto(a.url, wait_until='domcontentloaded', timeout=60000); pg.wait_for_timeout(int(a.wait * 1000))
    for t in a.click:
        try: pg.get_by_text(t, exact=True).first.click(timeout=4000); pg.wait_for_timeout(800)
        except Exception as e: print('click failed', t, file=sys.stderr)
    # scroll through to trigger lazy loads
    h = pg.evaluate('document.documentElement.scrollHeight')
    for y in range(0, min(h, 30000), 1000): pg.evaluate(f'scrollTo(0,{y})'); pg.wait_for_timeout(120)
    pg.evaluate('scrollTo(0,0)'); pg.wait_for_timeout(500)
    h = pg.evaluate('document.documentElement.scrollHeight'); top = a.top
    if a.around:
        r = pg.evaluate(JS, a.around); top = max(0, int(r[1]) - 300) if r else top
    ch = min(a.maxh, h - top)
    pg.screenshot(path=a.out, full_page=True, clip={'x': 0, 'y': top, 'width': a.w, 'height': ch})
    res = {'title': pg.title(), 'page_h': h, 'top': top, 'img': [a.w * 2, ch * 2], 'rects': {}}
    for t in a.find:
        r = pg.evaluate(JS, t); res['rects'][t] = [round(r[0] * 2), round((r[1] - top) * 2), round(r[2] * 2), round(r[3] * 2)] if r else None
    print(json.dumps(res, ensure_ascii=False)); b.close()

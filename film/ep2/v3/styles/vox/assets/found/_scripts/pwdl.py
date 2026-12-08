"""Open a page in Chromium, then download a linked file with the same browser session.
usage: pwdl.py PAGE_URL OUT [--href-contains .pdf | --url DIRECT]"""
import sys, argparse
from playwright.sync_api import sync_playwright
p = argparse.ArgumentParser(); p.add_argument('page'); p.add_argument('out'); p.add_argument('--href-contains'); p.add_argument('--url')
a = p.parse_args()
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'
with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(user_agent=UA, locale='en-US'); pg = c.new_page()
    pg.goto(a.page, wait_until='domcontentloaded', timeout=60000); pg.wait_for_timeout(6000)
    u = a.url or pg.evaluate("(s)=>{const l=[...document.querySelectorAll('a')].map(x=>x.href).filter(h=>h.includes(s));return l[0]||null}", a.href_contains)
    print('title:', pg.title(), '| url:', u)
    if u:
        r = c.request.get(u); body = r.body(); print(r.status, r.headers.get('content-type'), len(body)); open(a.out, 'wb').write(body)
    b.close()

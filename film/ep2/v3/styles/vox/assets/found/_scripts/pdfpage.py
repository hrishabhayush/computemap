"""Render one PDF page to PNG and report rects of text passages (image pixels).
usage: pdfpage.py FILE.pdf PAGE(1-based) OUT.png [--w 2000] [--find "text" ...]"""
import sys, json, argparse, pymupdf as fitz
p = argparse.ArgumentParser(); p.add_argument('pdf'); p.add_argument('page', type=int); p.add_argument('out')
p.add_argument('--w', type=int, default=2000); p.add_argument('--find', action='append', default=[])
a = p.parse_args(); d = fitz.open(a.pdf); pg = d[a.page - 1]; z = a.w / pg.rect.width
pg.get_pixmap(matrix=fitz.Matrix(z, z)).save(a.out)
res = {'pages': len(d), 'img': [round(pg.rect.width * z), round(pg.rect.height * z)], 'rects': {}}
for t in a.find:
    rs = pg.search_for(t); res['rects'][t] = [[round(r.x0 * z), round(r.y0 * z), round(r.width * z), round(r.height * z)] for r in rs]
print(json.dumps(res, ensure_ascii=False))

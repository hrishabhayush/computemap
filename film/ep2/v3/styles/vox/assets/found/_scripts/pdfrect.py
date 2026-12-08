"""Per-line pixel rects of a phrase on a rendered PDF page (pdfplumber word boxes).
usage: pdfrect.py FILE.pdf PAGE(1-based) --w 2000 --find "start words ... end words" [...]
A phrase may be "first few words ... last few words" (three dots) to span a passage."""
import sys, json, argparse, re, pdfplumber
p = argparse.ArgumentParser(); p.add_argument('pdf'); p.add_argument('page', type=int)
p.add_argument('--w', type=int, default=2000); p.add_argument('--find', action='append', default=[]); p.add_argument('--pad', type=int, default=4)
a = p.parse_args(); pg = pdfplumber.open(a.pdf).pages[a.page - 1]; z = a.w / float(pg.width)
ws = pg.extract_words(use_text_flow=True, keep_blank_chars=False, x_tolerance=1.5)
norm = lambda s: re.sub(r'[^0-9a-zà-ÿ%.]', '', s.lower().replace('­', '').replace('‑','').replace('-', ''))
toks = [norm(w['text']) for w in ws]
def seq(q, start=0):
    qs = [norm(t) for t in q.split()]; qs = [t for t in qs if t]
    for i in range(start, len(toks) - len(qs) + 1):
        if all(toks[i + k] == qs[k] for k in range(len(qs))): return i, i + len(qs)
    return None
out = {}
for f in a.find:
    if ' ... ' in f:
        s, e = f.split(' ... '); r1 = seq(s); r2 = seq(e, r1[0]) if r1 else None; rng = (r1[0], r2[1]) if r1 and r2 else None
    else: rng = seq(f)
    if not rng: out[f] = None; continue
    lines = []
    for w in ws[rng[0]:rng[1]]:
        if lines and abs(lines[-1]['top'] - w['top']) < 4 and w['x0'] >= lines[-1]['x1'] - 2: L = lines[-1]; L['x1'] = max(L['x1'], w['x1']); L['top'] = min(L['top'], w['top']); L['bottom'] = max(L['bottom'], w['bottom']); L['t'] += ' ' + w['text']
        else: lines.append(dict(x0=w['x0'], x1=w['x1'], top=w['top'], bottom=w['bottom'], t=w['text']))
    out[f] = [{'rect': [round(L['x0'] * z) - a.pad, round(L['top'] * z) - a.pad, round((L['x1'] - L['x0']) * z) + 2 * a.pad, round((L['bottom'] - L['top']) * z) + 2 * a.pad], 'text': L['t']} for L in lines]
print(json.dumps({'img': [a.w, round(float(pg.height) * z)], 'rects': out}, ensure_ascii=False, indent=1))

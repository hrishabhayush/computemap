"""Find text-line bands (pixel rects) inside a region of an image by ink projection.
usage as module: bands(path, x0, y0, x1, y1) -> [[x,y,w,h],...] in full-image pixels."""
import numpy as np
from PIL import Image
_c = {}
def bands(path, x0, y0, x1, y1, thr=70, gap=5, minh=10, pad=4):
    if path not in _c: _c[path] = np.asarray(Image.open(path).convert('RGB')).astype(np.int16)
    a = _c[path][y0:y1, x0:x1]; bg = np.median(a.reshape(-1, 3), axis=0)
    ink = np.abs(a - bg).max(axis=2) > thr; rows = ink.sum(axis=1) >= 2; out = []; s = None; last = None
    for i, r in enumerate(list(rows) + [False] * (gap + 2)):
        if r:
            if s is None: s = i
            last = i
        elif s is not None and i - last > gap:
            if last - s + 1 >= minh:
                cols = np.where(ink[s:last + 1].any(axis=0))[0]
                out.append([int(x0 + cols[0] - pad), int(y0 + s - pad), int(cols[-1] - cols[0] + 1 + 2 * pad), int(last - s + 1 + 2 * pad)])
            s = None
    return out

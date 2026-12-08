# VX: the Vox evidence-desk kit (`films/_kit/vox.js`)

One desk world, one palette, one label style, one pen weight set, one type scale, one shadow. Build every chunk only from these pieces and the look stays consistent. Don't edit `_kit/` from a chunk: put helpers in your chunk file and shared fixes in `films/_kit/REQUESTS.md`.

Working example: `films/_example/` (`eras.js` + `example.js`, 6 s). Copy it. Bigger worked examples (calendar strip, price tags, feed paper with ticks, graph + tracing, magnifier, timeline): `films/_frames/frames.js`, the source of the style frames and hook directions.

```bash
cd engine
uv run --with playwright==1.63.0 python render.py --film films/<chunk> --fps 30 --stills 1,2.5 --out <dir>   # stills, ~3 s
uv run --with playwright==1.63.0 python render.py --film films/<chunk> --fps 30 --out <chunk>.mp4            # ~0.2–0.3 s/frame
```
Always that Playwright pin. Never run `playwright install`.

## A chunk = two files

`films/<chunk>/eras.js` (the kit is not loaded yet here, so write the numbers; duration = chapter end − start from `film.json`):
```js
window.PUNCH = 0;
window.FILM_DURATION = 52.758;                 // frames rendered = round(52.758 × 30)
window.SCENE_LIBS = ['films/_kit/vox.js', 'films/hook/hook.js'];   // add more of your own files here
window.ERAS = [{ id: 'hook', dur: 52.758 }];
```
`films/<chunk>/<chunk>.js`:
```js
(() => {
VX.chunk('hook', {                                  // id = chapter id in film.json → sets the chunk's time base
  assets: ['tao-freeze.jpg', 'found/s3e-clay-rh-page.png', 'films/hook/img/crop.jpg'],   // relative to assets/, or a full films/… path
  stills: [[2, 112]],                               // clip frames to keep loaded all the time: [clip 1..4, frame index]
  frames: (lt) => [],                               // extra clip frames needed at chunk time lt (a clip's own film span loads itself)
  shots: [{ from: 0, draw: shotA }, { from: VX.W('s2b', 'However') - 0.2, draw: shotB }],   // hard cuts at `from` (chunk-local s)
});
let P; const pieces = () => P || (P = { tao: VX.print({ key: 'tao', src: 'tao-freeze.jpg', x: 700, y: 520, w: 900, r: -0.025 }) });
function shotA(c, s, lt) {                          // s = seconds since this shot's `from`, lt = chunk-local seconds
  const p = pieces(), cam = VX.camera([140, 40, 1900, 1000], [{ at: 2.2, to: p.tao.rect(), ease: 'find', dur: 1.0 }])(lt);
  VX.desk(c, cam);
  VX.world(c, cam, () => { p.tao.draw(c); VX.label(c, 'Terence Tao', 300, 900, { t: lt, at: VX.W('s2a', 'Tao') }); });
}
})();
```
Make pieces once (lazily, after images have loaded: inside the first draw, as above). Every frame must be a pure function of `lt`. Seed any randomness with `U.rng(seed)`.

## Time

| call | returns |
|---|---|
| `VX.W(lineId, word, nth=0)` / `VX.WE(...)` | chunk-local start / end time of a spoken word (case and punctuation ignored; prefix match; throws if missing) |
| `VX.L(lineId)` | `{t0, t1, words:[{w,t,e}]}` chunk-local |
| `VX.st(t)` | t stepped to 12 fps. All pen/desk helpers step internally; use it for your own desk animation |
| `VX.on(t, at)` | 1 once the 12 fps clock has reached `at` ("already there at the cut") |
| `VX.filmT(lt)`, `VX.CH` | film time; `{id, start, end, dur}` |

## Camera (smooth, holds between moves)

- `VX.frame(rect, {fill=.84, sx=960, sy=510, maxZ=6})` → `{x,y,z}` that frames a world rect `[x,y,w,h]`. `sy` 510 keeps the subject out of the bottom band.
- `VX.camera(start, moves)(t)` → cam. `start` and each `to` are a rect or a cam. `move = {at, to, dur, ease, fill, sx, sy}` with `ease`:
  - `'find'` sineInOut (0.6–1.5 s) to find the next card;
  - `'pull'` long tail bezier(.33,0,.2,1) (0.85–1.8 s) to pull out / follow a string;
  - `'punch'` 0.28 s, reveals only (about one per 30 s);
  - `'cut'` jump.
  The camera is still between moves. Time moves to end before the line is read.
- Targets: `piece.rect()` (whole piece), `piece.rect(lx,ly,lw,lh)` (local px), `piece.rectS(sx,sy,sw,sh)` (**source-scan pixels**: measure the sentence on the scan, the camera lands on it).
- `VX.desk(c, cam)` first, then `VX.world(c, cam, fn)` for everything on the desk. `VX.layer(c, cam, h, fn)` draws a higher layer in parallax (`h` = sheets above the desk: 1 a print lying on other prints, 2–3 cut numerals, tags, magnifier). `VX.viewRect(cam)` = visible world rect.

## Pieces (cached sprites, shadow baked in; world units; `res` = sprite scale, default 2, use 3 for documents you push into)

All return a piece: `p.draw(c, {alpha, dx, dy, dr})`, `p.local(c, fn)` (draw in its local px, origin top-left: pen work goes here, after `draw`), `p.pt(lx,ly)` → world point, `p.rect(...)`, `p.S(sx,sy,sw,sh)` → local rect from source-scan px, `p.rectS(...)`, `p.at(x,y,r)` (same sprite elsewhere), `p.w`, `p.h`.

| piece | what |
|---|---|
| `VX.print({key, src, crop, x, y, w, r, border=14, cell=5, tape=true})` | greyscale 45° halftone photo, paper border, two tape strips. The only photo treatment. `crop` in source px . For small prints or busy subjects (machinery, buildings) pass a finer screen, `cell: 3.5`, and `contrast: 1.05–1.1`: the default 5 px dot reads as print on faces but breaks up fine detail |
| `VX.doc({key, src, crop, x, y, w, r, torn, margin, tape:[[lx,ly,a,len]], res})` | page / clipping from a real scan, slightly yellowed; `torn: true` for cut-outs. Use the big scans and `res: 3` |
| `VX.card({key, x, y, w, h, r})` | ruled index card for typed paraphrases (`VX.type` inside `card.local`) |
| `VX.sheet({key, x, y, w, h, r, tint, torn, paint(g,w,h)})` | any custom paper: calendar pages, receipts, price tags, black cards (`tint: VX.C.card`) |
| `VX.graph({key, x, y, w, h, r, dom, rng, m, paint})` | graph paper; `p.X(v)`, `p.Y(v)` map data → local px |
| `VX.tracing({key, x, y, w, h, r, paint})` | translucent tracing-paper overlay with ink on it |
| `VX.feed({key, x, y, w, r})` | continuous-feed printer paper; `feed.drawLen(c, len, rowFn(c, i, y, rowH))` unspools `len` px from its top edge (x,y); `feed.local`, `feed.pt` |
| `VX.cutNumerals({key, text, x, y, size, r, seed, style})` | hand-cut numerals, one paper chip per glyph ("36 DAYS", "17,374,215", "67%") |
| `VX.clipPrint(c, n, filmT, {x, y, w, r, color, crop, still})` | a desk print that plays clip `n` (grey + print screen; `color: true` for live colour) |
| `VX.clipFull(c, n, filmT, {z, fx, fy})` | the clip full frame, in colour |
| `VX.magnifier(c, x, y, R, mag, drawFn)` | lens that redraws `drawFn` magnified (world space) |
| `VX.tape(g, x, y, angle, len)`, `VX.pin(c, x, y)` | loose tape strip, red pin |

Clip frames: `VX.clipFrame(n, filmT)` (film time, clamped to the clip) or `VX.frameN(n, index)`. Frames outside a clip's own span must be listed in `stills` / `frames`.

## Pen work (12 fps; call inside `piece.local` or in world space)

Pass `t = null` to any pen helper to draw its finished state (stills, or marks that are already there at the cut).

| call | rule |
|---|---|
| `VX.hl(c, rect, t, t0, t1)` | highlighter sweep (multiply). `VX.hlWords(c, rects, words, t)` sweeps rect i while word i is spoken |
| `VX.underline(c, x0, y, x1, t, at, dur=.6)` | red underline, 0.5–1 s |
| `VX.circle(c, cx, cy, rx, ry, t, at, dur=.8)` | red circle, one stroke, ends cross |
| `VX.string(c, a, b, t, at, dur, {sag})` | red string with pins, returns its tip; `VX.stringTip(...)` for the camera |
| `VX.plot(c, pts, upto)` / `VX.stairs(xs, ys, X, Y)` | ink line through points; staircase points from data |
| `VX.tick(c, x, y, size, t, at)`, `VX.stamp(c, text, x, y, {t, at, size, r})` | **green, Lean's yes only** |
| `VX.label(c, text, x, y, {size, t, at, r, align, inv})` | black bar, bold white caps, typed at 13 chars/s. `inv` = paper bar for use on black cards |
| `VX.type(c, text, x, y, {t, at, font, size, col})` | typed text, `\n` for lines |
| `VX.count(t, at, dur, from, to)` + `VX.fmt(v)` | rolling counter (cubicOut, 12 fps) |
| `VX.slide(t, at)` → `{dx,dy,dr}` for `p.draw` | tilted slide-in, only while tracking a timeline or string |
| `VX.chapterCard(c, text, x, y, {t})` | chapter card: big black label typed on the desk + red underline (world space) |
| `VX.titleCard(c, text, {t, at, sub})` | title typed over a black card on the desk (screen space) |

## Locked look

- Palette `VX.C`: desk `#171716`, card `#0e0e0d`, paper `#EEEDED`/`#E0DCDA`, old `#E4DCCF`, parchment `#CFB195`, red `#B65255` (line) / `#93403C` (fill) / `#b8433f` (pen), highlighter `rgba(218,207,8,.9)`, green `#0A9B6E` (Lean's yes only), ink `#1D1A16`.
- Fonts (`engine/lib/fonts/`, use `VX.font(key, size)`): `label` ArchivoBlack-400 (labels, chapter cards, title; caps); `num` Anton-400 (big numerals); `serif`/`serifB` LibreBaskerville-400/700 (typed cards, quotes); `cap` RobotoCondensed 600 (captions, credits; track it); `hand` Caveat-600 (red-pen margin notes only). Nothing else.
- Type scale `VX.TYPE`: title 132, chapter 92, num 190, label 34, labelS 24, card 34, cap 20 (world px at zoom 1; keep on-screen text ≥ 24 px).
- Pen weights `VX.PEN`: underline 5, circle 6, string 4, plot 4.5, tick 9. Shadow `VX.SHADOW`: blur 10, offset (3, 6), α 0.28.

## Performance and gotchas

- Measured: 0.2–0.3 s/frame for a desk with ~10 pieces (4 cores). Pieces are drawn from cached sprites; don't build canvases, gradients or halftones per frame. `VX.clipPrint` runs a filter per frame (fine for one or two prints).
- Huge scans (3600 × 5200) cost ~75 MB each once decoded. Load at most ~8 per chunk; for more, crop them first with ffmpeg/Pillow into `films/<chunk>/img/` and list the full path in `assets`.
- A label on the bare desk is black on near-black: put labels on or overlapping paper, or accept white type with a faint bar.
- Text goes on the top layer, drawn last. Keep labels above y = 920 on screen.
- Entrances: prints and clippings are simply there at the cut (`if (VX.on(lt, at)) p.draw(c)`); no drops or bounces.

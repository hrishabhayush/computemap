// VX: the shared Vox evidence-desk kit for "Why Math Fell First". API doc: films/_kit/README.md.
// One desk world, one palette, one label style, one pen weight set, one type scale, one shadow.
// Everything is a pure function of t. Pen work steps at 12 fps (VX.st); the camera is smooth.
(() => {
const W = 1920, H = 1080;
const { clamp, lerp, rng } = U;
const VX = window.VX = {};
const KIT = 'films/_kit/';

// ---------------------------------------------------------------- locked look
VX.C = {
  desk: '#171716', card: '#0e0e0d', paper: '#EEEDED', paper2: '#E0DCDA', old: '#E4DCCF', parchment: '#CFB195',
  red: '#B65255', redFill: '#93403C', redHi: '#b8433f', hl: 'rgba(218,207,8,.9)', green: '#0A9B6E', ink: '#1D1A16',
  tape: 'rgba(216,205,172,.84)',
};
VX.F = {                                   // the only fonts the film uses
  label: '"PlayfairDisplay-700"',            // black-bar labels, chapter cards, title (CAPS)
  num: '"Anton-400"',                     // big numerals, hand-cut numbers
  serif: '"LibreBaskerville-400"', serifB: '"LibreBaskerville-700"',   // typed index cards, quotes
  cap: '600 SIZEpx "RobotoCondensed"',    // small captions / credits (use VX.font('cap', size))
  hand: '"Caveat-600"',                   // red-pen margin notes only
};
VX.font = (k, size) => k === 'cap' ? `600 ${size}px "RobotoCondensed"` : `${size}px ${VX.F[k]}`;
VX.TYPE = { title: 132, chapter: 92, num: 190, label: 34, labelS: 24, card: 34, cap: 20 };   // type scale (world px at z=1)
VX.PEN = { underline: 5, circle: 6, string: 4, tick: 9, plot: 4.5 };                          // pen weights (world px)
VX.SHADOW = { col: 'rgba(0,0,0,.28)', blur: 10, x: 3, y: 6 };
VX.FPS = 30;

// ---------------------------------------------------------------- time
const xhrJSON = (url) => { const x = new XMLHttpRequest(); x.open('GET', url, false); x.send(); if (x.status !== 200) throw new Error('VX: cannot load ' + url); return JSON.parse(x.responseText); };
VX.film = xhrJSON(KIT + 'film.json');
VX.frames = xhrJSON(KIT + 'frames.json');
VX.st = (t) => t == null ? 1e9 : MO.step(t, 12);            // t == null means "finished": every pen helper then draws its final state                                   // 12 fps "on twos" time for everything on the desk
VX.seg = MO.seg;
VX.ease = { find: MO.sineInOut, pull: MO.bezier(.33, 0, .2, 1), punch: MO.cubicInOut, out: MO.cubicOut };
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9ö]/g, '');
let CH = null;                                                    // current chunk {id,start,end,dur}
// chunk-local time helpers. W = word start, WE = word end, L = line {t0,t1}. nth = which occurrence (0-based).
VX.line = (id) => { const l = VX.film.lines.find(x => x.id === id); if (!l) throw new Error('VX.W: no line ' + id); return l; };
const word = (id, w, nth = 0) => { const l = VX.line(id), k = norm(w); const hits = l.words.filter(x => norm(x.w) === k || norm(x.w).startsWith(k)); if (!hits[nth]) throw new Error(`VX.W: no word "${w}" #${nth} in ${id} (${l.words.map(x => x.w).join(' ')})`); return hits[nth]; };
VX.W = (id, w, nth) => word(id, w, nth).t - CH.start;
VX.WE = (id, w, nth) => word(id, w, nth).e - CH.start;
VX.L = (id) => { const l = VX.line(id); return { t0: l.start - CH.start, t1: l.end - CH.start, words: l.words.map(x => ({ w: x.w, t: x.t - CH.start, e: x.e - CH.start })) }; };
VX.filmT = (lt) => lt + CH.start;

// ---------------------------------------------------------------- chunk / assets / clip frames
const FR = new Map(), KEEP = new Map();
const frameUrl = (n, i) => `${KIT}frames/clip${n}/${String(i + 1).padStart(4, '0')}.jpg`;
const loadFrame = async (n, i, keep) => { const u = frameUrl(n, i); if (KEEP.has(u) || FR.has(u)) return; const im = new Image(); im.src = u; try { await im.decode(); } catch (e) { throw new Error('VX: clip frame missing ' + u); }
  (keep ? KEEP : FR).set(u, im); if (FR.size > 90) FR.delete(FR.keys().next().value); };
VX.clipIndex = (n, filmT) => { const c = VX.film.clips[n - 1]; return clamp(Math.round((filmT - c.start) * 30), 0, VX.frames['clip' + n] - 1); };
// the frame of clip n (1..4) at film time filmT (clamped to the clip). Must have been prepared (auto while the clip's span is on, or listed in chunk `frames`/`stills`).
VX.clipFrame = (n, filmT) => VX.frameN(n, VX.clipIndex(n, filmT));
VX.frameN = (n, i) => { const u = frameUrl(n, i), im = KEEP.get(u) || FR.get(u); if (!im) throw new Error(`VX: clip${n} frame ${i} not prepared. List it in chunk stills:[[${n},${i}]] or frames:(lt)=>[[${n},i]]`); return im; };
VX.path = (p) => p.startsWith('films/') ? p : KIT + 'assets/' + p;
VX.img = (p) => { const im = window.IMG[VX.path(p)]; if (!im) throw new Error('VX.img: not loaded: ' + p + ' (add it to chunk assets)'); return im; };

// VX.chunk('hook', { assets:[...], stills:[[clip,frame]], frames:(lt)=>[[clip,frame]], shots:[{from, draw(c, s, lt)}], draw(c, lt) })
// Registers SCENES[id]. Shots hard-cut on their `from` (chunk-local seconds); s = lt - from.
VX.chunk = (id, def) => {
  const ch = VX.film.chapters.find(x => x.id === id) || def.range; if (!ch) throw new Error('VX.chunk: unknown chunk ' + id);
  CH = { id, start: ch.start, end: ch.end, dur: +(ch.end - ch.start).toFixed(3) }; VX.CH = CH;
  window.EXTRA_ASSETS = (window.EXTRA_ASSETS || []).concat((def.assets || []).map(VX.path));
  const shots = (def.shots || []).slice().sort((a, b) => a.from - b.from);
  const wanted = (lt) => { const out = (def.frames ? def.frames(lt) : []).slice(), ft = lt + CH.start;
    VX.film.clips.forEach((c, k) => { if (ft >= c.start - 0.05 && ft <= c.end + 0.05) out.push([k + 1, VX.clipIndex(k + 1, ft)]); }); return out; };
  window.SCENES[id] = {
    init() { const p0 = window.prepare; window.prepare = async (t) => { await p0(t); await Promise.all((def.stills || []).map(([n, i]) => loadFrame(n, i, true))); await Promise.all(wanted(t).map(([n, i]) => loadFrame(n, i))); }; if (def.init) def.init(); },
    draw(c, lt) { c.fillStyle = VX.C.desk; c.fillRect(0, 0, W, H);
      if (def.draw) def.draw(c, lt);
      let sh = null; for (const s of shots) if (lt >= s.from - 1e-6) sh = s; if (sh) sh.draw(c, lt - sh.from, lt); },
  };
  return CH;
};
// eras.js for a chunk (VX is not loaded yet there, so write the numbers):
//   window.PUNCH = 0; window.FILM_DURATION = 52.758; window.SCENE_LIBS = ['films/_kit/vox.js', 'films/hook/hook.js']; window.ERAS = [{ id: 'hook', dur: 52.758 }];

// ---------------------------------------------------------------- camera
// cam = {x, y, z}: world point (x,y) at frame centre, zoom z. VX.frame(rect) solves the camera that frames a world rect.
// rect = [x, y, w, h]; fill = share of the frame the rect takes (default .84); sx, sy = where its centre lands on screen.
VX.frame = (r, { fill = 0.84, sx = W / 2, sy = 510, maxZ = 6 } = {}) => { if (!Array.isArray(r)) return r; const z = Math.min(maxZ, W * fill / r[2], H * fill / r[3]); return { x: r[0] + r[2] / 2 - (sx - W / 2) / z, y: r[1] + r[3] / 2 - (sy - H / 2) / z, z }; };
// VX.camera(start, moves) -> (t) => cam. The camera HOLDS between moves (no drift).
// move = { at, to: rect|cam, dur, ease: 'find' (sineInOut, .6–1.5 s) | 'pull' (long tail, .85–1.8 s) | 'punch' (.28 s) | 'cut', fill, sx, sy }
VX.camera = (start, moves) => { const s0 = VX.frame(start), ms = moves.map(m => ({ ...m, cam: VX.frame(m.to, m), dur: m.ease === 'cut' ? 0 : m.dur ?? (m.ease === 'punch' ? 0.28 : m.ease === 'pull' ? 1.2 : 0.9), fn: typeof m.ease === 'function' ? m.ease : VX.ease[m.ease || 'find'] })).sort((a, b) => a.at - b.at);
  return (t) => { let cam = s0; for (const m of ms) { if (t < m.at) break; const p = m.dur ? m.fn(clamp((t - m.at) / m.dur)) : 1; cam = { x: lerp(cam.x, m.cam.x, p), y: lerp(cam.y, m.cam.y, p), z: CAM.zlerp(cam.z, m.cam.z, p), moving: p < 1 }; } return cam; }; };
VX.world = (c, cam, fn) => CAM.with(c, cam, fn);
// parallax: h = height above the desk in "sheets" (0 = on the desk, 1 = a print on top, 3 = magnifier / foreground). Higher pieces travel faster.
VX.layer = (c, cam, h, fn, o) => { if (!o) return CAM.layer(c, cam, 1 + 0.035 * h, fn);
  // optional pivot {ax, ay} (world point, e.g. the layout's centre): parallax relative to that point, for desks laid out far from the origin
  const d = 1 + 0.035 * h; c.save(); CAM.apply(c, { x: cam.x, y: cam.y, z: cam.z }); c.translate((o.ax - cam.x) * (d - 1), (o.ay - cam.y) * (d - 1)); fn(c); c.restore(); };
VX.viewRect = (cam) => { const a = CAM.toWorld(cam, 0, 0), b = CAM.toWorld(cam, W, H); return [a[0], a[1], b[0] - a[0], b[1] - a[1]]; };

// ---------------------------------------------------------------- desk
const deskTile = () => CL.paperTile('vxdesk', VX.C.desk, { size: 1024, amt: 5, fibers: 420, grain: 5, fiberCol: [120, 114, 104], seed: 11 });
// near-black desk with a static, faint fibre texture, drawn in world space (call inside VX.world) or pass cam.
VX.desk = (c, cam) => { const v = VX.viewRect(cam); c.save(); CAM.apply(c, cam); c.fillStyle = c.createPattern(deskTile(), 'repeat'); c.fillRect(v[0] - 4, v[1] - 4, v[2] + 8, v[3] + 8); c.restore(); };

// ---------------------------------------------------------------- pieces (cached sprites with a baked shadow)
// A piece lives in world units: centre (x,y), rotation r, size w×h. Sprites are baked at `res`× so push-ins stay sharp.
const PAD = 26;
const bake = (key, w, h, res, paint, after) => PAINT.cached('vx_' + key, Math.ceil((w + PAD * 2) * res), Math.ceil((h + PAD * 2) * res), (g) => {
  const tmp = PAINT.canvas(Math.ceil(w * res), Math.ceil(h * res)), tg = tmp.getContext('2d'); tg.imageSmoothingQuality = 'high'; tg.scale(res, res); paint(tg, w, h);
  const S = VX.SHADOW; g.save(); g.shadowColor = S.col; g.shadowBlur = S.blur * res; g.shadowOffsetX = S.x * res; g.shadowOffsetY = S.y * res; g.drawImage(tmp, PAD * res, PAD * res); g.restore();
  if (after) { g.save(); g.translate(PAD * res, PAD * res); g.scale(res, res); after(g, w, h); g.restore(); }
});
const makePiece = (o, w, h, sprite, extra = {}) => {
  const p = { x: o.x ?? 0, y: o.y ?? 0, r: o.r ?? 0, w, h, sprite, key: o.key, ...extra };
  p.at = (x, y, r = p.r) => ({ ...p, x, y, r, ...pieceFns });           // same sprite, another place
  return Object.assign(p, pieceFns);
};
const pieceFns = {
  // draw the baked sprite. o.alpha, o.dx/dy/dr (offsets for slide-ins)
  draw(c, o = {}) { const p = this, s = p.sprite; c.save(); c.translate(p.x + (o.dx || 0), p.y + (o.dy || 0)); c.rotate(p.r + (o.dr || 0)); if (o.alpha != null) c.globalAlpha = o.alpha; c.drawImage(s, -p.w / 2 - PAD, -p.h / 2 - PAD, p.w + PAD * 2, p.h + PAD * 2); c.restore(); return p; },
  // run fn(c) in the piece's local px (origin = its top-left, size w×h). Pen work on a piece goes here, drawn after the piece.
  local(c, fn) { const p = this; c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.translate(-p.w / 2, -p.h / 2); fn(c, p); c.restore(); return p; },
  // local px (lx,ly) -> world point
  pt(lx, ly) { const p = this, dx = lx - p.w / 2, dy = ly - p.h / 2, cs = Math.cos(p.r), sn = Math.sin(p.r); return [p.x + dx * cs - dy * sn, p.y + dx * sn + dy * cs]; },
  // local rect -> world bounding rect [x,y,w,h] (for VX.frame). No args = the whole piece.
  rect(lx = 0, ly = 0, lw = this.w, lh = this.h) { const q = [this.pt(lx, ly), this.pt(lx + lw, ly), this.pt(lx + lw, ly + lh), this.pt(lx, ly + lh)], xs = q.map(a => a[0]), ys = q.map(a => a[1]); const x0 = Math.min(...xs), y0 = Math.min(...ys); return [x0, y0, Math.max(...xs) - x0, Math.max(...ys) - y0]; },
  // SOURCE-IMAGE pixel rect -> local rect {x,y,w,h} (docs/prints made from a scan): measure the line on the scan, mark it here.
  S(sx, sy, sw = 0, sh = 0) { const p = this, k = p.k; if (!k) throw new Error('piece.S: not made from a source image'); return { x: p.inset + (sx - k.sx) * k.s, y: p.inset + (sy - k.sy) * k.s, w: sw * k.s, h: sh * k.s }; },
  // SOURCE pixel rect -> world rect (camera target for "the line being read")
  rectS(sx, sy, sw, sh) { const l = this.S(sx, sy, sw, sh); return this.rect(l.x, l.y, l.w, l.h); },
};
const srcGeo = (im, crop, w) => { const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, cr = crop || [0, 0, iw, ih]; return { sx: cr[0], sy: cr[1], sw: cr[2], sh: cr[3], s: w / cr[2], h: w * cr[3] / cr[2] }; };
const paperWash = (g, w, h, tint, amt = 1) => { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = tint; g.fillRect(0, 0, w, h); g.globalAlpha = 0.5 * amt; g.fillStyle = g.createPattern(CL.paperTile('vxwash', '#f1efe9', { amt: 9, fibers: 200, grain: 8 }), 'repeat'); g.fillRect(0, 0, w, h); g.restore(); };
const tapes = (o) => Array.isArray(o.tape) ? (g) => o.tape.forEach(([x, y, a, l]) => tapeOn(g, x, y, a || 0, l || 92)) : null;   // o.tape = [[lx, ly, angle, len], ...] in local px
const tapeOn = (g, x, y, a, w = 92) => { g.save(); g.translate(x, y); g.rotate(a); g.translate(-w / 2, -15); g.fillStyle = VX.C.tape; g.shadowColor = 'rgba(0,0,0,.22)'; g.shadowBlur = 3; g.shadowOffsetY = 1.5; CL.tornRect(g, w, 30, (x * 7 + y * 3) | 0, 2.2); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(3, 2, w - 6, 2.5); g.restore(); };   // translucent strip, light on its top edge
VX.tape = tapeOn;

// VX.doc: a page / clipping from a real scan or screenshot. Slightly yellowed paper, optional torn edges.
// o = { key, src: image or asset path, crop:[sx,sy,sw,sh] in SOURCE px, x, y, w (world width), r, res=2, torn=false|true|amp, tint, margin=0 (extra paper around the crop) }
VX.doc = (o) => { const im = typeof o.src === 'string' ? VX.img(o.src) : o.src, m = o.margin || 0, k = srcGeo(im, o.crop, o.w - m * 2), w = o.w, h = k.h + m * 2, res = o.res || 2;
  const sp = bake(o.key, w, h, res, (g) => { g.save(); if (o.torn) { CL.tornRect(g, w, h, (o.seed || 7) + o.key.length, o.torn === true ? 3.2 : o.torn); g.clip(); }
    g.fillStyle = '#fbfaf7'; g.fillRect(0, 0, w, h); g.drawImage(im, k.sx, k.sy, k.sw, k.sh, m, m, w - m * 2, k.h); paperWash(g, w, h, o.tint || '#ECE8E0'); g.restore(); }, tapes(o));
  return makePiece(o, w, h, sp, { k, inset: m }); };

// VX.print: greyscale 45° halftone photo print with a paper border and two tape strips (the film's only photo treatment).
// o = { key, src, crop (SOURCE px), x, y, w (world width incl. border), r, border=14, cell=5, res=2, tape=true, contrast=1.3 }
VX.print = (o) => { const im = typeof o.src === 'string' ? VX.img(o.src) : o.src, b = o.border ?? 14, k = srcGeo(im, o.crop, o.w - b * 2), w = o.w, h = k.h + b * 2, res = o.res || 2;
  const sp = bake(o.key, w, h, res, (g) => { const pw = Math.round((w - b * 2) * res), ph = Math.round(k.h * res), src = PAINT.canvas(pw, ph), sg = src.getContext('2d'); sg.imageSmoothingQuality = 'high'; sg.drawImage(im, k.sx, k.sy, k.sw, k.sh, 0, 0, pw, ph);
    const ht = CL.halftone('vx_' + o.key, src, { cell: (o.cell ?? 5) * res, ink: '#1a1917', paper: '#e6e2d9', contrast: o.contrast ?? 1.3 });
    g.fillStyle = '#f3f1eb'; g.fillRect(0, 0, w, h); g.drawImage(ht, b, b, w - b * 2, k.h); paperWash(g, w, h, '#EFEBE3', 0.6); },
    (g) => { if (o.tape !== false) { tapeOn(g, 30, 3, -0.62); tapeOn(g, w - 30, 3, 0.55); } });
  return makePiece(o, w, h, sp, { k, inset: b }); };

// VX.card: index card (ruled), for typed paraphrases. o = { key, x, y, w, h, r, ruled=true, tint }. Type on it with VX.type inside card.local.
VX.card = (o) => { const w = o.w, h = o.h, res = o.res || 2; const sp = bake(o.key, w, h, res, (g) => { g.fillStyle = o.tint || '#EEEDED'; g.fillRect(0, 0, w, h); paperWash(g, w, h, '#F3F0E8', 0.8);
    if (o.ruled !== false) { g.strokeStyle = 'rgba(29,26,22,.16)'; g.lineWidth = 1; for (let y = 74; y < h - 10; y += 46) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.strokeStyle = 'rgba(182,82,85,.55)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, 50); g.lineTo(w, 50); g.stroke(); } });
  return makePiece(o, w, h, sp); };

// VX.sheet: any custom paper piece. o = { key, x, y, w, h, r, res, torn, tint (paper colour), paint(g, w, h) }. Use for calendars, receipts, tags, black cards (tint: VX.C.card).
VX.sheet = (o) => { const w = o.w, h = o.h, res = o.res || 2; const sp = bake(o.key, w, h, res, (g) => { g.save(); if (o.torn) { CL.tornRect(g, w, h, (o.seed || 5) + o.key.length, o.torn === true ? 3.2 : o.torn); g.clip(); }
    g.fillStyle = o.tint || VX.C.paper; g.fillRect(0, 0, w, h); if (o.wash !== false && (o.tint || '') !== VX.C.card) paperWash(g, w, h, '#F4F1EA', 0.8); if (o.paint) o.paint(g, w, h); g.restore(); }, tapes(o));
  return makePiece(o, w, h, sp); };

// VX.graph: graph paper with a data frame. o = { key, x, y, w, h, r, cell=22, dom:[x0,x1], rng:[y0,y1], m=[l,t,r,b] margins, tint }
// piece.X(v), piece.Y(v) map data -> local px; VX.plot draws ink on it.
VX.graph = (o) => { const w = o.w, h = o.h, res = o.res || 2, cell = o.cell || 22, m = o.m || [70, 40, 40, 60];
  const sp = bake(o.key, w, h, res, (g) => { g.fillStyle = o.tint || '#E9E3D6'; g.fillRect(0, 0, w, h); paperWash(g, w, h, '#F2EEE4', 0.8);
    for (let i = 0, x = cell / 2; x < w; x += cell, i++) { g.strokeStyle = i % 5 ? 'rgba(70,84,92,.13)' : 'rgba(70,84,92,.3)'; g.lineWidth = i % 5 ? 0.8 : 1.2; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    for (let i = 0, y = cell / 2; y < h; y += cell, i++) { g.strokeStyle = i % 5 ? 'rgba(70,84,92,.13)' : 'rgba(70,84,92,.3)'; g.lineWidth = i % 5 ? 0.8 : 1.2; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    if (o.paint) o.paint(g, w, h); });
  const p = makePiece(o, w, h, sp); const [x0, x1] = o.dom || [0, 1], [y0, y1] = o.rng || [0, 1];
  p.X = (v) => m[0] + (v - x0) / (x1 - x0) * (w - m[0] - m[2]); p.Y = (v) => h - m[3] - (v - y0) / (y1 - y0) * (h - m[1] - m[3]); p.m = m; return p; };

// VX.tracing: a sheet of tracing paper (translucent) with ink on it. o = { key, x, y, w, h, r, paint(g,w,h), tape=true }
VX.tracing = (o) => { const w = o.w, h = o.h, res = o.res || 2; const sp = bake(o.key, w, h, res, (g) => { g.fillStyle = 'rgba(232,230,224,.5)'; g.fillRect(0, 0, w, h); g.save(); g.globalAlpha = 0.16; g.fillStyle = g.createPattern(CL.paperTile('vxtrace', '#dcd9d2', { amt: 22, fibers: 500, grain: 16, fiberCol: [255, 255, 255] }), 'repeat'); g.fillRect(0, 0, w, h); g.restore();
    g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1.5; g.strokeRect(0.75, 0.75, w - 1.5, h - 1.5); if (o.paint) o.paint(g, w, h); }, (g) => { if (o.tape !== false) { tapeOn(g, 34, 0, -0.5, 76); tapeOn(g, w - 34, 0, 0.45, 76); } });
  return makePiece(o, w, h, sp); };

// VX.feed: continuous-feed printer paper (sprocket holes, perforations, pale bars). o = { key, x, y (centre of its TOP edge), w, r, sheet=330 }
// feed.drawLen(c, len, rowFn): draw `len` world px of paper unspooling from its top edge; rowFn(c, i, y, rowH) draws row i in local px (x from 0..w).
VX.feed = (o) => { const w = o.w, sh = o.sheet || 330, rowH = o.rowH || 22, res = o.res || 2;
  const tile = PAINT.cached('vx_feed_' + o.key, Math.ceil(w * res), Math.ceil(sh * res), (g) => { g.scale(res, res); g.fillStyle = '#ECEAE4'; g.fillRect(0, 0, w, sh); paperWash(g, w, sh, '#F1EEE7', 0.7);
    for (let y = 0, i = 0; y < sh; y += rowH * 3, i++) if (i % 2 === 0) { g.fillStyle = 'rgba(29,26,22,.055)'; g.fillRect(34, y, w - 68, rowH * 3); }
    g.fillStyle = 'rgba(12,12,11,.9)'; for (let y = 15; y < sh; y += 30) { g.beginPath(); g.arc(17, y, 5.2, 0, 7); g.arc(w - 17, y, 5.2, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(29,26,22,.25)'; g.lineWidth = 1; g.setLineDash([2, 3]); for (const x of [34, w - 34]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, sh); g.stroke(); } g.setLineDash([5, 4]); g.beginPath(); g.moveTo(0, sh - 0.5); g.lineTo(w, sh - 0.5); g.stroke(); });
  const p = { x: o.x, y: o.y, r: o.r || 0, w, sheet: sh, rowH };
  p.local = (c, fn) => { c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.translate(-w / 2, 0); fn(c, p); c.restore(); };
  p.pt = (lx, ly) => { const dx = lx - w / 2, cs = Math.cos(p.r), sn = Math.sin(p.r); return [p.x + dx * cs - ly * sn, p.y + dx * sn + ly * cs]; };
  p.drawLen = (c, len, rowFn, from = 0) => p.local(c, () => { if (len <= 0) return; const S = VX.SHADOW; c.save(); c.shadowColor = S.col; c.shadowBlur = S.blur; c.shadowOffsetX = S.x; c.shadowOffsetY = S.y; c.fillStyle = '#ECEAE4'; c.fillRect(0, from, w, len - from); c.restore();
    c.save(); c.beginPath(); c.rect(0, from, w, len - from); c.clip(); for (let y = Math.floor(from / sh) * sh; y < len; y += sh) c.drawImage(tile, 0, y, w, sh);
    if (rowFn) for (let i = Math.floor(from / rowH); i * rowH < len; i++) rowFn(c, i, i * rowH, rowH); c.restore(); });
  return p; };

// VX.cutNumerals: hand-cut numerals — each glyph on its own paper chip, uneven trims, slight tilts. Returns a piece (w,h computed).
// o = { key, text, x, y, size=VX.TYPE.num, r, seed, gap, style: 'paper' | 'black' | 'mix' }
VX.cutNumerals = (o) => { const size = o.size || VX.TYPE.num, text = String(o.text), R = rng(o.seed || 31), res = o.res || 2, gap = o.gap ?? size * 0.05;
  const mc = PAINT.canvas(8, 8).getContext('2d'); mc.font = VX.font('num', size);
  let x = 6; const chips = [...text].map((ch, i) => { if (ch === ' ') { x += size * 0.2; return null; } const gw = mc.measureText(ch).width, small = /[,.]/.test(ch), cw = gw + size * (small ? 0.14 : 0.2), chH = small ? size * 0.5 : size * 1.08;
      const chip = { ch, x, w: cw, h: chH, y: (small ? size * 0.66 : 0) + (R() - .5) * size * 0.07 + size * 0.1, rot: (R() - .5) * 0.09, j: [0, 1, 2, 3].map(() => [(R() - .5) * size * 0.05, (R() - .5) * size * 0.05]), dark: o.style === 'black' || (o.style === 'mix' && R() < 0.3), tone: R() }; x += cw + gap; return chip; }).filter(Boolean);
  const w = x + 6 - gap, h = size * 1.32;
  const sp = bake(o.key, w, h, res, (g) => { for (const k of chips) { g.save(); g.translate(k.x + k.w / 2, k.y + k.h / 2); g.rotate(k.rot);
      g.beginPath(); g.moveTo(-k.w / 2 + k.j[0][0], -k.h / 2 + k.j[0][1]); g.lineTo(k.w / 2 + k.j[1][0], -k.h / 2 + k.j[1][1]); g.lineTo(k.w / 2 + k.j[2][0], k.h / 2 + k.j[2][1]); g.lineTo(-k.w / 2 + k.j[3][0], k.h / 2 + k.j[3][1]); g.closePath();
      g.fillStyle = k.dark ? '#121211' : k.tone < 0.5 ? '#EEEDED' : k.tone < 0.8 ? '#E6E2DA' : '#E4DCCF'; g.fill();
      g.save(); g.clip(); g.globalAlpha = 0.5; g.globalCompositeOperation = 'multiply'; g.fillStyle = g.createPattern(CL.paperTile('vxwash', '#f1efe9', { amt: 9, fibers: 200, grain: 8 }), 'repeat'); g.fillRect(-k.w, -k.h, k.w * 2, k.h * 2); g.restore();
      g.fillStyle = k.dark ? '#EEEDED' : VX.C.ink; g.font = VX.font('num', size); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(k.ch, 0, /[,.]/.test(k.ch) ? k.h / 2 - size * 0.1 : k.h / 2 - size * 0.1); g.restore(); } });
  return makePiece(o, w, h, sp); };

// ---------------------------------------------------------------- labels, typing, counters
VX.typed = (text, t, at, rate = 13) => t == null || at == null ? text : t < at ? '' : [...text].slice(0, TY.typedCount(t, at, rate, 12)).join('');
// Borders-style black bar, bold white caps. Typed at 13 chars/s (12 fps) when {t, at} given; the bar grows with the text.
// o = { size=VX.TYPE.label, r, t, at, rate, align:'left'|'center'|'right', inv (paper bar, ink text: for use ON black cards) }. Returns {w,h} of the full label.
VX.label = (c, text, x, y, o = {}) => { const size = o.size || VX.TYPE.label, full = String(text).toUpperCase(), rate = o.rate || 30, lead = o.lead ?? Math.min(0.45, [...full].length / rate), s = VX.typed(full, o.t, o.at == null ? o.at : o.at - lead, rate);   /* director fix after review: labels start early and type fast so they are complete on their word; pass {lead: 0, rate: 13} for the old behaviour */ c.save(); c.font = VX.font('label', size); c.letterSpacing = (size * 0.075).toFixed(2) + 'px';
  const padX = size * 0.42, hh = Math.round(size * 1.52), fw = c.measureText(full).width + padX * 2, w = c.measureText(s).width + padX * 2;
  if (s) { c.translate(x, y); c.rotate(o.r || 0); const x0 = o.align === 'center' ? -fw / 2 : o.align === 'right' ? -fw : 0;
    c.fillStyle = o.inv ? VX.C.paper : '#0b0b0a'; c.fillRect(x0, -hh / 2, w, hh); if (!o.inv) { c.fillStyle = 'rgba(238,237,237,.13)'; c.fillRect(x0, -hh / 2, w, 1.2); c.fillRect(x0, hh / 2 - 1.2, w, 1.2); }
    c.fillStyle = o.inv ? VX.C.ink : VX.C.paper; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(s, x0 + padX, size * 0.05); }
  c.restore(); return { w: fw, h: hh }; };
// typed text (multi-line with \n). o = { t, at, rate=13, font: VX.font(...), size (for line height), col, align, lh=1.35 }
VX.type = (c, text, x, y, o = {}) => { const lines = String(text).split('\n'); let n = o.t == null || o.at == null ? 1e9 : o.t < o.at ? 0 : TY.typedCount(o.t, o.at, o.rate || 13, 12); c.save(); c.font = o.font || VX.font('serif', o.size || VX.TYPE.card); c.fillStyle = o.col || VX.C.ink; c.textAlign = o.align || 'left'; c.textBaseline = 'alphabetic'; if (o.track) c.letterSpacing = o.track + 'px';
  const lh = (o.size || VX.TYPE.card) * (o.lh || 1.35); lines.forEach((ln, i) => { if (n <= 0) return; const s = [...ln].slice(0, n).join(''); n -= [...ln].length; c.fillText(s, x, y + i * lh); }); c.restore(); };
// rolling counter on cubicOut, stepped at 12 fps -> number
VX.count = (t, at, dur, from, to) => Math.round(lerp(from, to, MO.cubicOut(clamp((VX.st(t) - at) / dur))));
VX.fmt = (v) => Math.round(v).toLocaleString('en-US');
// "already there at the cut": 1 from `at` on (12 fps), else 0. For slide-ins while tracking: VX.slide.
VX.on = (t, at) => VX.st(t) >= at - 1e-6 ? 1 : 0;
// a card slides in with a tilt that flattens (ONLY while tracking along a timeline / string). Returns {dx,dy,dr,alpha} for piece.draw, or null before `at`.
VX.slide = (t, at, { from = [380, -50], tilt = 0.17, dur = 0.6 } = {}) => { const q = clamp((VX.st(t) - at) / dur); if (q <= 0) return null; const e = MO.quartOut(q); return { dx: from[0] * (1 - e), dy: from[1] * (1 - e), dr: tilt * (1 - Math.min(1, e * 1.15)) }; };

// ---------------------------------------------------------------- pen work (12 fps, call inside piece.local or in world space)
const inkStroke = (c, pts, cum, d, col, lw) => { c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = col; c.globalAlpha = 0.22; c.lineWidth = lw + 3; DG.drawPartial(c, pts, cum, d); c.globalAlpha = 1; c.lineWidth = lw; DG.drawPartial(c, pts, cum, d); c.restore(); };   // core + slight bleed
const handCache = {};
const hand = (key, mk) => handCache[key] || (handCache[key] = (() => { const pts = mk(); return { pts, cum: DG.cum(pts) }; })());
// highlighter sweep over a rect, t0 -> t1 (multiply; marking only). rect = {x,y,w,h} or [x,y,w,h].
VX.hl = (c, r, t, t0, t1) => { const b = Array.isArray(r) ? { x: r[0], y: r[1], w: r[2], h: r[3] } : r; CL.highlight(c, b.x - 4, b.y - 2, b.w + 8, b.h + 4, MO.sineInOut(clamp((VX.st(t) - t0) / Math.max(0.01, t1 - t0)))); };
// highlighter that follows the narration: rects[i] is swept while words[i] ({t,e}) is spoken.
VX.hlWords = (c, rects, words, t) => rects.forEach((r, i) => VX.hl(c, r, t, words[i].t, words[i].e));
// red underline, 0.5–1 s. x0,y -> x1
VX.underline = (c, x0, y, x1, t, at, dur = 0.6, o = {}) => { const q = clamp((VX.st(t) - at) / dur); if (q <= 0) return; const h = hand(`u${x0}|${y}|${x1}|${o.seed || 1}`, () => DG.hand([[x0, y], [lerp(x0, x1, .5), y + 2], [x1, y - 1]], { amp: 1.2, seed: o.seed || 1 })); inkStroke(c, h.pts, h.cum, h.cum[h.cum.length - 1] * MO.cubicOut(q), o.col || VX.C.redHi, o.lw || VX.PEN.underline); };
// red circle: one stroke, ends crossing, not closed. 0.65–1 s.
VX.circle = (c, cx, cy, rx, ry, t, at, dur = 0.8, o = {}) => { const q = clamp((VX.st(t) - at) / dur); if (q <= 0) return; const h = hand(`c${cx}|${cy}|${rx}|${ry}|${o.seed || 2}`, () => DG.hand(DG.ellipsePts(cx, cy, rx, ry, -2.5, 1.09, 44), { amp: Math.min(2.4, rx * 0.03), seed: o.seed || 2 })); inkStroke(c, h.pts, h.cum, h.cum[h.cum.length - 1] * MO.cubicOut(q), o.col || VX.C.redHi, o.lw || VX.PEN.circle); };
// red string a -> b with sag, drawn tip-first over dur; pins at the ends. Returns the tip point (follow it with the camera).
VX.string = (c, a, b, t, at, dur = 0.8, o = {}) => { const h = hand(`s${a}|${b}|${o.sag ?? .06}`, () => CL.stringPts(a, b, o.sag ?? 0.06, 56)); const q = clamp((VX.st(t) - at) / dur); if (q <= 0) return a; const d = h.cum[h.cum.length - 1] * MO.sineInOut(q);
  CL.string(c, h.pts, h.cum, d, { col: o.col || VX.C.red, lw: o.lw || VX.PEN.string, shadow: 'rgba(0,0,0,.3)' }); if (o.pins !== false) { VX.pin(c, a[0], a[1]); if (q >= 1) VX.pin(c, b[0], b[1]); } return DG.pointAt(h.pts, h.cum, d); };
VX.stringTip = (a, b, t, at, dur = 0.8, sag = 0.06) => { const h = hand(`s${a}|${b}|${sag}`, () => CL.stringPts(a, b, sag, 56)); return DG.pointAt(h.pts, h.cum, h.cum[h.cum.length - 1] * MO.sineInOut(clamp((VX.st(t) - at) / dur))); };
VX.pin = (c, x, y) => { c.save(); c.translate(x, y); c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.arc(2.5, 4, 8.5, 0, 7); c.fill(); c.fillStyle = VX.C.redFill; c.beginPath(); c.arc(0, 0, 8.5, 0, 7); c.fill(); c.fillStyle = VX.C.red; c.beginPath(); c.arc(-1.2, -1.2, 6, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.arc(-3, -3, 2.2, 0, 7); c.fill(); c.restore(); };
// ink line through data points (already in local px): for staircases and curves on VX.graph. upto = 0..1 share drawn.
VX.plot = (c, pts, upto = 1, o = {}) => { if (upto <= 0 || pts.length < 2) return; const cum = o.cum || DG.cum(pts); inkStroke(c, pts, cum, cum[cum.length - 1] * clamp(upto), o.col || VX.C.redHi, o.lw || VX.PEN.plot); };
VX.stairs = (xs, ys, X, Y) => { const o = []; for (let i = 0; i < xs.length; i++) { if (i && ys[i] !== ys[i - 1]) o.push([X(xs[i]), Y(ys[i - 1])]); if (!i || ys[i] !== ys[i - 1] || i === xs.length - 1) o.push([X(xs[i]), Y(ys[i])]); } return o; };
// GREEN IS LEAN'S YES ONLY. Tick: two strokes in ~3 steps. Stamp: rough-inked box with text, lands with one oversized step.
VX.tick = (c, x, y, s, t, at, o = {}) => { const q = clamp((VX.st(t) - at) / 0.25); if (q <= 0) return; const pts = [[x - s * 0.5, y + s * 0.02], [x - s * 0.14, y + s * 0.4], [x + s * 0.56, y - s * 0.46]], cum = DG.cum(pts); inkStroke(c, pts, cum, cum[2] * q, VX.C.green, o.lw || Math.max(2.5, s * 0.2)); };
const stampSprite = (text, size) => PAINT.cached('vx_stamp_' + text + size, 10, 10, (g, cv) => { const mc = g; mc.font = VX.font('label', size); const tw = mc.measureText(text).width + size * 0.12 * text.length, w = Math.ceil(tw + size * 1.3), h = Math.ceil(size * 2); cv.width = w * 2; cv.height = h * 2; g.scale(2, 2);
  g.strokeStyle = g.fillStyle = VX.C.green; g.lineWidth = size * 0.11; g.strokeRect(size * 0.12, size * 0.12, w - size * 0.24, h - size * 0.24); g.lineWidth = size * 0.035; g.strokeRect(size * 0.3, size * 0.3, w - size * 0.6, h - size * 0.6);
  g.font = VX.font('label', size); g.letterSpacing = (size * 0.12) + 'px'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2 + size * 0.06, h / 2 + size * 0.06);
  const R = rng(text.length * 13 + 5); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < w * h / 26; i++) { g.globalAlpha = 0.25 + R() * 0.6; const r = R() < 0.9 ? 0.5 + R() * 1.1 : 1.5 + R() * 3; g.beginPath(); g.arc(R() * w, R() * h, r, 0, 7); g.fill(); } });
VX.stamp = (c, text, x, y, o = {}) => { const size = o.size || 54; if (o.t != null && VX.st(o.t) < o.at - 1e-6) return; const sp = stampSprite(String(text).toUpperCase(), size), big = o.t != null && VX.st(o.t) < o.at + 1 / 12 - 1e-6 ? 1.14 : 1; c.save(); c.translate(x, y); c.rotate(o.r ?? -0.09); c.scale(big, big); c.globalAlpha = 0.92; c.drawImage(sp, -sp.width / 4, -sp.height / 4, sp.width / 2, sp.height / 2); c.restore(); };

// magnifier at world (x,y), radius R: redraws drawFn(c) (your world draw) magnified `mag`× inside the lens, then the rim. No glow.
VX.magnifier = (c, x, y, R, mag, drawFn, o = {}) => { c.save(); c.beginPath(); c.arc(x, y, R, 0, 7); c.clip(); c.fillStyle = VX.C.desk; c.fillRect(x - R, y - R, R * 2, R * 2); c.translate(x, y); c.scale(mag, mag); c.translate(-(o.fx ?? x), -(o.fy ?? y)); drawFn(c); c.restore();
  c.save(); const a = o.handle ?? 0.9; c.lineCap = 'round'; c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = R * 0.2; c.beginPath(); c.moveTo(x + Math.cos(a) * R * 1.08 + 4, y + Math.sin(a) * R * 1.08 + 8); c.lineTo(x + Math.cos(a) * R * 2.1 + 4, y + Math.sin(a) * R * 2.1 + 8); c.stroke();
  c.strokeStyle = '#0b0b0a'; c.beginPath(); c.moveTo(x + Math.cos(a) * R * 1.08, y + Math.sin(a) * R * 1.08); c.lineTo(x + Math.cos(a) * R * 2.1, y + Math.sin(a) * R * 2.1); c.stroke(); c.strokeStyle = '#3a3835'; c.lineWidth = R * 0.05; c.stroke();
  c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = R * 0.1; c.beginPath(); c.arc(x + 3, y + 6, R, 0, 7); c.stroke(); c.strokeStyle = '#2a2927'; c.lineWidth = R * 0.1; c.beginPath(); c.arc(x, y, R, 0, 7); c.stroke(); c.strokeStyle = '#8d8a84'; c.lineWidth = R * 0.018; c.beginPath(); c.arc(x, y, R * 1.035, 0, 7); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = R * 0.03; c.beginPath(); c.arc(x, y, R * 0.86, -2.5, -1.7); c.stroke(); c.restore(); };

// ---------------------------------------------------------------- clips (real footage)
// full frame, colour: the live clip as the film plays it. o = { z, fx, fy } push in around a focus.
VX.clipFull = (c, n, filmT, o = {}) => MD.cover(c, VX.clipFrame(n, filmT), { z: o.z || 1, fx: o.fx ?? 0.5, fy: o.fy ?? 0.5 });
const dotTile = (cell) => PAINT.cached('vx_dots' + cell, 10, 10, (g, cv) => { const d = Math.max(2, Math.round(cell * 0.707)), n = d * 8; cv.width = cv.height = n; g.fillStyle = '#fff'; g.fillRect(0, 0, n, n);
  for (let j = -1; j <= 9; j++) for (let i = -1; i <= 9; i++) { if ((i + j) & 1) continue; const x = i * d, y = j * d, gr = g.createRadialGradient(x, y, 0, x, y, d * 1.05); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - d * 1.1, y - d * 1.1, d * 2.2, d * 2.2); } });
const clipBuf = {};
// a desk print that PLAYS a clip: paper border + tape; grey + print screen by default (o.color = true keeps it in colour).
// o = { x, y, w (world width incl. border), r, border=14, color=false, tape=true, crop:[sx,sy,sw,sh] source px, frame: image (override), still (frame index) }
// returns {w,h}. In world space.
VX.clipPrint = (c, n, filmT, o) => { const im = o.frame || (o.still != null ? VX.frameN(n, o.still) : VX.clipFrame(n, filmT)), b = o.border ?? 14, cr = o.crop || [0, 0, im.naturalWidth || im.width, im.naturalHeight || im.height], iw = o.w - b * 2, ih = iw * cr[3] / cr[2], w = o.w, h = ih + b * 2;
  const bw = Math.round(iw * 1.5), bh = Math.round(ih * 1.5), key = n + '|' + bw + 'x' + bh, buf = clipBuf[key] || (clipBuf[key] = PAINT.canvas(bw, bh)), g = buf.getContext('2d');
  g.globalCompositeOperation = 'source-over'; g.filter = o.color ? 'none' : 'grayscale(1) contrast(1.12) brightness(1.06)'; g.drawImage(im, cr[0], cr[1], cr[2], cr[3], 0, 0, bw, bh); g.filter = 'none';
  if (!o.color) { g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.55; g.fillStyle = g.createPattern(dotTile(6), 'repeat'); g.fillRect(0, 0, bw, bh); g.globalAlpha = 1; g.globalCompositeOperation = 'multiply'; g.fillStyle = '#e9e5dc'; g.fillRect(0, 0, bw, bh); g.globalCompositeOperation = 'source-over'; }
  const S = VX.SHADOW; c.save(); c.translate(o.x, o.y); c.rotate(o.r || 0); c.save(); c.shadowColor = S.col; c.shadowBlur = S.blur; c.shadowOffsetX = S.x; c.shadowOffsetY = S.y; c.fillStyle = '#EFECE5'; c.fillRect(-w / 2, -h / 2, w, h); c.restore();
  c.drawImage(buf, -iw / 2, -ih / 2, iw, ih); if (o.tape !== false) { tapeOn(c, -w / 2 + 30, -h / 2 + 3, -0.62); tapeOn(c, w / 2 - 30, -h / 2 + 3, 0.55); } c.restore(); return { w, h }; };

// ---------------------------------------------------------------- chapter card / title (Vox-native, not centred slides)
// chapter card: a big black label typed onto the desk (world space), then a red underline. o = { t, at=0.08, size, r }
VX.chapterCard = (c, text, x, y, o = {}) => { const at = o.at ?? 0.08, size = o.size || VX.TYPE.chapter, m = VX.label(c, text, x, y, { size, t: o.t, at, r: o.r ?? -0.012, lead: 0, rate: 13 }); const tEnd = at + [...text].length / 13;
  c.save(); c.translate(x, y); c.rotate(o.r ?? -0.012); VX.underline(c, 6, m.h / 2 + 16, m.w * 0.62, o.t, tEnd + 0.08, 0.5, { seed: text.length }); c.restore(); return m; };
// title: typed over a black card that sits on the desk (screen space; the desk shows around it). o = { t, at=0.15, sub }
VX.titleCard = (c, text, o = {}) => { const t = o.t ?? 1e9, at = o.at ?? 0.15, size = o.size || VX.TYPE.title; const card = VX.sheet({ key: 'titlecard', x: W / 2, y: H / 2 - 10, w: 1560, h: 720, r: -0.008, tint: VX.C.card, torn: 2.4, res: 1 }); card.draw(c);
  card.local(c, () => { const words = String(text).toUpperCase().split(' '), lines = o.lines || [words.slice(0, 2).join(' '), words.slice(2).join(' ')].filter(Boolean); let n = t < at ? 0 : TY.typedCount(t, at, 13, 12);
    c.font = VX.font('label', size); c.letterSpacing = (size * 0.02) + 'px'; c.fillStyle = VX.C.paper; c.textBaseline = 'alphabetic';
    lines.forEach((ln, i) => { if (n <= 0) return; c.fillText([...ln].slice(0, n).join(''), 110, 300 + i * size * 1.16); n -= [...ln].length + 1; });
    const tEnd = at + (lines.join(' ').length) / 13; VX.underline(c, 112, 300 + (lines.length - 1) * size * 1.16 + 34, 112 + Math.min(1200, c.measureText(lines[lines.length - 1]).width), t, tEnd + 0.1, 0.6, { lw: 9, seed: 4 });
    if (o.sub) VX.type(c, o.sub, 114, 660, { t, at: tEnd + 0.5, font: VX.font('cap', 30), size: 30, col: 'rgba(238,237,237,.7)', track: 3 }); }); return card; };
})();

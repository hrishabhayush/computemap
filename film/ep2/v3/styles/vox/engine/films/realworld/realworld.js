// realworld chapter (film 222.368–300.138). 22 shots, see realworld/镜头表.md. Every frame is a pure function of lt.
(() => {
const IMG = (n) => 'films/realworld/img/' + n + '.png';
const OFF = { kt: [650, 120], ks: [640, 200], gt: [950, 300], gs: [1000, 20], gbT: [760, 690], gbA: [760, 4440], gbQ: [760, 2780], sci: [100, 1260], nprH: [780, 460], nprT: [780, 2180], nprT2: [780, 3620], ewD: [500, 820], dawnH: [900, 1930], dawnB: [920, 4800], ewH: [500, 370], ewB: [500, 1590], randT: [400, 330], randP: [1100, 1580], wayT: [520, 380], wayM: [520, 2210] };
const T0 = [0, 2.2, 5.6, 8.8, 11.5, 15.3, 18.4, 21.5, 27, 30, 34.4, 36.6, 40.7, 43.3, 45.7, 49, 53.6, 57.6, 61.3, 65.6, 70, 73.4];
VX.chunk('realworld', {
  assets: ['robot.jpg', 'drug.jpg', 'fed.jpg', 'riemann.jpg', IMG('robot'), IMG('robot2'), IMG('fed2'), ...Object.keys(OFF).map(IMG)],
  shots: [s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22].map((draw, i) => ({ from: T0[i], draw })),
});
const W = VX.W, WE = VX.WE, C = VX.C;
const cam = (x, y, z) => ({ x, y, z });
const pieces = {}; const P = (key, make) => pieces[key] || (pieces[key] = make());
const doc = (n, o) => P(o.key || n, () => VX.doc({ key: 'rw_' + (o.key || n), src: IMG(n), res: 3, ...o }));
const sr = (p, n, r) => p.S(r[0] - OFF[n][0], r[1] - OFF[n][1], r[2], r[3]);          // absolute scan rect -> local rect
const wr = (p, n, r) => p.rectS(r[0] - OFF[n][0], r[1] - OFF[n][1], r[2], r[3]);      // absolute scan rect -> world rect
const hl = (c, p, n, r, lt, t0, t1) => VX.hl(c, sr(p, n, r), lt, t0, t1);
const part = (r, a, b) => [r[0] + r[2] * a, r[1], r[2] * (b - a), r[3]];              // a..b share of a text line
const hand = (c, text, x, y, lt, at, size = 40, r = -0.04, rate = 16) => { c.save(); c.translate(x, y); c.rotate(r); VX.type(c, text, 0, 0, { t: lt, at, font: VX.font('hand', size), size, col: C.redHi, rate }); c.restore(); };
const cap = (c, text, x, y, size = 20, col = 'rgba(238,237,237,.82)') => { c.save(); c.font = VX.font('cap', size); c.letterSpacing = '1.6px'; c.fillStyle = col; c.fillText(text.toUpperCase(), x, y); c.restore(); };
const tag = (key, small, big, x, y, r, fs = 60) => P(key, () => { const g0 = document.createElement('canvas').getContext('2d'); g0.font = VX.font('num', fs); const tw = g0.measureText(big).width; g0.font = VX.font('cap', fs * 0.3); const sw = small ? g0.measureText(small).width + small.length * fs * 0.06 : 0, w = Math.max(tw, sw) + fs * 2.5, h = fs * (small ? 1.95 : 1.5);
  const p = VX.sheet({ key: 'rw_' + key, x, y, w, h, r, tint: 'rgba(0,0,0,0)', wash: false, paint(g, w, h) { g.beginPath(); g.moveTo(0, h * 0.5); g.lineTo(fs * 0.55, 0); g.lineTo(w, 0); g.lineTo(w, h); g.lineTo(fs * 0.55, h); g.closePath(); g.fillStyle = '#C9B289'; g.fill(); g.save(); g.clip(); g.globalAlpha = 0.5; g.globalCompositeOperation = 'multiply'; g.fillStyle = g.createPattern(CL.paperTile('vxwash', '#f1efe9', { amt: 9, fibers: 200, grain: 8 }), 'repeat'); g.fillRect(0, 0, w, h); g.restore();
    const hx = fs * 0.95, hy = h / 2; g.fillStyle = '#171716'; g.beginPath(); g.arc(hx, hy, fs * 0.2, 0, 7); g.fill(); g.strokeStyle = 'rgba(238,237,237,.6)'; g.lineWidth = fs * 0.045; g.stroke(); g.fillStyle = C.redFill; g.beginPath(); g.arc(hx, hy, fs * 0.13, 0, 7); g.fill(); g.fillStyle = C.red; g.beginPath(); g.arc(hx - fs * 0.02, hy - fs * 0.02, fs * 0.09, 0, 7); g.fill();
    g.fillStyle = C.ink; g.textBaseline = 'alphabetic'; if (small) { g.save(); g.globalAlpha = 0.85; g.font = VX.font('cap', fs * 0.3); g.letterSpacing = (fs * 0.06) + 'px'; g.fillText(small, fs * 1.6, fs * 0.56); g.restore(); } g.font = VX.font('num', fs); g.fillText(big, fs * 1.6, h - fs * 0.3); } }); p.hole = () => p.pt(fs * 0.95, p.h / 2); return p; });

// ---- attempt strips: a row of step cells, one score cell at the end
const paintStrip = (g, w, h, seed, score) => { const R = U.rng(seed), n = Math.floor((w - h * 2.4) / (h * 0.82)); g.fillStyle = R() < 0.5 ? '#EEEDED' : '#E6E2DA'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(29,26,22,.55)'; g.lineWidth = Math.max(1, h * 0.03);
  for (let i = 0; i < n; i++) { const x = h * 0.3 + i * h * 0.82; g.strokeRect(x, h * 0.2, h * 0.6, h * 0.6); g.beginPath(); const k = Math.floor(R() * 4), cx = x + h * 0.3, cy = h * 0.5, d = h * 0.16; g.moveTo(cx - (k === 0 ? d : k === 1 ? -d : 0), cy - (k === 2 ? d : k === 3 ? -d : 0)); g.lineTo(cx + (k === 0 ? d : k === 1 ? -d : 0), cy + (k === 2 ? d : k === 3 ? -d : 0)); g.stroke(); g.beginPath(); g.arc(cx + (k === 0 ? d : k === 1 ? -d : 0), cy + (k === 2 ? d : k === 3 ? -d : 0), h * 0.05, 0, 7); g.fillStyle = C.ink; g.fill(); }
  const sx = w - h * 2.0; g.setLineDash([h * 0.12, h * 0.1]); g.strokeRect(sx, h * 0.14, h * 1.75, h * 0.72); g.setLineDash([]);
  if (score != null) { g.fillStyle = C.redHi; g.font = VX.font('hand', h * 0.8); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(score, sx + h * 0.87, h * 0.52); g.strokeStyle = C.redHi; g.lineWidth = h * 0.07; g.beginPath(); g.ellipse(sx + h * 0.87, h * 0.5, h * 0.55, h * 0.36, -0.1, 0.3, 6.6); g.stroke(); } };
const SW = 1520, SH = 46, NS = 18;
const stripGeo = (i) => { const R = U.rng(900 + i); return { x: 960 + (R() - .5) * 90, y: 98 + i * 52 + (R() - .5) * 6, r: (R() - .5) * 0.022, score: R() < 0.2 ? '1' : '0' }; };
const strip = (i, hero) => P('strip' + i + (hero ? 'h' : ''), () => { const s = stripGeo(i); return VX.sheet({ key: 'rw_strip' + i + (hero ? 'h' : ''), x: s.x, y: s.y, w: SW, h: SH, r: s.r, res: 3, wash: false, paint: (g, w, h) => paintStrip(g, w, h, 40 + i, hero ? null : s.score) }); });
const HERO = 9;
const prints = () => P('prints', () => ({
  robot: VX.print({ key: 'rw_robot1', src: IMG('robot'), x: 500, y: 650, w: 900, r: -0.03 }),
  drug: VX.print({ key: 'rw_drug1', src: 'drug.jpg', crop: [0, 250, 1157, 1100], x: 1010, y: 390, w: 560, r: 0.035 }),
  fed: VX.print({ key: 'rw_fed1', src: 'fed.jpg', x: 1440, y: 680, w: 880, r: 0.02 }),
}));
// flood of attempts for shot 4: k=0 under the neat strips, k=1 above them (clear of the centre band)
const flood = (k) => P('flood' + k, () => VX.sheet({ key: 'rw_flood' + k, x: 960, y: 540, w: 4000, h: 2400, res: 1, tint: 'rgba(0,0,0,0)', wash: false, paint(g, w, h) { const R = U.rng(70 + k), n = k ? 40 : 150;
  for (let i = 0; i < n; i++) { const x = R() * w; let y = R() * h; const sc = 1.25 + R() * 0.6, rot = (R() < .5 ? -1 : 1) * (0.05 + R() * 0.09), score = R() < 0.2 ? '1' : '0'; if (k && Math.abs(y - 1200) < 660) y = y < 1200 ? y - 660 : y + 660;
    g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.translate(-SW / 2, -SH / 2); g.shadowColor = 'rgba(0,0,0,.32)'; g.shadowBlur = 10; g.shadowOffsetY = 5; g.fillStyle = '#E6E2DA'; g.fillRect(0, 0, SW, SH); g.shadowColor = 'transparent'; paintStrip(g, SW, SH, 1000 + k * 500 + i, score); g.restore(); } } }));
// ================= Revision 2: wider camera, less text, pen drawings on paper =================
const prog = (lt, t0, t1) => Math.min(1, Math.max(0, (VX.st(lt) - t0) / Math.max(0.01, t1 - t0)));
const wob = (pts, seed, amp = 2) => { const R = U.rng(seed); return pts.map(([x, y]) => [x + (R() - .5) * amp, y + (R() - .5) * amp]); };
const seg = (a, b, seed = 1, amp = 2.2, n = 10) => wob(Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]), seed, amp);
const poly = (ps, seed = 1, amp = 2.2) => ps.slice(1).flatMap((p, i) => seg(ps[i], p, seed + i, amp, 8));
const ell = (cx, cy, rx, ry, seed = 1, turn = 1.07, a0 = -2.4) => wob(Array.from({ length: 49 }, (_, i) => { const a = a0 + i / 48 * Math.PI * 2 * turn; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; }), seed, Math.max(1.5, rx * 0.025));
const ink = (c, pts, lt, t0, t1, o = {}) => VX.plot(c, pts, prog(lt, t0, t1), { col: o.col || C.ink, lw: o.lw || 4.5 });
const arrow = (c, pts, lt, t0, t1, o = {}) => { ink(c, pts, lt, t0, t1, o); if (prog(lt, t0, t1) >= 1) { const b = pts[pts.length - 1], a = pts[pts.length - 4] || pts[0], an = Math.atan2(b[1] - a[1], b[0] - a[0]), L = o.head || 24; VX.plot(c, [[b[0] - L * Math.cos(an - .5), b[1] - L * Math.sin(an - .5)], b, [b[0] - L * Math.cos(an + .5), b[1] - L * Math.sin(an + .5)]], 1, { col: o.col || C.ink, lw: o.lw || 4.5 }); } };
const squig = (seed, x0, y0, x1, y1, A = 60) => { const R = U.rng(seed), p1 = R() * 6, p2 = R() * 6, p3 = R() * 6, n = 90; return Array.from({ length: n + 1 }, (_, i) => { const q = i / n, en = Math.sin(q * Math.PI) ** 0.5; return [x0 + (x1 - x0) * q + 26 * Math.sin(i * 0.55 + p3) * en, y0 + (y1 - y0) * q + (A * Math.sin(i * 0.19 + p1) + A * 0.5 * Math.sin(i * 0.47 + p2)) * en]; }); };
const dot = (c, x, y, r, lt, at) => { if (!VX.on(lt, at)) return; c.fillStyle = C.redHi; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const paper = (key, x, y, w, h, r, o = {}) => P(key, () => VX.sheet({ key: 'rw_' + key, x, y, w, h, r, torn: 2.4, tint: '#EEEDED', ...o }));
const strips = (c, list) => list.forEach(([i, x, y, r]) => strip(i).at(x, y, r).draw(c));

// 01 chapter card over the three real-world prints
function s01(c, s, lt) { const p = prints(), cm = cam(960, 540, 1.0); VX.desk(c, cm);
  VX.world(c, cm, () => { strips(c, [[2, 1450, 110, 0.04], [5, 1560, 170, -0.02], [8, 300, 1040, 0.03], [11, 330, 150, -0.03], [13, 1500, 1040, -0.02]]); p.robot.draw(c); p.fed.draw(c); p.drug.draw(c); });
  VX.layer(c, cm, 2, () => VX.chapterCard(c, 'The real world', 110, 330, { t: lt })); }

// 02 brute force: attempt strips pile up (objects only)
function s02(c, s, lt) { const cm = cam(960, 540, 1.0); VX.desk(c, cm);
  VX.world(c, cm, () => { for (let i = 0; i < NS; i++) { const o = (i * 7) % NS; if (i < 3 || VX.on(lt, 2.2 + (i - 2) * 0.1)) strip(o).draw(c); } }); }

// 03–04 one long path, one score; then a pile of them
const SQ = () => paper('sq', 960, 540, 1500, 560, -0.01);
const sqSmall = (i) => P('sqs' + i, () => { const R = U.rng(600 + i); return VX.sheet({ key: 'rw_sqs' + i, x: 0, y: 0, w: 760, h: 240, r: 0, torn: 2.2, tint: i % 2 ? '#EEEDED' : '#E4DCCF', paint(g) { const pts = squig(40 + i, 50, 120, 650, 120, 42); g.strokeStyle = C.ink; g.lineWidth = 4; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.fillStyle = C.redHi; g.beginPath(); g.arc(690, 120, 11, 0, 7); g.fill(); } }); });
const drawSQ = (c, lt) => { const sq = SQ(), path = squig(7, 110, 280, 1290, 270, 95); sq.draw(c); sq.local(c, () => { ink(c, path, lt, 5.75, W('s7a', 'one') - 0.05, { lw: 5.5 }); dot(c, 1340, 268, 16, lt, W('s7a', 'one')); VX.circle(c, 1340, 268, 54, 46, lt, W('s7a', 'score'), 0.55);
    const q = prog(lt, W('s7a', 'whole'), W('s7a', 'whole') + 0.6); if (q > 0) VX.plot(c, poly([[100, 430], [100, 462], [1290, 462], [1290, 430]], 5, 1.5), q, { col: C.redHi, lw: 4.5 }); }); };
function s03(c, s, lt) { const cm = cam(960, 540, 1.0); VX.desk(c, cm); VX.world(c, cm, () => { for (let i = 0; i < NS; i++) strip(i).draw(c); drawSQ(c, lt); }); }
function s04(c, s, lt) { const cm = VX.camera(cam(960, 540, 1.0), [{ at: 8.85, to: cam(960, 560, 0.62), ease: 'pull', dur: 1.6 }])(lt); VX.desk(c, cm);
  VX.world(c, cm, () => { flood(0).draw(c); for (let i = 0; i < NS; i++) strip(i).draw(c); drawSQ(c, lt);
    const R = U.rng(31); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + R(), rad = 0.75 + R() * 0.5, x = 960 + Math.cos(a) * 1050 * rad, y = 560 + Math.sin(a) * 600 * rad, r = (R() - .5) * 0.5; if (VX.on(lt, 9.1 + i * 0.13)) sqSmall(i % 8).at(x, y, r).draw(c); } });
  VX.layer(c, cm, 2, () => flood(1).draw(c)); }

// 05–06 Karpathy: the page, the quote clipping, a straw in two pen strokes
const W5 = () => P('w5', () => ({ kt: doc('kt', { key: 'ktA', crop: [0, 0, 2300, 1040], x: 540, y: 420, w: 960, r: -0.014, tape: [[80, 4, -0.5], [880, 4, 0.5]] }), kb: doc('kt', { key: 'ktB', crop: [0, 1300, 2300, 350], x: 520, y: 700, w: 960, r: 0.012, torn: true }), ks: doc('ks', { key: 'ks5', x: 1390, y: 580, w: 900, r: 0.02, torn: true }) }));
const drawW5 = (c, lt) => { const p = W5(); strips(c, [[3, 1500, 150, 0.06], [5, 1640, 205, -0.03], [7, 500, 960, 0.02], [9, 620, 1015, -0.02], [1, 1500, 1010, 0.03]]); p.kt.draw(c); p.kb.draw(c); VX.string(c, p.kb.pt(900, 70), p.ks.pt(50, 40), lt, W('s7a', 'founding'), 0.7, { sag: 0.1 }); p.ks.draw(c); VX.pin(c, ...p.ks.pt(50, 40));
  p.ks.local(c, () => { const L1 = [1577, 607, 453, 46]; hl(c, p.ks, 'ks', part(L1, 0, 0.19), lt, W('s7a', 'called'), W('s7a', 'sucking')); hl(c, p.ks, 'ks', part(L1, 0.19, 0.5), lt, W('s7a', 'sucking'), W('s7a', 'supervision')); hl(c, p.ks, 'ks', part(L1, 0.5, 1), lt, W('s7a', 'supervision'), W('s7a', 'through')); hl(c, p.ks, 'ks', [713, 669, 278, 46], lt, W('s7a', 'through'), WE('s7a', 'straw'));
});
  const st = paper('straw', 1500, 868, 640, 200, -0.04); st.draw(c); st.local(c, () => { ink(c, seg([70, 150], [440, 62], 3, 2.5, 14).concat(seg([440, 62], [545, 78], 4, 2, 5)), lt, W('s7a', 'through'), W('s7a', 'straw'), { col: C.redHi, lw: 6 }); ink(c, seg([78, 176], [446, 88], 6, 2.5, 14).concat(seg([446, 88], [541, 103], 7, 2, 5)), lt, W('s7a', 'straw'), W('s7a', 'straw') + 0.4, { col: C.redHi, lw: 6 }); ink(c, ell(545, 90, 7, 14, 9), lt, W('s7a', 'straw') + 0.4, W('s7a', 'straw') + 0.6, { col: C.redHi, lw: 4 }); }); return p; };
function s05(c, s, lt) { const cm = cam(960, 560, 1.0); VX.desk(c, cm); VX.world(c, cm, () => drawW5(c, lt)); VX.layer(c, cm, 2, () => VX.label(c, 'Andrej Karpathy', 80, 150, { size: 50, r: -0.02 })); }
function s06(c, s, lt) { const cm = cam(1190, 570, 1.22); VX.desk(c, cm); VX.world(c, cm, () => drawW5(c, lt)); }

// 07–08 xAI: one clipping, one underline, one highlight; two equal bars drawn beside it
const W7 = () => P('w7', () => ({ gs: doc('gs', { x: 650, y: 590, w: 1120, r: -0.008 }), gt: doc('gt', { x: 560, y: 190, w: 900, r: 0.02 }), bars: paper('bars', 1520, 570, 560, 640, 0.02) }));
const drawW7 = (c, lt) => { const p = W7(); strips(c, [[1, 1500, 100, -0.05], [6, 1560, 160, 0.03], [10, 1500, 1010, -0.02], [12, 400, 1040, 0.02]]); p.gt.draw(c); p.gs.draw(c); p.bars.draw(c);
  p.gs.local(c, () => { const r = sr(p.gs, 'gs', part([1079, 546, 1423, 39], 0.265, 0.605)); VX.underline(c, r.x, r.y + r.h + 1, r.x + r.w, lt, W('s7a', 'eats'), 0.7, { lw: 3.5 }); hl(c, p.gs, 'gs', [1628, 602, 294, 39], lt, W('s7a', 'at', 1), WE('s7a', 'scale')); });
  p.bars.local(c, () => { const base = 520, top = 150; ink(c, seg([60, base], [500, base], 2, 2, 12), lt, 21.6, 22.0);
    for (let k = 0; k < 16; k++) { const x = 70 + (k % 8) * 54, y = 40 + Math.floor(k / 8) * 50, t0 = W('s7a', 'eats') + k * 0.07; ink(c, poly([[x, y], [x + 38, y], [x + 38, y + 34], [x, y + 34], [x, y - 1]], 90 + k, 1.4), lt, t0, t0 + 0.12, { lw: 3.5 }); }
    ink(c, poly([[120, base], [120, top], [230, top], [230, base]], 11), lt, W('s7a', 'ran'), W('s7a', 'Grok') + 0.3, { col: C.redHi, lw: 5.5 });
    c.save(); c.setLineDash([12, 12]); ink(c, seg([240, top], [330, top], 9, 1, 6), lt, W('s7a', 'at', 1), WE('s7a', 'scale'), { col: C.redHi, lw: 3 }); c.restore();
    ink(c, poly([[330, base], [330, top], [440, top], [440, base]], 21), lt, W('s7a', 'building'), W('s7a', 'model', 1) + 0.3, { lw: 5.5 });
    hand(c, 'practice', 108, 580, lt, W('s7a', 'practice'), 44, -0.03, 20); c.save(); c.translate(322, 582); c.rotate(-0.02); VX.type(c, 'building', 0, 0, { t: lt, at: W('s7a', 'building') + 0.2, font: VX.font('hand', 44), size: 44, col: C.ink, rate: 20 }); c.restore(); }); return p; };
function s07(c, s, lt) { const cm = cam(960, 560, 1.0); VX.desk(c, cm); VX.world(c, cm, () => drawW7(c, lt)); VX.layer(c, cm, 2, () => VX.label(c, 'xAI · Grok 4 · Jul 9, 2025', 110, 74, { size: 30, r: 0.02 })); }
function s08(c, s, lt) { const cm = cam(955, 575, 1.04); VX.desk(c, cm); VX.world(c, cm, () => drawW7(c, lt)); }

// 09 in math, tries are nearly free: quick little paths fly onto a sheet
function s09(c, s, lt) { const pp = paper('free', 640, 560, 1000, 760, -0.012), rie = P('rie', () => VX.print({ key: 'rw_rie', src: 'riemann.jpg', x: 1560, y: 330, w: 430, r: 0.05 })), nf = P('nf', () => VX.cutNumerals({ key: 'rw_nf', text: 'NEARLY FREE', x: 1390, y: 760, size: 104, r: -0.03, seed: 5, style: 'mix' }));
  const cm = cam(960, 540, 1.0); VX.desk(c, cm);
  VX.world(c, cm, () => { strips(c, [[2, 1400, 80, 0.03], [4, 1500, 1010, -0.03], [9, 300, 1040, 0.02], [6, 1450, 560, 0.05]]); rie.draw(c); pp.draw(c);
    pp.local(c, () => { for (let i = 0; i < 14; i++) { const y = 70 + i * 48, t0 = 27.25 + i * 0.15; ink(c, squig(200 + i, 70, y, 860, y, 14), lt, t0, t0 + 0.22, { lw: 3.5 }); dot(c, 900, y, 8, lt, t0 + 0.22); } }); });
  VX.layer(c, cm, 3, () => { if (VX.on(lt, W('s7b', 'nearly'))) nf.draw(c); }); }

// 10 in the real world, every try costs something
function s10(c, s, lt) { const p = prints(), ec = P('ec', () => VX.cutNumerals({ key: 'rw_ec', text: 'EVERY TRY COSTS', x: 700, y: 180, size: 120, r: -0.02, seed: 8, style: 'mix' }));
  const cm = cam(960, 540, 1.0); VX.desk(c, cm);
  VX.world(c, cm, () => { strips(c, [[5, 1560, 170, -0.02], [8, 300, 1040, 0.03], [13, 1500, 1040, -0.02], [3, 1500, 100, 0.03]]); p.robot.draw(c); p.fed.draw(c); p.drug.draw(c);
    VX.string(c, p.robot.pt(700, 120), p.drug.pt(120, 300), lt, W('s7b', 'every') - 0.2, 0.4, { sag: 0.08 }); VX.string(c, p.drug.pt(420, 420), p.fed.pt(520, 120), lt, W('s7b', 'try') - 0.2, 0.4, { sag: 0.06 }); });
  VX.layer(c, cm, 3, () => { if (VX.on(lt, W('s7b', 'costs'))) ec.draw(c); }); }

// 11 robots, the clearest case
function s11(c, s, lt) { const rb = P('robot3', () => VX.print({ key: 'rw_robot3', src: IMG('robot2'), x: 940, y: 540, w: 1400, r: -0.012, cell: 3.5 })), gbT = doc('gbT', { key: 'gbT11', x: 1640, y: 900, w: 760, r: 0.05, torn: true });
  const cm = cam(960, 540, 1.0); VX.desk(c, cm);
  VX.world(c, cm, () => { strips(c, [[4, 1500, 120, 0.04], [7, 1560, 180, -0.03], [2, 300, 1050, 0.02]]); gbT.draw(c); rb.draw(c); rb.local(c, () => VX.circle(c, 905, 790, 150, 120, lt, W('s7c', 'clearest') - 0.2, 0.7)); }); }

// 12–14 Goldberg's estimate: the clipping whole, hand-cut 100,000 YEARS, a tall bar and a sliver
const LA = [1291, 4575, 599, 38];
const W12 = () => P('w12', () => ({ gbA: doc('gbA', { x: 690, y: 500, w: 1240, r: -0.008 }), gbT: doc('gbT', { x: 620, y: 300, w: 1000, r: 0.012, tape: [[80, 4, -0.5], [920, 4, 0.5]] }), gp: P('gp', () => VX.graph({ key: 'rw_gp', x: 1570, y: 560, w: 540, h: 760, r: 0.02, dom: [0, 1], rng: [0, 1] })),
  num: VX.cutNumerals({ key: 'rw_100k', text: '100,000 YEARS', x: 700, y: 730, size: 118, r: -0.02, seed: 9, style: 'mix' }), rb: VX.print({ key: 'rw_robot4', src: IMG('robot'), x: 1140, y: 880, w: 380, r: 0.04 }) }));
const drawW12 = (c, lt, stage) => { const p = W12(); strips(c, [[11, 500, 1010, 0.02], [3, 620, 960, -0.02], [8, 1400, 90, 0.03]]); p.rb.draw(c); p.gbT.draw(c); p.gbA.draw(c); p.gp.draw(c);
  p.gbA.local(c, () => { hl(c, p.gbA, 'gbA', LA, lt, 40.75, WE('s7c', 'years')); });
  p.gp.local(c, () => { const b = 690; ink(c, seg([50, b], [490, b], 3, 2, 10), lt, 37.4, 37.9); ink(c, poly([[110, b], [110, 70], [240, 70], [240, b]], 31), lt, W('s7c', 'learn'), W('s7c', 'text') + 0.5, { lw: 5.5 }); c.save(); c.globalAlpha = 0.9; for (let k = 0; k < 9; k++) ink(c, seg([116, 140 + k * 66], [234, 80 + k * 66], 50 + k, 2, 5), lt, W('s7c', 'text') + 0.5 + k * 0.08, W('s7c', 'text') + 0.6 + k * 0.08, { lw: 3 }); c.restore();
    c.save(); c.translate(118, 742); c.rotate(-0.03); VX.type(c, 'text', 0, 0, { t: lt, at: W('s7c', 'text'), font: VX.font('hand', 48), size: 48, col: C.ink, rate: 20 }); c.restore();
    if (stage >= 2) { ink(c, poly([[330, b], [330, b - 14], [440, b - 14], [440, b]], 41, 1.2), lt, W('s7c', 'nothing'), W('s7c', 'close'), { col: C.redHi, lw: 5.5 }); VX.circle(c, 385, b - 8, 96, 44, lt, W('s7c', 'close') + 0.1, 0.5); hand(c, 'robots', 322, 742, lt, W('s7c', 'Robots', 1), 48, -0.03, 20); } }); return p; };
function s12(c, s, lt) { const cm = cam(960, 540, 1.0); VX.desk(c, cm); VX.world(c, cm, () => drawW12(c, lt, 1)); VX.layer(c, cm, 2, () => VX.label(c, 'Ken Goldberg · UC Berkeley', 110, 196, { size: 32, r: 0.012 })); }
function s13(c, s, lt) { const p = W12(), cm = VX.camera(cam(960, 540, 1.0), [{ at: W('s7c', 'hundred') - 0.34, to: cam(720, 600, 1.2), ease: 'punch' }])(lt); VX.desk(c, cm); VX.world(c, cm, () => drawW12(c, lt, 1)); VX.layer(c, cm, 3, () => { if (VX.on(lt, W('s7c', 'hundred'))) p.num.draw(c); }); }
function s14(c, s, lt) { const p = W12(), cm = VX.camera(cam(720, 600, 1.2), [{ at: 43.32, to: cam(960, 540, 1.0), ease: 'pull', dur: 0.9 }])(lt); VX.desk(c, cm); VX.world(c, cm, () => drawW12(c, lt, 2)); VX.layer(c, cm, 3, () => p.num.draw(c)); }

// 15–16 head cameras: one headline, and a pen sketch of the camera looking down at the chores
const W15 = () => P('w15', () => ({ ew: doc('ewH', { x: 560, y: 430, w: 980, r: -0.015, tape: [[80, 4, -0.5], [900, 4, 0.5]] }), np: doc('nprH', { x: 420, y: 850, w: 800, r: 0.02, torn: true }), dw: doc('dawnH', { key: 'dawnH15', x: 330, y: 760, w: 760, r: -0.04, torn: true }), sk: paper('sk', 1450, 560, 800, 800, 0.015) }));
const drawW15 = (c, lt) => { const p = W15(); strips(c, [[2, 1400, 70, 0.03], [6, 500, 1030, -0.02], [10, 600, 130, 0.02]]); p.dw.draw(c); p.np.draw(c); p.ew.draw(c); p.sk.draw(c);
  p.ew.local(c, () => { hl(c, p.ew, 'ewH', part([547, 403, 1038, 100], 0.56, 1), lt, W('s7c', 'strap'), W('s7c', 'cameras')); hl(c, p.ew, 'ewH', [544, 503, 921, 80], lt, W('s7c', 'cameras'), W('s7c', 'heads')); hl(c, p.ew, 'ewH', part([547, 603, 766, 80], 0, 0.33), lt, W('s7c', 'heads'), WE('s7c', 'heads')); });
  p.sk.local(c, () => { const t = (w, n) => W('s7c', w, n);
    ink(c, poly([[110, 90], [330, 90], [330, 220], [110, 220], [110, 88]], 3), lt, t('cameras'), t('cameras') + 0.5, { lw: 5.5 }); ink(c, ell(220, 155, 44, 44, 5), lt, t('cameras') + 0.5, t('heads'), { lw: 5.5 }); ink(c, poly([[150, 90], [165, 62], [215, 62], [230, 90]], 8), lt, t('heads'), t('heads') + 0.3, { lw: 5 });
    ink(c, seg([190, 225], [70, 640], 12, 3, 12), lt, t('film'), t('their'), { col: C.redHi, lw: 4.5 }); ink(c, seg([250, 225], [650, 640], 14, 3, 12), lt, t('their'), t('hands') + 0.3, { col: C.redHi, lw: 4.5 });
    ink(c, ell(250, 640, 150, 40, 21), lt, t('doing'), t('chores'), { lw: 5 }); ink(c, ell(250, 636, 88, 22, 22), lt, t('chores'), t('chores') + 0.3, { lw: 4 });
    ink(c, ell(500, 560, 52, 15, 23), lt, t('chores') + 0.2, t('chores') + 0.45, { lw: 4.5 }); ink(c, poly([[448, 562], [456, 668], [544, 668], [552, 562]], 25), lt, t('chores') + 0.4, t('factory'), { lw: 4.5 }); ink(c, ell(578, 612, 26, 30, 27, 0.6, -1.4), lt, t('factory'), t('factory') + 0.2, { lw: 4 });
    ink(c, poly([0, 1, 2, 3, 4, 5, 6].map(k => [650 + 46 * Math.cos(k * 1.0472), 500 + 46 * Math.sin(k * 1.0472)]), 31, 1.5), lt, t('factory') + 0.1, t('work'), { lw: 4.5 }); ink(c, ell(650, 500, 19, 19, 33), lt, t('work'), t('work') + 0.3, { lw: 4 });
    arrow(c, seg([430, 330], [560, 240], 41, 2.5), lt, t('just'), t('make'), { col: C.redHi });
    [0, 1, 2].forEach(k => ink(c, poly([[580 + k * 22, 110 + k * 22], [720 + k * 22, 110 + k * 22], [720 + k * 22, 200 + k * 22], [580 + k * 22, 200 + k * 22], [580 + k * 22, 108 + k * 22]], 51 + k * 5, 1.6), lt, t('make') + k * 0.14, t('make') + 0.2 + k * 0.14, { lw: 4 }));
    hand(c, 'training data', 520, 318, lt, t('training'), 46, -0.03, 22); }); return p; };
function s15(c, s, lt) { const cm = cam(960, 540, 1.0); VX.desk(c, cm); VX.world(c, cm, () => drawW15(c, lt)); VX.layer(c, cm, 2, () => VX.label(c, 'eWeek.com · Jul 6, 2026', 80, 200, { size: 32, r: -0.015 })); }
function s16(c, s, lt) { const cm = VX.camera(cam(960, 540, 1.0), [{ at: 49.0, to: cam(1230, 560, 1.14), ease: 'find', dur: 0.6 }])(lt); VX.desk(c, cm); VX.world(c, cm, () => drawW15(c, lt)); }

// 17–18 a road drawn long, and one red X
const RD = () => paper('road', 2700, 680, 5400, 480, 0.004, { res: 1.5, tint: '#E4DCCF' });
const drawRoad = (c, lt, full) => { const rd = RD(); rd.draw(c); rd.local(c, () => { const q = full ? 1 : prog(lt, 54.2, 57.3), X1 = 5340, xe = full ? X1 : 60 + 1960 * q, n = Math.ceil((xe - 60) / 60), R = U.rng(4);
    const top = [], bot = []; for (let i = 0; i <= n; i++) { const x = Math.min(xe, 60 + i * 60); top.push([x, 140 + (R() - .5) * 5]); bot.push([x, 340 + (R() - .5) * 5]); }
    if (n > 0) { VX.plot(c, top, 1, { col: C.ink, lw: 5.5 }); VX.plot(c, bot, 1, { col: C.ink, lw: 5.5 }); }
    for (let x = 90; x + 70 < xe; x += 150) VX.plot(c, [[x, 240 + ((x * 7) % 5) - 2], [x + 70, 240 + ((x * 3) % 5) - 2]], 1, { col: C.ink, lw: 4 });
    if (full) { const X = 4660; ink(c, seg([X - 50, 180], [X + 50, 300], 3, 2, 6), lt, W('s7d', 'rare') - 0.25, W('s7d', 'rare'), { col: C.redHi, lw: 9 }); ink(c, seg([X + 50, 180], [X - 50, 300], 5, 2, 6), lt, W('s7d', 'rare'), W('s7d', 'rare') + 0.25, { col: C.redHi, lw: 9 }); } }); return rd; };
function s17(c, s, lt) { const wm = doc('wayM', { x: 1400, y: 250, w: 800, r: 0.02 }), rt = doc('randT', { x: 470, y: 280, w: 760, r: -0.02, torn: true });
  const cm = cam(960, 540, 1.0); VX.desk(c, cm);
  VX.world(c, cm, () => { strips(c, [[3, 700, 960, 0.02], [9, 1300, 1010, -0.02], [12, 900, 70, 0.03]]); rt.draw(c); wm.draw(c); drawRoad(c, lt, false);
    wm.local(c, () => { const r = sr(wm, 'wayM', [1354, 2350, 142, 53]); VX.circle(c, r.x + r.w / 2, r.y + r.h / 2, r.w * 0.8, r.h * 1.0, lt, W('s7d', 'enormous'), 0.7, { col: '#e0524d' }); }); }); }
function s18(c, s, lt) { const cm = VX.camera(cam(960, 540, 1.0), [{ at: 57.65, to: cam(4480, 560, 1.0), ease: 'pull', dur: 2.3 }])(lt); VX.desk(c, cm);
  VX.world(c, cm, () => { strips(c, [[3, 700, 960, 0.02], [9, 1300, 1010, -0.02], [12, 900, 70, 0.03], [1, 2300, 240, 0.05], [4, 2500, 1020, -0.04], [6, 3300, 200, -0.03], [8, 3500, 1040, 0.03], [10, 4300, 180, 0.04], [13, 4700, 1030, -0.03], [2, 4800, 260, -0.05]]);
    doc('randT', { x: 470, y: 280, w: 760, r: -0.02, torn: true }).draw(c); doc('wayM', { x: 1400, y: 250, w: 800, r: 0.02 }).draw(c); doc('wayT', { key: 'wayT18', x: 2900, y: 300, w: 760, r: -0.03 }).draw(c); const rp = doc('randP', { key: 'randP18', x: 4380, y: 280, w: 940, r: 0.012, torn: true }); rp.draw(c); rp.local(c, () => hl(c, rp, 'randP', part([1142, 1671, 1228, 50], 0.2, 0.385), lt, W('s7d', 'rare'), WE('s7d', 'rare'))); drawRoad(c, lt, true); }); }

// 19 economic policy: years later (a drawn calendar grid and tallies)
function s19(c, s, lt) { const fed = P('fed3', () => VX.print({ key: 'rw_fed3', src: IMG('fed2'), x: 620, y: 540, w: 1060, r: -0.015, cell: 3.5 })), cd = paper('cald', 1500, 540, 620, 760, 0.02);
  const cm = cam(960, 540, 1.0); VX.desk(c, cm);
  VX.world(c, cm, () => { strips(c, [[5, 1400, 80, 0.03], [7, 500, 1040, -0.02], [11, 1500, 1020, 0.02]]); fed.draw(c); cd.draw(c);
    cd.local(c, () => { const t0 = W('s7e', 'You'); for (let k = 0; k <= 4; k++) ink(c, seg([70, 80 + k * 80], [550, 80 + k * 80], 60 + k, 2), lt, t0 + k * 0.07, t0 + 0.12 + k * 0.07, { lw: 3 }); for (let k = 0; k <= 6; k++) ink(c, seg([70 + k * 80, 80], [70 + k * 80, 400], 70 + k, 2), lt, t0 + 0.4 + k * 0.06, t0 + 0.5 + k * 0.06, { lw: 3 });
      const ty = W('s7e', 'years'); for (let k = 0; k < 10; k++) { const g = Math.floor(k / 5), j = k % 5, x0 = 110 + g * 250, a = j < 4 ? [[x0 + j * 44, 500], [x0 + j * 44 - 8, 650]] : [[x0 - 30, 620], [x0 + 170, 530]]; ink(c, seg(a[0], a[1], 80 + k, 2, 5), lt, ty + k * 0.17, ty + 0.12 + k * 0.17, { col: C.redHi, lw: 7 }); } }); }); }

// 20 the fork: one branch is drawn, the other never is
function s20(c, s, lt) { const fed = P('fed4', () => VX.print({ key: 'rw_fed4', src: 'fed.jpg', x: 380, y: 570, w: 680, r: -0.02 })), got = P('got', () => VX.graph({ key: 'rw_got', x: 1090, y: 215, w: 540, h: 330, r: 0.03, dom: [0, 1], rng: [0, 1] }));
  const fork = [790, 570], A = got.pt(20, 180), E = [1420, 700], EW = 900, EH = 560, B = [E[0] - EW / 2, E[1] + 10], stop = 0.62;
  const cm = cam(960, 540, 1.0); VX.desk(c, cm);
  VX.world(c, cm, () => { strips(c, [[2, 300, 1040, 0.03], [6, 500, 110, -0.03], [9, 1500, 60, 0.02]]); paper('cald', 1500, 540, 620, 760, 0.02).at(140, 180, -0.2).draw(c);
    if (VX.on(lt, W('s7e', 'never') - 0.1)) { c.save(); c.translate(E[0], E[1]); c.rotate(-0.025); c.fillStyle = 'rgba(0,0,0,.42)'; c.fillRect(-EW / 2, -EH / 2, EW, EH); c.strokeStyle = 'rgba(238,237,237,.55)'; c.lineWidth = 3; c.setLineDash([18, 13]); c.strokeRect(-EW / 2, -EH / 2, EW, EH); c.setLineDash([]); for (const [sx, sy, a] of [[-1, -1, -0.7], [1, -1, 0.7], [-1, 1, 0.7], [1, 1, -0.7]]) VX.tape(c, sx * (EW / 2 - 18), sy * (EH / 2 - 12), a, 120); c.restore(); }
    fed.draw(c); got.draw(c);
    got.local(c, () => { const R = U.rng(3), pts = []; for (let i = 0; i <= 40; i++) pts.push([got.X(i / 40), got.Y(0.35 + 0.25 * Math.sin(i / 6) + i / 40 * 0.2 + (R() - .5) * 0.08)]); VX.plot(c, pts, prog(lt, 66.3, 67.5), { col: C.ink }); });
    VX.string(c, fed.pt(660, 240), fork, lt, 65.62, 0.3, { sag: 0.03 }); VX.string(c, fork, A, lt, 65.95, 0.5, { sag: 0.05 });
    const q = prog(lt, W('s7e', 'never'), W('s7e', 'never') + 0.9) * stop; if (q > 0) { c.save(); c.strokeStyle = 'rgba(238,237,237,.6)'; c.lineWidth = 3.5; c.setLineDash([15, 14]); c.beginPath(); c.moveTo(...fork); c.lineTo(fork[0] + (B[0] - fork[0]) * q, fork[1] + (B[1] - fork[1]) * q); c.stroke(); c.restore(); }
    VX.pin(c, ...fork); }); }

// 21–22 another AI as the judge: two circles and arrows; then two curves that part
const W21 = () => P('w21', () => ({ jd: paper('jd', 520, 540, 860, 680, -0.015), g: VX.graph({ key: 'rw_g', x: 1420, y: 560, w: 920, h: 700, r: 0.012, dom: [0, 1], rng: [0, 1], m: [80, 60, 70, 80], paint(g, w, h) { g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(80, 50); g.lineTo(80, h - 80); g.lineTo(w - 50, h - 80); g.stroke(); } }) }));
const drawW21 = (c, lt) => { const p = W21(), t = (w, n) => W('s7f', w, n); strips(c, [[0, 960, 50, 0.05], [3, 700, 1030, -0.04], [5, 1250, 1040, 0.05], [8, 300, 120, 0.06], [12, 1650, 110, -0.05], [10, 200, 1000, 0.04]]); p.jd.draw(c); p.g.draw(c);
  p.jd.local(c, () => { ink(c, ell(230, 340, 120, 120, 3), lt, t('people'), t('use') + 0.2, { lw: 5.5 }); ink(c, ell(630, 340, 120, 120, 4), lt, t('another'), t('as'), { col: C.redHi, lw: 5.5 });
    arrow(c, Array.from({ length: 15 }, (_, i) => { const a = Math.PI * (1.22 + 0.56 * i / 14); return [430 + Math.cos(a) * 190 * -1 * -1, 250 + Math.sin(a) * 120]; }).map(([x, y]) => [x, y]), lt, t('as'), t('judge'), {});
    arrow(c, Array.from({ length: 15 }, (_, i) => { const a = Math.PI * (0.22 + 0.56 * i / 14); return [430 + Math.cos(a) * 190, 430 + Math.sin(a) * 120]; }), lt, t('judge'), t('judge') + 0.5, { col: C.redHi });
    c.save(); c.translate(170, 355); c.rotate(-0.03); VX.type(c, 'model', 0, 0, { t: lt, at: t('people') + 0.3, font: VX.font('hand', 52), size: 52, col: C.ink, rate: 20 }); c.restore(); hand(c, 'judge', 578, 355, lt, t('judge'), 52, -0.03, 20); });
  p.g.local(c, () => { const X = p.g.X, Y = p.g.Y, up = (i) => 0.25 + 0.62 * Math.pow(i / 30, 0.85), R1 = U.rng(8), R2 = U.rng(9), a = [], b = []; for (let i = 0; i <= 30; i++) { a.push([X(i / 30 * 0.9), Y(up(i) + (i ? (R1() - .5) * 0.04 : 0))]); b.push([X(i / 30 * 0.9), Y(0.25 + (R2() - .5) * 0.035)]); }
    VX.plot(c, a, prog(lt, 73.9, WE('s7f', 'judge', 1)), { lw: 7 }); VX.plot(c, b, prog(lt, t('without'), WE('s7f', 'better') - 0.3), { col: C.ink, lw: 6 });
    VX.circle(c, X(0.9) + 2, (Y(0.87) + Y(0.25)) / 2, 70, (Y(0.25) - Y(0.87)) / 2 + 40, lt, WE('s7f', 'better') - 0.55, 0.5);
    hand(c, "judge's score", X(0.28), Y(0.74), lt, t('please'), 50, -0.12, 22); c.save(); c.translate(X(0.3), Y(0.1)); c.rotate(-0.02); VX.type(c, 'actually better?', 0, 0, { t: lt, at: t('actually'), font: VX.font('hand', 50), size: 50, col: C.ink, rate: 22 }); c.restore(); }); return p; };
function s21(c, s, lt) { const cm = cam(960, 540, 1.0); VX.desk(c, cm); VX.world(c, cm, () => drawW21(c, lt)); }
function s22(c, s, lt) { const cm = VX.camera(cam(960, 540, 1.0), [{ at: 73.42, to: cam(1180, 560, 1.1), ease: 'find', dur: 0.55 }])(lt); VX.desk(c, cm); VX.world(c, cm, () => drawW21(c, lt)); }
})();

// "The problem" chapter (film 52.758–156.468). Built on the VX kit. Every frame is a pure function of lt.
(() => {
const { clamp, lerp, rng } = U;
const M = (() => { const x = new XMLHttpRequest(); x.open('GET', VX.path('math.json'), false); x.send(); return JSON.parse(x.responseText); })();
const W = VX.W, WE = VX.WE, st = VX.st, on = VX.on, C = VX.C;
const q01 = (t, at, dur) => clamp((st(t) - at) / dur);
const F = 'found/';

VX.chunk('problem', {
  assets: ['riemann.jpg', 'anthropic67.jpg', 'alpoge-remark.pdf.png', F + 's3c-riemann1859-draft-f19r.jpg', F + 's3c-riemann1859-draft-f19r-crop.jpg', F + 's3c-riemann1859-werke-p139.jpg', F + 's3c-riemann1859-werke-p136-title.jpg',
    F + 's3e-clay-millennium-page.png', F + 's3e-clay-rh-page.png', F + 's3e-platt-trudgian-p2-theorem.png', F + 's4a-levinson1974-pmc-scan-crop.png', F + 's4a-przz-p9-kappa.png', F + 's4a-przz-p1.png'],
  shots: [
    { from: 0, draw: sh01 }, { from: 2.92, draw: sh02 }, { from: 6.15, draw: sh03 }, { from: 10.38, draw: sh04 }, { from: 14.0, draw: sh05 },
    { from: 18.7, draw: sh06a }, { from: 20.82, draw: sh06b }, { from: 23.55, draw: sh07 }, { from: 28.2, draw: sh08 }, { from: 33.4, draw: sh09 },
    { from: 37.5, draw: sh10 }, { from: 40.4, draw: sh11 }, { from: 44.45, draw: sh12 }, { from: 47.5, draw: sh13 }, { from: 50.5, draw: sh14a },
    { from: 53.2, draw: sh14b }, { from: 56.1, draw: sh15 }, { from: 59.9, draw: sh16 }, { from: 63.3, draw: sh17 }, { from: 67.85, draw: sh18a },
    { from: 70.4, draw: sh18b }, { from: 72.6, draw: sh19 }, { from: 76.0, draw: sh20 }, { from: 80.6, draw: (c, s, lt) => sh21(c, s, lt) }, { from: 86.4, draw: (c, s, lt) => sh22(c, s, lt) },
    { from: 89.2, draw: (c, s, lt) => sh23(c, s, lt) }, { from: 93.3, draw: (c, s, lt) => sh24a(c, s, lt) }, { from: 96.2, draw: (c, s, lt) => sh24b(c, s, lt) }, { from: 99.5, draw: (c, s, lt) => sh25(c, s, lt) },
  ],
});

// ------------------------------------------------------------------ small pen helpers (own, 12 fps)
const stroke = (c, pts, t, at, dur, o = {}) => { const q = q01(t, at, dur); if (q > 0) VX.plot(c, pts, q, o); };
const slash = (c, x0, y0, x1, y1, t, at, dur = 0.3, o = {}) => stroke(c, [[x0, y0], [lerp(x0, x1, .5) + 3, lerp(y0, y1, .5) - 4], [x1, y1]], t, at, dur, { col: C.redHi, lw: 6, ...o });
const penTick = (c, x, y, s, t, at) => stroke(c, [[x - s * .5, y], [x - s * .15, y + s * .4], [x + s * .55, y - s * .5]], t, at, 0.17, { col: C.redHi, lw: 3.4 });
const handNote = (c, text, x, y, size, o = {}) => { if (o.t != null && !on(o.t, o.at)) return; c.save(); c.translate(x, y); c.rotate(o.r || 0); c.font = VX.font('hand', size); c.fillStyle = o.col || C.redHi; c.textBaseline = 'alphabetic'; c.fillText(text, 0, 0); c.restore(); };
const arrow = (c, x0, y0, x1, y1, t, at, dur = 0.5, o = {}) => { stroke(c, [[x0, y0], [lerp(x0, x1, .5) + (o.bow || 4), lerp(y0, y1, .5) + (o.bow || 4)], [x1, y1]], t, at, dur, { col: C.redHi, lw: o.lw || 6 }); const a = Math.atan2(y1 - y0, x1 - x0), h = o.head || 34; stroke(c, [[x1 - h * Math.cos(a - .45), y1 - h * Math.sin(a - .45)], [x1, y1], [x1 - h * Math.cos(a + .45), y1 - h * Math.sin(a + .45)]], t, at + dur, 0.17, { col: C.redHi, lw: o.lw || 6 }); };
const arcPts = (x0, x1, y, hgt) => { const o = []; for (let i = 0; i <= 14; i++) { const a = Math.PI * i / 14; o.push([lerp(x0, x1, (1 - Math.cos(a)) / 2), y - Math.sin(a) * hgt]); } return o; };

// own parallax: a raised piece shifts against the desk by its distance from the camera centre (VX.layer shifts by the camera's absolute position)
const lift = (c, cam, h, pc, fn) => VX.world(c, cam, () => { c.save(); c.translate((pc.x - cam.x) * 0.03 * h, (pc.y - cam.y) * 0.03 * h); fn ? fn() : pc.draw(c); c.restore(); });
// ------------------------------------------------------------------ pieces
const PR = []; for (let n = 2; n <= 200; n++) { let ok = true; for (let d = 2; d * d <= n; d++) if (n % d === 0) ok = false; if (ok) PR.push(n); }
const isP = new Set(PR);
const CW = 76, CHh = 84, ROWX = [50, 68, 40, 74, 44, 62, 38, 56], ROWR = [-0.004, 0.005, -0.003, 0.004, -0.002, 0.004, -0.004, 0.002], ROWN = [25, 25, 25, 25, 25, 25, 25, 25];
const rowOf = (n) => Math.min(7, Math.floor((n - 1) / 25));
const tChip = {}; ['two', 'three', 'five', 'seven', 'eleven'].forEach((w, i) => tChip[PR[i]] = W('s3a', w)); PR.slice(5).forEach((p, k) => tChip[p] = W('s3a', 'They') + 0.1 + k * 0.034);
let P; const ZH = 3300, zX = (v) => 350 + v * 1000, zY = (g) => ZH - 150 - g * 12.5, tPin = (i) => i < 16 ? 51.85 + i / 12 : 53.2 + Math.floor((i - 16) / 4) / 12;
const pieces = () => { if (P) return P; P = {};
  // --- zone A: the printed number strip, pasted in rows; the rest still on the roll
  P.rows = ROWN.map((n, i) => VX.sheet({ key: 'row' + i, x: ROWX[i] + n * CW / 2, y: 380 + 150 * i, w: n * CW, h: CHh, r: ROWR[i], tint: '#ECEAE4', paint: (g, w, h) => {
    g.strokeStyle = 'rgba(29,26,22,.28)'; g.lineWidth = 1; for (let k = 1; k < n; k++) { g.beginPath(); g.moveTo(k * CW, 8); g.lineTo(k * CW, h - 8); g.stroke(); }
    g.fillStyle = 'rgba(29,26,22,.5)'; for (let k = 0; k < n * 2; k++) g.fillRect(k * CW / 2 + CW / 4 - 1, h - 7, 2, 4);
    g.fillStyle = C.ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = VX.font('num', 50); for (let k = 0; k < n; k++) g.fillText(String(i * 25 + k + 1), k * CW + CW / 2, h / 2 + 2); } }));
  P.cell = (n) => { const i = rowOf(n); return P.rows[i].pt((n - 1 - i * 25) * CW + CW / 2, CHh / 2); };
  P.chips = PR.map((p, k) => { const R = rng(p * 7 + 3), [x, y] = P.cell(p); return VX.sheet({ key: 'chip' + p, x: x - 5 + R() * 6, y: y - 16 + R() * 6, w: 66, h: 76, r: (R() - .5) * 0.22, tint: C.redFill, wash: false, paint: (g, w, h) => { g.fillStyle = '#EEEDED'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = VX.font('num', 46); g.fillText(String(p), w / 2, h / 2 + 2); } }); });
  P.back = VX.sheet({ key: 'back', x: 1190, y: 915, w: 2480, h: 1340, r: 0.003, tint: '#D9CFBC', tape: [[60, 10, -0.6, 120], [2420, 12, 0.6, 120]] });
  P.title = VX.doc({ key: 'title', src: F + 's3c-riemann1859-werke-p136-title.jpg', crop: [120, 600, 1320, 420], x: 1480, y: 150, w: 1050, r: 0.02, torn: true, res: 2 });
  P.qcard = VX.card({ key: 'qcard', x: 560, y: 170, w: 880, h: 210, r: -0.025 });
  P.n4 = VX.cutNumerals({ key: 'n4', text: '4', x: 2200, y: 470, size: 210, r: 0.05, seed: 9 });
  P.n25 = VX.cutNumerals({ key: 'n25', text: '25', x: 2120, y: 900, size: 270, r: -0.04, seed: 12, style: 'mix' });
  // --- shot 3: seven and its slips
  P.n7 = VX.cutNumerals({ key: 'n7', text: '7', x: 470, y: -900, size: 470, r: -0.05, seed: 5, style: 'black' });
  P.slips = [2, 3, 4, 5, 6].map((d, i) => VX.sheet({ key: 'slip' + d, x: 930 + i * 222, y: -1030 + (i % 2) * 16, w: 200, h: 128, r: (i - 2) * 0.018 + 0.01, torn: 2, paint: (g, w, h) => { g.fillStyle = C.ink; g.font = VX.font('serifB', 50); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('7 ÷ ' + d, w / 2, h / 2 + 3); } }))
    .concat([1, 7].map((d, i) => VX.sheet({ key: 'slipb' + d, x: 1130 + i * 470, y: -790, w: 380, h: 190, r: i ? 0.03 : -0.025, torn: 2, tape: [[190, 4, i ? .1 : -.1, 90]], paint: (g, w, h) => { g.fillStyle = C.ink; g.font = VX.font('serifB', 84); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('7 ÷ ' + d, w / 2, h / 2 + 4); } })));
  P.gp7 = VX.graph({ key: 'gp7', x: 1150, y: -900, w: 1900, h: 640, r: 0.012 });
  // --- zone C: graph paper over Riemann's pages
  P.werke = VX.doc({ key: 'werke', src: F + 's3c-riemann1859-werke-p139.jpg', crop: [40, 300, 1480, 2000], x: 2560, y: 700, w: 1250, r: -0.02, res: 2 });
  P.ms = VX.doc({ key: 'ms', src: F + 's3c-riemann1859-draft-f19r.jpg', crop: [40, 40, 2440, 3880], x: 4930, y: 720, w: 1150, r: 0.025, res: 3 });
  P.riem = VX.print({ key: 'riem', src: 'riemann.jpg', x: 4790, y: 330, w: 430, r: 0.04, cell: 4 });
  const GW = 1700, GH = 1000;
  P.G = VX.graph({ key: 'G', x: 3700, y: 650, w: GW, h: GH, r: -0.006, dom: [0, 102], rng: [0, 27], m: [110, 60, 60, 90], paint: (g, w, h) => { const X = (v) => 110 + v / 102 * (w - 170), Y = (v) => h - 90 - v / 27 * (h - 150);
    g.strokeStyle = C.ink; g.lineWidth = 2.4; g.beginPath(); g.moveTo(X(0), Y(27)); g.lineTo(X(0), Y(0)); g.lineTo(X(102), Y(0)); g.stroke(); g.fillStyle = C.ink; g.font = VX.font('cap', 26); g.textAlign = 'center'; g.textBaseline = 'top';
    for (let v = 10; v <= 100; v += 10) { g.fillRect(X(v) - 1, Y(0), 2, 10); g.fillText(String(v), X(v), Y(0) + 16); } g.textAlign = 'right'; g.textBaseline = 'middle'; for (let v = 5; v <= 25; v += 5) { g.fillRect(X(0) - 10, Y(v) - 1, 10, 2); g.fillText(String(v), X(0) - 18, Y(v)); }
    g.textAlign = 'left'; g.letterSpacing = '2px'; g.fillText('PRIMES UP TO  x', X(0) + 18, Y(27) + 8); } });
  const n100 = M.x.findIndex(v => v > 101.5), xs = M.x.slice(0, n100);
  P.stairs = VX.stairs(xs, M.pi.slice(0, n100), P.G.X, P.G.Y);
  const curvePts = (arr, step = 6) => { const o = []; for (let i = 25; i < n100; i += step) o.push([P.G.X(xs[i]), P.G.Y(arr[i])]); return o; };
  P.smooth = curvePts(M.R, 8);
  P.NZ = ['1', '2', '3', '5', '10', '20', '50', '100'];
  P.zc = P.NZ.map(k => curvePts(M.curves[k], 3));
  P.trace = P.NZ.map((k, i) => { const w = GW - 150 + i * 16, h = GH - 130 + i * 12, ox = (w - GW) / 2, oy = (h - GH) / 2; return VX.tracing({ key: 'tr' + k, x: 3700, y: 650, w, h, r: -0.006, paint: (g) => { g.save(); g.translate(ox, oy); g.strokeStyle = 'rgba(29,26,22,.9)'; g.lineWidth = 3.2; g.lineJoin = 'round'; g.beginPath(); P.zc[i].forEach((p, j) => j ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore(); } }); });
  P.tTrace = [W('s3c', 'wave'), W('s3c', 'by'), W('s3c', 'wave', 1), 41.5, 41.9, 42.3, 42.85, W('s3c', 'exactly', 1) - 0.1];
  P.n1859 = VX.cutNumerals({ key: 'n1859', text: '1859', x: 5290, y: 430, size: 190, r: -0.03, seed: 21, style: 'mix' });
  // waves: one strip per zero
  P.strips = [1, 2, 3, 4, 5].map((k, i) => VX.sheet({ key: 'wave' + k, x: 5350 + (i % 2) * 30, y: 640 + i * 215, w: 1300, h: 190, r: (i - 2) * 0.008, tint: '#E9E3D6', tape: [[30, 20, -0.7, 70]], paint: (g, w, h) => { const a = M.waves_lnx[k], n = a.length;
    g.strokeStyle = 'rgba(70,84,92,.35)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(30, h / 2); g.lineTo(w - 30, h / 2); g.stroke(); g.strokeStyle = C.ink; g.lineWidth = 3.4; g.lineJoin = 'round'; g.beginPath(); for (let j = 0; j < n; j += 2) { const x = 40 + j / n * (w - 80), y = h / 2 - a[j] * 185; j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } }));
  // --- zone D: the hunch; the first 100 zeros
  P.hunch = VX.doc({ key: 'hunch', src: F + 's3c-riemann1859-werke-p139.jpg', crop: [70, 560, 1420, 470], x: 8450, y: 3620, w: 1650, r: -0.012, torn: true, res: 3 });
  P.draft = VX.doc({ key: 'draft', src: F + 's3c-riemann1859-draft-f19r-crop.jpg', x: 2100, y: 2800, w: 2400, r: 0.008, res: 2 });
  P.hcard = VX.card({ key: 'hcard', x: 8940, y: 3285, w: 900, h: 170, r: 0.02 });
  P.ZV = VX.graph({ key: 'ZV', x: 9500, y: 2250, w: 1700, h: ZH, r: 0.005, res: 1.25, paint: (g, w, h) => { const ln = (x) => { g.beginPath(); g.moveTo(x, 60); g.lineTo(x, h - 120); g.stroke(); };
    g.fillStyle = 'rgba(70,84,92,.11)'; g.fillRect(zX(0), 60, 1000, h - 180); g.strokeStyle = C.ink; g.lineWidth = 2.6; ln(zX(0)); ln(zX(1)); g.setLineDash([12, 9]); g.lineWidth = 1.6; ln(zX(.5)); g.setLineDash([]);
    g.fillStyle = C.ink; for (let v = 0; v <= 240; v += 10) g.fillRect(zX(0) - 14, zY(v) - 1, 14, 2);
    g.font = VX.font('cap', 44); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('0', zX(0), h - 78); g.fillText('½', zX(.5), h - 78); g.fillText('1', zX(1), h - 78);
    g.font = VX.font('cap', 24); g.letterSpacing = '2px'; g.textAlign = 'left'; g.fillText('ZEROS OF', zX(1) + 26, h - 96); g.fillText('RIEMANN’S FORMULA', zX(1) + 26, h - 64); } });
  P.feed2 = VX.feed({ key: 'feed2', x: 10660, y: -520, w: 640, r: 0.012, rowH: 34 });
  P.rhs = VX.sheet({ key: 'rhs', x: 1750, y: 2280, w: 1350, h: 620, r: -0.02, tint: '#D9CFBC', tape: [[80, 8, -0.5, 110], [1270, 8, 0.5, 110]] });
  P.pcard = VX.card({ key: 'pcard', x: 8950, y: 430, w: 900, h: 230, r: -0.02 });
  // --- zone E: Clay, the printout, Platt–Trudgian
  const grey = (() => { const im = VX.img(F + 's3e-clay-rh-page.png'), cv = PAINT.canvas(1500, 580), g = cv.getContext('2d'); g.filter = 'grayscale(1) contrast(1.15) brightness(1.25)'; g.drawImage(im, 540, 840, 1500, 580, 0, 0, 1500, 580); return cv; })();
  P.slipU = VX.sheet({ key: 'slipU', x: 1125, y: 2925, w: 470, h: 200, r: 0.04, torn: 2.5, tape: [[60, 6, -0.3, 90]] });
  P.clayRH = VX.doc({ key: 'clayRHg', src: grey, crop: [0, 0, 1500, 580], x: 540, y: 3040, w: 1300, r: -0.02, res: 3, torn: true });
  P.clayB = VX.doc({ key: 'clayB', src: F + 's3e-clay-millennium-page.png', crop: [560, 3880, 1480, 290], x: 1600, y: 3310, w: 1150, r: 0.012, res: 3, torn: true });
  P.clayPg = VX.doc({ key: 'clayPg', src: F + 's3e-clay-millennium-page.png', crop: [500, 700, 1900, 280], x: 1620, y: 3080, w: 1150, r: -0.03, res: 2, torn: true });
  P.nM = VX.cutNumerals({ key: 'nM', text: '$1,000,000', x: 760, y: 3620, size: 210, r: -0.02, seed: 14, style: 'mix' });
  P.n2000 = VX.cutNumerals({ key: 'n2000', text: '2000', x: 1840, y: 3600, size: 160, r: 0.04, seed: 16 });
  P.feed = VX.feed({ key: 'feed', x: 4150, y: 2620, w: 640, r: 0.035, rowH: 34 });
  P.gpE = VX.graph({ key: 'gpE', x: 5230, y: 3330, w: 1900, h: 1060, r: -0.008 });
  P.pt = VX.doc({ key: 'ptthm', src: F + 's3e-platt-trudgian-p2-theorem.png', crop: [215, 770, 1120, 130], x: 5200, y: 2990, w: 1300, r: -0.012, res: 3, torn: true });
  P.n12 = VX.cutNumerals({ key: 'n12', text: '12,000,000,000,000', x: 5240, y: 3270, size: 150, r: 0.012, seed: 33, style: 'mix' });
  // --- zone F: the timeline — a hand-shaded bar on graph paper is the hero
  P.bar = VX.graph({ key: 'barG', x: 4050, y: 4040, w: 7700, h: 440, res: 1, r: 0.001 });
  P.lev = VX.doc({ key: 'lev', src: F + 's4a-levinson1974-pmc-scan-crop.png', crop: [70, 130, 1340, 540], x: 2900, y: 4500, w: 900, r: -0.02, res: 3, tape: [[450, 6, 0.05, 110]] });
  P.przz1 = VX.doc({ key: 'przz1', src: F + 's4a-przz-p1.png', crop: [300, 300, 1400, 170], x: 4080, y: 4385, w: 900, r: 0.02, res: 3, torn: true });
  P.przz9 = VX.doc({ key: 'przz9', src: F + 's4a-przz-p9-kappa.png', crop: [200, 1200, 1600, 240], x: 4110, y: 4580, w: 1000, r: -0.015, res: 3, torn: true });
  P.anth = VX.doc({ key: 'anth', src: 'anthropic67.jpg', crop: [0, 300, 1520, 1100], x: 6580, y: 4650, w: 900, r: 0.02, res: 2, tape: [[450, 6, -0.04, 110]] });
  P.cal = VX.sheet({ key: 'cal', x: 7200, y: 4590, w: 420, h: 500, r: -0.035, tape: [[210, 4, 0.03, 100]], paint: (g, w, h) => { g.fillStyle = C.redFill; g.fillRect(0, 0, w, 120); g.fillStyle = '#EEEDED'; g.font = VX.font('label', 52); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NOVEMBER', w / 2, 64); g.fillStyle = C.ink; g.font = VX.font('num', 300); g.fillText('20', w / 2, 320); } });
  P.remark = VX.doc({ key: 'remark', src: 'alpoge-remark.pdf.png', crop: [250, 60, 890, 420], x: 7960, y: 4610, w: 1080, r: 0.014, res: 3, torn: true });
  P.n13 = VX.cutNumerals({ key: 'n13', text: '1/3', x: 3480, y: 4570, size: 200, r: -0.04, seed: 41 });
  P.n42 = VX.cutNumerals({ key: 'n42', text: '42%', x: 5010, y: 4540, size: 200, r: 0.03, seed: 43, style: 'mix' });
  P.n67 = VX.cutNumerals({ key: 'n67', text: '67%', x: 5770, y: 4450, size: 300, r: -0.03, seed: 47, style: 'black' });
  P.nW = VX.cutNumerals({ key: 'nW', text: 'THE WHOLE THING', x: 7900, y: 4740, size: 160, r: -0.015, seed: 53, style: 'mix' });
  return P; };

// ------------------------------------------------------------------ zone drawers
function roll(c, x, y, R) { c.save(); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 14; c.shadowOffsetX = 5; c.shadowOffsetY = 9; c.fillStyle = '#E4E1DA'; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill(); c.restore();
  c.save(); c.strokeStyle = 'rgba(29,26,22,.16)'; c.lineWidth = 1.2; for (let r = 26; r < R; r += 5) { c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); } c.fillStyle = '#1b1a18'; c.beginPath(); c.arc(x, y, 22, 0, 7); c.fill(); c.strokeStyle = '#8b7d63'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, 24, 0, 7); c.stroke(); c.restore(); }
function zoneA(c, cam, lt, o = {}) { const p = pieces();
  VX.world(c, cam, () => { p.title.draw(c); p.back.draw(c);
    p.rows.forEach(r => r.draw(c)); const e = p.rows[7].pt(25 * CW, CHh / 2); roll(c, e[0] + 96, e[1] - 54, 104);
    // holes where a prime has been cut out
    PR.forEach((pr) => { if (!on(lt, tChip[pr])) return; const i = rowOf(pr); p.rows[i].local(c, () => { c.fillStyle = '#121211'; c.fillRect((pr - 1 - i * 25) * CW + 5, 6, CW - 10, CHh - 12); }); });
    // uneven gaps, bracketed in red
    const tg = W('s3a', 'with', 1) - 0.25; PR.forEach((pr, k) => { if (!k || rowOf(pr) !== rowOf(PR[k - 1])) return; const a = p.cell(PR[k - 1]), b = p.cell(pr); stroke(c, arcPts(a[0], b[0], a[1] - 56, 8 + (pr - PR[k - 1]) * 1.6), lt, tg + k * 0.035, 0.22, { col: C.redHi, lw: 3.6 }); });
    // "up to": red underline along the rows
    const u10 = W('s3b', 'Up', 1); p.rows[0].local(c, () => VX.underline(c, 6, CHh + 14, 10 * CW - 6, lt, u10, 0.7));
    const u100 = W('s3b', 'Up', 2) + 0.05; for (let i = 0; i < 4; i++) p.rows[i].local(c, () => VX.underline(c, i ? 6 : 10 * CW, CHh + 14, 25 * CW - 6, lt, u100 + i * 0.3, 0.3, { seed: 3 + i }));
    p.rows[0].local(c, () => { arrow(c, 8, CHh + 30, 19 * CW - 10, CHh + 32, lt, W('s3b', 'how'), 1.9, { lw: 4.5, bow: 2 }); }); handNote(c, '?', 1990, 400, 190, { t: lt, at: W('s3b', 'number') + 0.1, r: 0.06 });
    p.chips.forEach((ch, k) => { if (on(lt, tChip[PR[k]])) ch.draw(c); });
    if (o.chapter) VX.chapterCard(c, 'The problem', 130, 150, { t: lt });
  });
  if (on(lt, W('s3b', 'four'))) lift(c, cam, 3, p.n4); if (on(lt, W('s3b', 'twenty'))) lift(c, cam, 3, p.n25);
  VX.world(c, cam, () => {
  });
}
const u100t = () => W('s3b', 'Up', 2) + 0.05;
// graph state: stairs, smooth curve, tracing overlays
function graph(c, lt, o = {}) { const p = pieces(), G = p.G; G.draw(c);
  G.local(c, () => { VX.plot(c, p.stairs, o.full ? 1 : q01(lt, W('s3b', 'Plot') + 0.06, 3.9), { lw: 6 });
    VX.plot(c, p.smooth, o.full ? 1 : q01(lt, W('s3c', 'smooth'), 2.3), { col: C.ink, lw: 4 }); });
  if (o.trace) { const n = p.tTrace.filter(t => on(lt, t)).length; for (let i = 0; i < n; i++) p.trace[i].draw(c, { alpha: i === n - 1 ? 0.6 : 0.13 });
    if (n) G.local(c, () => { c.save(); c.globalAlpha = 0.8; VX.plot(c, p.stairs, 1, { lw: 6 }); c.restore(); VX.plot(c, p.zc[n - 1], 1, { col: C.ink, lw: 3.6 }); }); }
  if (o.snap != null && on(lt, o.snap)) { p.trace[7].draw(c, { alpha: 0.6 }); G.local(c, () => { c.save(); c.globalAlpha = 0.8; VX.plot(c, p.stairs, 1, { lw: 6 }); c.restore(); VX.plot(c, p.zc[7], 1, { col: C.ink, lw: 3.6 }); }); }
  if (o.pile != null) p.strips.forEach((sp, i) => { const q = MO.quartOut(q01(lt, o.pile + i * 0.17, 0.5)), t = G.pt(440 + i * 24, 175 + i * 60), k = lerp(1, 0.6, q); c.save(); c.translate(lerp(sp.x, t[0], q), lerp(sp.y, t[1], q)); c.rotate(lerp(sp.r, (i - 2) * 0.035, q)); c.scale(k, k); sp.at(0, 0, 0).draw(c); c.restore(); }); }
function zoneC(c, cam, lt, o = {}) { const p = pieces();
  VX.world(c, cam, () => { p.werke.draw(c); p.ms.draw(c); if (o.strips && o.pile == null) p.strips.forEach((s, i) => { if (on(lt, o.strips + i * 0.42)) s.draw(c, o.slide ? VX.slide(lt, o.strips + i * 0.42, { from: [300, -30], dur: 0.4 }) || {} : {}); });
    graph(c, lt, o); if (o.pen) o.pen(p); });
  lift(c, cam, 1, p.riem, () => { p.riem.draw(c); const r = p.riem.rect(); if (on(lt, o.name ?? 0)) VX.label(c, 'Bernhard Riemann', r[0] - 20, r[1] + r[3] + 34, { r: -0.01 }); });
  if (lt >= (o.y1859 ?? 0)) lift(c, cam, 2.5, p.n1859); }
const zcache = {};
function zsheet(c, lt, Z, o = {}) { Z.draw(c); const k = Z.x + '|' + Z.y, pts = zcache[k] || (zcache[k] = M.zeros.map(g => Z.pt(zX(.5), zY(g))));
  const a = Z.pt(zX(.5), zY(0) + 40), b = Z.pt(zX(.5), o.top ?? -1400);
  VX.string(c, a, b, o.full ? null : lt, W('s3d', 'single'), 1.7, { sag: 0.001, pins: false }); pts.forEach((q, i) => { if (o.full || on(lt, tPin(i))) VX.pin(c, q[0], q[1]); }); VX.pin(c, a[0], a[1]); return pts; }
function zoneD(c, cam, lt, o = {}) { const p = pieces();
  VX.world(c, cam, () => { c.fillStyle = '#0b0a09'; c.fillRect(6500, -4000, 7000, 4140); c.fillStyle = '#3a332a'; c.fillRect(6500, 126, 7000, 28); c.fillStyle = '#4a4236'; c.fillRect(6500, 150, 7000, 4);
    p.ms.at(10790, 1450, 0.03).draw(c); p.werke.at(10810, 3260, -0.02).draw(c); p.ms.at(7900, 3300, -0.04).draw(c);
    zsheet(c, lt, p.ZV, { full: o.full }); if (o.feed) p.feed2.drawLen(c, 4800, feedRow(lt, -60));
    p.hunch.draw(c); p.hunch.local(c, () => { const a = p.hunch.S(1158, 658, 297, 49), b = p.hunch.S(109, 711, 854, 51); VX.hl(c, a, lt, 50.7, 51.15); VX.hl(c, b, lt, 51.2, 52.4); VX.underline(c, b.x + b.w * .72, b.y + b.h + 8, b.x + b.w, lt, 52.5, 0.5); });
    p.riem.at(7930, 3085, -0.05).draw(c);
    if (o.proof) { const t0 = W('s3e', 'infinitely'); arrow(c, 9640, 700, 9650, 235, lt, t0 - 0.1, 0.7, { lw: 8, head: 50 });
      const inf = []; for (let k = 0; k <= 40; k++) { const a = k / 40 * Math.PI * 2, d = 1 + Math.sin(a) ** 2; inf.push([9850 + 92 * Math.cos(a) / d, 420 + 92 * Math.sin(a) * Math.cos(a) / d * 1.5]); } stroke(c, inf, lt, W('s3e', 'many') - 0.1, 0.6, { col: C.redHi, lw: 7 });
      const tb = W('s3e', 'proof'), br = [[9330, 1330], [9295, 1300], [9290, 760], [9262, 720], [9290, 680], [9294, 250], [9330, 215]]; stroke(c, br, lt, tb, WE('s3e', 'one') - tb, { col: C.redHi, lw: 7 }); }
  }); }
const feedRow = (lt, tk) => (c, i, y, rh) => { if (i < 1 || i > 100) return; c.fillStyle = C.ink; c.font = VX.font('cap', 24); c.textBaseline = 'middle'; c.textAlign = 'right'; c.fillText(String(i), 120, y + rh / 2); c.textAlign = 'left'; c.fillText('½  +  ' + M.zeros[i - 1].toFixed(6) + ' i', 160, y + rh / 2); c.fillText('ON THE LINE', 420, y + rh / 2); if (tk) penTick(c, 590, y + rh / 2, 22, lt, tk + i * 0.105); };
function zoneE(c, cam, lt, o = {}) { const p = pieces();
  VX.world(c, cam, () => { p.clayPg.draw(c); p.clayRH.draw(c); p.clayB.draw(c);
    p.clayB.local(c, () => { VX.hl(c, p.clayB.S(893, 4037, 898, 46), lt, W('s3e', 'a') - 0.1, WE('s3e', 'dollars')); });
    p.gpE.draw(c); p.feed.drawLen(c, 3400, feedRow(lt, 68.0)); if (!o.no12) p.pt.draw(c);
    if (!o.no12) p.pt.local(c, () => { VX.hl(c, p.pt.S(231, 837, 717, 47), lt, W('s3e', 'twelve') - 0.1, WE('s3e', 'zeros')); });
    if (o.sketch) { const y = 3640, t0 = W('s3e', 'But'); c.save(); c.lineCap = 'round';
      for (let i = 0; i < 7; i++) { const x = 4560 + i * 132; const cp = DG.ellipsePts ? null : null; stroke(c, arcPts(x - 36, x + 36, y, 36).concat(arcPts(x - 36, x + 36, y, -36).reverse()), lt, t0 + i * 0.1, 0.2, { col: C.ink, lw: 5 }); penTick(c, x + 8, y - 70, 40, lt, W('s3e', 'examples') - 0.35 + i * 0.09); }
      [0, 1, 2].forEach(k => { if (on(lt, t0 + 0.8 + k * 0.1)) { c.fillStyle = C.ink; c.beginPath(); c.arc(5500 + k * 62, y + 4, 9, 0, 7); c.fill(); } }); c.restore();
      slash(c, 5440, y + 80, 5700, y - 90, lt, W('s3e', 'don'), 0.3, { lw: 14 }); slash(c, 4500, y + 78, 5400, y + 74, lt, W('s3e', 'count'), 0.35, { lw: 7 }); }
  });
  if (on(lt, W('s3e', 'million'))) lift(c, cam, 2.5, p.nM); if (on(lt, W('s3e', 'two'))) lift(c, cam, 2.5, p.n2000); if (!o.no12 && on(lt, W('s3e', 'trillion'))) lift(c, cam, 2.5, p.n12); }
const BX0 = 320, BAR = (f) => BX0 + f * 7460, BY0 = 3950, BY1 = 4130;
const barFrac = (lt) => { const s = (at, a, b, d = 0.7) => lerp(a, b, MO.cubicOut(q01(lt, at, d))); let f = 0; [['chipped', 0], ['away', 0], ['proving', 0], ['more', 0], ['more', 1], ['zeros', 0]].forEach(([w, n], i) => { f = s(W('s4a', w, n), f, 0.012 * (i + 1), 0.25); }); f = s(W('s4a', 'third') - 0.1, f, 1 / 3); f = s(W('s4a', 'forty') - 0.05, f, 0.417); f = s(W('s4a', 'sixty'), f, 0.67, 0.4); f = s(W('s4b', 'whole'), f, 1, 0.34); return f; };
function zoneF(c, cam, lt, o = {}) { const p = pieces();
  VX.world(c, cam, () => { p.ms.at(330, 5050, -0.06).draw(c); const ZHp = p.ZV.at(1700, 4770, Math.PI / 2 + 0.008), pts = zsheet(c, lt, ZHp, { full: true, top: -260 });
    [[18, 'more', 0], [44, 'more', 1], [72, 'zeros', 0]].forEach(([k, w, n], i) => slash(c, pts[i ? [0, 18, 44][i] + 1 : 0][0] - 8, 4840 + i * 3, pts[k][0] + 8, 4842 + i * 3, lt, W('s4a', w, n), 0.4, { lw: 9 }));
    p.bar.draw(c); handNote(c, 'proved', 345, 3925, 84, { t: lt, at: W('s4a', 'proving'), r: -0.03 });
    // the bar: ink outline drawn by hand, red pen hatching for the proved share (12 fps)
    const R = rng(91), jit = () => (R() - .5) * 5; stroke(c, [[BX0 + jit(), BY0 + jit()], [BAR(.5), BY0 - 3], [BAR(1) + jit(), BY0 + jit()], [BAR(1) + 2, BY1 + jit()], [BAR(.5), BY1 + 3], [BX0 + jit(), BY1 + jit()], [BX0 - 2, BY0 - 6]], lt, 80.7, 1.3, { col: C.ink, lw: 6 });
    const f = barFrac(lt); if (f > 0) { const xe = BAR(f); c.save(); c.beginPath(); c.rect(BX0 + 4, BY0 + 4, xe - BX0 - 4, BY1 - BY0 - 8); c.clip(); c.strokeStyle = C.redHi; c.lineCap = 'round'; c.lineWidth = 5; c.globalAlpha = 0.92; const H = rng(5); c.beginPath(); for (let x = BX0 - 180; x < xe + 10; x += 19) { const j = (H() - .5) * 7; c.moveTo(x + j, BY1 + 6); c.lineTo(x + 176 + j, BY0 - 6); } c.stroke(); c.restore(); c.fillStyle = C.redHi; c.fillRect(xe - 4, BY0 - 14, 6, BY1 - BY0 + 28); }
    const card = (pc, at, pen) => { const s = lt < at + 0.62 ? VX.slide(lt, at) : {}; if (!s) return; pc.draw(c, s); if (lt >= at + 0.62 && pen) pc.local(c, pen); };
    card(p.lev, W('s4a', 'In') - 0.3, () => { VX.hl(c, p.lev.S(122, 295, 1065, 38), lt, W('s4a', 'third') - 0.3, WE('s4a', 'third') + 0.2); });
    card(p.przz1, W('s4a', 'Nearly') - 0.1, null); card(p.przz9, W('s4a', 'Nearly') + 0.15, () => { VX.hl(c, p.przz9.S(1574, 1234, 195, 41), lt, W('s4a', 'about'), W('s4a', 'forty') + 0.3); });
    card(p.anth, 93.32, () => { VX.hl(c, p.anth.S(64, 376, 812, 60), lt, W('s4a', 'AI') - 0.27, W('s4a', 'model')); VX.hl(c, p.anth.S(64, 442, 704, 60), lt, W('s4a', 'model'), WE('s4a', 'model') + 0.2); });
    card(p.remark, W('s4b', 'And') - 0.3, () => { VX.hl(c, p.remark.S(728, 218, 357, 30), lt, W('s4b', 'the'), W('s4b', 'thing')); VX.hl(c, p.remark.S(304, 246, 130, 30), lt, W('s4b', 'thing'), WE('s4b', 'thing')); }); card(p.cal, W('s4b', 'And') - 0.15, null);
    [[1 / 3, W('s4a', 'third'), p.lev.pt(330, 30)], [0.417, W('s4a', 'forty'), p.przz1.pt(120, 30)], [0.67, W('s4a', 'sixty'), p.anth.pt(120, 40)], [1, W('s4b', 'whole'), p.remark.pt(900, 40)]].forEach(([fr, at, a]) => { if (on(lt, at + 0.3)) VX.string(c, [BAR(fr) - 2, BY1 + 16], a, lt, at + 0.3, 0.4, { sag: 0.02 }); });
  });
  if (on(lt, W('s4a', 'third'))) lift(c, cam, 2.5, p.n13); if (on(lt, W('s4a', 'forty'))) lift(c, cam, 2.5, p.n42, () => { p.n42.draw(c); VX.label(c, 'about', p.n42.x - 250, p.n42.y - 168, { size: 36, r: -0.03 }); }); if (on(lt, W('s4a', 'sixty'))) lift(c, cam, 2.5, p.n67); if (on(lt, W('s4b', 'whole'))) lift(c, cam, 2.5, p.nW); }

// ------------------------------------------------------------------ shots
const WIDE_A = [-60, 40, 2560, 1440];
function sh01(c, s, lt) { const cam = VX.camera(VX.frame(WIDE_A, { fill: 1 }), [])(lt); VX.desk(c, cam); zoneA(c, cam, lt, { chapter: true }); }
function sh02(c, s, lt) { const p = pieces(), cam = VX.camera([20, 230, 700, 300], [{ at: W('s3a', 'seven') - 0.5, to: [250, 230, 760, 300], dur: 0.8, ease: 'find' }])(lt); VX.desk(c, cam); zoneA(c, cam, lt); }
function sh03(c, s, lt) { const p = pieces(), cam = VX.camera([190, -1240, 1900, 700], [])(lt); VX.desk(c, cam);
  VX.world(c, cam, () => { const r0 = p.rows[0].at(1000, -1215, -0.02); r0.draw(c); [2, 3, 5, 7, 11].forEach((n, k) => { r0.local(c, () => { c.fillStyle = '#121211'; c.fillRect((n - 1) * CW + 5, 6, CW - 10, CHh - 12); }); if (n !== 7) { const q = r0.pt((n - 1) * CW + CW / 2 - 4, CHh / 2 - 14); p.chips[k].at(q[0], q[1]).draw(c); } }); p.rows[1].at(1200, -565, 0.012).draw(c); p.gp7.draw(c);
    p.slips.forEach((sl, i) => { sl.draw(c); const ws = ['can', 'divide', 'evenly', 'evenly', 'except']; sl.local(c, () => { if (i < 5) slash(c, 16, sl.h - 22, sl.w - 16, 22, lt, i < 3 ? W('s3a', ws[i]) : WE('s3a', 'evenly') - 0.5 + (i - 3) * 0.28, 0.22, { lw: 7 }); else VX.circle(c, sl.w / 2, sl.h / 2, sl.w * .43, sl.h * .4, lt, W('s3a', i === 5 ? 'one' : 'themselves'), 0.6, { seed: i }); }); });
    });
  lift(c, cam, 3, p.n7); }
function sh04(c, s, lt) { const cam = VX.camera([20, 230, 1100, 300], [{ at: 10.42, to: WIDE_A, dur: 1.5, ease: 'pull', fill: 1 }])(lt); VX.desk(c, cam); zoneA(c, cam, lt); }
function sh05(c, s, lt) { const cam = VX.camera(VX.frame(WIDE_A, { fill: 1 }), [{ at: 14.3, to: [10, 190, 2450, 560], dur: 1.4, ease: 'find', fill: 1 }])(lt); VX.desk(c, cam); zoneA(c, cam, lt); }
function sh06a(c, s, lt) { const cam = VX.camera(VX.frame([10, 190, 2450, 560], { fill: 1 }), [])(lt); VX.desk(c, cam); zoneA(c, cam, lt); }
function sh06b(c, s, lt) { const cam = VX.camera(VX.frame([10, 190, 2450, 560], { fill: 1 }), [{ at: 20.84, to: WIDE_A, dur: 1.2, ease: 'pull', fill: 1 }])(lt); VX.desk(c, cam); zoneA(c, cam, lt); }
const GR = () => pieces().G.rect();
const WIDE_C = [2520, 60, 2560, 1220];
function sh07(c, s, lt) { const cam = VX.camera(VX.frame(WIDE_C, { fill: 1 }), [])(lt); VX.desk(c, cam); zoneC(c, cam, lt, { name: 1e9, y1859: 1e9 }); }
function sh08(c, s, lt) { const p = pieces(), G = p.G, tgt = G.rect(G.X(34), G.Y(26.5), G.X(102) - G.X(34), G.Y(9) - G.Y(26.5));
  const cam = VX.camera(VX.frame(GR(), { fill: 0.98 }), [{ at: W('s3c', 'but') - 0.75, to: tgt, dur: 1.2, ease: 'find', fill: 0.92 }])(lt); VX.desk(c, cam);
  zoneC(c, cam, lt, { name: 1e9, y1859: 1e9, pen: () => G.local(c, () => { const t0 = W('s3c', 'never'); [[59, 61], [71.5, 73], [79.3, 83], [89.5, 97]].forEach(([a, b], i) => { const xm = (a + b) / 2, k = M.x.findIndex(v => v >= xm); VX.circle(c, G.X(xm), G.Y((M.pi[k] + M.R[k]) / 2), Math.max(26, (G.X(b) - G.X(a)) * .62), 30, lt, t0 + i * 0.3, 0.45, { seed: 20 + i }); }); handNote(c, 'never exactly', G.X(72), G.Y(14.3), 74, { t: lt, at: W('s3c', 'exactly'), r: -0.04 }); }) }); }
function sh09(c, s, lt) { const p = pieces(), cam = VX.camera(VX.frame(WIDE_C, { fill: 1 }), [{ at: 33.5, to: [4240, 40, 1300, 700], dur: 1.1, ease: 'find' }])(lt); VX.desk(c, cam); zoneC(c, cam, lt, { full: true, name: W('s3c', 'Bernhard') - 0.1, y1859: W('s3c', 'eighteen') }); }
function sh10(c, s, lt) { const p = pieces(), cam = VX.camera(VX.frame([4150, -100, 1560, 878], { fill: 1 }), [{ at: 37.55, to: [4150, 600, 1560, 878], dur: 2.2, ease: 'find', fill: 1 }])(lt); VX.desk(c, cam);
  zoneC(c, cam, lt, { full: true, pen: (p) => p.ms.local(c, () => { const r = p.ms.S(1010, 2540, 760, 150); VX.circle(c, r.x + r.w / 2, r.y + r.h / 2, r.w * .56, r.h * .7, lt, W('s3c', 'zeros') - 0.1, 0.8); }) }); }
function sh11(c, s, lt) { const cam = VX.camera(VX.frame(GR(), { fill: 0.98 }), [{ at: W('s3c', 'exactly', 1) - 0.3, to: VX.frame(GR(), { fill: 1.12 }), ease: 'punch' }])(lt); VX.desk(c, cam); zoneC(c, cam, lt, { full: true, trace: true, name: 0 }); }
function sh12(c, s, lt) { const p = pieces(), cam = VX.camera([4640, 420, 1460, 560], [{ at: 44.5, to: [4640, 900, 1460, 700], dur: 2.3, ease: 'find', fill: 0.97 }])(lt); VX.desk(c, cam); zoneC(c, cam, lt, { full: true, trace: true, strips: 44.5, slide: true });
  VX.world(c, cam, () => { p.strips.forEach((sp, i) => { if (on(lt, 45.0 + i * 0.42)) VX.pin(c, sp.pt(sp.w - 26, 28)[0], sp.pt(sp.w - 26, 28)[1]); }); }); }
function sh13(c, s, lt) { const p = pieces(), G = p.G, tS = W('s3c', 'play'), cam = VX.camera(VX.frame([4640, 900, 1460, 700], { fill: 0.97 }), [{ at: 47.52, to: GR(), dur: 1.2, ease: 'pull', fill: 0.98 }])(lt); VX.desk(c, cam);
  zoneC(c, cam, lt, { full: true, pile: W('s3c', 'Together') - 0.05, snap: tS, pen: () => G.local(c, () => { VX.circle(c, G.X(88), G.Y(23.2), 150, 74, lt, tS + 0.15, 0.6, { seed: 9 }); }) }); }
function sh14a(c, s, lt) { const cam = VX.camera(VX.frame([7440, 2740, 2380, 1339], { fill: 1 }), [])(lt); VX.desk(c, cam); zoneD(c, cam, lt); }
function sh14b(c, s, lt) { const cam = VX.camera(VX.frame([8500, 2540, 2500, 1406], { fill: 1 }), [{ at: W('s3d', 'single') - 0.05, to: [8500, 480, 2500, 1406], dur: 1.85, ease: 'find', fill: 1 }])(lt); VX.desk(c, cam); zoneD(c, cam, lt); }
function sh15(c, s, lt) { const p = pieces(), G = p.G, t0 = W('s3d', 'the') - 0.2, t1 = WE('s3d', 'staircase'), f = (v) => G.rect(G.X(v), G.Y(M.R[M.x.findIndex(z => z >= v + 28)] + 9), G.X(56) - G.X(0), 560);
  const cam = VX.camera(VX.frame(f(2), { fill: 1 }), [{ at: t0, to: f(44), dur: t1 - t0, ease: 'find', fill: 1 }])(lt); VX.desk(c, cam);
  zoneC(c, cam, lt, { full: true, pile: 0, pen: () => G.local(c, () => { c.save(); c.globalCompositeOperation = 'multiply'; VX.plot(c, p.smooth, q01(lt, t0, t1 - t0), { col: 'rgba(218,207,8,.75)', lw: 62 }); c.restore(); }) }); }
function sh16(c, s, lt) { const p = pieces(), cam = VX.camera(VX.frame(GR(), { fill: 1 }), [{ at: 59.92, to: [1050, 20, 5150, 2897], dur: 1.6, ease: 'pull', fill: 1 }])(lt); VX.desk(c, cam);
  zoneA(c, cam, 23.5); const ZH2 = p.ZV.at(4500, 2060, Math.PI / 2 - 0.01);
  VX.world(c, cam, () => { p.draft.draw(c); zsheet(c, lt, ZH2, { full: true, top: -200 }); });
  zoneC(c, cam, lt, { full: true, pile: 0, snap: 0 });
  VX.world(c, cam, () => { const h2 = p.hunch.at(2750, 1790, -0.03); h2.draw(c); h2.local(c, () => { VX.hl(c, h2.S(1158, 658, 297, 49), 99, 0, 1); VX.hl(c, h2.S(109, 711, 854, 51), 99, 0, 1); }); p.ms.at(1750, 2330, -0.05).draw(c);
    VX.string(c, [2260, 760], p.G.pt(60, 500), lt, 60.5, 0.5); VX.string(c, p.G.pt(900, 960), ZH2.pt(zX(.5), zY(150)), lt, 60.8, 0.5); VX.string(c, h2.pt(1500, 300), ZH2.pt(zX(.5), zY(20)), lt, 61.1, 0.5); VX.string(c, p.G.pt(1560, 300), [5300, 640], lt, 61.4, 0.5);
  }); }
function sh17(c, s, lt) { const p = pieces(), cam = VX.camera(VX.frame([-150, 2620, 2420, 1361], { fill: 1 }), [])(lt); VX.desk(c, cam); zoneE(c, cam, lt);
  VX.world(c, cam, () => { const r = p.clayRH.S(86, 81, 1072, 125); p.clayRH.local(c, () => VX.underline(c, r.x, r.y + r.h + 10, r.x + r.w, lt, 63.4, 0.5)); p.slipU.draw(c);
    p.slipU.local(c, () => { handNote(c, 'unproved', 38, 132, 124, { t: lt, at: W('s3e', 'could') - 0.05, r: -0.03 }); VX.circle(c, 235, 100, 215, 84, lt, W('s3e', 'prove'), 0.5, { seed: 31 }); }); }); }
function sh18a(c, s, lt) { const cam = VX.camera(VX.frame([3440, 2560, 1700, 956], { fill: 1 }), [{ at: 68.5, to: [3440, 2900, 1700, 956], dur: 1.7, ease: 'find', fill: 1 }])(lt); VX.desk(c, cam); zoneE(c, cam, lt, { no12: true }); }
function sh18b(c, s, lt) { const cam = VX.camera(VX.frame([3740, 2640, 2460, 1384], { fill: 1 }), [])(lt); VX.desk(c, cam); zoneE(c, cam, lt); }
function sh19(c, s, lt) { const cam = VX.camera(VX.frame([3740, 2640, 2460, 1384], { fill: 1 }), [{ at: 72.62, to: [3900, 2800, 2300, 1294], dur: 1.0, ease: 'find', fill: 1 }])(lt); VX.desk(c, cam); zoneE(c, cam, lt, { sketch: true }); }
function sh20(c, s, lt) { const cam = VX.camera(VX.frame([8500, 480, 2500, 1406], { fill: 1 }), [{ at: 76.05, to: [8500, -40, 2500, 1406], dur: 1.6, ease: 'pull', fill: 1 }])(lt); VX.desk(c, cam); zoneD(c, cam, lt, { full: true, proof: true, feed: true }); }
const TL = (x, w = 2300) => [x - w / 2, 3790, w, w * 0.5625];
function tlShot(start, moves) { return (c, s, lt) => { const cam = VX.camera(VX.frame(start, { fill: 1 }), moves.map(m => ({ fill: 1, ...m })))(lt); VX.desk(c, cam); zoneF(c, cam, lt); }; }
const sh21 = tlShot(TL(1400), [{ at: W('s4a', 'proving') - 0.2, to: TL(2000), dur: 2.6, ease: 'find' }]);
const sh22 = tlShot(TL(2000), [{ at: 86.4, to: TL(2950), dur: 0.9, ease: 'find' }]);
const sh23 = tlShot(TL(2950), [{ at: 89.25, to: TL(4350), dur: 1.2, ease: 'pull' }]);
const sh24a = tlShot(TL(4350), [{ at: 93.35, to: TL(5850, 2400), dur: 1.2, ease: 'pull' }]);
const sh24b = tlShot(TL(5850, 2400), [{ at: W('s4a', 'sixty') - 0.05, to: [5290, 3790, 1800, 1012], ease: 'punch' }]);
const sh25 = tlShot(TL(7580), []);
})();

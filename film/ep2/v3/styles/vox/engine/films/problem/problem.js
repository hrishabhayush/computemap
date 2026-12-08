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
    { from: 70.4, draw: sh18b }, { from: 72.6, draw: sh19 }, { from: 75.3, draw: sh20 }, { from: 80.6, draw: (c, s, lt) => sh21(c, s, lt) }, { from: 86.4, draw: (c, s, lt) => sh22(c, s, lt) },
    { from: 89.2, draw: (c, s, lt) => sh23(c, s, lt) }, { from: 93.3, draw: (c, s, lt) => sh24a(c, s, lt) }, { from: 96.2, draw: (c, s, lt) => sh24b(c, s, lt) }, { from: 99.5, draw: (c, s, lt) => sh25(c, s, lt) },
  ],
});

// ------------------------------------------------------------------ small pen helpers (own, 12 fps)
const stroke = (c, pts, t, at, dur, o = {}) => { const q = q01(t, at, dur); if (q > 0) VX.plot(c, pts, q, o); };
const slash = (c, x0, y0, x1, y1, t, at, dur = 0.3, o = {}) => stroke(c, [[x0, y0], [lerp(x0, x1, .5) + 3, lerp(y0, y1, .5) - 4], [x1, y1]], t, at, dur, { col: C.redHi, lw: 6, ...o });
const penTick = (c, x, y, s, t, at) => stroke(c, [[x - s * .5, y], [x - s * .15, y + s * .4], [x + s * .55, y - s * .5]], t, at, 0.17, { col: C.redHi, lw: 3.4 });
const handNote = (c, text, x, y, size, o = {}) => { if (o.t != null && !on(o.t, o.at)) return; c.save(); c.translate(x, y); c.rotate(o.r || 0); c.font = VX.font('hand', size); c.fillStyle = o.col || C.redHi; c.textBaseline = 'alphabetic'; c.fillText(text, 0, 0); c.restore(); };
const arcPts = (x0, x1, y, hgt) => { const o = []; for (let i = 0; i <= 14; i++) { const a = Math.PI * i / 14; o.push([lerp(x0, x1, (1 - Math.cos(a)) / 2), y - Math.sin(a) * hgt]); } return o; };

// own parallax: a raised piece shifts against the desk by its distance from the camera centre (VX.layer shifts by the camera's absolute position)
const lift = (c, cam, h, pc, fn) => VX.world(c, cam, () => { c.save(); c.translate((pc.x - cam.x) * 0.03 * h, (pc.y - cam.y) * 0.03 * h); fn ? fn() : pc.draw(c); c.restore(); });
// ------------------------------------------------------------------ pieces
const PR = []; for (let n = 2; n <= 205; n++) { let ok = true; for (let d = 2; d * d <= n; d++) if (n % d === 0) ok = false; if (ok) PR.push(n); }
const isP = new Set(PR);
const CW = 76, CHh = 84, ROWX = [50, 68, 40, 74, 44, 62, 38, 56], ROWR = [-0.004, 0.005, -0.003, 0.004, -0.002, 0.004, -0.004, 0.002], ROWN = [25, 25, 25, 25, 25, 25, 25, 30];
const rowOf = (n) => Math.min(7, Math.floor((n - 1) / 25));
const tChip = {}; ['two', 'three', 'five', 'seven', 'eleven'].forEach((w, i) => tChip[PR[i]] = W('s3a', w)); PR.slice(5).forEach((p, k) => tChip[p] = W('s3a', 'They') + 0.1 + k * 0.034);
let P;
const pieces = () => { if (P) return P; P = {};
  // --- zone A: the printed number strip, pasted in rows; the rest still on the roll
  P.rows = ROWN.map((n, i) => VX.sheet({ key: 'row' + i, x: ROWX[i] + n * CW / 2, y: 380 + 150 * i, w: n * CW, h: CHh, r: ROWR[i], tint: '#ECEAE4', paint: (g, w, h) => {
    g.strokeStyle = 'rgba(29,26,22,.28)'; g.lineWidth = 1; for (let k = 1; k < n; k++) { g.beginPath(); g.moveTo(k * CW, 8); g.lineTo(k * CW, h - 8); g.stroke(); }
    g.fillStyle = 'rgba(29,26,22,.5)'; for (let k = 0; k < n * 2; k++) g.fillRect(k * CW / 2 + CW / 4 - 1, h - 7, 2, 4);
    g.fillStyle = C.ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = VX.font('num', 42); for (let k = 0; k < n; k++) g.fillText(String(i * 25 + k + 1), k * CW + CW / 2, h / 2 + 2); } }));
  P.cell = (n) => { const i = rowOf(n); return P.rows[i].pt((n - 1 - i * 25) * CW + CW / 2, CHh / 2); };
  P.chips = PR.map((p, k) => { const R = rng(p * 7 + 3), [x, y] = P.cell(p); return VX.sheet({ key: 'chip' + p, x: x - 5 + R() * 6, y: y - 16 + R() * 6, w: 66, h: 76, r: (R() - .5) * 0.22, tint: C.redFill, wash: false, paint: (g, w, h) => { g.fillStyle = '#EEEDED'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = VX.font('num', 46); g.fillText(String(p), w / 2, h / 2 + 2); } }); });
  P.back = VX.sheet({ key: 'back', x: 1190, y: 915, w: 2480, h: 1340, r: 0.003, tint: '#D9CFBC', tape: [[60, 10, -0.6, 120], [2420, 12, 0.6, 120]] });
  P.title = VX.doc({ key: 'title', src: F + 's3c-riemann1859-werke-p136-title.jpg', crop: [120, 600, 1320, 420], x: 1480, y: 150, w: 1050, r: 0.02, torn: true, res: 2 });
  P.qcard = VX.card({ key: 'qcard', x: 560, y: 170, w: 880, h: 210, r: -0.025 });
  P.n4 = VX.cutNumerals({ key: 'n4', text: '4', x: 1010, y: 455, size: 210, r: 0.05, seed: 9 });
  P.n25 = VX.cutNumerals({ key: 'n25', text: '25', x: 2190, y: 660, size: 300, r: -0.04, seed: 12, style: 'mix' });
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
  P.strips = [1, 2, 3, 4, 5].map((k, i) => VX.sheet({ key: 'wave' + k, x: 5800 + (i % 2) * 30, y: 190 + i * 215, w: 1300, h: 190, r: (i - 2) * 0.008, tint: '#E9E3D6', tape: [[30, 20, -0.7, 70]], paint: (g, w, h) => { const a = M.waves_lnx[k], n = a.length;
    g.strokeStyle = 'rgba(70,84,92,.35)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(30, h / 2); g.lineTo(w - 30, h / 2); g.stroke(); g.strokeStyle = C.ink; g.lineWidth = 3.4; g.lineJoin = 'round'; g.beginPath(); for (let j = 0; j < n; j += 2) { const x = 40 + j / n * (w - 80), y = h / 2 - a[j] * 185; j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } }));
  // --- zone D: the hunch; the first 100 zeros
  P.hunch = VX.doc({ key: 'hunch', src: F + 's3c-riemann1859-werke-p139.jpg', crop: [70, 560, 1420, 470], x: 3400, y: 1930, w: 1650, r: -0.012, torn: true, res: 3 });
  P.draft = VX.doc({ key: 'draft', src: F + 's3c-riemann1859-draft-f19r-crop.jpg', x: 4250, y: 2720, w: 2400, r: 0.008, res: 2 });
  P.hcard = VX.card({ key: 'hcard', x: 4420, y: 1830, w: 1040, h: 190, r: 0.02 });
  P.Z = VX.graph({ key: 'Z', x: 4000, y: 2300, w: 2700, h: 540, r: 0.004, dom: [0, 240], rng: [0, 1], m: [120, 90, 40, 90], paint: (g, w, h) => { const Y = (v) => h - 90 - v * (h - 180);
    g.fillStyle = 'rgba(70,84,92,.10)'; g.fillRect(120, Y(1), w - 160, Y(0) - Y(1)); g.strokeStyle = C.ink; g.lineWidth = 2; [0, 1].forEach(v => { g.beginPath(); g.moveTo(120, Y(v)); g.lineTo(w - 40, Y(v)); g.stroke(); });
    g.setLineDash([10, 8]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(120, Y(.5)); g.lineTo(w - 40, Y(.5)); g.stroke(); g.setLineDash([]);
    g.fillStyle = C.ink; g.font = VX.font('cap', 28); g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText('0', 104, Y(0)); g.fillText('½', 104, Y(.5)); g.fillText('1', 104, Y(1)); g.textAlign = 'left'; g.letterSpacing = '2px'; g.fillText('ZEROS OF RIEMANN’S FORMULA', 124, 50); } });
  P.zpin = M.zeros.map(g => P.Z.pt(P.Z.X(g), P.Z.Y(.5)));
  P.Z2 = VX.graph({ key: 'Z2', x: 6690, y: 2312, w: 2700, h: 540, r: 0.004, paint: (g, w, h) => { g.fillStyle = 'rgba(70,84,92,.10)'; g.fillRect(0, 90, w, h - 180); g.strokeStyle = C.ink; g.lineWidth = 2; [90, h - 90].forEach(y => { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }); g.setLineDash([10, 8]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); } });
  P.rhs = VX.sheet({ key: 'rhs', x: 1880, y: 2260, w: 1350, h: 620, r: -0.02, tint: '#D9CFBC', tape: [[80, 8, -0.5, 110], [1270, 8, 0.5, 110]] });
  P.pcard = VX.card({ key: 'pcard', x: 6500, y: 1940, w: 900, h: 230, r: -0.02 });
  // --- zone E: Clay, the printout, Platt–Trudgian
  P.clayRH = VX.doc({ key: 'clayRH', src: F + 's3e-clay-rh-page.png', crop: [540, 840, 1500, 580], x: 760, y: 3100, w: 1300, r: -0.02, res: 3, torn: true });
  P.clayA = VX.doc({ key: 'clayA', src: F + 's3e-clay-millennium-page.png', crop: [560, 1960, 1480, 240], x: 2230, y: 2890, w: 1500, r: 0.012, res: 3, torn: true });
  P.clayB = VX.doc({ key: 'clayB', src: F + 's3e-clay-millennium-page.png', crop: [560, 3880, 1480, 290], x: 2260, y: 3190, w: 1500, r: -0.01, res: 3, torn: true });
  P.nM = VX.cutNumerals({ key: 'nM', text: '$1,000,000', x: 2250, y: 3560, size: 230, r: -0.02, seed: 14, style: 'mix' });
  P.feed = VX.feed({ key: 'feed', x: 4150, y: 2620, w: 640, r: 0.035, rowH: 34 });
  P.ptPage = VX.doc({ key: 'ptpage', src: F + 's3e-platt-trudgian-p2-theorem.png', crop: [120, 100, 1760, 2400], x: 5520, y: 3560, w: 1900, r: 0.02, res: 2 });
  P.pt = VX.doc({ key: 'ptthm', src: F + 's3e-platt-trudgian-p2-theorem.png', crop: [215, 770, 1120, 130], x: 5450, y: 2990, w: 1760, r: -0.012, res: 3, torn: true });
  P.xcard = VX.card({ key: 'xcard', x: 5430, y: 3790, w: 1560, h: 290, r: -0.03 });
  P.n12 = VX.cutNumerals({ key: 'n12', text: '12,000,000,000,000', x: 5440, y: 3420, size: 165, r: 0.012, seed: 33, style: 'mix' });
  // --- zone F: the timeline
  P.Zt = P.Z.at(1260, 4500, -0.01);
  P.bar = VX.sheet({ key: 'bar', x: 4050, y: 4010, w: 7500, h: 120, res: 1, tint: '#E0DCDA', paint: (g, w, h) => { g.fillStyle = 'rgba(29,26,22,.8)'; for (let i = 0; i <= 100; i++) g.fillRect(20 + i * (w - 40) / 100 - 1, 0, 2, i % 10 ? 16 : 34); } });
  P.lev = VX.doc({ key: 'lev', src: F + 's4a-levinson1974-pmc-scan-crop.png', crop: [70, 130, 1340, 540], x: 3050, y: 4420, w: 1240, r: -0.02, res: 3, tape: [[620, 6, 0.05, 110]] });
  P.przz1 = VX.doc({ key: 'przz1', src: F + 's4a-przz-p1.png', crop: [300, 300, 1400, 170], x: 4350, y: 4200, w: 1150, r: 0.02, res: 3, torn: true });
  P.przz9 = VX.doc({ key: 'przz9', src: F + 's4a-przz-p9-kappa.png', crop: [200, 1200, 1600, 240], x: 4400, y: 4440, w: 1300, r: -0.015, res: 3, torn: true });
  P.anth = VX.doc({ key: 'anth', src: 'anthropic67.jpg', crop: [0, 300, 1520, 1100], x: 5780, y: 4500, w: 980, r: 0.02, res: 2, tape: [[490, 6, -0.04, 110]] });
  P.cal = VX.sheet({ key: 'cal', x: 6800, y: 4430, w: 460, h: 540, r: -0.035, tape: [[230, 4, 0.03, 100]], paint: (g, w, h) => { g.fillStyle = C.redFill; g.fillRect(0, 0, w, 130); g.fillStyle = '#EEEDED'; g.font = VX.font('label', 56); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NOVEMBER', w / 2, 70); g.fillStyle = C.ink; g.font = VX.font('num', 330); g.fillText('20', w / 2, 345); } });
  P.remark = VX.doc({ key: 'remark', src: 'alpoge-remark.pdf.png', crop: [250, 60, 890, 420], x: 7620, y: 4420, w: 1080, r: 0.018, res: 3, torn: true });
  P.n13 = VX.cutNumerals({ key: 'n13', text: '1/3', x: 3430, y: 4700, size: 210, r: -0.04, seed: 41 });
  P.n42 = VX.cutNumerals({ key: 'n42', text: '42%', x: 4020, y: 4770, size: 210, r: 0.03, seed: 43, style: 'mix' });
  P.n67 = VX.cutNumerals({ key: 'n67', text: '67%', x: 4960, y: 4790, size: 330, r: -0.03, seed: 47, style: 'black' });
  P.dcard = VX.card({ key: 'dcard', x: 6020, y: 4810, w: 640, h: 150, r: 0.03 });
  P.n100 = VX.cutNumerals({ key: 'n100', text: '100%', x: 7200, y: 4930, size: 260, r: 0.02, seed: 51, style: 'mix' });
  return P; };

// ------------------------------------------------------------------ zone drawers
function roll(c, x, y, R) { c.save(); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 14; c.shadowOffsetX = 5; c.shadowOffsetY = 9; c.fillStyle = '#E4E1DA'; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill(); c.restore();
  c.save(); c.strokeStyle = 'rgba(29,26,22,.16)'; c.lineWidth = 1.2; for (let r = 26; r < R; r += 5) { c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); } c.fillStyle = '#1b1a18'; c.beginPath(); c.arc(x, y, 22, 0, 7); c.fill(); c.strokeStyle = '#8b7d63'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, 24, 0, 7); c.stroke(); c.restore(); }
function zoneA(c, cam, lt, o = {}) { const p = pieces();
  VX.world(c, cam, () => { p.title.draw(c); p.back.draw(c);
    p.rows.forEach(r => r.draw(c)); const e = p.rows[7].pt(30 * CW, CHh / 2); roll(c, e[0] + 96, e[1] - 54, 104);
    // holes where a prime has been cut out
    PR.forEach((pr) => { if (!on(lt, tChip[pr])) return; const i = rowOf(pr); p.rows[i].local(c, () => { c.fillStyle = '#121211'; c.fillRect((pr - 1 - i * 25) * CW + 5, 6, CW - 10, CHh - 12); }); });
    // uneven gaps, bracketed in red
    const tg = W('s3a', 'with') - 0.25; PR.forEach((pr, k) => { if (!k || rowOf(pr) !== rowOf(PR[k - 1])) return; const a = p.cell(PR[k - 1]), b = p.cell(pr); stroke(c, arcPts(a[0], b[0], a[1] - 56, 8 + (pr - PR[k - 1]) * 1.6), lt, tg + k * 0.05, 0.22, { col: C.redHi, lw: 3.6 }); });
    // "up to": red underline along the rows
    const u10 = W('s3b', 'Up'); p.rows[0].local(c, () => VX.underline(c, 6, CHh + 14, 10 * CW - 6, lt, u10, 0.7));
    const u100 = W('s3b', 'Up', 1) + 0.05; for (let i = 0; i < 4; i++) p.rows[i].local(c, () => VX.underline(c, i ? 6 : 10 * CW, CHh + 14, 25 * CW - 6, lt, u100 + i * 0.3, 0.3, { seed: 3 + i }));
    if (lt > 13.9) { p.qcard.draw(c); p.qcard.local(c, () => VX.type(c, 'How many primes are there\nup to a given number?', 50, 88, { t: lt, at: W('s3b', 'how') - 0.1, size: 52, font: VX.font('serifB', 52), rate: 18 })); }
    p.chips.forEach((ch, k) => { if (on(lt, tChip[PR[k]])) ch.draw(c); });
    if (o.chapter) VX.chapterCard(c, 'The problem', 130, 150, { t: lt });
  });
  if (on(lt, W('s3b', 'four'))) lift(c, cam, 3, p.n4); if (on(lt, W('s3b', 'twenty'))) lift(c, cam, 3, p.n25);
  VX.world(c, cam, () => {
    if (lt > u100t() && lt < 23.6) { const n = PR.filter(pr => pr <= lerp(10, 100, q01(lt, u100t(), 1.2))).length; VX.label(c, 'UP TO 100:  ' + n, 2030, 440, { size: 44 }); } });
}
const u100t = () => W('s3b', 'Up', 1) + 0.05;
// graph state: stairs, smooth curve, tracing overlays
function graph(c, lt, o = {}) { const p = pieces(), G = p.G; G.draw(c);
  G.local(c, () => { VX.plot(c, p.stairs, o.full ? 1 : q01(lt, W('s3b', 'staircase') - 0.1, 2.5), { lw: 6 });
    VX.plot(c, p.smooth, o.full ? 1 : q01(lt, W('s3c', 'smooth'), 2.3), { col: C.ink, lw: 4 }); });
  if (o.trace) { const n = p.tTrace.filter(t => on(lt, t)).length; for (let i = 0; i < n; i++) p.trace[i].draw(c, { alpha: i === n - 1 ? 0.6 : 0.13 });
    if (n) G.local(c, () => { c.save(); c.globalAlpha = 0.8; VX.plot(c, p.stairs, 1, { lw: 6 }); c.restore(); VX.plot(c, p.zc[n - 1], 1, { col: C.ink, lw: 3.6 }); }); } }
function zoneC(c, cam, lt, o = {}) { const p = pieces();
  VX.world(c, cam, () => { p.werke.draw(c); p.ms.draw(c); if (o.strips) p.strips.forEach((s, i) => { if (on(lt, o.strips + i * 0.42)) s.draw(c, o.slide ? VX.slide(lt, o.strips + i * 0.42, { from: [300, -30], dur: 0.4 }) || {} : {}); });
    graph(c, lt, o); if (o.pen) o.pen(p); });
  lift(c, cam, 1, p.riem, () => { p.riem.draw(c); const r = p.riem.rect(); VX.label(c, 'Bernhard Riemann', r[0] - 20, r[1] + r[3] + 34, { t: lt, at: o.name ?? 0, r: -0.01 }); });
  if (lt >= (o.y1859 ?? 0)) lift(c, cam, 2.5, p.n1859); }
function zeros(c, lt, Z, o = {}) { const p = pieces(); Z.draw(c); const pins = Z === p.Z ? p.zpin : M.zeros.map(g => Z.pt(p.Z.X(g), p.Z.Y(.5)));
  const a = Z.pt(p.Z.X(0) - 60, p.Z.Y(.5)), b = o.to || Z.pt(Z.w + 500, p.Z.Y(.5)); const n = o.full ? 100 : Math.floor(100 * q01(lt, 53.25, 0.7));
  VX.string(c, a, b, o.full ? null : lt, W('s3d', 'single'), 1.5, { sag: 0.002, pins: false }); for (let i = 0; i < n; i++) VX.pin(c, pins[i][0], pins[i][1]); VX.pin(c, a[0], a[1]); }
function zoneD(c, cam, lt, o = {}) { const p = pieces();
  VX.world(c, cam, () => { p.Z2.draw(c); zeros(c, lt, p.Z, { full: o.full, to: [9200, 2330] }); p.draft.draw(c); p.hunch.draw(c);
    p.hunch.local(c, () => { const a = p.hunch.S(1158, 658, 297, 49), b = p.hunch.S(109, 711, 854, 51); VX.hl(c, a, lt, 50.7, 51.2); VX.hl(c, b, lt, 51.3, 53.0); VX.underline(c, b.x + b.w * .72, b.y + b.h + 8, b.x + b.w, lt, 53.0, 0.5); });
    p.hcard.draw(c); p.hcard.local(c, () => VX.type(c, '“…very probable that all roots are real.”', 44, 112, { t: lt, at: 50.9, size: 44, font: VX.font('serifB', 44), rate: 22 }));
    if (o.proof) { p.pcard.draw(c); p.pcard.local(c, () => { VX.type(c, 'A proof has to cover\nevery one.', 50, 96, { t: lt, at: W('s3e', 'proof') - 0.4, size: 56, font: VX.font('serifB', 56), rate: 16 }); }); handNote(c, 'infinitely many →', 5450, 2170, 110, { t: lt, at: W('s3e', 'infinitely'), r: -0.03 }); }
  }); }
const feedRow = (lt, tk) => (c, i, y, rh) => { if (i < 1 || i > 100) return; c.fillStyle = C.ink; c.font = VX.font('cap', 24); c.textBaseline = 'middle'; c.textAlign = 'right'; c.fillText(String(i), 120, y + rh / 2); c.textAlign = 'left'; c.fillText('½  +  ' + M.zeros[i - 1].toFixed(6) + ' i', 160, y + rh / 2); c.fillText('ON THE LINE', 420, y + rh / 2); if (tk) penTick(c, 590, y + rh / 2, 22, lt, tk + i * 0.105); };
function zoneE(c, cam, lt, o = {}) { const p = pieces();
  VX.world(c, cam, () => { p.clayRH.draw(c); p.clayA.draw(c); p.clayB.draw(c);
    p.clayA.local(c, () => { const r = p.clayA.S(1629, 2055, 247, 45); VX.circle(c, r.x + r.w * .72, r.y + r.h / 2, r.w * .34, r.h * .95, lt, W('s3e', 'two'), 0.6); });
    p.clayB.local(c, () => { VX.hl(c, p.clayB.S(893, 4037, 898, 46), lt, W('s3e', 'a') - 0.1, WE('s3e', 'dollars')); });
    p.ptPage.draw(c); p.feed.drawLen(c, 3400, feedRow(lt, 68.0)); p.pt.draw(c);
    p.pt.local(c, () => { VX.hl(c, p.pt.S(231, 837, 717, 47), lt, W('s3e', 'twelve') - 0.1, WE('s3e', 'zeros')); const r = p.pt.S(965, 837, 330, 47); VX.underline(c, r.x, r.y + r.h + 6, r.x + r.w, lt, W('s3e', 'all'), 0.5); });
    if (o.strike) { const a = p.feed.pt(-60, 260), b = p.feed.pt(700, 1450), a2 = p.feed.pt(700, 300), b2 = p.feed.pt(-60, 1400); slash(c, a[0], a[1], b[0], b[1], lt, W('s3e', 'But') + 0.1, 0.4, { lw: 13 }); slash(c, a2[0], a2[1], b2[0], b2[1], lt, W('s3e', 'math') , 0.4, { lw: 13 });
      if (on(lt, W('s3e', 'examples') - 0.3)) p.xcard.draw(c); ['examples', 'don’t', 'count.'].forEach((w, i) => handNote(c, w, 4780 + [0, 600, 950][i], 3880 - [0, 18, 28][i], 190, { t: lt, at: W('s3e', ['examples', 'don', 'count'][i]), r: -0.04 })); }
  });
  if (on(lt, W('s3e', 'million'))) lift(c, cam, 2.5, p.nM); if (!o.no12 && on(lt, W('s3e', 'trillion'))) lift(c, cam, 2.5, p.n12); }
const BAR = (f) => 300 + 20 + f * 7460;
const barFrac = (lt) => { const s = (at, a, b) => lerp(a, b, MO.cubicOut(q01(lt, at, 0.7))); let f = 0; f = s(W('s4a', 'third') - 0.1, f, 1 / 3); f = s(W('s4a', 'forty') - 0.05, f, 0.417); f = s(W('s4a', 'sixty'), f, 0.67); f = s(W('s4b', 'whole'), f, 1); return f; };
function zoneF(c, cam, lt, o = {}) { const p = pieces(); const y0 = 3915, tS = W('s4a', 'chipped');
  const A = [200, y0], B = [8400, y0 + 12];
  VX.world(c, cam, () => { p.ms.at(520, 4900, -0.06).draw(c); p.hunch.at(2050, 4930, 0.03).draw(c); zeros(c, lt, p.Zt, { full: true, to: [2700, 4470] }); p.bar.draw(c);
    const f = barFrac(lt); if (f > 0) { c.save(); c.fillStyle = C.redFill; c.fillRect(BAR(0), 4010 - 22, BAR(f) - BAR(0), 70); c.fillStyle = C.red; c.fillRect(BAR(f) - 8, 4010 - 22, 8, 70); c.restore(); }
    VX.label(c, 'Zeros proved to be on the line', 330, 4120, { t: lt, at: W('s4a', 'more') - 0.2, size: 40 });
    const tip = VX.string(c, A, B, lt, tS, 99.4 - tS, { sag: 0.004, pins: false }); VX.pin(c, A[0], A[1]);
    const card = (pc, at, pen, hang) => { const s = lt < at + 0.62 ? VX.slide(lt, at) : {}; if (!s) return; pc.draw(c, s); if (lt >= at + 0.62 && pen) pc.local(c, pen); };
    card(p.lev, W('s4a', 'In') - 0.3, () => { VX.hl(c, p.lev.S(122, 295, 1065, 38), lt, W('s4a', 'a', 1) - 0.1, WE('s4a', 'third') + 0.2); const r = p.lev.S(310, 169, 194, 49); VX.circle(c, r.x + r.w * .6, r.y + r.h * .75, r.w * .55, r.h * .5, lt, W('s4a', 'nineteen') + 0.2, 0.6); });
    card(p.przz1, W('s4a', 'Nearly') - 0.1, () => {}); card(p.przz9, W('s4a', 'Nearly') + 0.15, () => { VX.hl(c, p.przz9.S(1574, 1234, 195, 41), lt, W('s4a', 'about'), W('s4a', 'forty') + 0.3); const r = p.przz9.S(231, 1335, 1537, 41); VX.underline(c, r.x + r.w * .12, r.y + r.h + 4, r.x + r.w * .62, lt, W('s4a', 'percent'), 0.6); });
    card(p.anth, W('s4a', 'Then') - 0.1, () => {});
    if (on(lt, W('s4a', 'Then') + 0.55)) VX.label(c, 'This August · an AI model', 5300, 4150, { t: lt, at: W('s4a', 'this'), size: 36, r: 0.012 });
    if (on(lt, W('s4a', 'nineteen'))) VX.label(c, '1974', 2450, 4190, { size: 54, r: -0.02 });
    card(p.cal, W('s4b', 'And') - 0.25, null); card(p.remark, W('s4b', 'And') - 0.05, () => { const k = p.remark.k.s; VX.hl(c, p.remark.S(338, 218, 746, 30), lt, W('s4b', 'the'), WE('s4b', 'thing')); VX.hl(c, p.remark.S(304, 246, 130, 30), lt, WE('s4b', 'thing'), WE('s4b', 'thing') + 0.3); });
    if (on(lt, W('s4a', 'day'))) { p.dcard.draw(c); p.dcard.local(c, () => VX.type(c, 'in a day and a half', 40, 92, { t: lt, at: W('s4a', 'day') , size: 54, font: VX.font('serifB', 54), rate: 22 })); }
    [[1 / 3, W('s4a', 'third'), p.lev.pt(300, 12)], [0.417, W('s4a', 'forty'), p.przz1.pt(100, 10)], [0.67, W('s4a', 'sixty'), p.anth.pt(200, 12)], [1, W('s4b', 'whole'), p.remark.pt(540, 10)]].forEach(([fr, at, a]) => { if (on(lt, at)) VX.string(c, a, [BAR(fr), 4060], lt, at, 0.45, { sag: 0.02 }); });
  });
  if (on(lt, W('s4a', 'third'))) lift(c, cam, 2.5, p.n13); if (on(lt, W('s4a', 'forty'))) lift(c, cam, 2.5, p.n42, () => { p.n42.draw(c); VX.label(c, 'about', p.n42.x - 250, p.n42.y - 150, { size: 30, r: -0.03 }); }); if (on(lt, W('s4a', 'sixty'))) lift(c, cam, 2.5, p.n67); if (on(lt, W('s4b', 'whole'))) lift(c, cam, 2.5, p.n100); }

// ------------------------------------------------------------------ shots
const WIDE_A = [-70, 30, 2540, 1429];
function sh01(c, s, lt) { const cam = VX.camera([-20, 10, 2200, 1238], [])(lt); VX.desk(c, cam); zoneA(c, cam, lt, { chapter: true }); }
function sh02(c, s, lt) { const p = pieces(), cam = VX.camera([20, 230, 700, 300], [{ at: W('s3a', 'seven') - 0.5, to: [250, 230, 760, 300], dur: 0.8, ease: 'find' }])(lt); VX.desk(c, cam); zoneA(c, cam, lt); }
function sh03(c, s, lt) { const p = pieces(), cam = VX.camera([190, -1240, 1900, 700], [])(lt); VX.desk(c, cam);
  VX.world(c, cam, () => { p.rows[0].at(1000, -1215, -0.02).draw(c); p.rows[1].at(1200, -565, 0.012).draw(c); p.gp7.draw(c);
    p.slips.forEach((sl, i) => { sl.draw(c); const ws = ['can', 'divide', 'evenly', 'evenly', 'except']; sl.local(c, () => { if (i < 5) slash(c, 16, sl.h - 22, sl.w - 16, 22, lt, i < 3 ? W('s3a', ws[i]) : WE('s3a', 'evenly') - 0.5 + (i - 3) * 0.28, 0.22, { lw: 7 }); else VX.circle(c, sl.w / 2, sl.h / 2, sl.w * .43, sl.h * .4, lt, W('s3a', i === 5 ? 'one' : 'themselves'), 0.6, { seed: i }); }); });
    handNote(c, 'never evenly', 1560, -905, 78, { t: lt, at: WE('s3a', 'evenly'), r: -0.03 }); });
  lift(c, cam, 3, p.n7); }
function sh04(c, s, lt) { const cam = VX.camera([20, 230, 1100, 300], [{ at: 10.42, to: WIDE_A, dur: 1.5, ease: 'pull', fill: 1 }])(lt); VX.desk(c, cam); zoneA(c, cam, lt); }
function sh05(c, s, lt) { const p = pieces(), cam = VX.camera(VX.frame(WIDE_A, { fill: 1 }), [{ at: 14.3, to: [60, 30, 1300, 520], dur: 1.3, ease: 'find' }])(lt); VX.desk(c, cam); zoneA(c, cam, lt); }
function sh06a(c, s, lt) { const cam = VX.camera([10, 250, 1240, 330], [])(lt); VX.desk(c, cam); zoneA(c, cam, lt); }
function sh06b(c, s, lt) { const cam = VX.camera([10, 250, 1240, 330], [{ at: 20.84, to: WIDE_A, dur: 1.2, ease: 'pull', fill: 1 }])(lt); VX.desk(c, cam); zoneA(c, cam, lt); }
const GR = () => pieces().G.rect();
const WIDE_C = [2520, 60, 2560, 1220];
function sh07(c, s, lt) { const cam = VX.camera(VX.frame(WIDE_C, { fill: 1 }), [])(lt); VX.desk(c, cam); zoneC(c, cam, lt, { name: 1e9, y1859: 1e9 }); }
function sh08(c, s, lt) { const p = pieces(), G = p.G, tgt = G.rect(G.X(52), G.Y(22), G.X(96) - G.X(52), G.Y(13) - G.Y(22));
  const cam = VX.camera(VX.frame(GR(), { fill: 0.98 }), [{ at: W('s3c', 'but') - 0.75, to: tgt, dur: 1.2, ease: 'find', fill: 0.92 }])(lt); VX.desk(c, cam);
  zoneC(c, cam, lt, { name: 1e9, y1859: 1e9, pen: () => G.local(c, () => { const t0 = W('s3c', 'never'); [[59, 61], [71.5, 73], [79.3, 83], [89.5, 97]].forEach(([a, b], i) => { const xm = (a + b) / 2, k = M.x.findIndex(v => v >= xm); VX.circle(c, G.X(xm), G.Y((M.pi[k] + M.R[k]) / 2), Math.max(26, (G.X(b) - G.X(a)) * .62), 30, lt, t0 + i * 0.3, 0.45, { seed: 20 + i }); }); handNote(c, 'never exactly', G.X(72), G.Y(14.3), 74, { t: lt, at: W('s3c', 'exactly'), r: -0.04 }); }) }); }
function sh09(c, s, lt) { const p = pieces(), cam = VX.camera(VX.frame(WIDE_C, { fill: 1 }), [{ at: 33.5, to: [4240, 40, 1300, 700], dur: 1.1, ease: 'find' }])(lt); VX.desk(c, cam); zoneC(c, cam, lt, { full: true, name: W('s3c', 'Bernhard') - 0.1, y1859: W('s3c', 'eighteen') }); }
function sh10(c, s, lt) { const p = pieces(), a = p.ms.rectS(700, 1650, 1250, 520), b = p.ms.rectS(900, 2330, 1250, 520), cam = VX.camera(VX.frame(a, { fill: 1 }), [{ at: 37.55, to: b, dur: 2.4, ease: 'find', fill: 1 }])(lt); VX.desk(c, cam);
  VX.world(c, cam, () => { p.ms.draw(c); p.ms.local(c, () => { const r = p.ms.S(1010, 2540, 760, 150); VX.circle(c, r.x + r.w / 2, r.y + r.h / 2, r.w * .56, r.h * .7, lt, W('s3c', 'zeros') - 0.1, 0.8); }); });
  VX.world(c, cam, () => VX.label(c, 'Riemann’s own draft', b[0] + 150, b[1] + 40, { t: lt, at: 37.7, size: 13 })); }
function sh11(c, s, lt) { const cam = VX.camera(VX.frame(GR(), { fill: 0.98 }), [{ at: W('s3c', 'exactly', 1) - 0.3, to: VX.frame(GR(), { fill: 1.12 }), ease: 'punch' }])(lt); VX.desk(c, cam); zoneC(c, cam, lt, { full: true, trace: true, name: 0 }); }
function sh12(c, s, lt) { const p = pieces(), cam = VX.camera([5090, 40, 1460, 560], [{ at: 44.5, to: [5090, 520, 1460, 640], dur: 2.3, ease: 'find', fill: 0.97 }])(lt); VX.desk(c, cam); zoneC(c, cam, lt, { full: true, trace: true, strips: 44.5, slide: true });
  VX.world(c, cam, () => p.strips.forEach((sp, i) => { if (on(lt, 45.0 + i * 0.42)) VX.pin(c, sp.pt(sp.w - 26, 28)[0], sp.pt(sp.w - 26, 28)[1]); }));
  VX.world(c, cam, () => VX.label(c, 'one zero · one wave', 5200, 560, { t: lt, at: 45.5, size: 40, r: -0.015 })); }
function sh13(c, s, lt) { const p = pieces(), cam = VX.camera(VX.frame([5090, 520, 1460, 640], { fill: 0.97 }), [{ at: 47.52, to: [3560, 20, 2960, 1665], dur: 1.3, ease: 'pull', fill: 1 }])(lt); VX.desk(c, cam); zoneC(c, cam, lt, { full: true, trace: true, strips: 40 });
  VX.world(c, cam, () => p.strips.forEach((sp, i) => VX.string(c, sp.pt(26, 84), p.G.pt(p.G.w - 40, 200 + i * 150), lt, W('s3c', 'they') - 0.2 + i * 0.1, 0.6, { sag: 0.03 }))); }
function sh14a(c, s, lt) { const p = pieces(), cam = VX.camera([2540, 1600, 2440, 720], [])(lt); VX.desk(c, cam); zoneD(c, cam, lt); }
function sh14b(c, s, lt) { const p = pieces(), cam = VX.camera(VX.frame([2640, 1640, 2720, 1250], { fill: 1 }), [])(lt); VX.desk(c, cam); zoneD(c, cam, lt); }
function sh15(c, s, lt) { const p = pieces(), G = p.G, t0 = W('s3d', 'the') - 0.2, t1 = WE('s3d', 'staircase'), f = (v) => G.rect(G.X(v), G.Y(M.R[M.x.findIndex(z => z >= v + 14)] + 5), G.X(28) - G.X(0), 330);
  const cam = VX.camera(VX.frame(f(4), { fill: 1 }), [{ at: t0, to: f(72), dur: t1 - t0, ease: 'find', fill: 1 }])(lt); VX.desk(c, cam);
  zoneC(c, cam, lt, { full: true, pen: () => G.local(c, () => { c.save(); c.globalCompositeOperation = 'multiply'; VX.plot(c, p.smooth, q01(lt, t0, t1 - t0), { col: 'rgba(218,207,8,.75)', lw: 62 }); c.restore(); }) }); }
function sh16(c, s, lt) { const p = pieces(), cam = VX.camera(VX.frame(GR(), { fill: 1 }), [{ at: 59.92, to: [1150, -20, 5350, 3009], dur: 1.6, ease: 'pull', fill: 1 }])(lt); VX.desk(c, cam);
  zoneA(c, cam, 23.5); zoneD(c, cam, lt, { full: true }); zoneC(c, cam, lt, { full: true, trace: true, strips: 40 });
  VX.world(c, cam, () => { VX.string(c, [2200, 700], p.G.pt(60, 500), lt, 60.6, 0.6); VX.string(c, p.G.pt(900, 960), p.Z.pt(700, 40), lt, 60.9, 0.6); VX.string(c, p.hunch.pt(1500, 200), p.Z.pt(60, 200), lt, 61.2, 0.5); });
  VX.world(c, cam, () => { p.rhs.draw(c); VX.label(c, 'The Riemann', 1330, 2180, { t: lt, at: W('s3d', 'orderly') - 0.3, size: 120, r: -0.02 }); VX.label(c, 'hypothesis', 1335, 2380, { t: lt, at: W('s3d', 'orderly') + 0.5, size: 120, r: -0.02 }); }); }
function sh17(c, s, lt) { const p = pieces(), cam = VX.camera([60, 2760, 1500, 700], [{ at: W('s3e', 'Clay') - 0.2, to: [1400, 2740, 1760, 1010], dur: 1.0, ease: 'find', fill: 1 }])(lt); VX.desk(c, cam); zoneE(c, cam, lt);
  VX.world(c, cam, () => { const r = p.clayRH.S(626, 921, 1072, 125); p.clayRH.local(c, () => VX.underline(c, r.x, r.y + r.h + 10, r.x + r.w, lt, 63.4, 0.6)); handNote(c, 'unproved', p.clayRH.pt(r.x + r.w + 30, r.y + 90)[0], p.clayRH.pt(0, r.y + 90)[1], 96, { t: lt, at: W('s3e', 'prove'), r: -0.05 }); }); }
function sh18a(c, s, lt) { const p = pieces(), f = (i) => { const a = p.feed.pt(-40, i * 34), b = p.feed.pt(680, i * 34); return [a[0] - 60, Math.min(a[1], b[1]), 860, 480]; }, cam = VX.camera(VX.frame(f(0), { fill: 1 }), [{ at: 68.5, to: f(13), dur: 1.7, ease: 'find', fill: 1 }])(lt); VX.desk(c, cam); zoneE(c, cam, lt, { no12: true }); }
function sh18b(c, s, lt) { const cam = VX.camera(VX.frame([4330, 2700, 2100, 1050], { fill: 1 }), [])(lt); VX.desk(c, cam); zoneE(c, cam, lt); }
function sh19(c, s, lt) { const cam = VX.camera(VX.frame([4330, 2700, 2100, 1050], { fill: 1 }), [{ at: 72.62, to: [3700, 2590, 2800, 1575], dur: 1.1, ease: 'pull', fill: 1 }])(lt); VX.desk(c, cam); zoneE(c, cam, lt, { strike: true }); }
function sh20(c, s, lt) { const p = pieces(), cam = VX.camera([3900, 1800, 1900, 1000], [{ at: W('s3e', 'infinitely') - 0.3, to: [4750, 1700, 2400, 1250], dur: 1.6, ease: 'pull', fill: 1 }])(lt); VX.desk(c, cam); zoneD(c, cam, lt, { full: true, proof: true }); }
const TL = (x, w = 2300) => [x - w / 2, 3850, w, w * 0.5625];
function tlShot(start, moves) { return (c, s, lt) => { const cam = VX.camera(VX.frame(start, { fill: 1 }), moves.map(m => ({ fill: 1, ...m })))(lt); VX.desk(c, cam); zoneF(c, cam, lt); }; }
const sh21 = tlShot(TL(1230, 2700), [{ at: W('s4a', 'proving') - 0.2, to: TL(1900, 2600), dur: 2.6, ease: 'find' }]);
const sh22 = tlShot(TL(1900, 2600), [{ at: 86.4, to: TL(2950, 1800), dur: 0.9, ease: 'find' }]);
const sh23 = tlShot(TL(2950, 1800), [{ at: 89.25, to: TL(4150, 1900), dur: 1.2, ease: 'pull' }]);
const sh24a = tlShot(TL(4150, 1900), [{ at: 93.35, to: TL(5600, 1900), dur: 1.2, ease: 'pull' }]);
const sh24b = tlShot(TL(5600, 1900), [{ at: W('s4a', 'sixty') - 0.05, to: [4480, 4330, 1500, 844], ease: 'punch' }]);
const sh25 = tlShot(TL(7200, 1700), [{ at: W('s4b', 'the') - 0.1, to: TL(7000, 2450), dur: 1.0, ease: 'pull' }]);
})();

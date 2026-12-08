(() => {
const W = 1920, H = 1080, ID = { x: 960, y: 540, z: 1 };
const x = new XMLHttpRequest(); x.open('GET', 'films/_kit/assets/math.json', false); x.send(); const M = JSON.parse(x.responseText);
const F = 'found/';
VX.chunk('_frames', { range: { start: 0, end: 140 },
  assets: ['tao-freeze.jpg', 'alpoge-remark.pdf.png', 'leanstatement.jpg', 'riemann.jpg', 'robot.jpg', 'fed.jpg', 'drug.jpg', 'metaculus.png', 'waterloo.jpg', F + 's3c-riemann1859-werke-p139.jpg', F + 's3c-riemann1859-draft-f19r.jpg', F + 's3c-riemann1859-werke-p136-title.jpg', F + 's7d-rand-driving-to-safety.png', F + 's5b-mathlib-riemannhypothesis-page.png', F + 's7c-goldberg-scirobotics-p1.png'],
  stills: [[1, 0], [1, 60], [2, 100], [2, 112]],
  shots: [sf1, sf2, sf3, sf4, a1, a2, a3, b1, b2, b3, c1, c2, c3].map((draw, i) => ({ from: i * 10, draw })),
});
const P = {}; const mk = (k, f) => P[k] || (P[k] = f());
const world = (c, cam, fn) => { VX.desk(c, cam); VX.world(c, cam, fn); };
const cap = (c, s, x, y, o = {}) => VX.type(c, s.toUpperCase(), x, y, { font: VX.font('cap', o.size || 20), size: o.size || 20, col: o.col || 'rgba(29,26,22,.75)', track: 2, align: o.align });

// ============================================================ STYLE FRAME 1 · problem: staircase on graph paper over Riemann's page
function sf1(c) {
  const page = mk('rp', () => VX.doc({ key: 'rp', src: F + 's3c-riemann1859-werke-p139.jpg', x: 420, y: 560, w: 760, r: -0.045, res: 2, tint: '#EFE6D2' }));
  const draft = mk('rd', () => VX.doc({ key: 'rd', src: F + 's3c-riemann1859-draft-f19r.jpg', crop: [150, 150, 2250, 3600], x: 1650, y: 500, w: 640, r: 0.07, res: 2, tint: '#EDE4D2' }));
  const por = mk('rpor', () => VX.print({ key: 'rpor', src: 'riemann.jpg', crop: [150, 40, 620, 760], x: 1700, y: 330, w: 320, r: 0.05, cell: 4 }));
  const G = mk('g', () => VX.graph({ key: 'g', x: 1010, y: 520, w: 1130, h: 760, r: 0.012, dom: [0, 100], rng: [0, 27], m: [86, 50, 50, 78], cell: 22, paint: (g, w, h) => {
    const X = v => 86 + v / 100 * (w - 136), Y = v => h - 78 - v / 27 * (h - 128);
    g.strokeStyle = VX.C.ink; g.lineWidth = 2.2; g.beginPath(); g.moveTo(X(0), Y(27)); g.lineTo(X(0), Y(0)); g.lineTo(X(100), Y(0)); g.stroke();
    g.fillStyle = VX.C.ink; g.font = VX.font('cap', 21); g.textAlign = 'center';
    for (const v of [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]) { g.fillRect(X(v) - 1, Y(0), 2, 9); g.fillText(v, X(v), Y(0) + 32); }
    g.textAlign = 'right'; for (const v of [5, 10, 15, 20, 25]) { g.fillRect(X(0) - 9, Y(v) - 1, 9, 2); g.fillText(v, X(0) - 15, Y(v) + 7); }
    g.textAlign = 'left'; g.letterSpacing = '2px'; g.fillText('PRIMES UP TO  x', X(0) + 14, Y(27) + 10); g.textAlign = 'right'; g.fillText('x', X(100) + 30, Y(0) + 6); } }));
  const xs = M.x.filter(v => v <= 100), n = xs.length;
  const stairs = mk('st', () => VX.stairs(xs, M.pi.slice(0, n), G.X, G.Y));
  const curve = mk('cv', () => xs.map((v, i) => [G.X(v), G.Y(M.R[i])]).filter((p, i) => i % 6 === 0 && xs[i] >= 2));
  const tr = mk('tr', () => VX.tracing({ key: 'tr', x: 1335, y: 775, w: 500, h: 270, r: -0.03, paint: (g, w, h) => {
    g.strokeStyle = 'rgba(29,26,22,.5)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(20, h / 2); g.lineTo(w - 20, h / 2); g.stroke();
    g.strokeStyle = VX.C.ink; g.lineWidth = 3; g.lineJoin = 'round'; g.beginPath(); const u = M.u, wv = M.waves_lnx['1']; u.forEach((v, i) => { const px = 24 + (v - u[0]) / (u[u.length - 1] - u[0]) * (w - 48), py = h / 2 + 20 - wv[i] * 110; i ? g.lineTo(px, py) : g.moveTo(px, py); }); g.stroke();
    g.fillStyle = VX.C.ink; g.font = VX.font('cap', 20); g.letterSpacing = '2px'; g.fillText('ZERO No. 1', 26, 40); g.font = VX.font('serif', 20); g.letterSpacing = '0px'; g.fillText('½ + 14.134725 i', 26, 70); } }));
  const cam = { x: 990, y: 540, z: 1.0 };
  world(c, cam, () => {
    draft.draw(c); page.draw(c); G.draw(c);
    G.local(c, () => { VX.plot(c, curve, 1, { col: VX.C.ink, lw: 2.6 }); VX.plot(c, stairs, 1, { lw: 4.6 });
      VX.circle(c, G.X(100) - 4, G.Y(25), 44, 36, null, 0, 1, { seed: 6 });
      c.font = VX.font('hand', 44); c.fillStyle = VX.C.redHi; c.fillText('25 primes up to 100', G.X(100) - 400, G.Y(25) - 30);
      c.font = VX.font('hand', 36); c.fillStyle = VX.C.ink; c.fillText("Riemann's smooth curve", G.X(13), G.Y(2.6)); });
    tr.draw(c); por.draw(c);
    VX.label(c, 'Bernhard Riemann', 1440, 590, { r: 0.05 });
    VX.string(c, por.pt(150, 372), tr.pt(430, 26), null, 0, 1, { sag: 0.04 });
    page.local(c, () => { const r = { x: 96, y: 365, w: 520, h: 30 }; VX.hl(c, r, 1, 0, 1); });
  });
  VX.layer(c, cam, 3, () => { mk('n1859', () => VX.cutNumerals({ key: 'n1859', text: '1859', x: 300, y: 128, size: 150, r: -0.05, seed: 9, style: 'mix' })).draw(c); });
}

// ============================================================ STYLE FRAME 2 · checker: seventeen million lines
const feedRows = (seed, ticksUpTo) => { const R = U.rng(seed), rows = []; for (let i = 0; i < 400; i++) { const ind = [0, 0, 1, 1, 2, 3][(R() * 6) | 0], segs = []; let xx = 0; const n = 2 + ((R() * 5) | 0); for (let k = 0; k < n; k++) { const l = 18 + R() * 90; segs.push([xx, l]); xx += l + 9; } rows.push({ ind, segs, blank: R() < 0.08 }); } return rows; };
function sf2(c) {
  const cam = { x: 960, y: 540, z: 1 };
  const st = mk('ls', () => VX.doc({ key: 'ls', src: 'leanstatement.jpg', crop: [0, 380, 1520, 1020], x: 470, y: 330, w: 900, r: -0.035, res: 2 }));
  const repo = mk('repo', () => VX.doc({ key: 'repo', src: F + 's5b-mathlib-riemannhypothesis-page.png', crop: [900, 0, 2500, 1800], x: 1570, y: 250, w: 760, r: 0.06, res: 2 }));
  const f1 = mk('f1', () => VX.feed({ key: 'f1', x: 1120, y: -260, w: 470, r: 0.42 })), f2 = mk('f2', () => VX.feed({ key: 'f2', x: 1750, y: 120, w: 470, r: 0.2 }));
  const rows = mk('rows', () => feedRows(5));
  const rowFn = (upto, lineNo0) => (g, i, y, rh) => { const r = rows[i % rows.length]; g.fillStyle = 'rgba(29,26,22,.42)'; g.font = VX.font('cap', 12); g.textAlign = 'right'; g.fillText(VX.fmt(lineNo0 + i), 92, y + rh - 6); g.textAlign = 'left';
    if (!r.blank) { g.fillStyle = 'rgba(29,26,22,.62)'; for (const [sx, l] of r.segs) { const px = 108 + r.ind * 18 + sx; if (px + l < 400) g.fillRect(px, y + 7, l, 6.5); } }
    if (i < upto) VX.tick(g, 420, y + rh / 2, 13, null, 0, { lw: 3.2 }); };
  world(c, cam, () => {
    repo.draw(c); f2.drawLen(c, 1500, rowFn(26, 17374100)); st.draw(c);
    st.local(c, () => { const r = st.S(432, 940, 366, 44); VX.hl(c, r, 1, 0, 1); });
    f1.drawLen(c, 1900, rowFn(54, 17374150));
    VX.label(c, 'Lean checked every line', 150, 858, { r: -0.02, size: 40 });
  });
  VX.layer(c, cam, 3, () => { const n = mk('n17', () => VX.cutNumerals({ key: 'n17', text: '17,374,215', x: 700, y: 690, size: 190, r: -0.03, seed: 12 })); n.draw(c);
    VX.label(c, 'lines of Lean', 150, 548, { r: -0.03, size: 34 });
    VX.stamp(c, 'checked', 1500, 800, { size: 66, r: -0.11 }); });
}

// ============================================================ STYLE FRAME 3 · realworld: every try costs something
const tag = (key, x, y, r, l1, l2) => mk(key, () => VX.sheet({ key, x, y, w: 120 + l2.length * 34, h: 150, r, tint: '#D9C7A6', paint: (g, w, h) => { g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(0, 0); g.lineTo(46, 0); g.lineTo(0, 46); g.fill(); g.beginPath(); g.moveTo(0, h); g.lineTo(46, h); g.lineTo(0, h - 46); g.fill(); g.beginPath(); g.arc(40, h / 2, 11, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over';
  g.strokeStyle = 'rgba(29,26,22,.5)'; g.lineWidth = 2.5; g.beginPath(); g.arc(40, h / 2, 16, 0, 7); g.stroke();
  g.fillStyle = VX.C.ink; g.font = VX.font('cap', 19); g.letterSpacing = '2.5px'; g.fillText(l1, 76, 48); g.letterSpacing = '1px'; g.font = VX.font('num', 62); g.fillText(l2, 74, 116); } }));
function sf3(c) {
  const cam = ID;
  const rob = mk('rob', () => VX.print({ key: 'rob', src: 'robot.jpg', x: 400, y: 380, w: 660, r: -0.04, contrast: 1.05, cell: 4 }));
  const car = mk('car', () => VX.doc({ key: 'car', src: F + 's7d-rand-driving-to-safety.png', crop: [0, 250, 3600, 2500], x: 1010, y: 300, w: 640, r: 0.03, res: 2 }));
  const fed = mk('fed', () => VX.print({ key: 'fed', src: 'fed.jpg', crop: [200, 150, 1520, 1100], x: 1560, y: 400, w: 600, r: 0.05, cell: 4 }));
  const gold = mk('gold', () => VX.doc({ key: 'gold', src: F + 's7c-goldberg-scirobotics-p1.png', crop: [300, 250, 1500, 900], x: 350, y: 880, w: 640, r: 0.05, res: 2, torn: true }));
  const t1 = tag('tg1', 560, 640, 0.07, 'ONE TRY COSTS', 'REAL HOURS'), t2 = tag('tg2', 1150, 590, -0.06, 'ONE TRY COSTS', 'REAL MILES'), t3 = tag('tg3', 1660, 700, 0.05, 'ONE TRY COSTS', 'YEARS');
  const free = mk('free', () => VX.card({ key: 'free', x: 1010, y: 770, w: 430, h: 150, r: -0.04 }));
  world(c, cam, () => {
    gold.draw(c); car.draw(c); rob.draw(c); fed.draw(c); free.draw(c);
    free.local(c, () => { VX.type(c, 'In math, tries are', 28, 42, { size: 26 }); VX.type(c, 'nearly free.', 28, 112, { size: 44, font: VX.font('serifB', 44) }); });
    VX.label(c, 'Robots', rob.pt(0, 0)[0] + 30, rob.rect()[1] + rob.h - 30, { r: -0.04 }); VX.label(c, 'Self-driving cars', 720, 470, { r: 0.03 }); VX.label(c, 'Economic policy', 1400, 230, { r: 0.05 });
    for (const [t, a] of [[t1, rob.pt(590, 40)], [t2, car.pt(560, 60)], [t3, fed.pt(560, 60)]]) { VX.string(c, a, t.pt(40, 75), null, 0, 1, { sag: 0.12, lw: 3 }); }
  });
  VX.layer(c, cam, 2, () => { t1.draw(c); t2.draw(c); t3.draw(c); for (const t of [t1, t2, t3]) VX.pin(c, ...t.pt(40, 75)); });
  VX.layer(c, cam, 3, () => { VX.label(c, 'Every try costs something', 760, 884, { size: 54, r: -0.015 }); VX.underline(c, 770, 938, 1760, null, 0, 1, { lw: 7 }); });
}

// ============================================================ STYLE FRAME 4 · next: who's going to build yours?
function sf4(c) {
  const cam = ID;
  const under = mk('u4', () => VX.doc({ key: 'u4', src: 'waterloo.jpg', x: 1500, y: 150, w: 900, r: 0.04, res: 2 })), under2 = mk('u42', () => VX.doc({ key: 'u42', src: F + 's7c-goldberg-scirobotics-p1.png', crop: [300, 250, 1500, 1500], x: 1040, y: 560, w: 620, r: -0.06, res: 2 }));
  const lean = mk('ls4', () => VX.doc({ key: 'ls4', src: 'leanstatement.jpg', crop: [0, 380, 1520, 760], x: 330, y: 250, w: 620, r: -0.04, res: 2 }));
  const fields = [['Medicine', 'drug.jpg', [0, 250, 1157, 900], 860, -0.035], ['Robots', 'robot.jpg', [150, 50, 1100, 880], 1270, 0.04], ['The economy', 'fed.jpg', [300, 250, 1300, 1000], 1680, -0.025]];
  const pr = fields.map(([n, src, crop, x, r], i) => mk('f4' + i, () => VX.print({ key: 'f4' + i, src, crop, x, y: 270 + (i % 2) * 36, w: 420, r, cell: 3.6, contrast: 1.1 })));
  const cards = fields.map(([n, , , x, r], i) => mk('c4' + i, () => VX.card({ key: 'c4' + i, x: x + 16, y: 640 + (i % 2) * 24, w: 370, h: 220, r: -r * 1.5 })));
  const mcard = mk('c4m', () => VX.card({ key: 'c4m', x: 350, y: 640, w: 370, h: 220, r: 0.035 }));
  const strip = mk('bk4', () => VX.sheet({ key: 'bk4', x: 985, y: 868, w: 1640, h: 150, r: -0.012, torn: 3, paint: (g, w, h) => { g.font = VX.font('label', 84); g.letterSpacing = '1px'; g.fillStyle = VX.C.ink; g.fillText("WHO'S GOING TO BUILD YOURS?", 52, 106); } }));
  world(c, cam, () => {
    under.draw(c); under2.draw(c); lean.draw(c); pr.forEach(p => p.draw(c)); mcard.draw(c); cards.forEach(p => p.draw(c));
    mcard.local(c, () => { cap(c, 'Scorekeeper', 22, 38); VX.type(c, 'Lean', 24, 132, { size: 72, font: VX.font('serifB', 72) }); VX.tick(c, 286, 118, 66, null, 0); });
    cards.forEach((cd, i) => cd.local(c, () => { cap(c, 'Scorekeeper', 22, 38); c.strokeStyle = 'rgba(29,26,22,.6)'; c.lineWidth = 2; c.setLineDash([9, 8]); c.beginPath(); c.moveTo(26, 140); c.lineTo(250, 140); c.stroke(); c.setLineDash([]);
      c.font = VX.font('hand', 150); c.fillStyle = VX.C.redHi; c.fillText('?', 268 + i * 4, 172); }));
    VX.label(c, 'Math', 60, 452, { r: -0.04 }); fields.forEach(([n, , , x], i) => VX.label(c, n, x - 200, 462 + (i % 2) * 36, { r: pr[i].r }));
    let a = mcard.pt(356, 50); cards.forEach((cd) => { const b = cd.pt(14, 50); VX.string(c, a, b, null, 0, 1, { sag: 0.12, lw: 3 }); a = cd.pt(356, 54); });
    strip.draw(c); strip.local(c, () => { c.font = VX.font('label', 84); c.letterSpacing = '1px'; const w0 = c.measureText("WHO'S GOING TO BUILD ").width, w1 = c.measureText('YOURS?').width; VX.hl(c, { x: 52 + w0 - 4, y: 30, w: w1 + 4, h: 92 }, 1, 0, 1); });
    VX.stamp(c, 'checked', 500, 408, { size: 46, r: -0.12 });
  });
}

// ============================================================ HOOK shared
const TAO = (filmT, n) => VX.frameN(n, n === 1 ? (filmT < 1 ? 0 : 60) : 112);
const note = (key, x, y, w, r) => mk(key, () => VX.doc({ key, src: 'alpoge-remark.pdf.png', crop: [250, 60, 890, 420], x, y, w, r, torn: true, res: 3 }));
const noteMark = (c, n) => n.local(c, () => { const l = n.S(338, 218, 588, 30); VX.hl(c, l, 1, 0, 1); const pr = n.S(868, 220, 58, 28); VX.circle(c, pr.x + pr.w / 2, pr.y + pr.h / 2, pr.w * 0.74, pr.h * 0.95, null, 0, 1); });
const DAYS = (() => { const o = [], wd = ['THU', 'FRI', 'SAT', 'SUN', 'MON', 'TUE', 'WED']; for (let i = 0; i <= 36; i++) { const d = 15 + i; o.push({ mon: d <= 31 ? 'OCT' : 'NOV', day: d <= 31 ? d : d - 31, wd: wd[i % 7] }); } return o; })();
const calStrip = (key, x, y, cw, r, per = 37) => mk(key, () => { const R = U.rng(8), rows = Math.ceil(37 / per), ch = cw * 1.18; return VX.sheet({ key, x, y, w: per * cw * 0.82 + cw * 0.3, h: rows * ch * 0.9 + 26, r, tint: 'rgba(0,0,0,0)', wash: false, paint: (g) => { DAYS.forEach((d, i) => { const px = (i % per) * cw * 0.82 + cw / 2 + 6, py = Math.floor(i / per) * ch * 0.9 + ch / 2 + 8 + (R() - .5) * 9, last = i === 36, first = i === 0;
    g.save(); g.translate(px, py); g.rotate((R() - .5) * 0.1); g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = 5; g.shadowOffsetX = 2; g.shadowOffsetY = 3; g.fillStyle = ['#EEEDED', '#E6E2DA', '#E0DCDA'][i % 3]; g.fillRect(-cw / 2, -ch / 2, cw, ch); g.shadowColor = 'transparent';
    g.fillStyle = first || last ? VX.C.redFill : '#1D1A16'; g.fillRect(-cw / 2, -ch / 2, cw, ch * 0.24); g.fillStyle = '#EEEDED'; g.font = VX.font('cap', cw * 0.2); g.textAlign = 'center'; g.letterSpacing = '1px'; g.fillText(d.mon, 0, -ch / 2 + ch * 0.185); g.letterSpacing = '0px';
    g.fillStyle = VX.C.ink; g.font = VX.font('num', cw * 0.66); g.fillText(d.day, 0, ch * 0.4); g.restore(); }); } }); });

// ============================================================ DIRECTION A · "The freeze becomes evidence": full-frame clip -> print on the desk -> calendar + string
function a1(c) { VX.clipFull(c, 1, 0, {}); VX.label(c, 'Terence Tao · Numberphile, Oct 2026', 110, 880, { size: 38 }); }
function a2(c) { const cam = ID;
  const tao = mk('a_tao', () => VX.print({ key: 'a_tao', src: 'tao-freeze.jpg', x: 800, y: 520, w: 1380, r: -0.018, cell: 6 })), meta = mk('a_meta', () => VX.doc({ key: 'a_meta', src: 'metaculus.png', x: 1640, y: 220, w: 560, r: 0.06 }));
  world(c, cam, () => { meta.draw(c); tao.draw(c); VX.label(c, 'Terence Tao', 170, 846, { size: 44, r: -0.018 }); cap(c, 'Numberphile · Oct 15, 2026', 176, 800 + 100, { col: 'rgba(238,237,237,.75)', size: 22 }); });
  VX.layer(c, cam, 3, () => { const n = mk('a_2050', () => VX.cutNumerals({ key: 'a_2050', text: '2050', x: 1490, y: 720, size: 250, r: 0.05, seed: 21 })); n.draw(c); VX.circle(c, 1490, 716, 330, 190, null, 0, 1, { lw: 8, seed: 3 }); c.font = VX.font('hand', 54); c.fillStyle = VX.C.redHi; c.fillText('"or so"', 1640, 560); }); }
function a3(c) { const cam = { x: 1010, y: 540, z: 1 };
  const tao = mk('a3_tao', () => VX.print({ key: 'a3_tao', src: 'tao-freeze.jpg', crop: [480, 0, 1000, 1000], x: 270, y: 330, w: 470, r: -0.05, cell: 3.6 })), n2050 = mk('a3_2050', () => VX.cutNumerals({ key: 'a3_2050', text: '2050', x: 300, y: 690, size: 120, r: 0.04, seed: 21 }));
  const cal = calStrip('a3_cal', 1290, 240, 86, -0.015, 19), nt = note('a3_note', 1250, 730, 980, 0.02);
  world(c, cam, () => { tao.draw(c); cal.draw(c); nt.draw(c); noteMark(c, nt);
    VX.string(c, n2050.pt(360, 60), cal.pt(60, 60), null, 0, 1, { sag: -0.05 }); VX.string(c, cal.pt(cal.w - 150, cal.h - 20), nt.pt(668, 172), null, 0, 1, { sag: 0.05 });
    VX.label(c, 'Nov 20, 2026', nt.pt(600, -30)[0], nt.pt(600, -30)[1], { r: 0.02 }); });
  VX.layer(c, cam, 2, () => { n2050.draw(c); mk('a3_36', () => VX.cutNumerals({ key: 'a3_36', text: '36 DAYS', x: 1030, y: 470, size: 140, r: -0.035, seed: 4, style: 'mix' })).draw(c); }); }

// ============================================================ DIRECTION B · "The timeline": the clip plays in a print at the left end of a long red timeline that runs to 2050
const TL = { y: 800, x0: 250, x1: 4300 };                    // world x for 2026 ... 2050
const yearX = (yr) => TL.x0 + (yr - 2026) / 24 * (TL.x1 - TL.x0);
const bDesk = (c, cam, filmT, clipN, upto) => { world(c, cam, () => {
    const meta = mk('b_meta', () => VX.doc({ key: 'b_meta', src: 'metaculus.png', x: 2500, y: 420, w: 760, r: -0.04 })), rp = mk('b_rp', () => VX.doc({ key: 'b_rp', src: F + 's3c-riemann1859-werke-p136-title.jpg', crop: [0, 500, 1560, 1700], x: 1500, y: 330, w: 560, r: 0.06, tint: '#EFE6D2' }));
    const por = mk('b_por', () => VX.print({ key: 'b_por', src: 'riemann.jpg', crop: [150, 40, 620, 760], x: 1900, y: 330, w: 280, r: -0.05, cell: 4 }));
    rp.draw(c); por.draw(c); meta.draw(c);
    c.fillStyle = 'rgba(238,237,237,.5)'; c.font = VX.font('num', 54); c.textAlign = 'center'; for (let yr = 2026; yr <= 2050; yr += 2) { c.fillStyle = yr === 2026 || yr === 2050 ? '#EEEDED' : 'rgba(238,237,237,.42)'; c.fillRect(yearX(yr) - 1.5, TL.y - 26, 3, 52); c.fillText(yr, yearX(yr), TL.y + 96); } c.textAlign = 'left';
    VX.string(c, [TL.x0, TL.y], [upto, TL.y], null, 0, 1, { sag: 0.004, lw: 5 });
    VX.clipPrint(c, clipN, filmT, { x: 640, y: 400, w: 1000, r: -0.02, color: true, frame: TAO(filmT, clipN) });
    VX.label(c, 'Terence Tao', 170, 706, { size: 40, r: -0.02 });
  }); };
function b1(c) { bDesk(c, { x: 980, y: 520, z: 1 }, 0, 1, TL.x0 + 30); }
function b2(c) { const cam = { x: 3650, y: 560, z: 1 }; bDesk(c, cam, 9, 2, TL.x1);
  VX.world(c, cam, () => { const cd = mk('b_card', () => VX.card({ key: 'b_card', x: 3300, y: 380, w: 620, h: 250, r: -0.03 })); cd.draw(c); cd.local(c, () => { cap(c, 'Tao, Oct 2026', 26, 38); VX.type(c, 'Real progress,\nhumans and AI together:', 26, 104, { size: 32 }); });
    const pr = mk('b_tao2', () => VX.print({ key: 'b_tao2', src: 'tao-freeze.jpg', crop: [520, 40, 900, 900], x: 2960, y: 500, w: 420, r: 0.05 })); pr.draw(c); });
  VX.layer(c, cam, 3, () => { mk('b_2050', () => VX.cutNumerals({ key: 'b_2050', text: '2050', x: 4010, y: 500, size: 300, r: -0.03, seed: 21 })).draw(c); }); VX.world(c, cam, () => VX.circle(c, yearX(2050), TL.y + 76, 110, 60, null, 0, 1)); }
function b3(c) { const cam = { x: 1010, y: 560, z: 1 }; bDesk(c, cam, 9, 2, TL.x1);
  VX.world(c, cam, () => { const nt = note('b_note', 1330, 420, 940, 0.025); nt.draw(c); noteMark(c, nt); const x36 = yearX(2026 + (36 + 288) / 365);
    c.fillStyle = VX.C.redHi; c.fillRect(x36 - 3, TL.y - 60, 6, 120); VX.pin(c, x36, TL.y - 60); VX.string(c, [x36, TL.y - 60], nt.pt(300, 230), null, 0, 1, { sag: -0.03, pins: false });
    c.font = VX.font('hand', 50); c.fillStyle = VX.C.redHi; c.fillText('here', x36 + 22, TL.y - 26); });
  VX.layer(c, cam, 3, () => mk('b_36', () => VX.cutNumerals({ key: 'b_36', text: '36 DAYS', x: 1500, y: 668, size: 124, r: -0.03, seed: 4, style: 'mix' })).draw(c)); }

// ============================================================ DIRECTION C · "The wager": extreme close-ups; a prediction slip vs. the calendar
function c1(c) { const cam = { x: 960, y: 540, z: 1 }; world(c, cam, () => { VX.clipPrint(c, 1, 0, { x: 960, y: 500, w: 1760, r: 0.012, frame: TAO(0, 1), crop: [260, 60, 1400, 760] });
    const slip = mk('c_slip', () => VX.sheet({ key: 'c_slip', x: 560, y: 900, w: 820, h: 120, r: -0.025, torn: 2.5, paint: (g) => { g.fillStyle = VX.C.ink; g.font = VX.font('serif', 44); g.fillText('The Riemann hypothesis', 34, 76); } })); slip.draw(c); slip.local(c, () => VX.underline(c, 34, 92, 640, null, 0, 1));
    VX.label(c, 'Terence Tao', 1340, 150, { size: 44, r: 0.012 }); }); }
function c2(c) { const cam = ID; world(c, cam, () => { VX.clipPrint(c, 2, 9, { x: 640, y: 500, w: 1560, r: -0.03, frame: TAO(9, 2), crop: [660, 60, 1000, 640] }); });
  VX.layer(c, cam, 3, () => { mk('c_2050', () => VX.cutNumerals({ key: 'c_2050', text: '2050', x: 1420, y: 700, size: 320, r: 0.03, seed: 21, style: 'mix' })).draw(c);
    VX.label(c, 'Real progress by', 1040, 452, { size: 46, r: 0.03 }); c.font = VX.font('hand', 78); c.fillStyle = VX.C.redHi; c.fillText('"or so"', 1620, 900); }); }
function c3(c) { const nt = mk('c_note', () => VX.doc({ key: 'c_note', src: 'alpoge-remark.pdf.png', crop: [250, 60, 890, 420], x: 1000, y: 560, w: 1000, r: -0.012, torn: true, res: 4.5 })); const cam = VX.frame(nt.rectS(250, 150, 890, 260), { fill: 0.95 });
  const draw = (c) => { nt.draw(c); noteMark(c, nt); };
  world(c, cam, () => { const cal = calStrip('c_cal', 1000, 330, 42, 0.01, 37); cal.draw(c); draw(c); });
  VX.layer(c, cam, 3, () => { const p = nt.S(868, 220, 58, 28), w = nt.pt(p.x + 30, p.y + 14); VX.magnifier(c, w[0], w[1], 100, 1.8, draw, { handle: 0.8 });
    mk('c_36', () => VX.cutNumerals({ key: 'c_36', text: '36 DAYS LATER', x: 1000, y: 742, size: 62, r: -0.025, seed: 4, style: 'mix' })).draw(c); }); }
})();

// realworld chapter (film 222.368–300.138). 22 shots, see realworld/镜头表.md. Every frame is a pure function of lt.
(() => {
const IMG = (n) => 'films/realworld/img/' + n + '.png';
const OFF = { kt: [650, 120], ks: [640, 200], gt: [950, 300], gs: [1000, 20], gbT: [760, 690], gbA: [760, 4440], gbQ: [760, 2780], sci: [100, 1260], nprH: [780, 460], nprT: [780, 2180], nprT2: [780, 3620], ewD: [500, 820], dawnH: [900, 1930], dawnB: [920, 4800], ewH: [500, 370], ewB: [500, 1590], randT: [400, 330], randP: [1100, 1580], wayT: [520, 380], wayM: [520, 2210] };
const T0 = [0, 2.2, 5.6, 8.8, 11.5, 15.3, 18.4, 21.5, 27, 30, 34.4, 36.6, 40.7, 43.3, 45.7, 49, 53.6, 57.6, 61.3, 65.6, 70, 73.4];
VX.chunk('realworld', {
  assets: ['robot.jpg', 'drug.jpg', 'fed.jpg', 'riemann.jpg', IMG('robot'), ...Object.keys(OFF).map(IMG)],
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
// 01 chapter card over the three real-world prints
// 02 brute force: attempt strips pile up
function s02(c, s, lt) { const cm = cam(960, 540, 1.12); VX.desk(c, cm);
  VX.world(c, cm, () => { for (let i = 0; i < NS; i++) { const o = (i * 7) % NS; if (i < 3 || VX.on(lt, 2.2 + (i - 2) * 0.1)) strip(o).draw(c); } });
  VX.layer(c, cm, 2, () => VX.label(c, 'Brute force', 960, 520, { size: 120, t: lt, at: W('s7a', 'brute') - 0.5, align: 'center', r: -0.02 })); }

// 03 one score for a whole attempt
function s03(c, s, lt) { const h = strip(HERO, true), sx = SW - SH * 2.0 + SH * 0.87, e = h.pt(sx, SH / 2), a = h.pt(60, SH / 2);
  const cm = VX.camera(cam(a[0] + 200, a[1], 3.4), [{ at: 5.7, to: cam(e[0] - 120, e[1], 3.4), ease: 'pull', dur: 1.0 }, { at: W('s7a', 'whole') - 0.25, to: cam(960, e[1] + 10, 1.22), ease: 'pull', dur: 1.0 }])(lt); VX.desk(c, cm);
  VX.world(c, cm, () => { for (let i = 0; i < NS; i++) (i === HERO ? h : strip(i)).draw(c, i === HERO ? {} : { alpha: 1 });
    h.local(c, () => { c.save(); c.translate(sx, SH * 0.52); c.textAlign = 'center'; if (VX.on(lt, W('s7a', 'one'))) { c.fillStyle = C.redHi; c.font = VX.font('hand', SH * 0.8); c.textBaseline = 'middle'; c.fillText('1', 0, 0); } c.restore(); VX.circle(c, sx, SH * 0.5, SH * 0.62, SH * 0.4, lt, W('s7a', 'score'), 0.6, { lw: 3 });
      const q = Math.min(1, Math.max(0, (VX.st(lt) - W('s7a', 'whole')) / 0.7)); if (q > 0) { c.strokeStyle = C.redHi; c.lineWidth = 3.5; c.beginPath(); c.moveTo(8, SH + 10); c.lineTo(8, SH + 22); c.lineTo(8 + (SW - SH * 2.3) * q, SH + 22); if (q >= 1) c.lineTo(SW - SH * 2.3 + 8, SH + 10); c.stroke(); } }); });
  VX.layer(c, cm, 2, () => { VX.label(c, 'One score', e[0] - 250, e[1] - 62, { size: 24, t: lt, at: W('s7a', 'score') + 0.1, r: -0.02 }); if (lt > W('s7a', 'whole')) VX.label(c, 'a whole attempt', 640, e[1] + 105, { size: 44, t: lt, at: W('s7a', 'whole') - 0.05, r: 0.012, rate: 26 }); }); }

// 04 a huge number of tries
// 05 Karpathy on Dwarkesh
function s05(c, s, lt) { const kt = doc('kt', { x: 720, y: 560, w: 1340, r: -0.014, tape: [[90, 4, -0.5], [1250, 4, 0.5]] }), ks = doc('ks', { key: 'ks5', x: 1440, y: 640, w: 900, r: 0.035, torn: true });
  const cm = VX.camera(cam(960, 540, 1.0), [{ at: W('s7a', 'called') - 0.75, to: wr(ks, 'ks', [713, 547, 1358, 170]), ease: 'find', dur: 0.9, fill: 0.62 }])(lt); VX.desk(c, cm);
  VX.world(c, cm, () => { strip(3).at(1500, 150, 0.06).draw(c); strip(5).at(1640, 205, -0.03).draw(c); strip(7).at(1500, 1010, 0.02).draw(c); strip(9).at(1620, 1060, -0.02).draw(c); kt.draw(c);
    VX.string(c, kt.pt(760, 810), ks.pt(60, 40), lt, W('s7a', 'founding'), 0.8, { sag: 0.1 }); ks.draw(c); VX.pin(c, ...ks.pt(60, 40));
    ks.local(c, () => { const r = sr(ks, 'ks', [1700, 485, 371, 46]); VX.underline(c, r.x, r.y + r.h + 2, r.x + r.w, lt, W('s7a', 'called'), 0.6, { lw: 3 }); }); });
  VX.layer(c, cm, 2, () => { VX.label(c, 'Andrej Karpathy', 90, 100, { size: 60, t: lt, at: W('s7a', 'Andrej') - 0.1, r: -0.02 }); VX.label(c, 'Dwarkesh Podcast · Oct 17, 2025', 94, 180, { size: 24, t: lt, at: W('s7a', 'Andrej') + 0.6, r: -0.02, rate: 24 }); }); }

// 06 the straw sentence, word by word
function s06(c, s, lt) { const ks = doc('ks', { key: 'ks6', x: 960, y: 590, w: 1830, r: -0.006, torn: true }), kt = doc('kt', { key: 'kt6', x: 520, y: -330, w: 1500, r: 0.02 });
  const cm = cam(960, 540, 1.0); VX.desk(c, cm);
  VX.world(c, cm, () => { kt.draw(c); strip(2).at(1500, 60, -0.02).draw(c); strip(4).at(1560, 110, 0.015).draw(c); ks.draw(c);
    ks.local(c, () => { const L1 = [1577, 607, 453, 46]; const a = sr(ks, 'ks', [1700, 485, 371, 46]); VX.underline(c, a.x, a.y + a.h + 3, a.x + a.w, lt, 0, 0.01);
      hl(c, ks, 'ks', part(L1, 0, 0.19), lt, W('s7a', 'called'), W('s7a', 'sucking')); hl(c, ks, 'ks', part(L1, 0.19, 0.5), lt, W('s7a', 'sucking'), W('s7a', 'supervision')); hl(c, ks, 'ks', part(L1, 0.5, 1), lt, W('s7a', 'supervision'), W('s7a', 'through')); hl(c, ks, 'ks', [713, 669, 278, 46], lt, W('s7a', 'through'), WE('s7a', 'straw')); });
    hand(c, 'one number', ...ks.pt(1560, 300), lt, 15.4, 58, -0.05); });
  VX.layer(c, cm, 2, () => VX.label(c, 'Andrej Karpathy', 1330, 62, { size: 40, r: 0.015 })); }

// 07 xAI: Grok 4
function s07(c, s, lt) { const gt = doc('gt', { x: 640, y: 200, w: 1000, r: -0.015, tape: [[80, 4, -0.5], [920, 4, 0.5]] }), gs = doc('gs', { x: 980, y: 790, w: 1480, r: 0.01 });
  const cm = VX.camera(cam(960, 540, 1.0), [{ at: 19.9, to: cam(960, 560, 1.08), ease: 'find', dur: 0.65 }])(lt); VX.desk(c, cm);
  VX.world(c, cm, () => { strip(1).at(1500, 80, -0.05).draw(c); strip(6).at(1560, 140, 0.03).draw(c); strip(10).at(1480, 200, -0.01).draw(c); gs.draw(c); gt.draw(c);
    gt.local(c, () => { const r = sr(gt, 'gt', [1078, 355, 198, 56]); VX.circle(c, r.x + r.w / 2, r.y + r.h / 2, r.w * 0.72, r.h * 0.95, lt, W('s7a', 'X'), 0.7); });
    gs.local(c, () => { const r = sr(gs, 'gs', part([1079, 546, 1423, 39], 0.265, 0.605)); VX.underline(c, r.x, r.y + r.h + 1, r.x + r.w, lt, W('s7a', 'eats'), 0.7, { lw: 3.5 }); }); });
  VX.layer(c, cm, 2, () => { VX.label(c, 'It eats compute', 1180, 180, { size: 46, t: lt, at: W('s7a', 'eats') - 0.3, r: 0.02 }); VX.label(c, 'xAI · Jul 9, 2025', 1184, 250, { size: 24, t: lt, at: 19.9, r: 0.02, rate: 20 }); }); }

// 08 "reinforcement learning training … at pretraining scale"
function s08(c, s, lt) { const gs = doc('gs', { key: 'gs8', x: 960, y: 400, w: 1760, r: -0.004 }), gt = doc('gt', { key: 'gt8', x: 420, y: -60, w: 760, r: 0.04 });
  const cm = cam(960, 540, 1.0); VX.desk(c, cm);
  VX.world(c, cm, () => { gs.draw(c); gt.draw(c);
    gs.local(c, () => { hl(c, gs, 'gs', [1946, 546, 556, 39], lt, W('s7a', 'ran'), W('s7a', 'Grok')); hl(c, gs, 'gs', [1628, 602, 294, 39], lt, W('s7a', 'at', 1), WE('s7a', 'scale'));
      const r = sr(gs, 'gs', [1628, 602, 294, 39]); const t1 = W('s7a', 'building'); const q = Math.min(1, Math.max(0, (VX.st(lt) - t1 + 0.4) / 0.4)); if (q > 0) { c.strokeStyle = C.redHi; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(r.x + r.w / 2, r.y + r.h + 10); c.quadraticCurveTo(r.x + r.w / 2 - 10, r.y + r.h + 10 + 60 * q, r.x + r.w / 2 + 40 * q, r.y + r.h + 10 + 110 * q); c.stroke(); } });
  });
  VX.layer(c, cm, 2, () => { const nt = P('note8', () => VX.sheet({ key: 'rw_note8', x: 1150, y: 800, w: 940, h: 150, r: -0.025, tint: '#E4DCCF', torn: 2 })); if (VX.on(lt, W('s7a', 'building') - 0.1)) { nt.draw(c); nt.local(c, () => hand(c, '= building the model in the first place', 40, 95, lt, W('s7a', 'building'), 58, 0, 30)); }
    VX.label(c, 'xAI · Grok 4', 110, 52, { size: 40, r: 0.03 }); }); }

// 09–10 math is nearly free; the real world costs
const W9 = () => P('w9', () => ({
  feed: VX.feed({ key: 'rw_feed', x: 520, y: 60, w: 620, r: 0.012, rowH: 30 }), rie: VX.print({ key: 'rw_rie', src: 'riemann.jpg', x: 1130, y: 370, w: 400, r: 0.05 }), lean: VX.card({ key: 'rw_lean', x: 1040, y: 815, w: 430, h: 250, r: 0.03 }),
  free: tag('tfree', 'IN MATH, TRIES ARE', 'NEARLY FREE', 1085, 660, -0.05, 90),
  robot: VX.print({ key: 'rw_robot2', src: IMG('robot'), x: 1900, y: 480, w: 1150, r: -0.025 }), drug: VX.print({ key: 'rw_drug2', src: 'drug.jpg', crop: [0, 200, 1157, 1300], x: 2800, y: 1150, w: 700, r: 0.03 }), fed: VX.print({ key: 'rw_fed2', src: 'fed.jpg', x: 1900, y: 1370, w: 1050, r: 0.018 }),
  t1: tag('tc1', 'ONE TRY COSTS', 'REAL HOURS', 2700, 330, 0.05, 120), t2: tag('tc2', 'ONE TRY COSTS', 'A TRIAL', 2790, 690, -0.04, 120), t3: tag('tc3', 'ONE TRY COSTS', 'YEARS', 2420, 1440, 0.03, 120) }));
const drawW9 = (c, lt, wide) => { const p = W9(), tk = W('s7b', 'tries') - 0.9, len = wide ? 2000 : Math.min(2000, 760 + Math.max(0, VX.st(lt) - 27) * 150);
  p.feed.drawLen(c, len, (c, i, y, rh) => { const R = U.rng(500 + i); c.fillStyle = 'rgba(29,26,22,.75)'; let x = 60; c.font = VX.font('cap', 17); c.fillText('try ' + String(i + 1).padStart(4, '0'), x, y + rh * 0.7); x += 110; for (let k = 0; k < 5; k++) { const w = 26 + R() * 70; c.fillRect(x, y + rh * 0.42, w, 3.2); x += w + 12; } VX.tick(c, 560, y + rh * 0.5, 20, lt, tk + i * 0.085); });
  p.rie.draw(c); p.lean.draw(c); p.lean.local(c, () => { VX.type(c, 'Lean checks\nevery try', 36, 118, { size: 42 }); VX.tick(c, 350, 190, 64, lt, 27.2); }); VX.string(c, p.rie.pt(215, 30), p.free.hole(), lt, W('s7b', 'nearly') - 0.5, 0.5, { sag: 0.15 }); if (VX.on(lt, W('s7b', 'nearly') - 0.05)) p.free.draw(c);
  return p; };
function s09(c, s, lt) { const cm = cam(760, 580, 1.3); VX.desk(c, cm); VX.world(c, cm, () => { const p = drawW9(c, lt, false); p.robot.draw(c); });
  VX.layer(c, cm, 2, () => VX.label(c, 'In math', 870, 230, { size: 64, t: lt, at: W('s7b', 'In') - 0.1, r: -0.02 })); }
// 11 robots, the clearest case
// 12–14 the 100,000-year estimate
const W12 = () => P('w12', () => ({ gbA: doc('gbA', { x: 860, y: 590, w: 1560, r: -0.008 }), gbT: doc('gbT', { x: 700, y: 310, w: 1180, r: 0.012, tape: [[80, 4, -0.5], [1090, 4, 0.5]] }), sci: doc('sci', { x: 1600, y: 270, w: 640, r: 0.05, torn: true }), gbQ: doc('gbQ', { x: 700, y: 905, w: 1240, r: 0.014, torn: true }),
  num: VX.cutNumerals({ key: 'rw_100k', text: '100,000 YEARS', x: 1000, y: 762, size: 66, r: -0.02, seed: 9, style: 'mix' }), rb: VX.print({ key: 'rw_robot4', src: IMG('robot'), x: 1730, y: 905, w: 400, r: 0.04 }), tn: tag('tnc', 'ROBOTS HAVE', 'NOTHING CLOSE', 1500, 892, -0.03, 56) }));
const LA = [1291, 4575, 599, 38];
const drawW12 = (c, lt, stage) => { const p = W12(); PUNCH13(); p.gbQ.draw(c); p.gbQ.local(c, () => { const r = sr(p.gbQ, 'gbQ', [857, 2835, 344, 38]); VX.underline(c, r.x, r.y + r.h + 1, r.x + r.w, lt, 36.0, 0.5, { lw: 3 }); }); p.sci.draw(c); p.gbT.draw(c); p.gbA.draw(c); p.rb.draw(c);
  p.gbA.local(c, () => { hl(c, p.gbA, 'gbA', part([802, 4529, 1703, 38], 0.31, 0.71), lt, W('s7c', 'language'), WE('s7c', 'text')); hl(c, p.gbA, 'gbA', LA, lt, 40.75, WE('s7c', 'years'));
    if (stage >= 2) hl(c, p.gbA, 'gbA', part([802, 4649, 1691, 38], 0, 0.535), lt, W('s7c', 'have'), WE('s7c', 'that', 1)); });
  p.sci.local(c, () => { const r = sr(p.sci, 'sci', [117, 1390, 713, 40]); VX.underline(c, r.x + r.w * 0.38, r.y + r.h, r.x + r.w * 0.62, lt, W('s7c', 'estimate'), 0.5, { lw: 3 }); }); return p; };
const CAM12 = cam(960, 600, 1.1); const PUNCH13 = () => { const p = W12(), tr = wr(p.gbA, 'gbA', LA), cx = tr[0] + tr[2] / 2; p.num.x = cx + 10; return VX.frame([cx - 440, tr[1] - 60, 880, 330], { fill: 1, sy: 540 }); };
function s12(c, s, lt) { const cm = VX.camera(cam(960, 580, 0.98), [{ at: 36.62, to: CAM12, ease: 'find', dur: 0.8 }])(lt); VX.desk(c, cm);
  VX.world(c, cm, () => drawW12(c, lt, 1));
  VX.layer(c, cm, 2, () => { VX.label(c, 'By one estimate', 180, 130, { size: 44, t: lt, at: W('s7c', 'By') - 0.1, r: 0.02 }); VX.label(c, 'Ken Goldberg · UC Berkeley', 184, 196, { size: 24, t: lt, at: W('s7c', 'estimate'), r: 0.02 }); }); }
function s13(c, s, lt) { const p = W12(), tr = wr(p.gbA, 'gbA', LA), cm = VX.camera(CAM12, [{ at: W('s7c', 'hundred') - 0.34, to: PUNCH13(), ease: 'punch' }])(lt); VX.desk(c, cm);
  VX.world(c, cm, () => drawW12(c, lt, 1));
  VX.layer(c, cm, 3, () => { if (VX.on(lt, W('s7c', 'hundred'))) p.num.draw(c); }); }
function s14(c, s, lt) { const p = W12(), tr = wr(p.gbA, 'gbA', LA), cm = VX.camera(PUNCH13(), [{ at: 43.32, to: cam(1000, 610, 1.08), ease: 'pull', dur: 0.95 }])(lt); VX.desk(c, cm);
  VX.world(c, cm, () => { drawW12(c, lt, 2); VX.string(c, p.num.pt(p.num.w - 20, 40), p.rb.pt(30, 200), lt, W('s7c', 'nothing') - 0.1, 0.6, { sag: 0.12 }); });
  VX.layer(c, cm, 3, () => { p.num.draw(c); if (VX.on(lt, W('s7c', 'close'))) p.tn.draw(c); }); }

// 15 three headlines
// 16 hands, chores, factory work
// 17 Waymo: real miles
function s17(c, s, lt) { const wm = doc('wayM', { x: 900, y: 640, w: 1560, r: -0.008 }), wt = doc('wayT', { x: 760, y: 330, w: 1300, r: 0.012 }), rt = doc('randT', { x: 1560, y: 250, w: 640, r: 0.05, torn: true }), rp = doc('randP', { key: 'randP17', x: 1120, y: 1030, w: 1050, r: 0.02, torn: true });
  const cm = VX.camera(cam(960, 540, 1.0), [{ at: W('s7d', 'need') - 0.3, to: cam(930, 600, 1.15), ease: 'find', dur: 0.7 }])(lt); VX.desk(c, cm);
  VX.world(c, cm, () => { rt.draw(c); rp.draw(c); wm.draw(c); wt.draw(c);
    wm.local(c, () => { const r = sr(wm, 'wayM', [1354, 2350, 142, 53]); VX.circle(c, r.x + r.w / 2, r.y + r.h / 2, r.w * 0.72, r.h * 0.95, lt, W('s7d', 'enormous'), 0.75, { col: '#e0524d' }); const u = sr(wm, 'wayM', part([740, 2575, 1118, 38], 0.27, 0.69)); VX.underline(c, u.x, u.y + u.h + 2, u.x + u.w, lt, W('s7d', 'real'), 0.6, { col: '#e0524d', lw: 3.5 }); }); });
  VX.layer(c, cm, 2, () => VX.label(c, 'Self-driving cars', 170, 190, { size: 54, t: lt, at: W('s7d', 'Self') - 0.1, r: 0.02 })); }

// 18 the long strip of miles, one red circle
const road = () => P('road', () => [0, 1, 2].map(k => VX.sheet({ key: 'rw_road' + k, x: 2700 + k * 60, y: 560 + k * 170, w: 5600, h: 140, r: [0.004, -0.003, 0.005][k], res: 1.6, tint: k === 1 ? '#EEEDED' : '#E4DCCF', paint(g, w, h) { g.fillStyle = C.ink; for (let x = 20, i = 0; x < w; x += 14, i++) g.fillRect(x, 0, i % 10 ? 1.5 : 3, i % 10 ? (i % 5 ? 16 : 28) : 44); g.strokeStyle = 'rgba(29,26,22,.6)'; g.lineWidth = 4; g.setLineDash([46, 34]); g.beginPath(); g.moveTo(0, h * 0.66); g.lineTo(w, h * 0.66); g.stroke(); g.setLineDash([]); g.font = VX.font('cap', 20); g.fillStyle = 'rgba(29,26,22,.7)'; for (let x = 20; x < w; x += 560) g.fillText('REAL MILES', x + 8, 66); } })));
function s18(c, s, lt) { const rd = road(), rp = doc('randP', { x: 4500, y: 250, w: 1180, r: 0.014, torn: true }), rt = doc('randT', { key: 'randT18', x: 760, y: 240, w: 1000, r: -0.02, torn: true });
  const X = 4620, cm = VX.camera(cam(900, 560, 1.12), [{ at: 57.65, to: cam(X - 120, 560, 1.12), ease: 'pull', dur: 1.75 }])(lt); VX.desk(c, cm);
  VX.world(c, cm, () => { rd.forEach(r => r.draw(c)); rt.draw(c); doc('wayM', { key: 'wayM18', x: 1850, y: 260, w: 1150, r: 0.015 }).draw(c); doc('wayT', { key: 'wayT18', x: 2980, y: 270, w: 1000, r: -0.02 }).draw(c); doc('randP', { key: 'randP18b', x: 3700, y: 1010, w: 900, r: -0.02, torn: true }).draw(c); rp.draw(c);
    const m = rd[1].pt(X - 2760 + 2800, 92); c.fillStyle = C.redHi; c.beginPath(); c.arc(m[0], m[1], 7, 0, 7); c.fill(); VX.circle(c, m[0], m[1], 58, 46, lt, W('s7d', 'most') - 0.1, 0.8);
    rp.local(c, () => hl(c, rp, 'randP', part([1142, 1671, 1228, 50], 0.2, 0.385), lt, W('s7d', 'rare'), WE('s7d', 'rare'))); VX.string(c, [m[0] + 30, m[1] - 40], rp.pt(380, 330), lt, W('s7d', 'are'), 0.5, { sag: 0.04 }); });
  VX.layer(c, cm, 2, () => { VX.label(c, 'RAND · 2016', 300, 420, { size: 24, r: -0.02 }); VX.label(c, 'The mistakes that matter', X - 760, 815, { size: 46, t: lt, at: W('s7d', 'mistakes') + 0.6, r: -0.012 }); }); }

// 19 economic policy: years later
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const calPage = (m) => P('cal' + m, () => VX.sheet({ key: 'rw_cal' + m, x: 1500, y: 430, w: 520, h: 560, r: 0.03, paint(g, w, h) { g.fillStyle = C.redFill; g.fillRect(0, 0, w, 120); g.fillStyle = '#EEEDED'; g.font = VX.font('label', 74); g.textAlign = 'center'; g.fillText(MON[m], w / 2, 92); g.strokeStyle = 'rgba(29,26,22,.35)'; g.lineWidth = 1.5; for (let i = 0; i <= 7; i++) { g.beginPath(); g.moveTo(30 + i * 66, 150); g.lineTo(30 + i * 66, 530); g.stroke(); } for (let j = 0; j <= 5; j++) { g.beginPath(); g.moveTo(30, 150 + j * 76); g.lineTo(492, 150 + j * 76); g.stroke(); } g.fillStyle = '#171716'; for (const x of [130, 390]) { g.beginPath(); g.arc(x, 22, 9, 0, 7); g.fill(); } } }));
function s19(c, s, lt) { const fed = P('fed3', () => VX.print({ key: 'rw_fed3', src: 'fed.jpg', x: 660, y: 520, w: 1180, r: -0.015 })), tal = P('tally', () => VX.card({ key: 'rw_tally', x: 1500, y: 880, w: 560, h: 230, r: -0.03 }));
  const t0 = W('s7e', 'You') , n = Math.max(0, Math.floor((VX.st(lt) - t0) * 24)), m = n % 12, yrs = Math.floor(n / 12);
  const cm = cam(960, 540, 1.0); VX.desk(c, cm);
  VX.world(c, cm, () => { fed.draw(c); const R = U.rng(5); for (let i = 0; i < Math.min(n, 14); i++) calPage((i * 5) % 12).at(1640 + (R() - .5) * 420, 640 + R() * 330, (R() - .5) * 0.9).draw(c); tal.draw(c); calPage((m + 1) % 12).at(1506, 436, 0.045).draw(c); calPage(m).draw(c);
    tal.local(c, () => { c.strokeStyle = C.redHi; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < Math.min(yrs, 5); i++) { c.beginPath(); if (i < 4) { c.moveTo(170 + i * 52, 80); c.lineTo(164 + i * 52, 190); } else { c.moveTo(130, 170); c.lineTo(370, 95); } c.stroke(); } VX.type(c, 'years', 400, 160, { font: VX.font('hand', 54), size: 54, col: C.redHi, t: lt, at: W('s7e', 'years') }); }); });
  VX.layer(c, cm, 2, () => { VX.label(c, 'Economic policy?', 110, 120, { size: 70, t: lt, at: W('s7e', 'economic') - 0.15, r: -0.018 }); VX.label(c, 'Did it work?', 150, 900, { size: 46, t: lt, at: W('s7e', 'whether') - 0.1, r: 0.012, rate: 22 }); }); }

// 20 the fork: the world you never see
// 21–22 another AI as the judge

// 01 chapter card over the three real-world prints
function s01(c, s, lt) { const p = prints(), cm = cam(960, 540, 1.0); VX.desk(c, cm);
  VX.world(c, cm, () => { strip(2).at(1450, 110, 0.04).draw(c); strip(5).at(1560, 170, -0.02).draw(c); strip(8).at(300, 1040, 0.03).draw(c); strip(11).at(330, 150, -0.03).draw(c); strip(13).at(1500, 1040, -0.02).draw(c); p.robot.draw(c); p.fed.draw(c); p.drug.draw(c); });
  VX.layer(c, cm, 2, () => VX.chapterCard(c, 'The real world', 110, 330, { t: lt })); }

// 04 a huge number of tries: a flood running off every edge
function s04(c, s, lt) { const h = strip(HERO), e = h.pt(SW - 60, SH / 2);
  const cm = VX.camera(cam(960, e[1] + 10, 1.22), [{ at: 8.85, to: cam(960, 560, 0.62), ease: 'pull', dur: 1.7 }])(lt); VX.desk(c, cm);
  VX.world(c, cm, () => { flood(0).draw(c); for (let i = 0; i < NS; i++) strip(i).draw(c);
    const R = U.rng(31); for (let i = 0; i < 14; i++) { const x = 300 + R() * 1320, y = 60 + R() * 960, r = (R() < .5 ? -1 : 1) * (0.05 + R() * 0.09); if (VX.on(lt, 9.0 + i * 0.12)) strip((i * 5) % NS).at(x, y, r).draw(c); } });
  VX.layer(c, cm, 2, () => flood(1).draw(c));
  VX.layer(c, cm, 4, () => VX.label(c, 'A huge number of tries', 960, 560, { size: 132, t: lt, at: W('s7a', 'huge') - 0.15, align: 'center', r: -0.015, rate: 20 })); }

// 10 the real world: every try costs something
function s10(c, s, lt) { const p = W9(), cm = VX.camera(cam(760, 580, 1.3), [{ at: 30.0, to: [-40, -30, 3180, 1790], ease: 'pull', dur: 1.45, fill: 1, sy: 540 }])(lt); VX.desk(c, cm);
  const ts = [[p.t1, p.robot.pt(1090, 70), W('s7b', 'every')], [p.t2, p.drug.pt(330, 150), W('s7b', 'try')], [p.t3, p.fed.pt(960, 120), W('s7b', 'costs')]];
  VX.world(c, cm, () => { drawW9(c, lt, false); p.robot.draw(c); p.fed.draw(c); p.drug.draw(c); if (VX.on(lt, W('s7b', 'nearly') - 0.05)) p.free.draw(c); });
  VX.layer(c, cm, 2, () => { ts.forEach(([t, a, at]) => { if (VX.on(lt, at)) t.draw(c); VX.string(c, a, t.hole(), lt, at - 0.4, 0.4, { sag: 0.1 }); });
    VX.label(c, 'In math', 870, 230, { size: 64, r: -0.02 }); VX.label(c, 'In the real world', 1360, 100, { size: 120, t: lt, at: W('s7b', 'In', 1), r: -0.012 });
    const m = VX.label(c, 'Every try costs something', 1480, 950, { size: 84, t: lt, at: W('s7b', 'every'), r: -0.008, rate: 18 }); VX.underline(c, 1490, 950 + m.h / 2 + 22, 1480 + m.w * 0.97, lt, W('s7b', 'something') + 0.3, 0.5, { lw: 8 }); }); }

// 11 robots, the clearest case
function s11(c, s, lt) { const rb = P('robot3', () => VX.print({ key: 'rw_robot3', src: IMG('robot'), x: 830, y: 540, w: 1400, r: -0.012, cell: 6 })), gbT = doc('gbT', { key: 'gbT11', x: 1600, y: 860, w: 760, r: 0.05, torn: true }), sci = doc('sci', { key: 'sci11', x: 1650, y: 230, w: 600, r: -0.04, torn: true });
  const cm = cam(960, 540, 1.0); VX.desk(c, cm);
  VX.world(c, cm, () => { rb.draw(c); sci.draw(c); gbT.draw(c); rb.local(c, () => VX.circle(c, 925, 850, 130, 105, lt, W('s7c', 'clearest') - 0.2, 0.7)); });
  VX.layer(c, cm, 2, () => VX.label(c, 'Robots', 190, 130, { size: 110, t: lt, at: W('s7c', 'Robots') - 0.1, r: -0.02 })); }

// 15 headlines + NPR transcript: strap cameras to people's heads
function s15(c, s, lt) { const ew = doc('ewH', { x: 690, y: 350, w: 1260, r: -0.02, tape: [[80, 4, -0.5], [1170, 4, 0.5]] }), dw = doc('dawnH', { key: 'dawnH15', x: 1500, y: 215, w: 800, r: 0.03, torn: true }), nt = doc('nprT', { key: 'nprT15', x: 1340, y: 815, w: 1100, r: 0.012, torn: true }), np = doc('nprH', { x: 440, y: 890, w: 820, r: -0.015, torn: true });
  const cm = cam(960, 540, 1.0); VX.desk(c, cm);
  VX.world(c, cm, () => { dw.draw(c); np.draw(c); ew.draw(c); nt.draw(c);
    ew.local(c, () => { hl(c, ew, 'ewH', part([547, 403, 1038, 100], 0.56, 1), lt, W('s7c', 'strap'), W('s7c', 'cameras')); hl(c, ew, 'ewH', [544, 503, 921, 80], lt, W('s7c', 'cameras'), W('s7c', 'heads')); hl(c, ew, 'ewH', part([547, 603, 766, 80], 0, 0.33), lt, W('s7c', 'heads'), WE('s7c', 'heads')); });
    nt.local(c, () => hl(c, nt, 'nprT', [812, 2407, 476, 42], lt, W('s7c', 'strap'), WE('s7c', 'heads')));
    VX.string(c, ew.pt(1100, 440), nt.pt(60, 200), lt, 46.2, 0.6, { sag: 0.12 }); });
  VX.layer(c, cm, 2, () => { VX.label(c, 'eWeek · Jul 6, 2026', 80, 96, { size: 28, r: -0.02 }); VX.label(c, 'Dawn / AFP · Jun 11, 2026', 1230, 395, { size: 28, r: 0.03, t: lt, at: 46.2 }); VX.label(c, 'NPR · May 27, 2026', 1380, 622, { size: 28, r: 0.012, t: lt, at: 46.5 }); }); }

// 16 hands, chores, factory work, training data
function s16(c, s, lt) { const n1 = doc('nprT', { key: 'nprT16', x: 780, y: 320, w: 1300, r: -0.012, torn: true }), n2 = doc('nprT2', { x: 850, y: 730, w: 1300, r: 0.014, torn: true }),
    dh = doc('dawnH', { key: 'dawnH16', x: 2170, y: 330, w: 1250, r: -0.012, torn: true }), db = doc('dawnB', { x: 2250, y: 590, w: 1340, r: 0.012, torn: true }), ed = doc('ewD', { x: 2050, y: 720, w: 1150, r: -0.02 }), eb = doc('ewB', { x: 2210, y: 870, w: 1340, r: 0.01, torn: true });
  const cm = VX.camera(cam(810, 520, 1.3), [{ at: W('s7c', 'and', 1) - 0.25, to: cam(2190, 580, 1.2), ease: 'find', dur: 0.75 }])(lt); VX.desk(c, cm);
  VX.world(c, cm, () => { doc('nprH', { key: 'nprH16', x: 420, y: 980, w: 800, r: -0.03, torn: true }).draw(c); doc('ewH', { key: 'ewH16', x: 1360, y: 1010, w: 700, r: 0.04 }).draw(c);
    n1.draw(c); n2.draw(c); dh.draw(c); ed.draw(c); eb.draw(c); db.draw(c);
    n2.local(c, () => hl(c, n2, 'nprT2', [1239, 3806, 519, 43], lt, W('s7c', 'film'), WE('s7c', 'hands')));
    n1.local(c, () => { const u = sr(n1, 'nprT', [812, 2407, 476, 42]); VX.underline(c, u.x, u.y + u.h + 1, u.x + u.w, lt, 0, 0.01, { lw: 3 }); hl(c, n1, 'nprT', part([812, 2407, 1242, 42], 0.395, 1), lt, W('s7c', 'doing'), WE('s7c', 'chores')); });
    VX.string(c, n1.pt(1250, 200), db.pt(40, 60), lt, W('s7c', 'chores'), 0.7, { sag: 0.1 });
    db.local(c, () => hl(c, db, 'dawnB', part([945, 4823, 1571, 42], 0.31, 0.5), lt, W('s7c', 'factory'), WE('s7c', 'work')));
    ed.local(c, () => hl(c, ed, 'ewD', part([543, 844, 1309, 47], 0.37, 1), lt, W('s7c', 'just'), W('s7c', 'training')));
    eb.local(c, () => { const r = sr(eb, 'ewB', part([540, 1816, 1461, 44], 0.5, 1)); VX.underline(c, r.x, r.y + r.h + 1, r.x + r.w, lt, W('s7c', 'training'), 0.6, { lw: 3.5 }); }); });
  VX.layer(c, cm, 2, () => VX.label(c, 'Just to make training data', 1610, 505, { size: 44, t: lt, at: W('s7c', 'just') - 0.2, r: -0.012, rate: 22 })); }

// 20 the fork: the world you never see (the empty place is the biggest thing on the desk)
function s20(c, s, lt) { const fed = P('fed4', () => VX.print({ key: 'rw_fed4', src: 'fed.jpg', x: 380, y: 570, w: 680, r: -0.02 })), got = P('got', () => VX.graph({ key: 'rw_got', x: 1090, y: 215, w: 540, h: 330, r: 0.03, dom: [0, 1], rng: [0, 1] })), ft = tag('tgot', '', 'WHAT HAPPENED', 1420, 110, -0.02, 54), ne = tag('tne', 'THE WORLD WHERE YOU DID', 'SOMETHING ELSE', 1420, 690, -0.025, 88), nv = tag('tnv', '', 'NEVER SEEN', 1640, 872, 0.03, 54);
  const fork = [790, 570], A = got.pt(20, 180), E = [1420, 700], EW = 900, EH = 560, B = [E[0] - EW / 2, E[1] + 10], stop = 0.62;
  const cm = VX.camera(cam(680, 540, 1.5), [{ at: 66.0, to: cam(960, 540, 1.0), ease: 'pull', dur: 1.05 }])(lt); VX.desk(c, cm);
  VX.world(c, cm, () => { calPage(3).at(110, 1030, -0.3).draw(c); calPage(8).at(180, 80, 0.2).draw(c); calPage(6).at(640, 1060, 0.12).draw(c); calPage(1).at(560, 60, 0.06).draw(c);
    // the empty place: darker rectangle where a print would be, pencil outline, four tapes holding nothing
    if (VX.on(lt, W('s7e', 'never') - 0.1)) { c.save(); c.translate(E[0], E[1]); c.rotate(-0.025); c.fillStyle = 'rgba(0,0,0,.42)'; c.fillRect(-EW / 2, -EH / 2, EW, EH); c.strokeStyle = 'rgba(238,237,237,.55)'; c.lineWidth = 3; c.setLineDash([18, 13]); c.strokeRect(-EW / 2, -EH / 2, EW, EH); c.setLineDash([]); for (const [sx, sy, a] of [[-1, -1, -0.7], [1, -1, 0.7], [-1, 1, 0.7], [1, 1, -0.7]]) VX.tape(c, sx * (EW / 2 - 18), sy * (EH / 2 - 12), a, 120); c.restore(); }
    fed.draw(c); got.draw(c);
    got.local(c, () => { const R = U.rng(3), pts = []; for (let i = 0; i <= 40; i++) pts.push([got.X(i / 40), got.Y(0.35 + 0.25 * Math.sin(i / 6) + i / 40 * 0.2 + (R() - .5) * 0.08)]); VX.plot(c, pts, Math.min(1, Math.max(0, (VX.st(lt) - 66.3) / 1.2)), { col: C.ink }); });
    VX.string(c, fed.pt(660, 240), fork, lt, 65.62, 0.3, { sag: 0.03 }); VX.string(c, fork, A, lt, 65.95, 0.5, { sag: 0.05 });
    const q = Math.min(1, Math.max(0, (VX.st(lt) - W('s7e', 'never')) / 0.9)) * stop; if (q > 0) { c.save(); c.strokeStyle = 'rgba(238,237,237,.6)'; c.lineWidth = 3.5; c.setLineDash([15, 14]); c.beginPath(); c.moveTo(...fork); c.lineTo(fork[0] + (B[0] - fork[0]) * q, fork[1] + (B[1] - fork[1]) * q); c.stroke(); c.restore(); }
    VX.pin(c, ...fork); });
  VX.layer(c, cm, 2, () => { if (VX.on(lt, 66.9)) ft.draw(c); if (VX.on(lt, W('s7e', 'did'))) ne.draw(c); if (VX.on(lt, W('s7e', 'else'))) nv.draw(c); }); }

// 21–22 another AI as the judge; pleasing the judge
const W21 = () => P('w21', () => ({ m: VX.card({ key: 'rw_cm', x: 520, y: 330, w: 800, h: 440, r: -0.02 }), j: VX.card({ key: 'rw_cj', x: 1400, y: 350, w: 800, h: 440, r: 0.018 }), sc: tag('tsc', 'THE JUDGE GIVES', 'A SCORE', 960, 520, -0.03, 72),
  g: VX.graph({ key: 'rw_g', x: 930, y: 890, w: 1320, h: 640, r: -0.01, dom: [0, 1], rng: [0, 1], m: [90, 60, 70, 80], paint(g, w, h) { g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(90, 50); g.lineTo(90, h - 80); g.lineTo(w - 50, h - 80); g.stroke(); g.font = VX.font('cap', 22); g.fillStyle = 'rgba(29,26,22,.7)'; g.letterSpacing = '2px'; g.fillText('TRAINING', w - 190, h - 44); } }),
 }));
const STR21 = [[960, 40, 0.05], [700, 120, -0.07], [1250, 190, 0.09], [820, 600, -0.06], [1150, 660, 0.07], [300, 760, 0.1], [1650, 800, -0.08], [900, 1000, 0.06], [1000, 1180, -0.07], [200, 1250, 0.05], [1750, 1230, 0.08], [1700, 60, -0.05], [150, 60, 0.07]];
const drawW21 = (c, lt, graphs) => { const p = W21(); STR21.forEach(([x, y, r], i) => strip(i).at(x, y, r).draw(c)); p.m.draw(c); p.j.draw(c);
  p.m.local(c, () => { VX.type(c, 'THE MODEL', 44, 40, { font: VX.font('cap', 26), size: 26, track: 2.5 }); VX.type(c, 'gives an answer', 44, 190, { t: lt, at: W('s7f', 'people'), size: 64 }); });
  p.j.local(c, () => { VX.type(c, 'THE JUDGE', 44, 40, { font: VX.font('cap', 26), size: 26, track: 2.5 }); VX.type(c, 'another AI\ngives the score', 44, 190, { t: lt, at: W('s7f', 'another'), size: 64 }); });
  VX.string(c, p.m.pt(790, 110), p.j.pt(10, 100), lt, W('s7f', 'use'), 0.5, { sag: 0.06 }); VX.string(c, p.j.pt(30, 410), p.m.pt(780, 420), lt, W('s7f', 'judge') - 0.1, 0.6, { sag: 0.12 });
  if (VX.on(lt, W('s7f', 'judge'))) p.sc.draw(c);
  if (!graphs) return p; const X = p.g.X, Y = p.g.Y, up = (i) => 0.3 + 0.62 * Math.pow(i / 30, 0.85);
  p.g.draw(c); p.g.local(c, () => { const R = U.rng(9), pts = []; for (let i = 0; i <= 30; i++) pts.push([X(i / 30 * 0.93), Y(0.3 + (R() - .5) * 0.035)]); VX.plot(c, pts, Math.min(1, Math.max(0, (VX.st(lt) - W('s7f', 'without')) / (WE('s7f', 'better') - 0.25 - W('s7f', 'without')))), { col: C.ink, lw: 6 }); });
  p.g.local(c, () => { const R = U.rng(8), pts = []; for (let i = 0; i <= 30; i++) pts.push([X(i / 30 * 0.93), Y(up(i) + (i ? (R() - .5) * 0.04 : 0))]); VX.plot(c, pts, Math.min(1, Math.max(0, (VX.st(lt) - W('s7f', 'learn')) / (WE('s7f', 'judge', 1) - W('s7f', 'learn')))), { lw: 7 });
    VX.circle(c, X(0.93) + 2, (Y(0.92) + Y(0.3)) / 2, 78, (Y(0.3) - Y(0.92)) / 2 + 40, lt, WE('s7f', 'better') - 0.55, 0.5); });
  const a = p.g.pt(X(0.12), Y(0.9)), b = p.g.pt(X(0.36), Y(0.14)); VX.label(c, "The judge's score", a[0], a[1], { size: 40, t: lt, at: 73.7, r: -0.01 }); VX.label(c, 'Actually better?', b[0], b[1], { size: 40, t: lt, at: W('s7f', 'without'), r: -0.01, rate: 20 }); return p; };
function s21(c, s, lt) { const cm = cam(960, 370, 1.12); VX.desk(c, cm); VX.world(c, cm, () => drawW21(c, lt, false)); }
function s22(c, s, lt) { const cm = cam(950, 850, 1.22); VX.desk(c, cm); VX.world(c, cm, () => drawW21(c, lt, true)); }
})();

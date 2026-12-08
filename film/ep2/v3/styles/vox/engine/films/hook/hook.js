// hook chunk (chunk-local t = film time). Three stretches of one desk; shots hard-cut; pen work on the spoken words.
//   zone A (x -1200..4100): Tao print, the 1859 paper, the 2026→2050 ruler      (9.5–21.3 s, 45.5–47.35 s)
//   zone B (x 5000..8200):  calendar, Alpöge's remark, reaction print, Lean      (21.3–45.5 s, 47.35–49.8 s)
//   zone C (y 6000..7100):  the title card among the same evidence              (49.808 s → end)
(() => {
const W = 1920, H = 1080, F = 'found/', B = 5000, REMARK = 'films/hook/img/remark.png', SR = 2550 / 1390;
// QA mode (films/hook_qa): qa.py draws frames without the async frame loader, so the clips snap to a few preloaded stills there. Renders never use it.
const QA_N = { 1: 174, 2: 113, 3: 204 }, QA_STEP = 24, QA_STILLS = []; for (const n of [1, 2, 3]) for (let i = 0; i < QA_N[n]; i += QA_STEP) QA_STILLS.push([n, i]);
const clipF = (n, filmT) => window.HOOK_QA ? VX.frameN(n, Math.min(Math.floor((QA_N[n] - 1) / QA_STEP) * QA_STEP, Math.round(VX.clipIndex(n, filmT) / QA_STEP) * QA_STEP)) : VX.clipFrame(n, filmT);
const T = { freeze: 9.548, pop2050: 7.44, proof: 21.2, q: 45.5, lean: 47.55, title: 49.808 };
VX.chunk('hook', {
  assets: ['tao-freeze.jpg', REMARK, 'riemann.jpg', 'metaculus.png', 'waterloo.jpg', 'leantweet.jpg', F + 's3c-riemann1859-werke-p136-title.jpg', F + 's3c-riemann1859-werke-p139.jpg', F + 's3c-riemann1859-draft-f19r.jpg', F + 's5b-lean-community-statement-page.png'],
  stills: [[3, 203]].concat(window.HOOK_QA ? QA_STILLS : []),
  shots: [
    { from: 0, draw: clipShot }, { from: T.freeze, draw: freezeShot }, { from: 15.0, draw: timelineShot },
    { from: T.proof, draw: proofShot }, { from: 24.998, draw: reactShot }, { from: 28.4, draw: reactFull }, { from: 31.798, draw: alpogeShot },
    { from: T.q, draw: riemannShot }, { from: T.lean, draw: leanShot }, { from: T.title, draw: titleShot },
  ],
});
const Wd = (l, w, n) => VX.W(l, w, n);
const P = {}; const mk = (k, f) => P[k] || (P[k] = f());
const cap = (c, s, x, y, o = {}) => VX.type(c, s.toUpperCase(), x, y, { font: VX.font('cap', o.size || 20), size: o.size || 20, col: o.col || 'rgba(238,237,237,.8)', track: 2, t: o.t, at: o.at, rate: o.rate });
const handTxt = (c, s, x, y, size, t, at, col) => { if (!VX.on(t, at)) return; c.save(); c.font = VX.font('hand', size); c.fillStyle = col || VX.C.redHi; c.fillText(VX.typed(s, t, at, 18), x, y); c.restore(); };
const FULL = (r) => VX.frame(r, { fill: 1, sy: 540 });

// ---------------------------------------------------------------- pieces: zone A
const tao = () => mk('tao', () => VX.print({ key: 'hk_tao', src: 'tao-freeze.jpg', x: 1000, y: 560, w: 1500, r: 0, cell: 5 }));
const CAM0 = () => FULL(tao().rect(14, 14, 1472, 828));                                       // the print's image fills the frame = the live clip
const n2050 = () => mk('n2050', () => VX.cutNumerals({ key: 'hk_2050', text: '2050', x: 640, y: 560, size: 188, r: -0.035, seed: 21 }));
const rpage = () => mk('rpage', () => VX.doc({ key: 'hk_rp', src: F + 's3c-riemann1859-werke-p136-title.jpg', crop: [0, 480, 1560, 1750], x: -250, y: 640, w: 640, r: -0.05, tint: '#EFE6D2', res: 2.5 }));
const rpor = () => mk('rpor', () => VX.print({ key: 'hk_rpor', src: 'riemann.jpg', crop: [150, 40, 620, 760], x: -440, y: 300, w: 290, r: 0.06, cell: 3.6 }));
const draft = () => mk('draft', () => VX.doc({ key: 'hk_draft', src: F + 's3c-riemann1859-draft-f19r.jpg', crop: [150, 150, 2250, 3000], x: 3060, y: 900, w: 620, r: 0.05, tint: '#EDE4D2' }));
const p139 = () => mk('p139', () => VX.doc({ key: 'hk_p139', src: F + 's3c-riemann1859-werke-p139.jpg', crop: [0, 0, 1560, 2500], x: 2090, y: 860, w: 600, r: 0.04, tint: '#EFE6D2' }));
const qcard = () => mk('qcard', () => VX.card({ key: 'hk_q', x: 1500, y: 1010, w: 640, h: 190, r: 0.025 }));
const RUL = { x0: 1000, x1: 3660, y: 1215, h: 104 }; const yearX = (yr) => RUL.x0 + (yr - 2026) / 24 * (RUL.x1 - RUL.x0);
const ruler = () => mk('ruler', () => VX.sheet({ key: 'hk_ruler2', x: (RUL.x0 + RUL.x1) / 2 - 20, y: RUL.y, w: RUL.x1 - RUL.x0 + 260, h: 150, r: -0.004, tint: '#E6E0D4', torn: 3, res: 1.2 }));   // blank strip: the pen draws the years on it
const meta = () => mk('meta', () => VX.doc({ key: 'hk_meta', src: 'metaculus.png', x: 2560, y: 770, w: 860, r: -0.05, tape: [[60, 2, -0.5], [800, 2, 0.45]] }));
const parch = () => mk('parch', () => VX.sheet({ key: 'hk_parch', x: 3640, y: 720, w: 860, h: 560, r: -0.03, tint: '#CFB195', torn: 4 }));
const big2050 = () => mk('big2050', () => VX.cutNumerals({ key: 'hk_b2050', text: '2050', x: 3640, y: 690, size: 215, r: -0.03, seed: 5, style: 'mix' }));
const draftL = () => mk('draftL', () => draft().at(-820, 640, -0.07));
// ---------------------------------------------------------------- pieces: zone B
const note = () => mk('note', () => VX.doc({ key: 'hk_note', src: REMARK, crop: [250 * SR, 60 * SR, 890 * SR, 420 * SR], x: B + 700, y: 840, w: 1000, r: 0.012, torn: true, res: 3.5 }));
const nS = (x, y, w = 0, h = 0) => note().S(x * SR, y * SR, w * SR, h * SR);                 // rects measured on the 1390 px scan
const nRect = (x, y, w, h) => { const l = nS(x, y, w, h); return note().rect(l.x, l.y, l.w, l.h); };
const wat = () => mk('wat', () => VX.doc({ key: 'hk_wat', src: 'waterloo.jpg', crop: [0, 60, 1520, 560], x: B + 130, y: 790, w: 760, r: -0.08, res: 2 }));
const n36 = () => mk('n36', () => VX.cutNumerals({ key: 'hk_36', text: '36 DAYS', x: B + 1175, y: 462, size: 100, r: -0.025, seed: 4, style: 'mix' }));
const lean = () => mk('lean', () => VX.doc({ key: 'hk_lean', src: F + 's5b-lean-community-statement-page.png', crop: [940, 340, 1700, 1010], x: B + 1970, y: 1060, w: 1100, r: -0.02, res: 3 }));
const tweet = () => mk('tweet', () => VX.doc({ key: 'hk_tw', src: 'leantweet.jpg', crop: [0, 0, 1520, 620], x: B + 2760, y: 1160, w: 760, r: 0.05, res: 2 }));
const taoB = () => mk('taoB', () => VX.print({ key: 'hk_taoB', src: 'tao-freeze.jpg', crop: [380, 0, 1300, 1000], x: B + 1440, y: 800, w: 440, r: 0.05, cell: 3.6 }));
const n2050B = () => mk('n2050B', () => VX.cutNumerals({ key: 'hk_2050B', text: '2050', x: B + 1450, y: 668, size: 84, r: -0.04, seed: 21 }));
const REACT = { x: B + 2480, y: 185, w: 1180, r: 0.02 };
const bars = () => mk('bars', () => VX.sheet({ key: 'hk_bars', x: B + 1660, y: 130, w: 430, h: 420, r: -0.04, tint: '#EDEAE3', torn: 3 }));
const DAYS = (() => { const o = []; for (let i = 0; i <= 36; i++) { const d = 15 + i; o.push({ mon: d <= 31 ? 'OCT' : 'NOV', day: d <= 31 ? d : d - 31 }); } return o; })();
const CAL = { cw: 104, per: 14 }; CAL.ch = CAL.cw * 1.18; CAL.dx = CAL.cw * 0.82; CAL.dy = CAL.ch * 0.9;
const cal = () => mk('cal', () => { const R = U.rng(8), { cw, ch, per, dx, dy } = CAL; return VX.sheet({ key: 'hk_cal', x: B + 760, y: 330, w: per * dx + cw * 0.3, h: 3 * dy + 26, r: -0.012, tint: 'rgba(0,0,0,0)', wash: false, paint: (g) => { DAYS.forEach((d, i) => { const px = (i % per) * dx + cw / 2 + 6, py = Math.floor(i / per) * dy + ch / 2 + 8 + (R() - .5) * 9, edge = i === 0 || i === 36;
    g.save(); g.translate(px, py); g.rotate((R() - .5) * 0.1); g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = 5; g.shadowOffsetX = 2; g.shadowOffsetY = 3; g.fillStyle = ['#EEEDED', '#E6E2DA', '#E0DCDA'][i % 3]; g.fillRect(-cw / 2, -ch / 2, cw, ch); g.shadowColor = 'transparent';
    g.fillStyle = edge ? VX.C.redFill : '#1D1A16'; g.fillRect(-cw / 2, -ch / 2, cw, ch * 0.24); g.fillStyle = '#EEEDED'; g.font = VX.font('cap', cw * 0.2); g.textAlign = 'center'; g.letterSpacing = '1px'; g.fillText(d.mon, 0, -ch / 2 + ch * 0.185); g.letterSpacing = '0px';
    g.fillStyle = VX.C.ink; g.font = VX.font('num', cw * 0.66); g.fillText(d.day, 0, ch * 0.4); g.restore(); }); } }); });
const calPage = (i) => { const { cw, ch, per, dx, dy } = CAL; return cal().pt((i % per) * dx + cw / 2 + 6, Math.floor(i / per) * dy + ch / 2 + 8); };
// pages 0..n-1 of the calendar are down (12 fps): clip the sprite to those cells
const drawCal = (c, n, k = cal()) => { if (n <= 0) return; const { cw, ch, per, dx, dy } = CAL; if (n >= 37) return k.draw(c); c.save(); c.translate(k.x, k.y); c.rotate(k.r); c.translate(-k.w / 2, -k.h / 2); c.beginPath();
  for (let row = 0; row * per < n; row++) { const m = Math.min(per, n - row * per); c.rect(-30, row ? row * dy + 4 : -30, m * dx + (m >= per ? 90 : 8) + 30, (row ? dy : dy + 34) + (row === 2 ? 70 : 0)); }
  c.clip(); c.translate(k.w / 2, k.h / 2); c.rotate(-k.r); c.translate(-k.x, -k.y); k.draw(c); c.restore(); };
const SENT = [338, 216, 590, 32], PROOF = [863, 218, 56, 30], WWC = [500, 216, 226, 32];       // on the 1390 px remark scan
const CERT1 = [1953, 1183, 500, 43], CERT2 = [1027, 1231, 1020, 43];                              // on the Lean statement (manifest rects)
const proofPt = () => { const p = nS(...PROOF); return note().pt(p.x + p.w / 2, p.y + p.h / 2); };

// ---------------------------------------------------------------- zone A
// label + 2050 on the Tao picture: identical over the live clip and on the print (same world coords; CAM0 maps them to the full frame)
function taoMarks(c, lt) {
  VX.label(c, 'Terence Tao', 300, 792, { size: 33 });
  if (VX.on(lt, T.pop2050)) { const big = VX.st(lt) < T.pop2050 + 1 / 12 - 1e-6 ? 1.12 : 1, n = n2050(); c.save(); c.translate(n.x, n.y); c.scale(big, big); c.translate(-n.x, -n.y); n.draw(c); c.restore();
    VX.circle(c, n.x, n.y - 4, 300, 150, lt, T.pop2050 + 0.35, 0.75, { lw: 6, seed: 3 }); }
}
// ---- pen drawings (ink on paper, 12 fps) ----
const penCache = {}; const pen = (key, mkPts, amp = 1.3, seed = 3) => penCache[key] || (penCache[key] = (() => { const pts = DG.hand(mkPts(), { amp, seed }); return { pts, cum: DG.cum(pts) }; })());
const stroke = (c, key, mkPts, lt, at, dur, o = {}) => { const q = lt == null ? 1 : U.clamp((VX.st(lt) - at) / dur); if (q <= 0) return; const h = pen(key, mkPts, o.amp, o.seed); VX.plot(c, h.pts, q, { cum: h.cum, col: o.col || VX.C.redHi, lw: o.lw || 5 }); };
// a red-pen question mark drawn in two strokes (hook + dot), centre (x,y), height s
const qmark = (c, key, x, y, s, lt, at) => { stroke(c, key + 'h', () => { const o = []; for (let i = 0; i <= 14; i++) { const a = Math.PI * (0.98 - 1.42 * i / 14); o.push([x + Math.cos(a) * s * 0.2, y - s * 0.28 - Math.sin(a) * s * 0.2]); } o.push([x + s * 0.01, y + s * 0.02], [x, y + s * 0.2]); return o; }, lt, at, 0.4, { lw: Math.max(5, s * 0.045), amp: 1.5 });
  stroke(c, key + 'd', () => [[x - 3, y + s * 0.4], [x + 4, y + s * 0.41], [x, y + s * 0.43]], lt, at + 0.45, 0.12, { lw: Math.max(7, s * 0.07), amp: 0.3 }); };
// the pen draws a year bar along the blank strip: 2026 at the Tao print ... 2050 at the far end
const BAR_KEYS = [[12.5, 0], [14.6, 0.1], [15.9, 0.1], [17.2, 0.42], [17.6, 0.42], [19.0, 1]];
const barP = (lt) => { const t = VX.st(lt); let p = 0; for (let i = 1; i < BAR_KEYS.length; i++) { const [t0, p0] = BAR_KEYS[i - 1], [t1, p1] = BAR_KEYS[i]; if (t >= t0) p = p0 + (p1 - p0) * MO.sineInOut(U.clamp((t - t0) / (t1 - t0))); } return p; };
function yearBar(c, lt, done) {
  const p = done ? 1 : barP(lt), y = RUL.y - 8, h = pen('bar', () => { const o = []; for (let i = 0; i <= 60; i++) o.push([RUL.x0 + (RUL.x1 - RUL.x0) * i / 60, y]); return o; }, 1.6, 12);
  if (p <= 0 && !VX.on(lt, 12.3)) return;
  VX.plot(c, h.pts, p, { cum: h.cum, col: VX.C.ink, lw: 5 });
  const tipX = RUL.x0 + (RUL.x1 - RUL.x0) * p;
  for (let yr = 2026; yr <= 2050; yr += 2) { const x = yearX(yr); if (x > tipX + 1 && yr !== 2026) continue; const big = yr === 2026 || yr === 2050; stroke(c, 'tk' + yr, () => [[x, y - (big ? 30 : 16)], [x + 1, y + (big ? 30 : 16)]], null, 0, 1, { col: VX.C.ink, lw: big ? 5 : 3.5, amp: 0.6, seed: yr }); }
  c.save(); c.font = VX.font('hand', 54); c.fillStyle = VX.C.ink; c.textAlign = 'center'; if (VX.on(lt, 12.4) || done) c.fillText('2026', yearX(2026), y + 70); if (p >= 1) c.fillText('2050', yearX(2050), y + 70); c.restore();
}
function deskA(c, cam, lt, o = {}) {
  VX.desk(c, cam);
  VX.world(c, cam, () => {
    const tl = lt >= 15 || o.all;
    if (o.all) draftL().draw(c); rpage().draw(c); rpor().draw(c);
    if (tl) { p139().draw(c); meta().draw(c); draft().draw(c); const sl = o.all ? {} : VX.slide(lt, Wd('s2a', 'twenty') - 0.5, { from: [420, -40], tilt: 0.14, dur: 0.5 }); if (sl) { parch().draw(c, sl); } }
    ruler().draw(c); yearBar(c, lt, o.all);
    tao().draw(c);
    taoMarks(c, lt);
    if (tl) { const t2 = Wd('s2a', 'twenty');
      { const sl = o.all ? {} : VX.slide(lt, t2 - 0.5, { from: [420, -40], tilt: 0.14, dur: 0.5 }); if (sl) big2050().draw(c, sl); }
      VX.circle(c, 3640, 692, 410, 165, lt, t2 + 0.15, 0.8, { lw: 8, seed: 3 }); }
    if (o.extra) o.extra(c);
  });
}
// ---------------------------------------------------------------- zone B
// red pen crosses off the days: pages 0..35 (Oct 15 → Nov 19) get a slash, Nov 20 gets a ring
const crossOff = (c, n) => { for (let i = 0; i < Math.min(n, 36); i++) { const p = calPage(i), R = U.rng(300 + i), a = 30 + R() * 8, b = 36 + R() * 8; stroke(c, 'x' + i, () => [[p[0] - a, p[1] + b + 8], [p[0] + (R() - .5) * 6, p[1] + 10], [p[0] + a, p[1] - b + 14]], null, 0, 1, { lw: 4.5, amp: 0.8, seed: i }); } };
function deskB(c, cam, lt, o = {}) {
  VX.desk(c, cam);
  VX.world(c, cam, () => {
    wat().draw(c); taoB().draw(c); drawCal(c, o.calN ?? 37); crossOff(c, o.crossN ?? 36);
    if (lt >= (o.ring ?? 0)) { const p = calPage(36); VX.circle(c, p[0], p[1] + 12, 58, 62, lt, o.ring ?? 0, 0.5, { seed: 9, lw: 5 }); }
    note().draw(c);
    note().local(c, (c) => { VX.hl(c, nS(...SENT), lt, o.hl0 ?? 0, o.hl1 ?? 0); const p = nS(...PROOF); VX.circle(c, p.x + p.w / 2, p.y + p.h / 2, p.w * 0.95, p.h * 1.25, lt, o.circ ?? 0, 0.65, { seed: 5 });
      if (o.wwc != null) { const w = nS(...WWC); VX.underline(c, w.x, w.y + w.h + 2, w.x + w.w, lt, o.wwc, 0.7, { seed: 8, lw: 3.5 }); } });
    if (lt >= (o.n36 ?? 0)) n36().draw(c);
    if (lt >= 24.998) { const live = lt < 31.798; VX.clipPrint(c, 3, VX.filmT(lt), { ...REACT, color: live, frame: live ? clipF(3, VX.filmT(lt)) : VX.frameN(3, 203) }); VX.label(c, 'Numberphile · Nov 20, 2026', REACT.x - 560, REACT.y + 236, { r: REACT.r, size: 30 });
      // the contrast, drawn: a long bar to 2050, and 36 days to the same scale (a dot)
      const bs = bars(); bs.draw(c); bs.local(c, (c) => { const x0 = 48, x1 = 382; stroke(c, 'b1', () => [[x0, 150], [(x0 + x1) / 2, 151], [x1, 149]], lt, 25.5, 0.9, { col: VX.C.ink, lw: 9, amp: 1.2 }); stroke(c, 'b1a', () => [[x0, 128], [x0 + 1, 172]], lt, 25.4, 0.12, { col: VX.C.ink, lw: 4, amp: 0.4 }); stroke(c, 'b1b', () => [[x1, 128], [x1 + 1, 172]], lt, 26.4, 0.12, { col: VX.C.ink, lw: 4, amp: 0.4 });
        stroke(c, 'b2a', () => [[x0, 268], [x0 + 1, 312]], lt, 27.0, 0.12, { lw: 4, amp: 0.4 }); stroke(c, 'b2', () => [[x0 + 1, 290], [x0 + 5, 290.5]], lt, 27.15, 0.1, { lw: 10, amp: 0.2 });
        c.font = VX.font('hand', 50); c.fillStyle = VX.C.ink; if (VX.on(lt, 26.5)) c.fillText('to 2050', x0, 100); c.fillStyle = VX.C.redHi; if (VX.on(lt, 27.3)) c.fillText('36 days', x0 + 26, 306); }); }
    if (lt >= 31.798) { lean().draw(c);
      lean().local(c, (c, n) => { const a = n.S(...CERT1), b = n.S(...CERT2), t0 = Wd('s2c', 'checked'); VX.underline(c, a.x, a.y + a.h + 5, a.x + a.w, lt, t0, 0.45, { seed: 11, lw: 5 }); VX.underline(c, b.x, b.y + b.h + 5, b.x + b.w, lt, t0 + 0.5, 0.9, { seed: 12, lw: 5 });
        { const w = n.S(1028, 412, 172, 86); VX.circle(c, w.x + w.w / 2, w.y + w.h / 2 + 2, w.w * 0.66, w.h * 0.62, lt, Wd('s2c', 'Lean') - 0.1, 0.7, { seed: 14, lw: 6 }); }
        const cx = b.x + b.w - 86, cy = b.y + b.h / 2; VX.circle(c, cx, cy, 122, 34, lt, Wd('s2c', 'step') - 0.25, 0.6, { seed: 13, lw: 5.5 }); });
      if (lt >= 36.74) { const pp = proofPt(); VX.string(c, [pp[0] + 50, pp[1] + 30], lean().pt(70, 96), lt, 37.3, 1.6, { sag: 0.05 }); }
      VX.label(c, 'Levent Alpöge', note().pt(30, -44)[0], note().pt(30, -44)[1], { size: 40, r: 0.012 }); }
    if (o.extra) o.extra(c);
  });
}

// ---------------------------------------------------------------- shots
// 0–9.548: clips 1 + 2, full frame, colour; the name, then the hand-cut 2050 on the word
function clipShot(c, s, lt) {
  MD.cover(c, clipF(lt < 5.791 ? 1 : 2, VX.filmT(lt)));
  VX.world(c, CAM0(), () => taoMarks(c, lt));
}
const A_WIDE = [-680, 60, 2560, 1090], A_CARD = [205, 95, 2200, 1238], A_S1 = [760, 230, 2260, 1250], A_S2 = [2190, 365, 1900, 1069];
// 9.548–15: the freeze becomes a print; pull out to the desk; the pen starts a line at 2026
function freezeShot(c, s, lt) {
  const cam = VX.camera(CAM0(), [{ at: T.freeze + 2 / 12, to: A_WIDE, ease: 'pull', dur: 1.1, fill: 0.97 }, { at: 12.0, to: A_CARD, ease: 'find', dur: 0.9, fill: 1, sy: 540 }])(lt);
  deskA(c, cam, lt);
  if (s < 2 / 12 - 1e-6) { c.save(); c.filter = s < 1 / 12 - 1e-6 ? 'none' : 'grayscale(1) contrast(1.1)'; c.drawImage(VX.img('tao-freeze.jpg'), 0, 0, W, H); c.restore(); VX.world(c, CAM0(), () => taoMarks(c, lt)); }
}
// 15–21.2: the pen line runs on past the 1859 page and the forecast to 2050
function timelineShot(c, s, lt) {
  const cam = VX.camera(FULL(A_CARD), [{ at: 15.0, to: A_S1, ease: 'cut', fill: 1, sy: 540 }, { at: 17.5, to: A_S2, ease: 'pull', dur: 1.5, fill: 1, sy: 540 }])(lt);
  deskA(c, cam, lt);
}
// 21.2–24.998: thirty-six days later, there was a proof
const B_CAL = [B + 60, 120, 1400, 780], B_NOTE = [B + 20, 372, 1380, 750];
function proofShot(c, s, lt) {
  const tP = Wd('s2b', 'proof'), t0 = T.proof + 0.1, steps = Math.floor(Math.max(0, VX.st(lt) - t0) * 12 + 1e-6), n = Math.min(37, 1 + steps * 3), x = Math.max(0, Math.min(36, (steps - 3) * 3));
  const cam = VX.camera(FULL(B_CAL), [{ at: tP - 0.75, to: B_NOTE, ease: 'find', dur: 0.65, fill: 1, sy: 540 }])(lt);
  deskB(c, cam, lt, { calN: n, crossN: x, ring: 22.85, n36: Wd('s2b', 'thirty') + 0.33, hl0: tP - 0.3, hl1: tP + 0.5, circ: tP + 0.1 });
}
const DONE = { hl0: 0, hl1: 0, circ: 0, n36: 0 };
// 24.998–28.4: the reaction clip plays as a colour print; beside it the pen draws the contrast to scale
function reactShot(c, s, lt) { deskB(c, FULL([B + 1420, -190, 1680, 800]), lt, DONE); }
// 28.4–31.798: the same clip, full frame
function reactFull(c, s, lt) { MD.cover(c, clipF(3, VX.filmT(lt))); }
// 31.798–45.5: Alpöge + Claude (the whole note stays in frame); then the string to Lean, and the red pen on "We hereby certify … are correct"
const B_LEAN = [B + 920, 560, 1620, 912];
function alpogeShot(c, s, lt) {
  const cam = VX.camera(FULL(B_NOTE), [{ at: 37.4, to: B_LEAN, ease: 'pull', dur: 1.6, fill: 1, sy: 540 }, { at: Wd('s2c', 'checked') - 0.85, to: [B + 920, 628, 1620, 912], ease: 'find', dur: 0.75, fill: 1, sy: 540 }])(lt);
  deskB(c, cam, lt, { ...DONE, wwc: Wd('s2c', 'working') });
}
// 45.5–47.55: "So what is this hypothesis?" -> a red question mark on Riemann's 1859 paper
function riemannShot(c, s, lt) {
  const tH = Wd('s2d', 'hypothesis');
  deskA(c, FULL([-1425, 170, 1653, 930]), lt, { all: true, extra: (c) => {
    rpage().local(c, (c, p) => { VX.hl(c, p.S(712, 731, 571, 45), lt, tH - 0.5, tH + 0.2); VX.hl(c, p.S(702, 795, 275, 55), lt, tH + 0.2, tH + 0.6); });
    qmark(c, 'qR', 30, 700, 420, lt, tH - 0.15); } });
}
// 47.55–49.808: "And what exactly is Lean?" -> a red question mark on the statement
function leanShot(c, s, lt) {
  deskB(c, FULL(B_LEAN), lt, { ...DONE, wwc: 0, extra: (c) => { const p = lean().pt(960, 262); qmark(c, 'qL', p[0], p[1], 230, lt, Wd('s2d', 'Lean?') - 0.15); } });
}
// 49.808–52.758: the title, typed over a black card that lies among the same evidence
const CY = 6540;
const TW = ['WHY', 'MATH', 'FELL', 'FIRST'], TAT = [0.15, 0.5, 0.85, 1.2];           // word landings after the cut (12 fps)
const tword = (i) => mk('tw' + i, () => VX.cutNumerals({ key: 'hk_tw' + i, text: TW[i], x: 0, y: 0, size: 196, r: 0, seed: 40 + i * 7, style: i === 1 ? 'paper' : 'paper', res: 1.5 }));
function titleShot(c, s, lt) {
  const cam = { x: 960, y: CY, z: 1 };
  const card = mk('tcard', () => VX.sheet({ key: 'hk_tcard', x: 960, y: CY - 20, w: 1500, h: 690, r: -0.008, tint: VX.C.card, torn: 2.4, res: 1.5, tape: [[60, 4, -0.5], [1440, 6, 0.5]] }));
  const taoS = mk('taoS', () => VX.print({ key: 'hk_taoS', src: 'tao-freeze.jpg', crop: [380, 0, 1300, 1000], x: 200, y: CY - 390, w: 560, r: -0.06, cell: 4 }));
  VX.desk(c, cam);
  VX.world(c, cam, () => {
    drawCal(c, 37, cal().at(1150, CY - 400, 0.02)); note().at(1620, CY + 470, -0.03).draw(c); rpage().at(90, CY + 380, 0.05).draw(c); taoS.draw(c); lean().at(2140, CY - 230, 0.04).draw(c);
    c.fillStyle = 'rgba(14,14,13,.38)'; c.fillRect(-100, CY - 700, 2200, 1400);                 // the collage sits back; the card and what overlaps it stay full strength
    card.draw(c);
    const gap = 46, rows = [[0, 1], [2, 3]];
    rows.forEach((row, j) => { const ws = row.map(i => tword(i).w), tot = ws.reduce((a, b) => a + b, 0) + gap * (row.length - 1); let x = 960 - tot / 2;
      row.forEach((i, k) => { const at = T.title + TAT[i], p = tword(i), cx = x + ws[k] / 2, cy = CY - 150 + j * 250 - 20; x += ws[k] + gap; if (!VX.on(lt, at)) return;
        const big = VX.st(lt) < at + 1 / 12 - 1e-6 ? 1.1 : 1, rot = [-0.02, 0.015, 0.012, -0.018][i]; c.save(); c.translate(cx, cy); c.rotate(rot); c.scale(big, big); c.translate(-p.w / 2 - 0, -p.h / 2); c.translate(p.w / 2, p.h / 2); p.at(0, 0, 0).draw(c); c.restore(); }); });
    VX.underline(c, 430, CY + 262, 1490, lt, T.title + 1.6, 0.55, { lw: 11, seed: 4 });
    n36().at(1640, CY - 330, 0.05).draw(c); n2050().at(330, CY - 372, -0.05).draw(c); rpor().at(1790, CY + 190, 0.05).draw(c);
  });
}
})();

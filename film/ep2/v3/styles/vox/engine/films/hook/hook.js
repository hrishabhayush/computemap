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
const ruler = () => mk('ruler', () => VX.sheet({ key: 'hk_ruler', x: (RUL.x0 + RUL.x1) / 2, y: RUL.y, w: RUL.x1 - RUL.x0 + 200, h: RUL.h, r: -0.004, tint: '#E4DCCF', res: 1.5, paint: (g, w, h) => { g.fillStyle = VX.C.ink;
  for (let yr = 2026; yr <= 2050; yr++) { const x = 100 + (yr - 2026) / 24 * (w - 200), big = yr % 2 === 0; g.fillRect(x - (big ? 1.5 : 0.8), 0, big ? 3 : 1.6, big ? 34 : 18); if (big) { g.font = VX.font('num', yr === 2026 || yr === 2050 ? 50 : 38); g.textAlign = 'center'; g.fillText(yr, x, 88); } }
  for (let i = 0; i < 24 * 4; i++) { const x = 100 + i / 96 * (w - 200); g.fillRect(x, 0, 1, 9); } } }));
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
const lean = () => mk('lean', () => VX.doc({ key: 'hk_lean', src: F + 's5b-lean-community-statement-page.png', crop: [940, 340, 1700, 1720], x: B + 1850, y: 1260, w: 1100, r: -0.02, res: 3 }));
const tweet = () => mk('tweet', () => VX.doc({ key: 'hk_tw', src: 'leantweet.jpg', crop: [0, 0, 1520, 620], x: B + 2760, y: 1160, w: 760, r: 0.05, res: 2 }));
const taoB = () => mk('taoB', () => VX.print({ key: 'hk_taoB', src: 'tao-freeze.jpg', crop: [380, 0, 1300, 1000], x: B + 1440, y: 800, w: 440, r: 0.05, cell: 3.6 }));
const n2050B = () => mk('n2050B', () => VX.cutNumerals({ key: 'hk_2050B', text: '2050', x: B + 1440, y: 960, size: 84, r: -0.04, seed: 21 }));
const REACT = { x: B + 2350, y: 330, w: 1180, r: 0.02 };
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
  VX.label(c, 'Terence Tao', 300, 792, { size: 33 }); cap(c, 'Numberphile · Oct 15, 2026', 304, 846, { size: 17 });
  if (VX.on(lt, T.pop2050)) { const big = VX.st(lt) < T.pop2050 + 1 / 12 - 1e-6 ? 1.12 : 1, n = n2050(); c.save(); c.translate(n.x, n.y); c.scale(big, big); c.translate(-n.x, -n.y); n.draw(c); c.restore();
    VX.circle(c, n.x, n.y - 4, 300, 150, lt, T.pop2050 + 0.35, 0.75, { lw: 6, seed: 3 }); }
}
function deskA(c, cam, lt, o = {}) {
  VX.desk(c, cam);
  VX.world(c, cam, () => {
    const tl = lt >= 15 || o.all;
    if (o.all) draftL().draw(c); rpage().draw(c); rpor().draw(c);
    if (tl) { p139().draw(c); meta().draw(c); draft().draw(c); const sl = o.all ? {} : VX.slide(lt, Wd('s2a', 'twenty') - 0.5, { from: [420, -40], tilt: 0.14, dur: 0.5 }); if (sl) { parch().draw(c, sl); } ruler().draw(c); }
    tao().draw(c);
    if (lt >= 12.2) { qcard().draw(c); qcard().local(c, () => { cap(c, 'Tao on the AI labs and the Riemann hypothesis', 26, 36, { col: 'rgba(29,26,22,.7)', size: 18 }); VX.type(c, '"…and they couldn\'t touch it."', 26, 118, { size: 38, t: lt, at: 12.3 }); VX.underline(c, 300, 134, 596, lt, 14.2, 0.6); }); }
    taoMarks(c, lt);
    if (tl) { const a = [1620, 930], m = meta().pt(430, 26), b = parch().pt(60, 70), t2 = Wd('s2a', 'twenty');
      VX.string(c, a, m, lt, 15.9, 1.3, { sag: 0.07 }); if (lt >= Wd('s2a', 'twenty')) VX.string(c, m, b, lt, Wd('s2a', 'twenty'), 0.5, { sag: 0.06 });
      VX.pin(c, yearX(2026), RUL.y - 34); if (VX.on(lt, 18.9)) VX.pin(c, yearX(2050), RUL.y - 34);
      { const sl = o.all ? {} : VX.slide(lt, t2 - 0.5, { from: [420, -40], tilt: 0.14, dur: 0.5 }); if (sl) big2050().draw(c, sl); }
      VX.circle(c, 3640, 692, 410, 165, lt, t2 + 0.15, 0.8, { lw: 8, seed: 3 }); handTxt(c, '"or so"', 3800, 950, 84, lt, Wd('s2a', 'or')); }
    if (o.extra) o.extra(c);
  });
}
// ---------------------------------------------------------------- zone B
function deskB(c, cam, lt, o = {}) {
  VX.desk(c, cam);
  VX.world(c, cam, () => {
    wat().draw(c); taoB().draw(c); n2050B().draw(c); drawCal(c, o.calN ?? 37); note().draw(c);
    note().local(c, (c) => { VX.hl(c, nS(...SENT), lt, o.hl0 ?? 0, o.hl1 ?? 0); const p = nS(...PROOF); VX.circle(c, p.x + p.w / 2, p.y + p.h / 2, p.w * 0.95, p.h * 1.25, lt, o.circ ?? 0, 0.65, { seed: 5 });
      if (o.wwc != null) { const w = nS(...WWC); VX.underline(c, w.x, w.y + w.h + 2, w.x + w.w, lt, o.wwc, 0.7, { seed: 8, lw: 3.5 }); } });
    if (lt >= (o.n36 ?? 0)) n36().draw(c);
    if (lt >= (o.str36 ?? 0)) { const pp = proofPt(); VX.string(c, calPage(36), [pp[0] + 26, pp[1] - 40], lt, o.str36 ?? 0, 0.5, { sag: 0.04, lw: 3.5 }); }
    if (lt >= 24.998) { const live = lt < 31.798; VX.clipPrint(c, 3, VX.filmT(lt), { ...REACT, color: live, frame: live ? clipF(3, VX.filmT(lt)) : VX.frameN(3, 203) }); VX.label(c, 'Numberphile · Nov 20, 2026', REACT.x - 560, REACT.y + 236, { r: REACT.r, size: 30 }); }
    if (lt >= 31.798) { tweet().draw(c); lean().draw(c);
      lean().local(c, (c, n) => { const a = n.S(...CERT1), b = n.S(...CERT2), t0 = Wd('s2c', 'checked'); VX.hl(c, a, lt, t0, t0 + 0.6); VX.hl(c, b, lt, t0 + 0.6, Wd('s2c', 'step') + 0.2);
        VX.tick(c, b.x - 44, a.y + a.h / 2, 30, lt, Wd('s2c', 'every')); VX.tick(c, b.x - 44, b.y + b.h / 2, 30, lt, Wd('s2c', 'single'));
        VX.stamp(c, 'checked', b.x + 720, b.y + 82, { t: lt, at: Wd('s2c', 'step'), size: 46, r: -0.07 }); });
      if (lt >= 36.74) { const pp = proofPt(); VX.string(c, [pp[0] + 50, pp[1] + 30], lean().pt(70, 96), lt, 37.3, 1.6, { sag: 0.05 }); }
      VX.label(c, 'Lean', lean().pt(40, -44)[0], lean().pt(40, -44)[1], { size: 54, r: -0.02, t: lt, at: o.leanLabel ?? Wd('s2c', 'Lean') });
      VX.label(c, 'Levent Alpöge', note().pt(30, -44)[0], note().pt(30, -44)[1], { size: 40, r: 0.012 }); }
    if (o.extra) o.extra(c);
  });
}

// ---------------------------------------------------------------- shots
// 0–9.548: clips 1 + 2, full frame, colour; the evidence grammar arrives on top
function clipShot(c, s, lt) {
  MD.cover(c, clipF(lt < 5.791 ? 1 : 2, VX.filmT(lt)));
  VX.world(c, CAM0(), () => { taoMarks(c, lt);
    if (VX.on(lt, 3.5) && lt < 5.791) { const st = mk('strip', () => VX.sheet({ key: 'hk_strip', x: 640, y: 700, w: 640, h: 84, r: -0.02, torn: 2.2 })); st.draw(c); st.local(c, () => { VX.type(c, '"…they couldn\'t touch it."', 26, 55, { size: 36, t: lt, at: 3.55, rate: 16 }); VX.underline(c, 196, 68, 590, lt, 5.0, 0.5); }); }
    if (lt >= 5.791) handTxt(c, '"or something"', 560, 760, 62, lt, 8.0);
  });
}
const A_WIDE = [-680, 60, 2560, 1090], A_CARD = [205, 95, 1660, 1040], A_S1 = [760, 230, 2260, 1250], A_S2 = [2190, 365, 1900, 1069];
// 9.548–15: the freeze becomes a print; pull out to the desk; who he is
function freezeShot(c, s, lt) {
  const cam = VX.camera(CAM0(), [{ at: T.freeze + 2 / 12, to: A_WIDE, ease: 'pull', dur: 1.1, fill: 0.97 }, { at: 12.0, to: A_CARD, ease: 'find', dur: 0.8, fill: 0.97 }])(lt);
  deskA(c, cam, lt);
  if (s < 2 / 12 - 1e-6) { c.save(); c.filter = s < 1 / 12 - 1e-6 ? 'none' : 'grayscale(1) contrast(1.1)'; c.drawImage(VX.img('tao-freeze.jpg'), 0, 0, W, H); c.restore(); VX.world(c, CAM0(), () => taoMarks(c, lt)); }
}
// 15–21.3: one dense desk: the string leaves the Tao print, crosses the 1859 page and the forecast, and ends on 2050
function timelineShot(c, s, lt) {
  const cam = VX.camera(VX.frame(A_CARD, { fill: 0.97 }), [{ at: 15.0, to: A_S1, ease: 'cut', fill: 1, sy: 540 }, { at: 17.5, to: A_S2, ease: 'pull', dur: 1.5, fill: 1, sy: 540 }])(lt);
  deskA(c, cam, lt);
}
// 21.3–24.998: thirty-six days later, there was a proof
function proofShot(c, s, lt) {
  const tP = Wd('s2b', 'proof'), t0 = T.proof + 0.1, n = Math.min(37, 1 + Math.floor(Math.floor(Math.max(0, VX.st(lt) - t0) * 12 + 1e-6) * 3));
  const cam = VX.camera(FULL([B + 60, 120, 1400, 780]), [{ at: tP - 0.2, to: [B + 285, 372, 1150, 640], ease: 'punch', fill: 1 }])(lt);
  deskB(c, cam, lt, { calN: n, n36: Wd('s2b', 'thirty') + 0.33, str36: tP - 0.45, hl0: tP - 0.3, hl1: tP + 0.5, circ: tP + 0.1 });
}
const DONE = { hl0: 0, hl1: 0, circ: 0, n36: 0, str36: 0 };
// 24.998–28.4: the reaction clip plays as a colour print among the evidence
function reactShot(c, s, lt) { deskB(c, FULL([B + 1690, -50, 1320, 770]), lt, DONE); }
// 28.4–31.798: the same clip, full frame
function reactFull(c, s, lt) { MD.cover(c, clipF(3, VX.filmT(lt))); VX.label(c, 'Numberphile · Nov 20, 2026', 110, 880, { size: 38 }); }
// 31.798–45.5: Alpöge + Claude; the string to Lean; checked
function alpogeShot(c, s, lt) {
  const tC = Wd('s2c', 'checked');
  const cam = VX.camera(FULL([B + 150, 515, 1300, 720]), [{ at: Wd('s2c', 'working') - 0.5, to: nRect(330, 170, 620, 130), ease: 'find', dur: 0.7, fill: 0.9 }, { at: 36.74, to: [B + 150, 515, 1300, 720], ease: 'cut', fill: 1 },
    { at: 37.4, to: [B + 620, 610, 1720, 960], ease: 'pull', dur: 1.6, fill: 1 }, { at: tC - 0.7, to: lean().rectS(925, 1090, 1700, 330), ease: 'find', dur: 0.7, fill: 1 }])(lt);
  deskB(c, cam, lt, { ...DONE, wwc: Wd('s2c', 'working') });
}
// 45.5–47.35: "So what is this hypothesis?" -> Riemann's 1859 paper
function riemannShot(c, s, lt) {
  const tH = Wd('s2d', 'hypothesis');
  deskA(c, FULL([-1170, 170, 1390, 930]), lt, { all: true, extra: (c) => {
    rpage().local(c, (c, p) => { VX.hl(c, p.S(275, 731, 1008, 45), lt, tH - 0.5, tH + 0.2); VX.hl(c, p.S(584, 795, 393, 55), lt, tH + 0.2, tH + 0.6); });
    VX.label(c, 'Bernhard Riemann, 1859', -1110, 268, { size: 26, r: -0.07 });
    VX.label(c, 'This hypothesis?', -1110, 905, { size: 50, r: -0.02, t: lt, at: Wd('s2d', 'this') });
    handTxt(c, '?', 70, 780, 400, lt, tH + 0.3); } });
}
// 47.35–49.808: "And what exactly is Lean?" -> the statement with its green CHECKED
function leanShot(c, s, lt) {
  const r = lean().rect(-140, -30, 1500, 845); deskB(c, FULL(r), lt, { ...DONE, wwc: 0, leanLabel: 99, extra: (c) => {
    const p = lean().pt(735, 170); VX.label(c, 'Lean?', p[0], p[1], { size: 60, r: -0.02, t: lt, at: Wd('s2d', 'Lean?') }); } });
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
    VX.stamp(c, 'checked', 1500, CY + 330, { size: 44, r: -0.09 });
  });
}
})();

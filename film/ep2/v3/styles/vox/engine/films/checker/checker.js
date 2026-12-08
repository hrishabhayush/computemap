// checker chapter (film 156.468–222.368): s5a, s5b, s6a, clip 4, s6b. All times chunk-local.
// Revision 2: wider camera, far less written text, no green / stamps / fake printouts; pen drawings on paper instead.
(() => {
const W = VX.W, C = VX.C, st = VX.st, RED = C.redHi || '#b8433f', INK = 'rgba(29,26,22,.82)';
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const Z = (n) => n * 4000;                                   // each layout gets its own stretch of desk
const CLIP0 = 193.408, CLIP_AT = CLIP0 - 156.468;            // clip 4 starts at 36.94
const CUT = { human: 2.7, tag: 7.2, proof: 9.6, feed: 15.2, unread: 18.6, stmt: 21.9, states: 24.0, peer: 29.3, why: 31.69, tao: 34.7, clipA: CLIP_AT, clipB: 41.8, learn: 46.59, tally: 49.4, loop: 51.9, rl: 55.6, lean: 58.1, verdict: 61.7 };
VX.chunk('checker', {
  assets: ['found/s5a-lean-site-home.png', 'found/s5a-lean-proof-infinite-primes-page.png', 'found/s5b-lean-community-statement-page.png', 'found/s5b-mathlib-riemannhypothesis-page.png',
    'vakil.jpg', 'vakil-crop.jpg', 'waterloo.jpg', 'leantweet-top.jpg', 'alpoge-remark.pdf.png'],
  stills: [[4, 0], [4, 289]],
  shots: [{ from: 0, draw: shotSite }, { from: CUT.human, draw: shotHuman }, { from: CUT.tag, draw: shotTagline }, { from: CUT.proof, draw: shotProof }, { from: CUT.feed, draw: shotCount }, { from: CUT.unread, draw: shotUnread },
    { from: CUT.stmt, draw: shotStatement }, { from: CUT.states, draw: shotStates }, { from: CUT.peer, draw: shotPeer }, { from: CUT.why, draw: shotWhy }, { from: CUT.tao, draw: shotTao }, { from: CUT.clipA, draw: shotTao },
    { from: CUT.clipB, draw: shotClipFull }, { from: CUT.learn, draw: shotLearn }, { from: CUT.tally, draw: shotTally }, { from: CUT.loop, draw: shotLoop }, { from: CUT.rl, draw: shotRL }, { from: CUT.lean, draw: shotLean }, { from: CUT.verdict, draw: shotVerdict }],
});

// ---------------------------------------------------------------- pieces
let P = null;
const pieces = () => P || (P = {
  site: VX.doc({ key: 'ck_site', src: 'found/s5a-lean-site-home.png', crop: [330, 520, 2900, 1500], x: 960, y: 560, w: 1300, r: -0.012, res: 3, tape: [[60, 2, -0.5, 80], [1240, 2, 0.5, 80]] }),
  tweet: VX.doc({ key: 'ck_tweet', src: 'leantweet-top.jpg', x: 300, y: 1040, w: 700, r: 0.05, torn: true }),
  vakilFull: VX.doc({ key: 'ck_vakF', src: 'vakil.jpg', crop: [0, 130, 1520, 1670], x: Z(1) + 640, y: 700, w: 980, r: 0.03 }),
  vakil: VX.doc({ key: 'ck_vak', src: 'vakil-crop.jpg', x: Z(1) + 600, y: 330, w: 1040, r: -0.018, res: 3, margin: 16, tape: [[50, 2, -0.5, 80], [990, 2, 0.5, 80]] }),
  gcal: VX.graph({ key: 'ck_gcal', x: Z(1) + 1470, y: 570, w: 700, h: 820, r: 0.025, cell: 26 }),
  primes: VX.doc({ key: 'ck_primes', src: 'found/s5a-lean-proof-infinite-primes-page.png', crop: [640, 1240, 1700, 1500], x: Z(2) + 800, y: 545, w: 1000, r: -0.008, res: 3, tape: [[60, 2, -0.5, 80], [940, 2, 0.5, 80]] }),
  waterloo: VX.doc({ key: 'ck_wat', src: 'waterloo.jpg', crop: [60, 180, 1400, 390], x: Z(3) + 2330, y: 470, w: 1100, r: 0.02, res: 3, torn: true }),
  stmt: VX.doc({ key: 'ck_stmt', src: 'found/s5b-lean-community-statement-page.png', crop: [900, 330, 1800, 1750], x: Z(4) + 800, y: 770, w: 1500, r: -0.01, res: 2, tape: [[60, 2, -0.5, 80], [1440, 2, 0.5, 80]] }),
  stmtM: VX.doc({ key: 'ck_stmtM', src: 'found/s5b-lean-community-statement-page.png', crop: [900, 330, 1800, 1750], x: Z(3) + 600, y: 560, w: 1000, r: -0.012, res: 2, tape: [[60, 2, -0.5, 80], [940, 2, 0.5, 80]] }),
  gstack: VX.graph({ key: 'ck_gstack', x: Z(3) + 1450, y: 560, w: 620, h: 940, r: 0.02, cell: 26 }),
  math: VX.doc({ key: 'ck_math', src: 'found/s5b-mathlib-riemannhypothesis-page.png', crop: [640, 380, 2100, 760], x: Z(4) + 2700, y: 1180, w: 1500, r: 0.014, res: 3, torn: true }),
  remark: VX.doc({ key: 'ck_remark', src: 'alpoge-remark.pdf.png', crop: [0, 0, 1390, 1000], x: Z(5) + 760, y: 540, w: 1000, r: -0.02 }),
  blank: VX.card({ key: 'ck_blank', x: Z(5) + 1530, y: 600, w: 520, h: 380, r: 0.03, ruled: false }),
  slide: VX.doc({ key: 'ck_slide', src: VX.frameN(4, 289), crop: [545, 80, 1375, 920], x: Z(7) + 1060, y: 545, w: 1320, r: 0.012, res: 2, tape: [[60, 2, -0.5, 80], [1260, 2, 0.5, 80]] }),
  taoCrop: VX.print({ key: 'ck_taoCrop', src: VX.frameN(4, 289), crop: [0, 282, 545, 550], x: Z(7) + 250, y: 700, w: 520, r: -0.04 }),
  gbig: VX.graph({ key: 'ck_gbig', x: Z(8) + 960, y: 540, w: 1440, h: 900, r: -0.006, cell: 30 }),
  logo: VX.doc({ key: 'ck_logo', src: 'found/s5a-lean-site-home.png', crop: [520, 660, 760, 310], x: 0, y: 0, w: 330, r: 0.04, res: 3, torn: true }),
  num: {},
});

// ---------------------------------------------------------------- helpers
const F = (r, fill = 1) => VX.frame(r, { fill, sy: 540 });                 // frame a world rect edge to edge
const layerZ = (c, cam, h, zn, fn) => { const d = 1 + 0.035 * h, ax = Z(zn) + 960, ay = 540; VX.world(c, { x: ax + (cam.x - ax) * d, y: ay + (cam.y - ay) * d, z: Math.pow(cam.z, d) }, fn); };
const SR = (p, r) => p.S(r[0], r[1], r[2], r[3]);                       // source rect -> local rect
const hlS = (c, p, r, t, t0, t1) => VX.hl(c, SR(p, r), t, t0, t1);
const mid = (b) => [b.x + b.w / 2, b.y + b.h / 2];
// hand-drawn pen stroke through pts (wobbly, seeded, cached), drawn progressively on the 12 fps clock. t == null: fully drawn.
const SK = {};
function sk(c, key, pts, t, at, dur, o = {}) { const q = o.q != null ? o.q : t == null ? 1 : clamp((st(t) - at) / Math.max(0.01, dur)); if (q <= 0) return false;
  const h = SK[key] || (SK[key] = (() => { const d = []; for (let i = 1; i < pts.length; i++) { const n = Math.max(1, Math.ceil(Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) / 14)); for (let k = i === 1 ? 0 : 1; k <= n; k++) d.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k / n, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k / n]); }
    let s = 7; for (const ch of key) s = (s * 31 + ch.charCodeAt(0)) % 9973; const p = DG.hand(d, { amp: o.amp ?? 1.5, seed: s + 1, per: 4 }); return { p, cum: DG.cum(p) }; })());
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.col || RED; c.lineWidth = o.lw || 5; DG.drawPartial(c, h.p, h.cum, h.cum[h.cum.length - 1] * q); c.restore(); return q >= 1; }
const arc = (cx, cy, r, a0, a1, n = 28, ry = r) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + Math.cos(a) * r, cy + Math.sin(a) * ry]; });
function arrowHead(c, key, tip, ang, t, at, o = {}) { const L = o.len || 22, a = ang * Math.PI / 180, p = (d) => [tip[0] - Math.cos(a + d) * L, tip[1] - Math.sin(a + d) * L]; sk(c, key, [p(0.5), tip, p(-0.5)], t, at, 0.17, o); }
function hand(c, text, x, y, t, at, size = 50, r = -0.04, col = RED) { c.save(); c.translate(x, y); c.rotate(r); VX.type(c, text, 0, 0, { t, at, font: VX.font('hand', size), size, col }); c.restore(); }
function tallies(c, n, x, y, cols, o = {}) { const gw = o.gw || 132, rh = o.rh || 110, hh = o.h || 70, R = U.rng(77); c.save(); c.strokeStyle = RED; c.lineWidth = o.lw || 5; c.lineCap = 'round';
  for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), k = i % 5, gx = x + (g % cols) * gw, gy = y + Math.floor(g / cols) * rh, j = (R() - .5) * 6, j2 = (R() - .5) * 6; c.beginPath();
    if (k < 4) { c.moveTo(gx + k * 20 + j, gy + j2); c.lineTo(gx + k * 20 + j2 * 0.6, gy + hh + j); } else { c.moveTo(gx - 14, gy + hh * 0.78 + j); c.lineTo(gx + 76, gy + hh * 0.2 + j2); } c.stroke(); } c.restore(); }
function numerals(v, x, y, size = 200) { const p = pieces(), k = v + '|' + size; return (p.num[k] || (p.num[k] = VX.cutNumerals({ key: 'ck_n' + k, text: VX.fmt(v), x: 0, y: 0, size, r: -0.02, seed: 9 }))).at(x, y, -0.02); }
function taoPrint(c, lt, x, y, w, r) { const playing = lt >= CLIP_AT && lt < CUT.learn; return VX.clipPrint(c, 4, VX.filmT(lt), { x, y, w, r, color: playing, still: playing ? undefined : 0 }); }

// ---------------------------------------------------------------- s5a
function siteDesk(c, p) { p.tweet.at(200, 1130, 0.05).draw(c); p.primes.at(2060, 330, 0.06).draw(c); p.stmt.at(-420, 300, -0.04).draw(c); p.site.draw(c); }
function shotSite(c, s, lt) { const p = pieces(), cam = VX.camera(F([-40, -20, 2000, 1125]), [{ at: 1.3, to: [60, 40, 1800, 1012], ease: 'find', dur: 0.9, fill: 1, sy: 540 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { siteDesk(c, p); VX.chapterCard(c, 'The checker', 110, 135, { t: lt }); p.site.local(c, () => { const b = SR(p.site, [585, 710, 620, 215]); VX.circle(c, b.x + b.w / 2, b.y + b.h / 2, b.w * 0.62, b.h * 0.8, lt, W('s5a', 'Lean'), 0.7); }); }); }
function shotTagline(c, s, lt) { const p = pieces(), cam = VX.camera(F([300, 215, 1300, 731]), [])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { siteDesk(c, p); p.site.local(c, () => { hlS(c, p.site, [1000, 1028, 236, 47], lt, W('s5a', 'programming'), W('s5a', 'language')); hlS(c, p.site, [1240, 1028, 172, 47], lt, W('s5a', 'language'), VX.WE('s5a', 'language'));
    const b = SR(p.site, [559, 1086, 300, 47]); VX.underline(c, b.x, b.y + b.h + 3, b.x + b.w, lt, W('s5a', 'lets'), 0.5); }); }); }
// the real post seen whole + a calendar drawn in pen, crossed off month after month
function shotHuman(c, s, lt) { const p = pieces(), cam = VX.camera(F([Z(1) + 40, 20, 1860, 1046]), [])(lt), t0 = W('s5a', 'check'), tx = W('s5a', 'and');
  VX.desk(c, cam); VX.world(c, cam, () => { p.site.at(Z(1) - 380, 1150, 0.04).draw(c); p.vakilFull.draw(c); p.vakil.draw(c); p.gcal.draw(c);
    p.vakil.local(c, () => hlS(c, p.vakil, [6, 250, 384, 36], lt, W('s5a', 'by'), tx - 0.1));
    VX.label(c, 'Another proof · checked by hand', Z(1) + 110, 545, { size: 28 });
    p.gcal.local(c, () => { const x0 = 84, y0 = 110, cw = 76, ch = 70; sk(c, 'calbox', [[x0, y0], [x0 + cw * 7, y0], [x0 + cw * 7, y0 + ch * 5], [x0, y0 + ch * 5], [x0, y0 - 3]], lt, t0, 0.7, { col: INK, lw: 4 });
      for (let i = 1; i < 7; i++) sk(c, 'calv' + i, [[x0 + cw * i, y0], [x0 + cw * i, y0 + ch * 5]], lt, t0 + 0.6 + i * 0.09, 0.15, { col: INK, lw: 3 });
      for (let j = 1; j < 5; j++) sk(c, 'calh' + j, [[x0, y0 + ch * j], [x0 + cw * 7, y0 + ch * j]], lt, t0 + 1.2 + j * 0.09, 0.15, { col: INK, lw: 3 });
      for (let k = 0; k < 35; k++) { const cx = x0 + cw * (k % 7 + 0.5), cy = y0 + ch * (Math.floor(k / 7) + 0.5), at = W('s5a', 'reading') + k * 0.045; sk(c, 'calx' + k, [[cx - 20, cy - 17], [cx + 20, cy + 17]], lt, at, 0.05, { lw: 4 }); }
      tallies(c, Math.floor(clamp((st(lt) - tx) / 1.1) * 40), 96, 520, 4, { gw: 138, rh: 100, h: 62, lw: 4.5 }); }); }); }
// the real proof seen as a page: the pen runs down the margin line by line, and stops
function shotProof(c, s, lt) { const p = pieces(), d = p.primes, cam = VX.camera(F([Z(2) - 60, -30, 2000, 1125]), [{ at: CUT.proof + 0.1, to: [Z(2) + 60, 30, 1760, 990], ease: 'find', dur: 1.0, fill: 1, sy: 540 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { p.site.at(Z(2) + 1900, 430, 0.035).draw(c); p.tweet.at(Z(2) + 1580, 1010, -0.04).draw(c); p.stmt.at(Z(2) - 560, 900, 0.03).draw(c); d.draw(c);
    d.local(c, () => { const a = SR(d, [772, 2052, 1, 1]), b = SR(d, [772, 2296, 1, 1]), L = SR(d, [945, 2300, 741, 34]), x0 = L.x - 12, x1 = L.x + L.w + 12, y0 = L.y - 4, y1 = L.y + L.h + 4, tb = W('s5a', 'single'), tw = W('s5a', 'won');
      sk(c, 'margin', [[a.x, a.y], [b.x, b.y]], lt, W('s5a', 'computer') - 0.1, 1.3, { lw: 5, amp: 1.2 });
      for (let i = 0; i < 6; i++) { const y = SR(d, [772, 2076 + i * 40, 1, 1]).y; sk(c, 'mt' + i, [[a.x, y], [a.x + 15, y]], lt, W('s5a', 'computer') + 0.1 + i * 0.2, 0.1, { lw: 4 }); }
      sk(c, 'brL', [[x0 + 12, y0], [x0, y0], [x0, y1], [x0 + 12, y1]], lt, tb, 0.3, { lw: 4 }); sk(c, 'brR', [[x1 - 12, y0], [x1, y0], [x1, y1], [x1 - 12, y1]], lt, tb + 0.3, 0.3, { lw: 4 });
      hand(c, 'what if?', x1 + 22, L.y + L.h, lt, W('s5a', 'step'), 40, -0.03);
      const X = SR(d, [772, 2317, 1, 1]); sk(c, 'x1', [[X.x - 17, X.y - 17], [X.x + 17, X.y + 17]], lt, tw, 0.15, { lw: 6 }); sk(c, 'x2', [[X.x + 17, X.y - 17], [X.x - 17, X.y + 17]], lt, tw + 0.17, 0.15, { lw: 6 }); }); }); }

// ---------------------------------------------------------------- s5b
const T_CNT = W('s5b', 'This'), T_LAND = T_CNT + 1.55;
function stackDraw(c, p, lt) { p.gstack.local(c, () => { const n = Math.floor(clamp((st(lt) - T_CNT) / 2.2) * 78), R = U.rng(41);
  for (let i = 0; i < 78; i++) { const y = 860 - i * 10, dx = (R() - .5) * 26, w = 300 + (R() - .5) * 30; if (i < n) sk(c, 'st' + i, [[150 + dx, y], [150 + dx + w, y + (R() - .5) * 3]], null, 0, 1, { col: INK, lw: 2.6, amp: 0.8 }); }
  sk(c, 'stbr', [[505, 866], [530, 866], [530, 70]], lt, T_LAND - 0.1, 0.6, { lw: 4.5 }); arrowHead(c, 'stah', [530, 62], -90, lt, T_LAND + 0.5, { lw: 4.5 }); }); }
function countDesk(c, p, lt) { p.tweet.at(Z(3) + 230, 1160, 0.05).draw(c); p.math.at(Z(3) + 1500, -330, -0.03).draw(c); p.primes.at(Z(3) + 2150, 1270, 0.04).draw(c); p.site.at(Z(3) + 3250, -120, -0.03).draw(c); p.stmtM.draw(c); p.gstack.draw(c); p.waterloo.draw(c);
  p.stmtM.local(c, () => hlS(c, p.stmtM, [1324, 843, 375, 43], lt, W('s5b', 'seventeen'), W('s5b', 'lines') + 0.2)); stackDraw(c, p, lt); }
function shotCount(c, s, lt) { const p = pieces(), cam = VX.camera(F([Z(3) + 150, 90, 1620, 911]), [{ at: CUT.feed + 0.1, to: [Z(3) + 10, 10, 1900, 1069], ease: 'pull', dur: 1.3, fill: 1, sy: 540 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => countDesk(c, p, lt));
  if (st(lt) >= T_CNT) layerZ(c, cam, 2.5, 3, () => numerals(VX.count(lt, T_CNT, 1.55, 10000000, 17374215), Z(3) + 930, 760, 190).draw(c)); }
function shotUnread(c, s, lt) { const p = pieces(), d = p.waterloo, cam = VX.camera(F([Z(3) + 960, 0, 1900, 1069]), [])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { countDesk(c, p, lt); d.local(c, () => hlS(c, d, [200, 382, 310, 38], lt, W('s5b', 'no'), W('s5b', 'read')));
    const a = d.pt(...mid(SR(d, [150, 400, 1, 1]))), b = p.gstack.pt(600, 300); sk(c, 'unarr', [a, [a[0] - 60, a[1] + 150], [b[0] + 60, b[1] + 60], b], lt, W('s5b', 'read'), 0.5, { lw: 4.5, amp: 2.5 }); arrowHead(c, 'unah', b, 200, lt, W('s5b', 'read') + 0.5, { lw: 4.5 }); }); }
function stmtDesk(c, p) { p.tweet.at(Z(4) + 1950, 330, 0.04).draw(c); p.waterloo.at(Z(4) + 2850, 740, -0.02).draw(c); p.remark.at(Z(4) - 620, 900, -0.03).draw(c); p.stmt.draw(c); p.math.draw(c); }
function stmtPen(c, p, lt) { const d = p.stmt, t0 = W('s5b', 'Lean') ; d.local(c, () => { const a = SR(d, [1953, 1183, 500, 43]), b = SR(d, [1027, 1231, 1020, 43]), e = SR(d, [1830, 1229, 222, 46]);
  VX.underline(c, a.x, a.y + a.h + 2, a.x + a.w, lt, t0, 0.45); VX.underline(c, b.x, b.y + b.h + 2, b.x + b.w, lt, t0 + 0.5, 0.6, { seed: 3 }); VX.circle(c, e.x + e.w / 2, e.y + e.h / 2, e.w * 0.62, e.h * 0.95, lt, W('s5b', 'every'), 0.6); }); }
function shotStatement(c, s, lt) { const p = pieces(), cam = VX.camera(F([Z(4) - 330, 250, 2260, 1271]), [{ at: CUT.stmt + 0.05, to: [Z(4) - 230, 320, 2060, 1159], ease: 'find', dur: 1.2, fill: 1, sy: 540 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { stmtDesk(c, p); stmtPen(c, p, lt); }); }
function shotStates(c, s, lt) { const p = pieces(), d = p.stmt, m = p.math, sAt = W('s5b', 'independent'), a = d.pt(...mid(SR(d, [2000, 1410, 10, 40]))), b = m.pt(...mid(SR(m, [830, 770, 10, 20])));
  const cam = VX.camera(F([Z(4) - 60, 180, 3560, 2003]), [{ at: W('s5b', 'confirmed') + 0.1, to: [Z(4) + 1650, 600, 2060, 1159], ease: 'find', dur: 0.9, fill: 1, sy: 540 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { p.primes.at(Z(4) + 2600, 1920, 0.03).draw(c); p.site.at(Z(4) + 2300, -150, -0.02).draw(c); stmtDesk(c, p); stmtPen(c, p, lt);
    m.local(c, () => { const e = SR(m, [857, 759, 454, 32]), l = SR(m, [885, 798, 1336, 32]); VX.circle(c, e.x + e.w / 2, e.y + e.h / 2, e.w * 0.58, e.h * 1.05, lt, W('s5b', 'code'), 0.8); VX.underline(c, l.x, l.y + l.h + 3, l.x + l.w, lt, W('s5b', 'states'), 1.0); });
    VX.string(c, a, b, lt, sAt, 1.0, { sag: 0.1 }); const m0 = m.pt(0, 0); VX.label(c, 'Mathlib', m0[0] + 150, m0[1] - 6, { r: 0.014 }); }); }
// "Peer review is still to come": an empty box drawn beside the remark
function shotPeer(c, s, lt) { const p = pieces(), cam = VX.camera(F([Z(5) + 30, 15, 1880, 1058]), [])(lt), at = W('s5b', 'Peer');
  VX.desk(c, cam); VX.world(c, cam, () => { p.stmt.at(Z(5) - 420, 420, 0.05).draw(c); p.math.at(Z(5) + 2150, 100, -0.04).draw(c); p.waterloo.at(Z(5) + 1650, 1080, 0.04).draw(c); p.remark.draw(c); p.blank.draw(c);
    p.blank.local(c, () => { sk(c, 'pbox', [[150, 70], [440, 78], [436, 250], [146, 244], [150, 66]], lt, at, 0.8, { col: INK, lw: 4, amp: 2 }); hand(c, 'peer review', 160, 330, lt, W('s5b', 'review'), 56, -0.03, INK); });
    const a = p.remark.pt(990, 330), b = p.blank.pt(140, 160); sk(c, 'parr', [a, [a[0] + 90, a[1] - 40], [b[0] - 40, b[1] - 10], b], lt, W('s5b', 'still'), 0.45, { lw: 4.5, amp: 2.5 }); arrowHead(c, 'pah', b, 10, lt, W('s5b', 'still') + 0.45, { lw: 4.5 }); }); }

// ---------------------------------------------------------------- s6a + clip 4
const TAO = { x: Z(6) + 1600, y: 900, w: 1160, r: -0.012 };
function whyDesk(c, p) { const o = Z(6); p.site.at(o + 3250, 60, 0.03).draw(c); p.stmt.at(o + 320, 1150, -0.04).draw(c); p.vakil.at(o + 2900, 1840, 0.03).draw(c); p.math.at(o + 3050, 1260, 0.03).draw(c); p.waterloo.at(o + 2800, 640, -0.03).draw(c); p.primes.at(o + 300, 120, 0.02).draw(c); p.gbig.at(o + 1500, 1900, -0.02).draw(c);
  VX.string(c, [o + 1060, 1100], [o + 1030, 900], null, 0, 1); VX.string(c, [o + 2150, 700], [o + 2360, 620], null, 0, 1); VX.string(c, [o + 2180, 1150], [o + 2320, 1240], null, 0, 1); VX.string(c, [o + 1500, 330], [o + 1560, 560], null, 0, 1); }
function clipMarks(c, lt) { const t0 = CLIP_AT + 1.0; VX.hl(c, [1118, 332, 316, 42], lt, t0, t0 + 0.9); VX.hl(c, [1402, 471, 272, 42], lt, t0 + 5.2, t0 + 6.0); }
function taoLabels(c, lt) { const x = TAO.x - TAO.w / 2 + 40, y = TAO.y - TAO.w * 0.5625 / 2 - 2; VX.label(c, 'Terence Tao · Harvard, 16 Nov 2026', x, y, { size: 30 });
  if (lt >= CLIP_AT) { const k = (TAO.w - 28) / 1920; c.save(); c.translate(TAO.x, TAO.y); c.rotate(TAO.r); c.scale(k, k); c.translate(-960, -540); clipMarks(c, lt); c.restore(); } }
function shotWhy(c, s, lt) { const p = pieces(), cam = VX.camera(F([Z(6) + 800, 60, 1500, 844]), [{ at: CUT.why + 1.05, to: [Z(6) - 150, -130, 3400, 1912], ease: 'pull', dur: 1.4, fill: 1, sy: 540 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { whyDesk(c, p); taoPrint(c, lt, TAO.x, TAO.y, TAO.w, TAO.r); });
  layerZ(c, cam, 2.5, 6, () => { VX.chapterCard(c, 'Why math', Z(6) + 1180, 250, { t: lt - CUT.why }); }); }
function shotTao(c, s, lt) { const p = pieces(), cam = VX.camera(F([Z(6) - 150, -130, 3400, 1912]), [{ at: CUT.tao + 0.05, to: [TAO.x - 900, TAO.y - 505, 1800, 1012], ease: 'find', dur: 0.9, fill: 1, sy: 540 }, { at: CLIP_AT, to: [TAO.x - 780, TAO.y - 450, 1560, 878], ease: 'cut', fill: 1, sy: 540 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { whyDesk(c, p); taoPrint(c, lt, TAO.x, TAO.y, TAO.w, TAO.r); taoLabels(c, lt); });
  layerZ(c, cam, 2.5, 6, () => { VX.chapterCard(c, 'Why math', Z(6) + 1180, 250, { t: 99 }); }); }
function shotClipFull(c, s, lt) { VX.clipFull(c, 4, VX.filmT(lt)); clipMarks(c, lt); VX.label(c, 'Terence Tao · Harvard, 16 Nov 2026', 40, 180, { size: 24 }); }

// ---------------------------------------------------------------- s6b: drawings on one sheet of graph paper
function shotLearn(c, s, lt) { const p = pieces(), o = Z(7), d = p.slide, cam = VX.camera(F([o - 40, -20, 2000, 1125]), [{ at: CUT.learn + 0.1, to: [o + 150, 55, 1740, 979], ease: 'find', dur: 0.9, fill: 1, sy: 540 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { p.stmt.at(o + 2500, 900, 0.04).draw(c); p.math.at(o + 900, -330, -0.02).draw(c); p.waterloo.at(o + 400, 1250, 0.03).draw(c); p.primes.at(o - 180, 560, -0.03).draw(c); d.draw(c);
    d.local(c, () => { hlS(c, d, [1118, 332, 316, 42], 9, 0, 1); hlS(c, d, [1402, 471, 272, 42], 9, 0, 1); const b = SR(d, [812, 514, 524, 42]); VX.underline(c, b.x, b.y + b.h + 2, b.x + b.w, lt, W('s6b', 'how'), 1.0); }); }); }
const LC = [700, 440], LR = 205, NODE = [-90, 30, 150];                        // loop centre, radius, node angles (try, score, again) in sheet px
const T_ARR = [W('s6b', 'try'), W('s6b', 'get'), W('s6b', 'do', 1)], T_RUN = W('s6b', 'well') + 0.4;
const laps = (lt) => { const u = st(lt) - T_RUN; return u <= 0 ? 0 : 0.8 * u + 0.45 * u * u; };
const tallyN = (lt) => Math.min(60, Math.floor(clamp((st(lt) - CUT.tally + 0.3) / 0.24, 0, 10) + clamp(st(lt) - CUT.loop, 0, 4) * 1.5 + laps(lt) * 2.4));
function sheetDraw(c, p, lt, o2 = {}) { const o = Z(8), g = p.gbig;
  p.primes.at(o - 330, 560, -0.03).draw(c); p.slide.at(o + 2200, 30, 0.03).draw(c); p.stmt.at(o + 2260, 1500, 0.03).draw(c); p.site.at(o + 700, -560, 0.02).draw(c); p.waterloo.at(o + 600, 1160, -0.02).draw(c); g.draw(c);
  g.local(c, () => { tallies(c, tallyN(lt), 90, 190, 2, { gw: 140, rh: 96, h: 60, lw: 4.5 });
    for (let k = 0; k < 3; k++) { const a0 = NODE[k] + 16, a1 = NODE[k] + 104, pts = arc(LC[0], LC[1], LR, a0, a1), tip = pts[pts.length - 1]; sk(c, 'arc' + k, pts, lt, T_ARR[k], 0.45, { lw: 5.5, col: INK }); arrowHead(c, 'ah' + k, tip, a1 + 90, lt, T_ARR[k] + 0.45, { lw: 5.5, col: INK, len: 26 }); }
    const cap = [['try', 655, 205], ['score', 925, 590], ['again', 380, 590]]; cap.forEach((q, k) => hand(c, q[0], q[1], q[2], lt, T_ARR[k] + 0.1, 58, -0.03, INK));
    const lp = laps(lt), full = Math.floor(lp); for (let n = 0; n <= Math.min(full, 9) && lp > 0; n++) { const r = LR + 16 + (n % 3) * 9; sk(c, 'lap' + n, arc(LC[0], LC[1], r, -90, 270, 60, r * (0.97 + (n % 2) * 0.05)), null, 0, 1, { lw: 3.2, amp: 3, q: n < full ? 1 : lp - full }); }
    if (o2.verdict) { const tY = W('s6b', 'yes'), tN = W('s6b', 'no'), tS = W('s6b', 'in', 1), tZ = W('s6b', 'almost');
      c.save(); c.translate(1200, 430); c.scale(1.25, 1.25); c.translate(-1200, -430);
      sk(c, 'fk0', [[1090, 200], [1160, 200]], lt, tY - 0.35, 0.2, { col: INK, lw: 5 }); sk(c, 'fk1', [[1160, 200], [1275, 145]], lt, tY, 0.25, { lw: 5.5 }); arrowHead(c, 'fkh1', [1275, 145], -26, lt, tY + 0.25, { lw: 5.5 }); sk(c, 'fk2', [[1160, 200], [1275, 257]], lt, tN, 0.25, { col: INK, lw: 5.5 }); arrowHead(c, 'fkh2', [1275, 257], 26, lt, tN + 0.25, { col: INK, lw: 5.5 });
      sk(c, 'sw0', arc(1200, 430, 74, -90, 275, 44), lt, tS, 0.5, { col: INK, lw: 5 }); sk(c, 'sw1', [[1188, 354], [1188, 334], [1214, 334], [1214, 354]], lt, tS + 0.5, 0.2, { col: INK, lw: 5 }); sk(c, 'sw2', [[1200, 430], [1238, 386]], lt, tS + 0.7, 0.15, { lw: 5.5 }); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; sk(c, 'swt' + i, [[1200 + Math.cos(a) * 58, 430 + Math.sin(a) * 58], [1200 + Math.cos(a) * 68, 430 + Math.sin(a) * 68]], lt, tS + 0.5, 0.1, { col: INK, lw: 3.5, amp: 0 }); }
      sk(c, 'co0', arc(1200, 640, 52, -80, 285, 36, 50), lt, tZ, 0.4, { col: INK, lw: 5 }); sk(c, 'co1', arc(1200, 640, 15, -90, 275, 24, 24), lt, tZ + 0.45, 0.3, { lw: 5 }); c.restore(); } });
  if (o2.lean != null) { const q = g.pt(905, 545), sl = VX.slide(lt, o2.lean), L = p.logo.at(q[0] + 70, q[1] - 20, 0.04); if (sl) { L.draw(c, sl); if (st(lt) > o2.lean + 0.6) VX.circle(c, L.x, L.y, 205, 98, lt, W('s6b', 'perfect'), 0.8); } } }
function shotTally(c, s, lt) { const p = pieces(), o = Z(8), cam = VX.camera(F([o + 240, 150, 800, 450]), [])(lt); VX.desk(c, cam); VX.world(c, cam, () => sheetDraw(c, p, lt)); }
function shotLoop(c, s, lt) { const p = pieces(), o = Z(8), cam = VX.camera(F([o + 240, 150, 800, 450]), [{ at: CUT.loop + 0.02, to: [o + 20, 5, 1880, 1058], ease: 'pull', dur: 1.2, fill: 1, sy: 540 }])(lt); VX.desk(c, cam); VX.world(c, cam, () => sheetDraw(c, p, lt)); }
function shotRL(c, s, lt) { const p = pieces(), o = Z(8), cam = VX.camera(F([o + 250, 60, 1500, 844]), [])(lt); VX.desk(c, cam); VX.world(c, cam, () => sheetDraw(c, p, lt)); }
function shotLean(c, s, lt) { const p = pieces(), o = Z(8), cam = VX.camera(F([o + 20, 5, 1880, 1058]), [])(lt); VX.desk(c, cam); VX.world(c, cam, () => sheetDraw(c, p, lt, { lean: W('s6b', 'Lean') - 0.3 })); }
function shotVerdict(c, s, lt) { const p = pieces(), o = Z(8), cam = VX.camera(F([o + 20, 5, 1880, 1058]), [{ at: CUT.verdict + 0.05, to: [o + 280, 20, 1680, 945], ease: 'find', dur: 0.9, fill: 1, sy: 540 }])(lt); VX.desk(c, cam); VX.world(c, cam, () => sheetDraw(c, p, lt, { lean: 0, verdict: true })); }
})();

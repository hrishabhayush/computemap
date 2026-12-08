// checker chapter (film 156.468–222.368): s5a, s5b, s6a, clip 4, s6b. All times chunk-local.
(() => {
const W = VX.W, C = VX.C, st = VX.st;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const Z = (n) => n * 4000;                                   // each layout gets its own stretch of desk
const CLIP0 = 193.408, CLIP_AT = CLIP0 - 156.468;            // clip 4 starts at 36.94
const CUT = { human: 2.7, tag: 7.2, proof: 9.6, feed: 15.2, unread: 18.6, stmt: 21.9, states: 24.0, peer: 29.3, why: 31.69, tao: 34.7, clipA: CLIP_AT, clipB: 41.8, learn: 46.59, tally: 49.4, loop: 51.9, rl: 55.6, lean: 58.1, verdict: 61.7 };
VX.chunk('checker', {
  assets: ['found/s5a-lean-site-home.png', 'found/s5a-lean-proof-infinite-primes-page.png', 'found/s5b-lean-community-statement-page.png', 'found/s5b-mathlib-riemannhypothesis-page.png',
    'vakil.jpg', 'vakil-crop.jpg', 'waterloo.jpg', 'leantweet-top.jpg', 'leanstatement.jpg', 'alpoge-remark.pdf.png'],
  stills: [[4, 0], [4, 289]],
  shots: [{ from: 0, draw: shotSite }, { from: CUT.human, draw: shotHuman }, { from: CUT.tag, draw: shotTagline }, { from: CUT.proof, draw: shotProof }, { from: CUT.feed, draw: shotFeed }, { from: CUT.unread, draw: shotUnread },
    { from: CUT.stmt, draw: shotStatement }, { from: CUT.states, draw: shotStates }, { from: CUT.peer, draw: shotPeer }, { from: CUT.why, draw: shotWhy }, { from: CUT.tao, draw: shotTao }, { from: CUT.clipA, draw: shotTao },
    { from: CUT.clipB, draw: shotClipFull }, { from: CUT.learn, draw: shotLearn }, { from: CUT.tally, draw: shotTally }, { from: CUT.loop, draw: shotLoop }, { from: CUT.rl, draw: shotRL }, { from: CUT.lean, draw: shotLean }, { from: CUT.verdict, draw: shotVerdict }],
});

// ---------------------------------------------------------------- pieces
let P = null;
const pieces = () => P || (P = {
  site: VX.doc({ key: 'ck_site', src: 'found/s5a-lean-site-home.png', crop: [330, 520, 2900, 1500], x: 1040, y: 600, w: 1560, r: -0.012, res: 3, tape: [[60, 2, -0.5, 80], [1500, 2, 0.5, 80]] }),
  tweet: VX.doc({ key: 'ck_tweet', src: 'leantweet-top.jpg', x: 300, y: 1040, w: 700, r: 0.05, torn: true }),
  stmtS: VX.doc({ key: 'ck_stmtS', src: 'leanstatement.jpg', x: 0, y: 0, w: 760, r: 0.04 }),
  vakilFull: VX.doc({ key: 'ck_vakF', src: 'vakil.jpg', crop: [0, 130, 1520, 1670], x: Z(1) + 1330, y: 640, w: 900, r: 0.045 }),
  vakil: VX.doc({ key: 'ck_vak', src: 'vakil-crop.jpg', x: Z(1) + 730, y: 400, w: 1260, r: -0.018, res: 3, margin: 16, tape: [[50, 2, -0.5, 80], [1210, 2, 0.5, 80]] }),
  cal: VX.sheet({ key: 'ck_cal', x: 0, y: 0, w: 300, h: 326, paint: (g, w, h) => { g.scale(w / 230, w / 230); paintCal(g, 230, 250); } }),
  years: VX.cutNumerals({ key: 'ck_years', text: 'YEARS', x: Z(1) + 1360, y: 880, size: 190, r: 0.03, seed: 12 }),
  primes: VX.doc({ key: 'ck_primes', src: 'found/s5a-lean-proof-infinite-primes-page.png', crop: [640, 1640, 1700, 1000], x: Z(2) + 960, y: 590, w: 1700, r: -0.008, res: 2, tape: [[70, 2, -0.5, 80], [1630, 2, 0.5, 80]] }),
  feed: VX.feed({ key: 'ck_feed', x: Z(3) + 250, y: -190, w: 560, r: -0.95 }),
  feed2: VX.feed({ key: 'ck_feed2', x: Z(3) + 3520, y: 180, w: 560, r: 0.35 }),
  waterloo: VX.doc({ key: 'ck_wat', src: 'waterloo.jpg', crop: [60, 180, 1400, 390], x: Z(3) + 2640, y: 940, w: 1150, r: 0.025, res: 3, torn: true }),
  stmt: VX.doc({ key: 'ck_stmt', src: 'found/s5b-lean-community-statement-page.png', crop: [900, 330, 1800, 1750], x: Z(4) + 800, y: 770, w: 1500, r: -0.01, res: 2, tape: [[60, 2, -0.5, 80], [1440, 2, 0.5, 80]] }),
  math: VX.doc({ key: 'ck_math', src: 'found/s5b-mathlib-riemannhypothesis-page.png', crop: [640, 380, 2100, 760], x: Z(4) + 2700, y: 1180, w: 1500, r: 0.014, res: 3, torn: true }),
  remark: VX.doc({ key: 'ck_remark', src: 'alpoge-remark.pdf.png', crop: [0, 0, 1390, 1000], x: Z(5) + 1010, y: 560, w: 1300, r: -0.03 }),
  peer: VX.card({ key: 'ck_peer', x: Z(5) + 1180, y: 620, w: 900, h: 360, r: 0.02 }),
  slide: VX.doc({ key: 'ck_slide', src: VX.frameN(4, 289), crop: [545, 80, 1375, 920], x: Z(7) + 1130, y: 560, w: 1500, r: 0.012, res: 2, tape: [[60, 2, -0.5, 80], [1440, 2, 0.5, 80]] }),
  taoCrop: VX.print({ key: 'ck_taoCrop', src: VX.frameN(4, 289), crop: [0, 282, 545, 550], x: Z(7) + 250, y: 700, w: 560, r: -0.04 }),
  tally: VX.sheet({ key: 'ck_tally', x: Z(8) + 960, y: 500, w: 620, h: 320, r: -0.015, tint: '#E4DCCF', res: 4, paint: paintTally }),
  strip: VX.sheet({ key: 'ck_strip', x: Z(8) + 960, y: 706, w: 1000, h: 104, r: 0.012, torn: true, res: 3 }),
  note: VX.sheet({ key: 'ck_note', x: 0, y: 0, w: 250, h: 96, r: -0.05, torn: true, tint: '#E4DCCF' }),
  feed3: VX.feed({ key: 'ck_feed3', x: Z(8) + 2020, y: -420, w: 560, r: 0.1 }),
  cTry: VX.card({ key: 'ck_try', x: Z(8) + 430, y: 240, w: 540, h: 220, r: -0.03 }),
  cScore: VX.card({ key: 'ck_score', x: Z(8) + 1490, y: 240, w: 540, h: 220, r: 0.025 }),
  cMore: VX.card({ key: 'ck_more', x: Z(8) + 960, y: 868, w: 720, h: 200, r: -0.012 }),
  logo: VX.doc({ key: 'ck_logo', src: 'found/s5a-lean-site-home.png', crop: [520, 660, 760, 310], x: Z(8) + 1490, y: 240, w: 600, r: 0.03, res: 3, torn: true }),
  thm: VX.doc({ key: 'ck_thm', src: 'found/s5a-lean-proof-infinite-primes-page.png', crop: [840, 2045, 1180, 250], x: Z(9) + 470, y: 360, w: 800, r: -0.03, res: 3, torn: true }),
  slip: VX.sheet({ key: 'ck_slip', x: Z(9) + 1130, y: 560, w: 400, h: 620, r: 0.03, torn: true, paint: paintSlip }),
  tag: VX.sheet({ key: 'ck_tag', x: Z(9) + 1600, y: 500, w: 520, h: 300, r: -0.06, tint: '#CFB195', paint: paintTag }),
  num: {},
});
function paintCal(g, w, h) { g.fillStyle = C.redFill; g.fillRect(0, 0, w, 46); g.fillStyle = 'rgba(29,26,22,.5)'; g.lineWidth = 1; g.strokeStyle = 'rgba(29,26,22,.35)';
  for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) { g.strokeRect(14 + i * 29, 62 + j * 35, 29, 35); g.fillRect(19 + i * 29, 68 + j * 35, 7, 3); } g.fillStyle = '#1b1b1a'; g.beginPath(); g.arc(60, 14, 6, 0, 7); g.arc(w - 60, 14, 6, 0, 7); g.fill(); }
function paintTally(g, w, h) { g.strokeStyle = 'rgba(70,84,92,.3)'; g.lineWidth = 1; for (let y = 84; y < h - 20; y += 78) { g.beginPath(); g.moveTo(24, y + 66); g.lineTo(w - 24, y + 66); g.stroke(); } g.strokeStyle = 'rgba(182,82,85,.5)'; g.beginPath(); g.moveTo(24, 70); g.lineTo(w - 24, 70); g.stroke(); }
function paintSlip(g, w, h) { g.strokeStyle = 'rgba(29,26,22,.4)'; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(24, 96); g.lineTo(w - 24, 96); g.moveTo(24, h - 110); g.lineTo(w - 24, h - 110); g.stroke(); g.setLineDash([]);
  g.fillStyle = 'rgba(29,26,22,.6)'; for (let i = 0; i < 26; i++) g.fillRect(40 + i * 12.4, h - 86, (i * 7) % 3 ? 4 : 8, 54); g.font = VX.font('cap', 26); g.letterSpacing = '4px'; g.fillStyle = 'rgba(29,26,22,.7)'; g.fillText('LEAN KERNEL', 40, 66); }
function paintTag(g, w, h) { g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(0, 0); g.lineTo(70, 0); g.lineTo(0, 80); g.closePath(); g.fill(); g.beginPath(); g.moveTo(0, h); g.lineTo(70, h); g.lineTo(0, h - 80); g.closePath(); g.fill(); g.beginPath(); g.arc(62, h / 2, 17, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over';
  g.strokeStyle = 'rgba(29,26,22,.45)'; g.lineWidth = 3; g.beginPath(); g.arc(62, h / 2, 24, 0, 7); g.stroke(); }

// ---------------------------------------------------------------- helpers
const F = (r, fill = 1) => VX.frame(r, { fill, sy: 540 });                 // frame a world rect edge to edge
const layerZ = (c, cam, h, zn, fn) => { const d = 1 + 0.035 * h, ax = Z(zn) + 960, ay = 540; VX.world(c, { x: ax + (cam.x - ax) * d, y: ay + (cam.y - ay) * d, z: Math.pow(cam.z, d) }, fn); };   // parallax about the zone's own centre (VX.layer pivots on the desk origin)
const SR = (p, r) => p.S(r[0], r[1], r[2], r[3]);                       // source rect -> local rect
const hlS = (c, p, r, t, t0, t1) => VX.hl(c, SR(p, r), t, t0, t1);
const mid = (b) => [b.x + b.w / 2, b.y + b.h / 2];
function dashedBox(c, x, y, w, h, r = -0.06) { c.save(); c.translate(x, y); c.rotate(r); c.strokeStyle = 'rgba(29,26,22,.55)'; c.lineWidth = 3; c.setLineDash([12, 9]); c.strokeRect(-w / 2, -h / 2, w, h); c.restore(); }
function redStamp(c, text, x, y, t, at, size = 90, r = 0.07) { if (st(t) < at - 1e-6) return; const big = st(t) < at + 1 / 12 - 1e-6 ? 1.14 : 1; c.save(); c.translate(x, y); c.rotate(r); c.scale(big, big); c.globalAlpha = 0.9; c.font = VX.font('label', size); c.letterSpacing = (size * 0.06) + 'px'; const w = c.measureText(text).width + size * 0.7, h = size * 1.5;
  c.strokeStyle = C.redHi || '#b8433f'; c.fillStyle = C.redHi || '#b8433f'; c.lineWidth = size * 0.075; c.strokeRect(-w / 2, -h / 2, w, h); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, size * 0.03, size * 0.06); c.restore(); }
function penPath(c, pts, t, at, dur = 0.4, lw = 5) { const q = clamp((st(t) - at) / dur); if (q <= 0) return; let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } let left = tot * q;
  c.save(); c.strokeStyle = C.redHi || '#b8433f'; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length && left > 0; i++) { const k = Math.min(1, left / seg[i - 1]); c.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k); left -= seg[i - 1]; } c.stroke(); c.restore(); }
function hand(c, text, x, y, t, at, size = 50, r = -0.04) { c.save(); c.translate(x, y); c.rotate(r); VX.type(c, text, 0, 0, { t, at, font: VX.font('hand', size), size, col: C.redHi || '#b8433f' }); c.restore(); }
// tally marks in red pen: n marks, groups of five, in a box of `cols` groups per row
function tallies(c, n, x, y, cols, o = {}) { const gw = o.gw || 132, rh = o.rh || 110, hh = o.h || 70, R = U.rng(77); c.save(); c.strokeStyle = C.redHi || '#b8433f'; c.lineWidth = o.lw || 5; c.lineCap = 'round';
  for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), k = i % 5, gx = x + (g % cols) * gw, gy = y + Math.floor(g / cols) * rh, j = (R() - .5) * 6, j2 = (R() - .5) * 6; c.beginPath();
    if (k < 4) { c.moveTo(gx + k * 20 + j, gy + j2); c.lineTo(gx + k * 20 + j2 * 0.6, gy + hh + j); } else { c.moveTo(gx - 14, gy + hh * 0.78 + j); c.lineTo(gx + 76, gy + hh * 0.2 + j2); } c.stroke(); } c.restore(); }
const feedRow = (ticked, num = (i) => i + 1) => (c, i, y, rowH) => { const ind = ((i * 7) % 4) * 24, w = 90 + ((i * 37) % 9) * 30; c.fillStyle = 'rgba(29,26,22,.62)'; c.font = VX.font('cap', 14); c.textBaseline = 'middle'; c.fillText(VX.fmt(num(i)), 44, y + 12);
  c.fillStyle = 'rgba(29,26,22,.5)'; c.fillRect(150 + ind, y + 8, Math.min(w, 330 - ind), 6); if ((i * 13) % 5 === 0) c.fillRect(150 + ind + Math.min(w, 330 - ind) + 12, y + 8, 34, 6); if (i < ticked) { c.strokeStyle = 'rgba(29,26,22,.5)'; c.lineWidth = 3.2; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(491, y + 11); c.lineTo(497, y + 18); c.lineTo(511, y + 3); c.stroke(); } };
const FEED2_ROWS = 57, feed2Ticked = (lt) => Math.floor(clamp((st(lt) - CUT.unread - 0.3) / 2.6) * (FEED2_ROWS + 1));
const feedLen = (lt) => 760 + 2600 * MO.cubicOut(clamp((st(lt) - 15.25) / 2.3));
const feedTicked = (lt) => Math.floor(clamp((st(lt) - 15.5) / 6.2) ** 0.8 * 150);
function numerals(v, x, y, size = 200) { const p = pieces(), k = v + '|' + size; return (p.num[k] || (p.num[k] = VX.cutNumerals({ key: 'ck_n' + k, text: VX.fmt(v), x: 0, y: 0, size, r: -0.02, seed: 9 }))).at(x, y, -0.02); }
function taoPrint(c, lt, x, y, w, r, o = {}) { const playing = lt >= CLIP_AT && lt < CUT.learn; return VX.clipPrint(c, 4, VX.filmT(lt), { x, y, w, r, color: playing, still: playing ? undefined : (o.still ?? 0) }); }

// ---------------------------------------------------------------- s5a
function siteDesk(c, p, lt) { p.tweet.draw(c); p.stmtS.at(1900, 1010, 0.05).draw(c); p.primes.at(2560, 240, 0.06).draw(c); p.site.draw(c); }
function shotSite(c, s, lt) { const p = pieces(), cam = VX.camera(F([120, 60, 1840, 1035]), [{ at: 1.3, to: p.site.rectS(480, 560, 1560, 760), ease: 'find', dur: 0.9, fill: 0.95 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { siteDesk(c, p, lt); VX.chapterCard(c, 'The checker', 170, 215, { t: lt }); p.site.local(c, () => { const b = SR(p.site, [585, 710, 620, 215]); VX.circle(c, b.x + b.w / 2, b.y + b.h / 2, b.w * 0.62, b.h * 0.8, lt, W('s5a', 'Lean'), 0.7); }); }); }
function shotTagline(c, s, lt) { const p = pieces(), cam = VX.camera(p.site.rectS(500, 940, 1330, 330), [])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { siteDesk(c, p, lt); p.site.local(c, () => { hlS(c, p.site, [1000, 1028, 236, 47], lt, W('s5a', 'programming'), W('s5a', 'language')); hlS(c, p.site, [1240, 1028, 172, 47], lt, W('s5a', 'language'), VX.WE('s5a', 'language'));
    const b = SR(p.site, [559, 1086, 300, 47]); VX.underline(c, b.x, b.y + b.h + 3, b.x + b.w, lt, W('s5a', 'lets'), 0.5); }); }); }
function shotHuman(c, s, lt) { const p = pieces(), cam = VX.camera(F([Z(1) + 60, 30, 1800, 1012]), [])(lt), n = Math.floor(clamp((st(lt) - W('s5a', 'and')) * 12, 0, 22)), R = U.rng(5);
  VX.desk(c, cam); VX.world(c, cam, () => { p.vakilFull.draw(c); p.site.at(Z(1) + 380, 1230, 0.04).draw(c); p.vakil.draw(c);
    p.vakil.local(c, () => { hlS(c, p.vakil, [6, 250, 384, 36], lt, W('s5a', 'by'), W('s5a', 'and') - 0.1); });
    for (let i = 0; i < 22; i++) { const x = Z(1) + 930 + (i % 6) * 160 + (R() - .5) * 70, y = 800 + Math.floor(i / 6) * 50 + (R() - .5) * 70, r = (R() - .5) * 0.7; if (i < n) p.cal.at(x, y, r).draw(c); }
    VX.label(c, 'Another proof · checked by hand', Z(1) + 120, 640, {}); if (VX.on(lt, W('s5a', 'that'))) { const nt = p.note.at(Z(1) + 640, 745, -0.04); nt.draw(c); nt.local(c, () => hand(c, 'months…', 22, 66, lt, W('s5a', 'that') + 0.05, 60, 0)); } });
  if (VX.on(lt, W('s5a', 'years'))) layerZ(c, cam, 2.5, 1, () => p.years.draw(c)); }
function shotProof(c, s, lt) { const p = pieces(), d = p.primes, bad = W('s5a', 'single'), cam = VX.camera(F(d.rectS(645, 1780, 1690, 860), 1), [{ at: W('s5a', 'If') - 0.05, to: d.rectS(690, 2090, 1440, 440), ease: 'punch', fill: 1, sy: 540 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { p.site.at(Z(2) + 300, -250, -0.03).draw(c); p.tweet.at(Z(2) + 1750, 1090, -0.04).draw(c); d.draw(c);
    d.local(c, () => { for (let i = 0; i < 6; i++) { const b = SR(d, [735, 2060 + i * 40, 30, 33]); VX.tick(c, b.x + 10, b.y + b.h / 2, 26, lt, W('s5a', 'computer') - 0.05 + i * 0.2); }
      const L = SR(d, [945, 2300, 741, 34]), x0 = L.x - 16, x1 = L.x + L.w + 16, y0 = L.y - 5, y1 = L.y + L.h + 5; penPath(c, [[x0 + 16, y0], [x0, y0], [x0, y1], [x0 + 16, y1]], lt, bad, 0.3); penPath(c, [[x1 - 16, y0], [x1, y0], [x1, y1], [x1 - 16, y1]], lt, bad + 0.3, 0.3);
      hand(c, "if this step didn't follow…", SR(d, [1330, 0, 1, 1]).x, L.y - 8, lt, W('s5a', 'step'), 50, -0.02);
      const sb = SR(d, [1800, 2400, 400, 110]); dashedBox(c, sb.x + sb.w / 2, sb.y + sb.h / 2, sb.w, sb.h); const q = SR(d, [735, 2300, 30, 33]); hand(c, '?', q.x - 2, q.y + q.h, lt, bad + 0.5, 60, 0); });
    const lp = d.pt(...mid(SR(d, [1800, 2400, 400, 110]))); VX.label(c, 'Not accepted', lp[0] - 330, lp[1], { t: lt, at: W('s5a', 'it', 1) - 0.2, r: -0.06 }); }); }

// ---------------------------------------------------------------- s5b
function feedDesk(c, p, lt) { p.stmtS.at(Z(3) + 1560, 170, 0.06).draw(c); p.tweet.at(Z(3) + 330, 1010, 0.06).draw(c); p.primes.at(Z(3) + 1500, 1900, -0.04).draw(c); p.stmt.at(Z(3) + 3300, 250, 0.05).draw(c);
  p.feed.drawLen(c, feedLen(lt), feedRow(feedTicked(lt))); p.feed2.drawLen(c, FEED2_ROWS * 22 + 6, feedRow(feed2Ticked(lt), (i) => 17374215 - (FEED2_ROWS - 1 - i))); p.waterloo.draw(c);
  p.feed2.local(c, () => VX.circle(c, 78, (FEED2_ROWS - 1) * 22 + 12, 62, 17, lt, W('s5b', 'all') - 0.3, 0.6, { lw: 4 })); }
function feedCount(c, p, lt, cam) { const t0 = W('s5b', 'This'), t1 = t0 + 1.55; if (st(lt) < t0) return; const v = VX.count(lt, t0, t1 - t0, 10000000, 17374215);
  layerZ(c, cam, 2.5, 3, () => { numerals(v, Z(3) + 980, 600, 205).draw(c); VX.label(c, 'lines of Lean', Z(3) + 1160, 790, { t: lt, at: t1 + 0.1, r: -0.02, size: 48 }); }); }
function shotFeed(c, s, lt) { const p = pieces(), cam = VX.camera(F([Z(3) + 180, 130, 1600, 900]), [{ at: CUT.feed + 0.1, to: [Z(3) + 20, 30, 1920, 1080], sy: 540, ease: 'pull', dur: 1.5, fill: 1 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => feedDesk(c, p, lt)); feedCount(c, p, lt, cam); }
function shotUnread(c, s, lt) { const p = pieces(), cam = VX.camera(F([Z(3) + 700, 260, 1800, 1012]), [{ at: CUT.unread + 0.1, to: [Z(3) + 1760, 440, 1760, 990], ease: 'find', dur: 1.3, fill: 1, sy: 540 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { feedDesk(c, p, lt); const d = p.waterloo;
    d.local(c, () => { hlS(c, d, [200, 382, 310, 38], lt, W('s5b', 'no'), W('s5b', 'read')); });
    const a = d.pt(0, 0); VX.label(c, 'No person had read it all', a[0] + 30, a[1] - 8, { t: lt, at: W('s5b', 'no') - 0.2, r: 0.025 }); });
  feedCount(c, p, lt, cam); }
function stmtDesk(c, p, lt) { p.tweet.at(Z(4) + 1900, 330, 0.04).draw(c); p.waterloo.at(Z(4) + 2780, 560, -0.02).draw(c); p.stmt.draw(c); p.math.draw(c); }
const STAMP_AT = W('s5b', 'checked');
function stmtPen(c, p, lt) { const d = p.stmt; d.local(c, () => { hlS(c, d, [1953, 1183, 500, 43], lt, W('s5b', 'Lean') - 0.1, STAMP_AT); hlS(c, d, [1027, 1231, 1020, 43], lt, STAMP_AT, W('s5b', 'line', 1));
  const b = SR(d, [2230, 1095, 10, 10]); VX.stamp(c, 'Checked', b.x, b.y, { t: lt, at: STAMP_AT, size: 92, r: -0.1 }); }); }
function shotStatement(c, s, lt) { const p = pieces(), d = p.stmt, cam = VX.camera(d.rectS(940, 360, 1720, 640), [{ at: STAMP_AT - 0.3, to: d.rectS(980, 900, 1600, 460), ease: 'punch', fill: 0.92 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { stmtDesk(c, p, lt); stmtPen(c, p, lt); }); }
function shotStates(c, s, lt) { const p = pieces(), d = p.stmt, m = p.math, sAt = W('s5b', 'confirmed') - 0.1, a = d.pt(...mid(SR(d, [2000, 1410, 10, 40]))), b = m.pt(...mid(SR(m, [830, 770, 10, 20])));
  const cam = VX.camera(d.rectS(940, 1150, 1720, 760), [{ at: sAt, to: [Z(4) + 1150, 560, 2300, 1100], ease: 'pull', dur: 1.0, fill: 1, sy: 540 }, { at: W('s5b', 'code') - 0.5, to: m.rectS(760, 400, 1620, 600), ease: 'find', dur: 0.8, fill: 1, sy: 540 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { stmtDesk(c, p, lt); stmtPen(c, p, lt);
    d.local(c, () => hlS(c, d, [1090, 1407, 905, 44], lt, W('s5b', 'independent'), W('s5b', 'confirmed')));
    m.local(c, () => { hlS(c, m, [857, 759, 454, 32], lt, W('s5b', 'code'), W('s5b', 'states')); hlS(c, m, [885, 798, 1336, 32], lt, W('s5b', 'states'), VX.WE('s5b', 'hypothesis')); const e = SR(m, [2028, 794, 200, 40]); VX.circle(c, e.x + e.w / 2, e.y + e.h / 2, e.w * 0.6, e.h * 0.9, lt, W('s5b', 'hypothesis') + 0.3, 0.7); });
    VX.string(c, a, b, lt, sAt, 1.0, { sag: 0.1 });
    const w0 = p.waterloo.at(Z(4) + 2780, 560, -0.02).pt(30, 0); VX.label(c, 'Independent re-check', w0[0], w0[1] - 4, { r: -0.02 });
    const m0 = m.pt(0, 0); VX.label(c, 'Mathlib: the statement', m0[0] + 150, m0[1] - 6, { t: lt, at: W('s5b', 'code') - 0.2, r: 0.014 }); }); }
function shotPeer(c, s, lt) { const p = pieces(), cam = VX.camera(F([Z(5) - 560, 150, 1700, 956]), [{ at: CUT.peer + 0.05, to: [Z(5) - 60, 130, 1700, 956], ease: 'find', dur: 0.9, fill: 1, sy: 540 }])(lt), at = W('s5b', 'Peer'), sc = p.stmt.at(Z(5) - 250, 700, 0.05);
  VX.desk(c, cam); VX.world(c, cam, () => { sc.draw(c); sc.local(c, () => { const b = SR(p.stmt, [2230, 1095, 10, 10]); VX.stamp(c, 'Checked', b.x, b.y, { size: 92, r: -0.1 }); }); p.math.at(Z(5) + 2200, 190, -0.04).draw(c); p.waterloo.at(Z(5) + 2150, 1000, 0.05).draw(c); p.remark.draw(c); p.peer.draw(c);
    p.peer.local(c, () => { VX.type(c, 'Peer review:\nstill to come.', 56, 150, { t: lt, at, rate: 17, font: VX.font('serifB', 66), size: 66 }); VX.underline(c, 56, 250, 520, lt, W('s5b', 'still'), 0.6); dashedBox(c, 720, 250, 250, 110, -0.08); });
    VX.pin(c, ...p.peer.pt(450, 22)); }); }

// ---------------------------------------------------------------- s6a + clip 4
const TAO = { x: Z(6) + 1600, y: 900, w: 1160, r: -0.012 };
function whyDesk(c, p, lt) { const o = Z(6); p.site.at(o + 3150, 40, 0.03).draw(c); p.stmt.at(o + 420, 1150, -0.04).draw(c); p.vakil.at(o + 2900, 1820, 0.03).draw(c); p.math.at(o + 2950, 1260, 0.03).draw(c); p.waterloo.at(o + 2800, 640, -0.03).draw(c); p.primes.at(o + 900, 2060, 0.02).draw(c); p.tweet.at(o + 1900, 1700, -0.03).draw(c);
  const f = p.feed; c.save(); c.translate(Z(6) - Z(3) - 300, 0); f.drawLen(c, 2500, feedRow(200)); c.restore();
  p.stmt.at(o + 420, 1150, -0.04).local(c, () => { const b = SR(p.stmt, [2230, 1095, 10, 10]); VX.stamp(c, 'Checked', b.x, b.y, { size: 92, r: -0.1 }); });
  VX.string(c, [o + 1130, 1100], [o + 1030, 900], null, 0, 1); VX.string(c, [o + 2150, 700], [o + 2300, 620], null, 0, 1); VX.string(c, [o + 2180, 1150], [o + 2230, 1240], null, 0, 1); VX.string(c, [o + 1500, 330], [o + 1560, 560], null, 0, 1); }
// pen work ON the live clip: the slide's own phrases, in clip-frame px (the slide is static for the whole clip)
function clipMarks(c, lt) { const t0 = CLIP_AT + 1.0; VX.hl(c, [1118, 332, 316, 42], lt, t0, t0 + 0.9); VX.hl(c, [1446, 332, 182, 42], lt, t0 + 2.5, t0 + 3.2); VX.hl(c, [812, 375, 430, 42], lt, t0 + 5.0, t0 + 6.0);
  VX.underline(c, 1403, 518, 1672, lt, t0 + 7.3, 0.5, { lw: 6 }); VX.underline(c, 814, 561, 985, lt, t0 + 7.8, 0.4, { lw: 6 }); }
function taoLabels(c, lt) { const p = pieces(), x = TAO.x - TAO.w / 2 + 40, y = TAO.y - TAO.w * 0.5625 / 2 - 2; VX.label(c, 'Terence Tao', x, y, {}); if (lt >= CLIP_AT) VX.label(c, 'Harvard Science Book Talks, 16 Nov 2026', x + 330, y, { size: 24 });
  if (lt >= CLIP_AT) { const k = (TAO.w - 28) / 1920; c.save(); c.translate(TAO.x, TAO.y); c.rotate(TAO.r); c.scale(k, k); c.translate(-960, -540); clipMarks(c, lt); c.restore(); }
  if (VX.on(lt, W('s6a', 'finds')) && lt < CLIP_AT) { const n = p.note.at(TAO.x - 250, TAO.y + 150, -0.05); n.draw(c); n.local(c, () => hand(c, 'strange?', 26, 66, lt, W('s6a', 'strange') - 0.1, 62, 0)); } }
function shotWhy(c, s, lt) { const p = pieces(), cam = VX.camera(F([Z(6) + 900, 170, 1300, 731]), [{ at: CUT.why + 1.05, to: [Z(6) - 150, -130, 3400, 1912], ease: 'pull', dur: 1.4, fill: 1, sy: 540 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { whyDesk(c, p, lt); taoPrint(c, lt, TAO.x, TAO.y, TAO.w, TAO.r); });
  layerZ(c, cam, 2.5, 6, () => { numerals(17374215, Z(6) + 1560, 110, 230).draw(c); VX.chapterCard(c, 'Why math', Z(6) + 1180, 390, { t: lt - CUT.why }); }); }
function shotTao(c, s, lt) { const p = pieces(), cam = VX.camera(F([Z(6) - 150, -130, 3400, 1912]), [{ at: CUT.tao + 0.05, to: [TAO.x - 640, TAO.y - 345, 1130, 636], ease: 'find', dur: 0.9, fill: 1, sy: 540 }, { at: CLIP_AT, to: [TAO.x - 680, TAO.y - 402, 1360, 765], ease: 'cut', fill: 1, sy: 540 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { whyDesk(c, p, lt); taoPrint(c, lt, TAO.x, TAO.y, TAO.w, TAO.r); taoLabels(c, lt); });
  layerZ(c, cam, 2.5, 6, () => { numerals(17374215, Z(6) + 1560, 110, 230).draw(c); VX.chapterCard(c, 'Why math', Z(6) + 1180, 390, { t: 99 }); }); }
function shotClipFull(c, s, lt) { VX.clipFull(c, 4, VX.filmT(lt)); clipMarks(c, lt); VX.label(c, 'Terence Tao', 56, 150, {}); VX.label(c, 'Harvard, 16 Nov 2026', 56, 197, { size: 24 }); }

// ---------------------------------------------------------------- s6b
function shotLearn(c, s, lt) { const p = pieces(), o = Z(7), d = p.slide, cam = VX.camera(F([o + 0, 40, 1900, 1069]), [{ at: CUT.learn + 0.1, to: d.rectS(770, 280, 990, 300), ease: 'find', dur: 0.85, fill: 0.94, sy: 540 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { p.stmt.at(o + 2500, 900, 0.04).draw(c); p.math.at(o + 900, -330, -0.02).draw(c); p.waterloo.at(o + 500, 1250, 0.03).draw(c); d.draw(c); p.taoCrop.draw(c);
    d.local(c, () => { for (const r of [[1118, 332, 316, 42], [1446, 332, 182, 42], [812, 375, 430, 42]]) hlS(c, d, r, 9, 0, 1); hlS(c, d, [1402, 471, 272, 42], lt, W('s6b', 'how'), W('s6b', 'models')); hlS(c, d, [812, 514, 524, 42], lt, W('s6b', 'models'), W('s6b', 'learn') + 0.1); });
    const a = p.taoCrop.pt(20, 0); VX.label(c, "Tao's slide", a[0], a[1] + 6, { size: 28 }); }); }
// one dense composition for 49.4–61.7: the loop on top of the real proof page, score sheet inside the string
const LOOP = () => { const o = Z(8); return [[o + 700, 236], [o + 1222, 236], [o + 1500, 352], [o + 1290, 770], [o + 640, 772], [o + 420, 352]]; };
const T_TRY = W('s6b', 'try'), T_SC = W('s6b', 'get'), T_MORE = W('s6b', 'do', 1), T_CLOSE = W('s6b', 'well'), T_RUN = T_CLOSE + 0.45, T_RL = W('s6b', 'called') - 0.25;
const laps = (lt) => { const u = st(lt) - T_RUN; return u <= 0 ? 0 : 0.9 * u + 0.5 * u * u; };
const tallyN = (lt) => Math.min(60, Math.floor(clamp((st(lt) - CUT.tally + 0.3) / 0.24, 0, 10) + clamp(st(lt) - CUT.loop, 0, 4) * 1.5 + laps(lt) * 2.2));
function loopDesk(c, p, lt, o2 = {}) { const o = Z(8), L = LOOP();
  p.stmt.at(o - 620, 760, -0.04).draw(c); p.site.at(o + 2760, 1300, 0.04).draw(c); p.math.at(o + 2700, 330, -0.03).draw(c); p.slide.at(o - 330, -420, -0.03).draw(c); p.waterloo.at(o + 160, 1300, 0.04).draw(c);
  p.primes.at(o + 960, 560, -0.02).draw(c); p.feed3.drawLen(c, 1900, feedRow(200, (i) => 17374215 - (85 - i)));
  p.tally.draw(c); p.tally.local(c, () => { tallies(c, tallyN(lt), 44, 92, 4, { gw: 142, rh: 78, h: 50, lw: 4.5 }); VX.label(c, 'Scorekeeper', 24, 36, { t: lt, at: W('s6b', 'scorekeeper') - 0.1, size: 28 }); });
  if (VX.on(lt, T_TRY)) p.cTry.draw(c); if (VX.on(lt, T_SC)) p.cScore.draw(c); if (VX.on(lt, T_MORE)) p.cMore.draw(c);
  const f = (k) => VX.font('serifB', k);
  p.cTry.local(c, () => VX.type(c, 'Try\nsomething', 44, 112, { t: lt, at: T_TRY, font: f(58), size: 58 }));
  if (!o2.lean || st(lt) < o2.lean) p.cScore.local(c, () => VX.type(c, 'Get a\nscore', 44, 112, { t: lt, at: T_SC + 0.1, font: f(58), size: 58 }));
  p.cMore.local(c, () => VX.type(c, 'Do more of what\nscored well', 44, 96, { t: lt, at: T_MORE, rate: 22, font: f(56), size: 56 }));
  if (o2.lean) { const sl = VX.slide(lt, o2.lean); if (sl) p.logo.draw(c, sl); }
  if (VX.on(lt, T_RL - 0.1)) { p.strip.draw(c); p.strip.local(c, () => VX.type(c, 'REINFORCEMENT LEARNING', 40, 76, { t: lt, at: T_RL, rate: 30, font: VX.font('label', 60), size: 60, track: 2 })); }
  VX.string(c, L[0], L[1], lt, T_SC - 0.4, 0.4); VX.string(c, L[2], L[3], lt, T_MORE - 0.4, 0.4, { sag: 0.1 }); VX.string(c, L[4], L[5], lt, T_CLOSE, 0.4, { sag: -0.1 });
  const lp = laps(lt); if (lp > 0) { const pts = [...L, L[0]], seg = (lp % 1) * 6, i = Math.floor(seg), q = seg - i, x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * q, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * q;
    c.save(); c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.arc(x + 4, y + 7, 20, 0, 7); c.fill(); c.fillStyle = C.redFill; c.beginPath(); c.arc(x, y, 20, 0, 7); c.fill(); c.fillStyle = C.red; c.beginPath(); c.arc(x - 3, y - 3, 14, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.arc(x - 7, y - 7, 5, 0, 7); c.fill(); c.restore(); } }
function shotTally(c, s, lt) { const p = pieces(), cam = VX.camera(F(p.tally.rect(0, 0, 400, 225), 1), [])(lt); VX.desk(c, cam); VX.world(c, cam, () => loopDesk(c, p, lt)); }
function shotLoop(c, s, lt) { const p = pieces(), o = Z(8), cam = VX.camera(F([o + 150, 40, 1620, 720]), [{ at: T_MORE - 0.5, to: [o + 60, 80, 1800, 1012], ease: 'pull', dur: 1.0, fill: 1, sy: 540 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => loopDesk(c, p, lt)); }
function shotRL(c, s, lt) { const p = pieces(), o = Z(8), cam = VX.camera(F([o - 240, -70, 2400, 1350]), [])(lt); VX.desk(c, cam); VX.world(c, cam, () => loopDesk(c, p, lt)); }
function shotLean(c, s, lt) { const p = pieces(), o = Z(8), at = W('s6b', 'Lean'), cam = VX.camera(F([o + 60, 80, 1800, 1012]), [{ at: at - 0.9, to: [o + 820, -60, 1240, 698], ease: 'find', dur: 1.0, fill: 1, sy: 540 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { loopDesk(c, p, lt, { lean: at }); VX.tick(c, o + 1850, 236, 110, lt, at + 0.7, { lw: 16 }); VX.label(c, 'The perfect scorekeeper', o + 1210, 420, { t: lt, at: W('s6b', 'perfect'), r: 0.02 }); }); }
function shotVerdict(c, s, lt) { const p = pieces(), o = Z(9), tY = W('s6b', 'yes'), tN = W('s6b', 'no'), tS = W('s6b', 'in', 1), tP = W('s6b', 'for'), cam = VX.camera(F([o + 30, 150, 960, 540]), [{ at: tN + 0.1, to: [o + 30, 60, 1860, 1046], ease: 'pull', dur: 0.85, fill: 1, sy: 540 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { p.math.at(o + 900, 1150, 0.02).draw(c); p.stmt.at(o + 2250, 1250, 0.06).draw(c); p.site.at(o + 1300, -420, -0.02).draw(c); p.cMore.at(o + 2050, 150, 0.1).draw(c);
    p.primes.at(o + 380, 600, 0.02).draw(c); p.thm.at(o + 520, 720, 0.035).draw(c); p.thm.draw(c);
    p.thm.local(c, () => VX.stamp(c, 'Yes', 590, 150, { t: lt, at: tY, size: 120, r: -0.1 }));
    p.thm.at(o + 520, 720, 0.035).local(c, () => { c.save(); c.translate(360, 76); c.rotate(-0.012); c.shadowColor = 'rgba(0,0,0,.28)'; c.shadowBlur = 6; c.shadowOffsetY = 3; c.fillStyle = '#E4DCCF'; c.fillRect(-330, -17, 660, 34); c.restore(); hand(c, '?', 340, 96, lt, tN - 0.4, 60, 0); redStamp(c, 'NO', 640, 112, lt, tN, 78); });
    { p.slip.draw(c); p.slip.local(c, () => { if (VX.on(lt, W('s6b', 'seconds'))) VX.type(c, 'CHECKED\nIN SECONDS', 40, 250, { font: VX.font('label', 46), size: 46 }); }); }
    { p.tag.draw(c); p.tag.local(c, () => { if (VX.on(lt, W('s6b', 'nothing') - 0.05)) { VX.type(c, 'COST:', 120, 100, { font: VX.font('cap', 34), size: 34, track: 5 }); VX.type(c, 'ALMOST\nNOTHING', 120, 180, { font: VX.font('num', 78), size: 78 }); } });
      const h = p.tag.pt(62, 150); VX.string(c, h, [h[0] - 60, h[1] - 330], lt, tP - 0.1, 0.3, { sag: 0.2 }); } }); }
})();

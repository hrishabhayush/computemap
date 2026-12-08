// "What's next" chapter (film 300.138–367.108). One desk world in zones (A split desk, B skill, C AI Index, D Lean tick, E callback, F other fields, G end card).
(() => {
const W = (l, w, n) => VX.W(l, w, n), WE = (l, w, n) => VX.WE(l, w, n);
const LEAN = 'found/s5b-lean-community-statement-page.png', P37 = 'found/s9a-aiindex2026-ch2-p37-imo.png', TAKE = 'found/s9a-aiindex2026-hai-takeaway-clock.png';
const CUT = { code: 8.6, slow: 14.35, skill: 20.1, index: 25.2, gold: 30.3, clock: 35.05, easy: 38.85, tick: 41.05, tao: 46.6, days: 49.95, score: 52.25, yours: 56.75, end: 61.05 };
VX.chunk('next', {
  assets: [LEAN, 'drug.jpg', 'robot.jpg', 'fed.jpg', 'alpoge-remark.pdf.png', 'tao-freeze.jpg', 'found/s9a-aiindex2026-ch2-cover.png', 'found/s9a-aiindex2026-hai-page-top.png', P37, TAKE,
    'found/s9a-aiindex2026-ch2-p4-highlights.png', 'project-ai-econ-logo-light-512.png', 'found/s3c-riemann1859-werke-p136-title.jpg'],
  shots: [{ from: 0, draw: shotSplit }, { from: CUT.code, draw: shotCode }, { from: CUT.slow, draw: shotSlow }, { from: CUT.skill, draw: shotSkill }, { from: CUT.index, draw: shotIndex },
    { from: CUT.gold, draw: shotGold }, { from: CUT.clock, draw: shotClock }, { from: CUT.easy, draw: shotEasy }, { from: CUT.tick, draw: shotTick }, { from: CUT.tao, draw: shotTao },
    { from: CUT.days, draw: shotTao }, { from: CUT.score, draw: shotScore }, { from: CUT.yours, draw: shotYours }, { from: CUT.end, draw: shotEnd }],
});
const F = (r) => VX.frame(r, { fill: 1, sy: 540 });
const rows = ['test_parse_empty', 'test_parse_nested', 'test_roundtrip', 'test_unicode_names', 'test_sort_stable', 'test_merge_conflict', 'test_cache_expiry', 'test_retry_backoff', 'test_auth_token', 'test_rate_limit',
  'test_upload_resume', 'test_schema_migrate', 'test_date_rollover', 'test_null_fields', 'test_big_payload', 'test_timeout', 'test_rollback', 'test_index_rebuild', 'test_search_rank', 'test_export_csv', 'test_import_csv',
  'test_permissions', 'test_audit_log', 'test_checksum', 'test_dedupe', 'test_pagination', 'test_locale', 'test_currency', 'test_rounding', 'test_overflow', 'test_concurrency', 'test_shutdown'];
let P;
const pieces = () => P || (P = (() => {
  const p = {};
  // ---- zone A: the split desk
  p.lean = VX.doc({ key: 'nx_lean', src: LEAN, crop: [960, 360, 1660, 1010], x: 390, y: 400, w: 660, r: -0.022, res: 2, tape: [[80, 2, -0.2, 90], [590, 4, 0.15, 90]] });
  p.proofPg = VX.doc({ key: 'nx_proofpg', src: 'alpoge-remark.pdf.png', x: 215, y: 1210, w: 500, r: -0.05, res: 2 });
  p.rie = VX.doc({ key: 'nx_rie', src: 'found/s3c-riemann1859-werke-p136-title.jpg', crop: [150, 560, 1260, 1500], x: 760, y: 1560, w: 480, r: 0.06, res: 2 });
  p.feed = VX.feed({ key: 'nx_feed', x: 1075, y: 30, w: 420, r: 0.012, rowH: 30 });
  p.go = VX.sheet({ key: 'nx_go', x: 500, y: 1130, w: 470, h: 470, r: 0.035, tint: '#E4DCCF', paint: paintGo, tape: [[235, 2, 0.05, 100]] });
  p.drug = VX.print({ key: 'nx_drug', src: 'drug.jpg', crop: [0, 180, 1157, 1150], x: 1830, y: 420, w: 540, r: 0.03 });
  p.robot = VX.print({ key: 'nx_robot', src: 'robot.jpg', x: 2500, y: 370, w: 680, r: -0.025 });
  p.fed = VX.print({ key: 'nx_fed', src: 'fed.jpg', x: 2260, y: 1180, w: 860, r: 0.014 });
  // ---- zone B: the skill tag
  p.cardFind = VX.card({ key: 'nx_cfind', x: 700, y: 2860, w: 640, h: 270, r: -0.02 });
  p.cardCheck = VX.card({ key: 'nx_ccheck', x: 2200, y: 2850, w: 640, h: 270, r: 0.018 });
  p.tag = VX.sheet({ key: 'nx_tag', x: 0, y: 0, w: 560, h: 120, r: -0.03, tint: VX.C.card, torn: 2, paint: (g, w, h) => { g.font = VX.font('label', 40); g.letterSpacing = '1.5px'; g.fillStyle = VX.C.paper; g.textBaseline = 'middle'; g.fillText('THE VALUABLE SKILL', 26, h / 2 + 2); } });
  // ---- zone C: AI Index
  p.cover = VX.doc({ key: 'nx_cover', src: 'found/s9a-aiindex2026-ch2-cover.png', x: 640, y: 4560, w: 600, r: -0.035, res: 2 });
  p.p4 = VX.doc({ key: 'nx_p4', src: 'found/s9a-aiindex2026-ch2-p4-highlights.png', x: 1330, y: 4840, w: 640, r: 0.045, res: 2 });
  p.hai = VX.doc({ key: 'nx_hai', src: 'found/s9a-aiindex2026-hai-page-top.png', crop: [40, 930, 1560, 500], x: 1500, y: 4330, w: 1000, r: 0.018, res: 2, tape: [[120, 2, -0.1, 100], [880, 3, 0.2, 100]] });
  p.p37 = VX.doc({ key: 'nx_p37', src: P37, x: 2900, y: 4700, w: 1060, r: 0.012, res: 3 });
  p.take = VX.doc({ key: 'nx_take', src: TAKE, crop: [230, 570, 1560, 650], x: 4500, y: 4420, w: 1180, r: -0.014, res: 3, tape: [[150, 2, -0.15, 110], [1040, 3, 0.2, 110]] });
  p.gold = VX.cutNumerals({ key: 'nx_gold', text: 'GOLD', x: 3290, y: 4090, size: 110, r: 0.04, seed: 9 });
  p.half = VX.cutNumerals({ key: 'nx_half', text: 'HALF', x: 4840, y: 4700, size: 190, r: -0.04, seed: 12, style: 'mix' });
  // ---- zone D: because it's easy / the tick
  p.cardEasy = VX.card({ key: 'nx_ceasy', x: 1180, y: 6560, w: 760, h: 300, r: -0.025 });
  p.leanBig = VX.doc({ key: 'nx_leanbig', src: LEAN, crop: [960, 360, 1660, 1040], x: 3300, y: 6500, w: 1500, r: -0.008, res: 3 });
  // ---- zone E: callback
  p.tao = VX.print({ key: 'nx_tao', src: 'tao-freeze.jpg', x: 760, y: 8440, w: 940, r: -0.025 });
  p.n2050 = VX.cutNumerals({ key: 'nx_2050', text: '2050', x: 1130, y: 8160, size: 180, r: 0.05, seed: 21 });
  p.proof = VX.doc({ key: 'nx_proof', src: 'alpoge-remark.pdf.png', crop: [250, 60, 890, 420], x: 2560, y: 9150, w: 900, r: 0.03, torn: true, res: 3 });
  p.n36 = VX.cutNumerals({ key: 'nx_36', text: '36 DAYS', x: 1700, y: 8850, size: 200, r: -0.06, seed: 4 });
  // ---- zone F: empty slots
  p.slot = VX.sheet({ key: 'nx_slot', x: 0, y: 0, w: 560, h: 380, r: 0, tint: VX.C.card, wash: false, paint: (g, w, h) => { g.strokeStyle = 'rgba(238,237,237,.55)'; g.lineWidth = 3; g.setLineDash([16, 12]); g.strokeRect(22, 22, w - 44, h - 44); g.setLineDash([]); }, tape: [[40, 6, -0.7, 80], [520, 6, 0.7, 80]] });
  // ---- zone G: end card
  p.end = VX.sheet({ key: 'nx_end', x: 960, y: 13520, w: 1480, h: 660, r: -0.008, tint: VX.C.card, torn: 2.4, paint: (g, w, h) => { g.drawImage(VX.img('project-ai-econ-logo-light-512.png'), 90, 160, 340, 340); } });
  return p;
})());
function paintGo(g, w, h) { const n = 9, m = 48, s = (w - m * 2) / (n - 1), R = U.rng(77); g.strokeStyle = 'rgba(29,26,22,.75)'; g.lineWidth = 1.6;
  for (let i = 0; i < n; i++) { g.beginPath(); g.moveTo(m + i * s, m); g.lineTo(m + i * s, h - m); g.stroke(); g.beginPath(); g.moveTo(m, m + i * s); g.lineTo(w - m, m + i * s); g.stroke(); }
  const used = {}; for (let k = 0; k < 34; k++) { const i = (R() * n) | 0, j = (R() * n) | 0; if (used[i + '_' + j]) continue; used[i + '_' + j] = 1; g.beginPath(); g.arc(m + i * s + (R() - .5) * 2, m + j * s + (R() - .5) * 2, s * 0.43, 0, 7); g.fillStyle = k % 2 ? '#1D1A16' : '#F2F0EA'; g.fill(); g.strokeStyle = '#1D1A16'; g.lineWidth = 1.6; g.stroke(); } }
// red-pen tick (green is Lean's only)
const penTick = (c, x, y, s, t, at) => { const q = Math.min(1, Math.max(0, (VX.st(t) - at) / 0.17)); if (q <= 0) return; c.save(); c.strokeStyle = VX.C.redHi || '#b8433f'; c.lineWidth = Math.max(2.5, s * 0.16); c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x - s * .5, y); const a = Math.min(1, q * 2.2), b = Math.max(0, (q - .45) / .55); c.lineTo(x - s * .5 + s * .34 * a, y + s * .38 * a); if (b > 0) c.lineTo(x - s * .16 + s * .7 * b, y + s * .38 - s * .86 * b); c.stroke(); c.restore(); };
const feedRow = (lt, t0, per) => (c, i, y, rh) => { if (i < 1 || i - 1 >= rows.length) return; const k = i - 1, at = t0 == null ? -1 : t0 + k * per; c.font = VX.font('cap', 19); c.fillStyle = VX.C.ink; c.textBaseline = 'middle'; c.letterSpacing = '0.6px';
  c.fillText(rows[k], 52, y + rh / 2); c.fillStyle = 'rgba(29,26,22,.45)'; c.fillText('. . . . . . . .', 232, y + rh / 2); c.fillStyle = VX.C.ink; c.fillText('ok', 322, y + rh / 2); penTick(c, 368, y + rh / 2 - 2, 22, lt, at); };
const feedLen = (lt) => { const t = VX.st(lt); return t < CUT.code ? 610 : Math.min(1560, 610 + (t - CUT.code) * 210); };
const tCode0 = CUT.code + 0.5;
function zoneA(c, lt, o = {}) { const p = pieces();
  p.proofPg.draw(c); p.rie.draw(c); p.lean.draw(c); p.go.draw(c);
  p.lean.local(c, () => { const r = p.lean.S(1027, 1231, 1020, 43); VX.hl(c, r, lt, W('s8a', 'math') - 0.25, WE('s8a', 'math')); VX.tick(c, r.x + r.w + 60, r.y + 6, 80, lt, W('s8a', 'math') + 0.1); });
  p.feed.drawLen(c, feedLen(lt), feedRow(lt, lt < CUT.code ? -1 : tCode0, 0.14));
  p.drug.draw(c); p.fed.draw(c); p.robot.draw(c);
  VX.string(c, [1440, -80], [1492, 2200], lt, 0.5, 1.1, { sag: 0.01 }); }
function shotSplit(c, s, lt) { const p = pieces();
  const cam = VX.camera(F([-40, -30, 3000, 1688]), [{ at: 3.3, to: F([-30, -20, 1500, 844]), ease: 'find', dur: 1.2 }, { at: 7.55, to: F([-30, 560, 1500, 844]), ease: 'find', dur: 0.5 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { zoneA(c, lt);
    VX.label(c, 'Checking is cheap', 60, 60, { t: lt, at: W('s8a', 'checking'), size: 40 });
    VX.label(c, 'Math', 70, 690, { t: lt, at: W('s8a', 'math'), r: -0.02 }); VX.label(c, 'Code', 880, 150, { t: lt, at: W('s8a', 'code'), r: 0.01 }); VX.label(c, 'Games', 300, 905, { t: lt, at: W('s8a', 'games'), r: 0.03 });
    VX.circle(c, 500, 1130, 300, 285, lt, W('s8a', 'games') + 0.05, 0.55);
    if (lt < 3.2) VX.chapterCard(c, "What's next", 940, 800, { t: lt, size: 150 }); }); }
function shotCode(c, s, lt) { const p = pieces(), cam = VX.camera(F([690, 330, 780, 439]), [{ at: W('s8a', 'works') - 0.35, to: F([760, 700, 640, 360]), ease: 'punch' }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { zoneA(c, lt); VX.label(c, 'Code', 880, 150, {});
    p.feed.local(c, () => { const y = 30 * 19; VX.circle(c, 345, y + 15, 46, 22, lt, W('s8a', 'works'), 0.5); });
    VX.label(c, 'Code is next', 720, 420, { t: lt, at: W('s8a', 'Code', 1), size: 30, r: -0.02 });
    VX.label(c, 'Tests answer instantly', 1100, 925, { t: lt, at: W('s8a', 'instantly') - 0.2, size: 22, r: 0.012, align: 'center' }); }); }
function shotSlow(c, s, lt) { const p = pieces();
  const cam = VX.camera(F([1420, -20, 1500, 844]), [{ at: W('s8b', 'economy') - 0.75, to: F([1420, 620, 1500, 844]), ease: 'find', dur: 0.65 }, { at: W('s8b', 'loop') + 0.15, to: F([1100, 0, 2000, 1125]), ease: 'pull', dur: 0.45 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { zoneA(c, lt);
    VX.label(c, 'Checking is slow', 1560, 60, { t: lt, at: W('s8b', 'checking'), size: 40 });
    VX.label(c, 'Medicine', 1600, 700, { t: lt, at: W('s8b', 'medicine'), r: 0.03 }); VX.label(c, 'Robots', 2220, 640, { t: lt, at: W('s8b', 'robots'), r: -0.02 }); VX.label(c, 'The economy', 1880, 1500, { t: lt, at: W('s8b', 'economy'), r: 0.014 });
    VX.circle(c, 2260, 1190, 520, 370, lt, W('s8b', 'people'), 0.9); VX.label(c, 'People stay in the loop', 2130, 870, { t: lt, at: W('s8b', 'people') + 0.1, size: 30, r: -0.015 }); }); }
function shotSkill(c, s, lt) { const p = pieces(), cam = F([330, 2330, 2240, 1260]);
  const t0 = W('s8b', 'shifts'), t1 = W('s8b', 'checking', 1) + 0.1, q = MO.sineInOut(Math.min(1, Math.max(0, (VX.st(lt) - t0) / (t1 - t0))));
  VX.desk(c, cam); VX.world(c, cam, () => {
    p.lean.at(520, 2500, 0.03).draw(c); p.go.at(1180, 2470, -0.05).draw(c); p.robot.at(1900, 2470, 0.04).draw(c); p.drug.at(2500, 2430, -0.03).draw(c);
    p.rie.at(1050, 3300, 0.05).draw(c); p.proofPg.at(420, 3420, -0.04).draw(c); p.fed.at(2080, 3330, -0.02).draw(c);
    VX.string(c, [1445, 2200], [1470, 3800], null, 0, 0, { sag: 0.01 });
    p.cardFind.draw(c); p.cardCheck.draw(c);
    p.cardFind.local(c, () => { VX.type(c, 'finding answers', 60, 170, { font: VX.font('serifB', 62), size: 62 }); VX.underline(c, 50, 150, 600, lt, W('s8b', 'finding'), 0.6, { lw: 8 }); });
    p.cardCheck.local(c, () => { VX.type(c, 'checking them', 76, 170, { font: VX.font('serifB', 62), size: 62 }); VX.circle(c, 320, 150, 300, 92, lt, W('s8b', 'them') + 0.05, 0.7); });
    VX.string(c, [700, 2700], [2200, 2690], lt, t0 - 0.3, 0.5, { sag: 0.05 }); });
  VX.layer(c, cam, 2, () => { p.tag.at(700 + 1500 * q, 2685 + Math.sin(q * Math.PI) * 70, -0.03 + 0.05 * q).draw(c); }); }
function shotIndex(c, s, lt) { const p = pieces(), cam = VX.camera(F([250, 4020, 1900, 1069]), [{ at: W('s9a', 'best') - 0.9, to: F([840, 4100, 1340, 754]), ease: 'find', dur: 0.8 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { zoneC(c, lt); p.hai.local(c, () => { const a = p.hai.S(95, 1020, 1302, 133), b = p.hai.S(107, 1195, 478, 159); VX.hl(c, a, lt, W('s9a', 'best'), WE('s9a', 'easy')); VX.underline(c, b.x, b.y + b.h + 6, b.x + b.w, lt, W('s9a', 'easy'), 0.5); });
    VX.label(c, "Today's AI", 300, 4100, { t: lt, at: W('s9a', "today's"), size: 40 }); VX.label(c, 'Best where grading is easy', 1010, 4660, { t: lt, at: W('s9a', 'best'), size: 30, r: -0.012 }); }); }
function zoneC(c, lt) { const p = pieces(); p.p4.draw(c); p.cover.draw(c); p.p37.draw(c); p.hai.draw(c); p.take.draw(c); }
function shotGold(c, s, lt) { const p = pieces(), cam = VX.camera(F([2150, 4020, 1500, 844]), [{ at: W('s9a', 'models') - 0.2, to: p.p37.rectS(60, 700, 1880, 230), ease: 'find', dur: 0.75, fill: 0.98 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { zoneC(c, lt); p.p37.local(c, () => { const r = p.p37.S(1345, 797, 345, 44); VX.hl(c, r, lt, W('s9a', 'win'), WE('s9a', 'gold')); const r2 = p.p37.S(113, 797, 420, 44); VX.underline(c, r2.x + 60, r2.y + r2.h + 3, r2.x + r2.w, lt, W('s9a', 'Olympiad'), 0.5); });
    VX.label(c, 'Stanford AI Index 2026', 2200, 4090, { t: lt, at: W('s9a', "Stanford's"), size: 36 }); });
  VX.layer(c, cam, 2, () => { if (VX.on(lt, W('s9a', 'gold'))) p.gold.at(3250, 4985, 0.04).draw(c); }); }
function shotClock(c, s, lt) { const p = pieces(), cam = VX.camera(F([3850, 4050, 1300, 731]), [{ at: W('s9a', 'half') - 0.2, to: F([4020, 4300, 1040, 585]), ease: 'punch' }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { zoneC(c, lt); p.p37.at(3560, 4900, 0.05).draw(c); p.take.draw(c);
    p.take.local(c, () => { VX.hl(c, p.take.S(1112, 1084, 552, 41), lt, W('s9a', 'read'), WE('s9a', 'clock')); VX.hl(c, p.take.S(277, 1132, 499, 41), lt, W('s9a', 'right'), WE('s9a', 'time')); const r = p.take.S(494, 1132, 94, 41); VX.circle(c, r.x + r.w / 2, r.y + r.h / 2, r.w * 0.78, r.h * 1.05, lt, W('s9a', 'half'), 0.55); }); });
  VX.layer(c, cam, 2, () => { if (VX.on(lt, W('s9a', 'half'))) p.half.draw(c); }); }
function shotEasy(c, s, lt) { const p = pieces(), cam = F([330, 6080, 1700, 956]);
  VX.desk(c, cam); VX.world(c, cam, () => { p.proofPg.at(620, 6560, -0.04).draw(c); p.rie.at(1760, 6540, 0.05).draw(c); p.lean.at(1180, 6230, 0.02).draw(c); p.go.at(1700, 6980, -0.04).draw(c); p.cardEasy.draw(c);
    p.cardEasy.local(c, () => { VX.type(c, 'because it’s easy', 70, 190, { font: VX.font('serifB', 70), size: 70 }); VX.underline(c, 56, 168, 712, lt, W('s9b', "it's"), 0.5, { lw: 9 }); VX.underline(c, 60, 184, 708, lt, W('s9b', 'easy') + 0.1, 0.4, { lw: 7, seed: 5 }); });
    VX.label(c, 'Math fell first', 820, 6370, { size: 44, r: -0.025 }); }); }
function shotTick(c, s, lt) { const p = pieces(), tR = W('s9b', 'right');
  const cam = VX.camera(p.leanBig.rectS(1000, 1120, 1540, 200), [{ at: tR - 0.25, to: p.leanBig.rectS(1500, 1150, 1040, 170), ease: 'punch', fill: 0.84 }].map(m => ({ fill: 0.9, ...m })))(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { p.leanBig.draw(c);
    p.leanBig.local(c, () => { const a = p.leanBig.S(1953, 1183, 500, 43), b = p.leanBig.S(1027, 1231, 1020, 43); VX.hl(c, a, lt, W('s9b', 'one'), WE('s9b', 'computer')); VX.hl(c, b, lt, W('s9b', 'can'), tR); VX.tick(c, b.x + b.w + 150, b.y - 6, 150, lt, tR); }); }); }
function shotTao(c, s, lt) { const p = pieces(), a = p.tao.pt(900, 70), b = p.proof.pt(60, 40), t0 = CUT.days;
  const cam = VX.camera(F([180, 8020, 1500, 844]), [{ at: t0, to: F([120, 7960, 3120, 1755]), ease: 'pull', dur: 1.15 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { p.proofPg.at(560, 9300, 0.04).draw(c); p.rie.at(1330, 9460, -0.05).draw(c); p.lean.at(2660, 8380, 0.025).draw(c); p.cover.at(1720, 7920, 0.05).draw(c); p.tao.draw(c); p.proof.draw(c);
    p.lean.at(2660, 8380, 0.025).local(c, () => VX.stamp(c, 'checked', 470, 330, { size: 60 }));
    p.proof.local(c, () => VX.hl(c, p.proof.S(338, 218, 746, 30), lt, W('s10a', 'days'), W('s10a', 'days') + 0.6));
    VX.string(c, a, b, lt, t0 - 0.05, 1.0, { sag: 0.09 });
    VX.label(c, 'Terence Tao', 330, 8760, { t: lt, at: W('s10a', 'Tao') - 0.2 }); VX.label(c, 'Numberphile · Oct 15, 2026', 330, 8815, { size: 20, t: lt, at: W('s10a', 'thought') }); });
  VX.layer(c, cam, 2, () => { if (VX.on(lt, W('s10a', 'twenty'))) p.n2050.draw(c); if (VX.on(lt, W('s10a', 'thirty'))) p.n36.draw(c); }); }
function shotScore(c, s, lt) { const p = pieces(), L = p.lean.at(2660, 8380, 0.025);
  const cam = VX.camera(F([2010, 8820, 1180, 664]), [{ at: W('s10b', 'Maybe', 1) - 0.25, to: F([2130, 8040, 1100, 619]), ease: 'find', dur: 0.8 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { p.proofPg.at(560, 9300, 0.04).draw(c); p.rie.at(1330, 9460, -0.05).draw(c); L.draw(c); p.cover.at(1720, 7920, 0.05).draw(c); p.tao.draw(c); p.proof.draw(c);
    VX.string(c, p.tao.pt(900, 70), p.proof.pt(60, 40), null, 0, 0, { sag: 0.09 }); VX.string(c, p.proof.pt(700, 30), L.pt(330, 440), lt, W('s10b', 'was', 1), 0.6, { sag: 0.04 });
    p.proof.local(c, () => { const r = p.proof.S(338, 218, 746, 30); VX.hl(c, r, 99, 0, 1); VX.underline(c, r.x, r.y + r.h + 26, r.x + r.w * 0.8, lt, W('s10b', 'hard'), 0.6); });
    L.local(c, () => { VX.stamp(c, 'checked', 470, 330, { size: 60 }); VX.circle(c, 330, 150, 330, 120, lt, W('s10b', 'scorekeeper'), 0.8); });
    VX.label(c, 'The math', 2130, 9420, { t: lt, at: W('s10b', 'math'), r: 0.02 }); VX.label(c, 'The scorekeeper', 2380, 8640, { t: lt, at: W('s10b', 'scorekeeper') - 0.1, size: 40, r: 0.02 }); });
  VX.layer(c, cam, 2, () => p.n36.draw(c)); }
function shotYours(c, s, lt) { const p = pieces(), cols = [[p.drug, 560, 'Medicine'], [p.robot, 1530, 'Robots'], [p.fed, 2500, 'The economy']], tq = W('s10b', "who's");
  const cam = VX.camera(F([60, 10380, 2940, 1654]), [{ at: tq - 0.3, to: F([330, 10700, 2400, 1350]), ease: 'find', dur: 1.1 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { const L = p.lean.at(-60, 11080, -0.05); L.draw(c); L.local(c, () => VX.stamp(c, 'checked', 470, 330, { size: 60 })); p.go.at(3080, 11600, 0.06).draw(c); p.proofPg.at(3130, 10700, 0.05).draw(c);
    cols.forEach(([pc, x, name], i) => { const q = pc.at(x, 10840 - (i === 1 ? 20 : 0), [0.02, -0.02, 0.015][i]), sl = p.slot.at(x + [20, -10, 10][i], 11560, [-0.03, 0.02, -0.015][i]); sl.draw(c); q.draw(c);
      VX.string(c, q.pt(q.w / 2, q.h - 20), sl.pt(280, 40), lt, W('s10b', 'every') + i * 0.25, 0.5, { sag: 0.03 });
      VX.label(c, name, x - 250, 10840 + q.h / 2 + 10, { t: lt, at: W('s10b', 'for') + i * 0.25, r: [0.02, -0.02, 0.015][i] });
      sl.local(c, () => { VX.type(c, 'scorekeeper', 60, 92, { font: VX.font('cap', 30), size: 30, col: 'rgba(238,237,237,.6)', track: 4 }); VX.type(c, '?', 235, 300, { font: VX.font('hand', 250), size: 250, col: VX.C.redHi, t: lt, at: tq + i * 0.22 }); }); });
    VX.label(c, 'Who builds yours?', 1530, 11275, { t: lt, at: tq, size: 54, align: 'center', r: -0.01 }); }); }
function shotEnd(c, s, lt) { const p = pieces(), cam = F([0, 12980, 1920, 1080]);
  VX.desk(c, cam); VX.world(c, cam, () => { p.tao.at(170, 13130, 0.06).draw(c); p.proof.at(1740, 13120, -0.05).draw(c); const L = p.lean.at(1700, 13930, 0.04); L.draw(c); L.local(c, () => VX.stamp(c, 'checked', 470, 330, { size: 60 })); p.fed.at(180, 13960, -0.04).draw(c); p.go.at(960, 14080, 0.02).draw(c); p.cover.at(940, 12860, -0.02).draw(c);
    p.end.draw(c);
    p.end.local(c, () => { VX.type(c, 'THIS IS', 490, 235, { font: VX.font('cap', 34), size: 34, col: 'rgba(238,237,237,.72)', track: 6, t: lt, at: W('s10c', 'This') });
      c.save(); c.letterSpacing = '2px'; VX.type(c, 'PROJECT AI ECON', 486, 345, { font: VX.font('label', 96), size: 96, col: VX.C.paper, t: lt, at: W('s10c', 'Project') - 0.1, rate: 18 }); c.restore();
      VX.underline(c, 490, 385, 1380, lt, WE('s10c', 'Econ'), 0.6, { lw: 9, seed: 4 });
      VX.type(c, 'Subscribe for the next one.', 490, 480, { font: VX.font('serif', 50), size: 50, col: VX.C.paper, t: lt, at: W('s10c', 'Subscribe'), rate: 22 }); }); }); }
})();

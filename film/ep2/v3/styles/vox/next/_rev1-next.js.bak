// "What's next" chapter (film 300.138–367.108). One desk world in zones (A split desk, B skill, C AI Index, D Lean tick, E callback, F other fields, G end card).
(() => {
const W = (l, w, n) => VX.W(l, w, n), WE = (l, w, n) => VX.WE(l, w, n);
const LEAN = 'found/s5b-lean-community-statement-page.png', P37 = 'found/s9a-aiindex2026-ch2-p37-imo.png', TAKE = 'found/s9a-aiindex2026-hai-takeaway-clock.png';
const CUT = { code: 8.6, slow: 14.35, skill: 20.1, index: 25.2, gold: 30.3, clock: 35.05, easy: 38.85, tick: 41.05, tao: 46.6, days: 49.95, score: 52.25, yours: 56.75, end: 61.25 };
VX.chunk('next', {
  assets: [LEAN, 'drug.jpg', 'robot.jpg', 'fed.jpg', 'alpoge-remark.pdf.png', 'tao-freeze.jpg', 'found/s9a-aiindex2026-ch2-cover.png', 'found/s9a-aiindex2026-hai-page-top.png', P37, TAKE,
    'found/s9a-aiindex2026-ch2-p4-highlights.png', 'project-ai-econ-logo-light-512.png', 'found/s3c-riemann1859-werke-p136-title.jpg', 'found/s7c-goldberg-scirobotics-p1.png'],
  shots: [{ from: 0, draw: shotSplit }, { from: CUT.code, draw: shotCode }, { from: CUT.slow, draw: shotSlow }, { from: CUT.skill, draw: shotSkill }, { from: CUT.index, draw: shotIndex },
    { from: CUT.gold, draw: shotGold }, { from: CUT.clock, draw: shotClock }, { from: CUT.easy, draw: shotEasy }, { from: CUT.tick, draw: shotTick }, { from: CUT.tao, draw: shotTao },
    { from: CUT.days, draw: shotTao }, { from: CUT.score, draw: shotScore }, { from: CUT.yours, draw: shotYours }, { from: CUT.end, draw: shotEnd }],
});
const F = (r) => VX.frame(r, { fill: 1, sy: 540 });
// parallax layer pivoted on a local point (VX.layer pivots on the desk origin)
const lift = (c, cam, h, ax, ay, fn) => { const d = 1 + 0.035 * h; VX.world(c, { x: ax + (cam.x - ax) * d, y: ay + (cam.y - ay) * d, z: Math.pow(cam.z, d) }, fn); };
const liftP = (c, cam, h, pc, o) => lift(c, cam, h, pc.x, pc.y, () => pc.draw(c, o));
const rows = ['test_parse_empty', 'test_parse_nested', 'test_roundtrip', 'test_unicode_names', 'test_sort_stable', 'test_merge_conflict', 'test_cache_expiry', 'test_retry_backoff', 'test_auth_token', 'test_rate_limit',
  'test_upload_resume', 'test_schema_migrate', 'test_date_rollover', 'test_null_fields', 'test_big_payload', 'test_timeout', 'test_rollback', 'test_index_rebuild', 'test_search_rank', 'test_export_csv', 'test_import_csv',
  'test_permissions', 'test_audit_log', 'test_checksum', 'test_dedupe', 'test_pagination', 'test_locale', 'test_currency', 'test_rounding', 'test_overflow', 'test_concurrency', 'test_shutdown'];
let P;
const pieces = () => P || (P = (() => {
  const p = {};
  // ---- zone A: the split desk
  p.lean = VX.doc({ key: 'nx_lean', src: LEAN, crop: [960, 360, 1660, 1010], x: 370, y: 310, w: 620, r: -0.022, res: 2, tape: [[80, 2, -0.2, 90], [550, 4, 0.15, 90]] });
  p.proofPg = VX.doc({ key: 'nx_proofpg', src: 'alpoge-remark.pdf.png', x: 800, y: 900, w: 520, r: -0.05, res: 2 });
  p.rie = VX.doc({ key: 'nx_rie', src: 'found/s3c-riemann1859-werke-p136-title.jpg', crop: [150, 560, 1260, 1500], x: 800, y: 1420, w: 460, r: 0.06, res: 2 });
  p.feed = VX.feed({ key: 'nx_feed', x: 1075, y: 30, w: 420, r: 0.012, rowH: 30 });
  p.go = VX.sheet({ key: 'nx_go', x: 420, y: 715, w: 370, h: 370, r: 0.035, tint: '#E4DCCF', paint: paintGo, tape: [[190, 2, 0.05, 100]] });
  p.drug = VX.print({ key: 'nx_drug2', cell: 3.5, src: 'drug.jpg', crop: [120, 330, 900, 1140], x: 1770, y: 420, w: 480, r: 0.03 });
  p.robot = VX.print({ key: 'nx_robot2', cell: 3.5, crop: [330, 150, 900, 630], src: 'robot.jpg', x: 2570, y: 205, w: 600, r: -0.025 });
  p.fed = VX.print({ key: 'nx_fed2', cell: 3.5, crop: [430, 330, 1080, 760], src: 'fed.jpg', x: 2470, y: 610, w: 660, r: 0.014 });
  // ---- zone B: the skill tag
  p.cardFind = VX.card({ key: 'nx_cfind', x: 770, y: 2990, w: 640, h: 270, r: -0.02 });
  p.cardCheck = VX.card({ key: 'nx_ccheck', x: 2150, y: 2980, w: 640, h: 270, r: 0.018 });
  p.cardBest = VX.card({ key: 'nx_cbest', x: 4330, y: 4850, w: 760, h: 200, r: 0.02 });
  p.tag = VX.sheet({ key: 'nx_tag', x: 0, y: 0, w: 800, h: 150, r: -0.03, tint: VX.C.card, torn: 2, paint: (g, w, h) => { g.font = VX.font('label', 58); g.letterSpacing = '2px'; g.fillStyle = VX.C.paper; g.textBaseline = 'middle'; g.fillText('THE VALUABLE SKILL', 34, h / 2 + 3); } });
  // ---- zone C: AI Index
  p.cover = VX.print({ key: 'nx_cover', src: 'found/s9a-aiindex2026-ch2-cover.png', crop: [0, 0, 2000, 1500], x: 3830, y: 4330, w: 420, r: -0.05, cell: 4 });
  p.p4 = VX.doc({ key: 'nx_p4', src: 'found/s9a-aiindex2026-ch2-p4-highlights.png', x: 1330, y: 4840, w: 640, r: 0.045, res: 2 });
  p.hai = VX.doc({ key: 'nx_hai', src: 'found/s9a-aiindex2026-hai-page-top.png', crop: [40, 930, 1560, 500], x: 1500, y: 4330, w: 1000, r: 0.018, res: 2, tape: [[120, 2, -0.1, 100], [880, 3, 0.2, 100]] });
  p.p37 = VX.doc({ key: 'nx_p37', src: P37, x: 2900, y: 4700, w: 1060, r: 0.012, res: 3 });
  p.take = VX.doc({ key: 'nx_take', src: TAKE, crop: [230, 570, 1560, 650], x: 4500, y: 4420, w: 1180, r: -0.014, res: 3, tape: [[150, 2, -0.15, 110], [1040, 3, 0.2, 110]] });
  p.slip = VX.sheet({ key: 'nx_slip', x: 4672, y: 4618, w: 690, h: 40, r: -0.016, torn: 1.6, tint: '#E4DCCF', tape: [[30, 20, 1.4, 60], [660, 20, 1.7, 60]] });
  p.gold = VX.cutNumerals({ key: 'nx_gold', text: 'GOLD', x: 3290, y: 4090, size: 110, r: 0.04, seed: 9 });
  p.half = VX.cutNumerals({ key: 'nx_half', text: 'HALF', x: 4770, y: 4712, size: 150, r: -0.012, seed: 12, style: 'mix' });
  // ---- zone D: because it's easy / the tick
  p.cardEasy = VX.card({ key: 'nx_ceasy', x: 1180, y: 6560, w: 760, h: 300, r: -0.025 });
  p.leanBig = VX.doc({ key: 'nx_leanbig', src: LEAN, crop: [960, 360, 1660, 1040], x: 3300, y: 6500, w: 1500, r: -0.008, res: 3 });
  { const mc = PAINT.canvas(8, 8).getContext('2d'), sz = 98; mc.font = VX.font('label', sz); const lines = [['THE', 'ONE', 'PLACE'], ['A', 'COMPUTER', 'CAN', 'TELL'], ['WHEN', "IT'S", 'RIGHT']], T = ['the', 'one', 'place', 'a', 'computer', 'can', 'tell', 'when', "it's", 'right']; let n = 0; const R = U.rng(5);
    p.thesis = []; lines.forEach((ln, li) => { const ws = ln.map(w => mc.measureText(w).width + 48), tot = ws.reduce((a, b) => a + b, 0) + 16 * (ln.length - 1); let x = (li === 2 ? 3210 : 3360) - tot / 2;
      ln.forEach((w, wi) => { const k = n++, dark = k % 3 === 1; p.thesis.push({ at: W('s9b', T[k], T[k] === "it's" ? 2 : 0), pc: VX.sheet({ key: 'nx_th' + k, x: x + ws[wi] / 2, y: 6360 + li * 165 + (R() - .5) * 12, w: ws[wi], h: 134, r: (R() - .5) * 0.05, torn: 1.6, tint: dark ? VX.C.card : (k % 2 ? '#E4DCCF' : VX.C.paper), paint: (g, ww, hh) => { g.font = VX.font('label', sz); g.fillStyle = dark ? VX.C.paper : VX.C.ink; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText(w, ww / 2, hh / 2 + 6); } }) }); x += ws[wi] + 16; }); });
    const last = p.thesis[p.thesis.length - 1].pc; p.thesisTick = [last.x + last.w / 2 + 170, last.y - 10]; }
  // ---- zone E: callback
  p.tao = VX.print({ key: 'nx_tao', src: 'tao-freeze.jpg', x: 760, y: 8440, w: 940, r: -0.025 });
  p.n2050 = VX.cutNumerals({ key: 'nx_2050', text: '2050', x: 1150, y: 8195, size: 180, r: 0.05, seed: 21 });
  p.proof = VX.doc({ key: 'nx_proof', src: 'alpoge-remark.pdf.png', crop: [250, 60, 890, 420], x: 1950, y: 8880, w: 900, r: 0.03, torn: true, res: 3 });
  p.n36 = VX.cutNumerals({ key: 'nx_36', text: '36 DAYS', x: 1500, y: 8520, size: 210, r: -0.05, seed: 4 });
  // ---- zone F: empty slots
  p.slot = VX.sheet({ key: 'nx_slot', x: 0, y: 0, w: 560, h: 380, r: 0, tint: VX.C.card, wash: false, paint: (g, w, h) => { g.strokeStyle = 'rgba(238,237,237,.55)'; g.lineWidth = 3; g.setLineDash([16, 12]); g.strokeRect(22, 22, w - 44, h - 44); g.setLineDash([]); }, tape: [[40, 6, -0.7, 80], [520, 6, 0.7, 80]] });
  p.leanF = VX.doc({ key: 'nx_leanf', src: LEAN, crop: [960, 360, 1660, 800], x: 335, y: 10690, w: 650, r: -0.02, res: 2, tape: [[90, 2, -0.2, 90], [560, 4, 0.15, 90]] });
  p.drugF = VX.print({ key: 'nx_drugf', src: 'drug.jpg', crop: [0, 250, 1157, 1050], x: 895, y: 10680, w: 540, r: 0.02 });
  p.robotF = VX.print({ key: 'nx_robotf', src: 'robot.jpg', x: 1385, y: 10730, w: 580, r: -0.02 });
  p.fedF = VX.print({ key: 'nx_fedf', src: 'fed.jpg', x: 1900, y: 10670, w: 620, r: 0.015 });
  p.gb = VX.doc({ key: 'nx_gb', src: 'found/s7c-goldberg-scirobotics-p1.png', crop: [120, 1200, 1760, 1300], x: 1250, y: 11060, w: 700, r: 0.02, res: 2 });
  p.sc = [0, 1, 2, 3].map(i => VX.card({ key: 'nx_sc' + i, x: [345, 905, 1395, 1885][i], y: [11010, 11020, 11060, 11020][i], w: 430, h: 230, r: [-0.02, 0.03, -0.025, 0.015][i], ruled: true }));
  p.yours = VX.cutNumerals({ key: 'nx_yours', text: 'YOURS?', x: 1560, y: 11236, size: 170, r: -0.02, seed: 17 });
  p.ask = VX.sheet({ key: 'nx_ask', x: 720, y: 11250, w: 1010, h: 130, r: -0.012, torn: 2, paint: (g, w, h) => {} });
  // ---- zone G: end card
  p.end = VX.sheet({ key: 'nx_end2', x: 960, y: 13520, w: 1480, h: 660, r: -0.008, tint: VX.C.card, torn: 2.4 });
  p.logoChip = VX.sheet({ key: 'nx_logo', x: 510, y: 13510, w: 380, h: 380, r: -0.04, torn: 1.8, tape: [[190, 4, 0.06, 120]], paint: (g, w, h) => { g.drawImage(VX.img('project-ai-econ-logo-light-512.png'), 30, 30, 320, 320); } });
  { const a = VX.cutNumerals({ key: 'nx_e1', text: 'PROJECT', x: 0, y: 13440, size: 132, r: -0.015, seed: 3 }), b = VX.cutNumerals({ key: 'nx_e2', text: 'AI', x: 0, y: 13585, size: 132, r: 0.02, seed: 8, style: 'black' }), d = VX.cutNumerals({ key: 'nx_e3', text: 'ECON', x: 0, y: 13585, size: 132, r: -0.01, seed: 14 });
    p.endCut = [a.at(790 + a.w / 2, 13440), b.at(790 + b.w / 2, 13590), d.at(790 + b.w + 40 + d.w / 2, 13585)]; }
  return p;
})());
function paintGo(g, w, h) { const n = 9, m = 48, s = (w - m * 2) / (n - 1), R = U.rng(77); g.strokeStyle = 'rgba(29,26,22,.75)'; g.lineWidth = 1.6;
  for (let i = 0; i < n; i++) { g.beginPath(); g.moveTo(m + i * s, m); g.lineTo(m + i * s, h - m); g.stroke(); g.beginPath(); g.moveTo(m, m + i * s); g.lineTo(w - m, m + i * s); g.stroke(); }
  const used = {}; for (let k = 0; k < 34; k++) { const i = (R() * n) | 0, j = (R() * n) | 0; if (used[i + '_' + j]) continue; used[i + '_' + j] = 1; g.beginPath(); g.arc(m + i * s + (R() - .5) * 2, m + j * s + (R() - .5) * 2, s * 0.43, 0, 7); g.fillStyle = k % 2 ? '#1D1A16' : '#F2F0EA'; g.fill(); g.strokeStyle = '#1D1A16'; g.lineWidth = 1.6; g.stroke(); } }
// red-pen tick (green is Lean's only)
const penTick = (c, x, y, s, t, at) => { const q = Math.min(1, Math.max(0, (VX.st(t) - at) / 0.17)); if (q <= 0) return; c.save(); c.strokeStyle = VX.C.ink; c.lineWidth = Math.max(2.5, s * 0.14); c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x - s * .5, y); const a = Math.min(1, q * 2.2), b = Math.max(0, (q - .45) / .55); c.lineTo(x - s * .5 + s * .34 * a, y + s * .38 * a); if (b > 0) c.lineTo(x - s * .16 + s * .7 * b, y + s * .38 - s * .86 * b); c.stroke(); c.restore(); };
const feedRow = (lt, t0, per) => (c, i, y, rh) => { if (i < 1 || i - 1 >= rows.length) return; const k = i - 1, at = t0 < 0 || k < 19 ? -1 : CUT.code + ((k + 2) * 30 - 610) / 90 + 0.2; c.font = VX.font('cap', 19); c.fillStyle = VX.C.ink; c.textBaseline = 'middle'; c.letterSpacing = '0.6px';
  c.fillText(rows[k], 52, y + rh / 2); c.fillStyle = 'rgba(29,26,22,.45)'; c.fillText('. . . . . . . .', 232, y + rh / 2); c.fillStyle = VX.C.ink; c.fillText('ok', 322, y + rh / 2); penTick(c, 368, y + rh / 2 - 2, 22, lt, at); };
const feedLen = (lt) => { const t = VX.st(lt); return t < CUT.code ? 610 : Math.min(1560, 610 + (t - CUT.code) * 90); };
const tCode0 = CUT.code + 0.5;
function zoneA(c, lt, o = {}) { const p = pieces();
  p.proofPg.draw(c); p.rie.at(2020, 1010, 0.05).draw(c); p.lean.draw(c); p.go.draw(c);
  p.lean.local(c, () => { const r = p.lean.S(1027, 1231, 1020, 43); VX.hl(c, r, lt, W('s8a', 'math') - 0.25, WE('s8a', 'math')); VX.tick(c, p.lean.w - 52, r.y - 4, 74, lt, W('s8a', 'math') + 0.1); });
  p.feed.drawLen(c, feedLen(lt), feedRow(lt, lt < CUT.code ? -1 : tCode0, 0.14));
  p.drug.draw(c); p.fed.draw(c); p.robot.draw(c);
  VX.string(c, [1440, -80], [1492, 2200], lt, 0.5, 1.1, { sag: 0.01 }); }
function shotSplit(c, s, lt) { const p = pieces();
  const cam = VX.camera(F([500, -30, 1860, 1046]), [{ at: 3.3, to: F([-70, 30, 1580, 889]), ease: 'find', dur: 1.2 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { zoneA(c, lt);
    VX.label(c, 'Checking is cheap', 40, 95, { t: lt, at: W('s8a', 'checking'), size: 42 });
    VX.label(c, 'Math', 80, 520, { t: lt, at: W('s8a', 'math'), r: -0.02, size: 38 }); VX.label(c, 'Code', 745, 70, { t: lt, at: W('s8a', 'code'), r: 0.01, size: 38 }); VX.label(c, 'Games', 570, 600, { t: lt, at: W('s8a', 'games'), r: 0.03, size: 38 });
    VX.circle(c, 1075, 340, 270, 330, lt, W('s8a', 'code') + 0.05, 0.6);
    if (lt < 3.2) VX.chapterCard(c, "What's next", 870, 640, { t: lt, size: 120 }); }); }
function shotCode(c, s, lt) { const p = pieces(), cam = VX.camera(F([690, 330, 780, 439]), [])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { zoneA(c, lt); VX.label(c, 'Code', 745, 70, { size: 38 });
    p.feed.local(c, () => { const y = 30 * 22; VX.circle(c, 330, y + 15, 40, 24, lt, W('s8a', 'works'), 0.5); });
    VX.label(c, 'Code is next', 705, 400, { t: lt, at: W('s8a', 'Code', 1), size: 19, r: -0.02 });
    VX.label(c, 'Instantly', 722, 600, { t: lt, at: W('s8a', 'instantly'), size: 19, r: 0.015 }); }); }
function shotSlow(c, s, lt) { const p = pieces();
  const cam = VX.camera(F([1395, -45, 1570, 883]), [])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { zoneA(c, lt);
    VX.label(c, 'Checking is slow', 1530, 30, { t: lt, at: W('s8b', 'checking'), size: 42 });
    VX.label(c, 'Medicine', 1560, 655, { t: lt, at: W('s8b', 'medicine'), r: 0.03, size: 38 }); VX.label(c, 'Robots', 2660, 30, { t: lt, at: W('s8b', 'robots'), r: -0.02, size: 38 }); VX.label(c, 'The economy', 2520, 400, { size: 38, t: lt, at: W('s8b', 'economy'), r: 0.014 });
    VX.circle(c, 2200, 410, 745, 405, lt, W('s8b', 'people'), 1.0); VX.label(c, 'People stay in the loop', 1585, 585, { t: lt, at: W('s8b', 'people') + 0.1, size: 38, r: -0.015 }); }); }
function shotSkill(c, s, lt) { const p = pieces(), cam = F([380, 2400, 2140, 1204]);
  const t0 = W('s8b', 'shifts'), t1 = W('s8b', 'checking', 1) + 0.1, q = MO.sineInOut(Math.min(1, Math.max(0, (VX.st(lt) - t0) / (t1 - t0))));
  VX.desk(c, cam); VX.world(c, cam, () => {
    p.proofPg.at(520, 3370, -0.04).draw(c); p.lean.at(640, 2560, 0.03).draw(c); p.rie.at(1640, 3200, 0.05).draw(c); p.go.at(1230, 3130, -0.05).draw(c);
    p.robot.at(2230, 2450, 0.03).draw(c); p.drug.at(2640, 3050, -0.03).draw(c); p.fed.at(2180, 3360, -0.02).draw(c);
    VX.string(c, [1445, 2200], [1470, 3800], null, 0, 0, { sag: 0.01 });
    p.cardFind.draw(c); p.cardCheck.draw(c);
    p.cardFind.local(c, () => { VX.type(c, 'finding answers', 60, 170, { font: VX.font('serifB', 62), size: 62 }); VX.underline(c, 50, 150, 600, lt, W('s8b', 'finding'), 0.6, { lw: 8 }); });
    p.cardCheck.local(c, () => { VX.type(c, 'checking them', 76, 170, { font: VX.font('serifB', 62), size: 62 }); VX.circle(c, 320, 150, 300, 92, lt, W('s8b', 'them') + 0.05, 0.7); });
    VX.string(c, [770, 2800], [2150, 2790], lt, t0 - 0.3, 0.5, { sag: 0.03 }); });
  lift(c, cam, 2, 1450, 3000, () => { p.tag.at(800 + 1320 * q, 2790 - Math.sin(q * Math.PI) * 30, -0.03 + 0.05 * q).draw(c); }); }
function shotIndex(c, s, lt) { const p = pieces(), cam = VX.camera(F([3640, 4040, 1640, 922]), [{ at: W('s9a', "It's") - 0.85, to: p.take.rectS(240, 590, 1540, 480), ease: 'find', dur: 0.8, fill: 0.86 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { p.p37.at(5330, 4760, 0.04).draw(c); p.p4.at(4000, 4900, -0.04).draw(c); p.cover.draw(c); p.take.draw(c); p.cardBest.draw(c);
    p.take.local(c, () => { const a = p.take.S(398, 615, 1294, 84), b = p.take.S(283, 703, 1250, 83); VX.underline(c, a.x, a.y + a.h - 2, a.x + a.w, lt, W('s9a', 'grading'), 0.45, { lw: 7 }); VX.underline(c, b.x, b.y + b.h - 2, b.x + b.w, lt, W('s9a', 'easy') - 0.1, 0.45, { lw: 7, seed: 3 }); });
    p.cardBest.local(c, () => VX.type(c, 'best where grading is easy', 46, 128, { font: VX.font('serifB', 46), size: 46, t: lt, at: W('s9a', 'best') - 0.1, rate: 20 }));
    VX.label(c, "Today's AI", 3930, 4185, { t: lt, at: W('s9a', "today's"), size: 34, r: -0.014 }); slip(c, p); }); }
// a blank paper slip taped over the takeaway's OSWorld figures (12% / ~66%: not this film's numbers)
function slip(c, p) { p.slip.draw(c); }
function zoneC(c, lt) { const p = pieces(); p.p4.at(4000, 4900, -0.04).draw(c); p.p37.draw(c); p.cover.draw(c); p.take.draw(c); }
// a blank paper slip taped over the takeaway's OSWorld figures (12% / ~66%: not this film's numbers)
function slip(c, p) { p.slip.draw(c); }
function zoneC(c, lt) { const p = pieces(); p.p4.draw(c); p.cover.draw(c); p.p37.draw(c); p.hai.draw(c); p.take.draw(c); }
function shotGold(c, s, lt) { const p = pieces(), cam = VX.camera(F([2150, 4020, 1500, 844]), [{ at: W('s9a', 'models') - 0.2, to: p.p37.rectS(40, 560, 1920, 420), ease: 'find', dur: 0.75, fill: 0.98 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { zoneC(c, lt); p.p37.local(c, () => { const r = p.p37.S(1345, 797, 345, 44); VX.hl(c, r, lt, W('s9a', 'win'), WE('s9a', 'gold')); const r2 = p.p37.S(113, 797, 420, 44); VX.underline(c, r2.x + 60, r2.y + r2.h + 3, r2.x + r2.w, lt, W('s9a', 'Olympiad'), 0.5); });
    VX.label(c, 'Stanford AI Index 2026', 2420, 4090, { size: 36 }); });
  if (VX.on(lt, W('s9a', 'gold'))) liftP(c, cam, 2.5, p.gold.at(3200, 4558, 0.04)); }
function shotClock(c, s, lt) { const p = pieces(), cam = VX.camera(F([3850, 4050, 1300, 731]), [{ at: W('s9a', 'half') - 0.2, to: F([4060, 4290, 1060, 596]), ease: 'punch' }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { zoneC(c, lt); p.cover.at(4250, 4830, 0.05).draw(c); p.take.draw(c);
    slip(c, p); VX.label(c, 'Stanford AI Index 2026', 3925, 4183, { size: 27, r: -0.014 });
    p.take.local(c, () => { VX.hl(c, p.take.S(1112, 1084, 552, 41), lt, W('s9a', 'read'), WE('s9a', 'clock')); VX.hl(c, p.take.S(277, 1132, 499, 41), lt, W('s9a', 'right'), WE('s9a', 'time')); const r = p.take.S(494, 1132, 94, 41); VX.circle(c, r.x + r.w / 2, r.y + r.h / 2, r.w * 0.78, r.h * 1.05, lt, W('s9a', 'half'), 0.55); }); });
  if (VX.on(lt, W('s9a', 'half'))) liftP(c, cam, 2.5, p.half); }
function shotEasy(c, s, lt) { const p = pieces(), cam = F([480, 6150, 1400, 788]);
  VX.desk(c, cam); VX.world(c, cam, () => { p.proofPg.at(620, 6560, -0.04).draw(c); p.rie.at(1760, 6540, 0.05).draw(c); p.lean.at(1180, 6230, 0.02).draw(c); p.go.at(1700, 6980, -0.04).draw(c); p.cardEasy.draw(c);
    p.cardEasy.local(c, () => { VX.type(c, 'because it’s easy', 70, 190, { font: VX.font('serifB', 70), size: 70 }); VX.underline(c, 56, 168, 712, lt, W('s9b', "it's"), 0.5, { lw: 9 }); VX.underline(c, 60, 184, 708, lt, W('s9b', 'easy') + 0.1, 0.4, { lw: 7, seed: 5 }); });
    VX.label(c, 'Math fell first', 820, 6370, { size: 34, r: -0.025 }); }); }
function shotTick(c, s, lt) { const p = pieces(), tR = W('s9b', 'right'), q = MO.cubicOut(Math.min(1, Math.max(0, (VX.st(lt) - CUT.tick - 0.15) / 0.8)));
  const cam = VX.camera(F([2400, 5990, 1920, 1080]), [{ at: tR - 0.22, to: F([2500, 6050, 1740, 979]), ease: 'punch' }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { p.proofPg.at(2500, 6800, -0.04).draw(c); p.rie.at(4230, 6300, 0.05).draw(c); p.leanBig.at(3360, 6560, -0.008).draw(c);
    const ce = p.cardEasy.at(3300 - 620 * q, 6200 - 90 * q, -0.025 - 0.1 * q); ce.draw(c); ce.local(c, () => { VX.type(c, 'because it’s easy', 70, 190, { font: VX.font('serifB', 70), size: 70 }); VX.underline(c, 56, 168, 712, 99, 0, 0.5, { lw: 9 }); VX.underline(c, 60, 184, 708, 99, 0, 0.4, { lw: 7, seed: 5 }); });
    VX.label(c, 'It fell first because', 2790, 6215, { t: lt, at: W('s9b', 'fell') + 0.3, size: 40, r: -0.012 }); });
  lift(c, cam, 2, 3360, 6530, () => { p.thesis.forEach(k => { if (VX.on(lt, k.at)) k.pc.draw(c); }); VX.tick(c, p.thesisTick[0], p.thesisTick[1], 220, lt, tR, { lw: 40 }); }); }
function taoDesk(c, lt, p, L) { p.proofPg.at(560, 9230, 0.04).draw(c); p.rie.at(1160, 9290, -0.05).draw(c); p.go.at(2420, 9330, 0.05).draw(c); L.draw(c); L.local(c, () => VX.stamp(c, 'checked', 470, 330, { size: 60 })); p.tao.draw(c); p.proof.draw(c); }
function shotTao(c, s, lt) { const p = pieces(), a = p.tao.pt(900, 70), b = p.proof.pt(60, 40), t0 = W('s10a', 'It') - 0.5, L = p.lean.at(2440, 8190, 0.025);
  const cam = VX.camera(F([275, 8045, 1230, 692]), [{ at: t0, to: F([230, 7985, 2200, 1238]), ease: 'pull', dur: 0.9 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { taoDesk(c, lt, p, L);
    p.proof.local(c, () => VX.hl(c, p.proof.S(338, 218, 746, 30), lt, W('s10a', 'days'), W('s10a', 'days') + 0.6));
    VX.string(c, a, b, lt, t0, 0.9, { sag: 0.02 });
    VX.label(c, 'Terence Tao', 310, 8215, { size: 34, r: -0.025 }); VX.label(c, 'Numberphile · Oct 15, 2026', 312, 8268, { size: 20, r: -0.025 }); });
  liftP(c, cam, 2.5, p.n2050); if (VX.on(lt, W('s10a', 'thirty'))) liftP(c, cam, 2.5, p.n36); }
function shotScore(c, s, lt) { const p = pieces(), L = p.lean.at(2440, 8190, 0.025);
  const cam = VX.camera(F([1400, 8650, 1100, 619]), [{ at: W('s10b', 'Maybe', 1) - 0.25, to: F([1990, 7920, 940, 529]), ease: 'find', dur: 0.8 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { taoDesk(c, lt, p, L);
    VX.string(c, p.tao.pt(900, 70), p.proof.pt(60, 40), null, 0, 0, { sag: 0.02 }); VX.string(c, p.proof.pt(760, 30), L.pt(330, 370), lt, W('s10b', 'was', 1), 0.6, { sag: 0.04 });
    p.proof.local(c, () => { const r = p.proof.S(338, 218, 746, 30); VX.hl(c, r, 99, 0, 1); VX.underline(c, r.x, r.y + r.h + 26, r.x + r.w * 0.8, lt, W('s10b', 'hard'), 0.6); });
    L.local(c, () => VX.circle(c, 330, 150, 330, 120, lt, W('s10b', 'scorekeeper'), 0.8));
    VX.label(c, 'The math', 1470, 9010, { t: lt, at: W('s10b', 'math'), r: 0.02, size: 26 }); VX.label(c, 'The scorekeeper', 2130, 7990, { t: lt, at: W('s10b', 'scorekeeper') - 0.3, size: 23, r: 0.02 }); });
  liftP(c, cam, 2.5, p.n36); }
function shotYours(c, s, lt) { const p = pieces(), tq = W('s10b', "who's"), tY = W('s10b', 'yours'), prints = [p.leanF, p.drugF, p.robotF, p.fedF], names = ['Math', 'Medicine', 'Robots', 'The economy'];
  const cam = VX.camera(F([0, 10345, 2180, 1226]), [{ at: tY - 0.2, to: F([150, 10410, 1980, 1114]), ease: 'punch' }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { p.proofPg.at(250, 11150, 0.04).draw(c); p.gb.draw(c); p.rie.at(2010, 11150, -0.04).draw(c);
    p.leanF.draw(c); p.fedF.draw(c); p.drugF.draw(c); p.robotF.draw(c); p.leanF.local(c, () => VX.stamp(c, 'checked', 470, 250, { size: 58 }));
    p.sc.forEach((k, i) => { k.draw(c); k.local(c, () => { VX.tape(c, 215, 4, [0.06, -0.08, 0.05, -0.05][i], 110); VX.type(c, 'SCOREKEEPER', 26, 40, { font: VX.font('cap', 26), size: 26, col: 'rgba(29,26,22,.7)', track: 3 });
        if (i === 0) { VX.type(c, 'Lean', 30, 160, { font: VX.font('serifB', 84), size: 84 }); VX.tick(c, 330, 120, 100, null, 0); }
        else { c.save(); c.strokeStyle = 'rgba(29,26,22,.55)'; c.lineWidth = 2.5; c.setLineDash([12, 9]); c.beginPath(); c.moveTo(30, 150); c.lineTo(270, 150); c.stroke(); c.restore(); VX.type(c, '?', 300, 196, { font: VX.font('hand', 190), size: 190, col: VX.C.redHi, t: lt, at: W('s10b', ['every', 'other', 'field'][i - 1]) + 0.05 }); } }); });
    for (let i = 0; i < 3; i++) VX.string(c, p.sc[i].pt(404, 34), p.sc[i + 1].pt(26, 34), lt, W('s10b', 'for') - 0.3 + i * 0.3, 0.35, { sag: 0.08 });
    names.forEach((n, i) => VX.label(c, n, prints[i].x - prints[i].w / 2 + (i ? 10 : 185), [10505, 10440, 10560, 10460][i], { r: prints[i].r, size: 46 }));
    if (VX.on(lt, tq - 0.1)) { p.ask.draw(c); p.ask.local(c, () => { c.save(); c.letterSpacing = '2px'; VX.type(c, "WHO'S GOING TO BUILD", 34, 92, { font: VX.font('label', 68), size: 68, t: lt, at: tq, rate: 26 }); c.restore(); }); } });
  if (VX.on(lt, tY)) lift(c, cam, 3, p.yours.x, p.yours.y, () => { p.yours.draw(c); p.yours.local(c, () => VX.hl(c, [10, 14, p.yours.w - 20, p.yours.h - 28], lt, tY + 0.08, tY + 0.5)); }); }
function shotEnd(c, s, lt) { const p = pieces(), cam = F([0, 12980, 1920, 1080]), E = p.endCut;
  VX.desk(c, cam); VX.world(c, cam, () => { p.tao.at(170, 13130, 0.06).draw(c); p.proof.at(1740, 13120, -0.05).draw(c); const L = p.lean.at(1690, 13900, 0.04); L.draw(c); L.local(c, () => VX.stamp(c, 'checked', 440, 250, { size: 60 })); p.fedF.at(200, 13930, -0.04).draw(c); p.go.at(960, 14080, 0.02).draw(c); p.rie.at(960, 12900, -0.02).draw(c);
    p.end.draw(c); p.logoChip.draw(c);
    VX.type(c, 'THIS IS', 800, 13338, { font: VX.font('cap', 34), size: 34, col: 'rgba(238,237,237,.72)', track: 6 });
    VX.underline(c, 800, 13672, 1560, lt, WE('s10c', 'Econ'), 0.6, { lw: 9, seed: 4 });
    VX.type(c, 'Subscribe for the next one.', 800, 13752, { font: VX.font('serif', 50), size: 50, col: VX.C.paper, t: lt, at: W('s10c', 'Subscribe'), rate: 22 }); });
  lift(c, cam, 2, 960, 13520, () => { if (VX.on(lt, W('s10c', 'Project'))) E[0].draw(c); if (VX.on(lt, W('s10c', 'AI'))) E[1].draw(c); if (VX.on(lt, W('s10c', 'Econ'))) E[2].draw(c); }); }
})();

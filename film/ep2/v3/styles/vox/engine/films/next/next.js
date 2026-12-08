// "What's next" chapter (film 300.138–367.108). One desk world in zones (A split desk, B skill, C AI Index, D Lean tick, E callback, F other fields, G end card).
(() => {
const W = (l, w, n) => VX.W(l, w, n), WE = (l, w, n) => VX.WE(l, w, n);
const LEAN = 'found/s5b-lean-community-statement-page.png', P37 = 'found/s9a-aiindex2026-ch2-p37-imo.png', TAKE = 'found/s9a-aiindex2026-hai-takeaway-clock.png';
const CUT = { code: 8.6, slow: 14.35, skill: 20.1, index: 25.2, gold: 30.3, clock: 35.05, easy: 38.85, tick: 41.05, tao: 46.6, days: 49.95, score: 52.25, yours: 56.75, end: 61.25 };
VX.chunk('next', {
  assets: [LEAN, 'drug.jpg', 'robot.jpg', 'fed.jpg', 'alpoge-remark.pdf.png', 'tao-freeze.jpg', 'found/s9a-aiindex2026-ch2-cover.png', 'found/s9a-aiindex2026-hai-page-top.png', P37, TAKE,
    'found/s9a-aiindex2026-ch2-p4-highlights.png', 'project-ai-econ-logo-light-512.png', 'found/s3c-riemann1859-werke-p136-title.jpg', 'found/s7c-goldberg-scirobotics-p1.png'],
  shots: [{ from: 0, draw: shotSheet }, { from: CUT.slow, draw: shotSlow }, { from: CUT.skill, draw: shotSkill }, { from: CUT.index, draw: shotIndex }, { from: CUT.easy, draw: shotLean },
    { from: CUT.tao, draw: shotTao }, { from: CUT.score, draw: shotScore }, { from: CUT.yours, draw: shotYours }, { from: CUT.end, draw: shotEnd }],
});
const F = (r) => VX.frame(r, { fill: 1, sy: 540 });
// parallax layer pivoted on a local point (VX.layer pivots on the desk origin)
const lift = (c, cam, h, ax, ay, fn) => { const d = 1 + 0.035 * h; VX.world(c, { x: ax + (cam.x - ax) * d, y: ay + (cam.y - ay) * d, z: Math.pow(cam.z, d) }, fn); };
const liftP = (c, cam, h, pc, o) => lift(c, cam, h, pc.x, pc.y, () => pc.draw(c, o));
let P;
const pieces = () => P || (P = (() => {
  const p = {};
  // ---- zone A: the split desk
  p.lean = VX.doc({ key: 'nx_lean', src: LEAN, crop: [960, 360, 1660, 1010], x: 370, y: 310, w: 620, r: -0.022, res: 2, tape: [[80, 2, -0.2, 90], [550, 4, 0.15, 90]] });
  p.proofPg = VX.doc({ key: 'nx_proofpg', src: 'alpoge-remark.pdf.png', x: 800, y: 900, w: 520, r: -0.05, res: 2 });
  p.rie = VX.doc({ key: 'nx_rie', src: 'found/s3c-riemann1859-werke-p136-title.jpg', crop: [150, 560, 1260, 1500], x: 800, y: 1420, w: 460, r: 0.06, res: 2 });
  p.drug = VX.print({ key: 'nx_drug2', cell: 3.5, src: 'drug.jpg', crop: [120, 330, 900, 1140], x: 1770, y: 420, w: 480, r: 0.03 });
  p.robot = VX.print({ key: 'nx_robot2', cell: 3.5, crop: [330, 150, 900, 630], src: 'robot.jpg', x: 2570, y: 205, w: 600, r: -0.025 });
  p.fed = VX.print({ key: 'nx_fed2', cell: 3.5, crop: [430, 330, 1080, 760], src: 'fed.jpg', x: 2470, y: 610, w: 660, r: 0.014 });
  // ---- zone B: the skill tag
  // ---- zone C: AI Index
  p.cover = VX.print({ key: 'nx_cover', src: 'found/s9a-aiindex2026-ch2-cover.png', crop: [0, 0, 2000, 1500], x: 3830, y: 4330, w: 420, r: -0.05, cell: 4 });
  p.p4 = VX.doc({ key: 'nx_p4', src: 'found/s9a-aiindex2026-ch2-p4-highlights.png', x: 1330, y: 4840, w: 640, r: 0.045, res: 2 });
  p.hai = VX.doc({ key: 'nx_hai', src: 'found/s9a-aiindex2026-hai-page-top.png', crop: [40, 930, 1560, 500], x: 1500, y: 4330, w: 1000, r: 0.018, res: 2, tape: [[120, 2, -0.1, 100], [880, 3, 0.2, 100]] });
  p.p37 = VX.doc({ key: 'nx_p37', src: P37, x: 2900, y: 4700, w: 1060, r: 0.012, res: 3 });
  p.take = VX.doc({ key: 'nx_take', src: TAKE, crop: [230, 570, 1560, 650], x: 4500, y: 4420, w: 1180, r: -0.014, res: 3, tape: [[150, 2, -0.15, 110], [1040, 3, 0.2, 110]] });
  p.gold = VX.cutNumerals({ key: 'nx_gold', text: 'GOLD', x: 3290, y: 4090, size: 110, r: 0.04, seed: 9 });
  p.half = VX.cutNumerals({ key: 'nx_half', text: 'HALF', x: 4770, y: 4712, size: 150, r: -0.012, seed: 12, style: 'mix' });
  // ---- zone D: because it's easy / the tick
  p.leanBig = VX.doc({ key: 'nx_leanbig', src: LEAN, crop: [960, 360, 1660, 1040], x: 3300, y: 6500, w: 1500, r: -0.008, res: 3 });
  // ---- zone E: callback
  p.tao = VX.print({ key: 'nx_tao', src: 'tao-freeze.jpg', x: 760, y: 8440, w: 940, r: -0.025 });
  p.n2050 = VX.cutNumerals({ key: 'nx_2050', text: '2050', x: 1150, y: 8195, size: 180, r: 0.05, seed: 21 });
  p.proof = VX.doc({ key: 'nx_proof', src: 'alpoge-remark.pdf.png', crop: [250, 60, 890, 420], x: 1950, y: 8880, w: 900, r: 0.03, torn: true, res: 3 });
  p.n36 = VX.cutNumerals({ key: 'nx_36', text: '36 DAYS', x: 1500, y: 8520, size: 210, r: -0.05, seed: 4 });
  // ---- zone F: empty slots
  p.drugF = VX.print({ key: 'nx_drugf', src: 'drug.jpg', crop: [0, 250, 1157, 1050], x: 895, y: 10680, w: 540, r: 0.02 });
  p.robotF = VX.print({ key: 'nx_robotf', src: 'robot.jpg', x: 1385, y: 10730, w: 580, r: -0.02 });
  p.fedF = VX.print({ key: 'nx_fedf', src: 'fed.jpg', x: 1900, y: 10670, w: 620, r: 0.015 });
  p.yours = VX.cutNumerals({ key: 'nx_yours', text: 'YOURS?', x: 1560, y: 11236, size: 170, r: -0.02, seed: 17 });
  // ---- zone G: end card
  p.end = VX.sheet({ key: 'nx_end2', x: 960, y: 13520, w: 1480, h: 660, r: -0.008, tint: VX.C.card, torn: 2.4 });
  p.logoChip = VX.sheet({ key: 'nx_logo', x: 510, y: 13510, w: 380, h: 380, r: -0.04, torn: 1.8, tape: [[190, 4, 0.06, 120]], paint: (g, w, h) => { g.drawImage(VX.img('project-ai-econ-logo-light-512.png'), 30, 30, 320, 320); } });
  { const a = VX.cutNumerals({ key: 'nx_e1', text: 'PROJECT', x: 0, y: 13440, size: 132, r: -0.015, seed: 3 }), b = VX.cutNumerals({ key: 'nx_e2', text: 'AI', x: 0, y: 13585, size: 132, r: 0.02, seed: 8, style: 'black' }), d = VX.cutNumerals({ key: 'nx_e3', text: 'ECON', x: 0, y: 13585, size: 132, r: -0.01, seed: 14 });
    p.endCut = [a.at(790 + a.w / 2, 13440), b.at(790 + b.w / 2, 13590), d.at(790 + b.w + 40 + d.w / 2, 13585)]; }
  // ---- revision 2: drawing papers
  p.shA = VX.graph({ key: 'nx_shA', x: 760, y: 520, w: 1420, h: 880, r: -0.006 });
  p.shSlow = VX.card({ key: 'nx_shSlow', x: 2900, y: 640, w: 330, h: 400, r: 0.04, ruled: false });
  p.shSkill = VX.sheet({ key: 'nx_shSkill', x: 1450, y: 2960, w: 1500, h: 600, r: 0.006, torn: 2 });
  p.shClock = VX.sheet({ key: 'nx_shClock', x: 4800, y: 4790, w: 900, h: 400, r: -0.014, torn: 1.8, tint: '#E4DCCF', tape: [[60, 6, -0.5, 90], [840, 6, 0.5, 90]] });
  p.strip = VX.sheet({ key: 'nx_strip', x: 1400, y: 11040, w: 1580, h: 250, r: 0.006, torn: 2 });
  p.leanF2 = VX.doc({ key: 'nx_leanf2', src: LEAN, crop: [960, 360, 1660, 960], x: 335, y: 10730, w: 650, r: -0.02, res: 2, tape: [[90, 2, -0.2, 90], [560, 4, 0.15, 90]] });
  return p;
})());

// ---- pen: wobbly hand-drawn strokes, drawn at 12 fps (ink or red)
const HC = {}, c01 = (v) => Math.min(1, Math.max(0, v));
const pen = (c, key, pts, lt, at, dur, o = {}) => { const h = HC[key] || (HC[key] = (() => { const q = DG.hand(pts, { amp: o.amp ?? 1.5, seed: o.seed || (key.length * 7 + key.charCodeAt(key.length - 1)) }); return { pts: q, cum: DG.cum(q) }; })()); const q = lt == null ? 1 : c01((VX.st(lt) - at) / dur); if (q > 0) VX.plot(c, h.pts, q, { cum: h.cum, col: o.red ? VX.C.redHi : VX.C.ink, lw: o.lw || 5 }); };
const arc = (cx, cy, rx, ry, a0, a1, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
const box = (c, key, x0, y0, x1, y1, lt, at, dur, o = {}) => [[[x0, y0], [x1, y0 + 3]], [[x1, y0 + 3], [x1 - 3, y1]], [[x1 - 3, y1], [x0 + 2, y1 - 3]], [[x0 + 2, y1 - 3], [x0, y0 - 8]]].forEach((sg, i) => pen(c, key + i, sg, lt, at + i * dur / 4, dur / 4, { amp: 1.2, ...o }));
const arrow = (c, key, a, b, lt, at, dur, o = {}) => { const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = o.head || 26; pen(c, key, [a, b], lt, at, dur, o); pen(c, key + 'h', [[b[0] - L * Math.cos(ang - 0.5), b[1] - L * Math.sin(ang - 0.5)], b, [b[0] - L * Math.cos(ang + 0.5), b[1] - L * Math.sin(ang + 0.5)]], lt, at + dur, 0.15, o); };
const hand = (c, text, x, y, lt, at, o = {}) => VX.type(c, text, x, y, { font: VX.font('hand', o.size || 64), size: o.size || 64, col: o.red ? VX.C.redHi : VX.C.ink, t: lt, at, rate: 16 });
const certify = (c, pc, lt, tU, tC) => pc.local(c, () => { const a = pc.S(1953, 1183, 500, 43), b = pc.S(1843, 1231, 204, 43); if (tU != null || lt == null) VX.underline(c, a.x, a.y + a.h + 2, a.x + a.w, lt, tU, 0.6); VX.circle(c, b.x + b.w / 2, b.y + b.h / 2, b.w * 0.66, b.h * 0.95, lt, tC, 0.7); });

// ---- s8a: one sheet of graph paper; the pen sorts math / code / games under "fast"
function shotSheet(c, s, lt) { const p = pieces(), A = p.shA;
  const cam = VX.camera(F([-190, -20, 1900, 1069]), [{ at: CUT.code - 0.1, to: F([-60, 40, 1640, 922]), ease: 'find', dur: 0.9 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { p.lean.at(-90, 250, -0.04).draw(c); p.proofPg.at(-60, 850, 0.05).draw(c); p.rie.at(1560, 960, 0.05).draw(c); p.fed.draw(c); p.robot.draw(c); p.drug.draw(c); A.draw(c);
    A.local(c, () => { const t = lt;
      arrow(c, 'ax', [110, 170], [1290, 170], t, W('s8a', 'AI'), 0.9, { lw: 6, red: true, head: 34 }); hand(c, 'fast', 1150, 135, t, W('s8a', 'fastest'), { size: 72, red: true });
      pen(c, 'sig', [[380, 330], [230, 330], [320, 440], [230, 550], [380, 550]], t, W('s8a', 'math') - 0.15, 0.45, { lw: 7 }); hand(c, 'math', 245, 660, t, W('s8a', 'math') + 0.3);
      pen(c, 'lt', [[640, 360], [560, 440], [640, 520]], t, W('s8a', 'code') - 0.15, 0.2, { lw: 7 }); pen(c, 'sl', [[745, 335], [685, 545]], t, W('s8a', 'code') + 0.05, 0.15, { lw: 7 }); pen(c, 'gt', [[790, 360], [870, 440], [790, 520]], t, W('s8a', 'code') + 0.2, 0.2, { lw: 7 }); hand(c, 'code', 655, 660, t, W('s8a', 'code') + 0.4);
      [[1090, 330, 1090, 550], [1170, 330, 1170, 550], [1015, 403, 1245, 403], [1015, 477, 1245, 477]].forEach((l, i) => pen(c, 'g' + i, [[l[0], l[1]], [l[2], l[3]]], t, W('s8a', 'games') - 0.15 + i * 0.1, 0.12, { lw: 6 }));
      pen(c, 'gx1', [[1030, 345], [1075, 390]], t, W('s8a', 'games') + 0.3, 0.08, { lw: 6 }); pen(c, 'gx2', [[1075, 345], [1030, 390]], t, W('s8a', 'games') + 0.4, 0.08, { lw: 6 }); pen(c, 'go', arc(1130, 440, 24, 24, 0, 6.6, 20), t, W('s8a', 'games') + 0.5, 0.15, { lw: 6 }); hand(c, 'games', 1060, 660, t, W('s8a', 'games') + 0.6);
      // "code is next ... tests tell you instantly whether it works"
      pen(c, 'cc', arc(715, 455, 215, 185, -2.4, 4.2, 48), t, W('s8a', 'Code', 1), 0.7, { red: true, lw: 6, amp: 2.4 });
      arrow(c, 'r1', [600, 745], [830, 745], t, W('s8a', 'instantly'), 0.12, { red: true, lw: 6 }); arrow(c, 'r2', [830, 790], [600, 790], t, W('s8a', 'instantly') + 0.25, 0.12, { red: true, lw: 6 });
      pen(c, 'bolt', [[935, 330], [895, 430], [945, 430], [905, 540]], t, W('s8a', 'tell'), 0.25, { red: true, lw: 6, amp: 0.6 }); });
    if (lt < 3.15) VX.chapterCard(c, "What's next", 170, 470, { t: lt, size: 120 }); }); }

// ---- s8b: three real prints, an hourglass sketched beside them, one red loop
function shotSlow(c, s, lt) { const p = pieces(), S = p.shSlow, cam = F([1370, -110, 1740, 979]);
  VX.desk(c, cam); VX.world(c, cam, () => { p.shA.draw(c); p.rie.at(1560, 960, 0.05).draw(c); p.proofPg.at(3050, 120, 0.06).draw(c); p.fed.draw(c); p.robot.draw(c); p.drug.draw(c); S.draw(c);
    S.local(c, () => { const t = lt, t0 = W('s8b', 'slow') - 0.2; pen(c, 'h1', [[95, 80], [235, 80]], t, t0, 0.12, { lw: 6 }); pen(c, 'h2', [[105, 80], [225, 300], [105, 300], [225, 80]], t, t0 + 0.15, 0.5, { lw: 6, amp: 0.8 }); pen(c, 'h3', [[95, 300], [235, 300]], t, t0 + 0.7, 0.12, { lw: 6 });
      pen(c, 'h4', [[165, 195], [165, 265]], t, t0 + 0.9, 0.3, { lw: 3, red: true, amp: 2.5 }); pen(c, 'h5', arc(165, 300, 42, 22, Math.PI, 2 * Math.PI, 12), t, t0 + 1.2, 0.2, { lw: 4, red: true }); hand(c, 'slow', 115, 368, t, t0 + 0.5, { size: 60 }); });
    VX.circle(c, 2180, 420, 720, 430, lt, W('s8b', 'people'), 1.0); }); }

// ---- "from finding answers to checking them": two line drawings and an arrow
function shotSkill(c, s, lt) { const p = pieces(), K = p.shSkill, cam = F([500, 2430, 1900, 1069]);
  VX.desk(c, cam); VX.world(c, cam, () => { p.lean.at(760, 2520, 0.03).draw(c); p.robot.at(2130, 2500, 0.03).draw(c); p.proofPg.at(640, 3420, -0.04).draw(c); p.rie.at(1500, 3440, 0.05).draw(c); p.fed.at(2240, 3400, -0.02).draw(c); p.drug.at(1420, 2400, -0.03).draw(c); K.draw(c);
    K.local(c, () => { const t = lt, t0 = CUT.skill + 0.2;
      pen(c, 'q1', [...arc(340, 215, 75, 75, Math.PI, 2.45 * Math.PI, 26), [345, 330], [345, 370]], t, t0, 0.6, { lw: 8 }); pen(c, 'q2', arc(345, 425, 7, 7, 0, 6.6, 10), t, t0 + 0.65, 0.1, { lw: 8 }); hand(c, 'finding', 250, 540, t, W('s8b', 'finding'), { size: 76 });
      arrow(c, 'sa', [560, 290], [900, 290], t, W('s8b', 'shifts'), 0.6, { red: true, lw: 7, head: 34 });
      box(c, 'ru', 990, 230, 1370, 340, t, W('s8b', 'to') - 0.2, 0.5, { lw: 7 }); for (let i = 1; i < 10; i++) pen(c, 'rt' + i, [[990 + i * 38, 230], [990 + i * 38, i % 5 ? 262 : 285]], t, W('s8b', 'checking', 1) + i * 0.05, 0.06, { lw: 4, amp: 0.4 });
      hand(c, 'checking', 1050, 540, t, W('s8b', 'checking', 1), { size: 76 }); VX.underline(c, 1045, 560, 1330, t, W('s8b', 'them'), 0.5); }); }); }

// ---- s9a: the AI Index takeaway seen whole; GOLD; the pen draws the clock; HALF
function shotIndex(c, s, lt) { const p = pieces(), T = p.take, K = p.shClock, tH = W('s9a', 'half');
  const cam = VX.camera(F([3380, 4060, 1800, 1012]), [{ at: W('s9a', "It's") - 0.95, to: F([3620, 4095, 1800, 1012]), ease: 'find', dur: 0.9 }, { at: tH - 0.22, to: F([3840, 4270, 1500, 844]), ease: 'punch' }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { p.p37.at(5560, 4560, 0.04).draw(c); p.proofPg.at(3640, 4880, -0.05).draw(c); p.cover.at(3740, 4360, -0.05).draw(c); T.draw(c); K.draw(c);
    T.local(c, () => { const t = lt; pen(c, 'br', [[40, 36], [18, 36], [18, 318], [40, 318]], t, W('s9a', 'best'), 0.6, { red: true, lw: 6, amp: 1 });
      VX.hl(c, T.S(398, 615, 1294, 84), t, W('s9a', 'win'), W('s9a', 'at')); VX.hl(c, T.S(283, 703, 1250, 83), t, W('s9a', 'at'), WE('s9a', 'Olympiad'));
      VX.hl(c, T.S(1112, 1084, 552, 41), t, W('s9a', 'read'), WE('s9a', 'clock')); VX.hl(c, T.S(277, 1132, 499, 41), t, W('s9a', 'right'), WE('s9a', 'time')); });
    K.local(c, () => { const t = lt, t0 = W('s9a', 'read'), cx = 190, cy = 205, r = 150; pen(c, 'cf', arc(cx, cy, r, r, -1.7, 4.75, 56), t, t0, 0.7, { lw: 7, amp: 2 });
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 - Math.PI / 2, r0 = i % 3 ? r - 20 : r - 34; pen(c, 'ck' + i, [[cx + Math.cos(a) * r0, cy + Math.sin(a) * r0], [cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6)]], t, t0 + 0.75 + i * 0.05, 0.05, { lw: 5, amp: 0.3 }); }
      pen(c, 'hh', [[cx, cy], [cx + 62, cy - 48]], t, W('s9a', 'right') - 0.1, 0.15, { lw: 8, amp: 0.5 }); pen(c, 'mh', [[cx, cy], [cx - 28, cy - 108]], t, W('s9a', 'right') + 0.1, 0.15, { lw: 6, amp: 0.5 }); pen(c, 'cd', arc(cx, cy, 6, 6, 0, 6.6, 10), t, W('s9a', 'right') + 0.3, 0.08, { lw: 7 }); });
    VX.label(c, 'Stanford AI Index 2026', 3925, 4172, { size: 30, r: -0.014 }); });
  if (VX.on(lt, W('s9a', 'gold'))) liftP(c, cam, 2.5, p.gold.at(5185, 4310, 0.05)); if (VX.on(lt, tH)) liftP(c, cam, 2.5, p.half.at(4990, 4800, -0.02)); }

// ---- s9b: the real Lean statement, whole; red pen on "are correct"
function shotLean(c, s, lt) { const p = pieces(), L = p.leanBig.at(3360, 6560, -0.008);
  const cam = VX.camera(F([2050, 5975, 2150, 1209]), [{ at: W('s9b', 'It') - 0.8, to: F([2285, 5975, 2150, 1209]), ease: 'find', dur: 0.8 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { p.proofPg.at(2330, 6640, -0.04).draw(c); p.tao.at(2280, 6150, 0.05).draw(c); p.rie.at(4290, 6700, 0.05).draw(c); p.proof.at(4480, 6200, -0.04).draw(c); L.draw(c);
    certify(c, L, lt, W('s9b', 'one'), W('s9b', 'right') - 0.15); }); }
function taoDesk(c, lt, p, L) { p.proofPg.at(560, 9230, 0.04).draw(c); p.rie.at(1160, 9290, -0.05).draw(c); p.fedF.at(2500, 9420, 0.05).draw(c); L.draw(c); p.tao.draw(c); p.proof.draw(c); }
function shotTao(c, s, lt) { const p = pieces(), a = p.tao.pt(900, 70), b = p.proof.pt(60, 40), t0 = W('s10a', 'It') - 0.5, L = p.lean.at(2290, 8200, 0.025);
  const cam = VX.camera(F([275, 8045, 1230, 692]), [{ at: t0, to: F([320, 7960, 2300, 1294]), ease: 'pull', dur: 0.9 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { taoDesk(c, lt, p, L);
    p.proof.local(c, () => VX.hl(c, p.proof.S(338, 218, 746, 30), lt, W('s10a', 'days'), W('s10a', 'days') + 0.6));
    VX.string(c, a, b, lt, t0, 0.9, { sag: 0.02 });
    VX.label(c, 'Terence Tao', 310, 8215, { size: 34, r: -0.025 });  });
  liftP(c, cam, 2.5, p.n2050); if (VX.on(lt, W('s10a', 'thirty'))) liftP(c, cam, 2.5, p.n36); }
function shotScore(c, s, lt) { const p = pieces(), L = p.lean.at(2290, 8200, 0.025);
  const cam = VX.camera(F([320, 7960, 2300, 1294]), [{ at: W('s10b', 'Maybe', 1) - 0.4, to: F([770, 7950, 1900, 1069]), ease: 'find', dur: 1.0 }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { taoDesk(c, lt, p, L);
    VX.string(c, p.tao.pt(900, 70), p.proof.pt(60, 40), null, 0, 0, { sag: 0.02 }); VX.string(c, p.proof.pt(760, 30), L.pt(330, 370), lt, W('s10b', 'was', 1), 0.6, { sag: 0.04 });
    p.proof.local(c, () => { const r = p.proof.S(338, 218, 746, 30); VX.hl(c, r, 99, 0, 1); VX.underline(c, r.x, r.y + r.h + 26, r.x + r.w * 0.8, lt, W('s10b', 'math') - 0.3, 0.6); });
    L.local(c, () => VX.circle(c, 310, 188, 330, 200, lt, W('s10b', 'scorekeeper'), 0.8)); VX.label(c, 'Terence Tao', 310, 8215, { size: 34, r: -0.025 }); });
  liftP(c, cam, 2.5, p.n2050); liftP(c, cam, 2.5, p.n36); }
// ---- s10b: every other field gets an empty hand-drawn frame; math already has its checker
function shotYours(c, s, lt) { const p = pieces(), tY = W('s10b', 'yours'), K = p.strip;
  const cam = VX.camera(F([-10, 10345, 2180, 1226]), [{ at: tY - 0.2, to: F([150, 10410, 1980, 1114]), ease: 'punch' }])(lt);
  VX.desk(c, cam); VX.world(c, cam, () => { p.proofPg.at(250, 11190, 0.04).draw(c); p.rie.at(2040, 11230, -0.04).draw(c); p.proof.at(760, 11430, 0.03).draw(c); K.draw(c);
    p.leanF2.draw(c); certify(c, p.leanF2, null, null, null); p.fedF.draw(c); p.drugF.draw(c); p.robotF.draw(c);
    K.local(c, () => [285, 775, 1290].forEach((x, i) => box(c, 'bx' + i, x - 195, 38, x + 195, 212, lt, W('s10b', ['every', 'other', 'field'][i]) - 0.05, 0.4, { lw: 6 }))); });
  if (VX.on(lt, tY)) lift(c, cam, 3, 1560, 11262, () => { const y = p.yours.at(1540, 11262, -0.02); y.draw(c); y.local(c, () => VX.hl(c, [10, 14, y.w - 20, y.h - 28], lt, tY + 0.08, tY + 0.5)); }); }
function shotEnd(c, s, lt) { const p = pieces(), cam = F([0, 12980, 1920, 1080]), E = p.endCut;
  VX.desk(c, cam); VX.world(c, cam, () => { p.tao.at(170, 13130, 0.06).draw(c); p.proof.at(1740, 13120, -0.05).draw(c); p.lean.at(1690, 13900, 0.04).draw(c); p.fedF.at(200, 13930, -0.04).draw(c); p.drugF.at(960, 14150, 0.02).draw(c); p.rie.at(960, 12900, -0.02).draw(c);
    p.end.draw(c); p.logoChip.draw(c);
    VX.type(c, 'THIS IS', 800, 13338, { font: VX.font('cap', 34), size: 34, col: 'rgba(238,237,237,.72)', track: 6 });
    VX.underline(c, 800, 13672, 1560, lt, WE('s10c', 'Econ'), 0.6, { lw: 9, seed: 4 });
    VX.type(c, 'Subscribe for the next one.', 800, 13752, { font: VX.font('serif', 50), size: 50, col: VX.C.paper, t: lt, at: W('s10c', 'Subscribe'), rate: 22 }); });
  lift(c, cam, 2, 960, 13520, () => { if (VX.on(lt, W('s10c', 'Project'))) E[0].draw(c); if (VX.on(lt, W('s10c', 'AI'))) E[1].draw(c); if (VX.on(lt, W('s10c', 'Econ'))) E[2].draw(c); }); }
})();

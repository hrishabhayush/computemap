// Example scene. Pieces are made once (module level, lazily after images load), then every frame is a pure function of t.
(() => {
const CH = VX.chunk('_example', {
  range: { start: 10.048, end: 16.048 },                     // real chunks omit this: the range comes from film.json chapters
  assets: ['tao-freeze.jpg', 'alpoge-remark.pdf.png'],
  shots: [{ from: 0, draw: shot1 }],
});
let P = null;
const pieces = () => P || (P = {
  tao: VX.print({ key: 'ex_tao', src: 'tao-freeze.jpg', x: 700, y: 520, w: 900, r: -0.025 }),
  note: VX.doc({ key: 'ex_note', src: 'alpoge-remark.pdf.png', crop: [250, 60, 890, 420], x: 1560, y: 600, w: 820, r: 0.03, torn: true, res: 3 }),
  n36: VX.cutNumerals({ key: 'ex_36', text: '36 DAYS', x: 1500, y: 200, size: 150, r: -0.03, seed: 4 }),
});
const tWord = VX.W('s2a', 'Tao');                             // chunk-local time of a spoken word
function shot1(c, s, lt) {
  const p = pieces();
  const hlLine = p.note.S(338, 218, 746, 30);                 // the line on the SCAN (source px) -> local rect
  const cam = VX.camera([140, 40, 1900, 1000], [              // start: frame this world rect
    { at: 2.2, to: p.note.rectS(300, 200, 790, 70), ease: 'find', dur: 1.0, fill: 0.7 },   // land on the line being read
    { at: 4.8, to: [140, 40, 1900, 1000], ease: 'pull', dur: 1.1 },
  ])(lt);
  VX.desk(c, cam);
  VX.world(c, cam, () => {
    p.tao.draw(c); p.note.draw(c);
    VX.string(c, p.tao.pt(820, 60), p.note.pt(60, 30), lt, 1.2, 0.8);
    p.note.local(c, () => { VX.hl(c, hlLine, lt, 3.3, 4.4); const pr = p.note.S(868, 220, 58, 28); VX.circle(c, pr.x + pr.w / 2, pr.y + pr.h / 2, pr.w * 0.72, pr.h * 0.95, lt, 4.2, 0.7); });
    VX.label(c, 'Terence Tao', p.tao.pt(30, 0)[0], p.tao.rect()[1] + p.tao.h + 6, { t: lt, at: tWord - 0.6 });
  });
  VX.layer(c, cam, 2, () => p.n36.draw(c));                   // a higher piece: moves in parallax
}
})();

// Inputs for the Vox-style version of the whole film (0–367.108 s, the v3 timeline's timing, unchanged):
//   film.json  lines with absolute word times, chapter ranges, the real clips and cards
//   vo.wav     narration only
//   bed.wav    narration + the three real clips' own sound + the three music beds (no sound effects)
//   assets/clips/*.mp4  the exact clip spans the film plays (Tao at 1.15x, as in the film)
//   node prep.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const here = new URL('.', import.meta.url).pathname, v3 = here + '../../';
const FF = '/Applications/Cardboard.app/Contents/Resources/bin/ffmpeg';
const BUNDLE = '/Users/hrishabhayush/Movies/Cardboard/accounts/60136b17c9c61d2b3272d329704a7f2f072cf1634abda62b1c96ca8a44dfda80/Why Math Fell First v3.cardboard/media/';
const L = JSON.parse(readFileSync(v3 + 'layout.json')), W = JSON.parse(readFileSync(v3 + 'words.json')), V = JSON.parse(readFileSync(v3 + 'voice.json'));
const S = JSON.parse(readFileSync(v3 + 'script.json')), M = JSON.parse(readFileSync(v3 + 'sound.json')).music;
const D = L.end, r = n => +n.toFixed(3), ff = a => execFileSync(FF, ['-v', 'error', '-y', ...a]);
const MEDIA = { 'tao-numberphile.mp4': '870cdc82-d4bc-4861-8861-beef0a606875.mp4', 'clip-reaction2.mp4': 'afede7ce-d058-4eb9-9145-d2cca5798a95.mp4',
  'clip-harvard2.mp4': '9afa6ea3-689e-4a4c-98aa-5baa1186a544.mp4', 'blankslate-raft.mp3': '529d2c3a-504c-47e5-800b-46d003c9a23a.mp3',
  'main-road-mark-july.mp3': 'fbd26a81-7862-411e-a0f7-e93a77d3d191.mp3' };

const lines = S.map(({ id, text }) => ({ id, text, start: r(L.line[id].start), end: r(L.line[id].end),
  words: W[id].words.map(w => ({ w: w.w, t: r(L.line[id].start + w.t), e: r(L.line[id].start + w.e) })) }));
const cards = L.items.filter(x => x.kind === 'card').map(x => ({ text: x.text, start: r(x.start), end: r(x.end), title: !!x.title }));
const clips = L.items.filter(x => x.kind === 'clip').map((x, i) => ({ file: `clips/clip${i + 1}-${x.src.replace('.mp4', '')}.mp4`, name: x.name, src: x.src,
  start: r(x.start), end: r(x.end), in: x.in, out: x.out, speed: x.speed || 1, volume: x.volume }));
const freeze = L.items.find(x => x.kind === 'freeze');
const cuts = [0, 52.758, 156.468, 222.368, 300.138, D]; // chapter cards start each chunk (the title card belongs to the hook)
const chapters = ['hook', 'problem', 'checker', 'realworld', 'next'].map((id, i) => ({ id, start: r(cuts[i]), end: r(cuts[i + 1]) }));
writeFileSync(here + 'film.json', JSON.stringify({ duration: D, fps: 30, width: 1920, height: 1080, chapters, cards, clips,
  freeze: { file: 'tao-freeze.jpg', start: freeze.start, end: freeze.end }, lines }, null, 1));

// the clips exactly as the film plays them (video + sound), so a scene can show frame t of a clip as film time start + t
mkdirSync(here + 'assets/clips', { recursive: true });
for (const c of clips) ff(['-ss', String(c.in), '-t', String(r(c.out - c.in)), '-i', BUNDLE + MEDIA[c.src],
  '-vf', `setpts=PTS/${c.speed},scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,fps=30`,
  '-af', `atempo=${c.speed}`, '-c:v', 'libx264', '-crf', '14', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '256k', '-t', String(r(c.end - c.start)), here + 'assets/' + c.file]);

// vo.wav: narration at 80, as gen.tsx voices it
const ids = S.map(x => x.id);
const vin = ids.flatMap(id => ['-i', BUNDLE + V[id].media + '.mp3']);
const vmix = ids.map((id, i) => `[${i}:a]adelay=${Math.round(L.line[id].start * 1000)}:all=1,volume=0.8,aformat=sample_rates=48000:channel_layouts=stereo[v${i}]`).join(';') +
  `;${ids.map((_, i) => `[v${i}]`).join('')}amix=inputs=${ids.length}:normalize=0,apad,atrim=0:${D}[o]`;
ff([...vin, '-filter_complex', vmix, '-map', '[o]', '-ar', '48000', '-ac', '2', here + 'vo.wav']);

// bed.wav = vo + clip sound + music, levels as in gen.tsx / sound.json
const ins = ['-i', here + 'vo.wav', ...clips.flatMap(c => ['-i', here + 'assets/' + c.file]),
  ...M.flatMap(m => ['-ss', String(m.in), '-t', String(r(m.end - m.start)), '-i', BUNDLE + MEDIA[m.src]])];
const fmt = 'aformat=sample_rates=48000:channel_layouts=stereo';
const cf = clips.map((c, i) => `[${i + 1}:a]volume=${c.volume / 100},afade=t=in:d=0.08,afade=t=out:st=${r(c.end - c.start - 0.08)}:d=0.08,adelay=${Math.round(c.start * 1000)}:all=1,${fmt}[c${i}]`);
const mf = M.map((m, i) => { const d = r(m.end - m.start); return `[${i + 1 + clips.length}:a]volume=${m.vol / 100},afade=t=in:d=${m.fadeIn},afade=t=out:st=${r(d - m.fadeOut)}:d=${m.fadeOut},adelay=${Math.round(m.start * 1000)}:all=1,${fmt}[m${i}]`; });
const all = ['[0:a]', ...clips.map((_, i) => `[c${i}]`), ...M.map((_, i) => `[m${i}]`)];
ff([...ins, '-filter_complex', [...cf, ...mf, `${all.join('')}amix=inputs=${all.length}:normalize=0,apad,atrim=0:${D},alimiter=limit=0.89:attack=2:release=60:level=disabled[o]`].join(';'),
  '-map', '[o]', '-ar', '48000', '-ac', '2', here + 'bed.wav']);
console.log('film', D + 's;', chapters.map(c => `${c.id} ${c.start}-${c.end}`).join(', '), ';', clips.length, 'clips');

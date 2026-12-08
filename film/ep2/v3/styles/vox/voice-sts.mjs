// Placeholder ElevenLabs narration until the real voiceover: each recorded line goes through ElevenLabs speech-to-speech
// (VOICE env, default Jessica Anne Bogart), so the new voice keeps the recording's exact timing and every word cue in the film still lands.
//   node --env-file=.env.local film/ep2/v3/styles/vox/voice-sts.mjs [picture.mp4 out.mp4]
//   → _tmp/sts/<line>.mp3, vo-11labs.wav, bed-11labs.wav (new voice + the clips' own sound, no music)
//   with picture.mp4: also lays bed-11labs.wav + every chunk's sfx.json under that picture (video copied) → out.mp4
import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js';
import { readFileSync, existsSync, mkdirSync, createReadStream, createWriteStream } from 'node:fs';
import { Readable } from 'node:stream';
import { finished } from 'node:stream/promises';
import { execFileSync } from 'node:child_process';
const here = new URL('.', import.meta.url).pathname, v3 = here + '../../';
const BIN = existsSync('/Applications/Cardboard.app/Contents/Resources/bin/ffmpeg') ? '/Applications/Cardboard.app/Contents/Resources/bin/' : '';
const BUNDLE = '/Users/hrishabhayush/Movies/Cardboard/accounts/60136b17c9c61d2b3272d329704a7f2f072cf1634abda62b1c96ca8a44dfda80/Why Math Fell First v3.cardboard/media/';
const L = JSON.parse(readFileSync(v3 + 'layout.json')), V = JSON.parse(readFileSync(v3 + 'voice.json')), S = JSON.parse(readFileSync(v3 + 'script.json'));
const F = JSON.parse(readFileSync(here + 'film.json')), D = F.duration;
const ff = a => execFileSync(BIN + 'ffmpeg', ['-v', 'error', '-y', ...a], { stdio: 'inherit' });
const dur = f => +execFileSync(BIN + 'ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' });
const fmt = 'aformat=sample_rates=48000:channel_layouts=stereo';

const VOICE = process.env.VOICE || 'lxYfHSkYm1EzQzGhdbfc', el = new ElevenLabsClient(), dir = here + `_tmp/sts/${VOICE}/`;
mkdirSync(dir, { recursive: true });
for (const { id } of S) {
  const src = BUNDLE + V[id].media + '.mp3', out = dir + id + '.mp3';
  if (!existsSync(out)) {
    const audio = await el.speechToSpeech.convert(VOICE, { audio: createReadStream(src), modelId: 'eleven_multilingual_sts_v2', seed: 7 });
    await finished(Readable.fromWeb(audio).pipe(createWriteStream(out)));
  }
  console.log(id, 'in', dur(src).toFixed(2), 'out', dur(out).toFixed(2));
}

// vo-11labs.wav exactly as prep.mjs builds vo.wav, with the converted lines
const ids = S.map(x => x.id);
ff([...ids.flatMap(id => ['-i', dir + id + '.mp3']), '-filter_complex',
  ids.map((id, i) => `[${i}:a]adelay=${Math.round(L.line[id].start * 1000)}:all=1,volume=${process.env.VOGAIN || 0.8},${fmt}[v${i}]`).join(';') +
  `;${ids.map((_, i) => `[v${i}]`).join('')}amix=inputs=${ids.length}:normalize=0,apad,atrim=0:${D}[o]`, '-map', '[o]', '-ar', '48000', '-ac', '2', here + 'vo-11labs.wav']);
// bed-11labs.wav = new voice + the clips' own sound (levels as prep.mjs), no music
const C = F.clips;
ff(['-i', here + 'vo-11labs.wav', ...C.flatMap(c => ['-i', here + 'assets/' + c.file]), '-filter_complex',
  [...C.map((c, i) => `[${i + 1}:a]volume=${c.volume / 100},afade=t=in:d=0.08,afade=t=out:st=${(c.end - c.start - 0.08).toFixed(3)}:d=0.08,adelay=${Math.round(c.start * 1000)}:all=1,${fmt}[c${i}]`),
   `[0:a]${C.map((_, i) => `[c${i}]`).join('')}amix=inputs=${C.length + 1}:normalize=0,apad,atrim=0:${D},alimiter=limit=0.89:attack=2:release=60:level=disabled[o]`].join(';'),
  '-map', '[o]', '-ar', '48000', '-ac', '2', here + 'bed-11labs.wav']);
console.log('wrote vo-11labs.wav, bed-11labs.wav');

// optional: new soundtrack (bed-11labs + sound effects, as assemble.mjs mixes them) under an existing cut's picture
const [pic, outMp4] = process.argv.slice(2);
if (pic) {
  const cues = F.chapters.flatMap(c => existsSync(`${here}${c.id}/sfx.json`) ? JSON.parse(readFileSync(`${here}${c.id}/sfx.json`)) : [])
    .filter(q => existsSync(here + 'assets/sfx/' + q.file));
  const fx = cues.map((q, i) => `[${i + 2}:a]atrim=0:${q.len ?? 2},afade=t=out:st=${Math.max(0, (q.len ?? 2) - 0.1)}:d=0.1,volume=${q.gain ?? 0.2},adelay=${Math.round(q.t * 1000)}:all=1,${fmt}[f${i}]`);
  ff(['-i', pic, '-i', here + 'bed-11labs.wav', ...cues.flatMap(q => ['-i', here + 'assets/sfx/' + q.file]), '-filter_complex',
    [...fx, `[1:a]${fmt}[b];[b]${cues.map((_, i) => `[f${i}]`).join('')}amix=inputs=${cues.length + 1}:normalize=0,atrim=0:${D},alimiter=limit=0.89:attack=2:release=60:level=disabled[a]`].join(';'),
    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', outMp4]);
  console.log('wrote', outMp4, cues.length, 'sfx');
}

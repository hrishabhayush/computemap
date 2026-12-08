// Joins the five chunk renders (<chunk>/<chunk>.mp4, hard cuts) and lays bed.wav + every chunk's sfx.json under them.
//   node assemble.mjs [out.mp4]      default: why-math-fell-first-vox-1080p.mp4
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const here = new URL('.', import.meta.url).pathname;
// ffmpeg/ffprobe: Cardboard's bundled copies on the Mac, else whatever is on PATH (cloud/Linux)
const BIN = existsSync('/Applications/Cardboard.app/Contents/Resources/bin/ffmpeg') ? '/Applications/Cardboard.app/Contents/Resources/bin/' : '';
const sfxPath = name => here + 'assets/sfx/' + name; // the Cardboard library's sound effects, copied by name (see ../../sound.mjs)
const F = JSON.parse(readFileSync(here + 'film.json')), out = here + (process.argv[2] || 'why-math-fell-first-vox-1080p.mp4');
const frames = f => +execFileSync(BIN + 'ffprobe', ['-v', 'error', '-count_packets', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f], { encoding: 'utf8' }).trim();
const parts = F.chapters.map(c => {
  const f = `${here}${c.id}/${c.id}.mp4`, want = Math.round((c.end - c.start) * 30);
  if (!existsSync(f)) throw new Error('missing ' + f);
  const n = frames(f); if (Math.abs(n - want) > 1) throw new Error(`${c.id}: ${n} frames, want ${want}`);
  return f;
});
writeFileSync(here + '.concat.txt', parts.map(p => `file '${p}'`).join('\n'));
const cues = F.chapters.flatMap(c => { const f = `${here}${c.id}/sfx.json`; return existsSync(f) ? JSON.parse(readFileSync(f)) : []; })
  .filter(q => { const ok = existsSync(sfxPath(q.file)); if (!ok) console.warn('skip unknown sfx', q.file); return ok; });
const fmt = 'aformat=sample_rates=48000:channel_layouts=stereo';
const fx = cues.map((q, i) => `[${i + 2}:a]atrim=0:${q.len ?? 2},afade=t=out:st=${Math.max(0, (q.len ?? 2) - 0.1)}:d=0.1,volume=${q.gain ?? 0.2},adelay=${Math.round(q.t * 1000)}:all=1,${fmt}[f${i}]`);
const graph = [...fx, `[1:a]${fmt}[b];[b]${cues.map((_, i) => `[f${i}]`).join('')}amix=inputs=${cues.length + 1}:normalize=0,atrim=0:${F.duration},alimiter=limit=0.89:attack=2:release=60:level=disabled[a]`].join(';');
execFileSync(BIN + 'ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', here + '.concat.txt', '-i', here + (process.env.BED || 'bed.wav'),
  ...cues.flatMap(q => ['-i', sfxPath(q.file)]), '-filter_complex', graph, '-map', '0:v', '-map', '[a]',
  '-c:v', 'libx264', '-crf', '16', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-b:a', '256k',
  '-frames:v', String(Math.round(F.duration * 30)), '-movflags', '+faststart', out], { stdio: 'inherit' });
console.log('wrote', out, frames(out), 'frames,', cues.length, 'sfx');

// Cuts the human take into per-line narration clips (retakes and spoken notes dropped) + word timings.
import {readFileSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const root=new URL('../',import.meta.url).pathname,here=root+'film/out/voice-take1/',out=root+'film/public/narration/';
const ff=root+'node_modules/@remotion/compositor-darwin-arm64/ffmpeg';
const W=JSON.parse(readFileSync(here+'words.json','utf8'));
// One segment = words from the first match of `a` at/after time `from` through the next match of `b`.
const seg=(a,from,b)=>{const i=W.findIndex(w=>w.t>=from&&a.test(w.w));const j=W.findIndex((w,k)=>k>=i&&b.test(w.w));if(i<0||j<0)throw new Error(`segment ${a} ${b}`);return [i,j]};
const lines={
 's01-0':[seg(/^Hey/,3,/^laptop/)],'s01-1':[seg(/^you$/,15,/^tower/)],
 's02-0':[seg(/^The$/,27,/^provider/)],'s03-0':[seg(/^At$/,47,/^stage/)],
 's04-0':[seg(/^Then$/,70,/^model/),seg(/^It$/,105,/^answer/)],
 's05-0':[seg(/^Inside$/,122,/^other/)],'s05-1':[seg(/^It's$/,149,/^matter\.$/)],
 's06-0':[seg(/^Software$/,169,/^once/)],
 'gpu-sample-0':[seg(/^Let's$/,192,/^happen/)],'gpu-sample-1':[seg(/^Beside$/,200,/^training/)],'gpu-sample-2':[seg(/^To$/,218,/^repeats/)],'gpu-sample-3':[seg(/^Typically/,227,/^it\.$/)],
 's08-0':[seg(/^None$/,254,/^location/),seg(/^In$/,284,/^worldwide/),seg(/^That's$/,300,/^thirty/)],
 's09-0':[seg(/^Almost$/,321,/^air\.$/)],'s10-0':[seg(/^The$/,368,/^chips\.$/)],'s11-0':[seg(/^As$/,388,/^device/)],'s12-0':[seg(/^All$/,412,/^answer/)],
};
const PRE=.15,POST=.3,JOIN=.5,text={};
for(const [name,segs] of Object.entries(lines)){
 const words=[],parts=[];let at=0;
 segs.forEach(([i,j],n)=>{
  const s=Math.max(W[i].t-PRE,(W[i-1]?.end??0)+.02),e=Math.min(W[j].end+POST,(W[j+1]?.t??1e9)-.02);
  if(n)at+=JOIN;
  for(const w of W.slice(i,j+1))words.push({t:+(w.t-s+at).toFixed(2),end:+(w.end-s+at).toFixed(2),w:w.w});
  parts.push([s,e,n?JOIN:0]);at+=e-s;
 });
 const f=parts.map(([s,e,gap],k)=>`[0]atrim=${s.toFixed(3)}:${e.toFixed(3)},asetpts=N/SR/TB[a${k}];`+(gap?`anullsrc=r=44100:cl=stereo,atrim=0:${gap}[g${k}];`:'')).join('')+parts.map(([,,gap],k)=>(gap?`[g${k}]`:'')+`[a${k}]`).join('')+`concat=n=${parts.length+parts.filter(p=>p[2]).length}:v=0:a=1,volume=3dB[o]`;
 execFileSync('./ffmpeg',['-hide_banner','-loglevel','error','-y','-i',here+'recording.wav','-filter_complex',f,'-map','[o]','-c:a','libmp3lame','-b:a','192k',out+name+'.mp3'],{cwd:root+'node_modules/@remotion/compositor-darwin-arm64'});
 const clip={duration:+at.toFixed(2),words};writeFileSync(out+name+'.json',JSON.stringify(clip));
 text[name]=words.map(w=>w.w).join(' ');
}
for(let i=0;i<4;i++)for(const ext of ['mp3','json'])writeFileSync(`${out}s07-${i}.${ext}`,readFileSync(`${out}gpu-sample-${i}.${ext}`));
const index=JSON.parse(readFileSync(out+'index.json','utf8'));for(const k of Object.keys(index))index[k]=JSON.parse(readFileSync(`${out}${k}.json`,'utf8'));
writeFileSync(out+'index.json',JSON.stringify(index));writeFileSync(here+'lines.json',JSON.stringify(text,null,1));
console.log(Object.entries(text).map(([k,v])=>`${k} (${index[k].duration}s): ${v}`).join('\n'));

import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {scenes} from './script.ts';
import {holdForExplanation,labelVisibility} from './label-focus.ts';
import narration from './public/narration/index.json' with {type:'json'};
import tokens from './public/context/tokens.json' with {type:'json'};
const source=readFileSync(new URL('./scenes.tsx',import.meta.url),'utf8');
for(const [,scene,line,cue,nth] of source.matchAll(/s(\d+)\.at\((\d+),'([^']+)'(?:,(\d+))?\)/g)){
 const id=`s${scene.padStart(2,'0')}-${line}`,matches=narration[id].words.filter(x=>x.w.toLowerCase().replace(/[^a-z0-9-]/g,'').startsWith(cue));
 assert(matches[Number(nth??0)],`Missing cue ${id}: ${cue} #${nth??0}`);
}
for(const scene of scenes)scene.lines.forEach((_,i)=>{
 const id=`${scene.id}-${i}`;assert(narration[id]?.duration>0);assert(statSync(new URL(`./public/narration/${id}.mp3`,import.meta.url)).size>1000);
});
for(const name of ['router','fiber','fiber-core','racks','board','dram','transformer','coldplate','wafer'])assert(statSync(new URL(`./public/context/${name}.jpg`,import.meta.url)).size>1000);
assert.equal(tokens.tokens.join(''),tokens.text);assert.equal(tokens.ids.length,tokens.tokens.length);
assert.equal(tokens.ids[tokens.tokens.indexOf(' physical')],7106);
const shots=holdForExplanation([{t:0,zoom:100,target:[0,0,0]},{t:10,zoom:180,target:[5,0,0]}]);
assert.equal(shots.length,3);assert.equal(shots[1].t,7.8);assert.deepEqual(shots[1].target,[0,0,0]);
assert.equal(labelVisibility(6,shots,()=> 'gpu').active,1);assert.equal(labelVisibility(9,shots,()=> 'gpu').active,0);
for(let i=0;i<4;i++)assert.deepEqual(narration[`s07-${i}`],narration[`gpu-sample-${i}`]);
console.log('Verified all narration cues, audio/assets, token IDs, camera holds, and approved GPU timing.');

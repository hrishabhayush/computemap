import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {photoVisibility,gpuActivity,weightExamples,weightValue} from './gpu-sample-layout.ts';
import {labelVisibility,labelAppearance} from './label-focus.ts';
import {focus} from '../src/exploration.ts';
import narration from './public/narration/index.json' with {type:'json'};

const source=readFileSync(new URL('./GpuSample.tsx',import.meta.url),'utf8');
assert.equal(Object.keys(narration).filter(k=>k.startsWith('gpu-sample-')).length,4);
for(const [,line,cue] of source.matchAll(/T.at\((\d+),'([^']+)'\)/g))assert(narration[`gpu-sample-${line}`].words.some(x=>x.w.toLowerCase().startsWith(cue)),`Narration cue missing: ${line}: ${cue}`);
for(const file of ['package-detail.jpg','die.jpg'])assert(statSync(new URL(`./public/gpu-sample/${file}`,import.meta.url)).size>1000,`Missing photograph: ${file}`);
for(const t of [-1,0,1,2,3,5])assert(photoVisibility(t,1,5)>=0&&photoVisibility(t,1,5)<=1);
assert.equal(photoVisibility(0,1,5),0);assert.equal(photoVisibility(3,1,5),1);assert.equal(photoVisibility(6,1,5),0);
console.log('Verified narration cues, photograph asset and popup visibility.');

const shots=[{t:0,zoom:80,target:[0,0,0]},{t:1,zoom:160,target:[0,0,0]},{t:4,zoom:160,target:[0,0,0]},{t:5,zoom:29,target:[0,0,0]}];
const view=()=> 'gpu';
assert.deepEqual(labelVisibility(.5,shots,view),{active:0,others:0});
assert.deepEqual(labelVisibility(1,shots,view),{active:0,others:0});
const entering=labelVisibility(1.15,shots,view);assert(entering.active>0&&entering.active<1&&entering.others===entering.active);
assert.deepEqual(labelVisibility(1.5,shots,view),{active:1,others:1});
assert.deepEqual(labelVisibility(3,shots,view),{active:1,others:0});
assert.deepEqual(labelVisibility(4.5,shots,view),{active:0,others:0});
console.log('Verified labels hide during moves, fade in after arrival, then focus.');

const cycles=[{from:2,to:4,emit:5}];
assert.equal(gpuActivity(1,cycles).phase,'idle');
assert.deepEqual(gpuActivity(3,cycles),{phase:'read',progress:.5});
assert.deepEqual(gpuActivity(4,cycles),{phase:'compute',progress:0});
assert.deepEqual(gpuActivity(5,cycles),{phase:'output',progress:0});
assert.equal(gpuActivity(5.5,cycles).phase,'idle');
console.log('Verified shared image/model read, compute and output timing.');

assert.equal(new Set(weightExamples.map(w=>w.cell)).size,3);
for(const {cell,value} of weightExamples){assert(cell>=0&&cell<54);assert.equal(weightValue(cell),value)}
for(let cell=0;cell<54;cell++)assert(Math.abs(weightValue(cell))<=1);
console.log('Verified extracted values match their heatmap cells.');

assert.deepEqual(labelAppearance(175,142),{scale:1,opacity:1});
const middle=labelAppearance(71,142),wide=labelAppearance(29,142);
assert(middle.scale<1&&middle.opacity>0&&middle.opacity<1);
assert(wide.scale<middle.scale&&wide.opacity===0);
assert.deepEqual(labelAppearance(284,142),{scale:1,opacity:1});
console.log('Verified labels shrink and disappear on pullback without growing on close-ups.');

const hbm=focus.hbm.position,die=focus.die.position;
assert(Math.abs(hbm[0]-die[0]+.28*.9)<.0001);
assert(Math.abs(hbm[2]-die[2]-.2*.9)<.0001);
assert(hbm[1]>die[1]);
console.log('Verified HBM anchor is on the front-left stack, distinct from the die.');

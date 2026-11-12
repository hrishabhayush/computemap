export function photoVisibility(t:number,from:number,to:number){
 const ease=(x:number)=>{const k=Math.max(0,Math.min(1,x));return k*k*(3-2*k)};
 return ease((t-from)/.55)*(1-ease((t-to+.55)/.55));
}

export const weightExamples=[{cell:9,value:-.940},{cell:22,value:.936},{cell:44,value:.117}];
export const weightValue=(cell:number)=>weightExamples.find(w=>w.cell===cell)?.value??Math.sin(cell*12.9898+4)*.85;

export type GpuCycle={from:number;to:number;emit:number};
export function gpuActivity(t:number,cycles:GpuCycle[]){
 const cycle=cycles.find(c=>t>=c.from&&t<c.emit+.4);
 if(!cycle)return {phase:'idle' as const,progress:0};
 const phase=t<cycle.to?'read':t<cycle.emit?'compute':'output';
 const from=phase==='read'?cycle.from:phase==='compute'?cycle.to:cycle.emit;
 const to=phase==='read'?cycle.to:phase==='compute'?cycle.emit:cycle.emit+.4;
 const k=(t-from)/(to-from);
 return {phase,progress:k<.5?2*k*k:1-2*(1-k)*(1-k)};
}

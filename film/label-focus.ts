type CameraKeyframe={t:number;zoom:number;target:number[]};
const clamp=(x:number)=>Math.max(0,Math.min(1,x));
export const cameraMoves=(a:CameraKeyframe,b:CameraKeyframe)=>Math.abs(Math.log(b.zoom/a.zoom))>.14||Math.hypot(...b.target.map((x,j)=>x-a.target[j]))*Math.min(a.zoom,b.zoom)>220;
export function holdForExplanation<T extends CameraKeyframe>(shots:T[]):T[]{
 return shots.flatMap((b,i)=>{if(!i)return [b];const a=shots[i-1];return cameraMoves(a,b)&&b.t-a.t>2.2?[{...a,t:b.t-2.2},b]:[b]});
}
// Hide labels in transit, then orient the viewer briefly before keeping just the narrated part.
// settled: the scene opens on the previous scene's camera and view, so labels carry over instead of re-flashing.
export function labelVisibility(t:number,shots:CameraKeyframe[],viewAt:(t:number)=>string|undefined,settled=false){
 let settledAt=0;
 for(let i=1;i<shots.length;i++){
  const a=shots[i-1],b=shots[i];
  const moving=cameraMoves(a,b);
  if(!moving)continue;
  if(t>=a.t&&t<b.t)return {active:0,others:0};
  if(t>=b.t)settledAt=b.t;
 }
 let age=0;const view=viewAt(t);
 while(age<2&&t-age>=0&&viewAt(t-age)===view)age+=1/30;
 age=settled&&!settledAt&&age>=t?2:Math.min(age,t-settledAt,t);
 const active=clamp(age/.3);
 return {active,others:active*clamp((1.8-age)/.3)};
}

export function labelAppearance(zoom:number,detailZoom:number){
 const scale=Math.min(1,zoom/detailZoom);
 return {scale,opacity:clamp((scale-.35)/.35)};
}

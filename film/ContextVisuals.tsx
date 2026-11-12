import {useLayoutEffect,useMemo} from 'react';
import {useLoader} from '@react-three/fiber';
import {Line} from '@react-three/drei';
import {staticFile} from 'remotion';
import * as THREE from 'three';
import {componentTone} from '../src/Scene';
import type {ComponentId} from '../src/graph';
import {ISO,mix,pos,type Shot,type V} from './kit';
import {photoVisibility} from './gpu-sample-layout';
import tokenData from './public/context/tokens.json';

const W=1200,H=900;
const clamp=(x:number)=>Math.max(0,Math.min(1,x));
const enter=(t:number,at:number,d=.5)=>{const k=clamp((t-at)/d);return k*k*(3-2*k)};
type Draw=(g:CanvasRenderingContext2D,t:number)=>void;
type PanelProps={t:number;from:number;to:number;anchor:ComponentId;shot:Shot;screen?:[number,number];width?:number};
// Screen coordinates choose a fixed world position once; the panel stays in that world as the camera moves.
function panelPlacement(shot:Shot,screen:[number,number]){
 const normal=new THREE.Vector3(...(shot.dir??ISO)),right=new THREE.Vector3(normal.z,0,-normal.x).normalize(),up=new THREE.Vector3().crossVectors(normal,right).normalize();
 return new THREE.Vector3(...shot.target).addScaledVector(right,(screen[0]-960)/shot.zoom).addScaledVector(up,(540-screen[1])/shot.zoom).addScaledVector(normal,6).toArray() as V;
}
function WorldPanel({t,from,to,anchor,shot,screen=[1480,295],width=510,draw}:{draw:Draw}&PanelProps){
 const texture=useMemo(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;return tex},[]);
 useLayoutEffect(()=>{const g=(texture.image as HTMLCanvasElement).getContext('2d')!;g.clearRect(0,0,W,H);g.save();draw(g,t);g.restore();texture.needsUpdate=true},[t,draw,texture]);
 useLayoutEffect(()=>()=>texture.dispose(),[texture]);
 const a=photoVisibility(t,from,to),s=.15+.85*enter(t,from),origin=pos(anchor),p=mix(origin,panelPlacement(shot,screen),enter(t,from));
 if(!a)return null;
 return <><Line points={[origin,[p[0],p[1]-.3*width/shot.zoom,p[2]]]} color={componentTone(anchor)} lineWidth={1.3} transparent opacity={a*.45}/>
  <mesh position={p} rotation={[-.35,.55,0]} scale={s}><planeGeometry args={[width/shot.zoom,width/shot.zoom*.75]}/><meshBasicMaterial map={texture} transparent opacity={a} depthWrite={false} toneMapped={false}/></mesh>
 </>;
}
export type Region=[number,number,number,number];
const box=(g:CanvasRenderingContext2D,x:number,y:number,w:number,h:number,color:string,r=12)=>{g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const text=(g:CanvasRenderingContext2D,str:string,x:number,y:number,size=40,color='#26323D')=>{g.fillStyle=color;g.font=`500 ${size}px Helvetica Neue,Arial`;g.textAlign='left';g.textBaseline='middle';g.fillText(str,x,y)};
// popAt: when the current region starts (defaults to `from`); the highlighted crop lifts out of the photo shortly after.
export function ContextPhoto({src,region,popAt,effect,...props}:{src:string;region?:Region;popAt?:number;effect?:(g:CanvasRenderingContext2D,t:number,image:HTMLImageElement,rect:Region)=>void}&PanelProps){
 const image=useLoader(THREE.TextureLoader,staticFile(`context/${src}.jpg`));
 return <WorldPanel {...props} draw={(g,t)=>{
  const img=image.image as HTMLImageElement,k=Math.min((W-24)/img.width,(H-24)/img.height),iw=img.width*k,ih=img.height*k,x=(W-iw)/2,y=(H-ih)/2;
  box(g,x-12,y-12,iw+24,ih+24,'#F3E9DC',2);g.drawImage(img,x,y,iw,ih);
  if(region){const [rx,ry,rw,rh]=region,ax=x+rx*iw,ay=y+ry*ih,aw=rw*iw,ah=rh*ih,tone=componentTone(props.anchor);
   const p=enter(t,(popAt??props.from)+.35,.6),f=1+(Math.max(1,Math.min(2.4,.62*W/aw,.62*H/ah))-1)*p,bw=aw*f,bh=ah*f;
   const bx=Math.min(W-35-bw,Math.max(35,ax+aw/2+(W/2-ax-aw/2)*.5*p-bw/2)),by=Math.min(H-35-bh,Math.max(35,ay+ah/2+(H/2-ay-ah/2)*.5*p-bh/2));
   g.fillStyle=`rgba(16,38,28,${.4+.35*p})`;g.fillRect(x,y,iw,ih);
   g.save();g.shadowColor='rgba(16,38,28,.55)';g.shadowBlur=40*p;g.shadowOffsetY=16*p;box(g,bx-10,by-10,bw+20,bh+20,'#FFFFFF',8);g.restore();
   g.drawImage(img,rx*img.width,ry*img.height,rw*img.width,rh*img.height,bx,by,bw,bh);
   g.strokeStyle=tone;g.lineWidth=8;g.strokeRect(bx-4,by-4,bw+8,bh+8)}
  effect?.(g,t,img,[x,y,iw,ih]);
 }}/>
}
export function FiberPulses(props:PanelProps){
 const core=useLoader(THREE.TextureLoader,staticFile('context/fiber-core.jpg'));
 return <WorldPanel {...props} draw={(g,t)=>{
  text(g,'Light in glass',70,90,54);
  g.drawImage(core.image,60,190,1080,135);
  box(g,70,425,1060,145,'#DDE5EA',72);box(g,70,471,1060,53,'#ADC9D1',26);
  for(let i=0;i<5;i++){const x=95+((t-props.from)*220+i*205)%1000;const grad=g.createRadialGradient(x,497,1,x,497,55);grad.addColorStop(0,'#F7FFE8');grad.addColorStop(.25,'#A5EFC5');grad.addColorStop(1,'#A5EFC500');g.fillStyle=grad;g.fillRect(x-55,442,110,110)}
 }}/>
}
export function TokenFlow({numberAt,batchAt,...props}:{numberAt:number;batchAt:number}&PanelProps){
 return <WorldPanel {...props} width={720} screen={[1460,365]} draw={(g,t)=>{
  text(g,'Text → tokens → IDs',65,65,51);
  let x=60,y=165;
  tokenData.tokens.forEach((token,i)=>{
   const w=Math.max(90,token.length*22+32);if(x+w>1140){x=60;y+=150}
   g.globalAlpha=enter(t,props.from+i*.1);box(g,x,y,w,72,i%2?'#DCE5F0':'#E7E9E5');text(g,token.trim(),x+16,y+36,37);
   g.globalAlpha*=enter(t,numberAt+i*.08);text(g,String(tokenData.ids[i]),x+12,y+108,31,'#52699B');x+=w+12;
  });g.globalAlpha=1;
  if(t>=batchAt){
   const a=enter(t,batchAt);g.globalAlpha=a;text(g,'Requests share a batch',65,545,44);
   for(let row=0;row<3;row++)for(let col=0;col<8;col++){
    const k=enter(t,batchAt+row*.22),bx=65+col*90+k*160;box(g,bx,610+row*75,70,48,['#B5C7E3','#9BC6B2','#DAC7A3'][row],8);
   }
   g.globalAlpha=1;
  }
 }}/>
}
export function PowerShare({shareAt,jumpAt,doubleAt,...props}:{shareAt:number;jumpAt:number;doubleAt:number}&PanelProps){
 return <WorldPanel {...props} width={620} screen={[1470,330]} draw={(g,t)=>{
  box(g,0,0,W,H,'#FFFDF9',48);text(g,'Data centers · worldwide electricity',60,70,40);
  [[2024,415,'415 TWh',props.from],[2025,485,'485 TWh  +17%',jumpAt],[2030,950,'≈ 2×  projected',doubleAt]].forEach(([year,v,label,at],i)=>{
   const a=enter(t,at as number,.7),y=150+i*125,w=760*(v as number)/950*a;g.globalAlpha=Math.min(1,a*2);
   text(g,String(year),60,y+42,42,'#6E7784');
   if(i<2)box(g,190,y,w,84,'#E7A93B',14);else{box(g,190,y,w,84,'#F6E3BD',14);g.setLineDash([16,12]);g.strokeStyle='#E7A93B';g.lineWidth=5;g.beginPath();g.roundRect(190,y,w,84,14);g.stroke();g.setLineDash([])}
   text(g,label as string,i<2?210+w:220,y+42,42,'#26323D');
  });
  const a=enter(t,shareAt);g.globalAlpha=a;
  g.strokeStyle='#DDD8CB';g.lineWidth=40;g.beginPath();g.arc(170,700,100,0,Math.PI*2);g.stroke();
  g.strokeStyle='#D89B32';g.beginPath();g.arc(170,700,100,-Math.PI/2,-Math.PI/2+Math.PI*2*.015*a);g.stroke();
  text(g,'≈1.5%',330,675,80);text(g,'of global electricity use (2024)',330,750,34,'#6E7784');g.globalAlpha=1;
 }}/>
}
// The narrated analogy: brain regions linked by white matter ≈ GPUs linked by fast network links. Schematic, not anatomy.
const BRAIN={outline:'M70 170C40 120 80 55 160 45C230 30 320 45 360 100C390 140 380 200 340 215C310 225 290 225 270 222C250 245 200 250 165 235C130 225 100 215 70 170Z',
 frontal:'M0 0H205L165 150L120 185L0 230Z',parietal:'M205 0H335L300 140L270 160L165 150Z',occipital:'M335 0H400V300H320L300 140Z',temporal:'M0 230L120 185L165 150L270 160L300 140L320 300H0Z',
 stem:'M262 222C266 250 268 275 276 300L300 300C292 270 290 245 292 222Z',nerves:['M95 120C170 80 260 85 340 130','M110 165C180 140 250 150 320 175','M120 100C200 130 280 120 350 160']};
export function BrainAnalogy({since,regions,nerves,name,job,...props}:{since:number;regions:number;nerves:number;name:string;job:string}&PanelProps){
 return <WorldPanel {...props} draw={(g,t)=>{
  const k=enter(t,since,.4),pulse=.8+.2*Math.sin(t*5),tone=componentTone(props.anchor);
  box(g,0,0,W,H,'#FFFDF9',48);text(g,'It’s a bit like your brain',70,78,46,'#6E7784');
  g.save();g.translate(140,70);g.scale(2.13,2.13);g.lineJoin='round';
  g.fillStyle='#E4D3C8';g.beginPath();g.ellipse(318,232,48,26,-.1,0,Math.PI*2);g.fill();g.fill(new Path2D(BRAIN.stem));
  g.strokeStyle='#CDB8AA';g.lineWidth=2;for(let i=0;i<4;i++){g.beginPath();g.ellipse(318,236,40-i*8,18-i*4,-.1,Math.PI*1.05,Math.PI*1.95);g.stroke()}
  const outline=new Path2D(BRAIN.outline);g.save();g.clip(outline);
  (['frontal','parietal','occipital','temporal'] as const).forEach((lobe,i)=>{g.fillStyle=['#EFDCD0','#EAD6CB','#E6D1C5','#EDD8CC'][i];g.fill(new Path2D(BRAIN[lobe]));if(lobe==='frontal'||lobe==='occipital'){g.globalAlpha=regions*pulse;g.fillStyle='#0A9B6E';g.fill(new Path2D(BRAIN[lobe]));g.globalAlpha=1}});
  g.strokeStyle='#D2BCAE';g.lineWidth=3;for(const d of ['M205 40L165 150','M115 188C160 170 220 160 290 150','M335 60L305 140'])g.stroke(new Path2D(d));
  if(nerves){g.lineCap='round';g.globalAlpha=nerves;g.strokeStyle='#FFFFFF';g.lineWidth=9;BRAIN.nerves.forEach(d=>g.stroke(new Path2D(d)));g.setLineDash([14,18]);g.lineDashOffset=-t*60;g.strokeStyle='#E7A93B';g.lineWidth=5;BRAIN.nerves.forEach(d=>g.stroke(new Path2D(d)));g.setLineDash([]);g.globalAlpha=1}
  g.restore();g.strokeStyle='#B99E8F';g.lineWidth=3;g.stroke(outline);g.restore();
  g.globalAlpha=k;g.fillStyle=tone;g.beginPath();g.arc(92,770,16,0,Math.PI*2);g.fill();
  g.fillStyle='#26323D';g.font='600 50px Helvetica Neue,Arial';g.textBaseline='middle';g.fillText(name,128,770);text(g,job,128,830,40,'#6E7784');g.globalAlpha=1;
 }}/>
}
export function CoolantPhoto(props:PanelProps){
 return <ContextPhoto {...props} src="coldplate" effect={(g,t)=>{
  // A schematic flow overlay follows the exposed pin-fin field, not a measured fluid simulation.
  for(let row=0;row<4;row++)for(let j=0;j<3;j++){
   const k=((t-props.from)*.3+j/3)%1,x=300+k*550,y=320+row*36+k*110;
   g.fillStyle=k<.5?'#7DC7F1':'#F2AA8C';g.beginPath();g.arc(x,y,10,0,Math.PI*2);g.fill();
  }
 }}/>
}
export function WaferPhoto({layerAt,cutAt,...props}:{layerAt:number;cutAt:number}&PanelProps){
 return <ContextPhoto {...props} src="wafer" effect={(g,t,img,[x,y,iw,ih])=>{
  if(t>=layerAt&&t<cutAt){const k=((t-layerAt)*.25)%1;const glow=g.createLinearGradient(0,k*850-80,0,k*850+80);glow.addColorStop(0,'#B6E4CE00');glow.addColorStop(.5,'#B6E4CE88');glow.addColorStop(1,'#B6E4CE00');g.fillStyle=glow;g.fillRect(210,40,780,820)}
  if(t>=cutAt){const k=enter(t,cutAt,1.3),sx=img.width*.43,sy=img.height*.43,sw=img.width*.075,sh=img.height*.095;
   const ax=x+iw*.43,ay=y+ih*.43,aw=iw*.075,ah=ih*.095;g.strokeStyle='#FFF8DB';g.lineWidth=4;g.strokeRect(ax,ay,aw,ah);
   g.drawImage(img,sx,sy,sw,sh,ax+(70-ax)*k,ay+(650-ay)*k,aw*(1+2*k),ah*(1+2*k));
  }
 }}/>
}

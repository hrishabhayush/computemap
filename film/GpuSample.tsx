import {useContext,useLayoutEffect,useMemo} from 'react';
import {staticFile} from 'remotion';
import {useLoader} from '@react-three/fiber';
import {Line} from '@react-three/drei';
import {FilmEmphasis,componentTone,partLabelLayout} from '../src/Scene';
import * as THREE from 'three';
import {FilmScene,FPS,mix,norm,pos,timeline,type SceneDef,type V} from './kit';
import {photoVisibility,gpuActivity} from './gpu-sample-layout';
const T=timeline('gpu-sample');
export const gpuSampleFrames=Math.ceil((T.duration+3)*FPS);
const memoryAt=T.at(1,'beside'),readAt=T.at(2,'reads'),calculateAt=T.at(2,'calculate'),tokenAt=T.at(2,'token');
const memory:V[]=[-.25,.25].flatMap(x=>[-.18,0,.18].map(z=>[17.52+x,1.99,.765+z] as V));
// Two quick cycles while the chip is on screen (the explainers cover the rest), one word per cycle.
const cycles=[{from:readAt,to:readAt+1.1,emit:readAt+1.7},{from:readAt+2.2,to:calculateAt,emit:tokenAt},...[0,1,2].map(i=>({from:T.at(2,'repeats')+i*3.1,to:T.at(2,'repeats')+i*3.1+2.15,emit:T.at(2,'repeats')+i*3.1+2.65}))];
const partAt=(t:number)=>{
 const {phase}=gpuActivity(t,cycles);
 return t<3.5?'gpu':phase==='read'?'hbm':phase==='compute'||phase==='output'?'die':t<memoryAt?'die':t<calculateAt?'hbm':t<T.at(3,'moving')?'die':t<T.at(3,'calculation')?'hbm':t<T.at(3,'memory')?'die':'hbm';
};
const photoDie='M345 235L918 289L876 761L289 704Z';
const photoMemory='M487 121L649 136L638 251L474 237Z M754 148L918 164L909 279L743 264Z M418 729L581 745L569 862L405 847Z M696 755L861 771L851 891L681 875Z';
function PackagePhoto({t}:{t:number}){
 const emphasis=useContext(FilmEmphasis),part=partAt(t),tone=componentTone(part),highlight=part==='hbm'?'#AAC1EB':'#9CC8AF';
 const [source,dieSource]=useLoader(THREE.TextureLoader,['package-detail.jpg','die.jpg'].map(file=>staticFile(`gpu-sample/${file}`)));
 const texture=useMemo(()=>{
  const canvas=document.createElement('canvas');canvas.width=1240;canvas.height=1120;
  const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;return tex;
 },[]);
 useLayoutEffect(()=>{
  const g=(texture.image as HTMLCanvasElement).getContext('2d')!;
  const {phase,progress:k}=gpuActivity(t,cycles);
  const microscope=t>=T.at(0,'this')&&t<memoryAt||t>=calculateAt&&t<cycles[1].from;
  const path=part==='hbm'?photoMemory:photoDie;
  g.clearRect(0,0,1240,1120);g.save();
  const zoom=1+.22*photoVisibility(t,memoryAt,T.start(2)+1);
  g.translate(620,560);g.scale(zoom,zoom);g.translate(-620,-560+60*(zoom-1)/.22);
  g.drawImage(source.image,0,0);
  g.fillStyle='rgba(7,27,19,.55)';g.fill(new Path2D(`M0 0H1240V1120H0Z ${path}`),'evenodd');
  g.strokeStyle=highlight;g.lineWidth=7;g.stroke(new Path2D(path));
  const dot=(x:number,y:number)=>{g.fillStyle='rgba(61,229,157,.25)';g.beginPath();g.arc(x,y,28,0,Math.PI*2);g.fill();g.fillStyle='#9DFFD0';g.beginPath();g.arc(x,y,13,0,Math.PI*2);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,y,5,0,Math.PI*2);g.fill()};
  if(phase==='read'){
   for(const [x,y,ex,ey] of [[561,191,510,470],[830,217,790,480],[492,795,490,560],[772,822,770,570]]){
    g.strokeStyle='rgba(147,230,189,.35)';g.lineWidth=4;g.beginPath();g.moveTo(x,y);g.lineTo(ex,ey);g.stroke();
    const dx=x+(ex-x)*k,dy=y+(ey-y)*k;
    g.strokeStyle='#93E6BD';g.lineWidth=7;g.beginPath();g.moveTo(x+(ex-x)*Math.max(0,k-.18),y+(ey-y)*Math.max(0,k-.18));g.lineTo(dx,dy);g.stroke();
    dot(dx,dy);
   }
  }
  if(phase==='compute'){
   g.save();g.clip(new Path2D(photoDie));
   const sweep=g.createLinearGradient(0,245+k*520-110,0,245+k*520+110);
   sweep.addColorStop(0,'rgba(147,230,189,0)');sweep.addColorStop(.5,'rgba(147,230,189,.65)');sweep.addColorStop(1,'rgba(147,230,189,0)');
   g.fillStyle=sweep;g.fillRect(260,230,700,550);g.restore();
   g.strokeStyle=`rgba(157,255,208,${Math.sin(k*Math.PI)})`;g.lineWidth=16;g.stroke(new Path2D(photoDie));
  }
  if(phase==='output')dot(610+590*k,510+90*k);
  g.restore();
  if(microscope){
   const img=dieSource.image as HTMLImageElement;
   g.fillStyle='#142C23';g.fillRect(0,0,1240,1120);
   const h=1240*img.height/img.width,y=(1120-h)/2;
   g.drawImage(img,0,y,1240,h);
   if(phase==='compute'||t<memoryAt){
    const p=phase==='compute'?k:(t-T.at(0,'this'))/(memoryAt-T.at(0,'this'));
    const sweep=g.createLinearGradient(1240*p-160,0,1240*p+160,0);
    sweep.addColorStop(0,'rgba(157,255,208,0)');sweep.addColorStop(.5,'rgba(157,255,208,.35)');sweep.addColorStop(1,'rgba(157,255,208,0)');
    g.fillStyle=sweep;g.fillRect(0,y,1240,h);
   }
   if(phase==='output')dot(620+580*k,560);
  }
  texture.needsUpdate=true;
 },[t,source,dieSource,texture,part,highlight]);
 useLayoutEffect(()=>()=>texture.dispose(),[texture]);
 const a=photoVisibility(t,3.5,readAt-.2),anchor=partLabelLayout(part,'gpu',emphasis).find(s=>s.id===part)?.anchor??pos('gpu');
 const p=mix(anchor,[21.25,4.2,-.8],a),s=.08+.92*a;
 if(a<=0)return null;
 return <>
  <Line points={[anchor,[p[0],p[1]-1.08*s,p[2]]]} color={tone} lineWidth={1.5} transparent opacity={a*.6}/>
  <group position={p} rotation={[-.35,.55,0]} scale={s*4}>
   <mesh position={[0,0,-.007]} castShadow><boxGeometry args={[.625,.568,.012]}/><meshStandardMaterial color="#F3E9DC" roughness={.85} transparent opacity={a}/></mesh>
   <mesh><planeGeometry args={[.61,.61*1120/1240]}/><meshBasicMaterial map={texture} transparent opacity={a} toneMapped={false}/></mesh>
  </group>
 </>;
}
const gridRotation=new THREE.Euler(-.35,.55,0);
const WORDS=['Your','prompt','travels','through','the'];
function WordLine({t}:{t:number}){
 const texture=useMemo(()=>{const c=document.createElement('canvas');c.width=1100;c.height=170;const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;return tex},[]);
 const done=cycles.filter(c=>t>=c.emit+.3).length,a=photoVisibility(t,cycles[0].emit,T.duration);
 useLayoutEffect(()=>{
  const g=(texture.image as HTMLCanvasElement).getContext('2d')!;g.clearRect(0,0,1100,170);
  g.fillStyle='rgba(255,253,249,.96)';g.beginPath();g.roundRect(4,4,1092,162,40);g.fill();
  g.font='500 64px Helvetica Neue, Arial';g.textBaseline='middle';let x=48;
  WORDS.slice(0,done).forEach((w,i)=>{g.fillStyle=i===done-1?'#0A9B6E':'#26323D';g.fillText(w,x,88);x+=g.measureText(w+' ').width});
  if(!done){g.fillStyle='#9AA59F';g.fillText('…',48,80)}
  texture.needsUpdate=true;
 },[done,texture]);
 useLayoutEffect(()=>()=>texture.dispose(),[texture]);
 if(a<=0)return null;
 return <mesh position={[17.8,2.9,1.5]} rotation={gridRotation}><planeGeometry args={[1.9,.29]}/><meshBasicMaterial map={texture} transparent opacity={a} depthWrite={false} toneMapped={false}/></mesh>;
}
function Calculation({t}:{t:number}){
 const {phase,progress}=gpuActivity(t,cycles);
 if(phase!=='compute')return null;
 return <mesh position={[17.52,2.1,.765]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[.38,.42]}/><meshBasicMaterial color="#93E6BD" transparent opacity={.65*Math.sin(progress*Math.PI)} depthWrite={false}/></mesh>;
}

export const gpuScene:SceneDef={id:'gpu-sample',n:7,title:'Inside the GPU',extra:3,
 shots:[
  {t:0,target:[-3,0,-4.4],zoom:29,dist:60},
  {t:.8,target:[-3,0,-4.4],zoom:29,dist:60},
  {t:2.2,target:pos('server'),zoom:85},
  {t:3.5,target:[17.65,2.25,.75],zoom:175,dir:norm([24,20,32])},
  {t:memoryAt+2,target:[17.65,2.25,.75],zoom:175,dir:norm([20,21,34])},
  {t:T.at(1,'weights')+1.5,target:[17.6,2.3,1],zoom:320,dir:norm([20,21,34])},
  {t:T.duration-.5,target:[17.65,2.25,.75],zoom:175,dir:norm([20,21,34])},
  {t:T.duration+3,target:[-3,0,-4.4],zoom:29,dist:60},
 ],
 world:t=>({view:t<1.8?undefined:t<3.5?'server':'gpu',selected:partAt(t),exploded:1}),
 objects:t=><><PackagePhoto t={t}/><Calculation t={t}/><WordLine t={t}/></>,
 packets:cycles.flatMap(c=>[
  ...memory.map(p=>({path:[[p[0],p[1]+.126,p[2]],[17.52,1.96,.765]] as V[],from:c.from,to:c.to,color:'#0A9B6E',size:.045})),
  {path:[[17.52,2.1,.765],[17.52,2.25,1.35]] as V[],from:c.emit,to:c.emit+.4,color:'#0A9B6E',size:.06},
 ]),

};
export function GpuSample(){return <FilmScene def={gpuScene}/>}

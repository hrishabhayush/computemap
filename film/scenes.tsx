import {interpolate} from 'remotion';
import {ANSWER,PROMPT,scenes as script} from './script';
import {FPS,ISO,flow,mix,norm,pos,sample,timeline,typing,zf,type Packet,type SceneDef,type Shot,type V} from './kit';
import type {ComponentId} from '../src/graph';
import {gpuScene} from './GpuSample';
import {ContextPhoto,TokenFlow,PowerShare,CoolantPhoto,WaferPhoto,BrainAnalogy} from './ContextVisuals';
import {holdForExplanation} from './label-focus';

// ---- places in the world (same coordinates the playground uses) ----
const SCREEN:V=[-15.9,1.18,-.95],SCREEN_OUT:V=[-15.9,1.2,-.55],ROUTER:V=[-12.75,.75,-.3],ONT:V=[-9.42,.5,8.4],ISP:V=[-3.72,.6,8.4];
const OV:V=[-3,0,-4.4],OVZ=29;
const FRONT=norm([0,.6,1]),SIDE=norm([.5,.55,1]);
const COPPER:V[]=[[-12.75,.45,-.3],[-11.4,.45,-.3],[-11.4,.45,6.9],[-9.42,.45,6.9],ONT];
const FIBER:V[]=[ONT,[-6.72,.5,8.4],ISP];
const TO_DC:V[]=[ISP,[-3.72,.5,2.6],[-2.5,.5,2.6],[-2.5,.6,1.35]];
const DC_IN:V[]=[[-2.5,.6,1.35],[-2.54,.95,.85],[-.6,1.7,-.1]];
const TO_SERVER:V[]=[[2,.25,1.6],[2,.25,4.1],[11.8,.25,4.1],[11.8,.25,1],[12.8,.25,1],[16.8,.9,0]];
const LAPTOP_OUT:V[]=[SCREEN_OUT,[-14.3,1.9,-.4],ROUTER];
const GRID_FEED:V[]=[[-21.5,.3,-15.4],[-11.95,2.5,-15.4],[-8.1,1.9,-15.4]];
const TO_RACK:V[]=[[-6.3,.2,-12.9],[-6.3,.2,-6.4],[3.3,.2,-6.4],[3.3,.2,-3.4],[3.28,.2,-3.04],[2.13,.2,-3.04],[2.13,.2,.32],[-.33,.66,.32]];
const DC_COOL:V[]=[[3.28,.2,-.17],[2.38,.2,-.17],[2.38,.2,.73],[-3.28,.2,.73]];
const TO_PLANT:V[]=[[3.3,.2,.6],[7.92,.2,.6],[7.92,.2,-12.9],[6.72,.2,-12.9],[6.72,.6,-15.4]];
const rev=(p:V[])=>[...p].reverse() as V[];
const DATA='#0A9B6E',LIGHT='#7FE0B0',POWER='#E7A93B',COOL='#4FA3E0',HOT='#F29E8E';

const T=Object.fromEntries(script.map(s=>[s.id,timeline(s.id)]));
const n=(id:string)=>script.findIndex(s=>s.id===id)+1,title=(id:string)=>script.find(s=>s.id===id)!.title;
// ---------------------------------------------------------------- 1. The prompt
const s1=T.s01,typeAt=typing(PROMPT,s1.start(1)+.25,s1.at(1,'enter')-.15);
const scene1:SceneDef={id:'s01',n:1,title:'The prompt',
 shots:[{t:0,target:OV,zoom:OVZ,dist:60},{t:s1.at(0,'journey'),target:OV,zoom:34,dir:norm([19,25,35]),dist:60},{t:s1.start(1)-.9,target:OV,zoom:34,dir:norm([19,25,35]),dist:60},{t:s1.start(1)+.6,target:SCREEN,zoom:370,dir:FRONT,dist:6},{t:s1.at(1,'enter'),target:SCREEN,zoom:395,dir:FRONT,dist:6},{t:s1.at(1,'router')+.5,target:mix(SCREEN,ROUTER,.5),zoom:215,dir:SIDE,dist:6}],
 world:t=>({selected:'laptop',hideCellLink:t<s1.at(1,'router'),wifiFrom:s1.at(1,'router'),screen:{t,typed:typeAt(t),sent:t>=s1.at(1,'enter'),thinking:true}}),
 packets:[{path:LAPTOP_OUT,from:s1.at(1,'heads'),to:s1.at(1,'router')+.2}],
 captions:[],
 sfx:[{src:'scene1/typing.mp3',from:s1.start(1)+.15,duration:s1.at(1,'enter')-s1.start(1)-.1,volume:.5},{src:'scene1/send.mp3',from:s1.at(1,'enter'),volume:.6}]};

// Labelled views: like clicking a system in the playground — every part labelled, the one being talked about grows.
type Cue=[number,ComponentId|undefined,ComponentId,boolean?];   // [time, view, selected, stations?]
const cue=(cs:Cue[],t:number)=>{const c=[...cs].reverse().find(c=>t>=c[0])??cs[0];return {view:c[1],selected:c[2],stations:c[3]}};
const look=(t:number,view:ComponentId,mul=1,extra:Partial<Shot>={}):Shot=>({t,target:pos(view),zoom:zf(view,mul),...extra});

// ---------------------------------------------------------------- 2. Radio
const s2=T.s02,NET:ComponentId='network';
const scene2:SceneDef={id:'s02',n:2,title:'Radio',
 shots:[{t:0,target:mix(SCREEN,ROUTER,.5),zoom:215,dir:SIDE,dist:6},{t:s2.at(0,'encrypts'),target:mix(SCREEN,ROUTER,.5),zoom:200,dir:SIDE,dist:7},look(s2.at(0,'radio')-.3,NET,1.15)],
 world:t=>({...cue([[0,undefined,'laptop'],[s2.at(0,'radio')-.6,NET,'radio'],[s2.at(0,'router'),NET,'wifi'],[s2.at(0,'cell'),NET,'cellular'],[s2.at(0,'cable'),NET,'ont']],t),screen:{t,sent:true,thinking:true}}),
 packets:[0,.3,.6].map(d=>({path:LAPTOP_OUT,from:s2.at(0,'radio')+d,to:s2.at(0,'waves')+.6+d,size:.07}) as Packet).concat([{path:COPPER,from:s2.at(0,'sends',1),to:s2.duration-.3}]),
 objects:t=><ContextPhoto t={t} from={s2.at(0,'router')} to={s2.at(0,'cell')} anchor="wifi" shot={look(0,NET,1.15)} src="router" screen={[380,235]} width={420} region={[.03,.18,.94,.76]}/>};

// ---------------------------------------------------------------- 3. Light in glass
const s3=T.s03;
const scene3:SceneDef={id:'s03',n:3,title:'Light in glass',
 shots:[look(0,NET,1.15),look(s3.at(0,'travel')-.8,NET,1.15),look(s3.at(0,'travel'),NET,1.25),look(s3.duration,NET,1.2)],
 world:t=>cue([[0,NET,'ont'],[s3.at(0,'travel'),NET,'fiber'],[s3.at(0,'routers'),NET,'isp']],t),
 packets:[{path:[COPPER.at(-2)!,ONT],from:0,to:s3.at(0,'connection')},{path:FIBER,from:s3.at(0,'light'),to:s3.at(0,'vacuum'),color:LIGHT,trail:true,size:.12},{path:TO_DC,from:s3.at(0,'send'),to:s3.duration-.2,color:LIGHT,trail:true,size:.12}],
 objects:t=><><ContextPhoto t={t} from={1.9} to={s3.at(0,'travel')} anchor="ont" shot={look(0,NET,1.15)} src="ont"/></>};

// ---------------------------------------------------------------- 4. Arrival
const s4=T.s04,DCV:ComponentId='datacenter';
const scene4:SceneDef={id:'s04',n:4,title:'Arrival',
 shots:[look(0,NET,1.2),{t:s4.at(0,'see'),target:OV,zoom:OVZ+3,dist:60},look(s4.at(0,'center'),DCV),look(s4.at(0,'heat'),DCV,1.05),look(s4.at(0,'receiver')-.8,'switch'),look(s4.at(0,'switches'),DCV),look(s4.duration,DCV,1.05)],
 world:t=>cue([[0,NET,'isp'],[s4.at(0,'then'),undefined,DCV,true],[s4.at(0,'data'),DCV,DCV],[s4.at(0,'racks'),DCV,'rack'],[s4.at(0,'receiver')-1.2,'switch','transceiver'],[s4.at(0,'network'),DCV,'switch'],[s4.at(0,'hardware'),DCV,'rack']],t),
 packets:[{path:TO_DC,from:0,to:s4.at(0,'see')-.5,color:LIGHT,trail:true,size:.12},{path:DC_IN,from:s4.at(0,'direct'),to:s4.at(0,'model')+.3}].concat([0,.45,.9].map(d=>({path:TO_DC.slice(1),from:s4.at(0,'receiver')-.4+d,to:s4.at(0,'receiver')+.9+d,color:LIGHT,trail:true,size:.18}) as Packet),[{path:DC_IN.slice(0,2),from:s4.at(0,'turns'),to:s4.at(0,'signals')}]),
 objects:t=><><ContextPhoto t={t} from={s4.at(0,'switches')+.3} to={s4.duration} anchor="switch" shot={look(0,DCV)} src="racks" region={[.08,.18,.85,.15]}/></>};

// ---------------------------------------------------------------- 5. Into the rack
const s5=T.s05,serverShot={...look(0,'server',1.05),target:[16.8,2.4,0] as V};
const s5brain=(t:number)=>t<s5.at(1,'front')?{since:s5.at(1,'brain'),regions:0,nerves:0,anchor:'gpu' as ComponentId,name:'Your brain',job:'many regions working on one thought'}
 :t<s5.at(1,'nerve')?{since:s5.at(1,'front'),regions:1,nerves:0,anchor:'gpu' as ComponentId,name:'Front and back',job:'in constant contact'}
 :t<s5.at(1,'gpus')?{since:s5.at(1,'nerve'),regions:1,nerves:1,anchor:'gpu' as ComponentId,name:'White matter',job:'nerve fibres trading signals'}
 :t<s5.at(1,'links')?{since:s5.at(1,'gpus'),regions:1,nerves:1,anchor:'gpu' as ComponentId,name:'GPUs ≈ brain regions',job:'sharing the work'}
 :{since:s5.at(1,'links'),regions:1,nerves:1,anchor:'nic' as ComponentId,name:'Fast links ≈ white matter',job:'letting machines talk to each other'};
const scene5:SceneDef={id:'s05',n:5,title:'Into the rack',
 shots:[look(0,DCV,1.05),look(s5.at(0,'rack'),'rack'),{...serverShot,t:s5.at(0,'inside',1)+.6},{...serverShot,zoom:serverShot.zoom*1.9,t:s5.at(0,'gpus')+.4},{...serverShot,zoom:serverShot.zoom*1.9,t:s5.duration}],
 world:t=>({...cue([[0,DCV,'rack'],[s5.at(0,'rack')-.3,'rack','server'],[s5.at(0,'gpus')-.3,'server','gpu'],[s5.at(0,'cpu'),'server','cpu'],[s5.at(0,'memory'),'server','dram'],[s5.at(0,'network'),'server','nic'],[s5.at(1,'brain'),'server','gpu'],[s5.at(1,'links'),'server','nic']],t),exploded:interpolate(t,[s5.at(0,'gpus'),s5.at(0,'gpus')+1.4],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}),
 packets:[...flow(TO_SERVER,s5.at(0,'inside',1),s5.at(0,'gpus')+1,.5,1.6,DATA)],
 objects:t=><><ContextPhoto t={t} from={s5.at(0,'rack')+.5} to={s5.at(0,'inside',1)} anchor="server" shot={look(0,'rack')} src="racks" width={420} region={[.11,.34,.76,.055]}/><ContextPhoto t={t} from={s5.at(0,'cpu')} to={s5.end(0)+.3} popAt={t<s5.at(0,'memory')?s5.at(0,'cpu'):t<s5.at(0,'network')?s5.at(0,'memory'):s5.at(0,'network')} anchor={t<s5.at(0,'memory')?'cpu':t<s5.at(0,'network')?'dram':'nic'} shot={{...serverShot,zoom:serverShot.zoom*1.9}} screen={[1580,215]} width={440} src={t>=s5.at(0,'memory')&&t<s5.at(0,'network')?'dram':'board'} region={t<s5.at(0,'memory')?[.28,.16,.34,.37]:t<s5.at(0,'network')?undefined:[.32,.74,.15,.2]}/><BrainAnalogy t={t} from={s5.at(1,'brain')-.3} to={s5.duration} {...s5brain(t)} shot={serverShot} screen={[400,330]} width={460}/></>};

// ---------------------------------------------------------------- 6. Software takes over
const s6=T.s06,SW=pos('software');
const softwareShot={t:0,target:[SW[0]+1.6,SW[1]-1.1,SW[2]-1.6] as V,zoom:zf('software',.95)};
const scene6:SceneDef={id:'s06',n:6,title:'Software takes over',
 shots:[softwareShot,{...softwareShot,t:s6.duration}],
 world:t=>({...cue([[0,'software','serving'],[s6.at(0,'model'),'software','model'],[s6.at(0,'server'),'software','serving']],t),exploded:1}),
 objects:t=><TokenFlow t={t} from={s6.at(0,'breaks')} to={s6.duration} numberAt={s6.at(0,'number')} batchAt={s6.at(0,'groups')} anchor="serving" shot={softwareShot}/>};

// ---------------------------------------------------------------- 7. The GPU thinks
const s7=T.s07;
const scene7:SceneDef={...gpuScene,id:'s07',extra:0,
 shots:[serverShot,...gpuScene.shots.filter(s=>s.t>=3.5&&s.t<s7.duration)]};

// ---------------------------------------------------------------- 8. Power
const s8=T.s08;
const scene8:SceneDef={id:'s08',n:8,title:'Power',
 shots:[{t:2,target:OV,zoom:OVZ,dist:60},{t:3,target:OV,zoom:OVZ,dist:60},look(s8.at(0,'grid')-.6,'power'),look(s8.at(0,'sources'),'energy'),look(s8.at(0,'twenty')-.2,'energy',1.02),look(s8.duration,'energy',1.02)],
 world:t=>({...cue([[0,'gpu','die'],[1,undefined,DCV,true],[s8.at(0,'grid')-.6,'power','transformer'],[s8.at(0,'passes'),'power','transformer'],[s8.at(0,'equipment'),'power','switchgear'],[s8.at(0,'reaches'),'power','switchgear'],[s8.at(0,'batteries')-.3,'power','ups'],[s8.at(0,'generators'),'power','generator'],[s8.at(0,'beyond'),'energy','energy'],[s8.at(0,'gas'),'energy','gas'],[s8.at(0,'nuclear'),'energy','nuclear'],[s8.at(0,'wind'),'energy','wind'],[s8.at(0,'solar'),'energy','solar'],[s8.at(0,'data')+.3,'energy','grid']],t),exploded:1}),
 packets:[...flow(GRID_FEED,0,s8.duration,.9,2.6,POWER),...flow(TO_RACK,0,s8.duration,.9,4.5,POWER)],
 objects:t=><><ContextPhoto t={t} from={s8.at(0,'grid')} to={s8.at(0,'batteries')} anchor="transformer" shot={look(0,'power')} src="transformer" region={[.25,.36,.42,.55]}/><PowerShare t={t} from={s8.at(0,'data')} to={s8.duration} shareAt={s8.at(0,'one')} jumpAt={s8.at(0,'jumped')} doubleAt={s8.at(0,'double')} anchor="grid" shot={look(0,'energy',1.02)}/></>};

// ---------------------------------------------------------------- 9. Heat
const s9=T.s09;
const fans:V[]=[[4.82,1.3,-15.4],[6.62,1.3,-15.4]];
const scene9:SceneDef={id:'s09',n:9,title:'Heat',
 shots:[{...serverShot,t:2.2},{...gpuScene.shots[gpuScene.shots.length-2],t:s9.at(0,'liquid')},look(s9.at(0,'cooling')-.2,DCV),look(s9.at(0,'outside')-.2,'cooling'),look(s9.duration,'cooling',1.08)],
 world:t=>({...cue([[0,'server','gpu'],[s9.at(0,'fans'),'server','fans'],[s9.at(0,'liquid')-.3,'gpu','cold-plate'],[s9.at(0,'cooling')-.2,DCV,'cdu'],[s9.at(0,'outside')-.2,'cooling','heat-exchanger'],[s9.at(0,'released'),'cooling','heat-exchanger']],t),exploded:1}),
 packets:[...flow([[17.34,2.42,.77],[17.34,2.95,.77]],s9.at(0,'liquid'),s9.at(0,'away')+.4,.35,.7,HOT,.05),...flow([[17.7,2.95,.77],[17.7,2.42,.77]],s9.at(0,'liquid'),s9.at(0,'away')+.4,.35,.7,COOL,.05),
  ...flow(DC_COOL,s9.at(0,'away'),s9.duration,.6,2,HOT),...flow(TO_PLANT,s9.at(0,'system'),s9.duration,.6,3.2,HOT),
  ...fans.flatMap(f=>flow([f,[f[0],f[1]+2.2,f[2]]],s9.at(0,'outside'),s9.duration,.4,1.4,HOT,.08))],
 objects:t=><CoolantPhoto t={t} from={s9.at(0,'liquid')} to={s9.at(0,'away')+.4} anchor="cold-plate" shot={gpuScene.shots[gpuScene.shots.length-2]}/>};

// ---------------------------------------------------------------- 10. Where chips come from
const s10=T.s10;
const scene10:SceneDef={id:'s10',n:10,title:'Where chips come from',
 shots:[look(1.8,'fab',1),look(s10.at(0,'layer'),'fab',1.1,{dir:norm([30,24,26])}),look(s10.duration,'fab',1.12,{dir:norm([34,24,20])})],
 world:t=>cue([[0,'fab','wafer'],[s10.at(0,'factories'),'fab','wafer'],[s10.at(0,'cut'),'fab','package']],t),
 objects:t=><WaferPhoto t={t} from={2.1} to={s10.duration} anchor={t<s10.at(0,'cut')?'wafer':'package'} shot={look(0,'fab',1.1,{dir:norm([30,24,26])})} layerAt={s10.at(0,'layer')} cutAt={s10.at(0,'cut')}/>};

// ---------------------------------------------------------------- 11. The answer returns
const s11=T.s11,answerAt=typing(ANSWER,s11.at(0,'your',2)-.1,s11.at(0,'device')+.4);
const back:V[]=[...rev(DC_IN),...rev(TO_DC),...rev(FIBER),...rev(COPPER),...rev(LAPTOP_OUT)];
const scene11:SceneDef={id:'s11',n:11,title:'The answer returns',
 shots:[look(1.6,DCV),look(s11.at(0,'along')-.3,NET,1.15),look(s11.at(0,'wi-fi'),NET,1.2),{t:s11.at(0,'laptop')+.4,target:SCREEN,zoom:370,dir:FRONT,dist:6},{t:s11.duration,target:SCREEN,zoom:390,dir:FRONT,dist:6}],
 world:t=>({...cue([[0,DCV,'rack'],[s11.at(0,'network'),DCV,'switch'],[s11.at(0,'along')-.3,NET,'fiber'],[s11.at(0,'wi-fi'),NET,'wifi'],[s11.at(0,'laptop'),undefined,'laptop']],t),hideCellLink:t>=s11.at(0,'laptop'),wifiFrom:t>=s11.at(0,'laptop')?1e9:undefined,screen:{t,sent:true,thinking:true,answer:answerAt(t)||undefined}}),
 packets:[{path:back,from:.4,to:s11.at(0,'laptop')+.2,trail:true},{path:back,from:1.0,to:s11.at(0,'laptop')+.6,trail:true,size:.08}]};

// ---------------------------------------------------------------- 12. Closing
const s12=T.s12;
const all:V[]=[SCREEN_OUT,ROUTER,...COPPER,...FIBER.slice(1),...TO_DC.slice(1),...DC_IN.slice(1)];
const scene12:SceneDef={id:'s12',n:12,title:'Closing',extra:3,
 shots:[{t:0,target:SCREEN,zoom:370,dir:FRONT,dist:6},{t:s12.at(0,'radio'),target:OV,zoom:OVZ,dist:60},{t:s12.duration+3,target:OV,zoom:OVZ-3,dir:norm([20,25,35]),dist:60}],
 world:t=>({selected:'datacenter',stations:t>=s12.at(0,'radio'),hideCellLink:t<s12.at(0,'radio'),wifiFrom:t<s12.at(0,'radio')?1e9:undefined,screen:{t,sent:true,answer:ANSWER}}),
 packets:[...flow(all,s12.at(0,'radio'),s12.duration+3,.7,6,DATA),...flow(GRID_FEED,s12.at(0,'electricity'),s12.duration+3,.8,2.6,POWER),...flow(TO_RACK,s12.at(0,'electricity'),s12.duration+3,.8,4.5,POWER),...flow(TO_PLANT,s12.at(0,'cooling'),s12.duration+3,.7,3.2,COOL),...flow(LAPTOP_OUT,s12.at(0,'radio'),s12.duration+3,.6,1.2,COOL,.07)],
 captions:[]};

const ordered:SceneDef[]=[scene1,scene2,scene3,scene4,scene5,scene6,scene7,scene8,scene9,scene10,scene11,scene12];
// Smooth hand-offs: every scene opens on the exact camera the previous one ended on, then glides to its own first shot.
const starts=ordered.map((_,i)=>ordered.slice(0,i).reduce((a,d)=>a+T[d.id].frames+Math.ceil((d.extra??0)*FPS),0)/FPS),endOf=(d:SceneDef)=>d.world?.(T[d.id].duration+(d.extra??0));
const defs:SceneDef[]=ordered.map((d,i)=>{if(!i)return {...d,shots:holdForExplanation(d.shots)};const p=ordered[i-1];const last=sample(p.shots,T[p.id].duration+(p.extra??0));
 const [first,...rest]=d.shots;const same=first.zoom===last.zoom&&first.target.every((x,j)=>x===last.target[j]);
 const t1=same?first.t:Math.max(first.t,1.6),pv=p.world?.(T[p.id].duration+(p.extra??0))?.view;return {...d,settled:same&&!!pv&&pv===d.world?.(0)?.view,shots:holdForExplanation([{...last,t:0},...(t1?[{...first,t:t1}]:[]),...rest.map((r,j)=>({...r,t:Math.max(r.t,t1+.8*(j+1))}))])}});
// Ripple phase runs on film time (s01 starts it at the router cue); a part still narrated across a cut keeps its lift and labels.
export const sceneDefs:SceneDef[]=defs.map((d,i)=>{const nx=defs[i+1],keep=(a:SceneDef,b?:SceneDef)=>!!b?.settled&&endOf(a)?.selected===b.world?.(0)?.selected;
 return {...d,wifi:s1.at(1,'router')-starts[i],carryIn:i>0&&keep(defs[i-1],d),carryOut:keep(d,nx)}});
export const frames=(d:SceneDef)=>Math.ceil((T[d.id].duration+(d.extra??0))*FPS);
export {n,title};

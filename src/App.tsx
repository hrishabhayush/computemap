import {Component,useEffect,useRef,useState} from 'react';
import type {ReactNode} from 'react';
import {ArrowLeft,Expand,Layers,Link2,RotateCcw} from 'lucide-react';
import Scene,{LabelRoot} from './Scene';
import {byId,type ComponentId} from './graph';
import {focus,inBranch} from './exploration';
import {posts,site,type Kit,type Post} from './posts';
class SceneBoundary extends Component<{children:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true}}render(){return this.state.failed?<div className="webgl-error">3D rendering is unavailable. Enable WebGL and reload to explore.</div>:this.props.children}}
const isPart=(s?:string):s is ComponentId=>!!s&&s in focus;
const fmt=(d:string)=>new Date(d+'T00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const stations=(Object.keys(focus) as ComponentId[]).filter(id=>!focus[id].parent);
const tree=(id:ComponentId):ComponentId[]=>[id,...focus[id].parts.flatMap(tree)];
const trail=(id:ComponentId):ComponentId[]=>focus[id].parent?[...trail(focus[id].parent!),id]:[id];
const linkTo=(id:ComponentId)=>location.origin+location.pathname+'#/map/'+id;

// The 3D world and its icon buttons, sized by its parent. `id` undefined = overview.
// `embed` (in posts): orbit/zoom only after a click, so the page still scrolls past it.
function MapView({id,onSelect,embed}:{id?:ComponentId;onSelect:(id?:ComponentId)=>void;embed?:boolean}){
const [exploded,setExploded]=useState(false);const [reset,setReset]=useState(0);const sel=id??'laptop';const [labels,setLabels]=useState<HTMLDivElement|null>(null);const [live,setLive]=useState(!embed);
useEffect(()=>{if(id&&inBranch(id,'server'))setExploded(true)},[id]);
const back=()=>onSelect(id&&focus[id].parent);
useEffect(()=>{const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape'&&id&&!embed)back()};addEventListener('keydown',onKey);return()=>removeEventListener('keydown',onKey)});
return <div className={'map-only map-box'+(live?' live':'')} aria-label="Interactive 3D map of AI infrastructure" onPointerDown={()=>setLive(true)} onMouseLeave={embed?()=>setLive(false):undefined}><div ref={setLabels} className="world-labels"/><div className="scene-container" style={{touchAction:live?'none':'pan-y'}}>{labels&&<LabelRoot value={labels}><SceneBoundary><Scene environment={byId[sel].environment} selected={sel} select={onSelect} exploded={exploded} running={false} step={-1} reset={reset} layer="all" overview={!id} controls={live}/></SceneBoundary></LabelRoot>}</div>{!live&&<span className="map-hint">Click to explore</span>}
<nav className="map-tools">{id&&<button title="Back (Esc)" aria-label="Back" onClick={back}><ArrowLeft size={17}/></button>}<button title="Show all" aria-label="Show all" onClick={()=>onSelect(undefined)}><Layers size={17}/></button><button title="Reset view" aria-label="Reset view" onClick={()=>setReset(r=>r+1)}><RotateCcw size={17}/></button>{id&&inBranch(id,'server')&&<button className={exploded?'tool-active':''} title={exploded?'Collapse components':'Explode components'} aria-label="Explode components" onClick={()=>setExploded(v=>!v)}><Expand size={17}/></button>}</nav></div>}

function CopyLink({id}:{id:ComponentId}){const [done,setDone]=useState(false);
return <button className="ghost" onClick={e=>{e.stopPropagation();navigator.clipboard?.writeText(linkTo(id)).then(()=>{setDone(true);setTimeout(()=>setDone(false),1500)})}}><Link2 size={14}/>{done?'Copied':'Copy link'}</button>}

// Every component, grouped by station, next to a sticky map. The link target for Substack images.
function Atlas({id,go}:{id?:ComponentId;go:(r:string)=>void}){
const select=(x?:ComponentId)=>go(x?'/map/'+x:'/map');
useEffect(()=>{id?document.getElementById('c-'+id)?.scrollIntoView({behavior:'smooth',block:'start'}):scrollTo({top:0,behavior:'smooth'})},[id]);
return <div className="atlas"><div className="atlas-map"><MapView id={id} onSelect={select}/></div>
<div className="atlas-list"><header className="atlas-intro"><h1>The Atlas</h1><p>Every component in the stack behind a prompt, from your laptop to the chip fab. Click a part here or a label in the map. Each one has its own link.</p>
<nav className="station-nav">{stations.map(s=><a key={s} href={'#/map/'+s} className={id&&trail(id)[0]===s?'on':''}>{byId[s].name}</a>)}</nav></header>
{stations.map(s=><section key={s} className="station"><h2>{byId[s].name}</h2>{tree(s).map(c=>{const n=byId[c];const path=trail(c).slice(1,-1);return <article key={c} id={'c-'+c} className={'part'+(c===id?' active':'')} onClick={()=>select(c)}>
<div className="eyebrow">{path.length>0&&<span>{path.map(p=>byId[p].name).join(' › ')} · </span>}{n.category}</div><h3>{n.name}</h3><p>{n.summary}</p>{c===id&&<><p className="tech">{n.technical}</p>{n.makers&&<p className="tech"><strong>Makers:</strong> {n.makers}</p>}</>}
<div className="part-actions"><CopyLink id={c}/>{n.source&&<a className="ghost" href={n.source} target="_blank" rel="noreferrer" onClick={e=>e.stopPropagation()}>Source ↗</a>}</div></article>})}</section>)}</div></div>}

const kit:Kit={
Video:()=><figure className="video"><video controls playsInline preload="metadata" poster="media/intro-poster.jpg" src="media/intro.mp4"/></figure>,
// Mounts its WebGL map only near the viewport, so a post can hold many.
MapEmbed:({id})=>{const [sel,setSel]=useState(id);const [near,setNear]=useState(false);const box=useRef<HTMLDivElement>(null);
useEffect(()=>{const o=new IntersectionObserver(([e])=>setNear(e.isIntersecting),{rootMargin:'400px 0px'});o.observe(box.current!);return()=>o.disconnect()},[]);
const parts=sel?focus[sel].parts:[];
return <figure className="post-map"><div ref={box} className="map-slot">{near?<MapView id={sel} onSelect={setSel} embed/>:<div className="map-only map-box"/>}</div><figcaption>{parts.length>0&&<div className="map-parts">{parts.map(c=><button key={c} onClick={()=>setSel(c)}>{byId[c].name}</button>)}</div>}<a href={'#/map'+(sel?'/'+sel:'')}>{sel?'Open '+byId[sel].name+' in the atlas':'Open the full atlas'} →</a></figcaption></figure>},
C:({id,children})=><a href={'#/map/'+id}>{children??byId[id].name}</a>};

const names=(p:Post)=>(p.authors??site.authors).join(' and ');
const Byline=({p}:{p:Post})=><div className="byline"><span className="avatars">{(p.authors??site.authors).map(a=><span key={a} className="avatar">{a.split(' ').map(w=>w[0]).join('')}</span>)}</span><div><div className="author">{names(p)}</div><div className="meta">{fmt(p.date)}</div></div></div>;

function PostPage({p}:{p:Post}){const [done,setDone]=useState(false);
return <article className="post"><h1>{p.title}</h1><p className="subtitle">{p.subtitle}</p><div className="post-head"><Byline p={p}/><button className="ghost" onClick={()=>navigator.clipboard?.writeText(location.href).then(()=>{setDone(true);setTimeout(()=>setDone(false),1500)})}><Link2 size={14}/>{done?'Copied':'Share'}</button></div><div className="prose">{p.body(kit)}</div></article>}

function Home(){const [first,...rest]=posts;
return <div className="home"><a className="featured" href={'#/p/'+first.slug}><img src={first.cover} alt=""/><h2>{first.title}</h2><p>{first.subtitle}</p><div className="meta">{fmt(first.date)} · {names(first)}</div></a>
<a className="atlas-card" href="#/map"><div><div className="eyebrow">Interactive</div><h3>The Atlas</h3><p>Explore every component in 3D: laptop, network, data center, GPU server, power, cooling and fab.</p></div><span>Open →</span></a>
{rest.length>0&&<><h4 className="list-head">Latest</h4>{rest.map(p=><a key={p.slug} className="row" href={'#/p/'+p.slug}><div><h3>{p.title}</h3><p>{p.subtitle}</p><div className="meta">{fmt(p.date)}</div></div><img src={p.cover} alt=""/></a>)}</>}</div>}

// Hash routes (GitHub Pages has no SPA fallback): #/ · #/p/<slug> · #/map · #/map/<component>
const parse=()=>location.hash.slice(1)||'/';
export default function App(){
const [route,setRoute]=useState(parse);
useEffect(()=>{const f=()=>setRoute(parse());addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
const go=(r:string)=>{history.replaceState(null,'','#'+r);setRoute(r)};
const [,page,arg]=route.split('/');const post=page==='p'&&posts.find(p=>p.slug===arg);
useEffect(()=>{if(page!=='map')scrollTo(0,0)},[page,arg]);
return <div className="site"><header className="masthead"><a className="pub" href="#/"><img className="uni" src="media/cornell.svg" alt="Cornell University"/><span className="pub-name">{site.name}</span></a><nav><a href="#/" className={page===''||page==='p'?'on':''}>Home</a><a href="#/map" className={page==='map'?'on':''}>Atlas</a></nav>{site.substack&&<a className="subscribe" href={site.substack}>Subscribe</a>}</header>
{page==='map'?<Atlas id={isPart(arg)?arg:undefined} go={go}/>:post?<PostPage p={post}/>:<Home/>}
{page!=='map'&&<footer className="foot">{site.name} · {site.tagline}</footer>}</div>}

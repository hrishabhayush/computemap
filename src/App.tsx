import {Component,createContext,useContext,useEffect,useRef,useState} from 'react';
import type {ReactNode} from 'react';
import {ArrowLeft,ArrowRight,Expand,Link2,RotateCcw,X} from 'lucide-react';
import Scene,{FilmEmphasis,LabelRoot,PartHover} from './Scene';
import {byId,type ComponentId} from './graph';
import {focus,inBranch} from './exploration';
import {posts,site,type Kit,type Post} from './posts';
class SceneBoundary extends Component<{children:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true}}render(){return this.state.failed?<div className="webgl-error">3D rendering is unavailable. Enable WebGL and reload to explore.</div>:this.props.children}}
const isPart=(s?:string):s is ComponentId=>!!s&&s in focus;
const fmt=(d:string)=>new Date(d+'T00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const trail=(id:ComponentId):ComponentId[]=>focus[id].parent?[...trail(focus[id].parent!),id]:[id];
// Which post is open and which component its link asked for (/p/<slug>/<component>).
const Deep=createContext<{slug:string;want?:ComponentId}>({slug:''});

// One system's map inside a post. Clicks stay inside that system; orbit/zoom only after a click so the page still scrolls.
// Mounts its WebGL map only near the viewport, so a post can hold many.
function MapEmbed({id:root='laptop'}:{id?:ComponentId}){
const {want}=useContext(Deep);const [sel,setSel]=useState<ComponentId>(root);const [near,setNear]=useState(false);const [live,setLive]=useState(false);const [labels,setLabels]=useState<HTMLDivElement|null>(null);const [exploded,setExploded]=useState(false);const [reset,setReset]=useState(0);const [visible,setVisible]=useState(false);const [hot,setHot]=useState<ComponentId>();const box=useRef<HTMLElement>(null);
// Build the map ~1.5 screens before it scrolls in (so it is ready on arrival); stop drawing it while off screen.
useEffect(()=>{const o=new IntersectionObserver(([e])=>setNear(e.isIntersecting),{rootMargin:'150% 0px'}),v=new IntersectionObserver(([e])=>setVisible(e.isIntersecting));o.observe(box.current!);v.observe(box.current!);return()=>{o.disconnect();v.disconnect()}},[]);
// A deep link opens the deepest section on the component's path.
useEffect(()=>{if(!want)return;const roots=[...document.querySelectorAll<HTMLElement>('[data-root]')].map(e=>e.dataset.root);if(trail(want).filter(r=>roots.includes(r)).pop()!==root)return;setSel(want);box.current!.scrollIntoView({block:'center'})},[want]);
useEffect(()=>{if(inBranch(sel,'server'))setExploded(true)},[sel]);
const pick=(x:ComponentId)=>{if(trail(x).includes(root))setSel(x)};
const view=focus[sel].parts.length?sel:focus[sel].parent!;const n=byId[sel];
const emphasis=(x:ComponentId)=>x===hot?1:x===sel&&x!==view?.6:0;
return <figure ref={box} className="post-map" data-root={root}><div className="map-slot"><div className="map-only map-box" aria-label={'Interactive 3D map: '+byId[root].name} onPointerDown={()=>setLive(true)} onMouseLeave={()=>setLive(false)}>{near&&<><div ref={setLabels} className="world-labels"/><div className="scene-container" style={{touchAction:live?'none':'pan-y'}}>{labels&&<LabelRoot value={labels}><PartHover.Provider value={{hot,set:setHot}}><FilmEmphasis.Provider value={emphasis}><SceneBoundary><Scene environment={n.environment} selected={sel} select={pick} exploded={exploded} running={false} step={-1} reset={reset} layer="all" overview={false} controls={live} paused={!visible}/></SceneBoundary></FilmEmphasis.Provider></PartHover.Provider></LabelRoot>}</div>
{!live&&<span className="map-hint">Click to rotate and zoom</span>}<nav className="map-tools">{sel!==root&&<button title="Back" aria-label="Back" onClick={()=>setSel(focus[sel].parent!)}><ArrowLeft size={17}/></button>}<button title="Reset view" aria-label="Reset view" onClick={()=>setReset(r=>r+1)}><RotateCcw size={17}/></button>{inBranch(sel,'server')&&<button className={exploded?'tool-active':''} title={exploded?'Collapse components':'Explode components'} aria-label="Explode components" onClick={()=>setExploded(v=>!v)}><Expand size={17}/></button>}</nav></>}</div></div>
<figcaption><div className="map-parts">{focus[view].parts.filter(c=>focus[c].parent===view).map(c=><button key={c} className={c===sel?'on':''} onClick={()=>pick(c)} onMouseEnter={()=>setHot(c)} onMouseLeave={()=>setHot(undefined)}>{byId[c].name}</button>)}</div>
<div className="map-info"><strong>{n.name}.</strong> {n.summary}</div></figcaption></figure>}

const kit:Kit={
Video:()=><figure className="video"><video controls playsInline preload="metadata" poster="media/intro-poster.jpg" src="media/intro.mp4"/></figure>,
MapEmbed,
C:({id,children})=>{const {slug}=useContext(Deep);return <a href={'/p/'+slug+'/'+id}>{children??byId[id].name}</a>}};

const names=(p:Post)=>(p.authors??site.authors).join(' and ');
const Byline=({p}:{p:Post})=><div className="byline"><span className="avatars">{(p.authors??site.authors).map(a=>site.photos[a]?<img key={a} className="avatar" src={site.photos[a]} alt={a}/>:<span key={a} className="avatar">{a.split(' ').map(w=>w[0]).join('')}</span>)}</span><div><div className="author">{names(p)}</div><div className="meta">{fmt(p.date)}</div></div></div>;

function PostPage({p,want}:{p:Post;want?:ComponentId}){const [done,setDone]=useState(false);
return <article className="post"><h1>{p.title}</h1><p className="subtitle">{p.subtitle}</p><div className="post-head"><Byline p={p}/><button className="ghost" onClick={()=>navigator.clipboard?.writeText(location.href).then(()=>{setDone(true);setTimeout(()=>setDone(false),1500)})}><Link2 size={14}/>{done?'Copied':'Share'}</button></div><div className="prose"><Deep.Provider value={{slug:p.slug,want}}>{p.body(kit)}</Deep.Provider></div>{site.substack&&<aside className="post-signup"><h2>Get the next essay</h2><p>New essays as each layer of the stack is published, straight to your inbox.</p><Sub className="cta"/></aside>}</article>}

// Subscribe buttons open Substack's embeddable sign-up box in a dialog, so readers never leave the site.
// (Substack lets other sites frame only /embed, which can't be pre-filled, and its API refuses other origins.) Without JS the link opens Substack.
const Sub=({className}:{className?:string})=>site.substack?<a className={className} href={site.substack} onClick={e=>{const d=document.getElementById('subscribe') as HTMLDialogElement|null;if(d){e.preventDefault();d.showModal()}}}>Subscribe</a>:null;
function SubscribeDialog(){return site.substack?<dialog id="subscribe" className="sub-dialog" aria-label="Subscribe to Project AI Econ" onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}>
<button className="sub-close" aria-label="Close" onClick={e=>(e.currentTarget.parentElement as HTMLDialogElement).close()}><X size={18}/></button>
<iframe src={site.substack+'/embed'} title="Subscribe to Project AI Econ" loading="lazy"/></dialog>:null}
// Landing (design: claude.ai/artifact/QQ6FQQwcWvDKbD8viyg8EG). Subscribe shows once `site.substack` is set.
function Home(){const [first,...rest]=posts;
return <main className="landing"><section className="hero"><h1>{site.name}</h1><p className="hero-sub">A new initiative to understand the Economics driving{' '}<br/>Artificial Intelligence (AI)</p>
<Sub className="cta"/></section>
<section className="feature-wrap"><div className="kicker"><h2>Featured essay</h2><span/></div>
<a className="feature" href={'/p/'+first.slug}><img src={first.cover} alt="Isometric illustration of a prompt's path from a laptop through Wi-Fi, fiber-optic cable and a data center to GPUs"/><div><h3>{first.title}</h3><p className="dek">{first.subtitle}</p><p className="meta">{fmt(first.date)} · {names(first)}{first.minutes?` · ${first.minutes} min read`:''}</p><span className="read">Read the essay <ArrowRight size={16}/></span></div></a>
{rest.length>0&&<><h4 className="list-head">Latest</h4>{rest.map(p=><a key={p.slug} className="row" href={'/p/'+p.slug}><div><h3>{p.title}</h3><p>{p.subtitle}</p><div className="meta">{fmt(p.date)}</div></div><img src={p.cover} alt=""/></a>)}</>}</section></main>}

// Path routes: / · /p/<slug> · /p/<slug>/<component>. GitHub Pages serves 404.html (a copy of index.html) for those paths.
// Old #/… links are rewritten to the path once; old #/map/<component> links open the first post.
if(location.hash.startsWith('#/'))history.replaceState(null,'',location.hash.slice(1));
const parse=()=>location.pathname;
export default function App(){
const [route,setRoute]=useState(parse);
useEffect(()=>{const f=()=>setRoute(parse());
// Same-site links change the route without reloading the page.
const click=(e:MouseEvent)=>{const a=(e.target as Element).closest?.('a');const h=a?.getAttribute('href');if(!h?.startsWith('/')||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();if(h!==location.pathname)history.pushState(null,'',h);f()};
addEventListener('popstate',f);addEventListener('click',click);return()=>{removeEventListener('popstate',f);removeEventListener('click',click)}},[]);
const [,page,arg,part]=route.split('/');const post=page==='map'?posts[0]:page==='p'&&posts.find(p=>p.slug===arg);const want=page==='map'?arg:part;
useEffect(()=>{if(!isPart(want))scrollTo(0,0)},[page,arg]);
return <div className="site"><header className="masthead"><a className="pub" href="/"><img className="pub-logo" src="media/logo.svg" alt=""/><span className="pub-name">{site.name}</span></a><nav><a href="/" className="on">Home</a></nav><Sub className="subscribe"/></header>
{post?<PostPage p={post} want={isPart(want)?want:undefined}/>:<Home/>}
<footer className="foot"><span><b>{site.name}</b> · © 2026 {site.authors.join(' and ')}</span><Sub/></footer><SubscribeDialog/></div>}

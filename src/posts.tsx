import type {ReactNode} from 'react';
import type {ComponentId} from './graph';
import {scenes} from '../film/script';
// The publication. Set `substack` to your Substack URL to show the Subscribe button.
export const site={name:'AI Econ Project',tagline:'The physical world behind a prompt',authors:['Hrishabh Ayush','Rohit Lamba'],substack:''};
// One entry per post, newest first. `body` is JSX so posts can drop in <Video/>, <MapEmbed id/> and <C id/> links.
export type Post={slug:string;title:string;subtitle:string;date:string;cover:string;authors?:string[];body:(k:Kit)=>ReactNode};
export type Kit={Video:()=>ReactNode;MapEmbed:(p:{id?:ComponentId})=>ReactNode;C:(p:{id:ComponentId;children?:ReactNode})=>ReactNode};
const lines=(...ids:string[])=>ids.flatMap(id=>scenes.find(s=>s.id===id)!.lines);
// Each section: a heading, the film's narration for it, and a live map of that system's parts.
const sections:{title:string;scenes:string[];map?:ComponentId}[]=[
{title:'Your laptop',scenes:['s01'],map:'laptop'},
{title:'Radio and light',scenes:['s02','s03'],map:'network'},
{title:'The data center',scenes:['s04'],map:'datacenter'},
{title:'Inside the GPU server',scenes:['s05'],map:'server'},
{title:'Software takes over',scenes:['s06'],map:'software'},
{title:'Inside the GPU',scenes:['s07'],map:'gpu'},
{title:'Power',scenes:['s08'],map:'power'},
{title:'Cooling',scenes:['s09'],map:'cooling'},
{title:'Where chips come from',scenes:['s10'],map:'fab'},
{title:'The answer returns',scenes:['s11','s12']},
];
export const posts:Post[]=[
{slug:'how-a-prompt-travels',title:'How a prompt travels through the AI physical stack',subtitle:'From your laptop’s radio to a GPU in a data center, and back again in under a second.',date:'2026-11-12',cover:'media/cover.jpg',
body:({Video,MapEmbed})=><>
<Video/>
<p>Every answer you get from an AI model is the end of a physical journey: radio, light, silicon, electricity and water. The film above follows one prompt through all of it. Below, each stop has its own interactive map. Click into one to orbit and zoom, and click a label to open that part.</p>
{sections.map(s=><section key={s.title}><h2>{s.title}</h2>{lines(...s.scenes).map((l,i)=><p key={i}>{l}</p>)}{s.map&&<MapEmbed id={s.map}/>}</section>)}
</>},
];

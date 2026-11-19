import type {ReactNode} from 'react';
import type {ComponentId} from './graph';
// The publication. Set `substack` to your Substack URL to show the Subscribe button.
export const site={name:'Project AI Econ',tagline:'A new initiative to understand the Economics driving Artificial Intelligence',authors:['Hrishabh Ayush','Rohit Lamba'],substack:'', // was https://projectaiecon.substack.com
// Same profile photos as their Substack accounts.
photos:{'Rohit Lamba':'media/authors/rohit-lamba.jpg','Hrishabh Ayush':'media/authors/hrishabh-ayush.jpg'} as Record<string,string>};
// One entry per post, newest first. `body` is JSX so posts can drop in <Video/>, <MapEmbed id/> and <C id/> links.
export type Post={slug:string;title:string;subtitle:string;date:string;cover:string;minutes?:number;authors?:string[];body:(k:Kit)=>ReactNode};
export type Kit={Video:()=>ReactNode;MapEmbed:(p:{id?:ComponentId})=>ReactNode;C:(p:{id:ComponentId;children?:ReactNode})=>ReactNode};
// Each section: a heading, its paragraphs, and a live map of that system's parts. Text is the revised post script, not the film narration.
const sections:{title:string;text:string[];map?:ComponentId}[]=[
{title:"Your prompt",map:'laptop',text:[
"Have you ever wondered what happens when you type in a prompt, how an answer appears so quickly? It feels like everything happens locally when you get a response from your favorite Large Language Model (LLM), but in fact there is much more going on. Let’s find out."]},
{title:"Radio and light",map:'network',text:[
"Your laptop splits the prompt into small packets, encrypts them and then sends them as radio waves, to be quickly caught by the router, or the cell tower if you are on your phone. These small packets then go down a cable to your internet provider where at the fiber connection electric signals are converted into laser pulses. Remarkably, these pulses travel through a thin glass fiber and move at two-thirds the speed of light.",
"As in a postal system, routers read the address on each packet and pass it on, one stop at a time, until it reaches the AI company. The company then sends your prompt to a data center that has GPUs free, which may be in another state or even another country."]},
{title:"The data center",map:'datacenter',text:[
"When the fiber reaches the data center, a receiver turns the light back into electrical signals. A data center is essentially numerous metal racks containing thousands of compute machines with dense cables connecting them, the kind you regularly see in sci-fi Hollywood movies. These run round the clock, solving queries and guzzling massive amounts of power, which in turn produces heat that is carried away by fans and cooling systems. The network switches route all the arriving requests to the machines running the model and it is here finally that your prompt meets the hardware that will work out an answer."]},
{title:"Inside the racks",map:'server',text:[
"The racks in the data center consist of servers stacked on top of each other and inside these servers are the famed Graphics Processing Units (GPUs), the chips that have been designed to conduct many calculations in parallel. Interestingly, the GPUs were first put to use at scale to run graphics-heavy video games. Eventually their ability to handle several high-intensity intelligence tasks simultaneously made them a building block for LLMs. Google has come up with its own AI chips called Tensor Processing Units (TPUs). Large frontier models are spread across several GPUs, and GPUs have emerged as a major bottleneck in the global supply chain of producing intelligence with many major firms having contracts written out several years in advance for their quotas.",
"A Central Processing Unit (CPU) coordinates the work of the GPUs, aided by the memory that holds data, and special fast links through which the GPUs communicate with each other. This is not too far from the structure of our brains where different parts of the brain stay in contact with each other through bundles of nerve fibers called white matter."]},
{title:"Software takes over",map:'software',text:[
"The model is the software that runs on this hardware, where the inputs are smaller digestible pieces of text called tokens. These can be words, pieces of words or punctuation marks. Each of these tokens gets assigned a number called a token ID in machine learning jargon. Your query is then batched with other incoming queries according to some priority metric."]},
{title:"Inside the GPU",map:'gpu',text:[
"The backbone of a GPU is a compute die, which is responsible for calculations inside the chip. The newer Blackwell chip of Nvidia has in fact managed to join two compute dies into one GPU. The High Bandwidth Memory (HBM) next to the compute die holds both the running record of the conversation and the model weights, which are billions of numbers fixed in the training phase of the model.",
"The GPU uses the model’s weights to build an answer, where the output is produced one token at a time. Since the weights must be re-read for every token, moving data often takes longer than doing the thinking. Thus, the speed depends on the memory bandwidth as much as it does on the chip doing the math. Many AI companies deploy smart batching techniques so that one read of the weights serves many users, a shared fixed cost."]},
{title:"Power",map:'power',text:[
"All this compute requires a lot of power. As in any other industry, power is typically sourced from the local power grid, flowing through the building’s electrical equipment to the servers. In case of shortfalls, installed batteries take over and generators are often deployed to fill in for potential longer outages. The power sources are a mix of gas, coal, nuclear, hydro, wind and solar and can vary substantially depending on the location of the data center and the local grid.",
"How much electricity are we talking about? According to the International Energy Agency (IEA), data centers around the world used about 415 terawatt-hours in 2024, roughly 1.5% of global electricity use. In 2025 that jumped by 17%, to about 485 terawatt-hours. With AI growing as quickly as it is, the IEA expects this to roughly double by 2030, to around 950 terawatt-hours, close to 3% of the world’s electricity."]},
{title:"Cooling",map:'cooling',text:[
"All the electricity used to produce a response must get converted into another form of energy and it does so in the form of heat, which then needs to be carried away to keep the chips from overheating. Most centers still use fans and run air across the chips. The newest AI centers use water-based coolants running through cold plates attached to the chips. The heat then passes into the building’s larger cooling system and is finally released into the air outside. Many data centers do this last bit with cooling towers that evaporate water, which is where much of a data center’s water use goes."]},
{title:"Where chips come from",map:'fab',text:[
"The chips themselves start as thin discs of silicon called wafers. Over several months, factories build tiny circuits onto each wafer layer by layer, in more than a thousand carefully controlled steps, after which the finished wafer is cut up into individual dies. AI chips then go through one more advanced step, in which each die is packaged together with its stacks of HBM, and this is done largely in Taiwan."]},
{title:"The answer returns",text:[
"Your answer follows the same path back from the data center, through fiber cables and your Wi-Fi router, to your laptop. The words appear bit by bit in your chat window.",
"So, the next time an answer pops up a few seconds after you ask, it may be worth remembering that your question traveled by radio and light to a building full of chips, fed by the grid and cooled by fans and water, before making its way back to you.",
"All these layers cost money and are embedded deep in a market economy, national regulations and geopolitical considerations, all of which and more will be part of subsequent multimedia essays."]},
];
const sources:[string,string,string][]=[
['Data center electricity in 2024 (415 TWh, about 1.5% of global use) and the doubling projection: ','IEA, Energy and AI — Energy demand from AI','https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai'],
['2025 growth (17%, about 485 TWh) and the 2030 projection (about 950 TWh, around 3% of global use): ','IEA, Key Questions on Energy and AI — Executive summary','https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary'],
['2025 announcement: ','IEA, Data centre electricity use surged in 2025','https://www.iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions'],
];
export const posts:Post[]=[
{slug:'how-a-prompt-travels',title:'How a prompt travels through the AI physical stack',subtitle:'The round trip behind every AI answer.',date:'2026-11-15',cover:'media/cover.jpg',minutes:4,
body:({Video,MapEmbed})=><>
<Video/>
<p className="video-caption">Every prompt you enter goes on a journey, a round trip, across the physical world of AI, through radio, light, silicon, electricity, water and then light and radio back again. This short video essay follows one such prompt through this world, and the text below covers each step on the map.</p>
{sections.map(s=><section key={s.title}><h2>{s.title}</h2>{s.text.map((l,i)=><p key={i}>{l}</p>)}{s.map&&<MapEmbed id={s.map}/>}</section>)}
<h2>Sources</h2><ol className="sources">{sources.map(([what,name,url])=><li key={url}>{what}<a href={url}>{name}</a></li>)}</ol>
</>},
];

import type {ReactNode} from 'react';
import type {ComponentId} from './graph';
// The publication. Set `substack` to your Substack URL to show the Subscribe button.
export const site={name:'Project AI Econ',tagline:'A new initiative to understand the Economics driving Artificial Intelligence (AI)',authors:['Rohit Lamba','Hrishabh Ayush'],substack:''};
// One entry per post, newest first. `body` is JSX so posts can drop in <Video/>, <MapEmbed id/> and <C id/> links.
export type Post={slug:string;title:string;subtitle:string;date:string;cover:string;minutes?:number;authors?:string[];body:(k:Kit)=>ReactNode};
export type Kit={Video:()=>ReactNode;MapEmbed:(p:{id?:ComponentId})=>ReactNode;C:(p:{id:ComponentId;children?:ReactNode})=>ReactNode};
// Each section: a heading, its paragraphs, and a live map of that system's parts. Text is the revised post script, not the film narration.
const sections:{title:string;text:string[];map?:ComponentId}[]=[
{title:'Your prompt',map:'laptop',text:[
'What happens when you type a prompt into an AI model? How does the answer come back so quickly? This short video essay follows your prompt on its journey across the physical world and back to your laptop.',
'You begin by typing a question and hitting enter. Your words head straight for a Wi-Fi router or a cell tower.']},
{title:'Radio and light',map:'network',text:[
"Your laptop breaks the question into small packets, encrypts them, and sends them out as radio waves. The Wi-Fi router picks them up, or a cell tower if you're on your phone, and sends them down a cable to your internet provider.",
"At the fiber connection, your request turns from electrical signals into pulses of laser light. Remarkably, those pulses travel through a thin glass fiber at about two-thirds the speed of light in a vacuum. Along the way, routers read where your data needs to go and pass it on. It reaches the AI company's front-end servers first, which send it to a data center with GPUs free to run the model, sometimes one far away."]},
{title:'The data center',map:'datacenter',text:[
'At the end of the fiber, a receiver turns the light pulses back into electrical signals, and your request enters a data center. A modern data center is a feat of engineering. Inside, rows of tall metal racks hold thousands of computers, all connected by cables. They run day and night, drawing power and producing heat that fans and cooling systems carry away.',
'Network switches direct your request through the building to the computers running the model. Your prompt has reached the hardware that will work out an answer.']},
{title:'Inside the racks',map:'server',text:[
"Inside each rack, servers sit stacked one above another. Inside those servers are graphics processing units, or GPUs: chips that handle many calculations at once. Some companies use similar AI chips of their own design, such as Google's TPUs. Several GPUs work together to run the model. A central processing unit, or CPU, keeps the work coordinated. Memory holds the data the GPUs need, and fast network links let the machines talk to each other.",
"It's a bit like our own brains. Distant regions stay in constant contact through bundles of nerve fibers called white matter, trading signals as a thought takes shape. Here, the GPUs share the work, and those fast links are their white matter."]},
{title:'Software takes over',map:'software',text:[
'Software prepares your question for the model. It breaks the text into small pieces called tokens, which can be whole words, parts of words, or punctuation. Each token becomes a number the model can work with. The server then groups your request with others, so the GPUs can work on several requests at once.']},
{title:'Inside the GPU',map:'gpu',text:[
"Inside each GPU package sit one or two large chips called compute dies. This is where the calculations happen. Beside them are stacks of fast memory called HBM, or high-bandwidth memory. They hold the model's weights, the numbers learned during training, along with a running memory of your conversation so far.",
'To generate an answer, the GPU reads the weights from memory and uses them to calculate the next token. Then it repeats, one token at a time. Because every new token means reading the weights again, moving the data often takes longer than the math itself. So the speed of an answer depends on both the GPU and the memory feeding it.']},
{title:'Power',map:'power',text:[
"None of this runs without electricity, and a lot of it. Power comes in from the grid, passes through the building's electrical equipment, and reaches the servers. Batteries keep them running if the supply drops, while backup generators start up for longer outages. Beyond the building, that electricity comes from a mix of sources, including gas, coal, nuclear, wind and solar. The mix varies by location.",
"In 2024, data centers used about 415 terawatt-hours of electricity worldwide, around 1.5% of global electricity use. In 2025, that jumped by 17%, to about 485 terawatt-hours. As AI grows, the International Energy Agency expects it to roughly double by 2030, to about 950 terawatt-hours, close to 3% of the world's electricity."]},
{title:'Cooling',map:'cooling',text:[
'Almost all that electricity ends up as heat. To stop the chips from overheating, fans push air across them. In the newest AI servers, liquid does the job: a water-based coolant flows through metal plates fitted against the chips and carries the heat away.',
"That heat passes into the building's cooling system, then moves outside, where it is released into the air. Many data centers do this with cooling towers that evaporate water, which is where much of a data center's water use goes."]},
{title:'Where chips come from',map:'fab',text:[
'The chips themselves start as thin discs of silicon called wafers. Over several months, factories build tiny circuits onto them, layer by layer, through more than a thousand carefully controlled steps. The finished wafers are cut into individual dies. For AI chips, each die is then packaged together with its stacks of HBM, an advanced step that is largely done in Taiwan. These chips are a marvel of human ingenuity.']},
{title:'The answer returns',text:[
"As the model writes, the answer streams back in small pieces: through the data center's network, along fiber cables, over Wi-Fi, and finally to your laptop, where the words appear on your screen.",
"To sum up: all of this starts with a question. Radio and light carry the data. Chips do the math. Electricity powers them, and cooling carries the heat away. That's what's behind every answer.",
"And every one of those layers costs money to build and run. That's where this series goes next."]},
];
const sources:[string,string,string][]=[
['Data center electricity in 2024 (415 TWh, about 1.5% of global use) and the doubling projection: ','IEA, Energy and AI — Energy demand from AI','https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai'],
['2025 growth (17%, about 485 TWh) and the 2030 projection (about 950 TWh, around 3% of global use): ','IEA, Key Questions on Energy and AI — Executive summary','https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary'],
['2025 announcement: ','IEA, Data centre electricity use surged in 2025','https://www.iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions'],
];
export const posts:Post[]=[
{slug:'how-a-prompt-travels',title:'How a prompt travels through the AI physical stack',subtitle:'The round trip behind every AI answer.',date:'2026-11-12',cover:'media/cover.jpg',minutes:4,
body:({Video,MapEmbed})=><>
<Video/>
<p className="video-caption">Every answer you get from an AI model is the end of a physical journey: radio, light, silicon, electricity and water, and then light and radio again. The film above follows one prompt through all of it. Below, each step of the journey has its own interactive map. Click into one to orbit and zoom, and click a label to open that part.</p>
{sections.map(s=><section key={s.title}><h2>{s.title}</h2>{s.text.map((l,i)=><p key={i}>{l}</p>)}{s.map&&<MapEmbed id={s.map}/>}</section>)}
<h2>Sources</h2><ol className="sources">{sources.map(([what,name,url])=><li key={url}>{what}<a href={url}>{name}</a></li>)}</ol>
</>},
];

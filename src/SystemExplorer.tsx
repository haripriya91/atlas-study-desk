import React,{useEffect,useId,useState} from 'react';
import {completeSystems,componentLessons,explorerRefs,type NodeId,type RefId,type SystemLesson} from './explorer-content';
import './system-explorer.css';

const providerNames=['Vendor neutral','AWS','Microsoft Azure','Google Cloud'];
const nodeLabels:Record<NodeId,[string,string]> = {
 client:['Browser / app','User device'],dns:['DNS','Name → address'],waf:['WAF','HTTP protection'],cdn:['CDN','Edge content copies'],lb:['Load balancer','Select one healthy copy'],
 api:['API replicas A / B','Same backend code'],cache:['Backend cache','Temporary data'],db:['Database','Records + outbox'],files:['Object storage','File bytes'],
 queue:['Message queue','Pending work'],worker:['Background worker','Process jobs'],offline:['Local storage','Offline device / sync'],
 index:['Search / vector index','Authorized passages'],model:['Model service','Embedding / generation'],external:['External service','Other business API'],monitor:['Observability','Logs, metrics and traces']
};
const systemSubtitles:Record<string,Partial<Record<NodeId,string>>>={
 'E-commerce':{client:'Customer browser',dns:'shop.example',cdn:'Public product assets',api:'Shop API',cache:'Catalogue data',db:'Orders / stock + outbox',files:'Product images',queue:'Order events',worker:'Fulfilment jobs'},
 'Field service':{client:'Engineer / dispatcher',dns:'field.example',cdn:'Public UI assets',api:'Work-order API',cache:'Equipment reference data',db:'Work orders + outbox',files:'Private repair photos',queue:'Assignment / photo jobs',worker:'Notify / process photos',offline:'IndexedDB pending changes'},
 'ITSM':{client:'Employee / support agent',dns:'help.example',cdn:'Public portal assets',api:'Ticket API',cache:'Issue category lists',db:'Tickets / SLA + outbox',files:'Private attachments',queue:'Ticket / escalation events',worker:'Escalation / notifications'},
 'ERP':{client:'Finance / warehouse',dns:'erp.example',cdn:'Public UI assets',api:'ERP posting API',cache:'Reference lists',db:'Invoices / ledger + outbox',files:'Private reports',queue:'Posting / report jobs',worker:'Reports / integration',external:'External accounting API'},
 'AI assistant':{client:'Chat / upload UI',dns:'knowledge.example',cdn:'Public UI assets',api:'AI orchestration API',cache:'Scoped eligible data',db:'Chats / versions + outbox',files:'Private PDF bytes',queue:'Document indexing jobs',worker:'Ingestion / parsing',index:'Vectors + chunk references',model:'Hosted model API'}
};
const locations:Record<Exclude<NodeId,'monitor'>,[number,number]>={
 client:[20,176],dns:[20,47],waf:[208,176],cdn:[396,176],lb:[584,176],api:[772,176],
 cache:[970,49],db:[970,176],files:[970,302],queue:[772,390],worker:[772,516],
 offline:[20,347],index:[970,428],model:[970,554],external:[970,428]
};
type Link={from:NodeId;to:NodeId;d:string;kind?:'lookup'|'background'|'optional'};
const edges:Link[]=[
 {from:'client',to:'dns',d:'M99 176 V111',kind:'lookup'},
 {from:'client',to:'waf',d:'M178 208 H208'},
 {from:'waf',to:'cdn',d:'M366 208 H396'},
 {from:'cdn',to:'lb',d:'M554 208 H584'},
 {from:'lb',to:'api',d:'M742 208 H772'},
 {from:'api',to:'cache',d:'M930 196 H950 V81 H970',kind:'optional'},
 {from:'api',to:'db',d:'M930 208 H970'},
 {from:'api',to:'files',d:'M930 220 H951 V334 H970',kind:'optional'},
 {from:'cdn',to:'files',d:'M475 240 V288 H960 V318 H970',kind:'optional'},
 {from:'db',to:'queue',d:'M1128 208 H1146 V373 H851 V390',kind:'background'},
 {from:'queue',to:'worker',d:'M851 454 V516',kind:'background'},
 {from:'worker',to:'db',d:'M930 528 H944 V233 H970',kind:'background'},
 {from:'worker',to:'files',d:'M930 540 H956 V350 H970',kind:'background'},
 {from:'client',to:'offline',d:'M99 240 V347',kind:'lookup'},
 {from:'api',to:'index',d:'M930 232 H960 V460 H970',kind:'optional'},
 {from:'api',to:'model',d:'M930 240 H937 V586 H970',kind:'optional'},
 {from:'worker',to:'index',d:'M930 552 H961 V478 H970',kind:'background'},
 {from:'worker',to:'model',d:'M930 565 H950 V601 H970',kind:'background'},
 {from:'worker',to:'external',d:'M930 552 H961 V460 H970',kind:'background'}
];
function ReferenceList({ids}:{ids:RefId[]}){
 return <ul className="ex-refs">{ids.map(id=>{const r=explorerRefs[id];return <li key={id}><a href={r.url} target="_blank" rel="noreferrer"><span className="ex-ref-icon" aria-hidden="true">{r.kind==='Video'?'▶':r.kind==='Course'?'▷':r.kind==='Guide'?'↗':'▤'}</span><span><small>{r.kind}</small>{r.title}</span><span aria-hidden="true">↗</span></a></li>})}</ul>
}
function wrapSubtitle(s:string):string[]{
 if(s.length<=24)return [s];
 const words=s.split(' ');const lines:string[]=[''];
 words.forEach(w=>{const last=lines.length-1;if(lines[last]&&(lines[last]+' '+w).length>24)lines.push(w);else lines[last]+=(lines[last]?' ':'')+w});
 return lines.length>2?[lines[0],lines.slice(1).join(' ')]:lines;
}
const branching:Partial<Record<NodeId,{prefix:string[];branches:[string,string][]}>>={
 waf:{prefix:['HTTPS request','Inspect HTTP rules'],branches:[['Allowed','Continue to CDN / origin'],['Blocked or challenged','Return decision to client']]},
 cdn:{prefix:['Request public image','Check nearby copy'],branches:[['Cache hit','Return fresh copy'],['Cache miss','Fetch origin → retain eligible copy → return']]},
 cache:{prefix:['API checks cache key'],branches:[['Cache hit','Use suitable cached value'],['Cache miss','Query database → store temporary copy → use value']]}
};
function ComponentFlow({id}:{id:NodeId}){
 const branch=branching[id];
 if(branch)return <div className="ex-branch-flow" aria-label="Conceptual component flow with alternatives"><div className="ex-mini-flow">{branch.prefix.map((part,i)=><React.Fragment key={part}>{i>0&&<span className="ex-flow-arrow" aria-hidden="true">→</span>}<span>{part}</span></React.Fragment>)}</div><div className="ex-branches">{branch.branches.map(([condition,outcome])=><div key={condition}><strong>{condition}</strong><span aria-hidden="true"> → </span>{outcome}</div>)}</div></div>;
 return <div className="ex-mini-flow" aria-label="Conceptual component flow">{componentLessons[id].exampleFlow.map((part,i)=><React.Fragment key={part}>{i>0&&<span className="ex-flow-arrow" aria-hidden="true">→</span>}<span>{part}</span></React.Fragment>)}</div>;
}
function Architecture({system,provider,participants,active,previous,selected,onSelect}:{system:SystemLesson;provider:number;participants:Set<NodeId>;active:NodeId;previous?:NodeId;selected:NodeId;onSelect:(id:NodeId)=>void}){
 const uid=useId().replace(/:/g,'');
 const visible=edges.filter(edge=>system.nodes.includes(edge.from)&&system.nodes.includes(edge.to));
 const nodes=system.nodes.filter((id):id is Exclude<NodeId,'monitor'>=>id!=='monitor');
 const select=(id:NodeId)=>(event:React.KeyboardEvent<SVGGElement>)=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();onSelect(id)}};
 const label=(id:NodeId)=>componentLessons[id].providers?.[provider-1]||systemSubtitles[system.name]?.[id]||nodeLabels[id][1];
 return <figure className="ex-map">
  <div className="ex-map-scroll" tabIndex={0} aria-label="Scrollable infrastructure diagram">
   <svg viewBox="0 0 1160 685" role="group" aria-label={system.name+' infrastructure map. Select a component to study it.'}>
    <defs>
      <marker id={uid+'arr'} markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0 0L6 3L0 6Z" fill="#80a7a5"/></marker>
      <marker id={uid+'hot'} markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0 0L6 3L0 6Z" fill="#f3c66a"/></marker>
    </defs>
    <rect x="192" y="12" width="376" height="254" rx="14" className="ex-region"/>
    <text x="208" y="32" className="ex-zone-label">PUBLIC EDGE · HTTPS entry</text>
    {system.nodes.includes('external')?<path d="M570 12 H1153 V400 H950 V632 H570 Z" className="ex-region"/>:system.nodes.includes('model')?<path d="M570 12 H1153 V527 H950 V632 H570 Z" className="ex-region"/>:<rect x="570" y="12" width="583" height="620" rx="14" className="ex-region"/>}
    {system.nodes.includes('external')&&<text x="970" y="419" className="ex-map-text">External dependency</text>}
    {system.nodes.includes('model')&&<text x="970" y="545" className="ex-map-text">External model provider</text>}
    <text x="584" y="32" className="ex-zone-label">APPLICATION &amp; DATA · logical cloud boundary</text>
    <text x="20" y="16" className="ex-zone-label">USER + DNS LOOKUP</text>
    <text x="110" y="144" className="ex-map-text">Address lookup</text>
    <text x="397" y="276" className="ex-map-text">Public asset origin (on miss)</text>
    <text x="772" y="365" className="ex-map-text">Outbox relay publishes</text>
    <text x="584" y="259" className="ex-map-text">Route one request to one replica</text>
    <text x="769" y="491" className="ex-map-text">Receive task</text>
    {system.nodes.includes('offline')&&<text x="110" y="300" className="ex-map-text">Local only when offline</text>}
    <g>
     {visible.map(({from,to,d,kind},i)=>{
      const highlighted=(from===previous&&to===active)||(to===previous&&from===active);
      return <path key={i} d={d} fill="none" stroke={highlighted?'#f3c66a':'#80a7a5'} strokeWidth={highlighted?2.8:1.55} strokeDasharray={kind?'5 5':undefined} opacity={highlighted?1:(participants.has(from)&&participants.has(to)?0.85:0.48)} markerEnd={'url(#'+uid+(highlighted?'hot':'arr')+')'}/>;
     })}
    </g>
    {nodes.map(id=>{
     const [x,y]=locations[id],isActive=id===active,isSelected=id===selected;
     const subtitle=label(id);
     return <g key={id} role="button" aria-label={'Study '+componentLessons[id].title} aria-pressed={isSelected} tabIndex={0} className={'ex-map-node '+(isSelected?'selected ':'')+(isActive?'current ':'')+(participants.has(id)?'participates':'')} onClick={()=>onSelect(id)} onKeyDown={select(id)}>
      <rect x={x} y={y} width="158" height="64" rx="10"/>
      <text x={x+79} y={y+23} textAnchor="middle" className="ex-node-title">{nodeLabels[id][0]}</text>
      <text x={x+79} y={y+41} textAnchor="middle" className="ex-node-sub">{wrapSubtitle(subtitle).map((line,i)=><tspan key={i} x={x+79} dy={i===0?0:12}>{line}</tspan>)}</text>
      {isActive&&<circle cx={x+149} cy={y+9} r="4" fill="#f3c66a"/>}
     </g>
    })}
    <g role="button" tabIndex={0} aria-label="Study Observability" aria-pressed={selected==='monitor'} className={'ex-map-node '+(selected==='monitor'?'selected ':'')} onClick={()=>onSelect('monitor')} onKeyDown={select('monitor')}>
     <rect x="20" y="641" width="1127" height="35" rx="7"/><text x="583" y="663" className="ex-node-title" textAnchor="middle">Observability across components · logs, metrics, traces · select to learn</text>
    </g>
   </svg>
  </div>
  <figcaption className="ex-map-caption">
   <span><i className="ex-key active-key" /> Current step</span><span><i className="ex-key participating-key"/> Participating component</span><span><i className="ex-key selected-key"/> Selected for explanation</span><span><i className="ex-key dashed-key"/> Lookup, optional dependency or background link</span>
   <p>Arrows show possible logical communications (responses are mostly omitted). Warm highlight marks the active component, not a claim that every link is used. A DNS answer is only an address lookup; it is not the path for HTTP. The outbox relay is a separate publishing process, shown as a dashed link from the database to the queue. Scroll the map horizontally on small screens.</p>
  </figcaption>
 </figure>
}
function ComponentDetail({system,id,provider}:{system:SystemLesson;id:NodeId;provider:number}){
 const info=componentLessons[id];
 return <article className="ex-component" aria-label="Component explanation">
  <div className="ex-detail-heading"><div><p className="ex-kicker">Component explained</p><h2>{info.title}</h2></div><a href={'#lesson/'+info.lesson.join('/')}>Full lesson →</a></div>
  <p className="ex-definition">{info.definition}</p>
  <div className="ex-analogy"><strong>Everyday analogy</strong><p>{info.analogy}</p></div>
  <h3>Why do we need it?</h3><p>{info.purpose}</p>
  <ComponentFlow id={id}/>
  <h3>How it works, step by step</h3><ol className="ex-steps-explain">{info.mechanics.map(m=><li key={m}>{m}</li>)}</ol>
  <div className="ex-context"><h3>In this {system.name.toLowerCase()} system</h3><p>{system.examples[id]}</p></div>
  <h3>Don't confuse it with…</h3><p>{info.boundary}</p>
  <h3>If it fails, where would you look?</h3><p>{info.failure}</p>
  {info.providers&&<details className="ex-provider-detail"><summary>Cloud service examples {provider>0?' · '+providerNames[provider]:''}</summary><p>These are examples of similar roles, not exact equivalents. Capabilities and deployment choices differ.</p><dl>{info.providers.map((value,i)=><div key={i}><dt>{providerNames[i+1]}</dt><dd>{value}</dd></div>)}</dl></details>}
  <section className="ex-component-resources" aria-label="Component reading and video"><h3>Read or watch next</h3><p className="ex-book"><strong>Book reading:</strong> {info.book}</p><ReferenceList ids={info.refs}/></section>
 </article>
}
export function SystemExplorer(){
 const [systemIndex,setSystemIndex]=useState(0),[journeyIndex,setJourneyIndex]=useState(2),[stepIndex,setStepIndex]=useState(0),[selected,setSelected]=useState<NodeId>('client'),[playing,setPlaying]=useState(false),[provider,setProvider]=useState(0),[answer,setAnswer]=useState<number|null>(null);
 const system=completeSystems[systemIndex],journey=system.journeys[journeyIndex],step=journey.steps[stepIndex],participants=new Set(journey.steps.map(s=>s.node));
 function setStep(index:number){const n=Math.max(0,Math.min(index,journey.steps.length-1));setStepIndex(n);setSelected(journey.steps[n].node)}
 function reset(nextSystem:number,nextJourney:number){setSystemIndex(nextSystem);setJourneyIndex(nextJourney);setStepIndex(0);setSelected(completeSystems[nextSystem].journeys[nextJourney].steps[0].node);setPlaying(false);setAnswer(null)}
 useEffect(()=>{
  if(!playing)return;
  if(stepIndex>=journey.steps.length-1){setPlaying(false);return}
  const timer=window.setTimeout(()=>{setStepIndex(stepIndex+1);setSelected(journey.steps[stepIndex+1].node)},6500);
  return()=>window.clearTimeout(timer);
 },[playing,stepIndex,journey]);
 function inspect(id:NodeId){setPlaying(false);setSelected(id)}
 function jump(id:string){document.getElementById(id)?.scrollIntoView?.({block:'start'});}
 return <section className="system-explorer">
  <section className="ex-foundation">
   <div><h2>Start with three parts, not ten</h2><p>An application is a group of software components that work together to accomplish something for a user. At the smallest scale, a person uses a screen, a program performs the requested operation, and a durable store remembers the result. Those programs might even run on the same rented cloud machine.</p><p><strong>Cloud</strong> simply means using computing, storage and networking provided by someone else, instead of owning every machine. The concepts remain useful with AWS, Azure, Google Cloud or your own servers.</p></div>
   <div className="ex-basics" aria-label="Small application: frontend requests backend, backend reads and writes database">
    <div><span className="ex-basic-symbol" aria-hidden="true">▤</span><strong>Client / frontend</strong><small>“Show my orders”</small></div>
    <span className="ex-basic-arrow" aria-hidden="true">⇄</span>
    <div><span className="ex-basic-symbol" aria-hidden="true">⌘</span><strong>Backend program</strong><small>Check rules and fetch data</small></div>
    <span className="ex-basic-arrow" aria-hidden="true">⇄</span>
    <div><span className="ex-basic-symbol" aria-hidden="true">▱</span><strong>Database</strong><small>Remember records</small></div>
   </div>
   <p className="ex-basics-note">We add a CDN, load balancer, queue and other parts when there is a specific problem to solve. A production architecture is not a checklist of mandatory services.</p>
  </section>
  <div className="ex-system-tabs" role="group" aria-label="Choose a system">{completeSystems.map((s,i)=><button type="button" key={s.name} aria-pressed={i===systemIndex} className={i===systemIndex?'active':''} onClick={()=>reset(i,i===0?2:0)}>{s.name}</button>)}</div>
  <div className="ex-system-overview">
   <div>
    <h2>{system.name} · understand the problem first</h2><p>{system.description}</p><p><strong>Who uses it?</strong> {system.roles}</p><button className="ex-text-button" type="button" onClick={()=>jump("ex-system-reading")}>Resources for {system.name} ↓</button>
   </div>
   <div className="ex-build"><div><h3>Start small</h3><p>{system.core}</p></div><div><h3>Why add more components?</h3><p>{system.design}</p></div></div>
   <p className="ex-important"><strong>What must not go wrong:</strong> {system.caution}</p>
  </div>
  <div className="ex-journey-header">
   <div><h2>Follow a real action through the system</h2><p>Choose an action and step through the highlighted components. Select any box to understand it independently.</p></div>
   <label>Cloud service names<select value={provider} onChange={e=>setProvider(+e.target.value)}>{providerNames.map((name,i)=><option key={name} value={i}>{name}</option>)}</select></label>
  </div>
  <div className="ex-scenarios" role="group" aria-label="Choose a real action">
    {system.journeys.map((j,i)=><button type="button" key={j.title} aria-pressed={i===journeyIndex} className={i===journeyIndex?'active':''} onClick={()=>reset(systemIndex,i)}>{j.title}</button>)}
  </div>
  <p className="ex-journey-goal"><strong>Goal:</strong> {journey.goal}</p>
  <Architecture system={system} provider={provider} participants={participants} active={step.node} previous={journey.steps[stepIndex-1]?.node} selected={selected} onSelect={inspect}/>
  <div className="ex-selected-preview"><span aria-live="polite"><strong>Selected:</strong> {componentLessons[selected].title} · {componentLessons[selected].short}</span><button className="ex-text-button" type="button" onClick={()=>jump("ex-component-detail")}>Read component explanation ↓</button></div>
  <div className="ex-playback" aria-label="Request walkthrough">
   <div className="ex-flow-progress" role="progressbar" aria-label="Journey step" aria-valuemin={1} aria-valuemax={journey.steps.length} aria-valuenow={stepIndex+1}><div style={{width:((stepIndex+1)/journey.steps.length*100)+'%'}}/></div>
   <div className="ex-step-current" aria-live={playing?'off':'polite'}>
    <p className="ex-kicker">Step {stepIndex+1} of {journey.steps.length} · {step.phase}</p><h3>{step.title}</h3><p>{step.detail}</p>
    {stepIndex===journey.steps.length-1&&<p><strong>Result:</strong> {journey.outcome}</p>}
   </div>
   <div className="ex-controls">
    <button type="button" onClick={()=>{setPlaying(false);setStep(0)}}>↺ Restart</button>
    <button type="button" disabled={stepIndex===0} onClick={()=>{setPlaying(false);setStep(stepIndex-1)}}>← Previous</button>
    <button className="primary" type="button" disabled={stepIndex===journey.steps.length-1} onClick={()=>{setPlaying(false);setStep(stepIndex+1)}}>Next step →</button>
    <button type="button" onClick={()=>{if(stepIndex===journey.steps.length-1){setStep(0);setPlaying(true)}else setPlaying(!playing)}}>{playing?'Pause flow':'▶ Play flow'}</button>
   </div>
   <details className="ex-timeline"><summary>See the whole flow ({journey.steps.length} steps)</summary><ol>{journey.steps.map((s,i)=><li key={i}><button type="button" className={stepIndex===i?'active':''} onClick={()=>{setPlaying(false);setStep(i)}} aria-current={stepIndex===i?'step':undefined}><strong>{s.title}</strong><small>{s.phase} · {s.detail}</small></button></li>)}</ol><p><strong>Result:</strong> {journey.outcome}</p></details>
  </div>
  <section className="ex-inspector" id="ex-component-detail">
   <div className="ex-inspect-bar"><label htmlFor="ex-selected-node">Choose a component to study</label><select id="ex-selected-node" value={selected} onChange={e=>inspect(e.target.value as NodeId)}>{system.nodes.map(id=><option key={id} value={id}>{componentLessons[id].title}</option>)}</select></div>
   <ComponentDetail system={system} id={selected} provider={provider}/>
  </section>
  <section className="ex-knowledge">
   <h2>Check you understood the system</h2><p>{system.check.q}</p>
   <div>{system.check.options.map((option,i)=><button key={option} type="button" aria-pressed={answer===i} className={answer===i?(i===system.check.correct?'correct':'wrong'):''} onClick={()=>setAnswer(i)}>{option}</button>)}</div>
   {answer!==null&&<p role="status"><strong>{answer===system.check.correct?'Correct.':'Not quite.'}</strong> {system.check.why}</p>}
   <details><summary>Try explaining it aloud</summary><p>Pick one action. Explain what data enters the system, which services the request actually needs, what is stored durably, what happens after the response, and how you would investigate a failure. Compare your explanation with the timeline above.</p></details>
  </section>
  <section className="ex-system-resources" id="ex-system-reading">
   <h2>Resources for this system</h2><p><strong>Book reading:</strong> {system.book}.</p><p>Read the beginner guides first, then consult the official implementation documentation. Videos are optional; their listings were verified, not watched in full.</p>
   <ReferenceList ids={system.refIds}/>
  </section>
  <details className="ex-other"><summary>Architecture assumptions and further learning</summary><p>This is an illustrative possible design, not a claim that any specific company uses these components. The DNS service can be external; the edge can be at a different location from the application. WAF and CDN are separate roles, not necessarily separate machines: they can be integrated in the same service and their precise order depends on configuration. The load balancer, API copies, storage and managed services may have different network placements depending on provider. The ERP integration and hosted AI model are drawn outside the application boundary in these examples; other designs may host them internally. Keep databases, queues and private objects access-controlled, authenticate and authorize in backend code, encrypt traffic as appropriate, and choose redundancy based on requirements. Real deployments also need backups, monitoring and recovery. The map deliberately omits some internal calls, network links and responses.</p><p>The optional system-wide contextual AI tutor is still planned. The explanations, journeys and reference links above work without an AI API key.</p></details>
 </section>
}

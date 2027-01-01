import React,{useEffect,useId,useState} from 'react';
import {visualStories,type Scene,type Kind,type Edge,type Node} from './visual-lessons';
import {getStudyResources,syllabus} from './syllabus';
import {teachingStories} from './visual-narration';
import {useLessonNarration} from './useLessonNarration';
const edgeColors:Record<NonNullable<Edge['kind']>,string>={request:'#f5ad66',response:'#82e1c4',event:'#c4b5fd',lookup:'#9bc7fb',failed:'#ff8e88'};
const colors:Record<Kind,string>={person:'#f5ad66',device:'#9bc7fb',server:'#8ee8d0',database:'#c4b5fd',dns:'#f5d490',router:'#f5ad66',shield:'#9fe5c4',cache:'#f5d490',queue:'#c4b5fd',worker:'#9bc7fb',file:'#9bc7fb',cloud:'#9bc7fb',model:'#c4b5fd',search:'#f5d490'};
function Symbol({kind}:{kind:Kind}){const shapes:Record<Kind,React.ReactNode>={
 person:<><circle cx="16" cy="8" r="5"/><path d="M5 29v-7a11 11 0 0 1 22 0v7M11 29v-6m10 6v-6"/></>,
 device:<><rect x="3" y="4" width="26" height="19" rx="3"/><path d="M1 27h30M16 23v4"/></>,
 server:<><rect x="3" y="3" width="26" height="11" rx="3"/><rect x="3" y="18" width="26" height="11" rx="3"/><path d="M9 8h1m-1 15h1m6-15h8m-8 15h8"/></>,
 database:<><ellipse cx="16" cy="6" rx="12" ry="5"/><path d="M4 6v20c0 7 24 7 24 0V6M4 16c0 7 24 7 24 0"/></>,
 dns:<><circle cx="16" cy="16" r="13"/><ellipse cx="16" cy="16" rx="6" ry="13"/><path d="M3 16h26"/></>,
 router:<><circle cx="16" cy="16" r="4"/><path d="M16 12V3m-4 4 4-4 4 4M20 16h10m-4-4 4 4-4 4M16 20v9m-4-4 4 4 4-4M12 16H2m4-4-4 4 4 4"/></>,
 shield:<><path d="M16 2 28 7v9c0 7-6 12-12 15C10 28 4 23 4 16V7z"/><path d="m10 16 4 4 8-9"/></>,
 cache:<><path d="M8 3h16l-8 12h10L9 30l4-13H5z"/></>,
 queue:<><rect x="2" y="9" width="8" height="15" rx="2"/><rect x="12" y="9" width="8" height="15" rx="2"/><rect x="22" y="9" width="8" height="15" rx="2"/><path d="M3 4h26m-4-3 4 3-4 3"/></>,
 worker:<><circle cx="16" cy="16" r="6"/><path d="m13 2 6 0 1 5 5 2 4-2 3 6-4 3 0 3 4 3-3 6-5-2-4 2-1 4h-6l-1-4-4-2-5 2-3-6 4-3v-3l-4-3 3-6 4 2 5-2z" transform="translate(2 2) scale(.875)"/></>,
 file:<><path d="M7 2h13l6 7v21H7zM20 2v8h6M12 16h9m-9 5h9"/></>,
 cloud:<path d="M8 25a7 7 0 0 1-2-14 10 10 0 0 1 19-1 8 8 0 0 1-1 15z"/>,
 model:<><circle cx="8" cy="7" r="4"/><circle cx="24" cy="7" r="4"/><circle cx="16" cy="17" r="4"/><circle cx="8" cy="27" r="4"/><circle cx="24" cy="27" r="4"/><path d="m11 10 3 4m7-4-3 4m-4 6-3 4m7-4 3 4"/></>,
 search:<><circle cx="13" cy="13" r="9"/><path d="m20 20 9 9M9 13h8m-4-4v8"/></>
};return <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{shapes[kind]}</g>}
const wrap=(str:string,limit:number)=>{const lines:string[]=[];let line='';for(const word of str.split(' ')){if(line&&line.length+word.length+1>limit){lines.push(line);line=word}else line+=(line?' ':'')+word}if(line)lines.push(line);return lines};
const componentGuide:Record<Kind,string>={
 person:'A human with a task to complete. The system should help that person accomplish the task without needing to know which server is running.',
 device:'The client is the browser, mobile app or other program acting for a user. It displays information and makes requests. It should not be trusted to enforce backend access rules.',
 server:'A server is a program that listens for requests and performs work. An API server checks the request, applies business rules and returns a result. A server may run on a laptop, virtual machine or container.',
 database:'A database organizes persistent records so a program can read and change them. It can enforce rules such as unique IDs and transactions; it is not the same as the running server’s temporary memory.',
 dns:'DNS (Domain Name System) helps translate a human-readable hostname into records, such as IP addresses. A resolver may reuse an unexpired answer; it does not carry the web request itself.',
 router:'This represents a traffic-routing component. A network router forwards IP packets; a load balancer or reverse proxy directs traffic at another layer. Check the stage description to see which role applies.',
 shield:'A security boundary or protective service. A WAF filters web requests, while TLS protects data in transit. Neither replaces checking the user’s permissions inside the application.',
 cache:'A cache keeps a reusable copy so later requests can avoid doing the same work. A CDN can cache public assets close to users; a backend cache can reuse query results. Decide when the copy becomes stale.',
 queue:'A queue keeps messages until a consumer can process them. It lets the sender continue without waiting for slow work. Messages can be delivered again, so consumers should handle retries safely.',
 worker:'A worker is a running program that performs tasks, often in the background. It retrieves a job or message, executes code, reports the result and handles failures or retries.',
 file:'A file or object is a collection of bytes, or a representation of data in this scene. Durable object storage keeps bytes such as images or PDFs; the database can retain associated metadata and access rules.',
 cloud:'This is an external network, endpoint or managed infrastructure boundary, not a single universal cloud product. Follow the specific label and traffic direction to understand its role.',
 model:'A trained AI model processes input into an output. An embedding model produces a numeric representation; a language model generates text. An application still needs evidence, permissions and evaluation.',
 search:'A search index is organized to retrieve relevant records or passages without scanning everything. Vector similarity, keywords and metadata filters can work together. An index is not automatically the authoritative source.'
};
function Diagram({scene,motion,nodeDescriptions}:{scene:Scene;motion:boolean;nodeDescriptions?:Record<string,string>}){
 const uid=useId().replace(/[^a-zA-Z0-9]/g,'');const [time,setTime]=useState(0);const [selected,setSelected]=useState<string|null>(null);
 useEffect(()=>{if(!motion)return;const t=setInterval(()=>setTime(v=>v+40),40);return()=>clearInterval(t)},[motion]);
 const W=840,H=scene.rows.length>1?350:270,BW=158,BH=110;
 const nodes=scene.rows.flatMap((row,ri)=>row.map((n,i)=>({...n,x:row.length===1?W/2:(W-Math.min(W-210,(row.length-1)*265))/2+i*Math.min(W-210,(row.length-1)*265)/(row.length-1),y:scene.rows.length===1?135:85+ri*(180/Math.max(1,scene.rows.length-1))})));
 const byId=new Map(nodes.map(n=>[n.id,n]));const inspected=selected?byId.get(selected):undefined;
 const links=scene.edges.flatMap((edge,i)=>{const a=byId.get(edge.from),b=byId.get(edge.to);if(!a||!b||a.id===b.id)return [];const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);const ex=Math.min((BW/2+5)/Math.max(Math.abs(dx),.001),(BH/2+5)/Math.max(Math.abs(dy),.001));const start={x:a.x+dx*ex,y:a.y+dy*ex},end={x:b.x-dx*ex,y:b.y-dy*ex};const related=scene.edges.filter(x=>(x.from===edge.from&&x.to===edge.to)||(x.from===edge.to&&x.to===edge.from));const j=related.indexOf(edge);const offset=(j-(related.length-1)/2)*23*(a.id<b.id?1:-1);const crossesNode=Math.abs(dy)<1&&nodes.some(n=>n.id!==a.id&&n.id!==b.id&&Math.abs(n.y-a.y)<1&&n.x>Math.min(a.x,b.x)&&n.x<Math.max(a.x,b.x));const bend=crossesNode?(a.y<120?155:-155):0;const control={x:(start.x+end.x)/2-dy/len*offset,y:(start.y+end.y)/2+dx/len*offset+bend};return [{edge,i,start,end,control,a,b,color:edgeColors[edge.kind||'request']}]});
 const moving=links.filter(l=>l.edge.moving!==false);const active=moving.length?moving[Math.floor(time/1600)%moving.length]:undefined;const progress=Math.min((time%1600)/1250,1)*(active?.edge.kind==='failed'?.58:1);
 const pos=active?{x:(1-progress)**2*active.start.x+2*(1-progress)*progress*active.control.x+progress**2*active.end.x,y:(1-progress)**2*active.start.y+2*(1-progress)*progress*active.control.y+progress**2*active.end.y}:null;
 const status=(n:Node)=>n.state==='bad'?'#ff8e88':n.state==='warn'?'#f5d490':n.state==='ok'?'#82e1c4':colors[n.kind];
 return <div className="studio-diagram"><div className="studio-canvas-scroll"><svg viewBox={'0 0 '+W+' '+H} role="group" aria-label={scene.title+': '+nodes.map(n=>n.name+' ('+n.detail+')').join('; ')}><defs><pattern id={uid+'grid'} width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#709e9a" opacity=".22"/></pattern>{Object.entries(edgeColors).map(([k,c])=><marker key={k} id={uid+k} markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 6 3 0 6z" fill={c}/></marker>)}</defs><rect width={W} height={H} fill={'url(#'+uid+'grid)'}/>{links.map(l=><path key={l.i} d={'M '+l.start.x+' '+l.start.y+' Q '+l.control.x+' '+l.control.y+' '+l.end.x+' '+l.end.y} fill="none" stroke={l.color} strokeWidth={active?.i===l.i?3:1.6} opacity={active?.i===l.i?1:.6} strokeDasharray={l.edge.kind==='lookup'||l.edge.kind==='event'?'5 5':undefined} markerEnd={'url(#'+uid+(l.edge.kind||'request')+')'}/>)}{nodes.map(n=><g className="studio-diagram-node" key={n.id} role="button" tabIndex={0} aria-label={'Explore '+n.name} aria-pressed={selected===n.id} onClick={()=>setSelected(selected===n.id?null:n.id)} onKeyDown={event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();setSelected(selected===n.id?null:n.id)}}} transform={'translate('+(n.x-BW/2)+' '+(n.y-BH/2)+')'}><rect width={BW} height={BH} rx="13" fill="#143a44" stroke={status(n)} strokeOpacity=".8" strokeWidth={selected===n.id?3:n.state?2:1.2}/><g transform={'translate('+(BW/2-16)+' 10)'} color={status(n)}><Symbol kind={n.kind}/></g>{wrap(n.name,19).map((line,i)=><text key={i} x={BW/2} y={57+i*15} fill="#f3f6f1" textAnchor="middle" fontSize="13" fontWeight="650">{line}</text>)}{wrap(n.detail,23).slice(0,2).map((line,i)=><text key={i} x={BW/2} y={87+i*12} fill="#bbd5d3" textAnchor="middle" fontSize="10.6">{line}</text>)}</g>)}{active&&pos&&<g><circle cx={pos.x} cy={pos.y} r="10" fill={active.color} opacity=".22"/><circle cx={pos.x} cy={pos.y} r="5" fill={active.color} stroke="#102b32" strokeWidth="1.5"/></g>}</svg></div><p className="studio-inspect-hint">Select a component to understand its role.</p>{inspected&&<div className="studio-inspect"><strong>{inspected.name} · {inspected.detail}</strong><p>{nodeDescriptions?.[inspected.id]||componentGuide[inspected.kind]}</p>{!nodeDescriptions?.[inspected.id]&&<p><strong>In this incident:</strong> {scene.explanation}</p>}<button onClick={()=>setSelected(null)}>Close explanation</button></div>}<div className="studio-flow-status"><span className="studio-flow-dot" style={{background:active?.color||'#9bc7fb'}}/>{active?<><strong>{active.a.name} → {active.b.name}</strong><span>{active.edge.label||active.edge.kind}</span></>:<span>System state · observe the components</span>}</div><div className="studio-legend">{Object.entries(edgeColors).filter(([k])=>scene.edges.some(e=>(e.kind||'request')===k)).map(([k,c])=><span key={k}><i style={{background:c}}/>{k==='event'?'Background event':k==='lookup'?'Lookup':k}</span>)}</div></div>
}
const stageReading:Record<string,[string,string]>={
 '0/1:Response':['MDN — HTTP 302 Found redirect','https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/302'],
 '0/2:Address':['RFC 9110 — HTTP and HTTPS default ports','https://www.rfc-editor.org/rfc/rfc9110.html#section-4.2.2'],
 '0/0:Background':['Transactional outbox pattern','https://microservices.io/patterns/data/transactional-outbox.html'],
 '0/2:Packets':['MDN — How the web works','https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works'],
 '0/3:TCP handshake':['TCP specification (RFC 9293)','https://datatracker.ietf.org/doc/html/rfc9293'],
 '0/3:Lost data':['TCP specification — sequence numbers','https://datatracker.ietf.org/doc/html/rfc9293#section-3.4'],
 '0/3:HTTP request':['MDN — HTTP overview','https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview'],
 '0/4:Edge security':['Cloudflare — What is a WAF?','https://www.cloudflare.com/learning/ddos/glossary/web-application-firewall-waf/'],
 '0/4:CDN hit':['Cloudflare — CDN and cache behavior','https://www.cloudflare.com/learning/cdn/common-cdn-issues/'],
 '0/4:CDN miss':['Cloudflare — CDN and cache behavior','https://www.cloudflare.com/learning/cdn/common-cdn-issues/'],
 '4/3:Miss':['Microsoft — Cache-aside pattern','https://learn.microsoft.com/azure/architecture/patterns/cache-aside'],
 '4/3:Hit':['Microsoft — Cache-aside pattern','https://learn.microsoft.com/azure/architecture/patterns/cache-aside'],
 '10/0:Embed':['OpenAI — Retrieval guide','https://developers.openai.com/api/docs/guides/retrieval'],
 '10/0:Question':['OpenAI — Retrieval guide','https://developers.openai.com/api/docs/guides/retrieval']
};

type Narrator=ReturnType<typeof useLessonNarration>;
function NarrationControls({id,label,parts,narrator,onStart}:{id:string;label:string;parts:string[];narrator:Narrator;onStart:()=>void}){
 if(!narrator.available)return <p className="studio-audio-unavailable">Spoken narration is unavailable in this browser. The full explanation is below.</p>;
 const active=narrator.active===id;
 return <div className="studio-audio">
  {active?<><button aria-label={narrator.paused?'Resume narration':'Pause narration'} onClick={narrator.togglePause}>{narrator.paused?'▶ Resume':'Ⅱ Pause'}</button><button onClick={narrator.stop}>■ Stop narration</button><span role="status">{narrator.paused?'Narration paused':'Reading explanation'}</span></>:<button className="studio-listen" onClick={()=>{onStart();narrator.speak(id,parts)}}>▶ {label}</button>}
 </div>;
}
export function VisualLessonStudio({week,day}:{week:number;day:number}){
 const key=week+'/'+day,story=visualStories[key],teaching=teachingStories[key];
 const [step,setStep]=useState(0),[choice,setChoice]=useState<number|null>(null),[incident,setIncident]=useState(false),[playing,setPlaying]=useState(false),[motion,setMotion]=useState(()=>!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches),[replay,setReplay]=useState(0),[overviewOpen,setOverviewOpen]=useState(true);
 const narrator=useLessonNarration();
 const scene=incident?(choice===null?story.challenge.initial:story.challenge.choices[choice].result):story.scenes[step],lesson=incident?undefined:teaching?.stages[scene.name],last=step===story.scenes.length-1;
 const stageTranscript=lesson?[scene.title,lesson.setup,...lesson.steps,lesson.reason]:[scene.title,scene.explanation,scene.takeaway,...(incident&&choice===null?[story.challenge.question]:[])];
 const overviewTranscript=teaching?[teaching.problem,teaching.outcome,'Our journey: '+teaching.journey.join('. ')]:[story.intro];
 function focusStage(){requestAnimationFrame(()=>document.getElementById('studio-stage-start')?.scrollIntoView?.({block:'start'}))}
 function jump(i:number){narrator.stop();setStep(i);setReplay(x=>x+1);setPlaying(false);setOverviewOpen(false);focusStage()}
 function showIncident(){narrator.stop();setIncident(true);setPlaying(false);setChoice(null);setOverviewOpen(false);focusStage()}
 function returnToStory(){narrator.stop();setIncident(false);setPlaying(false)}
 useEffect(()=>{
  if(!playing||incident||narrator.active)return;
  if(last){setPlaying(false);return}
  // Allow enough time to read the new, fuller transcript at a modest pace.
  const words=stageTranscript.join(' ').split(/\s+/).length;
  const t=setTimeout(()=>{setStep(i=>i+1);setReplay(x=>x+1);setOverviewOpen(false)},Math.max(12000,words*340));
  return()=>clearTimeout(t)
 },[playing,step,incident,last,narrator.active,scene.name]);
 const references=getStudyResources(week,day),reading=incident?undefined:stageReading[key+':'+scene.name];
 return <section className="visual-studio" aria-label="Visual lesson">
  {teaching?<section className="studio-opening">
   <button className="studio-opening-toggle" aria-expanded={overviewOpen} aria-controls="studio-lesson-overview" onClick={()=>{if(overviewOpen&&narrator.active==='overview')narrator.stop();setOverviewOpen(v=>!v)}}>
    <span>Start with the real-world problem</span><span>{overviewOpen?'−':'+'}</span>
   </button>
   {overviewOpen&&<div id="studio-lesson-overview" className="studio-opening-content">
    <p>{teaching.problem}</p>
    <p className="studio-opening-outcome"><strong>What we will learn:</strong> {teaching.outcome}</p>
    <ol className="studio-journey" aria-label="Lesson journey">{teaching.journey.map((part,i)=><li key={part}><span>{i+1}</span>{part}</li>)}</ol>
    <NarrationControls id="overview" label="Listen to the story" parts={overviewTranscript} narrator={narrator} onStart={()=>setPlaying(false)}/>
   </div>}
  </section>:<p className="studio-intro">{story.intro}</p>}
  {narrator.error&&<p className="studio-audio-error" role="status">{narrator.error}</p>}
  <div id="studio-stage-start" className="studio-mode">
   <button aria-pressed={!incident} onClick={returnToStory}>Guided walkthrough</button>
   <button aria-pressed={incident} onClick={showIncident}>Try an incident</button>
   <span aria-live="polite">{incident?'Interactive decision exercise':(step+1)+' / '+story.scenes.length+' stages'}</span>
  </div>
  <div className="studio-stage">
   <div className="studio-board">
    <div className="studio-board-head">
     <div className="studio-metrics">{scene.metrics?.length?scene.metrics.map(([label,value])=><div key={label}><small>{label}</small><strong>{value}</strong></div>):<span>Architecture view</span>}</div>
     <div className="studio-motion"><button onClick={()=>setReplay(x=>x+1)}>↻ Replay</button><button aria-pressed={!motion} onClick={()=>setMotion(v=>!v)}>{motion?'Pause motion':'Resume motion'}</button></div>
    </div>
    {!!scene.metrics?.length&&<p className="studio-metric-note">Illustrative values · not measured benchmarks</p>}
    <Diagram key={replay+'-'+incident+'-'+choice} scene={scene} motion={motion} nodeDescriptions={lesson?.nodes}/>
    <details className="studio-connections"><summary>Read the diagram</summary>
     {scene.rows.flat().map(n=><p key={n.id}><strong>{n.name}:</strong> {n.detail}{lesson?.nodes[n.id]&&<> — {lesson.nodes[n.id]}</>}</p>)}
     {scene.edges.map((e,i)=><p key={i}>{scene.rows.flat().find(n=>n.id===e.from)?.name} → {scene.rows.flat().find(n=>n.id===e.to)?.name}: {e.label} ({e.kind||'request'})</p>)}
    </details>
   </div>
   <div className="studio-narration">
    <div className="studio-kicker">{incident?'Debugging challenge':'Stage '+(step+1)}</div>
    <h2>{scene.title}</h2>
    <p>{lesson?.setup||scene.explanation}</p>
    <NarrationControls id="stage" label={incident?'Listen to this incident':'Listen to this stage'} parts={stageTranscript} narrator={narrator} onStart={()=>setPlaying(false)}/>
    <div className="studio-key"><small>Remember this</small><p>{scene.takeaway}</p></div>
    {lesson&&<button className="studio-jump-explanation" onClick={()=>document.getElementById('studio-stage-walkthrough')?.scrollIntoView?.({block:'start'})}>Read how it works ↓</button>}
    {reading&&<a className="studio-stage-reference" href={reading[1]} target="_blank" rel="noreferrer">↗ {reading[0]}</a>}
    {incident?<div className="studio-incident">
     <h3>{story.challenge.question}</h3>
     {story.challenge.choices.map((c,i)=><button key={i} aria-pressed={choice===i} onClick={()=>{narrator.stop();setChoice(i);setReplay(x=>x+1)}}>{c.label}</button>)}
     {choice!==null&&<p className={story.challenge.choices[choice].correct?'studio-feedback good':'studio-feedback retry'} role="status">{story.challenge.choices[choice].correct?'Good first move.':'Not the best first move.'} Compare the changed system and explanation above.</p>}
     <button onClick={()=>{narrator.stop();setChoice(null);setReplay(x=>x+1)}}>Reset incident</button>
    </div>:!lesson&&<div className="studio-stage-actions"><button disabled={step===0} onClick={()=>jump(step-1)}>← Back</button><button className="primary" onClick={()=>last?showIncident():jump(step+1)}>{last?'Try incident →':'Next stage →'}</button></div>}
   </div>
   {lesson&&<section id="studio-stage-walkthrough" className="studio-walkthrough" aria-label="Step by step explanation">
    <div className="studio-walkthrough-content">
     <h3>What is happening?</h3>
     <ol>{lesson.steps.map((item,i)=><li key={i}><span aria-hidden="true">{i+1}</span><p>{item}</p></li>)}</ol>
     <div className="studio-reason"><strong>Why do we do it this way?</strong><p>{lesson.reason}</p></div>
    </div>
    <div className="studio-stage-actions"><button disabled={step===0} onClick={()=>jump(step-1)}>← Back</button><button className="primary" onClick={()=>last?showIncident():jump(step+1)}>{last?'Try incident →':'Next stage →'}</button></div>
   </section>}
  </div>
  {!incident&&<div className="studio-timeline">
   <div className="studio-track-head"><span>Follow the story</span><button aria-pressed={playing} onClick={()=>{if(playing)setPlaying(false);else{narrator.stop();if(last){setStep(0);setReplay(x=>x+1)}setOverviewOpen(false);setPlaying(true)}}}>{playing?'Ⅱ Pause lesson':'▶ Play lesson'}</button></div>
   <div className="studio-steps">{story.scenes.map((s,i)=><button key={i} aria-current={i===step?'step':undefined} onClick={()=>jump(i)}><span>{i<step?'✓':i+1}</span><small>{s.name}</small></button>)}</div>
  </div>}
  <div className="studio-after">
   <details><summary>Review the key ideas</summary><ol>{story.scenes.map((s,i)=><li key={i}><button onClick={()=>{setIncident(false);jump(i);document.getElementById('studio-learn')?.scrollIntoView?.({block:'start'})}}>{s.name}</button> — {s.takeaway}</li>)}</ol></details>
   <div className="studio-ref"><h3>References for this lesson</h3>{references.slice(0,3).map(([type,title,url])=><a key={url} href={url} target="_blank" rel="noreferrer">{type==='Video'?'▶':'↗'} {title}</a>)}<p>{syllabus[week][day].books}</p><button onClick={()=>document.getElementById('studio-resources')?.scrollIntoView?.({block:'start'})}>All resources ↓</button></div>
  </div>
 </section>;
}

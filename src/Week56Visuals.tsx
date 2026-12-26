import React,{useId,useState} from 'react';

export function LoadBalancingSimulation(){
  const [healthy,setHealthy]=useState([true,true,true]);
  const [state,setState]=useState({next:0,counts:[0,0,0],rejected:0,last:'Send a request to begin.'});
  function send(n:number){
    setState(prev=>{
      const counts=[...prev.counts];let next=prev.next,rejected=prev.rejected,last=prev.last;
      for(let i=0;i<n;i++){
        const eligible=Array.from({length:3},(_,j)=>(next+j)%3).find(j=>healthy[j]);
        if(eligible===undefined){rejected++;last='No eligible backend: request rejected (e.g. 503).';continue}
        counts[eligible]++;next=(eligible+1)%3;last='Request routed to API '+(eligible+1)+'.';
      }
      return {counts,next,rejected,last};
    });
  }
  return <section className="learning-demo"><h2>Try it: health-aware round robin</h2><p>Toggle target health, then send requests. This counts new requests, not actual in-flight connections or capacity.</p>
    <div className="flow"><div className="node">Client</div><span className="arrow">→</span><div className="node active">Load balancer</div><span className="arrow">→</span><div className="node">Eligible targets</div></div>
    <div className="simulation-targets">{healthy.map((h,i)=><div className="simulation-target" key={i}><label><input type="checkbox" checked={h} onChange={e=>setHealthy(old=>old.map((x,j)=>j===i?e.target.checked:x))}/> API {i+1} {h?'healthy':'unhealthy'}</label><strong>{state.counts[i]} served</strong></div>)}</div>
    <p>Rejected: {state.rejected}</p><div className="actions"><button onClick={()=>send(1)}>Send 1 request</button><button onClick={()=>send(6)}>Send 6 requests</button><button onClick={()=>{setHealthy([true,true,true]);setState({next:0,counts:[0,0,0],rejected:0,last:'Send a request to begin.'})}}>Reset</button></div><p role="status">{state.last}</p>
  </section>
}

export function CacheSimulation(){
  const [state,setState]=useState({time:0,source:1,entry:null as null|{value:number,expires:number},hits:0,misses:0,last:'Cache is empty.'});
  const [ttl,setTtl]=useState(5);
  const [invalidate,setInvalidate]=useState(false);
  const fresh=state.entry!==null&&state.time<state.entry.expires;
  function read(){
    setState(s=>{
      if(s.entry&&s.time<s.entry.expires)return {...s,hits:s.hits+1,last:'HIT: returned version '+s.entry.value+(s.entry.value!==s.source?' (stale).':'.')};
      return {...s,misses:s.misses+1,entry:{value:s.source,expires:s.time+ttl},last:'MISS: loaded version '+s.source+' from source.'};
    });
  }
  return <section className="learning-demo"><h2>Try it: cache-aside freshness</h2><p>Read, update the authoritative description, then read again. Use time or invalidation to clear stale entries. The simplified model has no concurrent fill races.</p>
    <div className="row"><label>TTL for next refill <select value={ttl} onChange={e=>setTtl(+e.target.value)}><option value={5}>5 s</option><option value={20}>20 s</option></select></label><label><input type="checkbox" checked={invalidate} onChange={e=>setInvalidate(e.target.checked)}/> Invalidate on source write</label></div>
    <div className="flow"><div className="node">API<br/>t={state.time}s</div><span className="arrow">→</span><div className={'node '+(fresh?'active':'')}>Cache<br/>{fresh?'v'+state.entry!.value+' · expires '+state.entry!.expires+'s':'Empty / expired'}</div><span className="arrow">→</span><div className="node">Source v{state.source}</div></div>
    <p>Hits: {state.hits} · Misses/source reads: {state.misses}</p>
    <div className="actions"><button onClick={read}>Read product</button><button onClick={()=>setState(s=>({...s,source:s.source+1,entry:invalidate?null:s.entry,last:'Source committed version '+(s.source+1)+(invalidate?'; cache invalidated.':'; cache not invalidated.')}))}>Update source</button><button onClick={()=>setState(s=>({...s,time:s.time+5,last:'Time advanced 5 seconds; read again.'}))}>+ 5 seconds</button><button onClick={()=>setState(s=>({...s,entry:null,last:'Cache invalidated.'}))}>Invalidate now</button><button onClick={()=>setState({time:0,source:1,entry:null,hits:0,misses:0,last:'Cache is empty.'})}>Reset</button></div>
    <p role="status">{state.last}</p>
  </section>
}

type Mode='fixed'|'sliding'|'token';
const emptyLimiter=()=>({time:0,window:0,count:0,acceptedTimes:[] as number[],tokens:5,accepted:0,rejected:0,last:'Choose a burst.'});
export function RateLimitSimulation(){
  const [mode,setMode]=useState<Mode>('fixed');
  const [s,setS]=useState(emptyLimiter);
  function send(n:number){
    setS(prev=>{
      let p={...prev,acceptedTimes:prev.acceptedTimes.filter(t=>t>prev.time-10)};
      const window=Math.floor(p.time/10);if(window!==p.window){p.window=window;p.count=0}
      let accepted=0;
      for(let i=0;i<n;i++){
        const ok=mode==='token'?p.tokens>=1:mode==='fixed'?p.count<5:p.acceptedTimes.length<5;
        if(ok){accepted++;if(mode==='token')p.tokens--;else if(mode==='fixed')p.count++;else p.acceptedTimes.push(p.time)}
      }
      p.accepted+=accepted;p.rejected+=n-accepted;p.last='At t='+p.time+'s: '+accepted+'/'+n+' admitted, '+(n-accepted)+' rejected.';
      return p;
    });
  }
  function advance(n:number){setS(p=>({...p,time:p.time+n,tokens:Math.min(5,p.tokens+n),last:'Time advanced by '+n+'s.'}))}
  const available=mode==='token'?s.tokens:mode==='fixed'?(Math.floor(s.time/10)===s.window?5-s.count:5):5-s.acceptedTimes.filter(t=>t>s.time-10).length;
  return <section className="learning-demo"><h2>Try it: compare traffic limit algorithms</h2><p>Fixed/sliding allow 5 requests per 10 s; token bucket allows burst capacity 5 and refills 1/s (different average rate chosen deliberately for this example). All requests in a burst share its timestamp.</p>
    <label>Algorithm <select value={mode} onChange={e=>{setMode(e.target.value as Mode);setS(emptyLimiter())}}><option value="fixed">Fixed window</option><option value="sliding">Exact sliding log</option><option value="token">Token bucket</option></select></label>
    <div className="flow"><div className="node">Client<br/>t={s.time}s</div><span className="arrow">→</span><div className="node active">{available} available<br/>{mode==='token'?'tokens':'requests'}</div><span className="arrow">→</span><div className="node">Admitted {s.accepted}<br/>Rejected {s.rejected}</div></div>
    <div className="actions"><button onClick={()=>send(5)}>Send 5 requests</button><button onClick={()=>send(10)}>Send 10 requests</button><button onClick={()=>advance(1)}>+ 1 s</button><button onClick={()=>advance(3)}>+ 3 s</button><button onClick={()=>advance(9)}>+ 9 s</button><button onClick={()=>setS(emptyLimiter())}>Reset</button></div>
    <p>{mode==='fixed'?'Try +9 s, send 5, +1 s, send 5.':mode==='sliding'?'Try the same boundary burst; the last 10 seconds are counted.':'Send 10, advance 3 s, send 5.'}</p><p role="status">{s.last}</p>
  </section>
}

export function OfflineSimulation(){
  const initial=()=>({online:false,server:'open',version:7,draft:false,base:7,applied:false,confirmed:false,conflict:false,last:'Technician has job v7 cached locally.'});
  const [s,setS]=useState(initial);
  function sync(drop:boolean){
    setS(p=>{
      if(!p.online||!p.draft||p.confirmed||p.conflict)return p;
      if(p.applied)return {...p,confirmed:true,last:'Retry: server returns stored outcome v'+p.version+'. No second mutation.'};
      if(p.base!==p.version)return {...p,conflict:true,last:'Version conflict: server kept its newer assignment. Retain the local draft for review.'};
      return {...p,server:'closed',version:p.version+1,applied:true,confirmed:!drop,last:drop?'Server committed v8; acknowledgement lost. Local change still pending.':'Server committed and acknowledged v8.'};
    });
  }
  return <section className="learning-demo"><h2>Try it: offline update and lost response</h2><p>One work order, one stable local operation ID. Create a draft, optionally let the dispatcher reassign, reconnect and sync. This is a conceptual model with simplified business rules.</p>
    <label><input type="checkbox" checked={s.online} onChange={e=>setS(p=>({...p,online:e.target.checked,last:e.target.checked?'Connection restored; sync pending operation.':'Device is offline.'}))}/> Technician online</label>
    <div className="flow"><div className="node">Technician<br/>{s.online?'Online':'Offline'}</div><span className="arrow">→</span><div className="node active">Local outbox<br/>{s.confirmed?'Confirmed':s.conflict?'Conflict':s.draft?'Pending · v'+s.base:'Empty'}</div><span className="arrow">→</span><div className="node">Server v{s.version}<br/>{s.server}</div></div>
    <div className="actions"><button disabled={s.draft||s.version!==7} onClick={()=>setS(p=>({...p,draft:true,last:'Completion op-1 drafted at version 7; not server-confirmed.'}))}>Draft completion</button><button disabled={s.version!==7} onClick={()=>setS(p=>({...p,server:'reassigned',version:8,last:'Dispatcher changed authoritative assignment to v8.'}))}>Dispatcher reassigns</button><button disabled={!s.online||!s.draft||s.applied||s.conflict} onClick={()=>sync(true)}>Sync · lose acknowledgement</button><button disabled={!s.online||!s.draft||s.confirmed||s.conflict} onClick={()=>sync(false)}>Sync / retry</button><button onClick={()=>setS(initial())}>Reset</button></div>
    <p role="status">{s.last}</p>
  </section>
}

type CaseNode={id:string;lines:string[];x:number;y:number};
type Edge={id:string;d:string;note?:string;labelX?:number;labelY?:number};
const checkoutNodes:CaseNode[]=[
{id:'client',lines:['Buyer','browser'],x:15,y:125},{id:'edge',lines:['Edge / CDN','public media'],x:180,y:125},{id:'api',lines:['API / domain','checkout authority'],x:345,y:125},{id:'cache',lines:['Cache','catalogue'],x:535,y:30},{id:'sql',lines:['SQL','orders + inventory'],x:535,y:125},{id:'pay',lines:['Payment','provider'],x:535,y:220},{id:'objects',lines:['Object storage','images'],x:180,y:30},{id:'worker',lines:['Outbox relay /','fulfillment worker'],x:730,y:125},{id:'notify',lines:['Notification /','fulfillment'],x:730,y:220}
];
const checkoutEdges:Edge[]=[
{id:'client-edge',d:'M155 150 H180'},{id:'edge-api',d:'M320 150 H345'},{id:'media',d:'M250 125 V80'},{id:'cache',d:'M415 125 V55 H535'},{id:'miss',d:'M485 150 H535'},{id:'payment',d:'M415 175 V245 H535'},{id:'callback',d:'M535 265 H405 V175'},{id:'outbox',d:'M675 150 H730'},{id:'notify',d:'M800 175 V220'}
];
const offlineNodes:CaseNode[]=[
{id:'tech',lines:['Technician app','offline draft'],x:15,y:125},{id:'local',lines:['IndexedDB','local outbox'],x:15,y:30},{id:'api',lines:['Sync API','auth + version'],x:345,y:125},{id:'sql',lines:['SQL','job + dedup log'],x:535,y:125},{id:'object',lines:['Object storage','private photos'],x:535,y:30},{id:'worker',lines:['Worker','verify / process'],x:730,y:30},{id:'dispatch',lines:['Dispatcher UI','live + catch-up'],x:15,y:220},{id:'events',lines:['Event channel','SSE / WebSocket'],x:535,y:220}
];
const offlineEdges:Edge[]=[
{id:'local',d:'M85 125 V80'},{id:'sync',d:'M155 150 H345'},{id:'store',d:'M485 150 H535'},{id:'upload',d:'M155 137 H235 V55 H535'},{id:'verify',d:'M675 55 H730'},{id:'finalize',d:'M800 80 V110 H605 V125'},{id:'dispatch',d:'M155 245 H275 V165 H345'},{id:'events',d:'M605 175 V220'},{id:'live',d:'M535 257 H155'}
];

export function CaseArchitecture({kind}:{kind:'checkout'|'offline'}){
  const prefix=useId().replace(/:/g,'');
  const [path,setPath]=useState(0);
  const shop=kind==='checkout';
  const modes=shop?[
    {name:'Browse',active:['client-edge','edge-api','media','cache','miss'],caption:'Public media can be served through the edge. For product data, API checks the cache; only a miss goes to SQL. No inventory reservation occurs here.'},
    {name:'Checkout + payment',active:['client-edge','edge-api','miss','payment','callback'],caption:'API bypasses browse cache for reservation: SQL stores order + inventory + outbox. Payment is external; verified outcome or reconciliation drives guarded status changes.'},
    {name:'Fulfillment / retry',active:['outbox','notify'],caption:'After the relevant durable state transition, a relay or worker processes the stored outbox intent. Duplicate delivery is possible; make consumers idempotent.'}
  ]:[
    {name:'Offline draft',active:['local'],caption:'The technician writes permitted draft data and an operation to IndexedDB atomically; there is no server confirmation while offline.'},
    {name:'Reconnect / conflict',active:['sync','store'],caption:'Authenticated synchronization checks base version and operation identity. One transaction applies a valid update and records the outcome; stale or unauthorized changes do not overwrite server state.'},
    {name:'Attachments + live',active:['sync','upload','verify','finalize','dispatch','events','live'],caption:'Authorized upload goes to private storage, with verification/finalization of metadata. Dispatcher queries current jobs and receives connected-client events; reconnect must catch up from durable state.'}
  ];
  const nodes=shop?checkoutNodes:offlineNodes,edges=shop?checkoutEdges:offlineEdges,current=modes[path];
  return <section><h2>{shop?'Architecture: e-commerce checkout':'Architecture: offline field service'}</h2><p>Illustrative logical architecture, not a required cloud deployment. Select a path to highlight related dependencies.</p>
    <div className="tabs module-tabs" aria-label="Architecture request paths">{modes.map((m,i)=><button key={m.name} className={i===path?'active':''} aria-pressed={i===path} onClick={()=>setPath(i)}>{m.name}</button>)}</div>
    <div className="canvas diagram-scroll"><svg viewBox="0 0 885 295" role="img" aria-label={(shop?'E-commerce':'Offline field service')+' logical component diagram, highlighted '+current.name}>
      <defs><marker id={prefix+'standard'} markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="#809e9d"/></marker><marker id={prefix+'active'} markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="#f3c66a"/></marker></defs>
      <rect x={shop?331:330} y="10" width={540} height="275" rx="14" fill="none" stroke="#719995" strokeDasharray="6 4"/>
      <text x="342" y="24" fontSize="11" fill="#b9d6d3">Backend and dependencies (logical, not a trust boundary)</text>
      {edges.map(edge=>{const active=current.active.includes(edge.id);return <path key={edge.id} d={edge.d} fill="none" stroke={active?'#f3c66a':'#809e9d'} strokeWidth={active?3:1.5} opacity={active?1:.55} markerEnd={'url(#'+prefix+(active?'active':'standard')+')'}/>})}
      {nodes.map(node=><g key={node.id}><rect x={node.x} y={node.y} width="140" height="50" rx="8" fill="#25444b" stroke="#8ab0ad"/>{node.lines.map((line,i)=><text key={line} x={node.x+70} y={node.y+20+i*15} textAnchor="middle" fill={i?'#b8d5d3':'white'} fontSize={i?10:12}>{line}</text>)}</g>)}
    </svg></div><p role="status">{current.caption}</p>
  </section>
}

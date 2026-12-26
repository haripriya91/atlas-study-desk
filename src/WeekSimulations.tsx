import React,{useState} from 'react';

export function ContainerSimulation(){
  const [host,setHost]=useState('localhost');
  const [mount,setMount]=useState(true);
  const [phase,setPhase]=useState<'idle'|'connected'|'failed'|'saved'|'replaced'>('idle');
  const reset=()=>setPhase('idle');
  const connected=phase==='connected'||phase==='saved'||phase==='replaced';
  return <section className="learning-demo">
    <h2>Try it: connect and replace a database container</h2>
    <p>Conceptual local simulation. Choose settings, connect, save one order and replace the DB container. No real data is changed.</p>
    <div className="row"><label>API DB_HOST <select value={host} onChange={e=>{setHost(e.target.value);reset()}}><option value="localhost">localhost</option><option value="db">db</option></select></label><label><input type="checkbox" checked={mount} onChange={e=>{setMount(e.target.checked);reset()}}/> Persistent volume mounted</label></div>
    <div className="flow"><div className="node">API<br/>DB_HOST={host}</div><span className="arrow">→</span><div className={'node '+(connected?'active':'')}>DB:5432</div><span className="arrow">→</span><div className="node">{mount?'Named volume':'Writable layer'}<br/>{phase==='saved'||(phase==='replaced'&&mount)?'Order #101':'No order'}</div></div>
    <div className="actions"><button onClick={()=>setPhase(host==='db'?'connected':'failed')}>Connect</button><button disabled={phase!=='connected'} onClick={()=>setPhase('saved')}>Save order</button><button disabled={phase!=='saved'} onClick={()=>setPhase('replaced')}>Replace DB container</button><button onClick={reset}>Reset</button></div>
    <p role="status">{phase==='idle'?'Predict what will happen.':phase==='failed'?'Connection refused: localhost refers to the API container. Select db, then connect.':phase==='connected'?'Service DNS resolves db and connection succeeds. Save an order.':phase==='saved'?'Order #101 saved. Replace the container now.':mount?'Order #101 remains in the same mounted volume. This does not protect against host/volume loss.':'Order #101 is missing because the old writable layer was removed. Use separately mounted storage and backups.'}</p>
  </section>
}

export function DatabaseSimulation(){
  const [mode,setMode]=useState('unsafe');
  const [tick,setTick]=useState(0);
  const unsafe=mode==='unsafe';
  const events=unsafe?['Both buyers observe stock = 1.','A writes stock = 0 and commits purchase.','B uses stale stock = 1, writes stock = 0 and commits another purchase.']:['Two buyers request the same final unit.','A conditionally updates stock > 0 and commits purchase.','B rechecks the predicate after A commits; zero rows returned, no purchase.'];
  const purchases=tick===0?0:tick===1?1:unsafe?2:1;
  return <section className="learning-demo"><h2>Try it: two buyers, one remaining item</h2>
    <p>Conceptual interleaving under PostgreSQL Read Committed; actual transactions must follow the lab instructions.</p>
    <label>Purchase strategy <select value={mode} onChange={e=>{setMode(e.target.value);setTick(0)}}><option value="unsafe">Separate read and write</option><option value="safe">Atomic conditional update + transaction</option></select></label>
    <div className="flow"><div className="node">Buyer A</div><span className="arrow">→</span><div className="node active">Stock: {tick===0?1:0}<br/>Purchases: {purchases}</div><span className="arrow">←</span><div className="node">Buyer B</div></div>
    <ol>{events.map((event,i)=><li key={i} style={{opacity:i>tick ? 0.45 : 1}}>{i<=tick?event:'Waiting for next step'}</li>)}</ol>
    <div className="actions"><button disabled={tick===2} onClick={()=>setTick(t=>t+1)}>Advance one step</button><button onClick={()=>setTick(0)}>Reset</button></div>
    <p role="status">{tick===2?(unsafe?'Invariant violated: two orders for one item, despite stock never becoming negative.':'Invariant holds: one purchase, zero remaining stock.'):events[tick]}</p>
  </section>
}

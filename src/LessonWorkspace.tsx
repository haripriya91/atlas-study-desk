import React from 'react';
import {syllabus} from './syllabus';
import {modules} from './curriculum';
import './visual-studio.css';
export const hasVisualLesson=(week:number,day:number)=>week===0&&day>=0&&day<5||week===4&&[2,3].includes(day)||week===10&&day===0;
export function LessonWorkspace({week,day,done,children}:{week:number;day:number;done:Record<string,boolean>;children:React.ReactNode}){
 const days=syllabus[week];
 return <div className="studio-workspace"><aside className="studio-sidebar"><a className="studio-back" href="#home">← Study roadmap</a><label htmlFor="studio-week">Jump to a week</label><select id="studio-week" value={week} onChange={e=>location.hash='module/'+e.target.value+'/1'}>{syllabus.map((_,i)=><option value={i} key={i}>Week {i+1} · {modules.filter(m=>m.week===i+1).map(m=>m.title).join(' / ')}</option>)}</select><div className="studio-daylinks" aria-label="Study days">{days.map((d,i)=><a key={i} href={'#lesson/'+week+'/'+i} aria-current={i===day?'page':undefined}><span>{done[week===0?'pilot-'+i:'schedule-'+week+'-'+i]?'✓':String(i+1).padStart(2,'0')}</span><span>{d.title}</span></a>)}</div><a className="studio-back" href={'#module/'+week+'/1'}>All week activities →</a></aside><div className="studio-content"><nav className="studio-jumps" aria-label="Lesson sections">{[['learn','Learn'],['reading','Deep dive'],['practice','Practice'],['resources','Resources'],['quiz','Quiz'],['notebook','Notebook']].map(([id,label])=><button key={id} onClick={()=>document.getElementById('studio-'+id)?.scrollIntoView?.({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})}>{label}</button>)}{week===0&&<a href="#module/0/8">Quick revision</a>}</nav>{children}</div></div>
}

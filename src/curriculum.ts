export type Concept={name:string;priority:'Core'|'Advanced';difficulty:'Easy'|'Medium'|'Hard'};
export const modules=[
['Design foundations',1],['Internet & networking',1],['Frontend, backend & API design',2],['Cloud computing & hosting',2],['Docker & Kubernetes',3],['Databases',4],['Storage & data engineering',5],['Scaling & caching',5],['Rate limiting & performance',6],['Application architecture',6],['Messaging & workers',7],['Distributed systems',7],['Cloud networking',8],['Security',9],['DevOps',8],['Reliability & costs',10],['LLM fundamentals',10],['RAG & retrieval',11],['Agents & production AI',12],['Architecture case studies',0],['System design interviews',13]
].map(([title,week],i)=>({id:`m${String(i+1).padStart(2,'0')}`,title:String(title),week:Number(week)}));
export {syllabus as studySchedule} from './syllabus';
import {syllabus} from './syllabus';
export const week1 = syllabus[0];
// Existing routes and storage keys remain unchanged during the pilot.
export const legacyRoutes:Record<string,number>={m01:0,m02:0,m04:1,m05:1,m06:2,m07:2,m08:3,m09:3,m10:4,m11:4,m12:4,m13:5,m14:5,m15:6,m16:6,m17:7,m18:7,m19:7,m20:8,m21:9};

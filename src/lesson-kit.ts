import type {Lesson,QuizQuestion,PracticalStep} from './content';
import {syllabus,getStudyResources} from './syllabus';

export const section=(title:string,body:string,points:string[],flow:string[]=[],code?:string)=>({title,body,points,flow,code});
export const step=(title:string,expected:string,code?:string):PracticalStep=>({title,expected,code});
export const quiz=(q:string,options:string[],correct:number,why:string):QuizQuestion=>({q,options,correct,why});
export const lab=(question:string,evidence:string,hint:string,answer:string,criteria:string[]):Lesson['lab']=>({question,evidence,hint,answer,criteria});
export function makeWeek(week:number,entries:{intro:string,sections:Lesson['sections'],practice:NonNullable<Lesson['practice']>,lab:Lesson['lab'],checks:QuizQuestion[]}[]):Lesson[]{
  if(entries.length!==syllabus[week].length)throw new Error('Lesson count mismatch: week '+(week+1));
  return entries.map((entry,i)=>({
    title:syllabus[week][i].title,...entry,quiz:entry.checks[0],checks:entry.checks.slice(1),resources:getStudyResources(week,i)
  }));
}

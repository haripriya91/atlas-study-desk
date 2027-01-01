import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import ts from 'typescript';
const source=readFileSync(new URL('../src/visual-lessons.ts',import.meta.url),'utf8');
const code=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {visualStories}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
const narrationCode=ts.transpileModule(readFileSync(new URL('../src/visual-narration.ts',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {teachingStories}=await import('data:text/javascript;base64,'+Buffer.from(narrationCode).toString('base64'));
assert.deepEqual(Object.keys(teachingStories).sort(),Object.keys(visualStories).sort(),'narration must cover every visual story');
let stages=0,branches=0,narratedNodes=0;
for(const [key,story] of Object.entries(visualStories)){
 assert.match(key,/^\d+\/\d+$/);assert(story.intro);assert(story.scenes.length>1);stages+=story.scenes.length;
 const teaching=teachingStories[key];
 assert(teaching.problem.length>100&&teaching.outcome.length>60&&teaching.journey.length>=3,key+' missing story context');
 assert.deepEqual(Object.keys(teaching.stages).sort(),story.scenes.map(s=>s.name).sort(),key+' narration stage names');
 for(const scene of story.scenes){
  const lesson=teaching.stages[scene.name];assert(lesson.setup.length>50&&lesson.reason.length>50&&lesson.steps.length>=3,key+' '+scene.name+' missing narrative');
  assert(lesson.steps.every(step=>step.length>35),key+' '+scene.name+' incomplete steps');
  assert.deepEqual(Object.keys(lesson.nodes).sort(),scene.rows.flat().map(n=>n.id).sort(),key+' '+scene.name+' missing or surplus component explanations');
  assert(Object.values(lesson.nodes).every(text=>text.length>45),key+' '+scene.name+' incomplete component explanation');
  narratedNodes+=Object.keys(lesson.nodes).length;
 }
 assert.equal(story.challenge.choices.filter(c=>c.correct).length,1);branches+=story.challenge.choices.length;
 for(const scene of [...story.scenes,story.challenge.initial,...story.challenge.choices.map(c=>c.result)]){
  assert(scene.title&&scene.explanation&&scene.takeaway,key);
  const nodes=scene.rows.flat();assert(nodes.length>0);assert(scene.rows.length<=2);assert(scene.rows.every(row=>row.length>0&&row.length<=4));
  const ids=new Set(nodes.map(n=>n.id));assert.equal(ids.size,nodes.length,key+' duplicate node');for(const edge of scene.edges){assert(ids.has(edge.from)&&ids.has(edge.to),key+' dangling edge');assert.notEqual(edge.from,edge.to)}
 }
}
console.log('Validated '+Object.keys(visualStories).length+' stories, '+stages+' walkthrough stages, '+branches+' incident branches, '+narratedNodes+' contextual component explanations.');

import {useEffect,useRef,useState} from 'react';

// Read the authored transcript, not generated AI output. No API key or audio assets.
export function useLessonNarration(){
 const available=typeof window!=='undefined'&&typeof window.speechSynthesis?.speak==='function'&&typeof window.SpeechSynthesisUtterance==='function';
 const [active,setActive]=useState<string|null>(null);
 const [paused,setPaused]=useState(false);
 const [error,setError]=useState('');
 const run=useRef(0);
 const current=useRef<SpeechSynthesisUtterance|null>(null);
 const stop=()=>{
  run.current++;
  const hadSpeech=current.current!==null;
  current.current=null;
  if(available&&hadSpeech)window.speechSynthesis.cancel();
  setActive(null);setPaused(false);
 };
 useEffect(()=>()=>{run.current++;if(available&&current.current)window.speechSynthesis.cancel();current.current=null},[available]);
 function speak(id:string,parts:string[]){
  if(!available){setError('Spoken narration is unavailable in this browser. You can read the complete transcript.');return}
  stop();setError('');
  const synth=window.speechSynthesis;
  if(synth.paused)synth.resume();
  // Short utterances avoid problems with browsers truncating long passages.
  // Keep the text intact and pause at sentence boundaries where possible.
  const chunks=parts.flatMap(p=>p.split(/(?<=[.!?])\s+/)).map(s=>s.trim()).filter(Boolean);
  if(!chunks.length)return;
  const token=++run.current;
  setActive(id);
  const voices=synth.getVoices();
  const voice=voices.find(v=>v.localService&&v.lang.toLowerCase().startsWith('en'))||voices.find(v=>v.lang.toLowerCase().startsWith('en'));
  const next=(i:number)=>{
   if(token!==run.current)return;
   if(i>=chunks.length){current.current=null;setActive(null);setPaused(false);return}
   const utterance=new window.SpeechSynthesisUtterance(chunks[i]);
   utterance.lang=voice?.lang||'en-US';
   if(voice)utterance.voice=voice;
   utterance.rate=.95;
   current.current=utterance;
   utterance.onend=()=>next(i+1);
   utterance.onerror=()=>{
    if(token!==run.current)return;
    current.current=null;setActive(null);setPaused(false);
    setError('The browser could not play the narration. Read the transcript or check your device’s speech voices.');
   };
   try{synth.speak(utterance)}catch{current.current=null;setActive(null);setPaused(false);setError('The browser could not play the narration. Read the transcript instead.')}
  };
  next(0);
 }
 function togglePause(){
  if(!available||!current.current)return;
  if(paused){window.speechSynthesis.resume();setPaused(false)}
  else{window.speechSynthesis.pause();setPaused(true)}
 }
 return {available,active,paused,error,speak,stop,togglePause};
}

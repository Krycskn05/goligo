/**
 * A2.1 · Lektion 1 „Unser neuer Kurs“ — the first unit of the A2.1 course (the learner asked, 7 December 2026: "the same
 * rules as before": words first, then the topics, the exercises and a test, after the learner's book but in our own
 * words and with the site's people, strongly memorisation-focused): Teil A – Sagen wir du oder Sie?, B – Wie war der
 * erste Tag?, C – Alle sind herzlich willkommen!, D – Erzähl doch eine Geschichte. (with „Alles klar?“ over the unit).
 * The parts are data (lib/kurs-a.ts … kurs-d.ts, shapes in lib/kurs-types.ts) drawn by app/kurs-steps.tsx.
 */
import {unitGoalsFor} from './unit-goals';
import {sayText,type SayItem} from './willkommen-course';
import type {ChoiceLine} from './stadt-course';
import {T,kursTurkish,wordSay,lineText,partScored,type Block,type KursPart,type KursStep} from './kurs-types';
import {partA} from './kurs-a';
import {partB} from './kurs-b';
import {partC} from './kurs-c';
import {partD} from './kurs-d';

export const KURS_PATH='/a2-1/unser-neuer-kurs';
export const KURS_UNIT='a21-01';
/** The parts of the unit: Teil A–D. */
export type KursPartId='a'|'b'|'c'|'d';
export const kursPartOrder:KursPartId[]=['a','b','c','d'];
export const kursPartList:KursPart[]=[partA,partB,partC,partD];
// The exercises' kickers ("Alıştırma 1 · Kurskette") are Turkish too: noted for the packs like the rest.
for(const part of kursPartList)for(const step of part.steps)if(step.kicker&&/Alıştırma|Konu/.test(step.kicker))T(step.kicker);
export const kursParts:Record<KursPartId,KursPart>={a:partA,b:partB,c:partC,d:partD};
export const isKursPart=(id:string):id is KursPartId=>id in kursParts;
/** What the unit teaches (the contents page's left page): lib/unit-goals.ts. */
export const kursGoals=unitGoalsFor(KURS_UNIT);
/** The scored steps of every part (exercises and the test). */
export const kursScored:Record<KursPartId,{id:string;total:number}[]>={a:partScored(partA),b:partScored(partB),c:partScored(partC),d:partScored(partD)};
const wordCount=(part:KursPart)=>part.steps.filter(step=>step.kind==='teach').flatMap(step=>step.blocks??[]).reduce((n,block)=>n+(block.t==='list'||block.t==='cards'?block.words.length:0),0);
/** The words a part teaches (its cards and word lists), for the contents page. */
export const kursWordCount:Record<KursPartId,number>={a:wordCount(partA),b:wordCount(partB),c:wordCount(partC),d:wordCount(partD)};
/** The step groups of a part: the teaching steps, the exercises, the test and Konuş (cover and end belong to none). */
export function kursGroups(part:KursPart){
 const ids=(kind:string)=>part.steps.filter(step=>step.kind===kind).map(step=>step.id);
 return [
  {id:'konu' as const,label:'Konu anlatımı',ids:ids('teach')},
  {id:'alistirmalar' as const,label:'Alıştırmalar',ids:ids('exercise')},
  {id:'test' as const,label:'Test',ids:ids('test')},
  {id:'konus' as const,label:'Konuş',ids:ids('speak')},
 ];
}
export const kursStepIndex=(part:KursPartId,id:string)=>kursParts[part].steps.findIndex(step=>step.id===id);
/** Every Turkish text of the unit's data, for tests/kurs.test.cjs (each must be in every unit pack). */
export const kursTurkishTexts=()=>[...kursTurkish];
/** Is this one of the unit's Turkish texts? (a question or option in the test: its language on the page). */
export const isKursTurkish=(text:string)=>kursTurkish.has(text);

/* ---------- what the voices read ---------- */
function blockTexts(block:Block,add:(item:SayItem|undefined)=>void){
 switch(block.t){
  case 'rows':block.rows.forEach(([de])=>add(block.who?{text:de,who:block.who}:de));break;
  case 'talk':block.lines.forEach(line=>add({text:line.say??line.de,who:line.who}));break;
  case 'table':block.say?.forEach(add);break;
  case 'checks':block.items.forEach(item=>add(item.say));break;
  case 'cards':block.words.forEach(word=>add(wordSay(word)));break;
  case 'list':block.words.forEach(([,,example])=>add(example));break;
  case 'ads':block.items.forEach(item=>add(item.say));break;
 }
}
const choiceSay=(line:ChoiceLine):SayItem=>line.say??lineText(line);
function stepTexts(step:KursStep,add:(item:SayItem|undefined)=>void){
 [...(step.blocks??[]),...(step.after??[])].forEach(block=>blockTexts(block,add));
 const exercise=step.exercise;
 if(exercise)switch(exercise.type){
  case 'quiz':exercise.items.forEach(item=>{add(item.listen);add(item.say??item.options[0]);});break;
  case 'choice':exercise.lines.forEach(line=>{if(line.prompt)add({text:line.prompt,who:line.promptWho});add(choiceSay(line));});exercise.listen?.forEach(add);break;
  case 'gaps':exercise.say.forEach(add);exercise.lines.forEach(line=>add(line.say));break;
  case 'write':exercise.rows.forEach(row=>add(row.say));break;
  case 'own':exercise.prompts.forEach(prompt=>add(prompt.question));break;
 }
 step.test?.forEach(question=>{add(question[3]);add(question[4]);});
 step.speak?.forEach(row=>{add({text:row.question,who:row.who});add(row.answer);});
}
/** Every German text the unit speaks (rendered as site voices by scripts/voices). */
export function kursSpeechTexts():string[]{
 const out=new Set<string>();
 const add=(item:SayItem|undefined)=>{if(!item)return;const text=sayText(item).trim();if(text)out.add(text);};
 for(const part of kursPartList)part.steps.forEach(step=>stepTexts(step,add));
 // The ratings of Konuş (app/berufe-a-steps.tsx `speakRatings`).
 ['sehr gut','gut','nicht so gut'].forEach(add);
 return [...out];
}

/**
 * Günlük tekrar (the learner asked, 11 December 2026): what the learner studied in class, day by day, under that day's
 * date — newest first. Every day is a short lesson made from the learner's own notes (lib/tekrar-<date>.ts, shapes in
 * lib/tekrar-types.ts): the rules as notebook pages, exercises (choose, build the sentence, write), a test and Konuş,
 * drawn by app/tekrar-steps.tsx on the page app/tekrar-study.tsx (/gunluk-tekrar). A new day is one more file and one
 * more line in `tekrarDayList`, in five languages like every unit (CLAUDE.md).
 */
import {sayText,type SayItem} from './willkommen-course';
import type {ChoiceLine} from './stadt-course';
import {tekrarTurkish,wordSay,lineText,dayScored,type Block,type TekrarDay,type TekrarStep} from './tekrar-types';
import {day20261209} from './tekrar-2026-12-09';
import {day20261210} from './tekrar-2026-12-10';
import {day20261211} from './tekrar-2026-12-11';

export {TEKRAR_PATH,TEKRAR_NAMES} from './tekrar-names';
/** The days, newest first. */
export const tekrarDayList:TekrarDay[]=[day20261211,day20261210,day20261209];
export const tekrarDays:Record<string,TekrarDay>=Object.fromEntries(tekrarDayList.map(day=>[day.id,day]));
export const isTekrarDay=(id:string)=>Object.prototype.hasOwnProperty.call(tekrarDays,id);
/** The scored steps of every day (exercises and the test). */
export const tekrarScored:Record<string,{id:string;total:number}[]>=Object.fromEntries(tekrarDayList.map(day=>[day.id,dayScored(day)]));
/** The step groups of a day: the notes, the exercises, the test and Konuş (cover and end belong to none). */
export function tekrarGroups(day:TekrarDay){
 const ids=(kind:string)=>day.steps.filter(step=>step.kind===kind).map(step=>step.id);
 return [
  {id:'konu' as const,label:'Konu anlatımı',ids:ids('teach')},
  {id:'alistirmalar' as const,label:'Alıştırmalar',ids:ids('exercise')},
  {id:'test' as const,label:'Test',ids:ids('test')},
  {id:'konus' as const,label:'Konuş',ids:ids('speak')},
 ];
}
/** A day's date for the page: the day of the month and a Date for the weekday and the month in the page's language. */
export function tekrarDate(day:TekrarDay){const [year,month,date]=day.id.split('-').map(Number);return {day:date,when:new Date(Date.UTC(year,month-1,date,12))};}
// The exercises' kickers ("Alıştırma 1 · Sätze bauen") and the notes' kickers are Turkish too: noted for the packs like the rest.
for(const day of tekrarDayList)for(const step of day.steps)if(step.kicker&&/Alıştırma|Konu/.test(step.kicker))tekrarTurkish.add(step.kicker);
/** Every Turkish text of the days' data, for tests/tekrar.test.cjs (each must be in every unit pack). */
export const tekrarTurkishTexts=()=>[...tekrarTurkish];
/** Is this one of Günlük tekrar's Turkish texts? (a question or option in the test: its language on the page). */
export const isTekrarTurkish=(text:string)=>tekrarTurkish.has(text);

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
function stepTexts(step:TekrarStep,add:(item:SayItem|undefined)=>void){
 [...(step.blocks??[]),...(step.after??[])].forEach(block=>blockTexts(block,add));
 const exercise=step.exercise;
 if(exercise)switch(exercise.type){
  case 'quiz':exercise.items.forEach(item=>{add(item.listen);add(item.say??item.options[0]);});break;
  case 'choice':exercise.lines.forEach(line=>{if(line.prompt)add({text:line.prompt,who:line.promptWho});add(choiceSay(line));});exercise.listen?.forEach(add);break;
  case 'gaps':exercise.say.forEach(add);exercise.lines.forEach(line=>add(line.say));break;
  case 'write':exercise.rows.forEach(row=>add(row.say));break;
  case 'own':exercise.prompts.forEach(prompt=>add({text:prompt.question,who:'paul'}));break;
  case 'order':exercise.sentences.forEach(sentence=>add(sentence.join(' ')));break;
 }
 step.test?.forEach(question=>{add(question[3]);add(question[4]);});
 step.speak?.forEach(row=>{add({text:row.question,who:row.who});add(row.answer);});
}
/** Every German text Günlük tekrar speaks (rendered as site voices by scripts/voices). */
export function tekrarSpeechTexts():string[]{
 const out=new Set<string>();
 const add=(item:SayItem|undefined)=>{if(!item)return;const text=sayText(item).trim();if(text)out.add(text);};
 for(const day of tekrarDayList)day.steps.forEach(step=>stepTexts(step,add));
 ['sehr gut','gut','nicht so gut'].forEach(add);
 return [...out];
}

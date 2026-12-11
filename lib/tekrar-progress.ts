import {starsFor,stageFor,lessonItems,type TopicProgress} from './progress-core';
import {tekrarDayList,tekrarDays,tekrarScored} from './tekrar-course';
import type {L1AScoreMap} from './willkommen-progress';

/**
 * Günlük tekrar keeps its scores in the browser like A2.1 Lektion 1 (lib/kurs-progress.ts): the best result of every
 * scored exercise of a day, by step id, under `lernkoko-tekrar-<date>-scores`. The keys travel with the account
 * (lib/lesson-sync.ts, lesson `tekrar`); the learner's own sentences (`lernkoko-tekrar-<date>-own`) stay on the device.
 */
export const tekrarKeys=(day:string)=>({scores:'lernkoko-tekrar-'+day+'-scores',step:'lernkoko-tekrar-'+day+'-step',run:'lernkoko-tekrar-'+day+'-run'});
/** The day the learner opened last. */
export const TEKRAR_DAY_KEY='lernkoko-tekrar-day';
/** What the percentages count: the scored exercises, the notes and Konuş (lib/progress-core.ts `lessonItems`). */
export const tekrarCounted=(day:string)=>lessonItems(tekrarScored[day]??[],tekrarDays[day]?.steps??[]);

export function readTekrarScores(day:string):L1AScoreMap{
 try{const value=JSON.parse(localStorage.getItem(tekrarKeys(day).scores)??'{}');return value&&typeof value==='object'?value as L1AScoreMap:{};}catch{return {};}
}
/** Keeps the best result of an exercise. */
export function saveTekrarScore(day:string,id:string,right:number,total:number){
 const scores=readTekrarScores(day);const old=scores[id];
 if(!old||right>old.right)scores[id]={right,total};
 try{localStorage.setItem(tekrarKeys(day).scores,JSON.stringify(scores));}catch{}
 return scores;
}
const ratio=(part:number,total:number)=>total?Math.round(part/total*100):0;
/** One day's progress (its notebook page and its row in the list of days). */
export function dayProgress(day:string,scores:L1AScoreMap):TopicProgress{
 let total=0,tried=0,learned=0;
 for(const exercise of tekrarCounted(day)){
  total+=exercise.total;const score=scores[exercise.id];if(!score)continue;
  tried+=exercise.total;learned+=Math.max(0,Math.min(exercise.total,score.right));
 }
 const percent=ratio(learned,total);
 return {total,tried,learned,percent,triedPercent:Math.max(percent,ratio(tried,total)),stars:starsFor(percent),stage:stageFor(percent,tried)};
}
/** Every day's scores in this browser. */
export const readAllTekrarScores=()=>Object.fromEntries(tekrarDayList.map(day=>[day.id,readTekrarScores(day.id)])) as Record<string,L1AScoreMap>;

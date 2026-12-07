import {starsFor,stageFor,lessonItems,type TopicProgress} from './progress-core';
import {kursParts,kursScored,kursPartOrder,type KursPartId} from './kurs-course';
import type {L1AScoreMap} from './willkommen-progress';

/**
 * A2.1 · Lektion 1 „Unser neuer Kurs“ keeps its scores in the browser, like Lektion 3–5 (lib/alltag-progress.ts): the best
 * result of every scored exercise of a part, by step id. The keys travel with the account (lib/lesson-sync.ts, lesson
 * `a21l1`); the learner's own sentences (`lernkoko-a21l1a-own`) stay on the device.
 */
export const k21PartKeys:Record<KursPartId,{scores:string;step:string}>={
 a:{scores:'lernkoko-a21l1a-scores',step:'lernkoko-a21l1a-step'},
 b:{scores:'lernkoko-a21l1b-scores',step:'lernkoko-a21l1b-step'},
 c:{scores:'lernkoko-a21l1c-scores',step:'lernkoko-a21l1c-step'},
 d:{scores:'lernkoko-a21l1d-scores',step:'lernkoko-a21l1d-step'},
};
/** The part the learner opened last. */
export const K21_PART_KEY='lernkoko-a21l1-part';
/** What the percentages count: the scored exercises, the teaching steps and Konuş (lib/progress-core.ts `lessonItems`). */
export const k21PartCounted:Record<KursPartId,{id:string;total:number}[]>={
 a:lessonItems(kursScored.a,kursParts.a.steps),b:lessonItems(kursScored.b,kursParts.b.steps),
 c:lessonItems(kursScored.c,kursParts.c.steps),d:lessonItems(kursScored.d,kursParts.d.steps),
};

export function readK21Scores(part:KursPartId):L1AScoreMap{
 try{const value=JSON.parse(localStorage.getItem(k21PartKeys[part].scores)??'{}');return value&&typeof value==='object'?value as L1AScoreMap:{};}catch{return {};}
}
/** Keeps the best result of an exercise. */
export function saveK21Score(part:KursPartId,id:string,right:number,total:number){
 const scores=readK21Scores(part);const old=scores[id];
 if(!old||right>old.right)scores[id]={right,total};
 try{localStorage.setItem(k21PartKeys[part].scores,JSON.stringify(scores));}catch{}
 return scores;
}

const ratio=(part:number,total:number)=>total?Math.round(part/total*100):0;
function progressOf(list:readonly {id:string;total:number}[],scores:L1AScoreMap):TopicProgress{
 let total=0,tried=0,learned=0;
 for(const exercise of list){
  total+=exercise.total;const score=scores[exercise.id];if(!score)continue;
  tried+=exercise.total;learned+=Math.max(0,Math.min(exercise.total,score.right));
 }
 const percent=ratio(learned,total);
 return {total,tried,learned,percent,triedPercent:Math.max(percent,ratio(tried,total)),stars:starsFor(percent),stage:stageFor(percent,tried)};
}
/** One part's progress (its notebook page and its row on the contents page). */
export function partProgressK21(part:KursPartId,scores:L1AScoreMap):TopicProgress{return progressOf(k21PartCounted[part],scores);}
/** The unit as a whole (the unit card on Üniteler). */
export function kursLessonProgress(all:Partial<Record<KursPartId,L1AScoreMap>>):TopicProgress{
 const list=kursPartOrder.flatMap(part=>k21PartCounted[part].map(exercise=>({id:part+':'+exercise.id,total:exercise.total})));
 const scores:L1AScoreMap={};
 for(const part of kursPartOrder)for(const [id,score] of Object.entries(all[part]??{}))scores[part+':'+id]=score;
 return progressOf(list,scores);
}
export function readKursLessonProgress():TopicProgress{return kursLessonProgress({a:readK21Scores('a'),b:readK21Scores('b'),c:readK21Scores('c'),d:readK21Scores('d')});}

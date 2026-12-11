/**
 * Günlük tekrar (the learner asked, 11 December 2026: "a section where I review what I studied, day by day, with tests
 * and sentence building"): every day of the learner's German course becomes a short lesson of its own, made from the
 * learner's own notes of that day — the rules as notebook pages, then exercises, a test and Konuş. The shapes are those
 * of A2.1 Lektion 1 (lib/orte-types.ts) plus `order` (build the sentence from its pieces, app/willkommen-ui.tsx
 * `OrderExercise`), drawn by app/tekrar-steps.tsx, with their own set of Turkish texts for the unit packs
 * (lib/unit-packs/*.json, tests/tekrar.test.cjs). Examples stay within A1 and A2 (the learner asked). Step ids never
 * change: saved scores are keyed by them.
 */
import type {Line} from './willkommen-b-course';
import type {ChoiceGap} from './stadt-course';
import type {Exercise,OrteStep,ListWord} from './orte-types';
import {exerciseTotal as orteTotal} from './orte-types';
export type {Word,ListWord,QuickCheck,Block,QuizItem,WriteRow,OwnPrompt,TestQuestion,SpeakRow} from './orte-types';
export {check,choiceLine,wordSay,lineText} from './orte-types';

/** Every Turkish text of Günlük tekrar's data (filled while the days load). */
export const tekrarTurkish=new Set<string>();
/** A Turkish text of Günlük tekrar: shown in the page's language through the unit packs. */
export function T(text:string){tekrarTurkish.add(text);return text;}
/** A German sentence with its meaning (the meaning through `T`). */
export const row=(de:string,tr:string)=>[de,T(tr)] as const;
/** A word of a list (meanings through `T`). */
export const listWord=(de:string,tr:string,example:string,exampleTr:string):ListWord=>[de,T(tr),example,T(exampleTr)];
/** A dialogue line (the meaning through `T`). */
export const line=(who:string,de:string,tr:string,from?:string):Line&{from?:string}=>({who,de,tr:T(tr),...(from?{from:T(from)}:{})});
/** A choice inside a sentence: the options and the right one. */
export const gap=(options:readonly string[],answer:string):ChoiceGap=>({options,answer});

/** Build the sentence: the pieces in the right order (a piece may be several words) and what each sentence means. */
export type OrderExerciseData={type:'order';sentences:readonly (readonly string[])[];meanings:readonly string[]};
export type TekrarExercise=Exercise|OrderExerciseData;
/** A step of a day. */
export type TekrarStep=Omit<OrteStep,'exercise'>&{exercise?:TekrarExercise};
/**
 * One day of the course: `id` is its date (2026-12-11, also the address `?gun=` and the keys), `badge` the date as the
 * learner writes it (11.12.), `title` the German topic, `heading` the Turkish one.
 */
export type TekrarDay={id:string;badge:string;title:string;heading:string;lead:string;steps:readonly TekrarStep[];short:Record<string,string>};

/** The points of an exercise: one per gap, item, row, sentence or required own sentence. */
export function exerciseTotal(exercise:TekrarExercise){return exercise.type==='order'?exercise.sentences.length:orteTotal(exercise);}
/** The scored steps of a day: the exercises and the test. */
export function dayScored(day:TekrarDay):{id:string;total:number}[]{
 return day.steps.flatMap(step=>step.exercise?[{id:step.id,total:exerciseTotal(step.exercise)}]:step.test?[{id:step.id,total:step.test.length}]:[]);
}

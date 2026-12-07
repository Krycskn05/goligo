/**
 * A2.1 · Lektion 1 „Unser neuer Kurs“ (the first unit of the A2.1 course, the learner asked, 7 December 2026): the same
 * data shapes as Lektion 3–5 (lib/orte-types.ts — words, blocks, exercises, tests, Konuş), drawn by app/kurs-steps.tsx,
 * with its own set of Turkish texts so the packs (lib/unit-packs/*.json, tests/kurs.test.cjs) can be checked apart.
 * Written in our own words after the topics of the learner's A2.1 Kursbuch and Arbeitsbuch (no names, texts or photos of
 * the book; the site's people). Step ids never change: saved scores are keyed by them.
 */
import type {Line} from './willkommen-b-course';
import type {ChoiceGap} from './stadt-course';
import type {ListWord} from './orte-types';
export type {Word,ListWord,QuickCheck,Block,QuizItem,WriteRow,OwnPrompt,Exercise,TestQuestion,SpeakRow,PartId} from './orte-types';
export type {OrteStep as KursStep,OrtePart as KursPart} from './orte-types';
export {check,choiceLine,wordSay,lineText,exerciseTotal,partScored} from './orte-types';

/** Every Turkish text of A2.1 Lektion 1's data (filled while the parts load). */
export const kursTurkish=new Set<string>();
/** A Turkish text of A2.1 Lektion 1: shown in the page's language through the unit packs. */
export function T(text:string){kursTurkish.add(text);return text;}
/** A German sentence with its meaning (the meaning through `T`). */
export const row=(de:string,tr:string)=>[de,T(tr)] as const;
/** A word of a list (meanings through `T`). */
export const listWord=(de:string,tr:string,example:string,exampleTr:string):ListWord=>[de,T(tr),example,T(exampleTr)];
/** A dialogue line (the meaning through `T`). */
export const line=(who:string,de:string,tr:string,from?:string):Line&{from?:string}=>({who,de,tr:T(tr),...(from?{from:T(from)}:{})});
/** A choice inside a sentence: the options and the right one. */
export const gap=(options:readonly string[],answer:string):ChoiceGap=>({options,answer});

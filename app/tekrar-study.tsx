'use client';
import {browserLanguage,rememberSiteLanguage} from '@/lib/device-language';
import {useCallback,useEffect,useRef,useState,type ReactNode} from 'react';
import {ArrowLeft,ArrowRight,BookOpen,Check,Lock} from 'lucide-react';
import {SITE_NAME} from '@/lib/site-brand';
import {studyLanguages,isStudyLanguage,translate,type StudyLanguage} from '@/lib/study-languages';
import {languageDirection} from '@/lib/site-languages';
import {c} from '@/lib/category-copy';
import {vaultText} from '@/lib/object-vault-copy';
import {turkishNote} from '@/lib/ausbildung-course';
import type {L1AScoreMap} from '@/lib/willkommen-progress';
import type {StepGroup} from '@/lib/willkommen-course';
import type {TekrarDay,TekrarStep} from '@/lib/tekrar-types';
import {TEKRAR_PATH,TEKRAR_NAMES,tekrarDayList,tekrarDays,tekrarGroups,tekrarScored,tekrarDate,isTekrarDay} from '@/lib/tekrar-course';
import {TEKRAR_DAY_KEY,tekrarKeys,readAllTekrarScores,readTekrarScores,saveTekrarScore,dayProgress} from '@/lib/tekrar-progress';
import type {TopicProgress} from '@/lib/progress';
import {useLanguageSwitch} from './language-switch';
import {useAnswerSound} from './study-shared';
import {SiteHeader} from './site-header';
import {SiteFooter} from './site-footer';
import {SiteMenuAside} from './site-menu';
import {ProgressMeter} from './progress-meter';
import {GuestBanner} from './guest-taste';
import {LessonBook} from './lesson-book';
import {useLessonSpeech,Rich,Tx,StepStrip,exerciseLock,LockedStep} from './willkommen-ui';
import {hasUnitPack,loadUnitPack,setUnitLanguage,ut} from '@/lib/unit-i18n';
import {StepViewTekrar} from './tekrar-steps';
import {useSyncVersion} from './lesson-sync';
import {OneScreenStep,oneScreenDesign} from './paged-step';

/**
 * Günlük tekrar (the learner asked, 11 December 2026): the days of the learner's German course, newest first, each under
 * its date — an open notebook like A2.1 Lektion 1 (copied from app/kurs-study.tsx): the list of days on the right page,
 * then a day on a wide spread, one step at a time: the notes, the exercises in order, the test, Konuş and Bitti. The
 * steps are data (lib/tekrar-<date>.ts) drawn by app/tekrar-steps.tsx; scores stay in the browser (lib/tekrar-progress.ts)
 * and travel with the account (lesson `tekrar`; the learner's own sentences stay on the device). No pictures: a day is a
 * calendar leaf with its date (the learner agreed, 11 December 2026).
 */
export default function TekrarStudy({guest=false}:{guest?:boolean}){
 const [language,setLanguage]=useState<StudyLanguage>('de');const [loaded,setLoaded]=useState(false);
 const switchLanguage=useLanguageSwitch(setLanguage,loadUnitPack); // the section's own texts (lib/unit-i18n.ts) load with the language
 useEffect(()=>{switchLanguage(browserLanguage(),()=>setLoaded(true));},[switchLanguage]);
 useEffect(()=>{if(!loaded)return;document.documentElement.lang=language;document.documentElement.dir=languageDirection(language);document.title=translate(TEKRAR_NAMES,language)+' · '+SITE_NAME;rememberSiteLanguage(language);},[language,loaded]);
 const synced=useSyncVersion('tekrar'); // progress from another device: read it again (app/lesson-sync.tsx)
 if(!loaded)return <div className="course-loading" role="status">{SITE_NAME}…</div>;
 return <TekrarLesson key={synced} language={language} onLanguage={switchLanguage} guest={guest}/>;
}

/** A day with what the page needs: its steps, tabs and counts. */
type DayConfig=TekrarDay&{groups:StepGroup[];scored:{id:string;total:number}[];testCount:number};
const days=Object.fromEntries(tekrarDayList.map(day=>[day.id,{...day,groups:tekrarGroups(day),scored:tekrarScored[day.id],testCount:day.steps.find(step=>step.test)?.test?.length??0}])) as Record<string,DayConfig>;
const newest=tekrarDayList[0].id;

/** The weekday and the short month of a day in the page's language, and the day of the month. */
function dayLabels(day:TekrarDay,language:StudyLanguage){
 const {day:date,when}=tekrarDate(day);
 const format=(options:Intl.DateTimeFormatOptions)=>{try{return new Intl.DateTimeFormat(language,{...options,timeZone:'UTC'}).format(when);}catch{return '';}};
 return {date,weekday:format({weekday:'long'}),month:format({month:'short'}).replace(/\.$/,'')};
}
/** A calendar leaf: the month on a red band, the day of the month large (instead of a picture). */
function CalendarLeaf({day,language,large=false}:{day:TekrarDay;language:StudyLanguage;large?:boolean}){
 const labels=dayLabels(day,language);
 return <span className={'tk-cal'+(large?' large':'')} aria-hidden="true"><small>{labels.month}</small><b>{labels.date}</b></span>;
}

/** Where the learner is: a day and a step (`?gun=<date>&adim=<id>`), or the list of days (index -1). */
type Place={day:string;index:number};
function readPlace():Place{
 const params=new URLSearchParams(window.location.search);const gun=params.get('gun')??'';const day=isTekrarDay(gun)?gun:newest;
 return {day,index:isTekrarDay(gun)?days[day].steps.findIndex(step=>step.id===(params.get('adim')??'')):-1};
}

function TekrarLesson({language,onLanguage,guest}:{language:StudyLanguage;onLanguage:(value:StudyLanguage)=>void;guest:boolean}){
 setUnitLanguage(language); // every step below shows its Turkish texts in this language (lib/unit-i18n.ts)
 const [place,setPlace]=useState<Place>(()=>typeof window==='undefined'?{day:newest,index:-1}:readPlace());
 const [scores,setScores]=useState<Record<string,L1AScoreMap>>({});
 const speech=useLessonSpeech();const sound=useAnswerSound();
 // useAnswerSound gives a new object on every render: keep the latest speech and sound in a ref (as in A2.1 Lektion 1).
 const latest=useRef({speech,sound});latest.current={speech,sound};
 useEffect(()=>{setScores(readAllTekrarScores());},[]);
 useEffect(()=>{const pop=()=>{latest.current.speech.stop();latest.current.sound.stop();setPlace(readPlace());};window.addEventListener('popstate',pop);return()=>window.removeEventListener('popstate',pop);},[]);
 /** Opens a step of a day; a negative number opens the list of days. */
 const open=useCallback((day:string,next:number)=>{
  const target=next<0?-1:Math.min(days[day].steps.length-1,next);latest.current.speech.stop();latest.current.sound.stop();setPlace({day,index:target});
  try{
   const url=new URL(window.location.href);
   if(target<0){url.searchParams.delete('adim');url.searchParams.delete('gun');}
   else{url.searchParams.set('gun',day);url.searchParams.set('adim',days[day].steps[target].id);}
   window.history.pushState(null,'',url);
  }catch{}
  requestAnimationFrame(()=>{
   const tabs=target>=0?document.getElementById('l1a-tabs'):null;
   if(!tabs)window.scrollTo({top:0,behavior:'instant'});
   else{const top=tabs.getBoundingClientRect().top;if(top<0||top>window.innerHeight*0.45)tabs.scrollIntoView({block:'start',behavior:'instant'});}
   document.getElementById('l1a-heading')?.focus({preventScroll:true});
  });
 },[]);
 const go=useCallback((next:number)=>open(place.day,next),[open,place.day]);
 const toPart=useCallback(()=>{},[]); // a day has no "next part" (StepProps.onPart)
 useEffect(()=>{if(place.index>=0)try{localStorage.setItem(tekrarKeys(place.day).step,days[place.day].steps[place.index].id);localStorage.setItem(TEKRAR_DAY_KEY,place.day);}catch{}},[place]);
 // An exercise that shows one item at a time takes the page's İleri for its next item first (app/willkommen-ui.tsx `useInnerNext`).
 const innerNext=useRef<(()=>boolean)|null>(null);
 const [design]=useState(oneScreenDesign);
 const setInnerNext=useCallback((next:(()=>boolean)|null)=>{innerNext.current=next;},[]);
 const [lockNote,setLockNote]=useState<string|null>(null);
 const config=days[place.day];const index=place.index;const step:TekrarStep|null=index>=0?config.steps[index]:null;
 const dayScores=scores[place.day]??{};
 const forward=(next:number)=>{
  if(innerNext.current?.()){requestAnimationFrame(()=>{const heading=document.getElementById('l1a-heading');if(heading&&heading.getBoundingClientRect().top<0)heading.scrollIntoView({block:'start',behavior:'smooth'});});return;}
  if(mustFinish&&step){setLockNote(step.id);return;}
  go(next);
 };
 const score=useCallback((id:string,right:number,total:number)=>{const day=place.day;setScores(previous=>({...previous,[day]:saveTekrarScore(day,id,right,total)}));},[place.day]);
 // A page of notes counts as done once it is opened (like the lessons).
 useEffect(()=>{if(place.index<0)return;const step=days[place.day].steps[place.index];if(step.kind!=='teach')return;const day=place.day;if(!readTekrarScores(day)[step.id])setScores(previous=>({...previous,[day]:saveTekrarScore(day,step.id,1,1)}));},[place]);
 const stepGroup=step?config.groups.find(item=>item.ids.includes(step.id)):undefined;
 const trackGroup=stepGroup&&stepGroup.ids.length>1?stepGroup:undefined;
 // Exercises in order; the test and Konuş after all of them.
 const lock=exerciseLock(config.groups,config.steps,dayScores);
 const stepLocked=!!step&&lock.locked.has(step.id);
 const mustFinish=!!step&&lock.isExercise(step.id)&&!dayScores[step.id];
 const openLabel=lock.open?(config.short[lock.open]??config.steps[lock.openIndex]?.title??''):'';
 const progress=dayProgress(place.day,dayScores);
 const dir=languageDirection(language);
 return <div className={"category-app toon-app housing-app l12-app l1a-app l15-app l2-app l5-app"+(design&&step?" l5-onescreen":"")} lang={language} dir={dir}>
  <a className="skip-link" href="#l5-main">{vaultText(language,'skipContent')}</a>
  <SiteHeader language={language} languages={studyLanguages} onLanguage={value=>{if(isStudyLanguage(value)){speech.stop();onLanguage(value);}}} homeHref="/konular" homeLabel={c(language,'catalogTitle')} guest={guest}/>
  <div className="work-layout site-layout">{!(design&&step)&&<SiteMenuAside language={language} current="review"/>}
  <main id="l5-main" className="object-page housing-page l1a-page l15-page l2-page l5-page k21-page tk-page" lang={language} dir={dir}>
   {guest&&<GuestBanner language={language} back={TEKRAR_PATH}/>}
   {language!=='tr'&&!hasUnitPack(language)&&turkishNote[language]&&<p className="object-alert l12-language-note" lang={language} dir={dir}>{turkishNote[language]}</p>}
   {speech.warning&&<p className="object-alert" role="status">{language==='tr'?speech.warning:vaultText(language,'audioWarning')}</p>}
   {!step?<Contents language={language} scores={scores} onOpen={open}/>:<DayBook config={config} step={step} progress={progress} scores={dayScores} language={language} onGo={go} onDay={open}>
    <section className="panel l1a-card" aria-labelledby="l1a-heading" data-tk-step={step.id} data-tk-day={config.id}>
     <header className="l1a-top">
      <div className="l1a-top-row"><span className="eyebrow">{ut(stepGroup?.label)??config.badge}</span><span className="l1a-where">{trackGroup?`${trackGroup.ids.indexOf(step.id)+1} / ${trackGroup.ids.length}`:<>{ut(step.title)} · {index+1}/{config.steps.length}</>}</span></div>
      {trackGroup?<StepStrip track label={trackGroup.label} current={step.id} scores={dayScores} onOpen={go} items={trackGroup.ids.map((id,i)=>({id,index:config.steps.findIndex(entry=>entry.id===id),number:i+1,label:config.short[id]??config.steps.find(entry=>entry.id===id)?.title??id,locked:lock.locked.has(id)})).map(item=>item.locked?{...item,index:lock.openIndex}:item)}/>
      :<div className="l1a-bar" role="progressbar" aria-valuemin={0} aria-valuemax={config.steps.length} aria-valuenow={index+1} aria-label={ut(step.title)}><i style={{width:((index+1)/config.steps.length*100)+'%'}}/></div>}
     </header>
     {(()=>{const view=stepLocked?<LockedStep openLabel={openLabel} onOpen={()=>go(lock.openIndex)}/>:<StepViewTekrar key={config.id+':'+step.id} kursStep={step} day={config.id} badge={config.badge} partTitle={config.title} step={step} speech={speech} sound={sound} scores={dayScores} progress={progress} onScore={score} onGo={go} onPart={toPart} language={language} setInnerNext={setInnerNext} runKey={tekrarKeys(place.day).run}/>;
      return design?<OneScreenStep key={config.id+':'+step.id}>{view}</OneScreenStep>:view;})()}
     <nav className="l1a-pager" aria-label={ut('Adımlar')}>
      <button type="button" className="btn secondary" onClick={()=>go(index-1)}><ArrowLeft size={18} className="vault-direction-icon" aria-hidden="true"/>{ut(index===0?'Bütün günler':'Geri')}</button>
      <button type="button" className={'btn'+(mustFinish?' l1a-next-locked':'')} aria-describedby={mustFinish&&lockNote===step.id?'l1a-lock-note':undefined} onClick={()=>forward(index===config.steps.length-1?-1:index+1)}>{index===config.steps.length-1?<><BookOpen size={18} aria-hidden="true"/>{ut('Bütün günler')}</>:<>{ut('İleri')}<ArrowRight size={18} className="vault-direction-icon" aria-hidden="true"/></>}</button>
     </nav>
     {mustFinish&&lockNote===step.id&&<p className="l1a-lock-note" id="l1a-lock-note" role="status"><Lock size={15} aria-hidden="true"/>{ut('Önce bu alıştırmayı bitir, sonra sıradakine geçebilirsin.')}</p>}
    </section>
   </DayBook>}
  </main></div>
  <SiteFooter language={language}/>
 </div>;
}

/* ---------- the notebook: the list of days and a day's spread (like A2.1 Lektion 1) ---------- */
/** Left page: what Günlük tekrar is and how to use it. Right page: the days, newest first. */
function Contents({language,scores,onOpen}:{language:StudyLanguage;scores:Record<string,L1AScoreMap>;onOpen:(day:string,index:number)=>void}){
 const name=translate(TEKRAR_NAMES,language);
 return <section className="l1a-contents l15-contents l2-contents l5-contents tk-contents" aria-labelledby="l1a-heading">
  <LessonBook className="l1a-book l15-book l2-book l5-book" left={<>
   <div className="l1a-intro">
    <div className="l1a-intro-text">
     <span className="eyebrow" lang="de">{SITE_NAME} · Tägliche Wiederholung</span>
     <h1 id="l1a-heading" tabIndex={-1} className="lb-title">{name}</h1>
     <p className="lb-lead"><Tx text="Derste ne çalıştıysan, o günün tarihiyle burada. Her gün kendi notlarından yapılmış kısa bir ders: önce kurallar ve örnekler, sonra **alıştırmalar**, **test** ve **Konuş**."/></p>
    </div>
    <figure className="lb-photo tk-photo"><CalendarLeaf day={tekrarDayList[0]} language={language} large/></figure>
   </div>
   <section className="lb-goals" aria-labelledby="tk-how"><h2 id="tk-how">{ut('Nasıl çalışılır?')}</h2><ul>
    <li><span>{ut('Önce o günün notlarını oku: kurallar ve örnekler bir defter sayfasında.')}</span></li>
    <li><span>{ut('Sonra alıştırmaları sırayla yap: seç, cümle kur, yaz.')}</span></li>
    <li><span>{ut('Testi çöz ve Konuş ile yüksek sesle tekrar et.')}</span></li>
    <li><span>{ut('Birkaç gün sonra aynı güne dön ve testi yeniden çöz.')}</span></li>
   </ul></section>
  </>} right={<>
   <h2 className="lb-heading">{ut('Günler')}</h2>
   <ol className="lb-toc tk-days">{tekrarDayList.map(day=>{const config=days[day.id];const labels=dayLabels(day,language);return <li className="lb-toc-row" data-tk-day={day.id} key={day.id}>
    <button type="button" className="lb-toc-open" onClick={()=>onOpen(day.id,0)}>
     <CalendarLeaf day={day} language={language}/>
     <span className="lb-toc-text"><span className="tk-when">{labels.weekday} · {day.badge}</span><strong lang="de" dir="ltr">{day.title}</strong><small>{ut(day.heading)}</small><span className="lb-toc-meta">{ut('{exercises} alıştırma · {questions} soruluk test',{exercises:config.groups[1].ids.length,questions:config.testCount})}</span></span>
     <ArrowRight size={20} className="vault-direction-icon" aria-hidden="true"/>
    </button>
    <ProgressMeter progress={dayProgress(day.id,scores[day.id]??{})} language={language} label={day.badge} compact/>
   </li>;})}</ol>
  </>}/>
 </section>;
}
/** A day on the notebook: the left page (date, topic, progress, the other days) folds away after the cover; the right page has the index tabs and the step. */
function DayBook({config,step,scores,progress,language,onGo,onDay,children}:{config:DayConfig;step:TekrarStep;scores:L1AScoreMap;progress:TopicProgress;language:StudyLanguage;onGo:(index:number)=>void;onDay:(day:string,index:number)=>void;children:ReactNode}){
 const group=config.groups.find(item=>item.ids.includes(step.id));
 const exerciseIds=config.scored.filter(exercise=>config.groups[1].ids.includes(exercise.id)).map(exercise=>exercise.id);
 const testIds=config.scored.filter(exercise=>config.groups[2].ids.includes(exercise.id)).map(exercise=>exercise.id);
 const exercisesDone=exerciseIds.filter(id=>scores[id]).length;
 const done:Record<StepGroup['id'],boolean>={konu:config.groups[0].ids.every(id=>scores[id]),alistirmalar:exercisesDone>=exerciseIds.length,test:testIds.length>0&&testIds.every(id=>scores[id]),konus:!!scores.konus};
 const lock=exerciseLock(config.groups,config.steps,scores);
 const tabLocked=(id:StepGroup['id'])=>!!lock.open&&(id==='test'||id==='konus');
 const detail:Record<StepGroup['id'],string>={
  konu:ut('{n} kısa adım',{n:config.groups[0].ids.length}),
  alistirmalar:exercisesDone?ut('{done} / {total} yapıldı',{done:exercisesDone,total:exerciseIds.length}):ut('{n} alıştırma',{n:config.groups[1].ids.length}),
  test:scores.test?ut('En iyi: {right} / {total}',{right:scores.test.right,total:scores.test.total}):ut('{n} soru',{n:config.testCount}),
  konus:ut('Sesli pratik'),
 };
 const at=tekrarDayList.findIndex(day=>day.id===config.id);const newer=tekrarDayList[at-1];const older=tekrarDayList[at+1];
 const labels=dayLabels(config,language);
 const folded=step.kind!=='cover';
 return <section className={'l1a-part l15-part l2-part l5-part'+(folded?' l1a-folded':'')} aria-labelledby="l5-part-title">
  <LessonBook variant="wide" className="l1a-book l15-book l2-book l5-book lb-tabbed" left={<div className="lb-sticky">
   <button type="button" className="text-button vault-back-categories" onClick={()=>onGo(-1)}><ArrowLeft size={18} className="vault-direction-icon" aria-hidden="true"/>{translate(TEKRAR_NAMES,language)}</button>
   <span className="eyebrow">{labels.weekday} · {config.badge}</span>
   <h1 id="l5-part-title" lang="de" className="lb-title">{config.title}</h1>
   <p className="lb-lead"><Rich text={config.lead}/></p>
   <figure className="lb-photo tk-photo"><CalendarLeaf day={config} language={language} large/></figure>
   <ProgressMeter progress={progress} language={language} label={config.badge} compact/>
   <nav className="lb-pager" aria-label={ut('Günler')}>
    {older?<button type="button" className="text-button" onClick={()=>onDay(older.id,0)}><ArrowLeft size={16} className="vault-direction-icon" aria-hidden="true"/>{older.badge}</button>:<span/>}
    {newer?<button type="button" className="text-button" onClick={()=>onDay(newer.id,0)}>{newer.badge}<ArrowRight size={16} className="vault-direction-icon" aria-hidden="true"/></button>:null}
   </nav>
  </div>} right={<>
   <nav className="l12-steps" id="l1a-tabs" aria-label={ut('Bu günün bölümleri')}><ol>{config.groups.map((item,i)=><li key={item.id}><button type="button" className={'l12-step'+(group?.id===item.id?' active':'')+(done[item.id]?' done':'')+(tabLocked(item.id)?' locked':'')} aria-current={group?.id===item.id?'step':undefined} data-tk-tab={item.id} title={tabLocked(item.id)?ut('Önce alıştırmaları bitir'):undefined} onClick={()=>onGo(tabLocked(item.id)?lock.openIndex:config.steps.findIndex(entry=>entry.id===item.ids[0]))}>
    <span className="l12-step-number" aria-hidden="true">{tabLocked(item.id)?<Lock size={15}/>:done[item.id]?<Check size={16}/>:i+1}</span>
    <span className="l12-step-text"><strong>{ut(item.label)}</strong><small>{tabLocked(item.id)?ut('Önce alıştırmalar'):detail[item.id]}</small></span>
   </button></li>)}</ol></nav>
   <div className="l1a-mini-head" aria-hidden={!folded}><button type="button" className="text-button" tabIndex={folded?undefined:-1} onClick={()=>onGo(-1)}><ArrowLeft size={16} className="vault-direction-icon" aria-hidden="true"/>{translate(TEKRAR_NAMES,language)}</button><span aria-hidden="true">·</span><b>{config.badge}</b><span aria-hidden="true">·</span><span className="l1a-mini-title" lang="de">{config.title}</span></div>
   {children}
  </>}/>
 </section>;
}

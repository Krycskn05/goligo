'use client';
import {browserLanguage,rememberSiteLanguage} from '@/lib/device-language';
import {useEffect,useState} from 'react';
import {ArrowRight,Clock} from 'lucide-react';
import {SITE_NAME} from '@/lib/site-brand';
import {courseUnits,type CourseLevel} from '@/lib/textbook-curriculum';
import {englishCourseUnits} from '@/lib/english-course';
import {c} from '@/lib/category-copy';
import {vaultText} from '@/lib/object-vault-copy';
import {verbText} from '@/lib/verb-copy';
import {t,translate,studyLanguages,isStudyLanguage,type StudyLanguage} from '@/lib/study-languages';
import {languageDirection} from '@/lib/site-languages';
import {useLanguageSwitch} from './language-switch';
import {ENGLISH_COURSE_ENABLED,activeLearningLanguage,saveLearningLanguage,type LearningLanguage} from '@/lib/learning-language';
import {TopicArt} from './toon-art';
import {CourseSelector} from './course-selector';
import {SiteFooter} from './site-footer';
import {SiteHeader} from './site-header';
import {housingText} from '@/lib/housing-copy';
import type {Snapshot} from '@/lib/study';
import {api} from './study-shared';
import {housingProgress,type TopicProgress} from '@/lib/progress';
import {ProgressMeter,SidebarProgress} from './progress-ui';
import {HomeTour} from './home-tour';
import {InstallGuide} from './install-guide';
import {SiteMenu} from './site-menu';
import {SiteTour} from './site-tour';
import {GuestBanner,GuestLock} from './guest-taste';
import {GUEST_UNIT} from '@/lib/guest-parts';
import {useSyncVersion} from './lesson-sync';

/** home = the welcome page at "/" (Koko's tour of the site); units = the units catalogue at /konular. */
export type HomePage='home'|'units';

/** `guest`: a visitor without an account on /konular (the guest taste: the first part of every section is open). */
export default function CategoryStudy({page='home',guest=false}:{page?:HomePage;guest?:boolean}){
 const [language,setLanguage]=useState<StudyLanguage>('de');
 const [course,setCourse]=useState<LearningLanguage>('de');
 const [loaded,setLoaded]=useState(false);
 const switchLanguage=useLanguageSwitch(setLanguage);
 // Old links to the catalogue ("/?level=A1.2") now open it at /konular.
 useEffect(()=>{if(page!=='home')return;const level=new URLSearchParams(window.location.search).get('level');if(level==='A1.1'||level==='A1.2'||level==='A2.1')window.location.replace('/konular?level='+level);},[page]);
 // The saved language is applied once its language pack has loaded (Turkish meanwhile shows the loading line).
 useEffect(()=>{try{setCourse(activeLearningLanguage(localStorage,window.location.search));}catch{}switchLanguage(browserLanguage(),()=>setLoaded(true));},[switchLanguage]);
 useEffect(()=>{if(!loaded)return;document.documentElement.lang=language;document.documentElement.dir=languageDirection(language);rememberSiteLanguage(language);try{saveLearningLanguage(localStorage,course);}catch{}},[language,course,loaded]);
 function changeCourse(value:LearningLanguage){window.speechSynthesis?.cancel();setCourse(value);const url=new URL(window.location.href);url.searchParams.set('learn',value);window.history.replaceState(null,'',url);}
 if(!loaded)return <div className="course-loading" role="status">{SITE_NAME}…</div>;
 return <Workshop page={page} language={language} onLanguage={switchLanguage} course={course} onCourse={ENGLISH_COURSE_ENABLED?changeCourse:undefined} guest={guest}/>;
}
export function Workshop({page='units',language,onLanguage,course='de',onCourse,guest=false}:{page?:HomePage;language:StudyLanguage;onLanguage:(value:StudyLanguage)=>void;course?:LearningLanguage;onCourse?:(value:LearningLanguage)=>void;guest?:boolean}){
 const home=page==='home'&&course==='de';
 const [level,setLevel]=useState<CourseLevel>('A1.1');
 useEffect(()=>{const wanted=new URLSearchParams(window.location.search).get('level');if(wanted==='A1.2'||wanted==='A2.1')setLevel(wanted);},[]);
 const [snapshot,setSnapshot]=useState<Snapshot|null>(null);
 // Progress is read from the signed-in learner's saved answers; it stays hidden if they cannot be loaded.
 // The home page only introduces the site, so it loads no progress.
 // Coming back to the tab (or with the browser's back button) reads everything again, so work done on another device or
 // in another tab shows without a reload (the learner asked, 2 November 2026).
 const [back,setBack]=useState(0);
 useEffect(()=>{
  const visible=()=>{if(document.visibilityState==='visible')setBack(n=>n+1);};const shown=(event:PageTransitionEvent)=>{if(event.persisted)setBack(n=>n+1);};
  document.addEventListener('visibilitychange',visible);window.addEventListener('pageshow',shown);
  return()=>{document.removeEventListener('visibilitychange',visible);window.removeEventListener('pageshow',shown);};
 },[]);
 useEffect(()=>{if(course!=='de'||home){setSnapshot(null);return;}let alive=true;api(undefined,'stats=1&tz='+new Date().getTimezoneOffset(),'de').then(next=>{if(alive)setSnapshot(next);}).catch(()=>{if(alive)setSnapshot(null);});return()=>{alive=false;};},[course,home,back]);
 // Lektion 12 keeps its progress in this browser; its helpers load only when the catalogue needs them.
 const [ausbildung,setAusbildung]=useState<TopicProgress|null>(null);
 // Lektion 1 (Teil A and B) keeps its scores in the browser (lib/willkommen-progress.ts): read them here for the unit card.
 const [willkommen,setWillkommen]=useState<TopicProgress|null>(null);
 // Lektion 15 (Teil A since 30 October 2026) keeps its scores in the browser, too (lib/stadt-progress.ts).
 const [stadt,setStadt]=useState<TopicProgress|null>(null);
 // Lektion 2 (Teil A–D since 2 November 2026) keeps its scores in the browser, too (lib/berufe-progress.ts).
 const [berufe,setBerufe]=useState<TopicProgress|null>(null);
 // Lektion 3 (Teil A–D since 5 November 2026) keeps its scores in the browser, too (lib/orte-progress.ts).
 const [orte,setOrte]=useState<TopicProgress|null>(null);
 // Lektion 4 (Teil A–D since 8 November 2026) keeps its scores in the browser, too (lib/familie-progress.ts).
 const [familie,setFamilie]=useState<TopicProgress|null>(null);
 // Lektion 5 (Teil A–D since 8 November 2026) keeps its scores in the browser, too (lib/alltag-progress.ts).
 const [alltag,setAlltag]=useState<TopicProgress|null>(null);
 // A2.1 · Lektion 1 (Teil A since 7 December 2026) keeps its scores in the browser, too (lib/kurs-progress.ts).
 const [kurs,setKurs]=useState<TopicProgress|null>(null);
 const synced=useSyncVersion(); // lesson progress from another device (app/lesson-sync.tsx)
 const seen=synced*1000+back; // read the browser's lesson progress again after a sync or when the learner comes back
 useEffect(()=>{if(course!=='de'||home){setStadt(null);return;}let alive=true;import('@/lib/stadt-progress').then(({readLessonFifteenProgress})=>{if(alive)setStadt(readLessonFifteenProgress());}).catch(()=>{});return()=>{alive=false;};},[course,home,seen]);
 useEffect(()=>{if(course!=='de'||home){setOrte(null);return;}let alive=true;import('@/lib/orte-progress').then(({readLessonThreeProgress})=>{if(alive)setOrte(readLessonThreeProgress());}).catch(()=>{});return()=>{alive=false;};},[course,home,seen]);
 useEffect(()=>{if(course!=='de'||home){setFamilie(null);return;}let alive=true;import('@/lib/familie-progress').then(({readLessonFourProgress})=>{if(alive)setFamilie(readLessonFourProgress());}).catch(()=>{});return()=>{alive=false;};},[course,home,seen]);
 useEffect(()=>{if(course!=='de'||home){setKurs(null);return;}let alive=true;import('@/lib/kurs-progress').then(({readKursLessonProgress})=>{if(alive)setKurs(readKursLessonProgress());}).catch(()=>{});return()=>{alive=false;};},[course,home,seen]);
 useEffect(()=>{if(course!=='de'||home){setAlltag(null);return;}let alive=true;import('@/lib/alltag-progress').then(({readLessonFiveProgress})=>{if(alive)setAlltag(readLessonFiveProgress());}).catch(()=>{});return()=>{alive=false;};},[course,home,seen]);
 useEffect(()=>{if(course!=='de'||home){setBerufe(null);return;}let alive=true;import('@/lib/berufe-progress').then(({readLessonTwoProgress})=>{if(alive)setBerufe(readLessonTwoProgress());}).catch(()=>{});return()=>{alive=false;};},[course,home,seen]);
 useEffect(()=>{if(course!=='de'||home){setWillkommen(null);return;}let alive=true;import('@/lib/willkommen-progress').then(({readLessonOneProgress})=>{if(alive)setWillkommen(readLessonOneProgress());}).catch(()=>{});return()=>{alive=false;};},[course,home,seen]);
 useEffect(()=>{if(course!=='de'||home){setAusbildung(null);return;}let alive=true;import('@/lib/ausbildung-progress').then(({lessonProgress})=>{let scores={};try{scores=JSON.parse(localStorage.getItem('lernkoko-l12-scores')??'{}')??{};}catch{}if(alive)setAusbildung(lessonProgress(scores));}).catch(()=>{});return()=>{alive=false;};},[course,home,seen]);
 const allUnits=course==='en'?englishCourseUnits:courseUnits;
 const units=allUnits.filter(unit=>unit.level===level);
 return <div className="category-app toon-app" dir={languageDirection(language)} lang={language}>
  <a className="skip-link" href="#main">{t(language,'skip')}</a>
  <SiteHeader language={language} languages={studyLanguages} onLanguage={value=>{if(isStudyLanguage(value))onLanguage(value);}} homeHref={'/?learn='+course} homeLabel={t(language,'home')} showHome={false} guest={guest}/>
  <div className="work-layout"><aside className="work-sidebar"><SiteMenu language={language} current={home?'home':'units'} course={course} unitsHref={home?'/konular':'#curriculum'}/><InstallGuide language={language}/>{course==='de'&&!home&&snapshot?.stats&&<SidebarProgress stats={snapshot.stats} reviews={snapshot.reviews} language={language} housingLabel={housingText(language,'title')} vaultLabel={vaultText(language,'vaultTitle')} verbsLabel={verbText(language,'verbsTitle')}/>}</aside>
   <main id="main" className="work-main" tabIndex={-1}>
    {guest&&<GuestBanner language={language} back="/konular"/>}
    {onCourse&&<CourseSelector course={course} language={language} onChange={onCourse}/>}
    {home?<><HomeTour language={language}/><SiteTour language={language}/></>:<>
    {/* The "Almanca Eğitimi · Üniteler ve konular" banner with its picture was removed at the learner's request
        (30 October 2026): the notebook starts at the top; the heading stays for screen readers. */}
    <h1 id="work-heading" className="sr-only" tabIndex={-1}>{c(language,'catalogTitle')}</h1>
    {/* The catalogue as a spiral notebook: level tabs, ruled paper, unit photos taped onto the page. */}
    <section id="curriculum" className="nb" aria-labelledby="curriculum-heading">
     <div className="nb-tabs" role="group" aria-label={c(language,'levelLabel')}>{(course==='de'?['A1.1','A1.2','A2.1'] as const:['A1.1','A1.2'] as const).map(value=><button type="button" key={value} className={level===value?'active':''} aria-pressed={level===value} onClick={()=>setLevel(value)}><strong>{value}</strong><span>{c(language,'categories')}</span></button>)}</div>
     <div className="nb-book">
      <div className="nb-spiral" aria-hidden="true">{Array.from({length:30},(_,i)=><span key={i}/>)}</div>
      <div className="nb-page">
       <h2 id="curriculum-heading" className="nb-title">{level} · {c(language,'categories')}</h2>
       <ul className="nb-grid">{units.map((unit,i)=>{const title=translate(unit.names,language);const lesson=course==='de'?unit.id==='book-01'?'/a1-1/willkommen':unit.id==='book-02'?'/a1-1/berufe':unit.id==='book-03'?'/a1-1/orte-und-dinge':unit.id==='book-04'?'/a1-1/familie':unit.id==='book-05'?'/a1-1/alltag-und-freizeit':unit.id==='a21-01'?'/a2-1/unser-neuer-kurs':unit.id==='book-11'?'/a1-2/ev-ve-yasam':unit.id==='book-12'?'/a1-2/ausbildung':unit.id==='book-15'?'/a1-2/wege-in-der-stadt':null:null;const progress=course!=='de'?null:unit.id==='book-01'?willkommen:unit.id==='book-02'?berufe:unit.id==='book-03'?orte:unit.id==='book-04'?familie:unit.id==='book-05'?alltag:unit.id==='a21-01'?kurs:unit.id==='book-11'&&snapshot?housingProgress('all',snapshot.reviews):unit.id==='book-12'?ausbildung:unit.id==='book-15'?stadt:null;
        return <li className={'nb-card tape-'+(i%4)+(lesson?' has-lesson':'')} key={unit.id} data-unit={unit.id}>
         <span className="nb-tape" aria-hidden="true"/>
         <div className="nb-photo"><TopicArt id={unit.id.replace(/^en-/,'')} title={title}/></div>
         <span className="nb-num" lang={course} dir="ltr">{course==='de'?'Lektion':'Unit'} {unit.number}</span>
         <h3>{title}</h3>{language!==course&&<p lang={course} dir="ltr">{unit.de}</p>}
         {progress&&<ProgressMeter progress={progress} language={language} label={title} compact/>}
         {lesson&&guest&&unit.id!==GUEST_UNIT?<GuestLock language={language} back={lesson}/>:lesson?<a className="btn small housing-open" href={lesson} data-l12-open={unit.id==='book-12'?'':undefined}>{housingText(language,unit.id==='book-15'?'openA':'open')}</a>:<span className="nb-soon"><Clock size={15} aria-hidden="true"/>{c(language,'comingSoon')}</span>}
        </li>;})}</ul>
      </div>
     </div>
    </section>
    </>}
   </main>
  </div><SiteFooter language={language}/>
 </div>;
}

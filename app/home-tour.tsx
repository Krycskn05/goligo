'use client';
import type {ReactNode} from 'react';
import {NavIcon,type NavIconName} from './nav-icons';
import type {StudyLanguage} from '@/lib/study-languages';
import {homeText,type HomeCopyKey} from '@/lib/home-copy';
import {c} from '@/lib/category-copy';
import {vaultText} from '@/lib/object-vault-copy';
import {verbText} from '@/lib/verb-copy';
import {objectVocabulary} from '@/lib/object-course';
import {verbs} from '@/lib/verb-course';
import {gameIds} from '@/lib/verb-games';
import {gameNameList} from '@/lib/game-names';
import {fillText} from '@/lib/copy-fill';
import {HOME_COVERS,HOME_COVERS_PC} from '@/lib/site-pictures';

type Part={id:string;icon:NavIconName;href:string;title:string;de:string;text:string;art:ReactNode};

/** The main parts of the site, exactly the items of the left menu, in the same order (no lessons inside them). */
function siteParts(language:StudyLanguage):Part[]{
 const h=(key:HomeCopyKey)=>homeText(language,key);
 // Each card has its own cover, the learner's panoramic picture for that part, always the same (lib/site-pictures.ts,
 // 5 November 2026): tablets and computers get the cut for their lower frames (HOME_COVERS_PC), phones the 2:1 cut.
 // Two plain pictures, and the style sheet shows the one for the screen (app/koko-theme.css, WIDE_MEDIA): inside a
 // picture element the covers did not show on the learner's iPhone (5 November 2026: "Hâlâ görünmüyor"); a plain lazy
 // img always did. The hidden one is not loaded.
 const art=(id:keyof typeof HOME_COVERS)=><>
  <img className="ht-cover-phone" src={HOME_COVERS[id]} alt="" width={1200} height={600} loading="lazy" decoding="async"/>
  <img className="ht-cover-wide" src={HOME_COVERS_PC[id]} alt="" width={id==='units'?2600:1200} height={520} loading="lazy" decoding="async"/>
 </>;
 return [
  {id:'units',icon:'units',href:'/konular',title:c(language,'catalogTitle'),de:'A1.1 · A1.2 · A2.1',text:h('unitsText'),art:art('units')},
  {id:'vault',icon:'vault',href:'/ev-esyalar?learn=de',title:vaultText(language,'vaultTitle'),de:vaultText(language,'objectsCount',{n:objectVocabulary.length}),text:h('vaultText'),art:art('vault')},
  {id:'verbs',icon:'verbs',href:'/fiiller',title:verbText(language,'workshopTitle'),de:verbText(language,'verbsCount',{n:verbs.length}),text:h('verbsText'),art:art('verbs')},
  {id:'games',icon:'games',href:'/oyunlar',title:verbText(language,'gamesTitle'),de:verbText(language,'gamesCount',{n:gameIds.length}),text:fillText(h('gamesText'),{n:gameIds.length,names:gameNameList(language)}),art:art('games')},
  {id:'mistakes',icon:'mistakes',href:'/yanlislarim',title:verbText(language,'mistakesTitle'),de:verbText(language,'reviewShort'),text:h('mistakesText'),art:art('mistakes')},
 ];
}

/**
 * The home page a signed-in learner sees first (design "Resimli tanıtım", as the learner chose): one picture card per
 * main part of the site (the items of the left menu; the lessons inside them are not shown here), all on one screen —
 * the welcome box and the heading above the cards were removed at the learner's request (25 October 2026).
 * The whole card is the link. Nothing to study or track here; the units catalogue is at /konular.
 */
export function HomeTour({language}:{language:StudyLanguage}){
 const h=(key:HomeCopyKey)=>homeText(language,key);
 return <div className="ht" data-home-tour="">
  {/* The welcome box and the "Sitede neler var?" heading were removed (the learner asked, 25 October 2026): the cards fill
      one screen. The page keeps its heading for screen readers. */}
  <h1 id="work-heading" className="sr-only" tabIndex={-1}>{h('welcome')}</h1>
  <ul className="ht-grid">{siteParts(language).map(part=><li key={part.id} data-home-part={part.id}>
   <a className="ht-card panel" href={part.href}>
    <span className="ht-art" aria-hidden="true">{part.art}</span>
    <span className="ht-name"><NavIcon name={part.icon}/><strong>{part.title}</strong></span>
    <small>{part.de}</small>
    <span className="ht-text">{part.text}</span>
   </a>
  </li>)}</ul>
 </div>;
}

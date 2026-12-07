import KursStudy from '../../kurs-study';
import {SITE_NAME} from '@/lib/site-brand';
import {getChatGPTUser} from '../../chatgpt-auth';
export const dynamic='force-dynamic';
export const metadata={title:'Unser neuer Kurs · Lektion 1 · A2.1 · '+SITE_NAME,description:'A2.1 · Lektion 1 „Unser neuer Kurs“, Teil A – Sagen wir du oder Sie?: sich vorstellen (seit drei Monaten), du / ihr / Sie, sich im Kurs einigen, vergleichen (gleich, ähnlich, anders), Aufgaben verteilen, W-Fragen und das Verb auf Position 2; Wörter, Themen, neun Übungen, ein Test und Sprechen.'};
/** A2.1 · Lektion 1 (members; the page asks a visitor to sign in like every unit after Lektion 1). */
export default async function KursPage(){return <KursStudy guest={!(await getChatGPTUser())}/>;}

import KursStudy from '../../kurs-study';
import {SITE_NAME} from '@/lib/site-brand';
import {getChatGPTUser} from '../../chatgpt-auth';
export const dynamic='force-dynamic';
export const metadata={title:'Unser neuer Kurs · Lektion 1 · A2.1 · '+SITE_NAME,description:'A2.1 · Lektion 1 „Unser neuer Kurs“ in vier Teilen: A – Sagen wir du oder Sie? (sich vorstellen, du / ihr / Sie, vergleichen, W-Fragen), B – Wie war der erste Tag? (Gefühle, Perfekt, be- / er- / ver-, alle Formen des Partizip II), C – Alle sind herzlich willkommen! (alle / viele / einige / niemand, Imperativ mit ihr, man muss / man darf nicht), D – Erzähl doch eine Geschichte. (eine Bildgeschichte, sein oder haben, -lich oder -ig, Alles klar?); Wörter, Themen, Übungen, Tests und Sprechen.'};
/** A2.1 · Lektion 1 (members; the page asks a visitor to sign in like every unit after Lektion 1). */
export default async function KursPage(){return <KursStudy guest={!(await getChatGPTUser())}/>;}

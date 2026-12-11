import TekrarStudy from '../tekrar-study';
import {SITE_NAME} from '@/lib/site-brand';
import {getChatGPTUser} from '../chatgpt-auth';
export const dynamic='force-dynamic';
export const metadata={title:'Günlük tekrar · Tägliche Wiederholung · '+SITE_NAME,description:'Günlük tekrar: Almanca kursunda her gün çalışılanlar, o günün tarihiyle — notlar, alıştırmalar (seç, cümle kur, yaz), test ve Konuş. 09.12.2026 Das Datum · 10.12.2026 W-Fragen · 11.12.2026 Indirekte Fragen.'};
/** Günlük tekrar (members; the page asks a visitor to sign in like every unit after Lektion 1). */
export default async function TekrarPage(){return <TekrarStudy guest={!(await getChatGPTUser())}/>;}

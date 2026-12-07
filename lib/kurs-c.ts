/**
 * A2.1 · Lektion 1 „Unser neuer Kurs“, Teil C – Alle sind herzlich willkommen! A neighbourhood house (Nachbarschaftshaus)
 * and what you can do there (man kann …), how many: alle / viele / einige / niemand (and the verb after them), asking a
 * group: the imperative with ihr (Macht bitte das Licht aus!), rules with man muss / man darf nicht, the house rules and
 * the rules of the learner's own course. Our own texts after the topics of the learner's A2.1 Kursbuch and Arbeitsbuch
 * (7 December 2026); the house, its web page and its rules are ours, the people the site's.
 */
import {T,check,row,listWord,line,choiceLine,gap,type KursPart,type Word} from './kurs-types';
import {kursCovers,kursPic} from './kurs-pictures';

/** The words of the neighbourhood house (cards with the learner's pictures). */
export const wordsC:Word[]=[
 {de:'das Nachbarschaftshaus',plural:'Nachbarschaftshäuser',tr:T('mahalle evi (herkese açık buluşma yeri)'),emoji:'🏠',pic:kursPic.cHaus},
 {de:'das Viertel',plural:'Viertel',tr:T('semt, mahalle'),emoji:'🏘️',pic:kursPic.cViertel},
 {de:'die Veranstaltung',plural:'Veranstaltungen',tr:T('etkinlik'),emoji:'🎉',pic:kursPic.cVeranstaltung},
 {de:'die Ausstellung',plural:'Ausstellungen',tr:T('sergi'),emoji:'🖼️',pic:kursPic.cAusstellung},
 {de:'der Kursraum',plural:'Kursräume',tr:T('kurs odası, sınıf'),emoji:'🏫',pic:kursPic.cKursraum},
 {de:'der Papierkorb',plural:'Papierkörbe',tr:T('kâğıt çöp kutusu'),emoji:'🗑️',pic:kursPic.cPapierkorb},
 {de:'das Licht',tr:T('ışık'),emoji:'💡',pic:kursPic.cLicht},
 {de:'der Strom',tr:T('elektrik (akımı)'),emoji:'🔌',pic:kursPic.cStrom},
 {de:'die Kasse',plural:'Kassen',tr:T('kasa, para kutusu'),emoji:'🪙',pic:kursPic.cKasse},
 {de:'die Regel',plural:'Regeln',tr:T('kural'),emoji:'📜',pic:kursPic.cRegel},
];
/** The web page of the house, read by Nora (Konu 1, Alıştırma 1). */
const hausSeite=[
 row('Das Nachbarschaftshaus am Kanal – der interkulturelle Treffpunkt in Wedding.','Kanal Mahalle Evi – Wedding’deki kültürlerarası buluşma yeri.'),
 row('Unser Haus ist jeden Tag ab neun Uhr für alle geöffnet.','Evimiz her gün saat dokuzdan itibaren herkese açık.'),
 row('Bei uns treffen Sie viele verschiedene Menschen: Kinder, Jugendliche und Erwachsene, mit Arbeit und ohne Arbeit.','Bizde çok farklı insanlarla karşılaşırsınız: çocuklar, gençler ve yetişkinler, çalışanlar ve çalışmayanlar.'),
 row('Viele kommen aus Berlin, einige kommen aus anderen Städten und viele kommen aus anderen Ländern.','Birçoğu Berlin’den, bazıları başka şehirlerden, birçoğu da başka ülkelerden geliyor.'),
 row('Unser Café ist jeden Tag offen. Trinken Sie einen Tee und lernen Sie Ihre Nachbarn kennen!','Kafemiz her gün açık. Bir çay için ve komşularınızla tanışın!'),
 row('Sie brauchen Rat oder Unterstützung? Niemand kann alle Probleme allein lösen. Zusammen sind wir stark!','Tavsiyeye ya da desteğe mi ihtiyacınız var? Kimse bütün sorunları tek başına çözemez. Birlikte güçlüyüz!'),
 row('Unser Team spricht viele Sprachen: Arabisch, Türkisch, Polnisch, Englisch … und alle sprechen Deutsch.','Ekibimiz birçok dil konuşuyor: Arapça, Türkçe, Lehçe, İngilizce … ve hepsi Almanca konuşuyor.'),
];
/** The rules on the door (Konu 5). */
const hausordnung=[
 row('Alle Menschen sind willkommen.','Herkes hoş karşılanır.'),
 row('Rauchen ist im Haus nicht erlaubt.','Evin içinde sigara içmek yasak.'),
 row('Räumt bitte nach dem Kurs den Kursraum auf und macht die Tische sauber.','Lütfen kurstan sonra kurs odasını toplayın ve masaları temizleyin.'),
 row('Macht bitte immer das Licht aus. Strom ist teuer!','Lütfen ışığı hep kapatın. Elektrik pahalı!'),
 row('Das Café ist offen für alle. Gebt bitte etwas Geld in die Kasse oder bringt Tee mit.','Kafe herkese açık. Lütfen kasaya biraz para atın ya da çay getirin.'),
 row('Habt ihr Ideen für eine Veranstaltung? Sprecht bitte mit Nora.','Bir etkinlik fikriniz mi var? Lütfen Nora ile konuşun.'),
];
/** The rules of a flat share (Alıştırma 5): the words in a mixed order and the sentences that are accepted. */
const wgRegeln:readonly (readonly [words:string,answers:string[]])[]=[
 ['aus · die Schuhe · zieht · Bitte',['Bitte zieht die Schuhe aus.','Zieht bitte die Schuhe aus.']],
 ['nicht · im Haus · raucht · Bitte',['Bitte raucht nicht im Haus.','Bitte raucht im Haus nicht.','Raucht bitte nicht im Haus.','Raucht bitte im Haus nicht.']],
 ['ab · die Tür · schließt · Bitte',['Bitte schließt die Tür ab.','Schließt bitte die Tür ab.']],
 ['sauber · nach dem Kochen · macht · Bitte · die Küche',['Bitte macht nach dem Kochen die Küche sauber.','Bitte macht die Küche nach dem Kochen sauber.','Macht bitte nach dem Kochen die Küche sauber.','Macht bitte die Küche nach dem Kochen sauber.']],
 ['Musik · nicht zu laut · hört · Bitte',['Bitte hört nicht zu laut Musik.','Bitte hört Musik nicht zu laut.','Hört bitte nicht zu laut Musik.','Hört bitte Musik nicht zu laut.']],
 ['regelmäßig · putzt · das Bad · Bitte',['Bitte putzt regelmäßig das Bad.','Bitte putzt das Bad regelmäßig.','Putzt bitte regelmäßig das Bad.','Putzt bitte das Bad regelmäßig.']],
];
const OWN_KEY='lernkoko-a21l1c-own';
const ownWe=/^wir( [a-z0-9]+)+$/;
const ownPlease=/^bitte [a-z]+t( [a-z0-9]+)*$/;
const ownMan=/^man (muss|darf nicht|darf|kann)( [a-z0-9]+)+$/;
const ownRules=/^(die regeln?|das|ich|wir)( [a-z]+)+$/;

export const partC:KursPart={
 id:'c',badge:'C',title:'Alle sind herzlich willkommen!',
 lead:T('Bir mahalle evi, **alle · viele · einige · niemand**, gruba rica: **Macht bitte das Licht aus!** ve kurallar: **Man muss … · Man darf nicht …**'),
 cover:kursCovers.c,coverAlt:T('Mahalle evinin kafesinde Nora gülerek kapıyı açıyor; içeride Aisha, Omar ve Yasemin çay içip sohbet ediyor'),
 short:{'richtig-falsch':T('Doğru mu, yanlış mı?'),'wie-viele':T('Kaç kişi?'),'imperativ':T('Rica: ihr'),'hausregeln':T('Kuralları tamamla'),'wg-regeln':T('Ev kuralları'),'buero':'muss / darf nicht','schreiben':T('Doğru yaz'),'und-du':T('Şimdi sen')},
 steps:[
  {id:'kapak',title:T('Kapak'),kind:'cover',cover:{
   intro:T('Berlin’de birçok semtin bir mahalle evi var: kafe, kurslar, danışmanlık, etkinlikler. Herkes gelebilir! Nora orada gönüllü çalışıyor ve Omar’a evi gösteriyor. Bir evin kurallarını anlayacak, gruba rica etmeyi ve kendi kursunun kurallarını yazmayı öğreneceksin.'),
   learn:[T('Bir mahalle evini tanımak: *Das Nachbarschaftshaus ist für alle offen.*'),T('Kaç kişi? *alle · viele · einige · niemand*'),T('Gruba rica: *Macht bitte das Licht aus!*'),T('Kuralları söylemek: *Man muss pünktlich sein. · Man darf nicht rauchen.*'),T('Kursun kurallarını birlikte koymak: *Wir kommen pünktlich.*')],
   cast:['nora','omar','aisha','yasemin','mei','rami','paul'],
  }},
  {id:'karten',title:T('Kelimeler: resimli kartlar'),kind:'teach',kicker:'Wortschatz · Im Nachbarschaftshaus',heading:T('Mahalle evinde'),
   lead:T('Karta dokun: tekili ve çoğulu okunur. Artikeli ve çoğulu birlikte ezberle.'),
   blocks:[
    {t:'cards',words:wordsC},
    {t:'h',text:T('Her kelime bir cümlede')},
    {t:'rows',rows:[
     row('Das Nachbarschaftshaus ist jeden Tag offen.','Mahalle evi her gün açık.'),row('Ich wohne gern in meinem Viertel.','Semtimde oturmayı seviyorum.'),
     row('Heute Abend gibt es eine Veranstaltung.','Bu akşam bir etkinlik var.'),row('Die Ausstellung zeigt Fotos aus dem Viertel.','Sergi semtten fotoğraflar gösteriyor.'),
     row('Bitte räumt den Kursraum auf.','Lütfen kurs odasını toplayın.'),row('Der Papierkorb muss leer sein.','Çöp kutusu boş olmalı.'),
     row('Macht bitte das Licht aus!','Lütfen ışığı kapatın!'),row('Strom ist teuer!','Elektrik pahalı!'),
     row('Bitte gebt etwas Geld in die Kasse.','Lütfen kasaya biraz para atın.'),row('Das ist eine wichtige Regel.','Bu önemli bir kural.'),
    ]},
   ]},
  {id:'woerter',title:T('Kelimeler: diğerleri'),kind:'teach',kicker:'Wortschatz · Wörter',heading:T('Buluşma, destek ve kurallar'),
   lead:T('Satıra dokun: önce kelime, sonra örnek cümle okunur.'),
   blocks:[{t:'list',words:[
    listWord('interkulturell','kültürlerarası','Das ist ein interkultureller Treffpunkt.','Bu kültürlerarası bir buluşma yeri.'),
    listWord('verschieden','farklı, çeşitli','Hier treffen sich verschiedene Menschen.','Burada farklı insanlar buluşuyor.'),
    listWord('die Nachbarschaft','komşuluk, yakın çevre','Ich lerne Menschen aus der Nachbarschaft kennen.','Yakın çevreden insanlarla tanışıyorum.'),
    listWord('der Treffpunkt','buluşma yeri','Das Café ist unser Treffpunkt.','Kafe bizim buluşma yerimiz.'),
    listWord('der Rat','tavsiye, öğüt','Ich brauche einen Rat.','Bir tavsiyeye ihtiyacım var.'),
    listWord('die Unterstützung','destek, yardım','Hier bekommt man Unterstützung.','Burada destek alınıyor.'),
    listWord('beraten','danışmanlık yapmak, yol göstermek','Wir beraten Sie gern.','Size memnuniyetle yol gösteririz.'),
    listWord('Probleme lösen','sorunları çözmek','Zusammen lösen wir Probleme.','Sorunları birlikte çözeriz.'),
    listWord('stark','güçlü','Zusammen sind wir stark.','Birlikte güçlüyüz.'),
    listWord('offen','açık','Das Café ist offen für alle.','Kafe herkese açık.'),
    listWord('geöffnet / geschlossen','açık / kapalı (dükkân, kurum)','Das Haus ist ab zehn Uhr geöffnet.','Ev saat ondan itibaren açık.'),
    listWord('sauber machen','temizlemek','Macht bitte die Tische sauber.','Lütfen masaları temizleyin.'),
    listWord('leer','boş','Der Papierkorb ist leer.','Çöp kutusu boş.'),
    listWord('aufräumen','toplamak, düzenlemek','Wir räumen den Kursraum auf.','Kurs odasını topluyoruz.'),
    listWord('ausmachen','kapatmak (ışık, cihaz)','Ich mache das Licht aus.','Işığı kapatıyorum.'),
    listWord('rauchen','sigara içmek','Hier darf man nicht rauchen.','Burada sigara içilmez.'),
    listWord('erlaubt / nicht erlaubt','izinli / yasak','Rauchen ist nicht erlaubt.','Sigara içmek yasak.'),
    listWord('aufpassen','dikkat etmek','Wir passen im Unterricht auf.','Derste dikkat ederiz.'),
    listWord('leise / laut','sessiz / gürültülü, yüksek sesle','Bitte telefoniert leise.','Lütfen telefonda alçak sesle konuşun.'),
    listWord('die Wohngemeinschaft (WG)','ortak ev (birkaç kişinin paylaştığı daire)','In unserer WG wohnen vier Leute.','Ortak evimizde dört kişi oturuyor.'),
    listWord('kontaktieren','iletişime geçmek','Kontaktiert bitte Nora.','Lütfen Nora ile iletişime geçin.'),
   ]}]},
  {id:'kontrol',title:T('Kelime kontrolü'),kind:'teach',kicker:'Wortschatz · Kontrolle',heading:T('Kelimeleri hatırlıyor musun?'),
   lead:T('Hızlı bir kontrol, puanı yok. Yanlış olursa doğrusu yeşil görünür.'),
   blocks:[{t:'checks',title:T('8 kısa soru'),items:[
    check(T('etkinlik'),['die Veranstaltung','die Ausstellung','die Unterstützung']),
    check(T('semt, mahalle'),['das Viertel','der Strom','die Kasse']),
    check('aufräumen',[T('toplamak, düzenlemek'),T('dikkat etmek'),T('kapatmak (ışık, cihaz)')],''),
    check('„Strom ist teuer!“',[T('Elektrik pahalı!'),T('Işık açık!'),T('Su pahalı!')],''),
    check(T('boş'),['leer','offen','stark']),
    check('nicht erlaubt',[T('yasak'),T('açık'),T('temiz')],''),
    check(T('tavsiye, öğüt'),['der Rat','die Regel','der Treffpunkt']),
    check('verschieden',[T('farklı, çeşitli'),T('kültürlerarası'),T('güçlü')],''),
   ]}]},
  {id:'haus-konu',title:T('Mahalle evi'),kind:'teach',kicker:T('Konu 1 · Das Nachbarschaftshaus'),heading:T('Mahalle evi nedir?'),
   blocks:[
    {t:'p',text:T('Almanya’da birçok semtte bir *Nachbarschaftshaus* (mahalle evi) ya da *Kulturzentrum* (kültür merkezi) vardır. Herkes gelebilir: kurslar, kafe, danışmanlık, etkinlikler. Yeni gelenler için Almanca konuşmak ve insanlarla tanışmak için harika bir yer.')},
    {t:'h',text:T('Bir mahalle evinin internet sayfası')},
    {t:'p',text:T('Nora, evin internet sayfasını okuyor. Önemli kelimeler: *geöffnet, verschieden, Rat, Unterstützung, stark*.')},
    {t:'rows',who:'nora',all:true,rows:hausSeite},
    {t:'h',text:T('Orada ne yapılabilir?')},
    {t:'rows',rows:[row('Man kann Leute treffen und Deutsch sprechen.','İnsanlarla buluşulabilir ve Almanca konuşulabilir.'),row('Man kann einen Kurs machen.','Bir kursa katılınabilir.'),row('Man bekommt Rat und Unterstützung bei Problemen.','Sorunlarda tavsiye ve destek alınır.'),row('Man kann im Café Tee oder Kaffee trinken.','Kafede çay ya da kahve içilebilir.')]},
    {t:'note',text:T('*man* = genel özne („insan, kişi“). *Man kann …* = „… yapılabilir“. Fiil hep *er/sie* biçiminde: ~man kann, man bekommt~')},
    {t:'checks',items:[
     check(T('Ev ne zaman açık?'),['Jeden Tag ab neun Uhr.','Nur am Wochenende.','Jeden Tag bis neun Uhr.'],'Unser Haus ist jeden Tag ab neun Uhr für alle geöffnet.'),
     check('„Zusammen sind wir stark.“',[T('Birlikte güçlüyüz.'),T('Biz büyük bir aileyiz.'),T('Hepimiz Almanca konuşuyoruz.')],''),
    ]},
   ]},
  {id:'wie-viele-konu',title:'alle, viele, einige, niemand',kind:'teach',kicker:T('Konu 2 · alle, viele, einige, niemand'),heading:T('Kaç kişi?'),
   blocks:[
    {t:'p',text:T('Bir gruptan kaç kişinin bir şey yaptığını söylemek için dört kelime yeter. Kursta 12 kişi olduğunu düşün:')},
    {t:'table',head:['',T('kaç kişi?'),'Deutsch',T('anlamı')],rows:[['🟢🟢🟢🟢🟢🟢','12 / 12','alle',T('hepsi, herkes')],['🟢🟢🟢🟢⚪⚪','9 / 12','viele',T('birçoğu')],['🟢🟢⚪⚪⚪⚪','4 / 12','einige',T('bazıları, birkaçı')],['⚪⚪⚪⚪⚪⚪','0 / 12','niemand',T('hiç kimse')]],
     say:['alle','viele','einige','niemand']},
    {t:'h',text:T('Fiile dikkat!')},
    {t:'p',text:T('*alle, viele, einige* çoğuldur → fiil *wir/sie* biçiminde (*-en*). *niemand* tekildir → fiil *er/sie* biçiminde (*-t*).')},
    {t:'rows',rows:[row('Alle kommen pünktlich.','Herkes zamanında geliyor.'),row('Viele arbeiten gern in Gruppen.','Birçoğu grup halinde çalışmayı seviyor.'),row('Einige lesen lieber allein.','Bazıları tek başına okumayı tercih ediyor.'),row('Niemand macht gern Grammatik-Übungen!','Kimse gramer alıştırması yapmayı sevmiyor!')]},
    {t:'warn',text:T('*niemand* zaten „hiç kimse“ demek; ayrıca *nicht* ekleme: ~Niemand hat Wein getrunken.~ Doğru. ~Niemand hat nicht Wein getrunken.~ Yanlış.')},
    {t:'checks',items:[
     check(T('12 kişiden 12’si geldi:'),['Alle sind gekommen.','Viele sind gekommen.','Einige sind gekommen.']),
     check('Niemand ___ Zeit.',['hat','haben','habt'],'Niemand hat Zeit.'),
    ]},
   ]},
  {id:'imperativ-konu',title:T('Rica: ihr'),kind:'teach',kicker:T('Konu 3 · Imperativ mit ihr'),heading:T('Birden çok kişiye rica: *ihr*'),
   blocks:[
    {t:'p',text:T('Kurallar ve ricalar çoğunlukla emir kipiyle (*Imperativ*) söylenir. *du* ve *Sie* biçimlerini A1’de gördük. Tanıdığın birden çok kişiye (*ihr*) söylerken: *ihr* biçimini al, *ihr* kelimesini at.')},
    {t:'table',head:['du','ihr','Sie'],rows:[['Mach das Licht aus!','Macht das Licht aus!','Machen Sie das Licht aus!'],['Räum auf!','Räumt auf!','Räumen Sie auf!'],['Bring Tee mit!','Bringt Tee mit!','Bringen Sie Tee mit!'],['Gib Geld in die Kasse!','Gebt Geld in die Kasse!','Geben Sie Geld in die Kasse!']],
     say:['Mach das Licht aus! Macht das Licht aus! Machen Sie das Licht aus!','Räum auf! Räumt auf! Räumen Sie auf!','Bring Tee mit! Bringt Tee mit! Bringen Sie Tee mit!','Gib Geld in die Kasse! Gebt Geld in die Kasse! Geben Sie Geld in die Kasse!']},
    {t:'p',text:T('Kural basit: *ihr macht* → *Macht!* · *ihr räumt auf* → *Räumt … auf!* Ayrılan ön ek (*aus, auf, mit*) yine en sona gider.')},
    {t:'note',text:T('*bitte* eklersen kibar olur: ~Macht bitte das Licht aus!~ · ~Bitte räumt den Kursraum auf.~')},
    {t:'checks',items:[
     check(T('*ihr* biçimi: ___ bitte die Tür zu!'),['Macht','Machen','Mach'],'Macht bitte die Tür zu!'),
     check(T('*Räumen Sie bitte auf!* → *ihr*:'),['Räumt bitte auf!','Räumt ihr bitte auf!','Räum bitte auf!']),
    ]},
   ]},
  {id:'regeln-konu',title:'man muss / man darf',kind:'teach',kicker:T('Konu 4 · Regeln: müssen und dürfen'),heading:T('Kurallar: *man muss, man darf nicht*'),
   blocks:[
    {t:'p',text:T('Bir yerin genel kurallarını söylemek için *man* + *muss* (gerekir) ya da *darf nicht* (yasak) kullanılır. Asıl fiil mastar olarak en sona gider.')},
    {t:'rows',rows:[row('Man muss morgens pünktlich sein.','Sabahları dakik olmak gerekir.'),row('Man muss abends das Licht ausmachen.','Akşamları ışığı kapatmak gerekir.'),row('Man darf im Büro nicht rauchen.','Ofiste sigara içilmez.'),row('Man darf am Computer nicht essen.','Bilgisayarın başında yemek yenmez.')]},
    {t:'table',head:['1','2','…',T('sonda: mastar')],rows:[['Man','muss','morgens pünktlich','sein.'],['Man','darf','im Büro nicht','rauchen.']],say:['Man muss morgens pünktlich sein.','Man darf im Büro nicht rauchen.']},
    {t:'p',text:T('Aynı anlam, başka bir yolla:')},
    {t:'rows',rows:[row('Rauchen ist nicht erlaubt.','Sigara içmek yasak.'),row('Bitte nicht rauchen!','Lütfen sigara içmeyin!')]},
    {t:'h',text:T('Kurallar hakkında fikrin')},
    {t:'rows',rows:[row('Die Regel finde ich gut.','Bu kuralı iyi buluyorum.'),row('Das ist wichtig.','Bu önemli.'),row('Die Regel finde ich nicht so gut.','Bu kuralı pek iyi bulmuyorum.')]},
    {t:'checks',items:[
     check(T('Ofiste sigara:'),['Man darf nicht rauchen.','Man muss rauchen.','Man darf rauchen.'],'Man darf im Büro nicht rauchen.'),
     check('Man muss pünktlich ___.',['sein','ist','bin'],'Man muss pünktlich sein.'),
    ]},
   ]},
  {id:'hausordnung-konu',title:T('Evin kuralları'),kind:'teach',kicker:T('Konu 5 · Die Hausordnung'),heading:T('Mahalle evinin kuralları'),
   lead:T('Nora mahalle evinde gönüllü çalışıyor. Omar ilk kez geliyor; Nora ona kuralları gösteriyor.'),
   blocks:[
    {t:'talk',lines:[
     line('nora','Hallo Omar! Herzlich willkommen im Nachbarschaftshaus!','Merhaba Omar! Mahalle evine hoş geldin!'),
     line('omar','Danke! Gibt es hier Regeln?','Teşekkürler! Burada kurallar var mı?'),
     line('nora','Ja, die Hausordnung hängt hier an der Tür. Bitte lies sie.','Evet, ev kuralları burada kapıda asılı. Lütfen oku.'),
     line('omar','Muss man nach dem Kurs aufräumen?','Kurstan sonra toplamak gerekiyor mu?'),
     line('nora','Ja. Und macht bitte immer das Licht aus. Strom ist teuer!','Evet. Ve lütfen ışığı hep kapatın. Elektrik pahalı!'),
     line('omar','Okay. Die Regeln finde ich gut.','Tamam. Kuralları iyi buluyorum.'),
    ]},
    {t:'h',text:T('Kapıdaki kurallar')},
    {t:'rows',all:true,rows:hausordnung},
    {t:'note',text:T('Kurallar gruba yazılmış, bu yüzden *ihr* biçimi: ~Räumt … auf · macht … sauber · gebt · bringt … mit · sprecht~')},
    {t:'checks',items:[
     check(T('Sigara nerede yasak?'),['im Haus','nur im Café','nirgends'],'Rauchen ist im Haus nicht erlaubt.'),
     check(T('Etkinlik fikri olan kiminle konuşmalı?'),['mit Nora','mit Omar','mit Paul'],'Sprecht bitte mit Nora.'),
    ]},
   ]},
  {id:'kaliplar',title:T('Kalıplar'),kind:'teach',kicker:T('Konu 6 · Redemittel'),heading:T('Bu bölümün kalıpları'),
   lead:T('Bunları ezbere bil: dinle → söyle → kaydet → bakmadan söyle.'),
   blocks:[
    {t:'rows',all:true,rows:[
     row('Alle sind herzlich willkommen!','Herkes içtenlikle hoş karşılanır!'),row('Viele kommen aus Berlin, einige aus anderen Ländern.','Birçoğu Berlin’den, bazıları başka ülkelerden geliyor.'),
     row('Niemand kann alle Probleme allein lösen.','Kimse bütün sorunları tek başına çözemez.'),row('Macht bitte das Licht aus!','Lütfen ışığı kapatın!'),
     row('Räumt bitte den Kursraum auf!','Lütfen kurs odasını toplayın!'),row('Bringt bitte Tee mit!','Lütfen yanınızda çay getirin!'),
     row('Man muss pünktlich sein.','Dakik olmak gerekir.'),row('Man darf hier nicht rauchen.','Burada sigara içilmez.'),
     row('Rauchen ist nicht erlaubt.','Sigara içmek yasak.'),row('Die Regel finde ich gut.','Bu kuralı iyi buluyorum.'),
    ]},
    {t:'p',text:T('Şimdi alıştırmalar. Sırayla yapılır; bir alıştırma bitmeden sonraki açılmaz.')},
   ]},
  {id:'richtig-falsch',title:T('Alıştırma 1'),kind:'exercise',kicker:'Alıştırma 1 · Was ist richtig?',heading:T('Mahalle evi: doğru mu, yanlış mı?'),lead:T('Konu 1’deki internet sayfasını hatırla. Doğru cümle okunur.'),
   exercise:{type:'quiz',items:[
    {prompt:'Alle können am Vormittag ins Nachbarschaftshaus gehen.',options:['Richtig','Falsch'],say:'Unser Haus ist jeden Tag ab neun Uhr für alle geöffnet.'},
    {prompt:'Im Nachbarschaftshaus kommen alle aus Berlin.',options:['Falsch','Richtig'],say:'Viele kommen aus Berlin, einige kommen aus anderen Städten.'},
    {prompt:'Im Café kann man Nachbarn kennenlernen.',options:['Richtig','Falsch'],say:'Trinken Sie einen Tee und lernen Sie Ihre Nachbarn kennen!'},
    {prompt:'Bei Problemen kann dort leider niemand helfen.',options:['Falsch','Richtig'],say:'Sie brauchen Rat oder Unterstützung? Zusammen sind wir stark!'},
    {prompt:'Im Team sprechen nur einige Deutsch.',options:['Falsch','Richtig'],say:'Alle sprechen Deutsch.'},
    {prompt:'Das Café ist nur am Wochenende offen.',options:['Falsch','Richtig'],say:'Unser Café ist jeden Tag offen.'},
   ]}},
  {id:'wie-viele',title:T('Alıştırma 2'),kind:'exercise',kicker:'Alıştırma 2 · alle, viele, einige, niemand',heading:T('Kursta kaç kişi?'),lead:T('Kursta 12 kişi var. Sayıya bak ve doğru kelimeyi seç. Son üç soruda fiile dikkat!'),
   exercise:{type:'quiz',items:[
    {prompt:'12 von 12 kommen pünktlich.',options:['Alle','Viele','Einige'],say:'Alle kommen pünktlich.'},
    {prompt:'10 von 12 arbeiten gern zu zweit.',options:['Viele','Alle','Niemand'],say:'Viele arbeiten gern zu zweit.'},
    {prompt:'3 von 12 lesen lieber allein.',options:['Einige','Viele','Alle'],say:'Einige lesen lieber allein.'},
    {prompt:'0 von 12 machen gern Grammatik-Übungen.',options:['Niemand','Einige','Viele'],say:'Niemand macht gern Grammatik-Übungen.'},
    {prompt:'Niemand ___ Wein getrunken.',options:['hat','haben','hast'],say:'Niemand hat Wein getrunken.'},
    {prompt:'Viele ___ zur Party gekommen.',options:['sind','ist','bist'],say:'Viele sind zur Party gekommen.'},
    {prompt:'Einige ___ bis Mitternacht geblieben.',options:['sind','ist','hat'],say:'Einige sind bis Mitternacht geblieben.'},
   ]}},
  {id:'imperativ',title:T('Alıştırma 3'),kind:'exercise',kicker:'Alıştırma 3 · Imperativ mit ihr',heading:T('Ricayı gruba söyle: *ihr*'),lead:T('*Sie* biçimini *ihr* biçimine çevir. Eksik fiili yaz; Enter’a bas ya da başka yere dokun.'),
   exercise:{type:'gaps',lines:[
    {text:'Machen Sie bitte das Licht aus! → ___ bitte das Licht aus!',answers:[['Macht']]},
    {text:'Räumen Sie bitte den Kursraum auf! → ___ bitte den Kursraum auf!',answers:[['Räumt']]},
    {text:'Bringen Sie bitte Tee mit! → ___ bitte Tee mit!',answers:[['Bringt']]},
    {text:'Geben Sie bitte Geld in die Kasse! → ___ bitte Geld in die Kasse!',answers:[['Gebt']]},
    {text:'Schließen Sie bitte die Tür! → ___ bitte die Tür!',answers:[['Schließt']]},
    {text:'Hören Sie bitte nicht so laut Musik! → ___ bitte nicht so laut Musik!',answers:[['Hört']]},
    {text:'Ziehen Sie bitte die Schuhe aus! → ___ bitte die Schuhe aus!',answers:[['Zieht']]},
    {text:'Sprechen Sie bitte mit Nora! → ___ bitte mit Nora!',answers:[['Sprecht']]},
   ],say:['Macht bitte das Licht aus!','Räumt bitte den Kursraum auf!','Bringt bitte Tee mit!','Gebt bitte Geld in die Kasse!','Schließt bitte die Tür!','Hört bitte nicht so laut Musik!','Zieht bitte die Schuhe aus!','Sprecht bitte mit Nora!']}},
  {id:'hausregeln',title:T('Alıştırma 4'),kind:'exercise',kicker:'Alıştırma 4 · Unsere Regeln',heading:T('Kuralları tamamla'),lead:T('Kapıdaki kural kâğıdının bazı kelimeleri silinmiş. Bu kâğıt ziyaretçiler için, bu yüzden *Sie* ile. Boşluğa dokun ve doğru kelimeyi seç.'),
   exercise:{type:'choice',lines:[
    choiceLine('r1',[gap(['Alle','Niemand'],'Alle'),' Menschen sind im Nachbarschaftshaus ',gap(['willkommen','geschlossen'],'willkommen'),'.']),
    choiceLine('r2',['Unser Café ist ',gap(['offen','leer','sauber'],'offen'),' für alle.']),
    choiceLine('r3',[gap(['Bitte','Alle'],'Bitte'),' rauchen Sie nicht. Rauchen ist im Haus ',gap(['nicht erlaubt','willkommen'],'nicht erlaubt'),'.']),
    choiceLine('r4',['Bitte ',gap(['räumen','bringen'],'räumen'),' Sie den Kursraum auf und machen Sie die Tische ',gap(['sauber','leer'],'sauber'),'.']),
    choiceLine('r5',['Bitte machen Sie ',gap(['nach dem Kurs','vor dem Kurs'],'nach dem Kurs'),' das Licht ',gap(['aus','an'],'aus'),'.']),
   ]}},
  {id:'wg-regeln',title:T('Alıştırma 5'),kind:'exercise',kicker:'Alıştırma 5 · Regeln in der WG',heading:T('Ortak evin kuralları'),lead:T('Yasemin’in arkadaşları ortak bir evde (WG) oturuyor. Kelimeleri doğru sıraya koy ve kuralı yaz: *Bitte* başta, fiil (*ihr* biçimi) hemen arkasında, ayrılan ön ek en sonda.'),
   exercise:{type:'gaps',wide:true,lines:wgRegeln.map(([words,answers])=>({text:words+' → ___',answers:[answers]})),say:wgRegeln.map(([,answers])=>answers[0])}},
  {id:'buero',title:T('Alıştırma 6'),kind:'exercise',kicker:'Alıştırma 6 · Was darf man? Was muss man?',heading:T('Ofisin kuralları: *muss* mu, *darf nicht* mi?'),lead:T('Gerekli olan → *muss*, yasak olan → *darf … nicht*. Boşluğa dokun ve doğrusunu seç.'),
   exercise:{type:'choice',lines:[
    choiceLine('o1',['Man ',gap(['muss','darf'],'muss'),' morgens immer pünktlich sein.']),
    choiceLine('o2',['Man ',gap(['darf','muss'],'darf'),' im Büro ',gap(['nicht','immer'],'nicht'),' rauchen.']),
    choiceLine('o3',['Man ',gap(['darf','muss'],'darf'),' am Computer ',gap(['nicht','immer'],'nicht'),' essen.']),
    choiceLine('o4',['Man ',gap(['muss','darf'],'muss'),' am Telefon leise sprechen.']),
    choiceLine('o5',['Man ',gap(['muss','darf'],'muss'),' abends die Tische sauber machen.']),
    choiceLine('o6',['Man ',gap(['muss','darf'],'muss'),' das Licht ausmachen und alle Türen schließen.']),
   ]}},
  {id:'schreiben',title:T('Alıştırma 7'),kind:'exercise',kicker:'Alıştırma 7 · Richtig schreiben',heading:T('Eksik harfleri tamamla'),lead:T('Her kutuya bir harf. Cümle tamamlanınca okunur.'),
   exercise:{type:'gaps',cells:true,lines:[
    {text:'Das Nach___rschaftshaus ist jeden Tag offen.',answers:[['ba']]},{text:'Heute Abend gibt es eine Vera___altung.',answers:[['nst']]},
    {text:'Hier bekommt man Rat und Unterst___zung.',answers:[['üt']]},{text:'Hier treffen sich versch___dene Menschen.',answers:[['ie']]},
    {text:'Der Papierk___b muss leer sein.',answers:[['or']]},{text:'Wir räu___ den Kursraum auf.',answers:[['men']]},
    {text:'Das ist ein interkul___eller Treffpunkt.',answers:[['tur']]},{text:'Macht bitte das Li___t aus!',answers:[['ch']]},
   ],say:['Das Nachbarschaftshaus ist jeden Tag offen.','Heute Abend gibt es eine Veranstaltung.','Hier bekommt man Rat und Unterstützung.','Hier treffen sich verschiedene Menschen.','Der Papierkorb muss leer sein.','Wir räumen den Kursraum auf.','Das ist ein interkultureller Treffpunkt.','Macht bitte das Licht aus!']}},
  {id:'und-du',title:T('Alıştırma 8'),kind:'exercise',kicker:'Alıştırma 8 · Das sind unsere Kursregeln.',heading:T('Şimdi sen: kursunun kuralları'),lead:T('Kursun için kurallar yaz: biri *Wir …* ile, biri *ihr* ile rica (*Bitte …*), biri *Man …* ile. Kalıba uyan cümle yeşil olur. Üçü bitince alıştırma tamam.'),
   exercise:{type:'own',key:OWN_KEY,prompts:[
    {question:'Was macht ihr im Kurs immer?',pattern:ownWe,placeholder:'Wir kommen pünktlich.'},
    {question:'Was sagst du zur Gruppe?',pattern:ownPlease,placeholder:'Bitte macht das Handy leise.'},
    {question:'Was darf man im Kurs nicht machen?',pattern:ownMan,placeholder:'Man darf im Kurs nicht essen.'},
    {question:'Wie findest du die Regeln?',pattern:ownRules,placeholder:'Die Regeln finde ich gut.',optional:true},
   ]},
   after:[{t:'note',text:T('İpucu: kurallarını büyük bir kâğıda yaz ve kursta as. Herkes kendi kuralını yüksek sesle okusun: ~Bitte kommt pünktlich!~')}]},
  {id:'test',title:'Test',kind:'test',test:[
   [T('„etkinlik“'),['die Veranstaltung','die Ausstellung','die Nachbarschaft'],'die Veranstaltung','die Veranstaltung'],
   ['12 von 12: ___ sind gekommen.',['Alle','Viele','Einige'],'Alle','Alle sind gekommen.'],
   ['0 von 12: ___ hat Zeit.',['Niemand','Einige','Alle'],'Niemand','Niemand hat Zeit.'],
   ['Viele ___ aus Berlin.',['kommen','kommt','kommst'],'kommen','Viele kommen aus Berlin.'],
   [T('*ihr*: ___ bitte das Licht aus!'),['Macht','Machen','Mach'],'Macht','Macht bitte das Licht aus!'],
   [T('*ihr*: Bitte ___ den Kursraum auf!'),['räumt','räumen','räum'],'räumt','Bitte räumt den Kursraum auf!'],
   [T('*Geben Sie Geld in die Kasse!* → *ihr*'),['Gebt Geld in die Kasse!','Gibt Geld in die Kasse!','Geben ihr Geld in die Kasse!'],'Gebt Geld in die Kasse!','Gebt Geld in die Kasse!'],
   ['Im Büro: Man ___ nicht rauchen.',['darf','muss','kann'],'darf','Man darf nicht rauchen.'],
   ['Man muss pünktlich ___.',['sein','ist','sind'],'sein','Man muss pünktlich sein.'],
   ['„Rauchen ist nicht erlaubt.“',[T('Sigara içmek yasak.'),T('Sigara içilebilir.'),T('Sigara içmek gerekli.')],T('Sigara içmek yasak.'),''],
   ['„Strom ist teuer!“',[T('Elektrik pahalı!'),T('Işık açık!'),T('Kasa boş!')],T('Elektrik pahalı!'),''],
   ['Niemand kann alle Probleme allein ___.',['lösen','löst','gelöst'],'lösen','Niemand kann alle Probleme allein lösen.'],
  ]},
  {id:'konus',title:T('Konuş'),kind:'speak',lead:T('Soruyu dinle, cevabı dinle, sonra sen yüksek sesle söyle. Üç cevapta senin kuralların var (Alıştırma 8).'),speak:[
   {who:'nora',question:'Was kann man im Nachbarschaftshaus machen?',answer:'Man kann Leute treffen, einen Kurs machen und im Café Tee trinken.'},
   {who:'omar',question:'Gibt es Regeln in eurem Kurs?',answer:'Ja. Wir kommen pünktlich.',own:{key:OWN_KEY,index:0,pattern:ownWe}},
   {who:'omar',question:'Und was darf man nicht?',answer:'Man darf im Kurs nicht essen.',own:{key:OWN_KEY,index:2,pattern:ownMan}},
   {who:'mei',question:'Wie findest du die Regeln?',answer:'Die Regeln finde ich gut.',own:{key:OWN_KEY,index:3,pattern:ownRules}},
   {who:'paul',question:'Es ist spät. Was sagst du zur Gruppe?',answer:'Macht bitte das Licht aus!'},
   {who:'aisha',question:'Wie viele in deinem Kurs sprechen Türkisch?',answer:'Einige sprechen Türkisch, aber alle sprechen Deutsch.'},
  ]},
  {id:'ozet',title:T('Bitti'),kind:'end',end:{
   can:[T('Bir mahalle evini anlatmak: *Das Nachbarschaftshaus ist für alle offen.*'),T('Kaç kişi olduğunu söylemek: *alle · viele · einige · niemand*'),T('Gruba rica etmek: *Macht bitte das Licht aus!*'),T('Kuralları söylemek: *Man muss pünktlich sein. · Man darf nicht rauchen.*')],
   summary:T('**Kısa özet:** _alle, viele, einige_ + _-en_ · _niemand_ + _-t_ (nicht yok!) · _ihr_ ile rica: _Macht! Räumt … auf!_ · _man muss / man darf nicht_ + mastar sonda'),
   next:{part:'d',title:'Erzähl doch eine Geschichte.'},
  }},
 ],
};

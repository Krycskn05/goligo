/**
 * Günlük tekrar · 10.12.2026 – W-Fragen: the learner's notes of that day (thirteen question words, the verb right after
 * the question word, wo / wohin / woher with im / ins / aus, asking politely with „Kannst du mir bitte sagen, …?“,
 * answering with the time first or with weil, einen or ein), with more examples in A1–A2 words (the learner asked,
 * 11 December 2026).
 */
import {T,check,row,line,choiceLine,gap,type TekrarDay} from './tekrar-types';

const OWN_KEY='lernkoko-tekrar-2026-12-10-own';
const ownWhy=/^ich lerne deutsch weil ich( [a-z0-9]+)+$/;
const ownWeekend=/^am wochenende [a-z]+ (ich|wir)( [a-z0-9]+)*$/;
const ownMorning=/^morgens trinke ich( [a-z0-9]+)+$/;
const ownBooks=/^ich lese( [a-z0-9]+)+$/;

export const day20261210:TekrarDay={
 id:'2026-12-10',badge:'10.12.',title:'W-Fragen',heading:T('Soru kelimeleri ve kibar soru'),
 lead:T('13 soru kelimesi · fiil 2. sırada · **Kannst du mir bitte sagen, …?** · tam cümleyle cevap · **einen** mi **ein** mi'),
 short:{'welches-wort':T('Soru kelimesi'),'fragen-bauen':T('Soru kur'),'antworten-bauen':T('Cevap kur'),'hoeflich-fragen':T('Kibar soru'),'artikel':'einen · ein · im · ins','eigene':T('Şimdi sen')},
 steps:[
  {id:'kapak',title:T('Kapak'),kind:'cover',cover:{
   intro:T('10 Aralık’taki derste soru kelimelerini (W-Fragen) çalıştın: doğrudan soru kurmak, *Kannst du mir bitte sagen, …?* ile kibarca sormak ve tam cümleyle cevap vermek. Önce notlarını tekrar et, sonra alıştırmalar, test ve Konuş ile pekiştir.'),
   learn:[T('13 soru kelimesi: *wo, woher, wohin, was, wer, wann, welche, warum, wie …*'),T('Fiil 2. sırada: *Wann trinkst du Kaffee?*'),T('Kibar soru: *Kannst du mir bitte sagen, was du am Wochenende machst?*'),T('Cevap vermek: *Am Wochenende besuche ich ein Museum.* · *weil*'),T('*einen* mi *ein* mi? · *im, ins, aus der*')],
   cast:['nikos','yasemin','aisha','rami','mei'],
  }},
  {id:'fragewoerter',title:T('Soru kelimeleri'),kind:'teach',kicker:T('Konu 1 · W-Fragen'),heading:T('13 soru kelimesi'),lead:T('Satırdaki 🔊 düğmesine dokun: örnek soru okunur.'),
   blocks:[
    {t:'table',head:[T('soru'),T('anlamı'),T('örnek')],rows:[
     ['Wo?',T('Nerede?'),'Wo wohnst du?'],['Woher?',T('Nereden?'),'Woher kommst du?'],['Wohin?',T('Nereye?'),'Wohin gehst du essen?'],
     ['Was?',T('Ne?'),'Was machst du am Wochenende?'],['Wer?',T('Kim?'),'Wer kommt heute zum Kurs?'],['Wann?',T('Ne zaman?'),'Wann trinkst du Kaffee?'],
     ['Welche?',T('Hangi?'),'Welche Filme siehst du gern?'],['Warum?',T('Neden?'),'Warum lernst du Deutsch?'],['Wie?',T('Nasıl?'),'Wie geht es dir?'],
     ['Wie oft?',T('Ne sıklıkla?'),'Wie oft lesen Sie Bücher?'],['Wie spät?',T('Saat kaç?'),'Wie spät ist es?'],['Wie viel?',T('Ne kadar?'),'Wie viel kostet ein Kaffee?'],
     ['Wie viele?',T('Kaç tane?'),'Wie viele Hunde haben Sie?'],
    ],say:['Wo wohnst du?','Woher kommst du?','Wohin gehst du essen?','Was machst du am Wochenende?','Wer kommt heute zum Kurs?','Wann trinkst du Kaffee?','Welche Filme siehst du gern?','Warum lernst du Deutsch?','Wie geht es dir?','Wie oft lesen Sie Bücher?','Wie spät ist es?','Wie viel kostet ein Kaffee?','Wie viele Hunde haben Sie?']},
    {t:'h',text:T('Kursta bir sohbet')},
    {t:'talk',lines:[
     line('nikos','Woher kommst du?','Nereden geliyorsun?'),line('yasemin','Ich komme aus der Türkei.','Türkiye’den geliyorum.'),
     line('nikos','Wo wohnst du jetzt?','Şimdi nerede oturuyorsun?'),line('yasemin','Ich wohne in Berlin.','Berlin’de oturuyorum.'),
     line('nikos','Wie oft lernst du Deutsch?','Ne sıklıkla Almanca çalışıyorsun?'),line('yasemin','Jeden Tag, morgens eine Stunde.','Her gün, sabahları bir saat.'),
     line('nikos','Wie viele Geschwister hast du?','Kaç kardeşin var?'),line('yasemin','Ich habe zwei Brüder.','İki erkek kardeşim var.'),
     line('nikos','Warum lernst du Deutsch?','Neden Almanca öğreniyorsun?'),line('yasemin','Weil ich hier arbeiten möchte.','Çünkü burada çalışmak istiyorum.'),
    ]},
   ]},
  {id:'fiil-yeri',title:T('Fiil nereye gelir?'),kind:'teach',kicker:T('Konu 2 · Fiil nereye gelir?'),heading:T('Soru kelimesi + fiil + özne'),
   blocks:[
    {t:'p',text:T('Soru kelimesinin **hemen arkasına** çekimli fiil gelir, sonra özne.')},
    {t:'table',head:[T('soru kelimesi'),T('fiil'),T('özne'),T('geri kalanı')],rows:[
     ['Wann','trinkst','du','Kaffee?'],['Wo','arbeitet','Rami','jetzt?'],['Was','macht','ihr','am Wochenende?'],['Welche Filme','siehst','du','gern?'],['Wie viele Hunde','haben','Sie','zu Hause?'],
    ],say:['Wann trinkst du Kaffee?','Wo arbeitet Rami jetzt?','Was macht ihr am Wochenende?','Welche Filme siehst du gern?','Wie viele Hunde haben Sie zu Hause?']},
    {t:'note',text:T('*Welche Filme* ve *Wie viele Hunde* birlikte **ilk sırada** durur: soru kelimesi ve isim bir bütündür.')},
    {t:'h',text:T('*Wer* özne olunca')},
    {t:'p',text:T('*Wer* gelen kişiyi soruyorsa öznedir. Fiil hemen arkasından gelir ve *er/sie* biçimindedir.')},
    {t:'rows',rows:[row('Wer kommt heute zum Kurs?','Bugün kursa kim geliyor?'),row('Wer hat heute Geburtstag?','Bugün kimin doğum günü?'),row('Wer kocht heute Abend?','Bu akşam kim yemek yapıyor?')]},
    {t:'note',text:T('*zum* = *zu + dem*: *zum Kurs* = kursa, *zum Arzt* = doktora')},
    {t:'h',text:T('*Wo?* · *Wohin?* · *Woher?*')},
    {t:'table',head:[T('soru'),T('cevap'),T('anlamı')],rows:[
     ['Wo isst du?','Ich esse im Hasır-Restaurant.',T('Hasır Restoranı’nda yemek yiyorum.')],
     ['Wohin gehst du?','Ich gehe ins Hasır-Restaurant.',T('Hasır Restoranı’na gidiyorum.')],
     ['Woher kommst du?','Ich komme aus der Türkei.',T('Türkiye’den geliyorum.')],
     ['Wo bist du?','Ich bin im Kino.',T('Sinemadayım.')],
     ['Wohin fährst du?','Ich fahre ins Zentrum.',T('Şehir merkezine gidiyorum.')],
    ],say:['Ich esse im Hasır-Restaurant.','Ich gehe ins Hasır-Restaurant.','Ich komme aus der Türkei.','Ich bin im Kino.','Ich fahre ins Zentrum.']},
    {t:'note',text:T('*im* = *in dem* (nerede?) · *ins* = *in das* (nereye?) · *aus der Türkei* (nereden?)')},
    {t:'checks',items:[
     check('___ fährst du am Wochenende? – Nach Hamburg.',['Wohin','Wo','Woher'],'Wohin fährst du am Wochenende?'),
     check('Ich gehe heute ___ Kino.',['ins','im','aus'],'Ich gehe heute ins Kino.'),
    ]},
   ]},
  {id:'kibar-soru',title:T('Kibar soru'),kind:'teach',kicker:T('Konu 3 · Kibar soru'),heading:T('*Kannst du mir bitte sagen, …?*'),
   blocks:[
    {t:'table',head:[T('kalıp'),T('kime?')],rows:[['Kannst du mir bitte sagen, …?',T('sen: bir arkadaşa')],['Können Sie mir bitte sagen, …?',T('siz: resmî')]]},
    {t:'p',text:T('Kalıptan sonra virgül koy. Soru kelimesiyle devam et ve **çekimli fiili sona** al.')},
    {t:'table',head:[T('doğrudan soru'),T('kibar soru')],rows:[
     ['Was machst du am Wochenende?','Kannst du mir bitte sagen, was du am Wochenende machst?'],
     ['Wie oft lesen Sie Bücher?','Können Sie mir bitte sagen, wie oft Sie Bücher lesen?'],
     ['Wer kommt heute mit Ihnen zum Kurs?','Können Sie mir bitte sagen, wer heute mit Ihnen zum Kurs kommt?'],
     ['Wie geht es dir?','Kannst du mir bitte sagen, wie es dir geht?'],
     ['Wohin gehst du essen?','Kannst du mir bitte sagen, wohin du essen gehst?'],
     ['Wie viel kostet ein Kaffee?','Können Sie mir bitte sagen, wie viel ein Kaffee kostet?'],
     ['Wann beginnt der Film?','Können Sie mir bitte sagen, wann der Film beginnt?'],
    ],say:['Kannst du mir bitte sagen, was du am Wochenende machst?','Können Sie mir bitte sagen, wie oft Sie Bücher lesen?','Können Sie mir bitte sagen, wer heute mit Ihnen zum Kurs kommt?','Kannst du mir bitte sagen, wie es dir geht?','Kannst du mir bitte sagen, wohin du essen gehst?','Können Sie mir bitte sagen, wie viel ein Kaffee kostet?','Können Sie mir bitte sagen, wann der Film beginnt?']},
    {t:'warn',text:T('İki fiil varsa çekimli olan en sona gider: *… wohin du essen gehst?*')},
    {t:'note',text:T('*mit mir* = benimle · *mit Ihnen* = sizinle. *Sie* ve *Ihnen* büyük harfle yazılır.')},
   ]},
  {id:'cevap',title:T('Cevap vermek'),kind:'teach',kicker:T('Konu 4 · Cevap vermek'),heading:T('Tam cümleyle cevap ver'),
   blocks:[
    {t:'h',text:T('Zaman başta → fiil hemen arkasında')},
    {t:'rows',rows:[row('Am Wochenende besuche ich ein Museum.','Hafta sonu bir müzeyi ziyaret ediyorum.'),row('Morgens trinke ich einen Kaffee.','Sabahları bir kahve içiyorum.'),row('Heute Abend koche ich eine Suppe.','Bu akşam bir çorba pişiriyorum.'),row('Am Sonntag gehe ich ins Kino.','Pazar günü sinemaya gidiyorum.')]},
    {t:'h',text:T('*Warum?* → *weil*')},
    {t:'p',text:T('Sebep söylerken *weil*’den önce virgül koy. *weil*’den sonra çekimli fiil **en sona** gider.')},
    {t:'rows',rows:[
     row('Ich lerne Deutsch, weil ich auf niemanden angewiesen sein möchte.','Almanca öğreniyorum, çünkü kimseye muhtaç olmak istemiyorum.'),
     row('Ich lerne Deutsch, weil ich in Berlin lebe.','Almanca öğreniyorum, çünkü Berlin’de yaşıyorum.'),
     row('Ich gehe früh schlafen, weil ich morgen arbeiten muss.','Erken yatıyorum, çünkü yarın çalışmam gerekiyor.'),
     row('Ich trinke Tee, weil ich keinen Kaffee mag.','Çay içiyorum, çünkü kahveyi sevmiyorum.'),
    ]},
    {t:'h',text:T('*einen* mi, *ein* mi?')},
    {t:'p',text:T('Akkusativ’de (nesne) eril *der → einen* olur. Nötr *das → ein* kalır. Dişil *die → eine* kalır.')},
    {t:'table',head:[T('artikel'),T('örnek')],rows:[
     ['der Kaffee → einen','Ich trinke morgens einen Kaffee.'],['der Hund → einen','Ich habe einen alten Hund.'],['das Buch → ein','Ich lese abends ein Buch.'],['die Suppe → eine','Ich koche heute eine Suppe.'],['der Hund → meinen','Ich sehe meinen Hund.'],
    ],say:['Ich trinke morgens einen Kaffee.','Ich habe einen alten Hund.','Ich lese abends ein Buch.','Ich koche heute eine Suppe.','Ich sehe meinen Hund.']},
    {t:'note',text:T('*morgens* = sabahları, her sabah · *morgen* = yarın · *abends* = akşamları')},
    {t:'checks',items:[
     check('Ich habe ___ Bruder.',['einen','ein','eine'],'Ich habe einen Bruder.'),
     check('Ich lerne Deutsch, weil ich hier ___.',['arbeite','arbeiten','arbeitest'],'Ich lerne Deutsch, weil ich hier arbeite.'),
    ]},
   ]},
  {id:'welches-wort',title:T('Alıştırma 1'),kind:'exercise',kicker:'Alıştırma 1 · Welches Fragewort?',heading:T('Soruyu cevaba göre tamamla'),lead:T('Cevaba bak ve doğru soru kelimesini seç. Satır doğru olunca okunur.'),
   exercise:{type:'choice',lines:[
    choiceLine('w1',[gap(['Wo','Wohin','Woher'],'Wo'),' wohnst du? – In Berlin.']),
    choiceLine('w2',[gap(['Woher','Wo','Wann'],'Woher'),' kommst du? – Aus Griechenland.']),
    choiceLine('w3',[gap(['Wohin','Wo','Wer'],'Wohin'),' fährst du im Sommer? – Nach Spanien.']),
    choiceLine('w4',[gap(['Wann','Wie oft','Wer'],'Wann'),' beginnt der Kurs? – Um neun Uhr.']),
    choiceLine('w5',[gap(['Wie oft','Wann','Wie viele'],'Wie oft'),' gehst du ins Kino? – Einmal im Monat.']),
    choiceLine('w6',[gap(['Wie viel','Wie viele','Wie oft'],'Wie viel'),' kostet das Brot? – Drei Euro.']),
    choiceLine('w7',[gap(['Wie viele','Wie viel','Welche'],'Wie viele'),' Kinder hast du? – Zwei.']),
    choiceLine('w8',[gap(['Wer','Wen','Was'],'Wer'),' kommt heute zum Kurs? – Mei und Nikos.']),
    choiceLine('w9',[gap(['Warum','Wann','Wo'],'Warum'),' lernst du Deutsch? – Weil ich hier arbeite.']),
    choiceLine('w10',[gap(['Welche','Wie viele','Was'],'Welche'),' Filme siehst du gern? – Komödien.']),
    choiceLine('w11',[gap(['Wie spät','Wie viel','Wann'],'Wie spät'),' ist es? – Halb drei.']),
    choiceLine('w12',[gap(['Was','Wer','Wie'],'Was'),' machst du am Wochenende? – Ich besuche ein Museum.']),
   ]}},
  {id:'fragen-bauen',title:T('Alıştırma 2'),kind:'exercise',kicker:'Alıştırma 2 · Fragen bauen',heading:T('Soruyu kur'),
   exercise:{type:'order',sentences:[
    ['Wann','trinkst','du','Kaffee?'],['Welche','Filme','siehst','du?'],['Wer','kommt','heute','zum','Kurs?'],['Wie viele','Hunde','haben','Sie?'],
    ['Woher','kommst','du?'],['Wie oft','lesen','Sie','Bücher?'],['Wohin','gehst','du','essen?'],['Was','macht','ihr','am Wochenende?'],
   ],meanings:[
    T('Ne zaman kahve içiyorsun?'),T('Hangi filmleri izliyorsun?'),T('Bugün kursa kim geliyor?'),T('Kaç köpeğiniz var?'),
    T('Nereden geliyorsun?'),T('Ne sıklıkla kitap okuyorsunuz?'),T('Yemek yemeye nereye gidiyorsun?'),T('Hafta sonu ne yapıyorsunuz?'),
   ]}},
  {id:'antworten-bauen',title:T('Alıştırma 3'),kind:'exercise',kicker:'Alıştırma 3 · Antworten bauen',heading:T('Cevabı kur: zaman başta, fiil ikinci'),
   exercise:{type:'order',sentences:[
    ['Am Wochenende','besuche','ich','ein','Museum.'],['Morgens','trinke','ich','einen','Kaffee.'],['Abends','lese','ich','ein','Buch.'],['Heute','gehe','ich','ins','Kino.'],
    ['Ich lerne Deutsch,','weil','ich','in Berlin','lebe.'],['Ich lerne Deutsch,','weil','ich','auf niemanden','angewiesen','sein','möchte.'],
   ],meanings:[
    T('Hafta sonu bir müzeyi ziyaret ediyorum.'),T('Sabahları bir kahve içiyorum.'),T('Akşamları bir kitap okuyorum.'),T('Bugün sinemaya gidiyorum.'),
    T('Almanca öğreniyorum, çünkü Berlin’de yaşıyorum.'),T('Almanca öğreniyorum, çünkü kimseye muhtaç olmak istemiyorum.'),
   ]}},
  {id:'hoeflich-fragen',title:T('Alıştırma 4'),kind:'exercise',kicker:'Alıştırma 4 · Höflich fragen',heading:T('Kibar soruya çevir'),lead:T('Okun solundaki soruyu kibar soru yap. Kalıp verildi: soru kelimesiyle devam et, çekimli fiili sona koy.'),
   exercise:{type:'gaps',wide:true,lines:[
    {text:'Was machst du am Wochenende? → Kannst du mir bitte sagen, ___?',answers:[['was du am Wochenende machst']]},
    {text:'Wie oft lesen Sie Bücher? → Können Sie mir bitte sagen, ___?',answers:[['wie oft Sie Bücher lesen']]},
    {text:'Wie geht es dir? → Kannst du mir bitte sagen, ___?',answers:[['wie es dir geht']]},
    {text:'Wohin gehst du essen? → Kannst du mir bitte sagen, ___?',answers:[['wohin du essen gehst']]},
    {text:'Wann trinkst du Kaffee? → Kannst du mir bitte sagen, ___?',answers:[['wann du Kaffee trinkst']]},
    {text:'Wie viel kostet ein Kaffee? → Können Sie mir bitte sagen, ___?',answers:[['wie viel ein Kaffee kostet']]},
    {text:'Wo wohnen Sie? → Können Sie mir bitte sagen, ___?',answers:[['wo Sie wohnen']]},
    {text:'Wer kommt heute zum Kurs? → Kannst du mir bitte sagen, ___?',answers:[['wer heute zum Kurs kommt']]},
   ],say:['Kannst du mir bitte sagen, was du am Wochenende machst?','Können Sie mir bitte sagen, wie oft Sie Bücher lesen?','Kannst du mir bitte sagen, wie es dir geht?','Kannst du mir bitte sagen, wohin du essen gehst?','Kannst du mir bitte sagen, wann du Kaffee trinkst?','Können Sie mir bitte sagen, wie viel ein Kaffee kostet?','Können Sie mir bitte sagen, wo Sie wohnen?','Kannst du mir bitte sagen, wer heute zum Kurs kommt?']}},
  {id:'artikel',title:T('Alıştırma 5'),kind:'exercise',kicker:'Alıştırma 5 · einen, ein, im, ins …',heading:T('Doğru kelimeyi seç'),lead:T('Boşluğa dokun ve doğrusunu seç. Cümle doğru olunca okunur.'),
   exercise:{type:'choice',lines:[
    choiceLine('a1',['Ich trinke morgens ',gap(['einen','ein','eine'],'einen'),' Kaffee.']),
    choiceLine('a2',['Ich habe ',gap(['einen','ein','eine'],'einen'),' alten Hund.']),
    choiceLine('a3',['Ich lese abends ',gap(['ein','einen','eine'],'ein'),' Buch.']),
    choiceLine('a4',['Ich koche heute ',gap(['eine','einen','ein'],'eine'),' Suppe.']),
    choiceLine('a5',['Ich sehe ',gap(['meinen','mein','meine'],'meinen'),' Hund.']),
    choiceLine('a6',['Ich esse heute ',gap(['im','ins','aus'],'im'),' Restaurant.']),
    choiceLine('a7',['Wir gehen am Abend ',gap(['ins','im','aus'],'ins'),' Kino.']),
    choiceLine('a8',['Ich komme ',gap(['aus der','in der','ins'],'aus der'),' Türkei.']),
    choiceLine('a9',[gap(['Morgens','Morgen'],'Morgens'),' trinke ich immer Tee.']),
    choiceLine('a10',['Tschüss, bis ',gap(['morgen','morgens'],'morgen'),'!']),
   ]}},
  {id:'eigene',title:T('Alıştırma 6'),kind:'exercise',kicker:'Alıştırma 6 · Und Sie?',heading:T('Şimdi sen: kendin için cevap ver'),lead:T('Paul Hoca soruyor. Tam cümleyle cevap ver. Kalıba uyan cümle yeşil olur.'),
   exercise:{type:'own',key:OWN_KEY,prompts:[
    {question:'Warum lernst du Deutsch?',pattern:ownWhy,placeholder:'Ich lerne Deutsch, weil ich in Berlin lebe.'},
    {question:'Was machst du am Wochenende?',pattern:ownWeekend,placeholder:'Am Wochenende besuche ich ein Museum.'},
    {question:'Was trinkst du morgens?',pattern:ownMorning,placeholder:'Morgens trinke ich einen Kaffee.'},
    {question:'Wie oft liest du Bücher?',pattern:ownBooks,placeholder:'Ich lese jeden Abend ein Buch.',optional:true},
   ]}},
  {id:'test',title:T('Test'),kind:'test',test:[
   ['___ wohnst du? – In Hamburg.',['Wo','Wohin','Woher'],'Wo','Wo wohnst du?'],
   ['___ kommst du? – Aus der Türkei.',['Woher','Wo','Wohin'],'Woher','Woher kommst du?'],
   ['___ gehst du heute? – Ins Kino.',['Wohin','Wo','Woher'],'Wohin','Wohin gehst du heute?'],
   ['___ kostet ein Kaffee?',['Wie viel','Wie viele','Wie oft'],'Wie viel','Wie viel kostet ein Kaffee?'],
   ['___ Hunde haben Sie?',['Wie viele','Wie viel','Wie oft'],'Wie viele','Wie viele Hunde haben Sie?'],
   [T('Hangi soru doğru?'),['Wann trinkst du Kaffee?','Wann du trinkst Kaffee?','Wann Kaffee trinkst du?'],'Wann trinkst du Kaffee?','Wann trinkst du Kaffee?'],
   [T('Hangi soru doğru?'),['Welche Filme siehst du?','Welche siehst du Filme?','Welche Filme du siehst?'],'Welche Filme siehst du?','Welche Filme siehst du?'],
   ['Ich gehe ___ Hasır-Restaurant.',['ins','im','aus'],'ins','Ich gehe ins Hasır-Restaurant.'],
   ['Ich esse ___ Hasır-Restaurant.',['im','ins','aus'],'im','Ich esse im Hasır-Restaurant.'],
   ['Ich trinke morgens ___ Kaffee.',['einen','ein','eine'],'einen','Ich trinke morgens einen Kaffee.'],
   ['Ich lese abends ___ Buch.',['ein','einen','eine'],'ein','Ich lese abends ein Buch.'],
   ['Kannst du mir bitte sagen, was du am Wochenende ___?',['machst','mache','machen'],'machst','Kannst du mir bitte sagen, was du am Wochenende machst?'],
   ['Am Wochenende ___ ich ein Museum.',['besuche','besuchst','besucht'],'besuche','Am Wochenende besuche ich ein Museum.'],
   ['Ich lerne Deutsch, weil ich hier ___.',['arbeite','arbeiten','arbeitet'],'arbeite','Ich lerne Deutsch, weil ich hier arbeite.'],
   [T('Doğru cümle hangisi?'),['Kannst du mir bitte sagen, wohin du essen gehst?','Kannst du mir bitte sagen, wohin gehst du essen?','Kannst du mir bitte sagen, wohin du gehst essen?'],'Kannst du mir bitte sagen, wohin du essen gehst?','Kannst du mir bitte sagen, wohin du essen gehst?'],
  ]},
  {id:'konus',title:T('Konuş'),kind:'speak',lead:T('Soruyu dinle, cevabı dinle, sonra sen yüksek sesle söyle. Üç cevapta senin cümlelerin var (Alıştırma 6).'),speak:[
   {who:'nikos',question:'Woher kommst du?',answer:'Ich komme aus der Türkei.'},
   {who:'nikos',question:'Und wo wohnst du jetzt?',answer:'Ich wohne in Berlin.'},
   {who:'aisha',question:'Warum lernst du Deutsch?',answer:'Ich lerne Deutsch, weil ich in Berlin lebe.',own:{key:OWN_KEY,index:0,pattern:ownWhy}},
   {who:'yasemin',question:'Was machst du am Wochenende?',answer:'Am Wochenende besuche ich ein Museum.',own:{key:OWN_KEY,index:1,pattern:ownWeekend}},
   {who:'rami',question:'Was trinkst du morgens?',answer:'Morgens trinke ich einen Kaffee.',own:{key:OWN_KEY,index:2,pattern:ownMorning}},
   {who:'mei',question:'Kannst du mir bitte sagen, wie spät es ist?',answer:'Ja, es ist halb drei.'},
  ]},
  {id:'ozet',title:T('Bitti'),kind:'end',end:{
   can:[T('13 soru kelimesini kullanmak: *Wo? Woher? Wohin? Wie viele?*'),T('Soru kurmak: soru kelimesi + fiil + özne'),T('Kibarca sormak: *Kannst du mir bitte sagen, …?*'),T('Tam cümleyle cevap vermek: *Am Wochenende besuche ich …* · *weil …*')],
   summary:T('**Kısa özet:** doğrudan soru: _Wann trinkst du Kaffee?_ (fiil 2. sırada) · kibar soru: _…, wann du Kaffee trinkst?_ (fiil sonda) · _der → einen_, _das → ein_'),
  }},
 ],
};

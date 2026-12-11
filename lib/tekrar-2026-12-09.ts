/**
 * Günlük tekrar · 09.12.2026 – Das Datum: the learner's notes of that day (der Wievielte, ordinal numbers with -te or
 * -ste, gestern / vorgestern / morgen / übermorgen with war or ist, years with neunzehnhundert or zweitausend), with more
 * examples in A1–A2 words (the learner asked, 11 December 2026). A date written in words takes a capital letter for the
 * month (der neunte Zwölfte); the answers accept both.
 */
import {T,check,row,choiceLine,gap,type TekrarDay} from './tekrar-types';

const OWN_KEY='lernkoko-tekrar-2026-12-09-own';
const weekday='((montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag) )?';
const date='der [a-z]+te [a-z]+( [a-z]+)?';
const ownToday=new RegExp('^heute ist '+weekday+date+'$');
const ownYesterday=new RegExp('^gestern war '+weekday+date+'$');
const ownTomorrow=new RegExp('^morgen ist '+weekday+date+'$');
const ownAfter=new RegExp('^uebermorgen ist '+weekday+date+'$');
/** A date in words: with or without der, the month as a number word (Zwölfte) or by name (Dezember). */
const dateAnswers=(day:string,month:string,name:string,year='')=>{const end=year?' '+year:'';return ['der '+day+' '+month+end,'der '+day+' '+name+end,day+' '+month+end,day+' '+name+end];};

export const day20261209:TekrarDay={
 id:'2026-12-09',badge:'09.12.',title:'Das Datum',heading:T('Tarih söyleme'),
 lead:T('Bugün ayın kaçı? · sıra sayıları **-te** mi **-ste** mi · **gestern war … · morgen ist …** · yıllar'),
 short:{'ordinal':T('Sıra sayısı'),'war-ist':'war · ist','datum-bauen':T('Cümle kur'),'schreiben':T('Tarih yaz'),'eigene':T('Şimdi sen')},
 steps:[
  {id:'kapak',title:T('Kapak'),kind:'cover',cover:{
   intro:T('9 Aralık’taki derste Almanca tarih söylemeyi çalıştın: sıra sayıları, *gestern, heute, morgen* ve yıllar. Önce notlarını tekrar et, sonra alıştırmalar, test ve Konuş ile pekiştir.'),
   learn:[T('Bugün ayın kaçı? *Der Wievielte ist heute?*'),T('Sıra sayıları: *-te* mi *-ste* mi? *der neunte · der zwanzigste*'),T('*gestern, vorgestern, morgen, übermorgen* ile tarih söylemek'),T('Yılıyla birlikte tarih: *der fünfte Zwölfte neunzehnhundertneunundneunzig*')],
   cast:['mei','omar','rami','nora'],
  }},
  {id:'datum',title:T('Bugün ayın kaçı?'),kind:'teach',kicker:T('Konu 1 · Der Wievielte ist heute?'),heading:T('Bugün ayın kaçı?'),
   blocks:[
    {t:'rows',rows:[row('Der Wievielte ist heute?','Bugün ayın kaçı?'),row('Welches Datum ist heute?','Bugün tarih ne?')]},
    {t:'p',text:T('Önce **gün**, sonra **ay** gelir. Sayıdan sonraki nokta, sayıyı **sıra sayısı** yapar: *9.* → *neunte*, *12.* → *zwölfte*. Başına *der* gelir.')},
    {t:'rows',rows:[
     row('Heute ist Mittwoch, der neunte Zwölfte.','Bugün 9 Aralık Çarşamba.'),row('Heute ist der neunte Dezember.','Bugün 9 Aralık.'),
     row('Heute ist der erste Mai.','Bugün 1 Mayıs.'),row('Heute ist der dritte Oktober.','Bugün 3 Ekim.'),
    ]},
    {t:'note',text:T('Ayın adını da söyleyebilirsin: *der neunte Dezember*. Yazıyla yazarken ayın sıra sayısı büyük harfle başlar: *der neunte Zwölfte*.')},
    {t:'h',text:T('Sıra sayıları: *-te* mi, *-ste* mi?')},
    {t:'table',head:[T('sayı'),T('kural'),T('örnek')],rows:[
     ['1.–19.',T('sayı + *-te*'),'der vierte, der neunte, der zwölfte, der siebzehnte'],
     ['20.–31.',T('sayı + *-ste*'),'der zwanzigste, der einundzwanzigste, der siebenundzwanzigste'],
    ],say:['der vierte, der neunte, der zwölfte, der siebzehnte','der zwanzigste, der einundzwanzigste, der siebenundzwanzigste']},
    {t:'warn',text:T('Kalıp olarak öğren: *1. erste* · *3. dritte* · *7. siebte* · *8. achte* (*achtte* değil!)')},
    {t:'h',text:T('1’den 31’e')},
    {t:'table',head:['','',''],rows:[
     ['1. erste','11. elfte','21. einundzwanzigste'],['2. zweite','12. zwölfte','22. zweiundzwanzigste'],['3. dritte','13. dreizehnte','23. dreiundzwanzigste'],
     ['4. vierte','14. vierzehnte','24. vierundzwanzigste'],['5. fünfte','15. fünfzehnte','25. fünfundzwanzigste'],['6. sechste','16. sechzehnte','26. sechsundzwanzigste'],
     ['7. siebte','17. siebzehnte','27. siebenundzwanzigste'],['8. achte','18. achtzehnte','28. achtundzwanzigste'],['9. neunte','19. neunzehnte','29. neunundzwanzigste'],
     ['10. zehnte','20. zwanzigste','30. dreißigste'],['','','31. einunddreißigste'],
    ],say:['erste, elfte, einundzwanzigste','zweite, zwölfte, zweiundzwanzigste','dritte, dreizehnte, dreiundzwanzigste','vierte, vierzehnte, vierundzwanzigste','fünfte, fünfzehnte, fünfundzwanzigste','sechste, sechzehnte, sechsundzwanzigste','siebte, siebzehnte, siebenundzwanzigste','achte, achtzehnte, achtundzwanzigste','neunte, neunzehnte, neunundzwanzigste','zehnte, zwanzigste, dreißigste','einunddreißigste']},
    {t:'checks',items:[
     check('17. → der ___',['siebzehnte','siebzehnste','siebte'],'der siebzehnte'),
     check('27. → der ___',['siebenundzwanzigste','siebenundzwanzigte','zwanzigsiebte'],'der siebenundzwanzigste'),
    ]},
   ]},
  {id:'gestern-morgen',title:T('Dün, bugün, yarın'),kind:'teach',kicker:T('Konu 2 · Gestern, heute, morgen'),heading:T('Dün, bugün, yarın'),
   blocks:[
    {t:'p',text:T('Zaman kelimesi başa gelir, çekimli fiil hemen arkasına. Geçmiş için *war*, bugün ve gelecek için *ist*.')},
    {t:'table',head:[T('kelime'),T('anlamı')],rows:[['vorgestern',T('evvelsi gün')],['gestern',T('dün')],['heute',T('bugün')],['morgen',T('yarın')],['übermorgen',T('yarından sonraki gün')],['letzte Woche',T('geçen hafta')],['nächste Woche',T('gelecek hafta')]],
     say:['vorgestern','gestern','heute','morgen','übermorgen','letzte Woche','nächste Woche']},
    {t:'note',text:T('Bu örneklerde bugün: **Perşembe, 10 Aralık**.')},
    {t:'rows',all:true,rows:[
     row('Vorgestern war Dienstag, der achte Zwölfte.','Evvelsi gün 8 Aralık Salıydı.'),
     row('Gestern war Mittwoch, der neunte Zwölfte.','Dün 9 Aralık Çarşambaydı.'),
     row('Heute ist Donnerstag, der zehnte Zwölfte.','Bugün 10 Aralık Perşembe.'),
     row('Morgen ist Freitag, der elfte Zwölfte.','Yarın 11 Aralık Cuma.'),
     row('Übermorgen ist Samstag, der zwölfte Zwölfte.','Yarından sonraki gün 12 Aralık Cumartesi.'),
     row('Nächste Woche Donnerstag ist der siebzehnte Zwölfte.','Gelecek hafta perşembe 17 Aralık.'),
     row('Letzte Woche Donnerstag war der dritte Zwölfte.','Geçen hafta perşembe 3 Aralık’tı.'),
    ]},
    {t:'checks',items:[
     check('Gestern ___ Mittwoch.',['war','ist','sind'],'Gestern war Mittwoch.'),
     check('Morgen ___ Freitag.',['ist','war','sind'],'Morgen ist Freitag.'),
    ]},
   ]},
  {id:'jahre',title:T('Yıllar'),kind:'teach',kicker:T('Konu 3 · Jahreszahlen'),heading:T('Tarihi yılıyla birlikte söyle'),
   blocks:[
    {t:'p',text:T('Sıra: **gün → ay → yıl**. Yılı normal sayı gibi oku: 1900’lü yıllarda *neunzehnhundert* ile, 2000’li yıllarda *zweitausend* ile başla.')},
    {t:'table',head:[T('yıl'),T('okunuşu')],rows:[['1990','neunzehnhundertneunzig'],['1999','neunzehnhundertneunundneunzig'],['2000','zweitausend'],['2008','zweitausendacht'],['2021','zweitausendeinundzwanzig'],['2026','zweitausendsechsundzwanzig']],
     say:['neunzehnhundertneunzig','neunzehnhundertneunundneunzig','zweitausend','zweitausendacht','zweitausendeinundzwanzig','zweitausendsechsundzwanzig']},
    {t:'rows',rows:[
     row('der fünfte Zwölfte neunzehnhundertneunundneunzig','5 Aralık 1999'),
     row('der einundzwanzigste Zweite zweitausend','21 Şubat 2000'),
     row('der siebenundzwanzigste Vierte zweitausendeinundzwanzig','27 Nisan 2021'),
     row('Morgen ist Freitag, der elfte Zwölfte zweitausendsechsundzwanzig.','Yarın 11 Aralık 2026 Cuma.'),
    ]},
    {t:'note',text:T('26 → *sechs + und + zwanzig* = *sechsundzwanzig*. Önce birler, sonra onlar gelir.')},
    {t:'checks',items:[
     check('2021',['zweitausendeinundzwanzig','zweitausendzwanzigeins','zwanzigeinundzwanzig']),
     check('1999',['neunzehnhundertneunundneunzig','neunundneunzighundertneunzehn','neunzehnneunundneunzig']),
    ]},
   ]},
  {id:'ordinal',title:T('Alıştırma 1'),kind:'exercise',kicker:'Alıştırma 1 · Ordinalzahlen',heading:T('Sıra sayısını seç'),lead:T('Sayıyı oku ve doğru sıra sayısını seç.'),
   exercise:{type:'quiz',items:[
    {prompt:'9.',options:['der neunte','der neunzehnte','der neunste']},
    {prompt:'12.',options:['der zwölfte','der zwölfste','der zwanzigste']},
    {prompt:'3.',options:['der dritte','der dreite','der dreiste']},
    {prompt:'8.',options:['der achte','der achtte','der achtste']},
    {prompt:'7.',options:['der siebte','der siebzehnte','der siebste']},
    {prompt:'1.',options:['der erste','der einte','der einste']},
    {prompt:'20.',options:['der zwanzigste','der zwanzigte','der zweite']},
    {prompt:'17.',options:['der siebzehnte','der siebzehnste','der siebte']},
    {prompt:'31.',options:['der einunddreißigste','der einunddreißigte','der dreißigeinste']},
    {prompt:'24.',options:['der vierundzwanzigste','der vierundzwanzigte','der zwanzigvierte']},
   ]}},
  {id:'war-ist',title:T('Alıştırma 2'),kind:'exercise',kicker:'Alıştırma 2 · Gestern war …',heading:T('*war* mı *ist* mi? Doğru günü seç'),lead:T('Bugün: Perşembe, 10 Aralık. Boşluklara dokun ve doğrusunu seç.'),
   exercise:{type:'choice',lines:[
    choiceLine('g1',['Gestern ',gap(['war','ist'],'war'),' Mittwoch, der ',gap(['neunte','zehnte','elfte'],'neunte'),' Zwölfte.']),
    choiceLine('g2',['Heute ',gap(['ist','war'],'ist'),' Donnerstag, der ',gap(['zehnte','zwölfte','neunte'],'zehnte'),' Zwölfte.']),
    choiceLine('g3',['Morgen ',gap(['ist','war'],'ist'),' ',gap(['Freitag','Mittwoch','Samstag'],'Freitag'),', der elfte Zwölfte.']),
    choiceLine('g4',['Vorgestern war ',gap(['Dienstag','Montag','Freitag'],'Dienstag'),', der achte Zwölfte.']),
    choiceLine('g5',['Übermorgen ist Samstag, der ',gap(['zwölfte','zwölfste','elfte'],'zwölfte'),' Zwölfte.']),
    choiceLine('g6',['Nächste Woche Donnerstag ist der ',gap(['siebzehnte','siebzehnste','sechzehnte'],'siebzehnte'),' Zwölfte.']),
    choiceLine('g7',[gap(['Letzte','Nächste'],'Letzte'),' Woche Donnerstag war der dritte Zwölfte.']),
    choiceLine('g8',['Der Wievielte ',gap(['ist','war'],'ist'),' heute?']),
   ]}},
  {id:'datum-bauen',title:T('Alıştırma 3'),kind:'exercise',kicker:'Alıştırma 3 · Sätze bauen',heading:T('Tarih cümlesini kur'),
   exercise:{type:'order',sentences:[
    ['Heute','ist','Mittwoch,','der','neunte','Zwölfte.'],['Vorgestern','war','Dienstag,','der','achte','Zwölfte.'],['Morgen','ist','Freitag,','der','elfte','Zwölfte.'],
    ['Nächste Woche','Donnerstag','ist','der','siebzehnte','Zwölfte.'],['der','einundzwanzigste','Zweite','zweitausend'],['der','fünfte','Zwölfte','neunzehnhundertneunundneunzig'],
    ['Der Wievielte','ist','heute?'],
   ],meanings:[
    T('Bugün 9 Aralık Çarşamba.'),T('Evvelsi gün 8 Aralık Salıydı.'),T('Yarın 11 Aralık Cuma.'),T('Gelecek hafta perşembe 17 Aralık.'),T('21 Şubat 2000'),T('5 Aralık 1999'),T('Bugün ayın kaçı?'),
   ]}},
  {id:'schreiben',title:T('Alıştırma 4'),kind:'exercise',kicker:'Alıştırma 4 · Das Datum schreiben',heading:T('Tarihi yazıyla yaz'),lead:T('Tarihi harflerle yaz: *der* + gün + ay (+ yıl). Ay sayıyla (*Zwölfte*) ya da adıyla (*Dezember*) olabilir. Büyük/küçük harf önemli değil.'),
   exercise:{type:'write',rows:[
    {given:'9.12.',answers:dateAnswers('neunte','Zwölfte','Dezember'),say:'der neunte Zwölfte'},
    {given:'3.10.',answers:dateAnswers('dritte','Zehnte','Oktober'),say:'der dritte Zehnte'},
    {given:'1.5.',answers:dateAnswers('erste','Fünfte','Mai'),say:'der erste Fünfte'},
    {given:'17.12.',answers:dateAnswers('siebzehnte','Zwölfte','Dezember'),say:'der siebzehnte Zwölfte'},
    {given:'20.3.',answers:dateAnswers('zwanzigste','Dritte','März'),say:'der zwanzigste Dritte'},
    {given:'8.7.',answers:dateAnswers('achte','Siebte','Juli'),say:'der achte Siebte'},
    {given:'27.4.2021',answers:dateAnswers('siebenundzwanzigste','Vierte','April','zweitausendeinundzwanzig'),say:'der siebenundzwanzigste Vierte zweitausendeinundzwanzig'},
    {given:'5.12.1999',answers:dateAnswers('fünfte','Zwölfte','Dezember','neunzehnhundertneunundneunzig'),say:'der fünfte Zwölfte neunzehnhundertneunundneunzig'},
   ]}},
  {id:'eigene',title:T('Alıştırma 5'),kind:'exercise',kicker:'Alıştırma 5 · Und heute?',heading:T('Şimdi sen: kendi takvimin'),lead:T('Takvime bak ve tam cümleyle yaz. Kalıba uyan cümle yeşil olur.'),
   exercise:{type:'own',key:OWN_KEY,prompts:[
    {question:'Der Wievielte ist heute?',pattern:ownToday,placeholder:'Heute ist Donnerstag, der zehnte Zwölfte.'},
    {question:'Und gestern?',pattern:ownYesterday,placeholder:'Gestern war Mittwoch, der neunte Zwölfte.'},
    {question:'Und morgen?',pattern:ownTomorrow,placeholder:'Morgen ist Freitag, der elfte Zwölfte.'},
    {question:'Und übermorgen?',pattern:ownAfter,placeholder:'Übermorgen ist Samstag, der zwölfte Zwölfte.',optional:true},
   ]}},
  {id:'test',title:T('Test'),kind:'test',test:[
   ['9. → der ___',['neunte','neunzehnte','neunste'],'neunte','der neunte'],
   ['17. → der ___',['siebzehnte','siebzehnste','siebente'],'siebzehnte','der siebzehnte'],
   ['27. → der ___',['siebenundzwanzigste','siebenundzwanzigte','zwanzigsiebte'],'siebenundzwanzigste','der siebenundzwanzigste'],
   ['8. → der ___',['achte','achtte','achtste'],'achte','der achte'],
   ['3. → der ___',['dritte','dreite','dreiste'],'dritte','der dritte'],
   ['1. → der ___',['erste','einte','einste'],'erste','der erste'],
   [T('Bugün Perşembe, 10 Aralık. „Gestern ___ Mittwoch.“'),['war','ist','sind'],'war','Gestern war Mittwoch.'],
   [T('Bugün Perşembe, 10 Aralık. „Übermorgen ist Samstag, der ___ Zwölfte.“'),['zwölfte','elfte','achte'],'zwölfte','Übermorgen ist Samstag, der zwölfte Zwölfte.'],
   [T('Bugün Perşembe, 10 Aralık. „Vorgestern war ___.“'),['Dienstag','Montag','Freitag'],'Dienstag','Vorgestern war Dienstag.'],
   ['1999',['neunzehnhundertneunundneunzig','neunundneunzighundertneunzehn','neunzehnneunundneunzig'],'neunzehnhundertneunundneunzig','neunzehnhundertneunundneunzig'],
   ['2021',['zweitausendeinundzwanzig','zweitausendzwanzigeins','zwanzigeinundzwanzig'],'zweitausendeinundzwanzig','zweitausendeinundzwanzig'],
   ['26',['sechsundzwanzig','zwanzigsechs','sechszwanzig'],'sechsundzwanzig','sechsundzwanzig'],
   [T('5 Aralık 1999: hangi sıra doğru?'),['der fünfte Zwölfte neunzehnhundertneunundneunzig','neunzehnhundertneunundneunzig der fünfte Zwölfte','der Zwölfte fünfte neunzehnhundertneunundneunzig'],'der fünfte Zwölfte neunzehnhundertneunundneunzig','der fünfte Zwölfte neunzehnhundertneunundneunzig'],
   [T('„Der Wievielte ist heute?“ ne demek?'),[T('Bugün ayın kaçı?'),T('Bugün günlerden ne?'),T('Saat kaç?')],T('Bugün ayın kaçı?'),''],
   [T('„letzte Woche“ ne demek?'),[T('geçen hafta'),T('gelecek hafta'),T('bu hafta')],T('geçen hafta'),''],
  ]},
  {id:'konus',title:T('Konuş'),kind:'speak',lead:T('Soruyu dinle, cevabı dinle, sonra sen yüksek sesle söyle. Üç cevapta senin cümlelerin var (Alıştırma 5).'),speak:[
   {who:'mei',question:'Der Wievielte ist heute?',answer:'Heute ist Donnerstag, der zehnte Zwölfte.',own:{key:OWN_KEY,index:0,pattern:ownToday}},
   {who:'mei',question:'Und welcher Tag war gestern?',answer:'Gestern war Mittwoch, der neunte Zwölfte.',own:{key:OWN_KEY,index:1,pattern:ownYesterday}},
   {who:'omar',question:'Und morgen?',answer:'Morgen ist Freitag, der elfte Zwölfte.',own:{key:OWN_KEY,index:2,pattern:ownTomorrow}},
   {who:'rami',question:'Welches Datum ist nächste Woche Donnerstag?',answer:'Nächste Woche Donnerstag ist der siebzehnte Zwölfte.'},
   {who:'nora',question:'Wie liest man das Jahr 2026?',answer:'Zweitausendsechsundzwanzig.'},
  ]},
  {id:'ozet',title:T('Bitti'),kind:'end',end:{
   can:[T('Tarih sormak ve söylemek: *Der Wievielte ist heute?*'),T('Sıra sayılarını kullanmak: *der neunte · der zwanzigste*'),T('*Gestern war … · Morgen ist …* demek'),T('Yılları okumak: *neunzehnhundertneunundneunzig · zweitausendsechsundzwanzig*')],
   summary:T('**Kısa özet:** gün → ay → yıl · 1–19 → _-te_, 20’den sonra → _-ste_ · _erste, dritte, siebte, achte_ ezberle · geçmiş _war_, bugün ve yarın _ist_'),
  }},
 ],
};

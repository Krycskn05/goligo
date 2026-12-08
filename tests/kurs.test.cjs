// A2.1 · Lektion 1 „Unser neuer Kurs“ (the learner asked, 7 December 2026): the first unit of the A2.1 course, Teil A as
// data (lib/kurs-a.ts) drawn by one step view (app/kurs-steps.tsx) like Lektion 3–5: words first, then the topics, the
// exercises in order, a test, Konuş. Every Turkish text is in the en / ar / uk / de packs (CLAUDE.md: five languages).
const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
const compiled=process.env.STUDY_CHECK_DIR;if(!compiled)throw Error('Set STUDY_CHECK_DIR.');
const load=name=>require(path.join(compiled,name+'.js'));
const course=load('kurs-course'),progress=load('kurs-progress'),sync=load('lesson-sync'),place=load('last-place'),words=load('willkommen-course'),goals=load('unit-goals'),units=load('textbook-curriculum');
const read=file=>fs.readFileSync(file,'utf8');
const languages=['en','ar','uk','de'];
const packs=Object.fromEntries(languages.map(id=>[id,JSON.parse(read(`lib/unit-packs/${id}.json`))]));

test('A2.1 is a level of its own with Lektion 1; the unit card opens the page and shows its progress',()=>{
 const unit=units.courseUnits.find(item=>item.id==='a21-01');
 assert.ok(unit);assert.equal(unit.level,'A2.1');assert.equal(unit.number,1);assert.equal(unit.de,'Unser neuer Kurs');assert.equal(unit.names.length,6);
 assert.equal(course.KURS_UNIT,'a21-01');assert.equal(course.KURS_PATH,'/a2-1/unser-neuer-kurs');
 const catalogue=read('app/category-study.tsx');
 assert.ok(catalogue.includes("'A1.1','A1.2','A2.1'"),'the A2.1 tab');
 assert.ok(catalogue.includes("unit.id==='a21-01'?'/a2-1/unser-neuer-kurs'")&&catalogue.includes("unit.id==='a21-01'?kurs:")&&catalogue.includes("import('@/lib/kurs-progress')"));
 assert.ok(fs.existsSync('app/a2-1/unser-neuer-kurs/page.tsx'));
 assert.ok(goals.unitGoalsFor('a21-01').length>=6);assert.deepEqual(course.kursGoals,goals.unitGoalsFor('a21-01'));
});

test('Teil A–D: every step id once, words → topics → exercises → test → Konuş → end',()=>{
 assert.deepEqual(course.kursPartList.map(part=>part.id),['a','b','c','d']);
 assert.deepEqual(course.kursPartList.map(part=>part.title),['Sagen wir du oder Sie?','Wie war der erste Tag?','Alle sind herzlich willkommen!','Erzähl doch eine Geschichte.']);
 const order=['cover','teach','exercise','test','speak','end'];
 for(const part of course.kursPartList){
  const ids=part.steps.map(step=>step.id);assert.equal(new Set(ids).size,ids.length,part.id+': unique ids');
  const kinds=part.steps.map(step=>order.indexOf(step.kind));assert.ok(kinds.every((k,i)=>k>=0&&(i===0||k>=kinds[i-1])),part.id+': steps in order');
  assert.equal(part.steps[0].kind,'cover');assert.ok(part.steps[1].blocks.some(block=>block.t==='cards'),part.id+': the words come first');
  assert.ok(part.steps.filter(step=>step.kind==='exercise').length>=8,part.id+': eight exercises');
  assert.ok((part.steps.find(step=>step.kind==='test').test??[]).length>=12,part.id+': a test');
  assert.ok(Object.keys(part.short).every(id=>ids.includes(id)),part.id+': short names of real steps');
  for(const block of part.steps.flatMap(step=>step.blocks??[]))if(block.t==='table'){
   if(block.say)assert.equal(block.say.length,block.rows.length,part.id+': a table reads every row');
   for(const cells of block.rows)assert.equal(cells.length,block.head.length,part.id+': a row has a cell under every heading');
  }
  part.steps.filter(step=>step.kind==='exercise').forEach((step,i)=>assert.ok(step.kicker.startsWith('Alıştırma '+(i+1)+' · '),part.id+':'+step.id));
 }
 const all=JSON.stringify(course.kursPartList);
 for(const piece of ['Wie heißen Sie?','Wie geht es Ihnen?','Wie heißt ihr?','seit drei Monaten','Sagen wir du oder Sie?','Das ist mir egal.','Ich möchte lieber Sie sagen.','Wollen wir uns duzen?',
  'Das ist bei mir anders.','Ich auch nicht.','Wer schreibt?','Wie schreibt man','Wie oft','Mit wem','Englisch spreche ich gut.','Ich kann gut kochen.','Stellen Sie sich vor.','Hängen Sie die Plakate auf.',
  'Ich war neugierig und ein bisschen nervös.','Die Lehrerin hat uns freundlich begrüßt.','Das habe ich nicht gewusst.','Ich habe noch niemanden gekannt.','telefonieren → telefoniert','Am Nachmittag habe ich eine Schifffahrt',
  'Alle sind herzlich willkommen!','Niemand macht gern Grammatik-Übungen!','Macht bitte das Licht aus!','Man darf im Büro nicht rauchen.','Bitte zieht die Schuhe aus.',
  'Zuerst ist Yasemin schnell aus dem Haus gegangen.','Sie ist zur Haltestelle gelaufen.','Am Ende war Yasemin glücklich.','langweilig','Erzähl doch mal!'])assert.ok(all.includes(piece),piece);
});

test('every exercise can be solved: the right answer is among the options, every pattern takes its example',()=>{
 for(const part of course.kursPartList)for(const step of part.steps){
  const where=part.id+':'+step.id;const exercise=step.exercise;
  if(exercise?.type==='quiz')for(const item of exercise.items){assert.equal(new Set(item.options).size,item.options.length,where);assert.ok(item.options.length>=2,where);}
  if(exercise?.type==='choice')for(const line of exercise.lines)for(const piece of line.parts)if(typeof piece!=='string'){assert.ok(piece.options.includes(piece.answer),where+' '+line.key);assert.equal(new Set(piece.options).size,piece.options.length,where+' '+line.key);}
  if(exercise?.type==='gaps')for(const line of exercise.lines)assert.equal((line.text.match(/___/g)??[]).length,line.answers.length,where+' '+line.text);
  if(exercise?.type==='gaps')assert.equal(exercise.say.length,exercise.lines.length,where);
  if(exercise?.type==='gaps')exercise.lines.forEach((line,i)=>{const filled=line.text.split('___').map((piece,k)=>piece+(line.answers[k]?.[0]??'')).join('');assert.ok(filled.endsWith(exercise.say[i])||filled===exercise.say[i],where+' '+filled);});
  if(exercise?.type==='own'){assert.match(exercise.key,/^lernkoko-a21l1[a-d]-own$/);for(const prompt of exercise.prompts)assert.match(words.normalizeLoose(prompt.placeholder),prompt.pattern,where+' '+prompt.placeholder);}
  for(const question of step.test??[]){assert.equal(question[1][0],question[2],where+': the first option is right');assert.equal(new Set(question[1]).size,question[1].length,where+' '+question[0]);}
  for(const row of step.speak??[])if(row.own){
   const own=part.steps.find(item=>item.exercise?.type==='own'&&item.exercise.key===row.own.key);assert.ok(own,where+': Konuş reads the own sentences of its part');
   assert.equal(String(own.exercise.prompts[row.own.index].pattern),String(row.own.pattern),where+': the same pattern as the exercise');}
 }
 for(const id of ['a','b','c','d'])assert.ok(course.kursScored[id].every(item=>item.total>0),id);
});

test('only the right answer is read after an answer: never a Turkish text, never the question',()=>{
 for(const part of course.kursPartList)for(const step of part.steps){
  for(const question of step.test??[])assert.ok(!course.isKursTurkish(question[3]),part.id+':'+step.id+' '+question[3]);
  if(step.exercise?.type==='quiz')for(const item of step.exercise.items)assert.ok(!course.isKursTurkish(item.say??item.options[0]),part.id+':'+step.id);
  for(const block of step.blocks??[])if(block.t==='checks')for(const item of block.items)assert.ok(item.say===''||!course.isKursTurkish(item.say),part.id+':'+step.id+' '+item.q);
 }
 const voices=course.kursSpeechTexts();assert.ok(voices.length>150,voices.length);
 assert.ok(voices.every(text=>!course.isKursTurkish(text)),'only German is spoken');
 assert.match(read('scripts/voices/list-texts.cjs'),/load\('kurs-course'\)\.kursSpeechTexts\(\)/,'the site voices are made for A2.1 Lektion 1');
});

test('every Turkish text of A2.1 Lektion 1 is in the English, Arabic, Ukrainian and German packs (CLAUDE.md: five languages)',()=>{
 const texts=new Set([...course.kursTurkishTexts(),...goals.unitGoalsFor('a21-01')]);
 for(const file of ['app/kurs-steps.tsx','app/kurs-study.tsx']){
  const source=read(file);
  for(const m of source.matchAll(/\but\((['"])((?:\\.|(?!\1).)*)\1/g))texts.add(m[2]);
  for(const m of source.matchAll(/<Tx(?: key="[^"]*")? text="([^"]*)"/g))texts.add(m[1]);
 }
 assert.ok(texts.size>250,texts.size);
 for(const id of languages)for(const text of texts)assert.ok(typeof packs[id][text]==='string'&&packs[id][text].trim(),id+': '+text);
 const marks=text=>[...text.matchAll(/\{\w+\}/g)].map(m=>m[0]).sort().join(' ');
 const german=text=>[...text.replace(/\*\*[^*]+\*\*/g,'').matchAll(/\*(?!\*)[^*\s][^*]*\*(?!\*)|~[^~]+~|\[(?:der|die|das)\]/g)].map(m=>m[0]).sort().join(' | ');
 for(const id of languages)for(const text of texts){assert.equal(marks(packs[id][text]),marks(text),id+' {marks}: '+text);assert.equal(german(packs[id][text]),german(text),id+' German parts: '+text);}
 // A word shown as a question must not give its German answer away in the German help.
 for(const [text,answer] of [['ortak nokta',/Gemeinsamkeit/],['ayakkabı numarası',/Schuhgröße/],['„Benim için fark etmez.“',/egal/],['„Kim yazıyor?“',/schreibt/],['„üç aydır“',/Monat/],
  ['meraklı',/neugierig/],['„meraklı“',/neugierig/],['mutlu',/glücklich/],['emin olmayan, kararsız',/unsicher/],['neyse ki',/Glück/],['„neyse ki“',/Glück/],['bilmek (bilgi)',/wissen/],['„Biraz gergindim.“',/nervös/],
  ['etkinlik',/Veranstaltung/],['„etkinlik“',/Veranstaltung/],['semt, mahalle',/Viertel/],['boş',/leer/],['tavsiye, öğüt',/\bRat\b/],['12 kişiden 12’si geldi:',/Alle/],
  ['otobüsü kaçırmak',/verpass/],['durak',/Haltestelle/],['sonunda',/Ende/],['anahtar',/Schlüssel/],['„sıkıcı“: doğru yazım hangisi?',/langweil/],['„güler yüzlü“: doğru yazım hangisi?',/freundlich/]])
  assert.ok(!answer.test(packs.de[text]),'de gives the answer away: '+text+' → '+packs.de[text]);
});

test('our own texts with the site\'s people; the teacher has no picture',()=>{
 const source=['a','b','c','d'].map(id=>read('lib/kurs-'+id+'.ts')).join('\n');
 for(const name of ['Lucian','Eli','Kenta','Abe','Omar \\+ Asanah','Asanah','Madalo','Anisha','Luisa'])assert.ok(!new RegExp('\\b'+name+'\\b').test(source),name);
 const cast=new Set(course.kursPartList.flatMap(part=>part.steps.flatMap(step=>[...(step.cover?.cast??[]),...(step.blocks??[]).flatMap(block=>block.t==='talk'?block.lines.map(line=>line.who):block.t==='rows'&&block.who?[block.who]:[]),...(step.speak??[]).map(row=>row.who)])));
 assert.ok(cast.size>=7,'the site\'s people');
 for(const who of cast)if(who!=='paul')assert.ok(fs.existsSync(`public/toon/lektion1/${who}.webp`),who+' has a portrait and a voice');
});

test('pictures: the learner\'s 3D pictures exist as whole squares (480 × 480), the covers are 960 × 540, every file is used',()=>{
 const pictures=load('kurs-pictures');
 const size=file=>{const b=fs.readFileSync(file);assert.equal(b.toString('ascii',0,4),'RIFF',file);const kind=b.toString('ascii',12,16);
  if(kind==='VP8X')return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];if(kind==='VP8 ')return [b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff];
  if(kind==='VP8L'){const bits=b.readUInt32LE(21);return [(bits&0x3fff)+1,((bits>>14)&0x3fff)+1];}throw Error(file+' '+kind);};
 const used=new Set([...Object.values(pictures.kursPic),...Object.values(pictures.kursCovers).map(cover=>cover.src)]);
 for(const src of Object.values(pictures.kursPic)){assert.ok(fs.existsSync('public'+src),src);assert.deepEqual(size('public'+src),[480,480],src);}
 assert.match(read('app/kurs-steps.tsx'),/width=\{480\} height=\{480\}/,'the pictures are drawn as squares');
 assert.match(read('app/kurs-study.tsx'),/k21-page/);assert.match(read('app/layout.tsx'),/import "\.\/kurs\.css";/);
 assert.match(read('app/kurs.css'),/\.k21-page img\.l1a-scene \{[^}]*aspect-ratio:1\/1/,'a quiz picture or scene is a square of its own size, no empty stripes');
 for(const part of course.kursPartList)assert.deepEqual(size('public'+part.cover.src),[960,540],part.cover.src);
 for(const file of fs.readdirSync('public/toon/a21-lektion1'))assert.ok(used.has('/toon/a21-lektion1/'+file),file+' is used');
 assert.ok(!fs.readdirSync('public/toon/a21-lektion1').some(file=>file.startsWith('gecici')),'the temporary cover is gone');
 for(const word of load('kurs-a').wordsA)assert.ok(word.pic,word.de+' has its picture');
});

test('progress: kept in the browser, travels with the account as lesson a21l1; the own sentences stay on the device',()=>{
 assert.ok(sync.SYNC_LESSONS.includes('a21l1'));
 for(const id of ['a','b','c','d']){
  for(const key of [progress.k21PartKeys[id].scores,progress.k21PartKeys[id].step,'lernkoko-a21l1'+id+'-run'])assert.equal(sync.syncLessonOf(key),'a21l1',key);
  assert.equal(sync.syncLessonOf('lernkoko-a21l1'+id+'-own'),null,id+': the own sentences stay on the device');
 }
 assert.equal(sync.syncLessonOf(progress.K21_PART_KEY),'a21l1');
 assert.equal(sync.syncLessonOf('lernkoko-l5a-scores'),'l5','Lektion 5 stays l5');assert.equal(sync.syncLessonOf('lernkoko-l1a-scores'),'l1','Lektion 1 stays l1');
 const empty=progress.kursLessonProgress({});assert.equal(empty.percent,0);assert.ok(empty.total>40);
 assert.equal(place.placePath('kurs'),'/a2-1/unser-neuer-kurs');assert.equal(place.placeUnit.kurs,'a21-01');
 assert.equal(place.lessonStepHref('kurs','a','test'),'/a2-1/unser-neuer-kurs?adim=test');
});

test('Teil A → B → C → D: each part leads to the next, D ends the unit with „Alles klar?“ over the whole of Lektion 1',()=>{
 const parts=course.kursPartList;
 for(let i=0;i<parts.length;i++){
  const end=parts[i].steps.find(step=>step.kind==='end').end;
  if(i<parts.length-1)assert.deepEqual(end.next,{part:parts[i+1].id,title:parts[i+1].title},parts[i].id);else assert.equal(end.next,undefined);
 }
 const d=course.kursParts.d;const test=d.steps.find(step=>step.kind==='test');
 assert.equal(test.title,'Alles klar?');assert.ok(test.test.length>=15);
 const all=JSON.stringify(test.test);
 for(const piece of ['heißen','seit','nervös','gewusst','begrüßt','Nachbarschaftshaus','Macht','ist','hat','langweilig'])assert.ok(all.includes(piece),'Alles klar? asks about '+piece);
 assert.ok(d.steps.some(step=>step.id==='wiederholung'),'a review of the whole unit before the test');
 // Teil B, C and D show the learner's pictures: every card has one, and every scene of the story is a picture quiz item.
 for(const words of [load('kurs-b').wordsB,load('kurs-c').wordsC,load('kurs-d').wordsD])for(const word of words)assert.ok(word.pic,word.de);
 const quiz=d.steps.find(step=>step.id==='was-passiert').exercise;assert.equal(quiz.items.length,8);assert.ok(quiz.items.every(item=>item.pic));
});

test('the teaching steps are pages of a notebook with a taped photo, handwriting and sticky notes (the learner chose „Defter notu“, 8 December 2026)',()=>{
 assert.match(read('app/kurs-steps.tsx'),/case 'teach':return <div className="k21-note"><NotePhoto /);
 const css=read('app/kurs.css');
 for(const piece of ['.k21-note{','.k21-polaroid{','font-family:"Goliqo Hand"','.k21-note .l1a-note::after','.k21-note .l15-warn{','.k21-note b:not([lang])','[dir="rtl"] .k21-polaroid'])assert.ok(css.includes(piece),piece);
 const fonts=[...css.matchAll(/url\((\/fonts\/caveat\/[^)]+\.woff2)\)/g)].map(m=>m[1]);assert.equal(fonts.length,6);
 for(const file of fonts)assert.ok(fs.existsSync('public'+file),file);
 assert.ok(fs.existsSync('public/fonts/caveat/OFL.txt'),'the font licence travels with the font');
 for(const who of ['yasemin','mei','nikos','aisha','omar','rami','nora'])assert.ok(fs.existsSync(`public/toon/lektion1/${who}.webp`),who);
});

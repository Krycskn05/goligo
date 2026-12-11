// Günlük tekrar (the learner asked, 11 December 2026): the days of the learner's German course under their dates, newest
// first, each a short lesson made from the learner's own notes (lib/tekrar-<date>.ts) — notebook pages, exercises
// (choose, build the sentence, write), a test and Konuş — on /gunluk-tekrar, in five languages like every unit (CLAUDE.md).
const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
const compiled=process.env.STUDY_CHECK_DIR;if(!compiled)throw Error('Set STUDY_CHECK_DIR.');
const load=name=>require(path.join(compiled,name+'.js'));
const course=load('tekrar-course'),progress=load('tekrar-progress'),sync=load('lesson-sync'),words=load('willkommen-course'),visits=load('visits');
const read=file=>fs.readFileSync(file,'utf8');
const languages=['en','ar','uk','de'];
const packs=Object.fromEntries(languages.map(id=>[id,JSON.parse(read(`lib/unit-packs/${id}.json`))]));
const days=course.tekrarDayList;

test('a section of its own: /gunluk-tekrar, in the left menu after the units, named in the visit statistics',()=>{
 assert.equal(course.TEKRAR_PATH,'/gunluk-tekrar');assert.ok(fs.existsSync('app/gunluk-tekrar/page.tsx'));
 assert.equal(course.TEKRAR_NAMES.length,6);assert.equal(course.TEKRAR_NAMES[0],'Günlük tekrar');
 const menu=read('app/site-menu.tsx');
 assert.ok(menu.includes("import {TEKRAR_PATH,TEKRAR_NAMES} from '@/lib/tekrar-names';"),'the menu loads the name only, not the days');
 assert.ok(menu.indexOf("link('review')")>menu.indexOf("link('units')")&&menu.indexOf("link('review')")<menu.indexOf("link('exam')"),'after the units');
 assert.ok(read('app/nav-icons.tsx').includes(' review:<>')&&read('app/koko-theme.css').includes('.nav-icon-review {'));
 assert.equal(visits.PAGE_NAMES['/gunluk-tekrar'],'Günlük tekrar');
 assert.match(read('app/layout.tsx'),/import "\.\/tekrar\.css";/);
 const page=read('app/tekrar-study.tsx');
 for(const piece of ["useSyncVersion('tekrar')",'<TekrarLesson key={synced}','current="review"','k21-page tk-page','<CalendarLeaf'])assert.ok(page.includes(piece),piece);
});

test('days: newest first, the date as id and badge, every step id once, notes → exercises → test → Konuş → end',()=>{
 assert.ok(days.length>=3);
 assert.deepEqual(days.map(day=>day.id),[...days.map(day=>day.id)].sort().reverse(),'newest first');
 for(const piece of ['2026-12-11','2026-12-10','2026-12-09'])assert.ok(course.isTekrarDay(piece),piece);
 const order=['cover','teach','exercise','test','speak','end'];
 for(const day of days){
  assert.match(day.id,/^\d{4}-\d\d-\d\d$/);const [y,m,d]=day.id.split('-');assert.equal(day.badge,d+'.'+m+'.',day.id);
  assert.equal(course.tekrarDate(day).day,Number(d));
  const ids=day.steps.map(step=>step.id);assert.equal(new Set(ids).size,ids.length,day.id+': unique ids');
  const kinds=day.steps.map(step=>order.indexOf(step.kind));assert.ok(kinds.every((k,i)=>k>=0&&(i===0||k>=kinds[i-1])),day.id+': steps in order');
  assert.equal(day.steps[0].kind,'cover');assert.equal(day.steps.at(-1).kind,'end');
  assert.ok(day.steps.filter(step=>step.kind==='teach').length>=3,day.id+': the notes');
  assert.ok(day.steps.filter(step=>step.kind==='exercise').length>=5,day.id+': exercises');
  assert.ok(day.steps.some(step=>step.exercise?.type==='order'),day.id+': building sentences');
  assert.ok((day.steps.find(step=>step.kind==='test').test??[]).length>=15,day.id+': a test');
  assert.ok((day.steps.find(step=>step.kind==='speak').speak??[]).length>=5,day.id+': Konuş');
  assert.ok(Object.keys(day.short).every(id=>ids.includes(id)),day.id+': short names of real steps');
  for(const group of course.tekrarGroups(day))assert.ok(group.ids.length>0,day.id+': '+group.id);
  for(const block of day.steps.flatMap(step=>step.blocks??[]))if(block.t==='table'){
   if(block.say)assert.equal(block.say.length,block.rows.length,day.id+': a table reads every row');
   for(const cells of block.rows)assert.equal(cells.length,block.head.length,day.id+': a row has a cell under every heading');
  }
  day.steps.filter(step=>step.kind==='exercise').forEach((step,i)=>assert.ok(step.kicker.startsWith('Alıştırma '+(i+1)+' · '),day.id+':'+step.id));
 }
 // The learner's own notes are in it.
 const all=JSON.stringify(days);
 for(const piece of ['Der Wievielte ist heute?','Heute ist Mittwoch, der neunte Zwölfte.','der siebenundzwanzigste Vierte zweitausendeinundzwanzig','Nächste Woche Donnerstag ist der siebzehnte Zwölfte.',
  'Wann trinkst du Kaffee?','Welche Filme siehst du gern?','Ich gehe ins Hasır-Restaurant.','Kannst du mir bitte sagen, wohin du essen gehst?','weil ich auf niemanden angewiesen sein möchte','Ich habe einen alten Hund.',
  'Ich möchte gerne wissen, wo du wohnst.','Ich wüsste gerne, wann der Zug fährt.','Mich interessiert, was du beruflich machst.','Ich möchte gerne wissen, wen du gestern besucht hast.','Ich wüsste gerne, wann der Kurs anfängt.','Ich würde gerne wissen, warum du mich gestern nicht angerufen hast.'])assert.ok(all.includes(piece),piece);
});

test('every exercise can be solved: the right answer is among the options, every pattern takes its example',()=>{
 for(const day of days)for(const step of day.steps){
  const where=day.id+':'+step.id;const exercise=step.exercise;
  if(exercise?.type==='quiz')for(const item of exercise.items){assert.equal(new Set(item.options).size,item.options.length,where);assert.ok(item.options.length>=2,where);}
  if(exercise?.type==='choice')for(const line of exercise.lines)for(const piece of line.parts)if(typeof piece!=='string'){assert.ok(piece.options.includes(piece.answer),where+' '+line.key);assert.equal(new Set(piece.options).size,piece.options.length,where+' '+line.key);}
  if(exercise?.type==='gaps'){
   assert.equal(exercise.say.length,exercise.lines.length,where);
   exercise.lines.forEach((line,i)=>{assert.equal((line.text.match(/___/g)??[]).length,line.answers.length,where+' '+line.text);const filled=line.text.split('___').map((piece,k)=>piece+(line.answers[k]?.[0]??'')).join('');assert.ok(filled.endsWith(exercise.say[i]),where+' '+filled);});
  }
  if(exercise?.type==='write')for(const row of exercise.rows){assert.ok(row.answers.length>0,where);assert.ok(words.acceptsAnswer(row.say,row.answers),where+' '+row.say);}
  if(exercise?.type==='order'){
   assert.equal(exercise.sentences.length,exercise.meanings.length,where);
   for(const sentence of exercise.sentences){assert.ok(sentence.length>=3,where+' '+sentence.join(' '));assert.ok(new Set(sentence).size>=2,where);}
   for(const meaning of exercise.meanings)assert.ok(course.isTekrarTurkish(meaning),where+': the meaning goes through the packs');
  }
  if(exercise?.type==='own'){assert.equal(exercise.key,'lernkoko-tekrar-'+day.id+'-own');for(const prompt of exercise.prompts)assert.match(words.normalizeLoose(prompt.placeholder),prompt.pattern,where+' '+prompt.placeholder);}
  for(const question of step.test??[]){assert.equal(question[1][0],question[2],where+': the first option is right');assert.equal(new Set(question[1]).size,question[1].length,where+' '+question[0]);}
  for(const row of step.speak??[])if(row.own){
   const own=day.steps.find(item=>item.exercise?.type==='own'&&item.exercise.key===row.own.key);assert.ok(own,where+': Konuş reads the own sentences of its day');
   assert.equal(String(own.exercise.prompts[row.own.index].pattern),String(row.own.pattern),where+': the same pattern as the exercise');}
 }
 for(const day of days)assert.ok(course.tekrarScored[day.id].every(item=>item.total>0),day.id);
});

test('only the right answer is read after an answer: never a Turkish text, never the question',()=>{
 for(const day of days)for(const step of day.steps){
  for(const question of step.test??[])assert.ok(!course.isTekrarTurkish(question[3]),day.id+':'+step.id+' '+question[3]);
  if(step.exercise?.type==='quiz')for(const item of step.exercise.items)assert.ok(!course.isTekrarTurkish(item.say??item.options[0]),day.id+':'+step.id);
  for(const block of step.blocks??[])if(block.t==='checks')for(const item of block.items)assert.ok(item.say===''||!course.isTekrarTurkish(item.say),day.id+':'+step.id+' '+item.q);
 }
 const voices=course.tekrarSpeechTexts();assert.ok(voices.length>150,voices.length);
 assert.ok(voices.every(text=>!course.isTekrarTurkish(text)),'only German is spoken');
 assert.match(read('scripts/voices/list-texts.cjs'),/load\('tekrar-course'\)\.tekrarSpeechTexts\(\)/,'the site voices are made for Günlük tekrar');
});

test('every Turkish text of Günlük tekrar is in the English, Arabic, Ukrainian and German packs (CLAUDE.md: five languages)',()=>{
 const texts=new Set(course.tekrarTurkishTexts());
 for(const file of ['app/tekrar-steps.tsx','app/tekrar-study.tsx']){
  const source=read(file);
  for(const m of source.matchAll(/\but\((['"])((?:\\.|(?!\1).)*)\1/g))texts.add(m[2]);
  for(const m of source.matchAll(/<Tx(?: key="[^"]*")? text="([^"]*)"/g))texts.add(m[1]);
 }
 assert.ok(texts.size>300,texts.size);
 for(const id of languages)for(const text of texts)assert.ok(typeof packs[id][text]==='string'&&packs[id][text].trim(),id+': '+text);
 const marks=text=>[...text.matchAll(/\{\w+\}/g)].map(m=>m[0]).sort().join(' ');
 const german=text=>[...text.replace(/\*\*[^*]+\*\*/g,'').matchAll(/\*(?!\*)[^*\s][^*]*\*(?!\*)|~[^~]+~|\[(?:der|die|das)\]/g)].map(m=>m[0]).sort().join(' | ');
 for(const id of languages)for(const text of texts){assert.equal(marks(packs[id][text]),marks(text),id+' {marks}: '+text);assert.equal(german(packs[id][text]),german(text),id+' German parts: '+text);}
 // A Turkish option or question must not give its German answer away in the German help.
 for(const [text,answer] of [['Bugün ayın kaçı?',/Wievielte/],['geçen hafta',/letzte/],['„letzte Woche“ ne demek?',/vergangen|vorige/],['Birkaç arkadaşına soruyorsun. Hangisi?',/ihr/]])
  assert.ok(!answer.test(packs.de[text]),'de gives the answer away: '+text+' → '+packs.de[text]);
});

test('our own sentences with the site\'s people; every speaker has a portrait and a voice',()=>{
 const cast=new Set(days.flatMap(day=>day.steps.flatMap(step=>[...(step.cover?.cast??[]),...(step.blocks??[]).flatMap(block=>block.t==='talk'?block.lines.map(line=>line.who):block.t==='rows'&&block.who?[block.who]:[]),...(step.speak??[]).map(row=>row.who)])));
 assert.ok(cast.size>=6,'the site\'s people');
 for(const who of cast)assert.ok(fs.existsSync(`public/toon/lektion1/${who}.webp`),who+' has a portrait and a voice');
 assert.ok(!/\bAli\b/.test(days.map(day=>JSON.stringify(day)).join('')),'the course\'s people, not names from the board');
});

test('progress: kept in the browser, travels with the account as lesson tekrar; the own sentences stay on the device',()=>{
 assert.ok(sync.SYNC_LESSONS.includes('tekrar'));
 for(const day of days){
  const keys=progress.tekrarKeys(day.id);
  for(const key of [keys.scores,keys.step,keys.run])assert.equal(sync.syncLessonOf(key),'tekrar',key);
  assert.equal(sync.syncLessonOf('lernkoko-tekrar-'+day.id+'-own'),null,day.id+': the own sentences stay on the device');
  assert.ok(sync.isProgressKey('lernkoko-tekrar-'+day.id+'-own'),'"İlerlememi sıfırla" removes them too');
  const empty=progress.dayProgress(day.id,{});assert.equal(empty.percent,0);assert.ok(empty.total>40,day.id+' '+empty.total);
 }
 assert.equal(sync.syncLessonOf(progress.TEKRAR_DAY_KEY),'tekrar');
 assert.equal(sync.syncLessonOf('lernkoko-a21l1a-scores'),'a21l1','A2.1 Lektion 1 stays a21l1');
 const full=Object.fromEntries(progress.tekrarCounted(days[0].id).map(item=>[item.id,{right:item.total,total:item.total}]));
 assert.equal(progress.dayProgress(days[0].id,full).percent,100);
});

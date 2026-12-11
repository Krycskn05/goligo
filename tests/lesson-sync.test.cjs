// Lesson progress on every device (30 October 2026, the learner: "my progress on the tablet does not show on the computer").
const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
const compiled=process.env.STUDY_CHECK_DIR;if(!compiled)throw Error('Set STUDY_CHECK_DIR.');
const sync=require(path.join(compiled,'lesson-sync.js'));
const read=file=>fs.readFileSync(file,'utf8');

test('which browser keys travel with the account',()=>{
 const cases={'lernkoko-a21l1a-scores':'a21l1','lernkoko-a21l1-part':'a21l1','lernkoko-a21l1a-run':'a21l1','lernkoko-l1-part':'l1','lernkoko-l1a-scores':'l1','lernkoko-l1d-step':'l1','lernkoko-l1c-run':'l1','lernkoko-l12-scores':'l12','lernkoko-l12:a3':'l12','lernkoko-l12-ex:b':'l12','lernkoko-l12-hoeren:t4':'l12','lernkoko-l12-known:a':'l12','lernkoko-l15a-scores':'l15','lernkoko-l15-part':'l15','lernkoko-l15a-run':'l15','lernkoko-l2a-scores':'l2','lernkoko-l2-part':'l2','lernkoko-l2a-run':'l2','lernkoko-l2c-scores':'l2','lernkoko-l2d-run':'l2','lernkoko-l4a-scores':'l4','lernkoko-l4-part':'l4','lernkoko-l5a-scores':'l5','lernkoko-l5-part':'l5','lernkoko-l5d-run':'l5','lernkoko-l4d-run':'l4'};
 for(const [key,lesson] of Object.entries(cases))assert.equal(sync.syncLessonOf(key),lesson,key);
 for(const key of ['lernkoko-l12-speed','lernkoko-effects-v1','lernkoko-tour-v1','lernkoko-sync-meta','lernkoko-l13-x','lernkoko-l1x-step','lernkoko-l2x-step','lernkoko-l22-x','goligo-dil'])assert.equal(sync.syncLessonOf(key),null,key);
 // The learner's own sentences and form stay on this device (2 November 2026): never sent, never written back from the account.
 for(const key of ['lernkoko-l2a-own','lernkoko-l2b-own','lernkoko-l2d-form','lernkoko-l2c-form','lernkoko-l4a-own','lernkoko-l4d-own','lernkoko-l5a-own','lernkoko-l5d-own','lernkoko-a21l1a-own'])assert.equal(sync.syncLessonOf(key),null,key);
 assert.deepEqual(sync.cleanItems('l2',{'lernkoko-l2a-own':{v:'["Ich bin Koch."]',t:5},'lernkoko-l2a-scores':{v:'{}',t:5}}),{'lernkoko-l2a-scores':{v:'{}',t:5}},'an own key kept by the account is dropped');
});

test('changes in the browser get a time; keys from before syncing get age 0; removals are kept',()=>{
 let meta=sync.scanLocal({'lernkoko-l15a-scores':'{"a":1}','lernkoko-effects-v1':'x'},{},1000);
 assert.deepEqual(Object.keys(meta),['lernkoko-l15a-scores']);assert.equal(meta['lernkoko-l15a-scores'].t,0);
 meta=sync.scanLocal({'lernkoko-l15a-scores':'{"a":1}'},meta,2000);assert.equal(meta['lernkoko-l15a-scores'].t,0,'unchanged keeps its time');
 meta=sync.scanLocal({'lernkoko-l15a-scores':'{"a":2}','lernkoko-l15a-step':'pano'},meta,3000);
 assert.equal(meta['lernkoko-l15a-scores'].t,3000);assert.equal(meta['lernkoko-l15a-step'].t,0);
 meta=sync.scanLocal({'lernkoko-l15a-scores':'{"a":2}'},meta,4000);
 assert.deepEqual(meta['lernkoko-l15a-step'],{h:'-',t:4000},'a removed key is remembered');
 const items=sync.localItems('l15',{'lernkoko-l15a-scores':'{"a":2}'},meta);
 assert.deepEqual(items,{'lernkoko-l15a-scores':{v:'{"a":2}',t:3000},'lernkoko-l15a-step':{v:null,t:4000}});
 assert.deepEqual(sync.localItems('l1',{'lernkoko-l15a-scores':'{"a":2}'},meta),{});
});

test('merging: the newer change wins, removals travel, unknown age never beats a known change',()=>{
 const kept={'lernkoko-l15a-step':{v:'pano',t:500},'lernkoko-l15a-run':{v:'{"test":{}}',t:600}};
 const merged=sync.mergeItems(kept,{'lernkoko-l15a-step':{v:'dinle',t:700},'lernkoko-l15a-run':{v:null,t:650},'lernkoko-l15-part':{v:'a',t:0}},9999);
 assert.deepEqual(merged['lernkoko-l15a-step'],{v:'dinle',t:700});
 assert.deepEqual(merged['lernkoko-l15a-run'],{v:null,t:650});
 assert.deepEqual(merged['lernkoko-l15-part'],{v:'a',t:0});
 assert.deepEqual(sync.mergeItems(kept,{'lernkoko-l15a-step':{v:'kapak',t:400}},9999)['lernkoko-l15a-step'],{v:'pano',t:500},'an older change loses');
 assert.deepEqual(sync.mergeItems(kept,{'lernkoko-l15a-step':{v:'kapak',t:0}},9999)['lernkoko-l15a-step'],{v:'pano',t:500},'unknown age loses');
});

test('first sync of two devices: score lists are joined, nothing done on either device is lost',()=>{
 const tablet={'lernkoko-l15a-scores':{v:JSON.stringify({eslestir:{right:6,total:6},test:{right:12,total:14}}),t:0}};
 const computer={'lernkoko-l15a-scores':{v:JSON.stringify({sirala:{right:5,total:5},test:{right:3,total:14}}),t:0}};
 const afterTablet=sync.mergeItems({},tablet,100);
 const afterComputer=sync.mergeItems(afterTablet,computer,200);
 const scores=JSON.parse(afterComputer['lernkoko-l15a-scores'].v);
 assert.deepEqual(Object.keys(scores).sort(),['eslestir','sirala','test']);
 assert.deepEqual(scores.test,{right:12,total:14},'the account (first device) keeps its own entry');
 assert.equal(afterComputer['lernkoko-l15a-scores'].t,200,'the joined list is new for every device');
 const write=sync.toWrite(afterComputer,{'lernkoko-l15a-scores':computer['lernkoko-l15a-scores'].v,'lernkoko-l15a-step':'x'});
 assert.deepEqual(Object.keys(write),['lernkoko-l15a-scores']);
 assert.deepEqual(sync.toWrite({'lernkoko-l15a-step':{v:null,t:5}},{'lernkoko-l15a-step':'x'}),{'lernkoko-l15a-step':null});
});

test('what the server accepts and stores',()=>{
 const items=sync.cleanItems('l12',{'lernkoko-l12:a1':{v:'{"v":{}}',t:5.7},'lernkoko-l15a-step':{v:'x',t:1},'lernkoko-l12-seen':{v:7,t:1},'lernkoko-l12-last':{v:'x',t:-1},'lernkoko-l12-known:a':{v:'x'.repeat(sync.SYNC_VALUE_MAX+1),t:1},'lernkoko-l12-ex:a':{v:null,t:3}});
 assert.deepEqual(items,{'lernkoko-l12:a1':{v:'{"v":{}}',t:5},'lernkoko-l12-ex:a':{v:null,t:3}});
 assert.deepEqual(sync.parseStored('l12','{"items":{"lernkoko-l12:a1":{"v":"1","t":2}}}'),{'lernkoko-l12:a1':{v:'1',t:2}});
 assert.deepEqual(sync.parseStored('l12','oops'),{});
 const route=read('app/api/ilerleme/route.ts');
 for(const piece of ['getChatGPTUser','signIn:true},401)',"origin!==new URL(request.url).origin","'sync:'+lesson",'mergeItems(kept,incoming,now)','SYNC_LESSON_MAX','db.batch(writes)'])assert(route.includes(piece),piece);
 assert(read('app/api/study/route.ts').includes("key NOT LIKE 'sync:%'"),'the study screens do not load the progress rows');
});

test('"İlerlememi sıfırla" (3 November 2026): removals newer than every change, so no device brings old progress back',()=>{
 for(const key of ['lernkoko-l1a-scores','lernkoko-l12:a3','lernkoko-last-place','lernkoko-verb-game:artikel','lernkoko-l2a-own','lernkoko-l2d-form','lernkoko-puzzle:s1:q1','lernkoko-housing-puzzle:s1:q1','lernkoko-housing-free:s1:q1'])assert.ok(sync.isProgressKey(key),key);
 for(const key of ['german-study-language','lernkoko-learning-language','lernkoko-l12-speed','lernkoko-effects-v1','lernkoko-tour-v1','lernkoko-sync-meta','lernkoko-speech:de'])assert.ok(!sync.isProgressKey(key),key);
 const now=1000000;
 const kept={'lernkoko-l1a-scores':{v:'{"a":{"right":3,"total":3}}',t:900000},'lernkoko-l1a-step':{v:'"b"',t:0},'lernkoko-l12-scores':{v:'{"x":{"right":1,"total":2}}',t:now+5000},'lernkoko-l1b-step':{v:null,t:500}};
 const reset=sync.resetItems(kept,now);
 assert.deepEqual(Object.keys(reset).sort(),Object.keys(kept).sort());
 for(const [key,item] of Object.entries(reset)){assert.equal(item.v,null,key);assert.ok(item.t>kept[key].t&&item.t>=now,key);}
 // Another device still has the old values (with their times or of unknown age): the removal wins, score lists are not joined back.
 const tablet={'lernkoko-l1a-scores':{v:'{"a":{"right":3,"total":3},"b":{"right":1,"total":1}}',t:950000},'lernkoko-l1a-step':{v:'"c"',t:0},'lernkoko-l12-scores':{v:'{"x":{"right":2,"total":2}}',t:now+5000}};
 const merged=sync.mergeItems(reset,tablet,now+10);
 for(const key of Object.keys(tablet))assert.equal(merged[key].v,null,key);
 assert.deepEqual(sync.toWrite(merged,{'lernkoko-l1a-scores':'x','lernkoko-l1a-step':'"c"'}),{'lernkoko-l1a-scores':null,'lernkoko-l1a-step':null});
 // Progress made after the reset counts again.
 const fresh=sync.mergeItems(merged,{'lernkoko-l1a-scores':{v:'{"a":{"right":1,"total":3}}',t:now+20000}},now+20001);
 assert.equal(fresh['lernkoko-l1a-scores'].v,'{"a":{"right":1,"total":3}}');
});

test('every lesson page reads progress from another device again; the sync and the letter row run on every page',()=>{
 const layout=read('app/layout.tsx');assert(layout.includes('<LetterBar/><LessonSync/>'));
 for(const [file,lesson,component] of [['app/willkommen-study.tsx','l1','WillkommenLesson'],['app/stadt-study.tsx','l15','StadtLesson'],['app/berufe-study.tsx','l2','BerufeLesson'],['app/ausbildung-study.tsx','l12','AusbildungLesson'],['app/ausbildung-hoeren.tsx','l12','HoerenPage'],['app/orte-study.tsx','l3','OrteLesson'],['app/familie-study.tsx','l4','FamilieLesson'],['app/alltag-study.tsx','l5','AlltagLesson'],['app/kurs-study.tsx','a21l1','KursLesson'],['app/tekrar-study.tsx','tekrar','TekrarLesson']]){
  const code=read(file);assert(code.includes(`useSyncVersion('${lesson}')`),file);assert(code.includes(`<${component} key={synced}`),file);
 }
 const units=read('app/category-study.tsx');assert.equal((units.match(/\},\[course,home,seen\]\);/g)||[]).length,8,'the unit cards (Lektion 1, 2, 3, 4, 5, 12, 15 and A2.1 Lektion 1) read again (the continue card is gone, 3 November 2026)');
 assert(units.includes('const seen=synced*1000+back;')&&units.includes("document.addEventListener('visibilitychange',visible)"),'after a sync and when the learner comes back');
 const client=read('app/lesson-sync.tsx');
 for(const piece of ["fetch('/api/ilerleme'",'15000',"'visibilitychange'","'pagehide'",'response.status===401','SYNC_EVENT'])assert(client.includes(piece),piece);
});

test('special letters: ä ö ü ß Ä Ö Ü under German boxes that have no row of their own',()=>{
 const bar=read('app/letter-bar.tsx');
 assert(bar.includes("export const GERMAN_LETTERS=['ä','ö','ü','ß','Ä','Ö','Ü']"));
 for(const piece of ["startsWith('de')",'node!==document.documentElement','.umlaut-row',"addEventListener('touchstart',touch,{passive:false})",'onMouseDown={event=>event.preventDefault()}',"dispatchEvent(new Event('input',{bubbles:true}))",'visualViewport','el.readOnly||el.disabled'])assert(bar.includes(piece),piece);
 const css=read('app/globals.css');assert(css.includes('.letter-bar{position:fixed;left:0;right:0;')&&css.includes('background:#c7cbd2'),'design "Klavye şeridi": a full-width grey strip with white keys');assert(css.includes('body::after{content:"";display:block;height:var(--letter-bar-space,0px)}'));
});

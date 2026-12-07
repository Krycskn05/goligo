import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createRequire} from 'node:module';
import {execFileSync,spawnSync} from 'node:child_process';
import {mkdtempSync,readFileSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const compiled=process.env.STUDY_CHECK_DIR;
assert.ok(compiled,'Set STUDY_CHECK_DIR to compiled lib directory.');
const require=createRequire(import.meta.url);
const voices=require(compiled+'/site-voices.js');
const speech=require(compiled+'/german-speech.js');
const effects=require(compiled+'/effect-sounds.js');
const copy=require(compiled+'/effects-copy.js');
const siteLanguageIds=require(compiled+'/site-languages.js').siteLanguages.map(item=>item.id);

const manifest=voices.parseVoiceManifest({version:3,voices:['F1','M2','bad'],clips:{'das  Haus ':'0123456789abcdef','Hallo!':'fedcba9876543210','x':'not-a-hash'}});

test('site voice manifest: normalised lookup, default voice and safe parsing',()=>{
 assert.equal(voices.normalizeSpeechText('  das \n Haus  '),'das Haus');
 assert.deepEqual(manifest.voices,['F1','M2']);
 assert.equal(manifest.clips['das Haus'],'0123456789abcdef');
 assert.equal(manifest.clips.x,undefined);
 assert.equal(voices.parseVoiceManifest(null),null);
 assert.equal(voices.parseVoiceManifest({voices:'F1'}),null);
 assert.deepEqual(voices.availableSiteVoices(manifest).map(v=>v.id),['site:F1','site:M2']);
 assert.equal(voices.resolveSiteVoice('',manifest).id,voices.DEFAULT_SITE_VOICE,'automatic uses the default site voice');
 assert.equal(voices.resolveSiteVoice('site:M2',manifest).name,'Omar');
 assert.equal(voices.resolveSiteVoice('site:F3',manifest),undefined,'a voice without clips is not used');
 assert.equal(voices.resolveSiteVoice('Anna',manifest),undefined,'a chosen device voice stays a device voice');
 assert.equal(voices.resolveSiteVoice('',null),undefined);
 const lena=voices.siteVoiceById('site:F1');
 assert.equal(voices.siteClipUrl(lena,'das   Haus',manifest),'/voices/F1/0123456789abcdef.mp3');
 assert.equal(voices.siteClipUrl(lena,'die Küche',manifest),null);
 // While a voice is still missing a new clip, another voice of the same kind and then the default voice are tried (a man stays a man, 25 October 2026).
 const full=voices.parseVoiceManifest({version:4,voices:['F1','F2','M1','M2'],clips:{'das Haus':'0123456789abcdef'}});
 assert.deepEqual(voices.siteClipUrls('site:M2','das Haus',full),['/voices/M2/0123456789abcdef.mp3','/voices/M1/0123456789abcdef.mp3','/voices/F1/0123456789abcdef.mp3']);
 assert.deepEqual(voices.siteClipUrls('','das Haus',full),['/voices/F1/0123456789abcdef.mp3','/voices/F2/0123456789abcdef.mp3']);
 assert.deepEqual(voices.siteClipUrls('site:F2','das Haus',full),['/voices/F2/0123456789abcdef.mp3','/voices/F1/0123456789abcdef.mp3'],'no voice twice');
 assert.deepEqual(voices.siteClipUrls('Anna','das Haus',full),[],'a chosen device voice stays a device voice');
 assert.deepEqual(voices.siteClipUrls('','die Küche',full),[]);
 assert.equal(voices.clipPlaybackRate(0.94),1);
 assert.ok(Math.abs(voices.clipPlaybackRate(0.65)-0.65/0.94)<1e-9);
 assert.equal(voices.clipPlaybackRate(5),1.3);
 assert.equal(voices.siteVoices.length,10);
 assert.equal(new Set(voices.siteVoices.map(v=>v.name)).size,10);
 // The voices are named after the people of Lektion 1A (25 October 2026): the voice that reads Sabine is "Sabine".
 assert.deepEqual(voices.siteVoices.map(v=>v.name),['Sabine','Yasemin','Aisha','Nora','Mei','Rami','Omar','Paul','Nikos','Tomasz']);
 // Each voice shows the picture of its person, and the choice shows women and men apart (25 October 2026); the
 // teacher's voice (Paul) has no picture and shows its initial (11 November 2026).
 for(const voice of voices.siteVoices){if(voice.name==='Paul'){assert.equal(voice.picture,undefined);continue;}assert.ok(existsSync('public'+voice.picture),voice.name+' has a picture');}
 assert.deepEqual(voices.voiceGroups(voices.siteVoices).map(group=>[group.gender,group.voices.map(v=>v.name).join(',')]),[['female','Sabine,Yasemin,Aisha,Nora,Mei'],['male','Rami,Omar,Paul,Nikos,Tomasz']]);
 assert.deepEqual(voices.voiceGroups(voices.siteVoices.filter(v=>v.gender==='male')).map(group=>group.gender),['male'],'an empty group is left out');
 for(const file of ['app/learning-effects.tsx','app/site-tour.tsx']){const page=readFileSync(file,'utf8');assert.ok(page.includes('voiceGroups(speech.siteVoices)')&&page.includes('src={voice.picture}'),file+' shows pictures in two groups');}
 assert.match(voices.voiceGreeting(lena),/Hallo, ich bin Sabine\./);
 // Chosen or previewed: the greeting when its clip exists, else a sentence that has one (never the device voice for a renamed voice).
 const greetingId='00112233aabbccdd';const withGreeting=voices.parseVoiceManifest({version:5,voices:['F1'],clips:{[voices.voiceGreeting(lena)]:greetingId,'Hallo! Schön.':'ffeeddccbbaa9988'}});
 assert.equal(voices.voiceSample(lena,'Hallo! Schön.',withGreeting),voices.voiceGreeting(lena));
 assert.equal(voices.voiceSample(lena,'Hallo! Schön.',manifest),'Hallo! Schön.','no greeting clip yet: the preview sentence');
 assert.equal(voices.voiceSample(lena,'Hallo! Schön.',null),voices.voiceGreeting(lena),'clip list unknown: the greeting');
 for(const file of ['app/learning-effects.tsx','app/site-tour.tsx']){const page=readFileSync(file,'utf8');assert.ok(page.includes('voiceSample(voice,germanSpeechPreview)')&&!page.includes('voiceGreeting('),file+' plays the sample');}
});

test('an old device-voice choice moves once to the natural site voice; later choices are kept',()=>{
 assert.equal(voices.savedVoiceName({voiceName:'Helena',rate:'0.94'},'de'),'','a pre-site-voice choice falls back to automatic (Lena)');
 assert.equal(voices.savedVoiceName({voiceName:'Helena',voices:voices.VOICE_PREFERENCE_VERSION},'de'),'','German offers only the natural voices: a device voice falls back to Lena');
 assert.equal(voices.savedVoiceName({voiceName:'site:M2'},'de'),'site:M2');
 assert.equal(voices.savedVoiceName({voiceName:'Samantha'},'en'),'Samantha','other courses are untouched');
 assert.equal(voices.savedVoiceName(null,'de'),'');assert.equal(voices.savedVoiceName({voiceName:3},'de'),'');
 const shared=readFileSync('app/study-shared.tsx','utf8');
 assert.ok(shared.includes('savedVoiceName(saved,course)')&&shared.includes('voices:VOICE_PREFERENCE_VERSION'));
 const effectsDialog=readFileSync('app/learning-effects.tsx','utf8');assert.ok(!effectsDialog.includes('lk-voice-chip device')&&!effectsDialog.includes("text('voiceDevice')"),'no Cihaz sesi choice in the voice list');
});

function setup(t,resolve){
 t.mock.timers.enable({apis:['setTimeout','Date']});
 const states=[];const utterances=[];const plays=[];let unlocks=0,stops=0;
 const synth={paused:false,speaking:false,pending:false,getVoices:()=>[{name:'Anna',lang:'de-DE',localService:true}],speak(u){if(u.text)utterances.push(u);this.pending=true;},cancel(){this.pending=false;this.speaking=false;},resume(){}};
 const player={unlock(){unlocks++;},play(url,rate,events){plays.push({url,rate,events});},stop(){stops++;}};
 const controller=speech.createGermanSpeechPlayer(synth,text=>({text}),state=>states.push(state),'de',{},{player,resolve});
 t.after(()=>controller.stop());
 return {controller,states,utterances,plays,counts:()=>({unlocks,stops})};
}

test('a natural clip plays when available and the device voice is the fallback',t=>{
 const s=setup(t,(text,name)=>name.startsWith('site:')||name===''?'/voices/F1/a.mp3':null);
 s.controller.prepare();assert.equal(s.counts().unlocks,1,'the clip element is unlocked inside the tap');
 s.controller.speak('das Haus',{voiceName:'',rate:0.94});
 assert.equal(s.plays.length,1);assert.equal(s.utterances.length,0);assert.equal(s.states.at(-1).status,'loading');
 s.plays[0].events.onStart();assert.equal(s.states.at(-1).status,'speaking');
 s.plays[0].events.onEnd();assert.equal(s.controller.isActive(),false);
 // A clip that fails before it starts is spoken by the device instead.
 s.controller.speak('die Küche',{voiceName:'site:F1',rate:0.65});
 s.plays[1].events.onError();
 assert.equal(s.utterances.length,1);assert.equal(s.utterances[0].text,'die Küche');assert.equal(s.utterances[0].voice.name,'Anna');assert.equal(s.utterances[0].rate,0.65);
 // A clip that never starts also falls back after a short wait.
 s.controller.speak('der Flur',{voiceName:'site:F1'});t.mock.timers.tick(4100);
 assert.equal(s.utterances.at(-1).text,'der Flur');
 // A device voice chosen by the learner never uses clips.
 const before=s.plays.length;s.controller.speak('das Bad',{voiceName:'Anna'});
 assert.equal(s.plays.length,before);assert.equal(s.utterances.at(-1).text,'das Bad');
 s.controller.stop();assert.ok(s.counts().stops>0);
});

test('when the chosen voice has no clip yet, another natural voice plays it before the device voice',t=>{
 const s=setup(t,()=>['/voices/M2/a.mp3','/voices/F1/a.mp3']);
 s.controller.speak('ich lade ein',{voiceName:'site:M2'});
 assert.equal(s.plays.length,1);assert.equal(s.plays[0].url,'/voices/M2/a.mp3');
 s.plays[0].events.onError();
 assert.equal(s.plays.length,2);assert.equal(s.plays[1].url,'/voices/F1/a.mp3');assert.equal(s.utterances.length,0,'no device voice while a natural clip can play');
 s.plays[1].events.onStart();assert.equal(s.states.at(-1).status,'speaking');s.plays[1].events.onEnd();assert.equal(s.controller.isActive(),false);
 // A clip that never starts moves on after a short wait; when every clip fails the device voice speaks.
 s.controller.speak('du lädst ein',{voiceName:'site:M2'});t.mock.timers.tick(4100);
 assert.equal(s.plays.at(-1).url,'/voices/F1/a.mp3');s.plays.at(-1).events.onError();
 assert.equal(s.utterances.at(-1).text,'du lädst ein');
});

test('a clip that is still downloading keeps the chosen voice longer before another voice is tried',t=>{
 let loading=true;
 t.mock.timers.enable({apis:['setTimeout','Date']});
 // The test player reports "still downloading" until told otherwise.
 const synth={paused:false,speaking:false,pending:false,getVoices:()=>[{name:'Anna',lang:'de-DE',localService:true}],speak(){this.pending=true;},cancel(){this.pending=false;},resume(){}};
 const plays=[];const player={unlock(){},play(url,rate,events){plays.push({url,rate,events});},stop(){},loading:()=>loading};
 const controller=speech.createGermanSpeechPlayer(synth,text=>({text}),()=>{},'de',{},{player,resolve:()=>['/voices/F4/a.mp3','/voices/F1/a.mp3']});
 t.after(()=>controller.stop());
 controller.speak('Guten Tag!',{voiceName:'site:F4'});
 t.mock.timers.tick(speech.CLIP_WAIT_MS+100);
 assert.equal(plays.length,1,'Sophie is kept while her clip is still downloading');
 t.mock.timers.tick(speech.CLIP_WAIT_MS);
 assert.equal(plays.length,1,'still waiting for the download');
 t.mock.timers.tick(speech.CLIP_WAIT_MAX_MS);
 assert.equal(plays.length,2,'after the longest wait the next voice is tried');assert.equal(plays[1].url,'/voices/F1/a.mp3');
 // A clip that is not downloading at all (nothing arrives) moves on after the short wait, as before.
 loading=false;controller.speak('Danke!',{voiceName:'site:F4'});const before=plays.length;
 t.mock.timers.tick(speech.CLIP_WAIT_MS+100);
 assert.equal(plays.length,before+1);assert.equal(plays.at(-1).url,'/voices/F1/a.mp3');
 assert.ok(speech.CLIP_WAIT_MAX_MS>speech.CLIP_WAIT_MS*2&&speech.CLIP_WAIT_MAX_MS<=15000,'a bounded wait');
 const site=readFileSync('lib/site-voices.ts','utf8');assert.ok(site.includes('loading(){')&&site.includes('networkState===2'),'the real player reports a download in progress');
});

test('late clip events after stop or a newer request are ignored',t=>{
 const s=setup(t,()=>'/voices/F1/a.mp3');
 s.controller.speak('eins');const first=s.plays[0];
 s.controller.speak('zwei');first.events.onError();
 assert.equal(s.utterances.length,0,'the old clip error does not start the device voice');
 s.plays[1].events.onStart();s.controller.stop();s.plays[1].events.onEnd();
 assert.equal(s.controller.isActive(),false);
});

test('every effect has a rendered sound, a fallback recipe and readable labels',()=>{
 const folder=mkdtempSync(join(tmpdir(),'lk-sfx-'));
 const output=execFileSync(process.execPath,['scripts/sounds/make-sounds.mjs',folder],{encoding:'utf8'});
 assert.match(output,/hazır/);
 const info=JSON.parse(readFileSync(join(folder,'manifest.json'),'utf8'));
 const rendered=Object.keys(info.durations).sort();
 assert.deepEqual(rendered,Object.keys(effects.soundRecipes).sort());
 for(const id of rendered){
  const file=readFileSync(join(folder,id+'.wav'));
  assert.equal(file.toString('ascii',0,4),'RIFF',id);assert.equal(file.readUInt32LE(24),44100,id);
  const samples=(file.length-44)/2;let peak=0;for(let i=0;i<samples;i++)peak=Math.max(peak,Math.abs(file.readInt16LE(44+i*2)));
  assert.ok(peak>3000&&peak<=0.8*32767,id+' peak '+peak);
  assert.ok(info.durations[id]>=0.1&&info.durations[id]<=1.7,id+' duration');
  assert.ok(effects.soundDuration(id)*1000+1200>info.durations[id]*1000,id+' playback timer outlasts the sound');
 }
 assert.ok(['tap','tap2','tap3'].includes(effects.nextTapSound()));
 // Every moment has several sounds to choose from; a chosen tap sound plays as it is.
 for(const list of [effects.tapChoiceIds,effects.pageSoundIds,effects.correctSoundIds,effects.completeSoundIds,effects.wrongSoundIds]){assert.ok(list.length>=5);for(const id of list)assert.ok(rendered.includes(id),id);}
 assert.equal(effects.nextTapSound('tapWood'),'tapWood');assert.ok(['tap','tap2','tap3'].includes(effects.nextTapSound('tap')));
 const languages=siteLanguageIds;
 const chosenNames=[...effects.tapChoiceIds,...effects.pageSoundIds,...effects.correctSoundIds,...effects.completeSoundIds].filter(id=>!['tap','whoosh','correct','complete'].includes(id));
 for(const key of ['whoosh','voiceTitle','voiceFemale','voiceMale','voiceSpeed','voicePreview','effectsTitle',...effects.wrongSoundIds,'chooseTap','choosePage','chooseCorrect','chooseComplete','nameBubble','nameWind','nameChimes','nameCelebration',...chosenNames])
  for(const language of languages)assert.ok(copy.effectsText(language,key)?.trim(),key+':'+language);
});

test('the voice list covers each greeting, the speech pages and the deploy step',()=>{
 const texts=JSON.parse(execFileSync(process.execPath,['scripts/voices/list-texts.cjs'],{encoding:'utf8',env:{...process.env,STUDY_CHECK_DIR:compiled}}));
 for(const voice of voices.siteVoices)assert.ok(texts.includes(voices.voiceGreeting(voice)),voice.name);
 assert.ok(texts.includes(speech.germanSpeechPreview));
 assert.equal(new Set(texts).size,texts.length);
 assert.ok(texts.every(text=>text===voices.normalizeSpeechText(text)));
 assert.match(readFileSync('ci/yayin.sh','utf8'),/s_sesler/);
 assert.match(readFileSync('package.json','utf8'),/make-sounds\.mjs && node scripts\/run-framework\.mjs build/);
 const shared=readFileSync('app/study-shared.tsx','utf8');
 assert.ok(shared.includes('createClipPlayer()')&&shared.includes('SPEECH_CHANGED'));
 assert.ok(existsSync('.github/workflows/sesler.yml'),'the voice workflow exists');
});

// The spoken form (14 November 2026, the learner asked to find what is missing in the voices): six words of the Kelime
// Kasası ("groß ≠ klein" …) had no natural clip at all — the voice model refuses "≠" —, "50 cm" came out garbled in some
// voices and a " / " between words was swallowed. lib/site-voices.ts `normalizeSpeechText` now gives the text as it is
// read; the pages still pass the text as it is shown.
test('the spoken form leaves out signs the voices cannot read and reads units as words',()=>{
 const say=voices.normalizeSpeechText;
 const cases={
  'groß ≠ klein':'groß, klein',
  'gestreift · kariert · gemustert':'gestreift, kariert, gemustert',
  'fragen → gefragt · finden → gefunden · schreiben → geschrieben':'fragen gefragt, finden gefunden, schreiben geschrieben',
  'Ich putze nicht gern. 👎':'Ich putze nicht gern.',
  'Ich spiele gern Tischtennis. 👍':'Ich spiele gern Tischtennis.',
  'Welche Sprachen …?':'Welche Sprachen?',
  'Mein Name ist …':'Mein Name ist',
  'der Koch / die Köchin':'der Koch, die Köchin',
  'Wie ist er / es / sie?':'Wie ist er, es, sie?',
  'Ja, richtig! / Nein, leider falsch.':'Ja, richtig! Nein, leider falsch.',
  'Und Ihnen? / Und dir?':'Und Ihnen? Und dir?',
  'Er ist 50 cm breit.':'Er ist 50 Zentimeter breit.',
  'Wie hoch ist der Schrank? – Er ist 180 cm hoch.':'Wie hoch ist der Schrank? – Er ist 180 Zentimeter hoch.',
  '5 kg, 100 %, 3 €':'5 Kilogramm, 100 Prozent, 3 Euro',
 };
 for(const [shown,read] of Object.entries(cases)){assert.equal(say(shown),read,shown);assert.equal(say(read),read,'the spoken form stays as it is: '+read);}
 // What needs no help is not touched: a comma at the end, a dash, numbers, a word that only looks like a unit.
 for(const same of ['Liebe Mila,','Was kostet der Herd? – Er kostet 40 Euro.','Um 8 Uhr 30.','Topf, m – der Topf','und/oder','Das kostet 5 Euro.'])assert.equal(say(same),same,same);
 assert.equal(say('12 kmweit'),'12 kmweit','a unit is a whole word');
 const sabine=voices.siteVoiceById('site:F1');
 // The text as it is shown finds the clip of its spoken form …
 const fresh=voices.parseVoiceManifest({version:5,voices:['F1'],clips:{'groß, klein':'0123456789abcdef','Er ist 50 Zentimeter breit.':'fedcba9876543210'}});
 assert.equal(voices.siteClipUrl(sabine,'groß ≠ klein',fresh),'/voices/F1/0123456789abcdef.mp3');
 assert.equal(voices.siteClipUrl(sabine,'groß, klein',fresh),'/voices/F1/0123456789abcdef.mp3','the lesson says it with a comma: the same clip');
 assert.equal(voices.siteClipUrl(sabine,'Er ist 50 cm breit.',fresh),'/voices/F1/fedcba9876543210.mp3');
 // … and a clip list from before the change (its keys as the texts were shown) keeps working until the new clips are there.
 const before=voices.parseVoiceManifest({version:4,voices:['F1'],clips:{'Er ist 50 cm breit.':'0123456789abcdef','der Koch / die Köchin':'fedcba9876543210'}});
 assert.equal(voices.siteClipUrl(sabine,'Er ist 50 cm breit.',before),'/voices/F1/0123456789abcdef.mp3');
 assert.equal(voices.siteClipUrl(sabine,'der Koch / die Köchin',before),'/voices/F1/fedcba9876543210.mp3');
});

test('no text of the voice list holds a sign the voice model refuses or misreads',()=>{
 const texts=JSON.parse(execFileSync(process.execPath,['scripts/voices/list-texts.cjs'],{encoding:'utf8',env:{...process.env,STUDY_CHECK_DIR:compiled}}));
 const odd=texts.filter(text=>/[≠→·…]|\p{Extended_Pictographic}|\d\s*cm(?![\p{L}\p{N}])|\s\/\s/u.test(text));
 assert.deepEqual(odd,[],'these texts would be left without a clean clip');
 // The six opposites of the Kelime Kasası are read like in Lektion 4 (one clip for both).
 for(const pair of ['groß, klein','jung, alt','neu, alt','lang, kurz','dick, dünn','schlank, dick'])assert.ok(texts.includes(pair),pair);
});

test('the rules for what the voice model is given pass their own check (python3 where available)',t=>{
 const run=spawnSync('python3',['-I','scripts/voices/spoken.py','--self-test'],{encoding:'utf8'});
 if(run.error&&run.error.code==='ENOENT'){t.skip('python3 is not installed');return;}
 assert.equal(run.status,0,run.stderr||run.stdout);
 assert.match(run.stdout,/"self_test": "ok"/);
 const maker=readFileSync('scripts/voices/make-voices.py','utf8');
 assert.ok(maker.includes('spoken.clip_id(text, SETTINGS)')&&maker.includes('readable(text)'),'make-voices.py uses the rules');
});

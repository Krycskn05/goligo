// Lists every German text the site speaks aloud, exactly as the pages pass it
// to speech (Ev ve Yaşam answers/passages/lesson examples, Nesne Kasası
// pronunciations, Fiiller answers, heard forms, list rows and workshop cards, Lektion 12 words, examples and listening texts, and the voice preview). Needs the compiled lib (STUDY_CHECK_DIR).
const path=require('node:path');
const dir=process.env.STUDY_CHECK_DIR;
if(!dir)throw new Error('Set STUDY_CHECK_DIR to the compiled lib directory.');
const load=name=>require(path.join(dir,name+'.js'));
const housing=load('housing-course'),lessons=load('housing-lessons'),objects=load('object-course');
const practice=load('object-practice'),articles=load('article-challenges'),speech=load('german-speech'),voices=load('site-voices');
const texts=new Set();
const add=value=>{const text=voices.normalizeSpeechText(String(value??''));if(text)texts.add(text);};
add(speech.germanSpeechPreview);
for(const voice of voices.siteVoices)add(voices.voiceGreeting(voice));
for(const q of housing.housingQuestions){if(q.kind==='write'||q.options){add(q.answer);if(q.passage)add(q.passage);}}
for(const lesson of Object.values(lessons.housingLessons)){
 for(const example of lesson.examples)add(example.de);
 for(const step of lesson.steps)if(step.frame)add(step.frame.parts.map(part=>part.de).join(' '));
}
for(const q of objects.objectQuestions){
 const listening=practice.isObjectListeningQuestion(q);
 if(!practice.isObjectPictureQuestion(q)&&!practice.isObjectWritingQuestion(q)&&!listening)continue;
 const word=q.objectId?objects.objectWordMap.get(q.objectId):undefined;
 add(articles.isArticleChallenge(q)?articles.articleFullAnswer(q):word?word.de:q.answer);
 if(listening&&q.audio)add(q.audio);
}
const verbs=load('verb-course'),verbPractice=load('verb-practice');
for(const q of verbs.verbQuestions){if(!verbPractice.isVerbExercise(q))continue;add(q.answer);if(q.audio)add(q.audio);}
const verbLogic=load('verb-logic');
for(const verb of verbs.verbs){add(verbs.verbRowSpeech(verb));add(verb.participle);add(verbLogic.sentenceText(verb,'praesens'));add(verbLogic.sentenceText(verb,'perfekt'));}
// Fiil Atölyesi cards: the speaker button, the Präsens table and the sentences for every person.
for(const text of load('verb-persons').workshopSpeechTexts())add(text);
// Lektion 12 „Ausbildung": words, example sentences, sentence frames and the 14 listening sections (dialogue lines, dictations).
for(const text of load('ausbildung-hoeren').ausbildungSpeechTexts())add(text);
// Lektion 1A „Willkommen!“: phrases, countries, the dialogue, the people and the exercises' solutions.
for(const text of load('willkommen-course').willkommenSpeechTexts())add(text);
// Lektion 1B „Ich spreche ein bisschen Deutsch.“: languages, Sie/du, dialogues, the letters' German names, exercises, test.
for(const text of load('willkommen-b-course').willkommenBSpeechTexts())add(text);
// Lektion 1C „Guten Tag!“: greetings by the time of day, goodbyes, Wie geht's?, dialogues, verb position, exercises, test.
for(const text of load('willkommen-c-course').willkommenCSpeechTexts())add(text);
// Lektion 1D „Ich bin neu hier.“: the comic, the important sentences, the summary of Lektion 1, exercises, Alles klar? and the test.
for(const text of load('willkommen-d-course').willkommenDSpeechTexts())add(text);
// Lektion 15A „Gehen Sie die Treppe hoch.“: words, floors, directions, es gibt, Ach/Ich, the dialogues, exercises and the test.
for(const text of load('stadt-course').stadtSpeechTexts())add(text);
// Lektion 2A „Ich bin Koch.“: the jobs (both forms), words, phrases, dialogues, the course chat, exercises, test and practice.
for(const text of load('berufe-course').berufeSpeechTexts())add(text);
// Lektion 2B „Wer ist das?“: who does what, er / sie / sie, the verbs, introducing someone, questions, Rami, exercises, test and practice.
for(const text of load('berufe-b-course').berufeBSpeechTexts())add(text);
// Lektion 2C „Wir brauchen Hilfe.“: the numbers 0–20, phone numbers digit by digit, adding, asking for help, the form, mein / dein, wir / ihr.
for(const text of load('berufe-c-course').berufeCSpeechTexts())add(text);
// Lektion 2D „Ich verstehe das nicht.“: the whole verb table, the Personalformular, long words, Wie bitte?, Alles klar? and Sprechen Teil 1.
for(const text of load('berufe-d-course').berufeDSpeechTexts())add(text);
// Lektion 3 „Orte und Dinge“ (Teil A–D): word cards, lists, tables, dialogues, quick checks, exercises, tests and Konuş.
for(const text of load('orte-course').orteSpeechTexts())add(text);
// Lektion 4 „Familie“ (Teil A–D): the family, Familienstand, haben, the possessive articles, the interview, the Elfchen, the course room.
for(const text of load('familie-course').familieSpeechTexts())add(text);
// Lektion 5 „Alltag und Freizeit“ (Teil A–D): the day, gern, Ja-/Nein-Fragen, free time in the city, irregular verbs, the week, the boxing club, the interview.
for(const text of load('alltag-course').alltagSpeechTexts())add(text);
// A2.1 · Lektion 1 „Unser neuer Kurs“ (Teil A): du / ihr / Sie, seit, sich einigen, vergleichen, W-Fragen.
for(const text of load('kurs-course').kursSpeechTexts())add(text);
// Günlük tekrar (the learner's course days: Das Datum, W-Fragen, Indirekte Fragen …): notes, exercises, tests and Konuş.
for(const text of load('tekrar-course').tekrarSpeechTexts())add(text);
// A1 sınavı – Hören (10 exams): every line of the short talks, announcements and phone messages.
for(const text of load('a1-exam-hoeren').a1ExamSpeechTexts())add(text);
// "Konuş" (the AI role plays): the partners' opening lines and the phrases to try.
for(const text of load('talk-scenarios').talkSpeechTexts())add(text);
process.stdout.write(JSON.stringify([...texts].sort(),null,1)+'\n');

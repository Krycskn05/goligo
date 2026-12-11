# Kurulum sonucu

- Calisma: 48761236819 / commit 7e8284d85daa79ac9fa1cf159e5df4d1289266e1
- Tarih (UTC): 2026-12-11 10:18

```
1-pnpm=basarili
2-kurulum=basarili
3-derleme=basarili
4-typescript=basarili
5-testler=basarili
5-sesler=basarili
6-veritabani=basarili
7-site=basarili
```
## 01-pnpm.log
```
v24.22.3
Preparing pnpm@11.25.0 for immediate activation...
11.25.0
```
## 02-install.log
```
? Verifying lockfile against supply-chain policies (842 entries)...
Lockfile is up to date, resolution step is skipped
Progress: resolved 1, reused 0, downloaded 0, added 0
Packages: +640
++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
Progress: resolved 640, reused 0, downloaded 19, added 0
Progress: resolved 640, reused 0, downloaded 50, added 0
Packages are hard linked from the content-addressable store to the virtual store.
  Content-addressable store is at: /home/runner/work/goligo/goligo/.sites-runtime/pnpm-store/v11
  Virtual store is at:             node_modules/.pnpm
Progress: resolved 640, reused 0, downloaded 119, added 4
Progress: resolved 640, reused 0, downloaded 184, added 10
Progress: resolved 640, reused 0, downloaded 329, added 20
Progress: resolved 640, reused 0, downloaded 500, added 32
Progress: resolved 640, reused 0, downloaded 638, added 44
✓ Lockfile passes supply-chain policies (842 entries in 7.8s)
Progress: resolved 640, reused 0, downloaded 640, added 458
Progress: resolved 640, reused 0, downloaded 640, added 640, done
.../node_modules/workerd postinstall$ node install.js
.../esbuild@0.25.12/node_modules/esbuild postinstall$ node install.js
.../esbuild@0.18.20/node_modules/esbuild postinstall$ node install.js
.../esbuild@0.28.0/node_modules/esbuild postinstall$ node install.js
.../esbuild@0.27.3/node_modules/esbuild postinstall$ node install.js
.../esbuild@0.18.20/node_modules/esbuild postinstall: Done
.../node_modules/workerd postinstall: Done
.../node_modules/unrs-resolver postinstall$ napi-postinstall unrs-resolver 1.11.1 check
.../esbuild@0.28.0/node_modules/esbuild postinstall: Done
.../esbuild@0.25.12/node_modules/esbuild postinstall: Done
.../esbuild@0.27.3/node_modules/esbuild postinstall: Done
.../node_modules/unrs-resolver postinstall: Done

dependencies:
+ @base-ui/react 1.7.0
+ @hookform/resolvers 5.7.1
+ @shadcn/react 0.3.0
+ class-variance-authority 0.7.1
+ clsx 2.1.1
+ cmdk 1.1.1
+ date-fns 4.4.0
+ drizzle-orm 0.45.2
+ embla-carousel-react 8.6.0
+ input-otp 1.4.2
+ lucide-react 1.31.0
+ next 16.3.4
+ next-themes 0.4.6
+ radix-ui 1.6.7
+ react 19.2.6
+ react-day-picker 10.0.1
+ react-dom 19.2.6
+ react-hook-form 7.85.0
+ react-resizable-panels 4.12.2
+ recharts 3.8.0
+ sonner 2.0.8
+ tailwind-merge 3.6.0
+ vaul 1.1.2
+ zod 3.25.76

devDependencies:
+ @cloudflare/vite-plugin 1.37.1
+ @cloudflare/workers-types 4.20260515.1
+ @tailwindcss/postcss 4.2.1
+ @types/node 22.19.19
+ @types/react 19.2.14
+ @types/react-dom 19.2.3
+ @vitejs/plugin-react 6.0.2
+ @vitejs/plugin-rsc 0.5.26
+ drizzle-kit 0.31.10
+ eslint 9.39.4
+ eslint-config-next 16.3.4
+ json-rpc-2.0 1.7.1
+ raw-body 3.0.2
+ react-server-dom-webpack 19.2.6
+ tailwindcss 4.2.1
+ tw-animate-css 1.4.0
+ typescript 5.9.3
+ vinext 1.0.0-beta.5
+ vite 8.0.13
+ wrangler 4.92.0

Done in 10.8s using pnpm v11.25.0
```
## 03-build.log
```
2667 |  [39m
rendering chunks...
[32m✓ built in 2.04s[39m
[34m[2/5] analyze server references...[39m
[2Ktransforming...✓ 487 modules transformed.
rendering chunks...
[32m✓ built in 1.47s[39m
[34m[3/5] build rsc environment...[39m
[2Ktransforming...✓ 527 modules transformed.
[33m[lightningcss minify] 'highlight' is not recognized as a valid pseudo-element. Did you mean ':highlight' (pseudo-class) or is this a typo?
2663 |  .l1a-line.l1a-reading .l1a-bubble { box-shadow:0 0 0 3px var(--blue-2,#2f7fd6), 0 6px 18px rgba(47,127,214,.18); }
2664 |  /* Read-along by word ("Vurgu", 8 November 2026; app/willkommen-ui.tsx showWord): a soft blue strip behind the word b...
2665 |  ::highlight(l1a-word) { background-color:#cfe6ff; }
     |              ^
2666 |  @media (prefers-reduced-motion:reduce) { .l1a-line .l1a-bubble { transition:none; } }
2667 |  [39m
rendering chunks...
computing gzip size...
[32m✓ built in 1.97s[39m
[34m[4/5] build client environment...[39m
[2Ktransforming...✓ 2252 modules transformed.
rendering chunks...
computing gzip size...
[33m[plugin builtin:vite-reporter] 
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.[39m
[33m[33m[PLUGIN_TIMINGS] [0mYour build spent significant time in plugins. Here is a breakdown:
  - vinext:middleware-server-only (34%)
  - alias (11%)
  - rsc:virtual-client-package (11%)
  - vinext:css-data-url (10%)
  - vinext:jsx-in-js (7%)
See https://rolldown.rs/options/checks#plugintimings for more details.
[39m
[32m✓ built in 3.64s[39m
[34m[5/5] build ssr environment...[39m
[2Ktransforming...✓ 493 modules transformed.
rendering chunks...
computing gzip size...
[32m✓ built in 2.27s[39m
[0m
  Route (app)
  ┌ ƒ /                        
  ├ ƒ /a1-1/alltag-und-freizeit
  ├ ƒ /a1-1/berufe             
  ├ ƒ /a1-1/familie            
  ├ ƒ /a1-1/orte-und-dinge     
  ├ ƒ /a1-1/willkommen         
  ├ ƒ /a1-2/ausbildung         
  ├ ƒ /a1-2/ausbildung/hoeren  
  ├ ƒ /a1-2/ev-ve-yasam        
  ├ ƒ /a1-2/wege-in-der-stadt  
  ├ ƒ /a1-sinavi               
  ├ ƒ /a2-1/unser-neuer-kurs   
  ├ λ /api/auth                
  ├ λ /api/ilerleme            
  ├ λ /api/konus               
  ├ λ /api/study               
  ├ λ /api/ziyaret             
  ├ ƒ /ev-esyalar              
  ├ ƒ /fiiller                 
  ├ ƒ /giris                   
  ├ ƒ /gizlilik                
  ├ ƒ /gunluk-tekrar           
  ├ ƒ /hesabim                 
  ├ ƒ /impressum               
  ├ ƒ /konular                 
  ├ ƒ /kullanim-kosullari      
  ├ ƒ /oyunlar                 
  ├ ƒ /sifre-yenile            
  ├ ƒ /uye-ol                  
  ├ ƒ /yanlislarim             
  └ ƒ /yonetim                 

  λ API  ƒ Dynamic

  Build complete. Run `vinext start` to start the production server.

```
## 04-typescript.log
```
```
## 05-tests.log
```
✔ every category is under exactly one heading, in a sensible place (1.803045ms)
✔ the page: no "Tüm kelimeler" card, a heading per section (0.653486ms)
✔ the headings in every site language (152.042806ms)
✔ a normal round keeps the questions solved before in its strip, done and not asked again (0.674266ms)
✔ done questions open to look at; the current one comes back; later ones stay closed (0.231122ms)
✔ the strip texts exist in every site language (37.570419ms)
✔ the strip stays one row high and slides sideways (0.366492ms)
✔ the top: the topic, the picture strip of the verbs, "Fiil n / N", the steps as chips (0.999998ms)
✔ the question card keeps one place for the question and the result; no next button; the next question after 3 s (1.708905ms)
✔ every verb of the strip opens its card; the round waits and comes back where it was (0.706645ms)
✔ every workshop verb is in exactly one topic; the map is the six topics, the book parts stay for old rounds (2.412676ms)
✔ the matching cards of a topic use only its verbs; Oyunlar offers all verbs and every topic (1.387411ms)
✔ the page: the topics are the map; no group cards and no game left in Fiil Atölyesi (1.20438ms)
✔ every topic name and the Oyunlar chips in every site language (248.624842ms)
✔ progress by topic: what was done in the book parts, in topic rounds and by answers counts once (18.942907ms)
✔ every verb has its own meaning in all 31 languages, in the language's script (36.991202ms)
✔ every example sentence after an answer has its meaning in every language that shows one (136.653791ms)
✔ Fiiller keeps the 72 verbs of the two pages with Präsens, Perfekt and a meaning in every language (2.782693ms)
✔ every verb has choice, writing and listening exercises with new IDs only (12.282323ms)
✔ grading checks hat or ist, the umlaut and the separable prefix (0.344188ms)
✔ rounds follow the chosen group and mode, solved questions wait and the same verb never comes twice in a row (31.794061ms)
✔ every text of the page exists in every site language (5.515502ms)
✔ a Fiiller round starts, saves answers and stars, resumes and finishes through the study API (163.31452ms)
✔ Yanlışlarım: the workshop mistakes make their own round, and a right answer takes a question off the list (65.124098ms)
✔ the page is linked from home, only the correct answer is spoken, and verb audio is in the voice list (469.007803ms)
✔ sentences, form pieces and rules explain every verb (22.583017ms)
✔ the writing puzzles use sentences, the prefix choice and the | mark of separable verbs (0.714646ms)
✔ Fiil Atölyesi: six topics on the map (the four book parts only read older rounds), each verb in turn: card, meaning test, spelling, past form (19.104796ms)
✔ after an answer every person gets an example sentence: Präsens after meanings, Perfekt after Perfekt (26.250398ms)
✔ the cards say regular, irregular or modal; irregular names and forms get their own colour (1.696287ms)
✔ a part opens its verb list with what is done; a verb opens its own card (0.542923ms)
✔ letter puzzles: a wrong letter goes back and counts, hints help, a full word is checked by itself (8.111239ms)
✔ games write one pronoun for a verb, like its picture: sie for a woman, er for a man, never "sie/er" (25 October 2026) (3.623655ms)
✔ what is kept of a visit: a known page, the site name it came from, device, country, language — never the query, an IP or a cookie (3.83571ms)
✔ visits are counted per day with a key that changes every day; the IP is never stored and the old salts are deleted (45.723028ms)
✔ the panel numbers: online now, today, 7 and 30 days, pages, sources, devices, countries, languages, guests to members (11.296196ms)
✔ the signal, the endpoint, the panel and the privacy text (39.752924ms)
✔ a person who names themselves is found: full name, first name, Frau/Herr + surname, anywhere in the text (3.584588ms)
✔ the voice of a text: the person it names wins over the given speaker; otherwise the given speaker, else the chosen voice (0.828455ms)
✔ the lessons read every self-introduction with the person's own voice, and nobody borrows a voice next to its owner (11.845367ms)
✔ Lektion 12: every person of the listening texts keeps one voice in every task, of their own kind, never shared in a task (0.596461ms)
✔ the speech of every lesson uses the name rule, and Teil B reads the whole solved ending sentences (1.288224ms)
✔ the manifest lists the voices with word times; an old manifest has none (4.934243ms)
✔ a times table keeps only well-formed entries: a clip id and shares 0–1, one per word (0.501171ms)
✔ a voice's word times are fetched once, when its first clip is asked for; a voice without them costs no request (3.03741ms)
✔ the site wires the times into the player and the render script writes them (1.895842ms)
✔ the alignment helper passes its own check on a fake transcript (python3 where available) (52.648984ms)
✔ site voice manifest: normalised lookup, default voice and safe parsing (5.226655ms)
✔ an old device-voice choice moves once to the natural site voice; later choices are kept (0.347474ms)
✔ a natural clip plays when available and the device voice is the fallback (5.217651ms)
✔ when the chosen voice has no clip yet, another natural voice plays it before the device voice (0.848694ms)
✔ a clip that is still downloading keeps the chosen voice longer before another voice is tried (1.011595ms)
✔ late clip events after stop or a newer request are ignored (0.718432ms)
✔ every effect has a rendered sound, a fallback recipe and readable labels (744.900411ms)
✔ the voice list covers each greeting, the speech pages and the deploy step (356.085487ms)
✔ the spoken form leaves out signs the voices cannot read and reads units as words (0.537525ms)
✔ no text of the voice list holds a sign the voice model refuses or misreads (345.410249ms)
✔ the rules for what the voice model is given pass their own check (python3 where available) (24.121461ms)
✔ 22 steps in the order of the learner's page: cover, 9 teaching steps, 9 exercises, test, talk, end ("Dikkat: aus + artikel" removed, 30 October 2026) (1.620351ms)
✔ typed answers are compared loosely; the right answer is read after a test question (0.447792ms)
✔ every German text the lesson speaks is listed for the site voices (0.637442ms)
✔ scores stay in the browser and make the progress of the unit card (0.434472ms)
✔ a man is read by a man, a woman by a woman, and two people in one step never share a voice (25 October 2026) (3.388668ms)
✔ the entry is a notebook like Lektion 11 and 12: contents with Teil A–D, Teil A on a wide spread with three tabs (25 October 2026) (4.179657ms)
✔ the page, its pictures, the units link, guest access and the menu (2.564144ms)
✔ Teil B „Ich spreche ein bisschen Deutsch.“ (25 October 2026): 24 steps, letters read by their German names, a voice per person (2.34794ms)
✔ the lesson page does not draw itself again and again (no effect that depends on the new-every-render sound object) (0.511506ms)
✔ "Bu ünitede": what units 1–3 teach, in our own words (no sentences, names or titles copied from the book) (0.496744ms)
✔ Teil C „Guten Tag!“ (25 October 2026): 26 steps, greetings by the time of day, Wie geht’s?, the verb in position 2, writing right (2.078222ms)
✔ Teil D „Ich bin neu hier.“ (25 October 2026): the comic, the summary, Alles klar? with points, and the end of Lektion 1 (2.059754ms)
✔ phone check (30 October 2026): words wrap between words, dialogue bubbles get the line, Lektion 15 card opens Teil A (2.337545ms)
✔ exercise fixes (30 October 2026): mixed word boxes, clear Sie/du rows, every right card sentence, Ä read as a long e, every finished step shows done (4.508894ms)
ℹ tests 527
ℹ suites 0
ℹ pass 527
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 13378.97185
```
## 05-voices.log
```
eksik: Abends lese ich ein Buch.
eksik: Am Sonntag gehe ich ins Kino.
eksik: Am Wochenende besuche ich ein Museum.
eksik: Darf ich Sie fragen, was Sie beruflich machen?
eksik: Darf ich Sie fragen, wie man diesen Satz schreibt?
eksik: Darf ich Sie fragen, wo Sie arbeiten?
eksik: Der Wievielte ist heute?
eksik: Fragen Sie Ihre Freundin: Wann beginnt der Kurs?
eksik: Gestern war Mittwoch, der neunte Zwölfte.
eksik: Gestern war Mittwoch.
eksik: Guten Tag! Kann ich Ihnen helfen?
eksik: Hast du eine Ahnung, wann der Bus kommt? In fünf Minuten?
eksik: Hast du eine Ahnung, warum der Lehrer heute zu spät kommt?
eksik: Hast du eine Ahnung, wo mein Schlüssel ist?
eksik: Hast du eine Frage zum Kurs?
eksik: Heute Abend koche ich eine Suppe.
eksik: Heute gehe ich ins Kino.
eksik: Heute ist Donnerstag, der zehnte Zwölfte.
eksik: Heute ist Mittwoch, der neunte Zwölfte.
eksik: Heute ist der dritte Oktober.
Doğal sesi eksik metin: 202
https://github.com/Krycskn05/goligo/actions/runs/48761432128
Ses iş akışı başlatıldı (eksik sesler üretilecek).
```
## 06-db.log
```
    }
  },
  {
    "results": [],
    "success": true,
    "meta": {
      "duration": 0
    }
  },
  {
    "results": [],
    "success": true,
    "meta": {
      "duration": 0
    }
  },
  {
    "results": [],
    "success": true,
    "meta": {
      "duration": 0
    }
  },
  {
    "results": [],
    "success": true,
    "meta": {
      "duration": 0
    }
  },
  {
    "results": [],
    "success": true,
    "meta": {
      "duration": 0
    }
  },
  {
    "results": [],
    "success": true,
    "meta": {
      "duration": 0
    }
  },
  {
    "results": [],
    "success": true,
    "meta": {
      "duration": 0
    }
  },
  {
    "results": [],
    "success": true,
    "meta": {
      "duration": 0
    }
  },
  {
    "results": [],
    "success": true,
    "meta": {
      "duration": 0
    }
  },
  {
    "results": [],
    "success": true,
    "meta": {
      "duration": 1
    }
  },
  {
    "results": [],
    "success": true,
    "meta": {
      "duration": 0
    }
  }
]
```
## 07-dev-server.log
```
 POST /api/ziyaret 204 in 8ms
 GET /a2-1/unser-neuer-kurs?teil=d&adim=karten 200 in 44ms (compile: 1796983956.1s, render: 34ms)
 POST /api/ilerleme 200 in 32ms
 POST /api/ziyaret 204 in 7ms
 GET /gunluk-tekrar 200 in 242ms (compile: 1796983956.2s, render: 206ms)
 POST /api/ilerleme 200 in 23ms
 POST /api/ziyaret 204 in 8ms
 GET /gunluk-tekrar?gun=2026-12-11&adim=formel 200 in 36ms (compile: 1796983956.1s, render: 26ms)
 POST /api/ilerleme 200 in 24ms
 POST /api/ziyaret 204 in 7ms
 GET /gunluk-tekrar?gun=2026-12-09&adim=ordinal 200 in 35ms (compile: 1796983956.1s, render: 26ms)
 POST /api/ilerleme 200 in 22ms
 POST /api/ziyaret 204 in 7ms
 GET /a1-sinavi 200 in 37ms (compile: 1796983956.1s, render: 28ms)
 POST /api/ilerleme 200 in 30ms
 POST /api/ziyaret 204 in 7ms
 GET /a1-sinavi?sinav=1&bolum=hoeren 200 in 44ms (compile: 1796983956.2s, render: 31ms)
 POST /api/ilerleme 200 in 21ms
 POST /api/ziyaret 204 in 7ms
 GET /a1-sinavi?sinav=1 200 in 38ms (compile: 1796983956.1s, render: 29ms)
 POST /api/ilerleme 200 in 39ms
 POST /api/ilerleme 200 in 29ms
 POST /api/ziyaret 204 in 7ms
 GET /a1-sinavi?sinav=1&bolum=schreiben 200 in 91ms (compile: 1796983956.1s, render: 81ms)
 POST /api/ilerleme 200 in 22ms
 POST /api/ilerleme 200 in 24ms
 POST /api/ziyaret 204 in 7ms
 GET /a1-sinavi?sinav=1&bolum=buchstabieren 200 in 43ms (compile: 1796983956.2s, render: 31ms)
 POST /api/ilerleme 200 in 17ms
 POST /api/ilerleme 200 in 35ms
 POST /api/ziyaret 204 in 8ms
 GET / 200 in 48ms (compile: 1796983956.1s, render: 38ms)
 POST /api/ilerleme 200 in 14ms
 POST /api/ilerleme 200 in 23ms
 GET /api/study?note=tour 200 in 12ms
 POST /api/study?learn=de 200 in 28ms
 POST /api/ziyaret 204 in 7ms
 GET /api/study 200 in 12ms
 POST /api/study 201 in 40ms
 POST /api/study 200 in 13ms
 GET /api/study 200 in 10ms
 GET /fiiller 200 in 34ms (compile: 1796983956.1s, render: 25ms)
 POST /api/ilerleme 200 in 19ms
 GET /api/study?stats=1&tz=0&learn=de 200 in 44ms
 POST /api/ziyaret 204 in 7ms
 GET / 200 in 49ms (compile: 1796983956.2s, render: 37ms)
 POST /api/ilerleme 401 in 28ms
 POST /api/ziyaret 204 in 11ms
 GET /fiiller 200 in 47ms (compile: 1796983956.2s, render: 27ms)
 GET /api/study?stats=1&tz=0&learn=de 200 in 47ms
 POST /api/ziyaret 204 in 16ms
 GET /fiiller 200 in 36ms (compile: 1796983956.1s, render: 27ms)
 GET /api/study?stats=1&tz=0&learn=de 200 in 77ms
 POST /api/ziyaret 204 in 21ms
 POST /api/study?learn=de 201 in 97ms
 POST /api/study?learn=de 200 in 22ms
 GET /fiiller?bolum=oyunlar 200 in 38ms (compile: 1796983956.2s, render: 27ms)
 GET /api/study?stats=1&tz=0&learn=de 200 in 61ms
 GET /oyunlar 200 in 152ms (compile: 1796983956.2s, render: 55ms)
 GET /api/study?stats=1&tz=0&learn=de 200 in 20ms
 GET /oyunlar 200 in 86ms (compile: 1796983956.1s, render: 77ms)
 GET /api/study?stats=1&tz=0&learn=de 200 in 29ms
 POST /api/ziyaret 204 in 12ms
 GET /oyunlar 200 in 40ms (compile: 1796983956.1s, render: 31ms)
 GET /api/study?stats=1&tz=0&learn=de 200 in 22ms
 POST /api/ziyaret 204 in 13ms
 GET /oyunlar 200 in 43ms (compile: 1796983956.2s, render: 32ms)
 GET /api/study?stats=1&tz=0&learn=de 200 in 23ms
 POST /api/ziyaret 204 in 13ms
 GET /oyunlar 200 in 42ms (compile: 1796983956.1s, render: 28ms)
 GET /api/study?stats=1&tz=0&learn=de 200 in 26ms
 POST /api/ziyaret 204 in 13ms
 GET /oyunlar 200 in 38ms (compile: 1796983956.1s, render: 28ms)
 GET /api/study?stats=1&tz=0&learn=de 200 in 29ms
 POST /api/ziyaret 204 in 12ms
 GET /oyunlar 200 in 38ms (compile: 1796983956.2s, render: 27ms)
 GET /api/study?stats=1&tz=0&learn=de 200 in 22ms
 POST /api/ziyaret 204 in 14ms
[2m10:18:15 AM[22m [36m[1m[vite][22m[39m [34m[2m(rsc)[22m[39m [32mhmr update [39m[2m/app/globals.css[22m
[2m10:18:15 AM[22m [36m[1m[vite][22m[39m [90m[2m(client)[22m[39m [32mhmr update [39m[2m/app/globals.css?direct[22m
```
## 08-smoke.log
```
GECTI  Uyesiz: Fiil Atolyesi'nin 6 konusu da acik — {"banner":1,"open":6,"locked":0}
GECTI  Uyesiz: Nesne Kasasi'nda ilk grup acik — {"banner":1,"open":1}
GECTI  Uyesiz: kilitli kisim acilmiyor, kayit tutulmuyor — baslat HTTP 401, guest true
GECTI  Yerel giris taklidi — son adres http://localhost:5173/ev-esyalar
GECTI  Sayfa /ev-esyalar — HTTP 200, baslik "Kelime Kasası · Goliqo", hata 0, metin: İçeriğe geç DEZ 11 Freitag Vormittag 11. Dezember, 10:15 Türkçe Deutsch English العربية Українська Français Español Русский فارسی Polski Italiano Português Kurd
GECTI  Nesne Kasasi: Ders kelimeleri 5 kart, Yazarak Pekistir yok — {"cards":5,"modes":10,"write":0,"houseWrite":1}
GECTI  Sayfa /a1-2/ev-ve-yasam — HTTP 200, baslik "Ev ve Yaşam · Goliqo", hata 0, metin: İçeriğe geç DEZ 11 Freitag Vormittag 11. Dezember, 10:15 Türkçe Deutsch English العربية Українська Français Español Русский فارسی Polski Italiano Português Kurd
GECTI  Sayfa /a1-1/willkommen — HTTP 200, baslik "Lektion 1 · Willkommen! · Goliqo", hata 0, metin: İçeriğe geç DEZ 11 Freitag Vormittag 11. Dezember, 10:15 Türkçe Deutsch English العربية Українська Français Español Русский فارسی Polski Italiano Português Kurd
GECTI  Lektion 1: defter girisi (Teil A-D acik)
GECTI  Lektion 1A: kapak, 21 adim, uc sekme (Konus simdilik kapali) — Kapak · 1/21
GECTI  Lektion 1B: alfabe adimi aciliyor (30 harf) — 7 / 10
GECTI  Lektion 1C: Wie geht's adimi aciliyor (6 duygu) — 4 / 11
GECTI  Lektion 1D: cizgi roman adimi aciliyor (4 kare) — 1 / 5
GECTI  Lektion 1: sayfa bostayken kendini yeniden cizmiyor — 0 okuma / saniye
GECTI  Lektion 1A: adim adresi aciliyor (diyalog, 6 satir, dinle dugmeleri)
GECTI  Sayfa /a1-2/wege-in-der-stadt — HTTP 200, baslik "Lektion 15 · Wege in der Stadt · Goliqo", hata 0, metin: İçeriğe geç DEZ 11 Freitag Vormittag 11. Dezember, 10:15 Türkçe Deutsch English العربية Українська Français Español Русский فارسی Polski Italiano Português Kurd
GECTI  Lektion 15: defter girisi (Teil A acik, B-D yakinda)
GECTI  Lektion 15A: kapak, 24 adim, uc sekme (Konus simdilik kapali) — Kapak · 1/24
GECTI  Lektion 15A: diyalog adimi aciliyor (pano, 15 satir, dinle dugmeleri)
GECTI  Lektion 15A: alistirmalar bitmeden test kilitli
GECTI  Ozel harf satiri: Almanca kutuda cikiyor, harfi yaziyor
GECTI  Lektion 15A: katlar adimi aciliyor (bina, 7 kat ve cati)
GECTI  Lektion 15A: secimler hemen kontrol ediliyor (yesil / kirmizi)
GECTI  Lektion 15A telefonda yana tasmiyor — 0 px
GECTI  Sayfa /a1-1/berufe — HTTP 200, baslik "Lektion 2 · Berufe · Goliqo", hata 0, metin: İçeriğe geç DEZ 11 Freitag Vormittag 11. Dezember, 10:15 Türkçe Deutsch English العربية Українська Français Español Русский فارسی Polski Italiano Português Kurd
GECTI  Lektion 2: defter girisi (Teil A-D acik)
GECTI  Lektion 2A: kapak, 19 adim, dort sekme (Konus dahil) — Kapak · 1/19
GECTI  Lektion 2A: meslek kartlari (15 resim, her biri iki satir)
GECTI  Lektion 2B: Teil B aciliyor (6 resimli kart)
GECTI  Lektion 2C: 21 sayi ve iki el resmi
GECTI  Lektion 2D: Rami'nin formu (7 satir) ve dort sekme
GECTI  Uniteler: Lektion 15 karti Lektion 15A'ya aciliyor
GECTI  Uniteler: Lektion 1 karti Lektion 1A'ya acliyor
GECTI  Uniteler: Lektion 2 karti Lektion 2'ye aciliyor
GECTI  Uniteler: Lektion 4 karti Lektion 4'e aciliyor
GECTI  Uniteler: Lektion 5 karti Lektion 5'e aciliyor
GECTI  Sayfa /a1-1/familie — HTTP 200, baslik "Lektion 4 · Familie · Goliqo", hata 0, metin: İçeriğe geç DEZ 11 Freitag Vormittag 11. Dezember, 10:16 Türkçe Deutsch English العربية Українська Français Español Русский فارسی Polski Italiano Português Kurd
GECTI  Lektion 4: defter girisi (Teil A-D acik)
GECTI  Lektion 4A: aile kartlari (18 kart) ve dort sekme
GECTI  Sayfa /a1-1/alltag-und-freizeit — HTTP 200, baslik "Lektion 5 · Alltag und Freizeit · Goliqo", hata 0, metin: İçeriğe geç DEZ 11 Freitag Vormittag 11. Dezember, 10:16 Türkçe Deutsch English العربية Українська Français Español Русский فارسی Polski Italiano Português Kurd
GECTI  Lektion 5: defter girisi (Teil A-D acik)
GECTI  Lektion 5A: gunluk isler kartlari (16 kart) ve dort sekme
GECTI  Uniteler: A2.1 Lektion 1 karti aciliyor
GECTI  Sayfa /a2-1/unser-neuer-kurs — HTTP 200, baslik "A2.1 · Lektion 1 · Unser neuer Kurs · Goliqo", hata 0, metin: İçeriğe geç DEZ 11 Freitag Vormittag 11. Dezember, 10:16 Türkçe Deutsch English العربية Українська Français Español Русский فارسی Polski Italiano Português Kurd
GECTI  A2.1 Lektion 1: defter girisi (Teil A–D acik)
GECTI  A2.1 Lektion 1A: kelime kartlari (12 kart) ve dort sekme
GECTI  A2.1 Lektion 1B: resimli kelime kartlari (9 kart)
GECTI  A2.1 Lektion 1C: resimli kelime kartlari (10 kart)
GECTI  A2.1 Lektion 1D: resimli kelime kartlari (8 kart)
GECTI  Sayfa /gunluk-tekrar — HTTP 200, baslik "Günlük tekrar · Goliqo", hata 0, metin: İçeriğe geç DEZ 11 Freitag Vormittag 11. Dezember, 10:16 Türkçe Deutsch English العربية Українська Français Español Русский فارسی Polski Italiano Português Kurd
GECTI  Gunluk tekrar: 3 gun (en yenisi ustte), takvim yapraklari ve menu baglantisi
GECTI  Gunluk tekrar 11.12.: notlar defter sayfasinda, dort sekme
GECTI  Gunluk tekrar 09.12.: Alistirma 1 (sira sayisi, uc secenek)
GECTI  Sayfa /a1-sinavi — HTTP 200, baslik "A1 sınavı · Goliqo", hata 0, metin: İçeriğe geç DEZ 11 Freitag Vormittag 11. Dezember, 10:16 Türkçe Deutsch English العربية Українська Français Español Русский فارسی Polski Italiano Português Kurd
GECTI  A1 sinavi: 10 sinav, 30 kagit (Hören + Lesen + Schreiben) acik
GECTI  A1 sinavi 1 Hören: kagit aciliyor (Teil 1: ornek + 6 soru, 7 dinle dugmesi, isaretlenebilir a/b/c kutulari)
GECTI  A1 sinavi 1 Lesen: kagit aciliyor (Teil 1: ornek + 5 soru, e-posta penceresi, isaretlenebilir kutular)
GECTI  A1 sinavi 1 Schreiben: kagit aciliyor (Teil 1: form, yazilacak 5 bosluk; secenek yok; 2 Teil)
GECTI  A1 sinavi Buchstabieren 1: kagit aciliyor (ornek + 10 ad, 11 dinle dugmesi, isaretlenebilir ad kartlari)
GECTI  Sayfa / — HTTP 200, baslik "Goliqo", hata 0, metin: İçeriğe geç DEZ 11 Freitag Vormittag 11. Dezember, 10:16 Türkçe Deutsch English العربية Українська Français Español Русский فارسی Polski Italiano Português Kurd
GECTI  Giris yapinca ana sayfada dersler var (tanitim yok)
GECTI  Giristen sonra kayitlar okunuyor — HTTP 200
GECTI  Test oturumu basliyor (veritabanina yazma) — HTTP 201, soru obj-scene-hear-moving-teppich
GECTI  Cevap kaydediliyor ve dogru cevap donuyor — HTTP 200, dogru mu: 0
GECTI  Kayit geri okunuyor (gecmis) — cevaplanan 1/1
GECTI  Sayfa /fiiller — HTTP 200, baslik "Fiil Atölyesi · Goliqo", hata 0, metin: İçeriğe geç DEZ 11 Freitag Vormittag 11. Dezember, 10:16 Türkçe Deutsch English العربية Українська Français Español Русский فارسی Polski Italiano Português Kurd
GECTI  Fiil Atolyesi sayfasinda baslik ve alti konu var — atolye 1, konu 6
GECTI  Telefonda tanitim sayfasi yana tasmiyor — fazla genislik 0px
UYARI  Telefon: ogrenme karti (resim, anlam, cekim) tek ekrana sigiyor — ust 339, alt 736, ekran 664
BILGI  Telefon: yeni fiilin karti acilinca fiil kendiliginden okunuyor — http://localhost:5173/sfx/tap.wav | http://localhost:5173/sfx/tap2.wav | tts:abfahren
UYARI  Telefon: test sorusu tek ekrana sigiyor — ust 209, alt 788, ekran 664
UYARI  Telefon: test sonucu ve ornek cumleler tek ekrana sigiyor — ust 343, alt 922, ekran 664
UYARI  Telefon: atolye adimlari — locator.click: Timeout 30000ms exceeded.
Call log:
  - waiting for locator('.verb-result-next')

GECTI  Eski /fiiller?bolum=oyunlar adresi /oyunlar bolumune gidiyor — http://localhost:5173/oyunlar
GECTI  Oyunlar: yedi oyun listeleniyor — 7 oyun
GECTI  Eslestirme: kartlar once acik, sonra kapaniyor — 12/12 acik → 0
GECTI  Oyunlar: her oyun telefonda aciliyor ve cevap aliyor — rain, catch, quick, search, rescue, plural
```
## 08b-playwright.log
```
Setting up xfonts-utils (1:7.7+7build1) ...
Setting up dbus (1.16.2-2ubuntu4.1) ...
A reboot is required to replace the running dbus-daemon.
Please reboot the system when convenient.
Setting up libdrm2:amd64 (2.4.134-3~ubuntu0.26.04.1) ...
Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
Setting up dbus-broker (37-5) ...
Replacing the running dbus-daemon with dbus-broker requires a reboot:
please reboot the system when convenient.
Created symlink '/etc/systemd/user/dbus.service' → '/usr/lib/systemd/user/dbus-broker.service'.
Created symlink '/etc/systemd/system/dbus.service' → '/usr/lib/systemd/system/dbus-broker.service'.
Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
Setting up libdrm-amdgpu1:amd64 (2.4.134-3~ubuntu0.26.04.1) ...
Setting up libdrm-intel1:amd64 (2.4.134-3~ubuntu0.26.04.1) ...
Setting up mesa-libgallium:amd64 (26.2.4-1ubuntu1~26.04.1) ...
Setting up libgbm1:amd64 (26.2.4-1ubuntu1~26.04.1) ...
Setting up libgl1-mesa-dri:amd64 (26.2.4-1ubuntu1~26.04.1) ...
Setting up libglx-mesa0:amd64 (26.2.4-1ubuntu1~26.04.1) ...
Processing triggers for systemd (259.9-0ubuntu0.1) ...
Processing triggers for man-db (2.13.1-1build1) ...
Not building database; man-db/auto-update is not 'true'.
Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
Processing triggers for libc-bin (2.43-2ubuntu2.7) ...

Running kernel seems to be up-to-date.

Restarting services...

Service restarts being deferred:
 /etc/needrestart/restart.d/dbus.service
 systemctl restart hosted-compute-agent.service
 systemctl restart networkd-dispatcher.service

No containers need to be restarted.

No user sessions are running outdated binaries.

No VM guests are running outdated hypervisor (qemu) binaries on this host.
BEWARE: your OS is not officially supported by Playwright; downloading fallback build for ubuntu24.04-x64.
Downloading Chromium 140.0.7339.186 (playwright build v1193) from https://cdn.playwright.dev/dbazure/download/playwright/builds/chromium/1193/chromium-linux.zip
|                                                                                |   0% of 173.8 MiB
|■■■■■■■■                                                                        |  10% of 173.8 MiB
|■■■■■■■■■■■■■■■■                                                                |  20% of 173.8 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 173.8 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 173.8 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 173.8 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 173.8 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 173.8 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 173.8 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 173.8 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 173.8 MiB
Chromium 140.0.7339.186 (playwright build v1193) downloaded to /home/runner/.cache/ms-playwright/chromium-1193
BEWARE: your OS is not officially supported by Playwright; downloading fallback build for ubuntu24.04-x64.
Downloading FFMPEG playwright build v1011 from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1011/ffmpeg-linux.zip
|                                                                                |   0% of 2.3 MiB
|■■■■■■■■                                                                        |  10% of 2.3 MiB
|■■■■■■■■■■■■■■■■                                                                |  20% of 2.3 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.3 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.3 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.3 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.3 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.3 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.3 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.3 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.3 MiB
FFMPEG playwright build v1011 downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1011
BEWARE: your OS is not officially supported by Playwright; downloading fallback build for ubuntu24.04-x64.
Downloading Chromium Headless Shell 140.0.7339.186 (playwright build v1193) from https://cdn.playwright.dev/dbazure/download/playwright/builds/chromium/1193/chromium-headless-shell-linux.zip
|                                                                                |   0% of 104.3 MiB
|■■■■■■■■                                                                        |  10% of 104.3 MiB
|■■■■■■■■■■■■■■■■                                                                |  20% of 104.3 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 104.3 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 104.3 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 104.3 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 104.3 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 104.3 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 104.3 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 104.3 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 104.3 MiB
Chromium Headless Shell 140.0.7339.186 (playwright build v1193) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1193
```

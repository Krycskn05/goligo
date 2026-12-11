# Yayın sonucu

- Calisma: 48769489747 / commit 7e8284d85daa79ac9fa1cf159e5df4d1289266e1
- Tarih (UTC): 2026-12-11 11:05

```
1-pnpm=basarili
2-kurulum=basarili
mod=YAYIN (worker: goligo, d1: lernkoko-db)
3-hesap=basarili
4-d1=basarili
5-sesler=basarili
5-derleme=basarili
6-sema=basarili
6-uyelik=basarili
7-yayin=basarili
8-kontrol=basarili
9-eski-adres=basarili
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
Progress: resolved 640, reused 0, downloaded 26, added 0
Packages are hard linked from the content-addressable store to the virtual store.
  Content-addressable store is at: /home/runner/work/goligo/goligo/.sites-runtime/pnpm-store/v11
  Virtual store is at:             node_modules/.pnpm
Progress: resolved 640, reused 0, downloaded 94, added 4
Progress: resolved 640, reused 0, downloaded 152, added 8
Progress: resolved 640, reused 0, downloaded 347, added 22
Progress: resolved 640, reused 0, downloaded 571, added 38
Progress: resolved 640, reused 0, downloaded 640, added 210
✓ Lockfile passes supply-chain policies (842 entries in 6.4s)
Progress: resolved 640, reused 0, downloaded 640, added 640, done
.../esbuild@0.18.20/node_modules/esbuild postinstall$ node install.js
.../esbuild@0.25.12/node_modules/esbuild postinstall$ node install.js
.../node_modules/workerd postinstall$ node install.js
.../esbuild@0.27.3/node_modules/esbuild postinstall$ node install.js
.../esbuild@0.28.0/node_modules/esbuild postinstall$ node install.js
.../esbuild@0.18.20/node_modules/esbuild postinstall: Done
.../node_modules/unrs-resolver postinstall$ napi-postinstall unrs-resolver 1.11.1 check
.../node_modules/unrs-resolver postinstall: Done
.../esbuild@0.25.12/node_modules/esbuild postinstall: Done
.../node_modules/workerd postinstall: Done
.../esbuild@0.27.3/node_modules/esbuild postinstall: Done
.../esbuild@0.28.0/node_modules/esbuild postinstall: Done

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

Done in 8.4s using pnpm v11.25.0
```
## 03-account.log
```
Anahtar özeti: 53 karakter, biçim: uygun, not: boşluklar temizlendi

 ⛅️ wrangler 4.92.0
───────────────────
Getting User settings...
👋 You are logged in with an User API Token, associated with the email kooraycoskun@gmail.com.
ℹ️  The API Token is read from the CLOUDFLARE_API_TOKEN environment variable.
┌──────────────────────────────────┬──────────────────────────────────┐
│ Account Name                     │ Account ID                       │
├──────────────────────────────────┼──────────────────────────────────┤
│ Kooraycoskun@gmail.com's Account │ 0a6c54cf57b27b54097f9fe4b6f59923 │
└──────────────────────────────────┴──────────────────────────────────┘
🔓 To see token permissions visit https://dash.cloudflare.com/profile/api-tokens.
```
## 04-d1.log
```
D1 veritabanı: lernkoko-db (bc8bdd18-7628-4727-9fd2-a7d6e96ac054)
```
## 05-build.log
```
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.[39m
[33m[33m[PLUGIN_TIMINGS] [0mYour build spent significant time in plugins. Here is a breakdown:
  - vinext:middleware-server-only (18%)
  - rsc:virtual-client-package (12%)
  - alias (12%)
  - vinext:jsx-in-js (10%)
  - vinext:css-data-url (9%)
See https://rolldown.rs/options/checks#plugintimings for more details.
[39m
[32m✓ built in 23.97s[39m
[34m[5/5] build ssr environment...[39m
[2Ktransforming...✓ 493 modules transformed.
rendering chunks...
computing gzip size...
[32m✓ built in 1.82s[39m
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

--- dist/server/wrangler.json (özet) ---
{
 "name": "goligo",
 "main": "index.js",
 "compatibility_date": "2026-05-15",
 "compatibility_flags": [
  "nodejs_compat"
 ],
 "d1_databases": [
  {
   "binding": "DB",
   "database_name": "lernkoko-db",
   "database_id": "bc8bdd18-7628-4727-9fd2-a7d6e96ac054"
  }
 ],
 "vars": {
  "TEAM_DOMAIN": "https://throbbing-bread-1016.cloudflareaccess.com",
  "POLICY_AUD": "3cd3e8e441c3a316e36262af3a1bb856b8e59cfe09100720ad8804701ffde8b0"
 },
 "assets": {
  "directory": "../client"
 },
 "ai": {
  "binding": "AI"
 }
}
```
## 05-voices.log
```
Site sesleri: 72170 dosya
```
## 06-members.log
```
      "rows_written": 0,
      "total_attempts": 1
    }
  },
  {
    "results": [],
    "success": true,
    "meta": {
      "served_by": "v3-prod",
      "served_by_region": "ENAM",
      "served_by_colo": "ORD",
      "served_by_primary": true,
      "timings": {
        "sql_duration_ms": 0.0249
      },
      "duration": 0.0249,
      "changes": 0,
      "last_row_id": 0,
      "changed_db": false,
      "size_after": 1351680,
      "rows_read": 0,
      "rows_written": 0,
      "total_attempts": 1
    }
  },
  {
    "results": [],
    "success": true,
    "meta": {
      "served_by": "v3-prod",
      "served_by_region": "ENAM",
      "served_by_colo": "ORD",
      "served_by_primary": true,
      "timings": {
        "sql_duration_ms": 0.0295
      },
      "duration": 0.0295,
      "changes": 0,
      "last_row_id": 0,
      "changed_db": false,
      "size_after": 1351680,
      "rows_read": 0,
      "rows_written": 0,
      "total_attempts": 1
    }
  }
]
[
  {
    "results": [
      {
        "name": "auth_attempts"
      },
      {
        "name": "member_sessions"
      },
      {
        "name": "members"
      }
    ],
    "success": true,
    "meta": {
      "served_by": "v3-prod",
      "served_by_region": "ENAM",
      "served_by_colo": "ORD",
      "served_by_primary": true,
      "timings": {
        "sql_duration_ms": 0.2291
      },
      "duration": 0.2291,
      "changes": 0,
      "last_row_id": 0,
      "changed_db": false,
      "size_after": 1351680,
      "rows_read": 38,
      "rows_written": 0,
      "total_attempts": 1
    }
  }
]
```
## 06-schema.log
```
Şema zaten var, dokunulmadı.
```
## 07-deploy.log
```
+ /voices/F4/c7952e1665c0dfa4.mp3
+ /voices/M1/3e8ceca206036925.mp3
+ /voices/M4/3e8ceca206036925.mp3
+ /voices/F1/2027191de51069da.mp3
+ /voices/F4/3e8ceca206036925.mp3
+ /voices/M2/7845868126108daf.mp3
+ /voices/M3/615241215ce5ba54.mp3
+ /voices/M5/8cb4c059938bfd01.mp3
+ /voices/F3/6c5c0bb17fbeb7e7.mp3
+ /voices/F4/615241215ce5ba54.mp3
+ /voices/M1/de77220a43e01739.mp3
+ /voices/M5/7845868126108daf.mp3
+ /voices/F3/c7952e1665c0dfa4.mp3
+ /voices/M1/5d976c4e09762c2e.mp3
+ /voices/M2/de77220a43e01739.mp3
+ /voices/M3/de77220a43e01739.mp3
+ /voices/M5/3e8ceca206036925.mp3
+ /voices/F1/5d976c4e09762c2e.mp3
+ /voices/F2/db636d3cda43e51e.mp3
+ /voices/F5/c7952e1665c0dfa4.mp3
+ /voices/M3/5d976c4e09762c2e.mp3
+ /voices/M5/5d976c4e09762c2e.mp3
+ /voices/F2/5d976c4e09762c2e.mp3
+ /voices/F4/0b17b3072ccfef9d.mp3
+ /voices/F5/de77220a43e01739.mp3
+ /voices/M3/acaf4784d07af0a7.mp3
+ /voices/M5/de77220a43e01739.mp3
+ /voices/F2/30cc3717ea007e21.mp3
+ /voices/F4/b24ac5af5e09d887.mp3
+ /voices/M2/0b17b3072ccfef9d.mp3
+ /voices/M2/acaf4784d07af0a7.mp3
+ /voices/M3/cffd604373480460.mp3
+ /voices/M3/f751d21b9b1ea7d3.mp3
+ /voices/F2/0b17b3072ccfef9d.mp3
+ /voices/F2/e7a8c4c74c54268b.mp3
+ /voices/F4/d3838249dc67a070.mp3
+ /voices/M1/b24ac5af5e09d887.mp3
+ /voices/M3/479a6af41d6a453e.mp3
+ /voices/M4/db636d3cda43e51e.mp3
+ /voices/F2/69e5598bcf60f48b.mp3
+ /voices/F4/30cc3717ea007e21.mp3
+ /voices/F5/615241215ce5ba54.mp3
+ /voices/M2/cb6afe5f38ddbbfa.mp3
+ /voices/M3/b24ac5af5e09d887.mp3
+ /voices/F2/60f6d2c6c5057ead.mp3
+ /voices/F3/3f5a1ae1e628ac72.mp3
+ /voices/F5/b24ac5af5e09d887.mp3
+ /voices/M1/3f5a1ae1e628ac72.mp3
+ /voices/M2/2289768c7fa184de.mp3
+ /voices/M2/e0e4fe4cdf3ebb43.mp3
+ /voices/M3/84318cff34460f82.mp3
+ /voices/M4/3f5a1ae1e628ac72.mp3
+ /voices/F1/0b17b3072ccfef9d.mp3
+ /voices/F2/8bb4309659e4e840.mp3
+ /voices/F2/cffd604373480460.mp3
+ /voices/F2/f0e483b61cbf029d.mp3
+ /voices/F4/af7c872d4608fcfd.mp3
+ /voices/F4/f751d21b9b1ea7d3.mp3
+ /voices/M1/69e5598bcf60f48b.mp3
+ /voices/M2/dda1113a9a44e7ee.mp3
   (truncating changed assets log, set `WRANGLER_LOG=debug` environment variable to see full diff)
Uploaded 702 of 2105 assets
Uploaded 1403 of 2105 assets
Uploaded 2105 of 2105 assets
✨ Success! Uploaded 2105 files (71622 already uploaded) (4.77 sec)

Total Upload: 18740.56 KiB / gzip: 6093.29 KiB
Worker Startup Time: 27 ms
Your Worker has access to the following bindings:
Binding                                                           Resource                  
env.EMAIL (unrestricted)                                          Send Email                
env.DB (lernkoko-db)                                              D1 Database               
env.AI                                                            AI                        
env.TEAM_DOMAIN ("https://throbbing-bread-1016.cloudfla...")      Environment Variable      
env.POLICY_AUD ("3cd3e8e441c3a316e36262af3a1bb856b8e59...")       Environment Variable      

Uploaded goligo (23.91 sec)
Deployed goligo triggers (0.75 sec)
  https://goligo.kooraycoskun.workers.dev
Current Version ID: d96f4bd6-0736-41c2-9f02-4ff1e47bccde
```
## 08-check.log
```
Adres: https://goligo.kooraycoskun.workers.dev
/ -> HTTP 308 https://goliqo.com/
/giris -> HTTP 308 https://goliqo.com/giris
/api/study -> HTTP 308 https://goliqo.com/api/study
/ev-esyalar -> HTTP 308 https://goliqo.com/ev-esyalar
Site adresi: https://goliqo.com
https://goliqo.com/ -> HTTP 200 
https://goliqo.com/giris -> HTTP 200 
https://goliqo.com/ev-esyalar -> HTTP 200 
https://www.goliqo.com/ -> HTTP 301 https://goliqo.com/
```
## 09-old-address.log
```
Eski adres: lernkoko -> https://goliqo.com

 ⛅️ wrangler 4.92.0 (update available 4.173.1)
──────────────────────────────────────────────
Total Upload: 3.44 KiB / gzip: 1.65 KiB
Your Worker has access to the following bindings:
Binding                          Resource                  
env.NEW_ORIGIN ("(hidden)")      Environment Variable      

Uploaded lernkoko (1.42 sec)
Deployed lernkoko triggers (0.76 sec)
  https://lernkoko.kooraycoskun.workers.dev
Current Version ID: 80a6b11a-5761-43d4-b9c0-c08c16e0c2c3
```

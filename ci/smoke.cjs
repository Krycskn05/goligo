// Goliqo duman testi: yerel geliştirme sunucusunu (http://localhost:5173)
// gerçek bir tarayıcıyla açar, ekran görüntüsü alır; üyelik akışını (üye ol, çıkış,
// giriş, Hesabım, ilerlemeyi sıfırlama, hesabı silme) yerel bir deneme hesabıyla dener ve kayıt API'sini
// yerel giriş taklidiyle (local_seedy) dener. Yalnızca yerel veritabanına yazar.
const { chromium, devices } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");

const BASE = "http://localhost:5173";
const OUT = path.join(process.env.LOGS || ".ci-out", "screens");
fs.mkdirSync(OUT, { recursive: true });

const results = [];
let failed = false;
function record(name, ok, detail) {
  results.push({ name, ok, detail });
  if (!ok) failed = true;
  console.log(`${ok ? "GECTI " : "HATA  "} ${name}${detail ? " — " + detail : ""}`);
}

async function visit(page, url, shot, errors) {
  errors.length = 0;
  const response = await page.goto(BASE + url, { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(OUT, shot), fullPage: false });
  const title = await page.title();
  const status = response ? response.status() : 0;
  const text = (await page.locator("body").innerText()).replace(/\s+/g, " ").slice(0, 160);
  const crashes = errors.filter((e) => e.startsWith("pageerror"));
  record(`Sayfa ${url}`, status === 200 && crashes.length === 0,
    `HTTP ${status}, baslik "${title}", hata ${errors.length}${errors.length ? " (" + errors.slice(0, 2).join(" | ") + ")" : ""}, metin: ${text}`);
}

// Uyelik akisi (yalniz yerel veritabani, her calismada yeni bir deneme hesabi):
// uye ol -> Hesabim -> cikis -> yanlis sifre -> giris -> hesabi sil.
async function memberFlow(browser) {
  const ctx = await browser.newContext({ ...devices["iPhone 13"], locale: "tr-TR" });
  const m = await ctx.newPage();
  const crashes = [];
  m.on("pageerror", (e) => crashes.push(e.message));
  const email = `deneme-${Date.now()}@example.test`;
  const password = "Koko-" + Math.random().toString(36).slice(2, 10) + "-9";
  const step = async (name, fn) => {
    try { const [ok, detail] = await fn(); record(name, !!ok, detail || ""); return !!ok; }
    catch (e) { record(name, false, String((e && e.message) || e).slice(0, 200)); return false; }
  };
  const go = (url) => m.goto(BASE + url, { waitUntil: "networkidle", timeout: 90000 });
  const errorText = async () => ((await m.locator(".lk-form-error").first().textContent({ timeout: 15000 })) || "").trim();
  await step("Uyelik: kosullar onaylanmadan hesap acilmiyor", async () => {
    await go("/uye-ol?return_to=%2Ffiiller");
    await m.fill('input[name="name"]', "Deneme Öğrenci");
    await m.fill('input[name="email"]', email);
    await m.fill('input[name="password"]', password);
    await m.screenshot({ path: path.join(OUT, "20-telefon-uye-ol.png") });
    await m.click('button[type="submit"]');
    const text = await errorText();
    return [/akzeptieren|kabul/.test(text) && new URL(m.url()).pathname === "/uye-ol", text];
  });
  const joined = await step("Uyelik: uye olunca istenen sayfaya donuluyor (/fiiller)", async () => {
    await m.check('input[name="accept"]');
    await Promise.all([m.waitForURL((u) => new URL(u).pathname === "/fiiller", { timeout: 30000 }), m.click('button[type="submit"]')]);
    await m.waitForTimeout(1500);
    await m.screenshot({ path: path.join(OUT, "21-telefon-uye-olduktan-sonra.png") });
    return [(await m.locator("[data-verb-workshop]").count()) === 1, m.url()];
  });
  if (!joined) { await ctx.close(); return; }
  await step("Uyelik: oturum cerezi HttpOnly ve SameSite=Lax", async () => {
    const c = (await ctx.cookies()).find((x) => x.name === "lk_session");
    return [!!c && c.httpOnly && c.sameSite === "Lax", c ? `httpOnly ${c.httpOnly}, sameSite ${c.sameSite}` : "cerez yok"];
  });
  await step("Uyelik: uye kendi kayitlarini okuyabiliyor", async () => {
    const r = await m.request.get(BASE + "/api/study");
    return [r.status() === 200, `HTTP ${r.status()}`];
  });
  await step("Uyelik: Hesabim sayfasi ad ve e-postayi gosteriyor", async () => {
    await go("/hesabim");
    await m.screenshot({ path: path.join(OUT, "22-telefon-hesabim.png"), fullPage: true });
    const shown = ((await m.locator("[data-account-email]").textContent()) || "").trim();
    const name = ((await m.locator("[data-account-name]").textContent()) || "").trim();
    return [shown === email && name === "Deneme Öğrenci", `${name} · ${shown}`];
  });
  await step("Uyelik: cikis yapinca tanitim sayfasi ve kayitlar kapali", async () => {
    await Promise.all([m.waitForURL((u) => new URL(u).pathname === "/", { timeout: 30000 }), m.click("[data-account-logout]")]);
    await m.waitForLoadState("networkidle");
    const landing = await m.locator("[data-landing]").count();
    const r = await m.request.get(BASE + "/api/study");
    const body = await r.json().catch(() => ({}));
    const closed = body.guest === true && (body.sessions || []).length === 0 && (body.reviews || []).length === 0;
    return [landing === 1 && closed, `tanitim ${landing}, kayitlar HTTP ${r.status()} misafir ${body.guest === true}`];
  });
  await step("Uyelik: yanlis sifreyle giris olmuyor", async () => {
    await go("/giris?return_to=%2Fhesabim");
    await m.fill('input[name="email"]', email.toUpperCase());
    await m.fill('input[name="password"]', password + "x");
    await m.click('button[type="submit"]');
    const text = await errorText();
    await m.screenshot({ path: path.join(OUT, "23-telefon-giris-hatasi.png") });
    return [/falsch|yanlış/.test(text) && new URL(m.url()).pathname === "/giris", text];
  });
  await step("Uyelik: dogru sifreyle giris yapinca istenen sayfaya donuluyor", async () => {
    await m.fill('input[name="password"]', password);
    await Promise.all([m.waitForURL((u) => new URL(u).pathname === "/hesabim", { timeout: 30000 }), m.click('button[type="submit"]')]);
    await m.waitForLoadState("networkidle");
    return [(await m.locator("[data-account]").count()) === 1, m.url()];
  });
  // İlerlememi sıfırla (3 Kasım 2026): hesap ve ayarlar kalır; testler, cevaplar ve bu cihazdaki ders ilerlemesi gider.
  await step("Uyelik: ilerleme sifirlaninca hesap ve ayarlar kaliyor, kayitlar ve ders ilerlemesi gidiyor", async () => {
    const headers = { origin: BASE, "content-type": "application/json" };
    const id = "kurulum-sifirla-" + Date.now();
    const start = await m.request.post(BASE + "/api/study", { headers, data: { action: "start", id, mode: "mixed", topic: "all", count: 1 } });
    await m.evaluate(() => { localStorage.setItem("lernkoko-l1a-scores", JSON.stringify({ alfabe: { right: 3, total: 3 } })); localStorage.setItem("lernkoko-tour-v1", "done"); });
    const before = ((await (await m.request.get(BASE + "/api/study")).json().catch(() => ({}))).sessions || []).length;
    await m.locator("[data-account-progress]").locator("xpath=ancestor::details").locator("summary").click();
    await m.check('[data-account-progress] input[name="confirm"]');
    await m.screenshot({ path: path.join(OUT, "24-telefon-ilerlemeyi-sifirla.png"), fullPage: true });
    await m.click('[data-account-progress] button[type="submit"]');
    const done = ((await m.locator("[data-account-progress] .lk-form-done").textContent({ timeout: 15000 })) || "").trim();
    const after = ((await (await m.request.get(BASE + "/api/study")).json().catch(() => ({}))).sessions || []).length;
    const local = await m.evaluate(() => ({ scores: localStorage.getItem("lernkoko-l1a-scores"), tour: localStorage.getItem("lernkoko-tour-v1") }));
    const me = await (await m.request.get(BASE + "/api/auth")).json().catch(() => ({}));
    const ok = start.status() === 201 && before >= 1 && after === 0 && !!done && local.scores === null && local.tour === "done" && me.member && me.member.email === email;
    return [ok, `test ${before} → ${after}, ders puani ${local.scores === null ? "silindi" : "kaldi"}, tur ${local.tour}, hesap ${me.member ? "acik" : "yok"} · ${done}`];
  });
  await step("Uyelik: hesap silinince kayitlar gidiyor ve giris artik olmuyor", async () => {
    await m.locator("[data-account-delete]").locator("xpath=ancestor::details").locator("summary").click();
    await m.fill('[data-account-delete] input[name="current"]', password);
    await m.check('[data-account-delete] input[name="confirm"]');
    await m.screenshot({ path: path.join(OUT, "24-telefon-hesabi-sil.png"), fullPage: true });
    await Promise.all([m.waitForURL((u) => new URL(u).pathname === "/", { timeout: 30000 }), m.click('[data-account-delete] button[type="submit"]')]);
    const r = await m.request.post(BASE + "/api/auth", { headers: { origin: BASE, "content-type": "application/json" }, data: { action: "login", email, password } });
    return [r.status() === 401, `silindikten sonra giris HTTP ${r.status()}`];
  });
  record("Uyelik sayfalarinda betik hatasi yok", crashes.length === 0, crashes.slice(0, 2).join(" | "));
  await ctx.close();
}

// Site dili (ogrenci istedi, 22 Ekim 2026): ilk girişte telefonun ya da bilgisayarin dili (sitede varsa), yoksa Almanca;
// herkes uye olmadan site dilini degistirebilir, secilen dil cerezde kalir; yasal sayfalar da her dilde.
async function languageFlow(browser) {
  const ctx = await browser.newContext({ ...devices["iPhone 13"], locale: "tr-TR" });
  const page = await ctx.newPage();
  const info = () => page.evaluate(() => ({ lang: document.querySelector(".lk-public")?.getAttribute("lang"), dir: document.querySelector(".lk-public")?.getAttribute("dir"), h1: document.querySelector("h1")?.textContent?.trim(), note: !!document.querySelector("[data-legal-translation]") }));
  const choose = async (language) => {
    await Promise.all([page.waitForEvent("framenavigated"), page.selectOption("[data-public-language] select", language)]);
    await page.waitForLoadState("networkidle");
  };
  try {
    for (const [url, h1] of [["/", null], ["/giris", "Giriş yap"], ["/uye-ol", "Ücretsiz üye ol"]]) {
      await page.goto(BASE + url, { waitUntil: "networkidle", timeout: 90000 });
      const shown = await info();
      record(`Dil: ${url} Turkce telefonda Turkce aciliyor`, shown.lang === "tr" && (!h1 || shown.h1 === h1), JSON.stringify(shown));
    }
    await page.screenshot({ path: path.join(OUT, "30-dil-uye-ol-telefon-dili.png") });
    {
      // Sitede olmayan bir telefon dili (Isvecce): Almanca.
      const other = await browser.newContext({ ...devices["iPhone 13"], locale: "sv-SE" });
      const sv = await other.newPage();
      await sv.goto(BASE + "/uye-ol", { waitUntil: "networkidle", timeout: 90000 });
      const shown = await sv.evaluate(() => ({ lang: document.querySelector(".lk-public")?.getAttribute("lang"), h1: document.querySelector("h1")?.textContent?.trim() }));
      record("Dil: sitede olmayan telefon dilinde (Isvecce) Almanca aciliyor", shown.lang === "de" && shown.h1 === "Kostenlos registrieren", JSON.stringify(shown));
      await other.close();
    }
    // Dil paketinden okunan bir dil (Rusca): sunucu paketi yukleyip sayfayi o dilde yaziyor (Ingilizceye dusmuyor).
    await choose("ru");
    const ru = await info();
    record("Dil: dil paketi olan bir dil (Rusca) sunucuda da dogru", ru.lang === "ru" && ru.h1 === "Зарегистрироваться бесплатно", JSON.stringify(ru));
    await choose("ar");
    const ar = await info();
    const cookie = (await ctx.cookies()).find((c) => c.name === "goligo-dil");
    await page.screenshot({ path: path.join(OUT, "31-dil-arapca-secildi.png") });
    record("Dil: uye olmadan Arapca secilebiliyor (sagdan sola, cerezde kaliyor)", ar.lang === "ar" && ar.dir === "rtl" && cookie?.value === "ar", `${JSON.stringify(ar)}, cerez ${cookie?.value}`);
    await page.goto(BASE + "/gizlilik", { waitUntil: "networkidle", timeout: 90000 });
    const privacy = await info();
    record("Dil: secilen dil gizlilik metninde de (ceviri notuyla)", privacy.lang === "ar" && privacy.note, JSON.stringify(privacy));
    await choose("tr");
    const tr = await info();
    await page.screenshot({ path: path.join(OUT, "32-dil-turkce-gizlilik.png") });
    record("Dil: Turkce asil metin, ceviri notu yok", tr.lang === "tr" && !tr.note, JSON.stringify(tr));
    // Sifremi unuttum (ogrenci istedi): giris sayfasindaki form; kayitli olmayan adres de ayni cevabi alir (e-posta gitmez).
    await page.goto(BASE + "/giris", { waitUntil: "networkidle", timeout: 90000 });
    await page.locator("[data-forgot] summary").click();
    await page.fill('[data-forgot-form] input[name="email"]', `kimse-yok-${Date.now()}@example.com`);
    await page.click('[data-forgot-form] button[type="submit"]');
    const sent = await page.locator("[data-forgot-sent]").textContent({ timeout: 15000 }).catch(() => "");
    await page.screenshot({ path: path.join(OUT, "33-sifremi-unuttum.png") });
    record("Sifremi unuttum: form calisiyor, cevap sayfanin dilinde", /bağlantı/.test(sent || ""), (sent || "").slice(0, 120));
    await page.goto(BASE + "/sifre-yenile?anahtar=bozuk", { waitUntil: "networkidle", timeout: 90000 });
    const dead = await page.locator("[data-reset-page] .lk-form-error").textContent().catch(() => "");
    const robots = await page.locator('meta[name="robots"]').getAttribute("content").catch(() => "");
    record("Sifre yenileme: bozuk baglanti acikca soyleniyor, sayfa aramada cikmiyor", /geçersiz/.test(dead || "") && /noindex/.test(robots || ""), `${(dead || "").slice(0, 80)} · ${robots}`);
    // Uye olmadan tadimlik (ogrenci istedi): her bolumun ilk kismi acik, gerisi kilitli; hicbir sey kaydedilmez.
    await page.goto(BASE + "/fiiller", { waitUntil: "networkidle", timeout: 90000 });
    const verbs = { banner: await page.locator("[data-guest-banner]").count(), open: await page.locator("[data-verb-island-go]").count(), locked: await page.locator("[data-guest-locked]").count() };
    await page.locator("[data-verb-island-go]").first().click();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(OUT, "34-uyesiz-fiiller.png") });
    // 4 Kasim 2026: harita 6 konu; ogrenci arkadaslarina gonderiyor, uyesiz de 6 konunun hepsi acik (kilit yok).
    record("Uyesiz: Fiil Atolyesi'nin 6 konusu da acik", verbs.banner === 1 && verbs.open === 6 && verbs.locked === 0, JSON.stringify(verbs));
    await page.goto(BASE + "/ev-esyalar", { waitUntil: "networkidle", timeout: 90000 });
    const vault = { banner: await page.locator("[data-guest-banner]").count(), open: await page.locator('[data-vault-category]:not(.guest-locked)').count() };
    record("Uyesiz: Nesne Kasasi'nda ilk grup acik", vault.banner === 1 && vault.open === 1, JSON.stringify(vault));
    const locked = await page.request.post(BASE + "/api/study", { headers: { origin: BASE, "content-type": "application/json" }, data: { action: "start", id: "smoke-guest-0000001", mode: "visual", topic: "objects-kitchen", count: 1, onlyIds: ["obj-picture-herd"] } });
    const snap = await (await page.request.get(BASE + "/api/study?stats=1&tz=0")).json().catch(() => ({}));
    record("Uyesiz: kilitli kisim acilmiyor, kayit tutulmuyor", locked.status() === 401 && snap.guest === true && (snap.sessions || []).length === 0, `baslat HTTP ${locked.status()}, guest ${snap.guest}`);
  } catch (e) { record("Dil kontrolu", false, String((e && e.message) || e).slice(0, 200)); }
  await ctx.close();
}

(async () => {
  const browser = await chromium.launch();
  // 30 Ekim 2026: Ubuntu 26.04 makinesinde "networkidle" hic gelmedi (sunucuya baska istek gitmedigi halde 90 sn bekledi).
  // Sayfa "load" ile acilir, sonra en fazla 15 sn ag sessizligi beklenir; gelmezse test devam eder.
  const newContext = browser.newContext.bind(browser);
  browser.newContext = async (...args) => {
    const ctx = await newContext(...args);
    // Disaridaki adresler (Google yazi tipleri) beklenmez: takilirsa sayfanin "load" olayi da gelmez.
    await ctx.route((url) => !/^https?:\/\/(localhost|127\.0\.0\.1)(:|\/)/.test(url.toString()), (route) => route.abort());
    const newPage = ctx.newPage.bind(ctx);
    ctx.newPage = async () => {
      const p = await newPage();
      const settle = p.waitForLoadState.bind(p);
      p.waitForLoadState = (state, opts = {}) => state === "networkidle"
        ? settle("load", opts).then(() => settle("networkidle", { timeout: 15000 })).catch(() => {})
        : settle(state, opts);
      const goto = p.goto.bind(p);
      p.goto = async (url, opts = {}) => {
        if (opts.waitUntil !== "networkidle") return goto(url, opts);
        const response = await goto(url, { ...opts, waitUntil: "load" });
        await p.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
        return response;
      };
      return p;
    };
    return ctx;
  };
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: "tr-TR" });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  // A file that cannot be loaded is reported with its address. The natural voices (/voices) are added only when the
  // site is published, so here they are missing on purpose; 401 from the study API is expected before signing in.
  page.on("console", (m) => { if (m.type() === "error" && !m.text().startsWith("Failed to load resource")) errors.push("console: " + m.text()); });
  page.on("response", (r) => { const u = r.url(); if (r.status() >= 400 && !u.includes("/voices/") && !(r.status() === 401 && u.includes("/api/"))) errors.push(`yuklenemedi ${r.status()}: ${u.replace(BASE, "")}`); });

  // Girissiz ziyaretci: tanitim sayfasini ve yasal sayfalari gorur; ders sayfalari tadimlik olarak acilir (ogrenci istedi,
  // 21 Ekim 2026: her bolumun ilk kismi acik, ust kisimda "uye olmadan deniyorsun" notu); Hesabim giris ister.
  await visit(page, "/", "01-tanitim.png", errors);
  record("Girissiz ana sayfada tanitim ve uye ol dugmesi var",
    (await page.locator("[data-landing]").count()) === 1 && (await page.locator("[data-landing-register]").count()) === 1, "");
  for (const target of ["/ev-esyalar", "/fiiller", "/a1-1/willkommen", "/a1-sinavi"]) {
    await page.goto(BASE + target, { waitUntil: "networkidle", timeout: 90000 });
    const at = new URL(page.url());
    const banner = await page.locator("[data-guest-banner]").count();
    record(`Girissiz ${target} tadimlik olarak aciliyor`, at.pathname === target && banner === 1, `${page.url()} · not ${banner}`);
  }
  // Unitelerden yalnizca Lektion 1 acik (ogrenci istedi, 3 Kasim 2026); digerleri giris ister.
  for (const target of ["/a1-1/berufe", "/a1-1/familie", "/a1-1/alltag-und-freizeit", "/a2-1/unser-neuer-kurs", "/a1-2/ev-ve-yasam", "/a1-2/ausbildung", "/a1-2/wege-in-der-stadt"]) {
    await page.goto(BASE + target, { waitUntil: "networkidle", timeout: 90000 });
    const at = new URL(page.url());
    record(`Girissiz ${target} giris sayfasina yonleniyor`, at.pathname === "/giris" && at.searchParams.get("return_to") === target, page.url());
  }
  {
    await page.goto(BASE + "/hesabim", { waitUntil: "networkidle", timeout: 90000 });
    const at = new URL(page.url());
    record("Girissiz /hesabim giris sayfasina yonleniyor", at.pathname === "/giris" && at.searchParams.get("return_to") === "/hesabim", page.url());
  }
  await visit(page, "/giris", "01b-giris.png", errors);
  await visit(page, "/uye-ol", "01c-uye-ol.png", errors);
  await visit(page, "/gizlilik", "01d-gizlilik.png", errors);
  await visit(page, "/kullanim-kosullari", "01e-kullanim-kosullari.png", errors);
  await visit(page, "/impressum", "01f-impressum.png", errors);
  // Resimler ve sesler tarayicida bir sure saklanir (public/_headers): bilgi olarak kaydedilir, yayini durdurmaz.
  {
    const picture = await page.request.get(BASE + "/objects/toon/koerper-arm.webp");
    const cache = picture.headers()["cache-control"] || "(yok)";
    record("Resimler onbellekte tutuluyor (public/_headers)", picture.status() === 200, "cache-control: " + cache + (/max-age=\d{4,}/.test(cache) ? "" : " — basliklar uygulanmamis olabilir"));
  }
  record("Impressum acik, Almanca ve altbilgide baglantisi var", (await page.locator("[data-impressum]").count()) === 1 && /Angaben gemäß/.test((await page.locator("[data-impressum]").textContent()) || "") && (await page.locator("[data-footer-impressum]").count()) === 1, "");

  // Girissiz kayit istegi: bos misafir cevabi (kimsenin kaydi yok); yazma istekleri (not, yildiz) 401.
  const guestAnswer = async (response) => { const body = await response.json().catch(() => ({})); return { status: response.status(), guest: body.guest === true, empty: (body.reviews || []).length === 0 && (body.sessions || []).length === 0 && Object.keys(body.notes || {}).length === 0 }; };
  const anon = await guestAnswer(await page.request.get(BASE + "/api/study"));
  const note = await page.request.post(BASE + "/api/study", { headers: { origin: BASE, "content-type": "application/json" }, data: { action: "note", key: "tour", value: "done" } });
  record("Girissiz kayit istegi bos misafir cevabi aliyor, yazma 401", anon.status === 200 && anon.guest && anon.empty && note.status() === 401, `${JSON.stringify(anon)}, not HTTP ${note.status()}`);
  const spoofed = await guestAnswer(await page.request.get(BASE + "/api/study", { headers: { "oai-authenticated-user-id": "local_seedy", "oai-authenticated-user-email": "seedy@sites.test" } }));
  record("Sahte kimlik basligi ise yaramiyor (yine misafir)", spoofed.status === 200 && spoofed.guest && spoofed.empty, JSON.stringify(spoofed));

  await memberFlow(browser);
  await languageFlow(browser);

  await page.goto(BASE + "/signin-with-chatgpt?return_to=%2Fev-esyalar", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(OUT, "04-yerel-giris-sonrasi.png") });
  record("Yerel giris taklidi", new URL(page.url()).pathname === "/ev-esyalar", `son adres ${page.url()}`);
  await visit(page, "/ev-esyalar", "02-nesne-kasasi.png", errors);
  // Ders kelimeleri (9 Kasim 2026): Lektion 1-5 kartlari, hicbirinde Yazarak Pekistir yok; diger kategorilerde uc mod duruyor.
  {
    const lessons = { cards: await page.locator("[data-vault-section='lessons'] [data-vault-category]").count(), modes: await page.locator("[data-vault-section='lessons'] .practice-mode-button").count(), write: await page.locator("[data-vault-section='lessons'] .practice-mode-button.write").count(), houseWrite: await page.locator("[data-vault-category='objects-house'] .practice-mode-button.write").count() };
    record("Nesne Kasasi: Ders kelimeleri 5 kart, Yazarak Pekistir yok", lessons.cards === 5 && lessons.modes === 10 && lessons.write === 0 && lessons.houseWrite === 1, JSON.stringify(lessons));
  }
  await visit(page, "/a1-2/ev-ve-yasam", "03-ev-ve-yasam.png", errors);
  // Lektion 1 (25 October 2026): the entry is a notebook like Lektion 11/12 (Teil A–D); Teil A opens on its cover, a step opens from its address.
  await visit(page, "/a1-1/willkommen", "03b-lektion-1.png", errors);
  record("Lektion 1: defter girisi (Teil A-D acik)", (await page.locator(".l1a-book .lb-toc-row button.lb-toc-open").count()) === 4 && (await page.locator(".l1a-book .l1a-soon").count()) === 0, "");
  await page.locator("[data-l1a-part='a'] button.lb-toc-open").click();
  await page.waitForTimeout(600);
  record("Lektion 1A: kapak, 21 adim, uc sekme (Konus simdilik kapali)", (await page.locator("[data-l1a-step='kapak']").count()) === 1 && /1\/21/.test((await page.locator(".l1a-where").textContent()) || "") && (await page.locator("#l1a-tabs .l12-step").count()) === 3, (await page.locator(".l1a-where").textContent()) || "");
  // Teil B (25 October 2026): a step opens from its address; the alphabet has 30 letters.
  await page.goto(BASE + "/a1-1/willkommen?teil=b&adim=alfabe", { waitUntil: "networkidle", timeout: 90000 });
  record("Lektion 1B: alfabe adimi aciliyor (30 harf)", (await page.locator("[data-l1a-step='alfabe'][data-l1a-teil='b']").count()) === 1 && (await page.locator(".l1a-letter").count()) === 30, (await page.locator(".l1a-where").textContent()) || "");
  // Teil C (25 October 2026): "Wie geht's?" shows six moods to listen to.
  await page.goto(BASE + "/a1-1/willkommen?teil=c&adim=befinden", { waitUntil: "networkidle", timeout: 90000 });
  record("Lektion 1C: Wie geht's adimi aciliyor (6 duygu)", (await page.locator("[data-l1a-step='befinden'][data-l1a-teil='c']").count()) === 1 && (await page.locator(".l1a-mood").count()) === 6, (await page.locator(".l1a-where").textContent()) || "");
  // Teil D (25 October 2026): the comic has four panels.
  await page.goto(BASE + "/a1-1/willkommen?teil=d&adim=cizgi-roman", { waitUntil: "networkidle", timeout: 90000 });
  record("Lektion 1D: cizgi roman adimi aciliyor (4 kare)", (await page.locator("[data-l1a-step='cizgi-roman'][data-l1a-teil='d']").count()) === 1 && (await page.locator(".l1a-panel").count()) === 4, (await page.locator(".l1a-where").textContent()) || "");
  // The page must not draw itself again and again while idle (25 October 2026: an effect loop re-rendered it ~380 times a second).
  {
    const reads = await page.evaluate(async () => { let n = 0; const original = Storage.prototype.getItem; Storage.prototype.getItem = function (key) { if (String(key).startsWith("lernkoko-l1")) n++; return original.call(this, key); }; await new Promise((resolve) => setTimeout(resolve, 1000)); Storage.prototype.getItem = original; return n; });
    record("Lektion 1: sayfa bostayken kendini yeniden cizmiyor", reads < 20, reads + " okuma / saniye");
  }
  await page.goto(BASE + "/a1-1/willkommen?adim=diyalog", { waitUntil: "networkidle", timeout: 90000 });
  record("Lektion 1A: adim adresi aciliyor (diyalog, 6 satir, dinle dugmeleri)", (await page.locator("[data-l1a-step='diyalog'] .l1a-line").count()) === 6 && (await page.locator("[data-l1a-step='diyalog'] .l12-say").count()) === 6, "");
  // Lektion 15 „Wege in der Stadt“ (30 October 2026): a notebook like Lektion 1 (Teil A open, B–D coming); Teil A has 24 steps.
  await visit(page, "/a1-2/wege-in-der-stadt", "03c-lektion-15.png", errors);
  record("Lektion 15: defter girisi (Teil A acik, B-D yakinda)", (await page.locator(".l15-book .lb-toc-row button.lb-toc-open").count()) === 1 && (await page.locator(".l15-book .l1a-soon").count()) === 3, "");
  await page.locator("[data-l15-part='a'] button.lb-toc-open").click();
  await page.waitForTimeout(600);
  record("Lektion 15A: kapak, 24 adim, uc sekme (Konus simdilik kapali)", (await page.locator("[data-l15-step='kapak']").count()) === 1 && /1\/24/.test((await page.locator(".l1a-where").textContent()) || "") && (await page.locator("#l1a-tabs .l12-step").count()) === 3, (await page.locator(".l1a-where").textContent()) || "");
  await page.goto(BASE + "/a1-2/wege-in-der-stadt?adim=diyalog-amt", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(OUT, "03d-lektion-15a-diyalog.png"), fullPage: true });
  record("Lektion 15A: diyalog adimi aciliyor (pano, 15 satir, dinle dugmeleri)", (await page.locator("[data-l15-step='diyalog-amt'] .l15-board").count()) === 1 && (await page.locator("[data-l15-step='diyalog-amt'] .l1a-line").count()) === 15 && (await page.locator("[data-l15-step='diyalog-amt'] .l1a-line .l12-say").count()) === 15, "");
  // Konus (yapay zeka) simdilik kapali (2 Kasim 2026). Alistirmalar sirayla: test, alistirmalar bitmeden kilitli; sonra aciliyor.
  await page.goto(BASE + "/a1-2/wege-in-der-stadt?adim=test", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(600);
  record("Lektion 15A: alistirmalar bitmeden test kilitli", (await page.locator("[data-l15-step='test'] .l1a-locked").count()) === 1, "");
  await page.evaluate(() => { const key = "lernkoko-l15a-scores"; let scores = {}; try { scores = JSON.parse(localStorage.getItem(key) || "{}") || {}; } catch {}
    for (const id of ["eslestir", "kelime-kur", "wohin", "katlar-yaz", "pano", "rami", "einen-eine", "dinle", "ach-ich", "sirala", "rollenspiel"]) if (!scores[id]) scores[id] = { right: 1, total: 1 };
    localStorage.setItem(key, JSON.stringify(scores)); });
  // Ozel harfler (30 Ekim 2026): Almanca kutuya dokununca altta a o u ss satiri cikar, dokunulan harf kutuya yazilir.
  await page.goto(BASE + "/a1-2/wege-in-der-stadt?adim=katlar-yaz", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(600);
  await page.locator("[data-l15-step='katlar-yaz'] .l15-floor-field input").first().click({ timeout: 5000 }).catch(() => {});await page.waitForTimeout(300);
  await page.locator(".letter-bar button[data-letter='ß']").click({ timeout: 5000 }).catch(() => {});
  record("Ozel harf satiri: Almanca kutuda cikiyor, harfi yaziyor", (await page.locator(".letter-bar button").count()) === 7 && /ß$/.test(await page.locator("[data-l15-step='katlar-yaz'] .l15-floor-field input").first().inputValue().catch(() => "")), "");
  await page.goto(BASE + "/a1-2/wege-in-der-stadt?adim=katlar", { waitUntil: "networkidle", timeout: 90000 });
  record("Lektion 15A: katlar adimi aciliyor (bina, 7 kat ve cati)", (await page.locator("[data-l15-step='katlar'] .l15-house .l15-floor").count()) === 8, "");
  await page.goto(BASE + "/a1-2/wege-in-der-stadt?adim=wohin", { waitUntil: "networkidle", timeout: 90000 });
  {
    // Kelime kutusu bosluga dokununca altinda aciliyor (30 Ekim 2026), acilir liste yok.
    const gaps = page.locator("[data-l15-step='wohin'] .l1a-choice-slot");
    const pick = async (n, word) => { await gaps.nth(n).click({ timeout: 5000 }); await page.locator("[data-l15-step='wohin'] .l1a-choice-menu button.l1a-choice-word", { hasText: new RegExp("^" + word + "$") }).first().click({ timeout: 5000 }); };
    await pick(0, "Sie").catch(() => {}); await pick(1, "zur").catch(() => {});
    record("Lektion 15A: secimler hemen kontrol ediliyor (yesil / kirmizi)", (await gaps.count()) === 21 && (await page.locator("[data-l15-step='wohin'] .l1a-choice-slot.ok").count()) === 1 && (await page.locator("[data-l15-step='wohin'] .l1a-choice-slot.bad").count()) === 1 && (await page.locator("[data-l15-step='wohin'] select").count()) === 0, "");
  }
  {
    const mobile = await browser.newContext({ ...devices["iPhone 13"], locale: "tr-TR" });
    const phone = await mobile.newPage();
    await phone.goto(BASE + "/a1-2/wege-in-der-stadt?adim=rami", { waitUntil: "networkidle", timeout: 90000 });
    await phone.waitForTimeout(1200);
    await phone.screenshot({ path: path.join(OUT, "03e-telefon-lektion-15a.png"), fullPage: true });
    const wide = await phone.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    record("Lektion 15A telefonda yana tasmiyor", wide <= 1, wide + " px");
    await mobile.close();
  }
  // Lektion 2 „Berufe“ (2 Kasim 2026): Lektion 15 gibi bir defter, Teil A-D acik; her bolum Test, Konus (yapay zekasiz) ve Bitti ile biter.
  await visit(page, "/a1-1/berufe", "03e-lektion-2.png", errors);
  record("Lektion 2: defter girisi (Teil A-D acik)", (await page.locator(".l2-book .lb-toc-row button.lb-toc-open").count()) === 4 && (await page.locator(".l2-book .l1a-soon").count()) === 0, "");
  await page.locator("[data-l2-part='a'] button.lb-toc-open").click();
  await page.waitForTimeout(600);
  record("Lektion 2A: kapak, 19 adim, dort sekme (Konus dahil)", (await page.locator("[data-l2-step='kapak']").count()) === 1 && /1\/19/.test((await page.locator(".l1a-where").textContent()) || "") && (await page.locator("#l1a-tabs .l12-step").count()) === 4, (await page.locator(".l1a-where").textContent()) || "");
  await page.goto(BASE + "/a1-1/berufe?adim=meslekler", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(OUT, "03f-lektion-2a-meslekler.png"), fullPage: true });
  record("Lektion 2A: meslek kartlari (15 resim, her biri iki satir)", (await page.locator("[data-l2-step='meslekler'] .l2-job").count()) === 15 && (await page.locator("[data-l2-step='meslekler'] .l2-forms li").count()) === 30, "");
  // Lektion 2B „Wer ist das?“ (2 Kasim 2026): Teil B ayni defterde, 19 adim; resimli "kim ne yapiyor" kartlari.
  await page.goto(BASE + "/a1-1/berufe?teil=b&adim=ne-yapiyor", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(OUT, "03g-lektion-2b.png"), fullPage: true });
  record("Lektion 2B: Teil B aciliyor (6 resimli kart)", (await page.locator("[data-l2-teil='b'][data-l2-step='ne-yapiyor'] .l2-job").count()) === 6, "");
  // Lektion 2C „Wir brauchen Hilfe.“: 0-20 sayilari (dokununca okunur) ve parmakla sayma resimleri.
  await page.goto(BASE + "/a1-1/berufe?teil=c&adim=sayilar", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(OUT, "03h-lektion-2c.png"), fullPage: true });
  record("Lektion 2C: 21 sayi ve iki el resmi", (await page.locator("[data-l2-teil='c'][data-l2-step='sayilar'] .l2-num").count()) === 21 && (await page.locator("[data-l2-step='sayilar'] .l2-hands img").count()) === 2, "");
  // Lektion 2D „Ich verstehe das nicht.“: Rami'nin Personalformular karti; Alles klar? sekmesi.
  await page.goto(BASE + "/a1-1/berufe?teil=d&adim=personalformular", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(OUT, "03i-lektion-2d.png"), fullPage: true });
  record("Lektion 2D: Rami'nin formu (7 satir) ve dort sekme", (await page.locator("[data-l2-teil='d'] .l2-card dl > div").count()) === 7 && (await page.locator("#l1a-tabs .l12-step").count()) === 4, "");
  await page.goto(BASE + "/konular?level=A1.2", { waitUntil: "networkidle", timeout: 90000 });
  record("Uniteler: Lektion 15 karti Lektion 15A'ya aciliyor", (await page.locator("[data-unit='book-15'] a.housing-open[href='/a1-2/wege-in-der-stadt']").count()) === 1, "");
  await page.goto(BASE + "/konular?level=A1.1", { waitUntil: "networkidle", timeout: 90000 });
  record("Uniteler: Lektion 1 karti Lektion 1A'ya acliyor", (await page.locator("[data-unit='book-01'] a.housing-open[href='/a1-1/willkommen']").count()) === 1, "");
  record("Uniteler: Lektion 2 karti Lektion 2'ye aciliyor", (await page.locator("[data-unit='book-02'] a.housing-open[href='/a1-1/berufe']").count()) === 1, "");
  record("Uniteler: Lektion 4 karti Lektion 4'e aciliyor", (await page.locator("[data-unit='book-04'] a.housing-open[href='/a1-1/familie']").count()) === 1, "");
  record("Uniteler: Lektion 5 karti Lektion 5'e aciliyor", (await page.locator("[data-unit='book-05'] a.housing-open[href='/a1-1/alltag-und-freizeit']").count()) === 1, "");
  // Lektion 4 „Familie“ (8 Kasim 2026): Lektion 3 gibi veriden cizilen bir defter, Teil A-D acik.
  await visit(page, "/a1-1/familie", "03j-lektion-4.png", errors);
  record("Lektion 4: defter girisi (Teil A-D acik)", (await page.locator(".l4-book .lb-toc-row button.lb-toc-open").count()) === 4, "");
  await page.goto(BASE + "/a1-1/familie?adim=aile", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(800);
  record("Lektion 4A: aile kartlari (18 kart) ve dort sekme", (await page.locator("[data-l4-step='aile'] .l2-job").count()) === 18 && (await page.locator("#l1a-tabs .l12-step").count()) === 4, "");
  // Lektion 5 „Alltag und Freizeit“ (8 Kasim 2026): Lektion 4 gibi veriden cizilen bir defter, Teil A-D acik.
  await visit(page, "/a1-1/alltag-und-freizeit", "03k-lektion-5.png", errors);
  record("Lektion 5: defter girisi (Teil A-D acik)", (await page.locator(".l5-book .lb-toc-row button.lb-toc-open").count()) === 4, "");
  await page.goto(BASE + "/a1-1/alltag-und-freizeit?adim=gunluk", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(800);
  record("Lektion 5A: gunluk isler kartlari (16 kart) ve dort sekme", (await page.locator("[data-l5-step='gunluk'] .l2-job").count()) === 16 && (await page.locator("#l1a-tabs .l12-step").count()) === 4, "");
  // A2.1 · Lektion 1 „Unser neuer Kurs“ (7 Aralik 2026): A2.1 sekmesi, Lektion 5 gibi veriden cizilen bir defter, Teil A–D acik.
  await page.goto(BASE + "/konular?level=A2.1", { waitUntil: "networkidle", timeout: 90000 });
  record("Uniteler: A2.1 Lektion 1 karti aciliyor", (await page.locator("[data-unit='a21-01'] a.housing-open[href='/a2-1/unser-neuer-kurs']").count()) === 1, "");
  await visit(page, "/a2-1/unser-neuer-kurs", "03m-a21-lektion-1.png", errors);
  record("A2.1 Lektion 1: defter girisi (Teil A–D acik)", (await page.locator(".l5-book .lb-toc-row button.lb-toc-open").count()) === 4, "");
  await page.goto(BASE + "/a2-1/unser-neuer-kurs?adim=karten", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(800);
  record("A2.1 Lektion 1A: kelime kartlari (12 kart) ve dort sekme", (await page.locator("[data-l5-step='karten'] .l2-job").count()) === 12 && (await page.locator("#l1a-tabs .l12-step").count()) === 4, "");
  for (const [teil, cards] of [["b", 9], ["c", 10], ["d", 8]]) {
    await page.goto(BASE + "/a2-1/unser-neuer-kurs?teil=" + teil + "&adim=karten", { waitUntil: "networkidle", timeout: 90000 });
    await page.waitForTimeout(800);
    record("A2.1 Lektion 1" + teil.toUpperCase() + ": resimli kelime kartlari (" + cards + " kart)", (await page.locator("[data-l5-step='karten'] .l2-job").count()) === cards && (await page.locator("[data-l5-step='karten'] .l2-job img").count()) === cards, "");
  }
  // Gunluk tekrar (11 Aralik 2026): menude kendi baglantisi, gunler en yenisi ustte (takvim yapragi), bir gunun notlari defter sayfasi ve dort sekme.
  await visit(page, "/gunluk-tekrar", "03n-gunluk-tekrar.png", errors);
  record("Gunluk tekrar: 3 gun (en yenisi ustte), takvim yapraklari ve menu baglantisi",
    (await page.locator(".tk-days .lb-toc-row button.lb-toc-open").count()) === 3 && (await page.locator(".tk-days .lb-toc-row").first().getAttribute("data-tk-day")) === "2026-12-11" && (await page.locator(".tk-days .tk-cal").count()) === 3 && (await page.locator("[data-menu-review][aria-current='page']").count()) >= 1, "");
  await page.goto(BASE + "/gunluk-tekrar?gun=2026-12-11&adim=formel", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(OUT, "03o-gunluk-tekrar-notlar.png"), fullPage: false });
  record("Gunluk tekrar 11.12.: notlar defter sayfasinda, dort sekme", (await page.locator("[data-tk-step='formel'] .k21-note").count()) === 1 && (await page.locator("#l1a-tabs .l12-step").count()) === 4, "");
  await page.goto(BASE + "/gunluk-tekrar?gun=2026-12-09&adim=ordinal", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(800);
  record("Gunluk tekrar 09.12.: Alistirma 1 (sira sayisi, uc secenek)", (await page.locator("[data-tk-step='ordinal'] .l1a-opt").count()) === 3, "");
  // A1 sinavi (9 Kasim 2026; Schreiben 11 Kasim 2026): 10 sinav, her birinde Hören, Lesen ve Schreiben kagidi; kagit Teil 1 ile aciliyor.
  await visit(page, "/a1-sinavi", "03l-a1-sinavi.png", errors);
  record("A1 sinavi: 10 sinav, 30 kagit (Hören + Lesen + Schreiben) acik",
    (await page.locator("[data-x1-exam]").count()) === 10 && (await page.locator("a.x1-open").count()) === 30 && (await page.locator("[data-x1-module][data-ready='0']").count()) === 0 && (await page.locator("[data-menu-exam][aria-current='page']").count()) === 1, "");
  await page.goto(BASE + "/a1-sinavi?sinav=1&bolum=hoeren", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(800);
  await page.locator("[data-x1-start]").click();
  await page.waitForTimeout(800);
  record("A1 sinavi 1 Hören: kagit aciliyor (Teil 1: ornek + 6 soru, 7 dinle dugmesi, isaretlenebilir a/b/c kutulari)",
    (await page.locator("[data-x1-teil='1'] [data-x1-item]").count()) === 7 && (await page.locator("[data-x1-play]").count()) === 7 && (await page.locator(".x1-opt:not([disabled])").count()) === 18, "");
  await page.goto(BASE + "/a1-sinavi?sinav=1", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(800);
  await page.locator("[data-x1-start]").click();
  await page.waitForTimeout(800);
  record("A1 sinavi 1 Lesen: kagit aciliyor (Teil 1: ornek + 5 soru, e-posta penceresi, isaretlenebilir kutular)",
    (await page.locator("[data-x1-teil='1'] [data-x1-item]").count()) === 6 && (await page.locator(".x1-mail").count()) === 1 && (await page.locator(".x1-box:not([disabled])").count()) === 10, "");
  // A1 sinavi – Schreiben (11 Kasim 2026): yazarak doldurulan form (5 bosluk) ve serbest yazilan kisa mesaj; 1. sinavin kagidi aciliyor.
  await page.goto(BASE + "/a1-sinavi?sinav=1&bolum=schreiben", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(800);
  await page.locator("[data-x1-start]").click();
  await page.waitForTimeout(800);
  record("A1 sinavi 1 Schreiben: kagit aciliyor (Teil 1: form, yazilacak 5 bosluk; secenek yok; 2 Teil)",
    (await page.locator("[data-x1-teil='1'] [data-x1-item]").count()) === 5 && (await page.locator("[data-x1-form] input.x1-entry").count()) === 5 && (await page.locator(".x1-opt").count()) === 0 && (await page.locator("[data-x1-tab]").count()) === 2, "");
  // A1 sinavi – Buchstabieren (10 Kasim 2026): sinavlarin yaninda ayri bir dinleme alistirmasi; 1. kagit aciliyor.
  await page.goto(BASE + "/a1-sinavi?sinav=1&bolum=buchstabieren", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(800);
  await page.locator("[data-x1-start]").click();
  await page.waitForTimeout(800);
  record("A1 sinavi Buchstabieren 1: kagit aciliyor (ornek + 10 ad, 11 dinle dugmesi, isaretlenebilir ad kartlari)",
    (await page.locator("[data-x1-spell='1'] [data-x1-item]").count()) === 11 && (await page.locator("[data-x1-play]").count()) === 11 && (await page.locator(".x1-names .x1-opt:not([disabled])").count()) === 30, "");
  await visit(page, "/", "01-ana-sayfa.png", errors);
  record("Giris yapinca ana sayfada dersler var (tanitim yok)", (await page.locator("[data-landing]").count()) === 0, "");

  const headers = { origin: BASE, "content-type": "application/json" };
  const snap0 = await page.request.get(BASE + "/api/study");
  record("Giristen sonra kayitlar okunuyor", snap0.status() === 200, `HTTP ${snap0.status()}`);

  const sessionId = "kurulum-smoke-" + Date.now();
  const start = await page.request.post(BASE + "/api/study", {
    headers, data: { action: "start", id: sessionId, mode: "mixed", topic: "all", count: 1 },
  });
  const startBody = await start.json().catch(() => ({}));
  const first = startBody.session && startBody.session.questions && startBody.session.questions[0];
  record("Test oturumu basliyor (veritabanina yazma)", start.status() === 201 && !!first,
    `HTTP ${start.status()}, soru ${first ? first.id : "-"}`);

  if (first) {
    const answer = first.options ? first.options[0] : "test";
    const ans = await page.request.post(BASE + "/api/study", {
      headers, data: { action: "answer", sessionId, questionId: first.id, answer },
    });
    const ansBody = await ans.json().catch(() => ({}));
    record("Cevap kaydediliyor ve dogru cevap donuyor", ans.status() === 200 && !!ansBody.correctAnswer,
      `HTTP ${ans.status()}, dogru mu: ${ansBody.result ? ansBody.result.correct : "-"}`);

    const snap = await (await page.request.get(BASE + "/api/study")).json().catch(() => ({}));
    const s = (snap.sessions || []).find((x) => x.id === sessionId);
    record("Kayit geri okunuyor (gecmis)", !!s && Number(s.answered) === 1,
      s ? `cevaplanan ${s.answered}/${s.total}` : "oturum bulunamadi");
  }

  await visit(page, "/fiiller", "06-fiiller.png", errors);
  const workshopPanels = await page.locator("[data-verb-workshop]").count();
  const islands = await page.locator("[data-verb-island]").count();
  record("Fiil Atolyesi sayfasinda baslik ve alti konu var", workshopPanels === 1 && islands === 6, `atolye ${workshopPanels}, konu ${islands}`);

  const phone = await browser.newContext({ ...devices["iPhone 13"], locale: "tr-TR" });
  const p2 = await phone.newPage();
  await p2.goto(BASE + "/", { waitUntil: "networkidle", timeout: 90000 });
  await p2.waitForTimeout(1500);
  await p2.screenshot({ path: path.join(OUT, "05-telefon-tanitim.png") });
  await p2.screenshot({ path: path.join(OUT, "05b-telefon-tanitim-tamami.png"), fullPage: true });
  const overflow = await p2.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  record("Telefonda tanitim sayfasi yana tasmiyor", overflow <= 1, `fazla genislik ${overflow}px`);
  await p2.goto(BASE + "/fiiller", { waitUntil: "networkidle", timeout: 90000 });
  await p2.waitForTimeout(1500);
  await p2.screenshot({ path: path.join(OUT, "07-telefon-giris-sayfasi.png"), fullPage: true });

  // Telefonda Fiil Atolyesi: giris yap, yolu baslat, her adimin fotografini cek ve kartin
  // tek ekrana sigip sigmadigini olc (asagi kaydirmadan). Bilgi amaclidir; yayini durdurmaz.
  const info = (name, ok, detail) => console.log(`${ok ? "BILGI " : "UYARI "} ${name}${detail ? " — " + detail : ""}`);
  try {
    // Calinan sesleri kaydet (dogal ses dosyasi ya da cihaz sesi): yeni fiilin karti acilinca fiil okunuyor mu?
    await p2.addInitScript(() => {
      window.__played = [];
      const play = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () { window.__played.push(this.currentSrc || this.src || ""); return play.apply(this, arguments); };
      try { if (window.speechSynthesis) { const speak = window.speechSynthesis.speak.bind(window.speechSynthesis); window.speechSynthesis.speak = (u) => { if (u && u.text) window.__played.push("tts:" + u.text); return speak(u); }; } } catch (e) {}
    });
    const played = () => p2.evaluate(() => (window.__played || []).filter((x) => x && !x.startsWith("data:")));
    await p2.goto(BASE + "/signin-with-chatgpt?return_to=%2Ffiiller", { waitUntil: "networkidle", timeout: 90000 });
    await p2.waitForTimeout(1500);
    // Yol kartı kaldırıldı (öğrenci istedi): ilk bölümü açıp "Başla" düğmesine basılır.
    await p2.locator("[data-verb-island-go]").first().click();
    await p2.locator("[data-verb-part-start]").first().click();
    await p2.waitForSelector("#verb-chapter-heading, #verb-learn-heading, #object-question-heading", { timeout: 20000 });
    const shot = async (file) => {
      await p2.waitForTimeout(700);
      await p2.screenshot({ path: path.join(OUT, file) });
      return p2.evaluate(() => {
        const card = document.querySelector(".verb-practice article");
        const r = card && card.getBoundingClientRect();
        return r ? { top: Math.round(r.top), bottom: Math.round(r.bottom), vh: innerHeight } : null;
      });
    };
    const fit = (label, m) => info(`Telefon: ${label} tek ekrana sigiyor`, !!m && m.top >= 0 && m.bottom <= m.vh, m ? `ust ${m.top}, alt ${m.bottom}, ekran ${m.vh}` : "kart yok");
    let heardBefore = 0;
    if (await p2.locator("#verb-chapter-heading").count()) {
      await shot("08-telefon-bolum.png");
      heardBefore = (await played()).length;
      await p2.locator(".verb-chapter .verb-learn-next").click();
    }
    fit("ogrenme karti (resim, anlam, cekim)", await shot("09-telefon-kart.png"));
    await p2.waitForTimeout(1500);
    const heard = (await played()).slice(heardBefore);
    info("Telefon: yeni fiilin karti acilinca fiil kendiliginden okunuyor", heard.length > 0, heard.slice(0, 3).join(" | ").slice(0, 160) || "ses yok");
    await p2.locator(".verb-learn .verb-learn-next").click();
    fit("test sorusu", await shot("10-telefon-soru.png"));
    await p2.locator(".verb-options .object-option").first().click();
    await p2.waitForSelector(".verb-result", { timeout: 20000 });
    fit("test sonucu ve ornek cumleler", await shot("11-telefon-sonuc.png"));
    await p2.locator(".verb-result-next").click();
    await p2.waitForSelector(".letter-puzzle", { timeout: 20000 });
    fit("yazim", await shot("12-telefon-yazim.png"));
    // Harfleri dogru sirayla koy, hicbir dugmeye basma: kutular dolunca kendisi kontrol etmeli.
    const word = ((await p2.locator(".verb-stepper-verb").first().textContent()) || "").trim();
    const boxes = await p2.locator(".puzzle-board [data-puzzle-index]").evaluateAll((list) => list.map((b) => Number(b.getAttribute("data-puzzle-index"))));
    for (const i of boxes) {
      await p2.locator(`.letter-tile[data-letter="${word[i]}"]`).first().click();
      await p2.waitForTimeout(150);
    }
    const auto = await p2.waitForSelector(".verb-write-feedback", { timeout: 8000 }).then(() => true).catch(() => false);
    info("Telefon: yazim dolunca dugmeye basmadan kontrol ediliyor", auto, `${word} · ${boxes.length} kutu`);
    await shot("15-telefon-yazim-sonuc.png");
    // Yazimdan sonra ayni fiilin gecmis hali sorusu: siklarda hat/ist yok.
    await p2.locator(".verb-write-feedback .object-next").click();
    await p2.waitForSelector(".verb-options .object-option", { timeout: 20000 });
    await shot("16-telefon-gecmis-hali.png");
    const pastOptions = await p2.locator(".verb-options .object-option .picture-option-word").allTextContents();
    const heading = ((await p2.locator("#object-question-heading").first().textContent()) || "").trim();
    info("Telefon: yazimdan sonra gecmis hali sorusu (hat/ist yok)", /Partizip/.test(heading) && pastOptions.length === 4 && pastOptions.every((o) => !/\s/.test(o.trim())), `${heading} · ${pastOptions.join(", ")}`);
    // Gecmis hali testinden sonra ayni fiilin gecmis halini harflerle yazma: hat/ist olmadan, yalniz Partizip II.
    const right = p2.locator(".verb-options .object-option", { hasText: /^[A-D]?\s*abgefahren\s*$/ });
    await ((await right.count()) ? right.first() : p2.locator(".verb-options .object-option").first()).click();
    await p2.waitForSelector(".verb-result", { timeout: 20000 });
    await p2.locator(".verb-result-next").click();
    await p2.waitForSelector(".letter-puzzle", { timeout: 20000 });
    await shot("17-telefon-gecmis-yazim.png");
    const writeHeading = ((await p2.locator("#object-question-heading").first().textContent()) || "").trim();
    const writeStep = ((await p2.locator(".verb-stepper-steps .current").first().textContent()) || "").trim();
    info("Telefon: gecmis hali testinden sonra gecmis hali yazimi", /Partizip/.test(writeHeading) && (await p2.locator(".puzzle-board").count()) === 1, `${writeHeading} · adim: ${writeStep}`);
    // Bolume tiklayinca fiil listesi, fiile tiklayinca fiil karti (anlamli ornek cumlelerle). Bilgi amaclidir.
    await p2.goto(BASE + "/fiiller", { waitUntil: "networkidle", timeout: 90000 });
    await p2.waitForTimeout(1200);
    await p2.locator("[data-verb-island-go]").first().click();
    await p2.waitForSelector("#verb-part-heading", { timeout: 20000 });
    await p2.waitForTimeout(700);
    await p2.screenshot({ path: path.join(OUT, "13-telefon-bolum-listesi.png"), fullPage: true });
    const listed = await p2.locator("[data-verb-open]").count();
    info("Telefon: konu listesinde fiiller gorunuyor", listed === 13, `${listed} fiil`);
    await p2.locator("[data-verb-open]").first().click();
    await p2.waitForSelector("#verb-detail-heading", { timeout: 20000 });
    await p2.waitForTimeout(1500);
    await p2.screenshot({ path: path.join(OUT, "14-telefon-fiil-karti.png"), fullPage: true });
    const meanings = await p2.locator(".verb-person-meaning").count();
    // Ornek cumlelerin anlami site dilinde yazilir; site dili Almanca (varsayilan) iken anlam satiri olmaz.
    const pageLang = await p2.evaluate(() => document.documentElement.lang);
    info("Telefon: fiil kartinda ornek cumlelerin anlami site dilinde", pageLang === "de" ? meanings === 0 : meanings === 9, `site dili ${pageLang}, ${meanings} anlam satiri`);
    // Yanlislarim: kendi bolumu (/yanlislarim); fiil yanlislari varsa ayri bir turda calisilir, diger bolumlerin yanlislari da orada listelenir.
    await p2.goto(BASE + "/yanlislarim", { waitUntil: "networkidle", timeout: 90000 });
    await p2.waitForSelector("[data-verb-mistakes]", { timeout: 20000 });
    const open = Number(await p2.locator("[data-verb-mistakes]").first().getAttribute("data-verb-mistakes"));
    await p2.locator("[data-verb-mistakes]").first().scrollIntoViewIfNeeded();
    await p2.waitForTimeout(500);
    await p2.screenshot({ path: path.join(OUT, "18-telefon-yanlislarim.png") });
    let round = "yanlis yok";
    if (open > 0) {
      await p2.locator("[data-verb-mistakes-start]").click();
      await p2.waitForSelector("#object-question-heading", { timeout: 20000 });
      await p2.waitForTimeout(700);
      await p2.screenshot({ path: path.join(OUT, "19-telefon-yanlis-turu.png") });
      round = ((await p2.locator(".object-practice-top").first().textContent()) || "").replace(/\s+/g, " ").trim();
    }
    info("Telefon: Yanlislarim bolumu var ve calisiliyor", true, `${open} yanlis · ${round}`);
  } catch (e) {
    info("Telefon: atolye adimlari", false, String(e && e.message || e).slice(0, 200));
  }

  // Oyunlar (ogrenci istedi): yedi oyun var; her biri telefonda aciliyor, ilk cevap aliniyor, betik hatasi yok.
  try {
    const gameErrors = [];
    p2.on("pageerror", (e) => gameErrors.push(e.message));
    const opened = [];
    // Eski adres yeni bolume gider (Oyunlar artik kendi bolumu).
    await p2.goto(BASE + "/fiiller?bolum=oyunlar", { waitUntil: "networkidle", timeout: 90000 });
    await p2.waitForURL((u) => new URL(u).pathname === "/oyunlar", { timeout: 20000 }).catch(() => {});
    record("Eski /fiiller?bolum=oyunlar adresi /oyunlar bolumune gidiyor", new URL(p2.url()).pathname === "/oyunlar", p2.url());
    for (const id of ["rain", "catch", "quick", "search", "rescue", "plural"]) {
      await p2.goto(BASE + "/oyunlar", { waitUntil: "networkidle", timeout: 90000 });
      if (!opened.length) record("Oyunlar: yedi oyun listeleniyor", (await p2.locator("[data-verb-game-card]").count()) === 7, `${await p2.locator("[data-verb-game-card]").count()} oyun`);
      await p2.locator(`[data-verb-game-card="${id}"]`).click();
      if (await p2.locator("[data-game-start]").count()) await p2.locator("[data-game-start]").click();
      await p2.waitForTimeout(700);
      if (id === "plural") {
        // Eslestirme (ogrenci istedi): ilk 5 saniye butun kartlar acik, sonra kapaniyor; "Hemen basla" hemen kapatiyor.
        const all = await p2.locator(".plural-card").count();
        const shownFirst = await p2.locator(".plural-card.shown").count();
        const banner = await p2.locator("[data-match-preview]").count();
        await p2.locator("[data-match-preview-skip]").click();
        await p2.waitForTimeout(300);
        const shownAfter = await p2.locator(".plural-card.shown").count();
        record("Eslestirme: kartlar once acik, sonra kapaniyor", all > 0 && shownFirst === all && banner === 1 && shownAfter === 0, `${shownFirst}/${all} acik → ${shownAfter}`);
      }
      const answer = { rain: "[data-rain-article]", catch: "[data-catch-option]", quick: "[data-quick-answer]", search: "[data-search-cell]", rescue: "[data-rescue-key]", plural: ".plural-card" }[id];
      await p2.locator(answer).first().click();
      await p2.waitForTimeout(900);
      await p2.screenshot({ path: path.join(OUT, `40-oyun-${id}.png`) });
      opened.push(id + ((await p2.locator(`[data-game="${id}"]`).count()) ? "" : "?"));
    }
    record("Oyunlar: her oyun telefonda aciliyor ve cevap aliyor", !opened.some((id) => id.endsWith("?")) && gameErrors.length === 0, `${opened.join(", ")}${gameErrors.length ? " · hata: " + gameErrors.slice(0, 2).join(" | ") : ""}`);
  } catch (e) {
    record("Oyunlar kontrolu", false, String((e && e.message) || e).slice(0, 200));
  }

  await browser.close();
  fs.writeFileSync(path.join(path.dirname(OUT), "smoke-results.json"), JSON.stringify(results, null, 2));
  process.exit(failed ? 1 : 0);
})().catch((e) => {
  console.error("Duman testi calisamadi:", e);
  process.exit(1);
});

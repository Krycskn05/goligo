/**
 * The pictures of A2.1 · Lektion 1 „Unser neuer Kurs“: the learner's 3D pictures (7 December 2026, made in ChatGPT from
 * the site portraits, cut from their sheets) live in public/toon/a21-lektion1 — square scenes of 480 × 480, the whole
 * picture with nothing cut (the learner asked, 8 December 2026: no heads cut off, no empty stripes beside a picture;
 * app/kurs.css shows them as rounded squares), the part covers 960 × 540. Teil A's pictures have plain names (geste, taxi …), Teil B–D's start with their part (b-nervoes, c-haus,
 * d-regen …). Rami asking his two sons uses the family picture (Rami with his sons in the park).
 */
const own=(name:string)=>'/toon/a21-lektion1/'+name+'.webp';
export const kursPic={
 // Teil A: words
 kurskette:own('kurskette'),geste:own('geste'),kursspaziergang:own('kursspaziergang'),erstsprache:own('erstsprache'),
 lieblingswort:own('lieblingswort'),familie:own('familie'),essen:own('essen'),wochenende:own('wochenende'),
 schuhgroesse:own('schuhgroesse'),plakat:own('plakat'),aufgabe:own('aufgabe'),gemeinsamkeit:own('gemeinsamkeit'),
 // Teil A: the chain game (each one shows their hobby)
 ketteYasemin:own('kette-yasemin'),ketteNikos:own('kette-nikos'),ketteMei:own('kette-mei'),ketteOmar:own('kette-omar'),
 ketteAisha:own('kette-aisha'),ketteRami:own('kette-rami'),
 // Teil A: du / ihr / Sie in real life
 amt:own('amt'),cafe:own('cafe'),gruppe:own('gruppe'),nachbarin:own('nachbarin'),taxi:own('taxi'),laden:own('laden'),
 // Teil B: feelings, Mei's laptop, Aisha in Hamburg
 bNervoes:own('b-nervoes'),bNeugierig:own('b-neugierig'),bAengstlich:own('b-aengstlich'),bAufgeregt:own('b-aufgeregt'),
 bFroh:own('b-froh'),bUnsicher:own('b-unsicher'),bGluecklich:own('b-gluecklich'),bGenervt:own('b-genervt'),
 bUeberrascht:own('b-ueberrascht'),bLaptop:own('b-laptop'),bReise:own('b-reise'),
 // Teil C: the neighbourhood house
 cHaus:own('c-haus'),cViertel:own('c-viertel'),cVeranstaltung:own('c-veranstaltung'),cAusstellung:own('c-ausstellung'),
 cKursraum:own('c-kursraum'),cPapierkorb:own('c-papierkorb'),cLicht:own('c-licht'),cStrom:own('c-strom'),
 cKasse:own('c-kasse'),cRegel:own('c-regel'),
 // Teil D: the eight scenes of Yasemin's first day at work
 dRegen:own('d-regen'),dBus:own('d-bus'),dKaffee:own('d-kaffee'),dSpaet:own('d-spaet'),dName:own('d-name'),
 dFragen:own('d-fragen'),dErklaeren:own('d-erklaeren'),dGluecklich:own('d-gluecklich'),
} as const;
const cover=(name:string)=>({src:own(name),width:960,height:540});
/** The part covers (960 × 540): A the first day of the new course, B Yasemin before the language school, C the café of
 * the neighbourhood house, D Yasemin running to the clinic in the rain. */
export const kursCovers={a:cover('kapak-a'),b:cover('kapak-b'),c:cover('kapak-c'),d:cover('kapak-d')} as const;

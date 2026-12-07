/**
 * The pictures of A2.1 · Lektion 1 „Unser neuer Kurs“: the learner's 3D pictures (7 December 2026, made in ChatGPT from
 * the site portraits, cut from their sheets) live in public/toon/a21-lektion1 — the things 640 × 480, the part cover
 * 960 × 540. Teil A has all its pictures; the pictures of Teil B–D wait in `Claude outputs/a21-lektion1-resimler`
 * until those parts come to the site. Rami asking his two sons uses the family picture (Rami with his sons in the park).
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
} as const;
/** The part cover (960 × 540): the first day of the new course, everybody greets each other. */
export const kursCovers={a:{src:own('kapak-a'),width:960,height:540}} as const;

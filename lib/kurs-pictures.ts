/**
 * The pictures of A2.1 · Lektion 1 „Unser neuer Kurs“: the learner's 3D pictures (7 December 2026, made in ChatGPT from
 * the site portraits; clear background) live in public/toon/a21-lektion1 — the things 640 × 480, the part cover
 * 960 × 540. Pictures the learner has not made yet are missing here: their cards and quiz items show the emoji until
 * then (`kursPictureList` in the preview: cover_1a, k_geste … s_taxi). The cover is a stand-in cut from the circle of
 * chairs (`gecici-kapak-a`) until the learner's own cover comes.
 */
const own=(name:string)=>'/toon/a21-lektion1/'+name+'.webp';
export const kursPic={
 // Teil A: words
 kurskette:own('kurskette'),essen:own('essen'),
 // Teil A: the chain game and du / ihr / Sie in real life
 ketteRami:own('kette-rami'),amt:own('amt'),cafe:own('cafe'),laden:own('laden'),
} as const;
/** The part cover (960 × 540): for now the circle of chairs of the chain game. */
export const kursCovers={a:{src:own('gecici-kapak-a'),width:960,height:540}} as const;

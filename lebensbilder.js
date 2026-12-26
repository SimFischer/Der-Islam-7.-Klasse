/* Sechs kleine Bilder zu Mohammeds Leben. Sie erscheinen im Rätsel an der Kanzel, wenn die Reihenfolge stimmt.
   Menschen werden nicht dargestellt, Mohammed schon gar nicht: Orte, Dinge und wandernde Lichter erzählen. */
import * as T from "./vendor/three/three.module.min.js";
import { ABENDLICHT, ART, Kleinwelt, NACHTLICHT, R, TAGLICHT, berg, rau, weich, wolke } from "./kleinwelt.js";

const PI = Math.PI, W = PI / 2, GOLD = "#eeb046", LEHM = "#dcab74", M = ART.metall, GROB = { ringe: 22, sektoren: 64 };
const A = new T.Color(), B = new T.Color(), mischen = (a, b, t) => A.set(a).lerp(B.set(b), Math.max(0, Math.min(1, t)));
const sand = (x, z) => mischen("#e2bd82", "#c4945a", rau(x * 26, z * 26));

export const LEBENSBILDER = [
  () => {                                          // Geburt in Mekka: ein Haus in der Dämmerung, innen ist Licht
    const s = new Kleinwelt(ABENDLICHT), h = (x, z) => .022 + .008 * wolke(x * 9, z * 9) + .13 * weich(.16, .33, -z) * (.5 + .7 * berg(x * 6 + 2, z * 6));
    s.gelaende(h, (x, z) => -z > .2 ? mischen("#8a6a52", "#b98f63", rau(x * 18, z * 18)) : sand(x, z), GROB);
    s.haus(-.01, .022, -.03, .24, .17, .17, LEHM, { fenster: 2, ph: 1 }); s.haus(-.2, .02, -.1, .12, .11, .12, "#c99660", { dreh: .3, fenster: 1, ph: 3 }); s.haus(.2, .02, -.12, .12, .13, .12, "#e2b984", { dreh: -.3, fenster: 1, ph: 5 });
    s.oeffnung(.05, .075, "#ffcf78", [-.058, .024, .0575], { art: ART.licht, ph: 2 });
    s.palme(.2, .022, .09, .25, 1); s.palme(-.24, .022, .08, .2, 3); s.krug(.07, .024, .09, .055); s.krug(.11, .024, .11, .04, "#a5552f");
    s.lichter(1, (i, t, k) => [-.058, .06, .08, .34 + .02 * Math.sin(t * 3), .75 * k], "#ffa848"); s.lichter(14, (i, t, k) => [Math.sin(i * 2.4) * .3, .3 + .1 * rau(i, 4), -.1 + .15 * Math.cos(i * 1.7), .026, k * (.35 + .5 * Math.abs(Math.sin(t * .9 + i)))], "#fff1c8");
    return s.fertig();
  },
  () => {                                          // Heirat mit Chadidscha: zwei Ringe auf einem Kissen
    const s = new Kleinwelt(TAGLICHT); s.rund([[R, 0], [R, .012], [R - .008, .018], [0, .018]], "#7c4a2a", [0, 0, 0], { n: 56, art: ART.holz });
    for (const [r, f, y] of [[.31, "#8c2f2a", .018], [.29, GOLD, .0195], [.28, "#1f6a72", .021]]) s.rund([[r, 0], [r, .003], [0, .003]], f, [0, y, 0], { n: 56, art: ART.stoff });
    const g = new T.SphereGeometry(1, 40, 20), p = g.attributes.position, w = v => Math.sign(v) * Math.abs(v) ** .5; for (let i = 0; i < p.count; i++) p.setXYZ(i, w(p.getX(i)) * .19, p.getY(i) * .055 * (1 - .25 * Math.exp(-(p.getX(i) ** 2 + p.getZ(i) ** 2) * 4)), w(p.getZ(i)) * .16);
    g.computeVertexNormals(); s.dazu(g, "#a8323a", { ort: [0, .075, 0], art: ART.stoff }); for (const a of [-1, 1]) for (const b of [-1, 1]) { s.dazu(new T.SphereGeometry(.013, 10, 8), GOLD, { ort: [a * .18, .07, b * .15], art: M }); s.rund([[.004, 0], [.012, -.03], [0, -.03]], GOLD, [a * .19, .062, b * .16], { n: 10, art: ART.stoff }); }
    const ring = (q, x, dreh) => { q.dazu(new T.TorusGeometry(.066, .0095, 16, 56), "#f6bd4c", { ort: [x, .178, 0], dreh, art: M }); };
    s.stueck(q => { ring(q, -.04, [0, .55, 0]); ring(q, .04, [0, -.55, 0]); }, (n, t) => { n.rotation.y = Math.sin(t * .6) * .35; });
    for (let i = 0; i < 22; i++) { const a = i * 2.4, r = .22 + .06 * rau(i, 1); s.dazu(new T.SphereGeometry(.013, 8, 5), i % 3 ? "#f3dfe0" : "#e58d94", { ort: [Math.cos(a) * r, .027, Math.sin(a) * r], dreh: [0, a, .3], gr: [1.3, .28, .8], art: ART.stoff }); }
    s.lichter(12, (i, t, k) => [Math.cos(i * 2.4) * .12, .12 + .12 * rau(i, 2), .05 + Math.sin(i * 1.9) * .06, .05, k * Math.max(0, Math.sin(t * 1.6 + i * 1.9)) ** 6], "#fff3cf");
    return s.fertig();
  },
  () => {                                          // Erste Offenbarung: Licht in der Höhle am Berg Hira
    const s = new Kleinwelt({ ...NACHTLICHT }), h = (x, z) => { const d = Math.hypot(x, z + .05); return .012 + .27 * weich(.31, .02, d) ** 1.25 * (.86 + .2 * berg(x * 9, z * 9)) - .06 * Math.exp(-((x) ** 2 + (z - .06) ** 2) / .0045); };
    s.gelaende(h, (x, z, y, n) => mischen(n < .62 ? "#5d5468" : "#85786f", "#a4917c", rau(x * 24, z * 24 + y * 30)), { ringe: 32, sektoren: 80 });
    const y = h(0, .07); for (const [x, yy, z, r] of [[-.062, .02, .085, .038], [.062, .02, .085, .04], [-.06, .075, .06, .036], [.06, .078, .06, .037], [0, .118, .055, .05], [-.1, .0, .1, .028], [.105, 0, .105, .027]]) s.stein(r, "#8d7f7a", [x, y + yy, z], { s: r * 90, hoch: .9 });
    s.oeffnung(.075, .1, "#ffe09a", [0, y - .006, .062], { art: ART.licht, ph: 1 });
    s.lichter(1, (i, t, k) => [0, y + .045, .11, .42 + .025 * Math.sin(t * 2.2), .55 + .45 * k], "#ffb14e"); s.lichter(30, (i, t, k) => { const a = (t * .16 + i / 30) % 1, w = i * 2.4 + a * 3, r = .16 * (1 - a) + .012; return [Math.cos(w) * r, y + .05 + .3 * (1 - a), .07 + Math.sin(w) * r * .6, .032, k * Math.sin(a * PI)]; }, ["#fff2c4", "#ffd071"]);
    s.lichter(16, (i, t) => [Math.sin(i * 2.1) * .33, .28 + .12 * rau(i, 7), -.16, .022, .35 + .4 * Math.abs(Math.sin(t + i * 2))], "#dfe8ff"); return s.fertig();
  },
  () => {                                          // Auswanderung nach Medina: Spur durch die Dünen bis zu den Palmen
    const s = new Kleinwelt({ ...ABENDLICHT }), weg = a => [-.23 + .46 * a, .15 * Math.cos(a * PI * 1.9) * (1 - .35 * a) - .01], h = (x, z) => { const d = .5 + .5 * Math.sin(x * 15 + 3 * wolke(x * 4, z * 4) + z * 9); return .016 + .055 * d ** 1.7 * weich(.32, .16, Math.hypot(x * .8, z)); };
    s.gelaende(h, (x, z, y, n) => mischen("#d9a765", n < .9 ? "#b77a45" : "#f0cd92", rau(x * 12, z * 40) * .5 + (n < .9 ? .4 : .3)), { ringe: 34, sektoren: 84 });
    for (const [x, z, b, hh] of [[-.27, .06, .085, .075], [-.22, -.05, .07, .06], [-.285, -.05, .06, .09]]) s.haus(x, h(x, z) - .004, z, b, hh, .07, LEHM, { dreh: .8, fenster: 1, ph: x * 9 });
    for (const [x, z, g] of [[.27, .05, .19], [.2, -.1, .23], [.285, -.05, .16], [.23, .12, .14]]) s.palme(x, h(x, z), z, g, x * 11); s.haus(.24, h(.24, 0) - .004, -.005, .08, .06, .07, "#ecca98", { dreh: -.7, fenster: 1, ph: 2 });
    for (let i = 0; i < 26; i++) { const [x, z] = weg((i + .5) / 26), q = i % 2 ? .007 : -.007; s.dazu(new T.SphereGeometry(.0058, 7, 5), "#8f5c34", { ort: [x, h(x, z + q) + .0015, z + q], gr: [1.35, .22, .8] }); }
    s.lichter(18, (i, t, k) => { const a = (t * .09 + i / 18 * .32) % 1, [x, z] = weg(a); return [x, h(x, z) + .018 + .005 * Math.sin(t * 5 + i), z, .06, Math.sin(a * PI) ** .5 * (.25 + .75 * k)]; }, ["#ffe08e", "#fff3cd"]); return s.fertig();
  },
  () => {                                          // Rückkehr nach Mekka: die Kaaba zwischen den Häusern der Stadt
    const s = new Kleinwelt(TAGLICHT), h = (x, z) => .018 + .12 * weich(.2, .34, -z) * (.5 + .6 * berg(x * 6 + 5, z * 6)); s.gelaende(h, (x, z) => -z > .23 ? mischen("#9a7a58", "#c39c6b", rau(x * 18, z * 18)) : sand(x, z), GROB);
    s.ring(.0, .185, .021, "#eadbbd", [0, 0, .03], { n: 56, art: ART.marmor }); s.kiste(.155, .01, .145, "#e9dcc4", [0, .02, .02], { art: ART.marmor, r: .002 }); s.kiste(.14, .17, .13, "#1b1817", [0, .03, .02], { art: ART.kiswa, r: .0025 }); s.kiste(.134, .003, .124, "#d8cdb8", [0, .2, .02]);
    s.kiste(.034, .066, .003, "#b9791f", [-.026, .055, .0855], { art: M, r: .001 }); s.kiste(.027, .058, .0045, "#ffc95c", [-.026, .059, .0855], { art: M, r: .001 });
    for (const [x, z, b, hh, d] of [[-.25, -.05, .1, .1, .7], [-.15, -.17, .11, .13, .3], [.0, -.2, .1, .11, 0], [.15, -.17, .11, .14, -.3], [.25, -.05, .1, .095, -.7]]) s.haus(x, h(x, z) - .004, z, b, hh, .09, x % .1 ? LEHM : "#e6c08a", { dreh: d, fenster: 2, ph: x * 20 });
    s.palme(-.25, .018, .13, .17, 2); s.palme(.26, .018, .12, .19, 5);
    s.lichter(26, (i, t, k) => { const w = i * PI / 13 + t * .5, r = .125 + .035 * (i % 3) / 2; return [Math.cos(w) * r, .035, .03 - Math.sin(w) * r, .05, .3 + .7 * k]; }, "#ffd37a"); return s.fertig();
  },
  () => {                                          // Tod in Medina: der stille Hof der ersten Moschee am Abend
    const s = new Kleinwelt({ ...NACHTLICHT }), h = (x, z) => .02 + .006 * wolke(x * 8, z * 8); s.gelaende(h, (x, z) => sand(x, z), GROB);
    const y = .02, L = "#cfa06e"; s.kiste(.4, .075, .016, L, [0, y, -.17], { art: ART.mauer }); for (const w of [-1, 1]) s.kiste(.016, .075, .28, L, [w * .2, y, -.035], { art: ART.mauer }); for (const w of [-1, 1]) s.kiste(.135, .075, .016, L, [w * .133, y, .1], { art: ART.mauer });
    for (let i = 0; i < 5; i++) for (const z of [-.14, -.07]) s.seil([[-.16 + i * .08, y, z], [-.16 + i * .08, y + .085, z]], .0075, "#7d5636", { n: 3, s: 8, art: ART.holz });
    for (let i = 0; i < 17; i++) s.kiste(.0235, .005, .115, i % 2 ? "#7f8f4e" : "#95924f", [-.19 + i * .02375, y + .087 + .002 * (i % 2), -.108], { art: ART.stoff, r: .001 });
    s.palme(.25, y, .1, .25, 2); s.palme(-.26, y, .06, .21, 4); s.palme(-.22, y, .17, .15, 1); s.krug(.09, y, .15, .045);
    for (const x of [-.08, .08]) { s.rund([[.008, 0], [.014, .004], [.014, .02], [.006, .028], [0, .03]], "#ffd890", [x, y + .045, -.07], { n: 8, art: ART.licht }); s.lichter(1, (i, t, k) => [x, y + .055, -.05, .2 + .012 * Math.sin(t * 4 + x * 30), .5 + .4 * k], "#ffa646"); }
    s.lichter(20, (i, t, k) => [Math.sin(i * 2.1) * .33, .24 + .16 * rau(i, 7), -.18 + .1 * Math.sin(i), .024, (.3 + .5 * Math.abs(Math.sin(t * .8 + i * 2))) * (.4 + .6 * k)], "#e6ecff"); return s.fertig();
  }
];

/* Wofür die Zakat da ist: Korb mit Brot, ein Wasserkrug und warme Decken */
export function GABEN() {
  const s = new Kleinwelt(TAGLICHT), H = ART.holz;
  s.rund([[0, 0], [.075, 0], [.1, .03], [.108, .062], [.112, .064], [.11, .07], [.1, .066], [.09, .035], [0, .02]], "#b9803f", [-.02, 0, .03], { n: 30, art: H }); for (let i = 0; i < 4; i++) s.dazu(new T.TorusGeometry(.083 + i * .0085, .0042, 6, 34), i % 2 ? "#d9a860" : "#96602b", { ort: [-.02, .012 + i * .016, .03], dreh: [W, 0, 0], art: H });
  for (const [x, y, z, d] of [[-.06, .075, .02, .3], [.018, .078, .03, -.5], [-.022, .098, .045, 1.1], [-.02, .08, -.02, 1.8]]) { const g = new T.SphereGeometry(.043, 18, 12); s.dazu(g, "#cf8a3f", { ort: [x, y, z], dreh: [0, d, 0], gr: [1.25, .6, .8] }); for (const v of [-1, 0, 1]) s.kiste(.004, .003, .036, "#f0cb8a", [x + Math.cos(d) * v * .02, y + .0235 - Math.abs(v) * .003, z - Math.sin(d) * v * .02], { dreh: d + .5, r: .001 }); }
  s.krug(.155, 0, .04, .15, "#b8623a"); [["#1f6a72", 0], ["#a8323a", .034], ["#e2b04c", .068]].forEach(([f, y]) => { s.kiste(.14, .032, .13, f, [-.2, y, -.005], { r: .012, art: ART.stoff }); s.kiste(.142, .006, .012, "#f6e6c2", [-.2, y + .013, .056], { r: .002 }); });
  s.lichter(1, (i, t, k) => [0, .1, .06, .6, .28 * k], "#ffc566"); s.lichter(16, (i, t, k) => { const a = (t * .22 + i / 16) % 1; return [Math.sin(i * 2.4) * .2, .05 + a * .3, .04 + .06 * Math.cos(i * 1.7), .03, k * Math.sin(a * PI) * .9]; }, "#ffe09a");
  return s.fertig();
}

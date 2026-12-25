/* Kleine Modelle auf Drehscheiben für die Rätsel mit Modelltisch.
   Jedes Modell ist höchstens 0,7 m breit und steht auf Höhe 0. */
import * as T from "./vendor/three/three.module.min.js";
import { F, sternForm, tief, bogenForm, flach } from "./bauteile.js";
import { drechsel, relief, rohr, rund } from "./feinformen.js";

const W = Math.PI / 2, LEHM = "#d8a878", SAND = "#d9b67e", FELS = "#b98f5c", MEER = "#3f8f9f";
const an = (s, geo, stoff, farbe, ort = [0, 0, 0], dreh) => s.dazu(geo, stoff, { farbe, ort, dreh });
const kiste = (s, b, h, t, farbe, x, y, z, r = .008) => an(s, rund(b, h, t, r), "farbe", farbe, [x, y + h / 2, z]);
const huegel = (r, y, teile = 2) => { const g = new T.IcosahedronGeometry(r, teile), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), h = p.getY(i), z = p.getZ(i), f = 1 + .1 * Math.sin(x * 23 + z * 17) * Math.cos(h * 19 + x * 11); p.setXYZ(i, x * f, Math.max(-.01, h * f * y), z * f); } g.computeVertexNormals(); return g; };
const kuppel = (s, r, farbe, x, y, z) => { an(s, drechsel([[r, 0], [r * 1.04, r * .3], [r * .85, r * .75], [r * .45, r * 1.12], [0, r * 1.35]], 22, 2), "farbe", farbe, [x, y, z]); an(s, new T.SphereGeometry(r * .13, 8, 6), "messing", F.gold, [x, y + r * 1.45, z]); };
const bogen = (s, b, h, x, y, z, farbe = "#4a3020", dreh) => an(s, flach(bogenForm(0, b, h * .6, h)), "farbe", farbe, [x, y, z], dreh);
const giebel = (b, h, t) => { const f = new T.Shape(); f.moveTo(-b / 2, 0); f.lineTo(b / 2, 0); f.lineTo(0, h); f.closePath(); const g = tief(f, t); g.translate(0, 0, -t / 2); return g; };
const wasserflaeche = s => { an(s, new T.CylinderGeometry(.335, .335, .016, 40), "lack", MEER, [0, .008, 0]); for (let i = 0; i < 9; i++) { const w = i * 2.4, r = .1 + i * .022; an(s, new T.TorusGeometry(.03, .0025, 4, 10, Math.PI), "farbe", "#cfe9e8", [r * Math.cos(w), .017, r * Math.sin(w)], [-W, 0, 0]); } };
const boden = (s, farbe = SAND) => an(s, new T.CylinderGeometry(.335, .34, .016, 40), "farbe", farbe, [0, .008, 0]);
const haus = (s, x, z, b, h, t, farbe = LEHM) => { kiste(s, b, h, t, farbe, x, .014, z); for (const [q, u, v, w] of [[0, t / 2 - .008, b, .016], [0, -t / 2 + .008, b, .016], [b / 2 - .008, 0, .016, t], [-b / 2 + .008, 0, .016, t]]) kiste(s, v, .022, w, farbe, x + q, .014 + h, z + u, .004); bogen(s, b * .26, h * .55, x - b * .18, .014, z + t / 2 + .002); kiste(s, b * .16, h * .18, .004, "#4a3020", x + b * .24, .014 + h * .55, z + t / 2, .001); };
function boot(s, x, z, l, farbe, segel, dreh = 0) {
  const f = new T.Shape(); f.moveTo(-l / 2, 0); f.quadraticCurveTo(-l * .2, -l * .2, l * .2, -l * .18); f.quadraticCurveTo(l * .45, -l * .1, l / 2, 0); f.quadraticCurveTo(l * .4, l * .16, 0, l * .19); f.quadraticCurveTo(-l * .4, l * .16, -l / 2, 0);
  const c = Math.cos(dreh), d = Math.sin(dreh), o = (a, y, b) => [x + a * c + b * d, y, z - a * d + b * c];
  an(s, relief(f, l * .16, .008), "farbe", farbe, o(0, .012, 0), [-W, 0, dreh]); an(s, relief(f, .01, .006).scale(.86, .8, 1), "farbe", "#5a3219", o(0, .02 + l * .16, 0), [-W, 0, dreh]);
  if (!segel) return; an(s, new T.CylinderGeometry(.006, .008, l * 1.15, 8), "holz", "#7a4526", o(0, l * .65, 0));
  const g = new T.Shape(); g.moveTo(0, 0); g.quadraticCurveTo(l * .5, l * .1, l * .62, l * .12); g.quadraticCurveTo(l * .3, l * .5, 0, l * .92); g.closePath(); an(s, tief(g, .006), "farbe", segel, o(.008, l * .26, 0), [0, dreh, 0]);
}
function kirchlein(s, x, z, g = 1, farbe = "#efdcb8", dach = "#b4573a") {
  kiste(s, .15 * g, .14 * g, .2 * g, farbe, x, .014, z); an(s, giebel(.17 * g, .08 * g, .21 * g), "farbe", dach, [x, .014 + .14 * g, z]); kiste(s, .075 * g, .26 * g, .075 * g, farbe, x, .014, z + .12 * g);
  an(s, new T.ConeGeometry(.056 * g, .1 * g, 4), "farbe", dach, [x, .014 + .31 * g, z + .12 * g], [0, W / 2, 0]); const y = .014 + .385 * g; kiste(s, .006, .05 * g, .006, F.gold, x, y - .025, z + .12 * g, .001); kiste(s, .03 * g, .006, .006, F.gold, x, y + .003, z + .12 * g, .001); bogen(s, .034 * g, .07 * g, x, .014, z + .159 * g);
}

/* ---------- Wörter für Gott (Stunde 1) ---------- */
export const SPRACHEN = [
  s => {                                          // Beirut: Moschee und Kirche nebeneinander
    boden(s, "#d9c7a0"); kiste(s, .24, .13, .22, "#f3e3c2", -.14, .014, -.02); kuppel(s, .085, F.petrolHell, -.14, .144, -.02); for (const x of [-.24, -.04]) kuppel(s, .03, F.petrolHell, x, .144, .05);
    for (const x of [-.27, -.012]) { an(s, drechsel([[.022, 0], [.02, .3], [.032, .31], [.032, .325], [.014, .33], [.014, .37], [.02, .375], [0, .43]], 14), "farbe", "#f3e3c2", [x, .014, -.12]); }
    for (let i = 0; i < 3; i++) bogen(s, .05, .09, -.21 + i * .07, .014, .092); kirchlein(s, .15, -.04, 1.1); for (const [x, z] of [[.27, .1], [.03, .2], [-.28, .12]]) { an(s, new T.CylinderGeometry(.006, .009, .1, 6), "holz", "#7a4526", [x, .06, z]); an(s, huegel(.045, 1.1, 1), "farbe", "#5c7a45", [x, .11, z]); }
  },
  s => {                                          // Malta: Insel mit Kirche im Meer
    wasserflaeche(s); an(s, huegel(.21, .32), "farbe", "#e2c48e", [.03, .012, -.04]); const o = .05; kiste(s, .16, .1, .13, "#edd6a4", .02, o, -.05); an(s, drechsel([[.055, 0], [.055, .04], [.062, .045]], 20), "farbe", "#edd6a4", [.02, o + .1, -.05]); kuppel(s, .058, "#b4573a", .02, o + .145, -.05); for (const x of [-.06, .1]) { kiste(s, .036, .17, .036, "#edd6a4", x, o, .02); an(s, new T.ConeGeometry(.028, .04, 4), "farbe", "#b4573a", [x, o + .19, .02], [0, W / 2, 0]); }
    bogen(s, .04, .07, .02, o, .017); for (const [x, z, h] of [[.15, -.1, .05], [.17, -.02, .04], [-.1, -.12, .055]]) kiste(s, .055, h, .05, "#f0ddb4", x, o - .02, z); boot(s, -.16, .19, .13, "#2f6fae", null, .5); boot(s, .17, .2, .11, "#e2a93c", null, -.4);
  },
  s => {                                          // Altes Testament: Schriftrolle
    boden(s, "#8a5230"); for (const w of [-1, 1]) { an(s, new T.CylinderGeometry(.042, .042, .3, 24), "farbe", "#f0dcb0", [w * .17, .19, 0], [-.45, 0, 0]); for (const u of [-1, 1]) { const c = Math.cos(.45), d = Math.sin(.45), y = .19 + u * .17 * c, z = -u * .17 * d; an(s, drechsel([[0, -.02], [.055, -.02], [.055, 0], [.02, .008], [.018, .03], [.026, .045], [0, .07]], 18), "holz", "#7a4526", [w * .17, y, z], [u > 0 ? -.45 : Math.PI - .45, 0, 0]); } }
    an(s, new T.BoxGeometry(.3, .27, .004), "farbe", "#f7e8c4", [0, .19, .03], [-.45, 0, 0]); for (const w of [-1, 1]) for (let i = 0; i < 8; i++) { const v = .105 - i * .03, l = .1 - (i % 3) * .012; an(s, new T.BoxGeometry(l, .006, .002), "farbe", "#5a4030", [w * .072, .19 + v * Math.cos(.45), .034 - v * Math.sin(.45)], [-.45, 0, 0]); }
    kiste(s, .5, .05, .2, "#6a3a1e", 0, .012, .05, .015);
  },
  s => {                                          // See Genezareth: Fischerboot
    wasserflaeche(s); an(s, huegel(.17, .8), "farbe", "#8f9a5c", [-.14, .004, -.2]); an(s, huegel(.14, .7), "farbe", "#a5a766", [.1, .004, -.23]); boot(s, .02, .07, .3, "#94602f", "#f5e6c6", -.25);
    for (let i = 0; i < 5; i++) an(s, new T.TorusGeometry(.03 + i * .009, .002, 4, 18), "farbe", "#cdb88a", [-.2, .03 - i * .003, .13], [W, 0, 0]);
  }
];

/* ---------- Vom Hören zum Buch (Stunde 3 und 5) ---------- */
export const ENTSTEHUNG = [
  s => {                                          // Höhle am Berg Hira
    boden(s); an(s, huegel(.27, 1.25, 3), "farbe", "#a88158", [0, .008, -.04]); an(s, huegel(.12, .9), "farbe", "#b48c60", [.22, .008, .08]); an(s, huegel(.1, .7), "farbe", "#9c754d", [-.23, .008, .1]);
    const loch = bogenForm(0, .14, .08, .15); an(s, tief(loch, .02), "farbe", "#3a2618", [0, .06, .212], [-.35, 0, 0]); an(s, flach(bogenForm(0, .1, .055, .115)), "hell", "#ffd27a", [0, .066, .2345], [-.35, 0, 0]);
    for (let i = 0; i < 7; i++) an(s, huegel(.022 + (i % 3) * .008, .8, 0), "farbe", FELS, [-.16 + i * .055, .012, .27 - Math.abs(i - 3) * .02]); for (const x of [-.085, .085]) an(s, huegel(.045, 1.1, 1), "farbe", "#97714a", [x, .07, .22]);
  },
  s => {                                          // Haus von Chadidscha
    boden(s); haus(s, -.04, -.04, .34, .2, .26); haus(s, .17, .04, .16, .12, .18, "#e2b88a"); kiste(s, .1, .006, .06, "#94342a", -.1, .014, .14); an(s, new T.BoxGeometry(.05, .035, .004), "hell", "#ffcf78", [.045, .15, .092]);
    for (let i = 0; i < 3; i++) an(s, drechsel([[0, 0], [.018, 0], [.032, .03], [.026, .055], [.012, .066], [.018, .08]], 14), "farbe", "#b4673a", [.06 + i * .07, .014, .2 - i * .02]);
    an(s, rohr([[-.25, .01, .06], [-.255, .16, .06], [-.235, .3, .05]], .011, 10, 7), "holz", "#8f6a44"); for (let i = 0; i < 9; i++) { const w = i * .7, c = Math.cos(w), d = Math.sin(w); an(s, rohr([[-.235, .3, .05], [-.235 + c * .06, .325, .05 + d * .06], [-.235 + c * .125, .27, .05 + d * .125]], .006, 8, 4), "farbe", "#5f7d42"); }
  },
  s => {                                          // Mitten in Mekka
    boden(s); kiste(s, .13, .15, .13, "#7d6a58", 0, .014, 0); kiste(s, .15, .012, .15, "#5d4d40", 0, .012, 0); for (const [x, z, b, h] of [[-.24, -.08, .12, .1], [-.13, -.23, .13, .13], [.05, -.26, .13, .09], [.2, -.17, .12, .14], [.26, .02, .1, .1]]) haus(s, x, z, b, h, .1, z < -.2 ? "#e2b88a" : LEHM);
    for (const [x, z, f] of [[-.2, .14, "#94342a"], [-.05, .23, F.petrol], [.12, .22, "#c98a24"]]) { an(s, rund(.09, .006, .06, .002), "farbe", f, [x, .018, z], [0, x * 2, 0]); }
  },
  s => {                                          // Knochen, Leder, Palmzweig, Feder und Tinte
    boden(s, "#8a5230"); const k = new T.Shape(); k.moveTo(-.02, -.12); k.quadraticCurveTo(-.035, -.05, -.095, .06); k.quadraticCurveTo(-.06, .12, .03, .115); k.quadraticCurveTo(.09, .09, .07, .04); k.quadraticCurveTo(.02, -.03, .022, -.12); k.quadraticCurveTo(0, -.145, -.02, -.12);
    const kipp = [-W + .5, 0, 0]; an(s, relief(k, .012, .008), "farbe", "#f4ead2", [-.2, .1, -.02], kipp); const l = new T.Shape(); l.moveTo(-.1, -.12); l.quadraticCurveTo(0, -.105, .1, -.125); l.quadraticCurveTo(.085, 0, .11, .11); l.quadraticCurveTo(0, .1, -.095, .125); l.quadraticCurveTo(-.115, 0, -.1, -.12); an(s, relief(l, .004, .004), "farbe", "#b57a45", [.02, .1, -.05], kipp);
    for (const [x, z, b, f] of [[-.2, -.02, .055, "#5a4030"], [.02, -.05, .13, "#4a2c18"]]) for (let i = 0; i < 5; i++) { const v = .05 - i * .026; an(s, new T.BoxGeometry(b - (i % 2) * .015, .005, .003), "farbe", f, [x, .1 + v * Math.sin(.5) + .016, z - v * Math.cos(.5) + .012], kipp); }
    an(s, rohr([[.2, .02, .2], [.21, .07, .02], [.19, .15, -.2]], .006, 12, 6), "farbe", "#8f9a4c"); for (let i = 0; i < 13; i++) { const t = i / 12, y = .03 + t * .11, z = .16 - t * .34; for (const w of [-1, 1]) { const b = new T.Shape(); b.moveTo(0, 0); b.quadraticCurveTo(.04, .014, .1 - t * .04, .004); b.quadraticCurveTo(.04, -.008, 0, 0); an(s, tief(b, .002), "farbe", i % 2 ? "#6b854d" : "#7f9a57", [.2, y, z], [-W + .3, 0, w > 0 ? .5 : Math.PI - .5]); } }
    an(s, drechsel([[0, 0], [.035, 0], [.042, .02], [.03, .045], [.018, .05]], 18), "farbe", "#2c727a", [-.03, .014, .21]); an(s, rohr([[-.03, .05, .21], [.03, .13, .19], [.06, .17, .18]], .005, 6, 6), "farbe", "#d9b67e");
  },
  s => {                                          // Das fertige Buch
    boden(s, "#8a5230"); for (const w of [-1, 1]) an(s, rund(.3, .012, .26, .005), "holz", "#a9683a", [0, .11, 0], [0, 0, w * .62]);
    an(s, rund(.33, .055, .24, .006), "farbe", "#f3e3bd", [0, .235, 0]); for (const y of [.204, .267]) an(s, rund(.35, .012, .26, .005), "lack", F.petrol, [0, y, 0]); an(s, new T.CylinderGeometry(.038, .038, .26, 16, 1, false, Math.PI, Math.PI), "lack", F.petrol, [-.165, .235, 0], [W, 0, 0]); an(s, relief(sternForm(.075), .003, .002, 1), "messing", F.gold, [0, .273, 0], [-W, 0, 0]);
    for (const a of [-1, 1]) for (const b of [-1, 1]) an(s, relief(sternForm(.02), .002, .002, 1), "messing", F.gold, [a * .14, .273, b * .1], [-W, 0, 0]);
  }
];

/* ---------- Der Weg der Pilger ---------- */
export const PILGERWEG = [
  s => { boden(s); for (const w of [-.17, .17]) { kiste(s, .08, .3, .1, F.stein, w, .014, 0); kiste(s, .1, .03, .12, F.sand, w, .014, 0); } kiste(s, .48, .06, .13, F.petrolHell, 0, .31, 0); kiste(s, .52, .02, .15, F.sand, 0, .37, 0); an(s, relief(sternForm(.026), .006, .004), "messing", F.gold, [0, .34, .066]); for (const x of [-.06, .05]) { an(s, rund(.09, .035, .07, .012), "farbe", "#fbf4e4", [x, .034, .18]); an(s, rund(.085, .025, .065, .01), "farbe", "#f3ead8", [x, .062, .18]); } },
  s => { an(s, new T.CylinderGeometry(.335, .34, .016, 48), "marmor", "#fbf2e0", [0, .008, 0]); for (const r of [.24, .3]) an(s, new T.TorusGeometry(r, .003, 5, 60), "farbe", "#c9b48c", [0, .017, 0], [W, 0, 0]); kiste(s, .25, .3, .25, "#1d1a1a", 0, .014, 0, .006); kiste(s, .256, .034, .256, F.gold, 0, .225, 0, .003); kiste(s, .06, .12, .004, "#c9983c", .06, .05, .126, .001); an(s, new T.TorusGeometry(.17, .012, 8, 30, Math.PI), "marmor", "#f3ead8", [-.13, .03, 0], [-W, 0, W]); },
  s => { boden(s, "#eadcc0"); for (const [w, h] of [[-1, 1.1], [1, .85]]) { an(s, huegel(.14, h), "farbe", FELS, [w * .19, .008, -.03]); an(s, huegel(.07, .8, 1), "farbe", "#a57c4c", [w * .24, .008, .08]); } for (let i = 0; i < 6; i++) for (const z of [.1, .16]) kiste(s, .034, .003, .02, F.petrolHell, -.13 + i * .052, .015, z, .001); an(s, new T.CylinderGeometry(.035, .035, .01, 18), "lack", MEER, [0, .02, -.06]); an(s, new T.TorusGeometry(.038, .008, 6, 20), "farbe", F.stein, [0, .022, -.06], [W, 0, 0]); },
  s => { boden(s); an(s, huegel(.23, .95, 3), "farbe", FELS, [0, .008, -.05]); kiste(s, .032, .1, .032, "#f3ead8", 0, .215, -.05, .004); for (let i = 0; i < 12; i++) { const w = .25 + i * .24, x = Math.cos(w) * .27, z = Math.sin(w) * .22 + .04; an(s, new T.ConeGeometry(.028, .045, 4), "farbe", "#fbf4e4", [x, .036, z], [0, W / 2 + i, 0]); } },
  s => { boden(s); for (const [w, h] of [[-.2, .2], [0, .25], [.2, .3]]) { an(s, new T.CylinderGeometry(.075, .08, .025, 22), "farbe", "#e7d3aa", [w, .026, 0]); an(s, rund(.07, h, .055, .012), "farbe", F.stein, [w, .03 + h / 2, 0]); } for (let i = 0; i < 16; i++) an(s, huegel(.011, .8, 0), "farbe", "#8f7352", [-.22 + (i * .37 % .44), .016, .12 + (i * .23 % .13)]); }
];

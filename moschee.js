/* Hof und Gebetsraum. Beide haben ihre eigene Szene mit eigenem Licht.
   Durch die offene Tür sieht man von einer in die andere. */
import * as T from "./vendor/three/three.module.min.js";
import { zufall, zierTafel } from "./muster.js";
import { spiegelraum } from "./kirchenstoffe.js";
import { drechsel, eckig, relief, rohr } from "./feinformen.js";
import { hofEinrichten, dingeBauen } from "./einrichtung.js";
import { F, Sammler, bogenForm, bogenLoch, rahmenForm, rechteck, tief, flach, mitLoechern, sternForm, zackenForm, aufMass, laterne, keilsteine, saeulchen, sternGitter, LINKS, RECHTS } from "./bauteile.js";

export const TUER = [0, 2, 2.05, 3.2];              // Mitte, Breite, Kämpfer, Scheitel
const W = Math.PI / 2;
export const TAFEL_Y = [1.32, .85, .38];      // Höhen der drei Holztafeln an der Tür

const HELL = "#f3e4c6", ROT = "#c88a62";

/* Münze mit Rand und Stern */
function praegen(s, x, y, z, farbe, dreh, beide) {
  s.dazu(drechsel([[0, 0], [.041, 0], [.0435, .0025], [.0435, .0145], [.041, .017], [.0355, .017], [.034, .0142], [0, .0142]], 18), "messing", { farbe, ort: [x, y, z] });
  s.dazu(flach(sternForm(.024)), "farbe", { farbe: "#fbdc8e", ort: [x, y + .0156, z], dreh: [-W, 0, dreh] }); if (beide) s.dazu(flach(sternForm(.024)), "farbe", { farbe: "#fbdc8e", ort: [x, y - .0008, z], dreh: [W, 0, dreh] });
}
export function hofBauen(mat, renderer) {
  const szene = new T.Scene();
  szene.environment = spiegelraum(renderer); szene.environmentIntensity = .7;
  const himmelslicht = new T.HemisphereLight("#ffffff", "#d9b48a", 1.7);
  const sonne = new T.DirectionalLight("#ffe0a8", 2);
  sonne.castShadow = true;
  sonne.shadow.mapSize.set(2048, 2048);
  Object.assign(sonne.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 70 });
  sonne.shadow.bias = -.0006; sonne.shadow.normalBias = .04;
  sonne.target.position.set(0, 0, 6);
  szene.add(himmelslicht, sonne, sonne.target);

  const s = new Sammler(mat);
  /* Boden und Mauern */
  s.matte(16.6, 14.3, "boden", [0, 0, 7.15], { uv: "welt", farbe: "#ffe8ca" });
  s.dazu(tief(mitLoechern(rechteck(-8, 0, 8, 5.3), bogenLoch(...TUER, .001)), .34, 10), "putz", { farbe: F.putz, ort: [0, 0, -.34] });
  s.kasten(16.4, .22, .5, "farbe", [0, 5.35, -.08], { farbe: F.sand, r: .05 });
  s.kasten(16.2, .34, .03, "stuck", [0, 4.88, .012], { farbe: "#fff0d8" });
  for (let i = 0; i < 27; i++) { const f = new T.Shape(), x = -7.8 + i * .6; for (const [j, [a, b]] of [[-.24, 0], [.24, 0], [.24, .14], [.15, .14], [.15, .28], [.07, .28], [0, .4], [-.07, .28], [-.15, .28], [-.15, .14], [-.24, .14]].entries()) f[j ? "lineTo" : "moveTo"](a, b); f.closePath(); s.dazu(relief(f, .12, .012, 1), "marmor", { farbe: i % 2 ? HELL : F.sand, ort: [x, 5.46, -.14] }); }
  s.kasten(16.2, .12, .4, "farbe", [0, 5.14, -.05], { farbe: F.stein });
  for (const x of [-7, -4.7, 4.7, 7]) s.dazu(drechsel([[0, -.34], [.04, -.3], [.03, -.26], [.09, -.16], [.13, 0], [.17, .1], [.17, .2]], 20), "marmor", { farbe: F.sand, ort: [x, 4.86, .06] });
  for (const [x, b] of [[-4.95, 5.9], [4.95, 5.9]]) s.kasten(b, .3, .03, "fries", [x, 2.05, .015]);
  for (const [x, b] of [[-4.62, 6.76], [4.62, 6.76]]) s.kasten(b, .3, .06, "farbe", [x, .15, .03], { farbe: F.sand });
  /* Türrahmen mit Kacheln */
  s.dazu(tief(mitLoechern(rechteck(-1.62, 0, 1.62, 3.86), bogenLoch(TUER[0], 2.5, TUER[2], 3.52, .001)), .05, 10), "kachel", { ort: [0, 0, 0] });
  keilsteine(s, TUER, .27, .12, [HELL, F.petrolHell], { ort: [0, 0, .01] }, { n: 9 });
  s.dazu(tief(rahmenForm(...TUER, .03), .5, 14), "marmor", { farbe: HELL, ort: [0, 0, -.36] });
  for (const [a, h, d, t, st, f] of [[1.62, 3.86, .06, .12, "marmor", F.sand], [1.68, 3.92, .17, .07, "stuck", "#fff3df"], [1.85, 4.09, .06, .13, "marmor", HELL]]) s.dazu(relief(mitLoechern(rechteck(-a - d, 0, a + d, h + d), new T.Path(rechteck(-a, .001, a, h).getPoints().reverse())), t, .012), st, { farbe: f });
  for (const w of [-1, 1]) { saeulchen(s, w * 1.4, .06, .2, 2.12, .085, "#6fa3a3"); s.dazu(relief(sternForm(.16), .02, .012), "messing", { farbe: F.gold, ort: [w * 1.22, 3.48, .05] }); }
  s.kasten(2.3, .06, .5, "farbe", [0, .03, -.1], { farbe: F.stein, kante: true });

  /* Seitenmauern mit Bögen. Rechts in der Mitte ist das Fenster. */
  for (const seite of [-1, 1]) {
    const loch = seite > 0 ? [bogenLoch(7, 1.5, 1.95, 2.72, 1)] : [];
    s.dazu(tief(mitLoechern(rechteck(0, 0, 14, 3.2), ...loch), .3), "putz", { farbe: "#EBCB98", ort: [seite > 0 ? 8.1 : -7.8, 0, 0], dreh: RECHTS });
    s.dazu(tief(mitLoechern(rechteck(0, 0, 14, 3.2), ...[2.6, 7, 11.4].map(z => bogenLoch(z, 3.2, 1.65, 2.8, .001))), .34), "putz", { farbe: F.putz, ort: [seite > 0 ? 7.72 : -7.38, 0, 0], dreh: RECHTS });
    for (const z of [2.6, 7, 11.4]) {
      keilsteine(s, [z, 3.2, 1.65, 2.8], .2, .05, [HELL, ROT], { ort: [seite * 7.375, 0, 0], dreh: seite > 0 ? RECHTS : [0, W, 0], ...(seite < 0 ? { ort: [-7.375, 0, 2 * z] } : {}) }, { n: 10 });
      for (const w of [-1, 1]) saeulchen(s, seite * 7.46, 0, z + w * 1.52, 1.7, .07, HELL, "#e6c79a");
    }
    s.kasten(.95, .16, 14.3, "farbe", [seite * 7.72, 3.27, 7.1], { farbe: F.sand, r: .05 }); s.kasten(.06, .24, 14, "stuck", [seite * 7.36, 3.04, 7], { farbe: "#fff0d8" });
    s.dazu(new T.PlaneGeometry(14, .5), "saum", { uv: "eigen", ort: [seite * 7.1, .012, 7], dreh: [-W, 0, seite * -W] });
  }
  s.kasten(16.4, 3.2, .3, "putz", [0, 1.6, 14.15], { farbe: F.putz });
  s.kasten(16.6, .16, .5, "farbe", [0, 3.27, 14.15], { farbe: F.sand, kante: true });
  keilsteine(s, [0, 1.8, 1.9, 2.7], .2, .08, [HELL, ROT], { ort: [0, 0, 14.0], dreh: [0, Math.PI, 0] });
  s.dazu(aufMass(flach(bogenForm(0, 1.8, 1.9, 2.7))), "tuer", { uv: "eigen", ort: [0, 0, 13.97], dreh: [0, Math.PI, 0] });
  s.dazu(new T.PlaneGeometry(16, .6), "saum", { uv: "eigen", ort: [0, .011, .3], dreh: [-W, 0, Math.PI] });

  /* Station 2: Waschplatz */
  s.dazu(relief(rahmenForm(7, 2.7, 1.55, 2.45, .1), .08, .014, 14), "marmor", { farbe: HELL, ort: [-7.78, 0, 14], dreh: LINKS });
  s.dazu(flach(bogenForm(7, 2.7, 1.55, 2.45)), "kachel", { ort: [-7.78, 0, 14], dreh: LINKS });
  s.kasten(.1, .5, 2.7, "farbe", [-7.74, .95, 7], { farbe: F.stein, kante: true });
  /* Marmorbecken mit Rand und Wasser, vorn verziert */
  s.kasten(.55, .5, 2.8, "marmor", [-7.44, .33, 7], { farbe: F.stein }); s.kasten(.62, .1, 2.9, "marmor", [-7.42, .06, 7], { farbe: "#dcc59c", r: .03 });
  for (const [b, t, x, z] of [[.1, 2.92, -7.14, 7], [.1, 2.92, -7.7, 7], [.64, .12, -7.42, 5.6], [.64, .12, -7.42, 8.4]]) s.kasten(b, .11, t, "marmor", [x, .64, z], { farbe: "#fbf0da", r: .035 });
  s.matte(.5, 2.72, "lack", [-7.42, .655, 7], { farbe: "#4f9aa4" });
  for (let i = 0; i < 7; i++) { s.dazu(relief(sternForm(.13), .012, .01), "marmor", { farbe: "#fbf0da", ort: [-7.165, .36, 5.86 + i * .38], dreh: LINKS }); s.dazu(relief(sternForm(.06), .012, .008), "lack", { farbe: F.petrolHell, ort: [-7.148, .36, 5.86 + i * .38], dreh: LINKS }); }
  for (let i = 0; i < 4; i++) {
    const z = 7.99 - i * .66;
    /* Hahn: Rosette, geschwungenes Rohr, Griff mit Stern */
    const m = (geo, ort = [0, 0, 0], dreh) => s.dazu(geo, "messing", { farbe: F.messing, ort, dreh });
    m(drechsel([[0, 0], [.055, 0], [.05, .012], [.028, .022], [.024, .05]], 20), [-7.7, 1.02, z], [0, 0, -W]); m(rohr([[-7.68, 1.02, z], [-7.6, 1.025, z], [-7.53, 1.02, z], [-7.5, .98, z], [-7.5, .93, z]], .018, 18, 10)); m(drechsel([[.022, 0], [.026, .01], [.02, .024]], 16), [-7.5, .92, z]);
    m(drechsel([[.016, 0], [.022, .02], [.012, .04], [.012, .07]], 14), [-7.6, 1.03, z]); m(relief(sternForm(.045), .008, .004), [-7.6, 1.1, z], [-W, 0, 0]);
    s.kasten(.03, .42, .42, "farbe", [-7.77, 1.52, z], { farbe: F.creme, kante: true });
    hocker(s, -6.62, z);
  }
  /* Station 3: Spendenkasse, daneben der Tisch mit 40 Münzen */
  s.kasten(.7, .42, .5, "farbe", [2.5, .21, .6], { farbe: F.stein, r: .025 });
  for (const [b, h, y] of [[.6, .05, .5], [.6, .05, 1.06]]) s.kasten(b, h, .44, "holz", [2.5, y, .6], { farbe: F.brettDunkel });
  for (const a of [-1, 1]) for (const y of [.55, 1.02]) s.dazu(relief(sternForm(.035), .006, .005), "messing", { farbe: F.gold, ort: [2.5 + a * .235, y, .803] });
  s.kasten(.62, .05, .44, "farbe", [2.5, .445, .6], { farbe: F.sand });
  s.brett(.56, .62, .4, [2.5, .78, .6], { farbe: F.brett });
  s.dazu(aufMass(new T.PlaneGeometry(.44, .44)), "schnitzerei", { uv: "eigen", ort: [2.5, .78, .805] });
  s.brett(1.2, .06, .62, [3.75, .74, .65]);
  for (const x of [3.22, 4.28]) for (const z of [.42, .88]) s.brett(.07, .72, .07, [x, .36, z], { farbe: F.brettDunkel });
  s.kasten(1.1, .1, .5, "holz", [3.75, .67, .65], { farbe: F.brettDunkel });
  for (let i = 0; i < 39; i++) praegen(s, 3.24 + (i % 10) * .113, .77, .47 + Math.floor(i / 10) * .118, i % 3 ? "#e8b04a" : "#d89a34", i * .7);
  /* Station 4: geschnitztes Fenster mit Mondsichel */
  keilsteine(s, [7, 1.5, 1.95, 2.72], .15, .06, [HELL, F.petrolHell], { ort: [7.8, 0, 0], dreh: RECHTS }, { u: 1 });
  s.kasten(.36, .12, 2, "farbe", [7.68, .95, 7], { farbe: F.sand, kante: true });
  sternGitter(s, 7, 1.5, 1, 1.72, { ort: [7.95, 0, 0], dreh: RECHTS });
  s.dazu(relief(sichel(.27), .03, .014, 20), "farbe", { farbe: F.gold, kante: true, ort: [7.9, 1.98, 7], dreh: RECHTS });
  /* Station 1: Schuhregal */
  for (const x of [-3.08, -1.92]) s.brett(.05, 1.05, .36, [x, .525, .6], { farbe: F.brettDunkel });
  for (const y of [.1, .43, .76, 1.05]) s.brett(1.2, .045, .38, [-2.5, y, .6]);
  schuhpaar(s, -2.75, .785, "#7d4326"); schuhpaar(s, -2.25, .785, "#efe6d4");
  schuhpaar(s, -2.75, .455, "#35577d"); schuhpaar(s, -2.25, .455, "#a9743c");

  /* Baum, Bank, Töpfe, Laternen */
  s.dazu(eckig([[0, 0], [1.08, 0], [1.08, .06], [1.0, .09], [.97, .32], [1.06, .36], [1.06, .42], [.84, .42], [.84, .3]], 8), "marmor", { farbe: F.stein, ort: [-5, 0, 11.5] });
  for (let i = 0; i < 8; i++) { const w = i * Math.PI / 4; s.dazu(relief(sternForm(.1), .01, .008), "lack", { farbe: F.petrolHell, ort: [-5 + Math.sin(w) * .912, .21, 11.5 + Math.cos(w) * .912], dreh: [0, w, 0] }); }
  s.saeule(.84, .84, .02, "farbe", [-5, .41, 11.5], { farbe: "#6d4a2f" }, 8);
  /* Knorriger Olivenbaum */
  for (const [p, q] of [[[[-5, .35, 11.5], [-5.06, .8, 11.48], [-4.96, 1.2, 11.54], [-5.02, 1.6, 11.5]], .13], [[[-5.02, 1.5, 11.5], [-4.85, 1.8, 11.44], [-4.6, 2.2, 11.4]], .07], [[[-5, 1.4, 11.5], [-5.2, 1.8, 11.56], [-5.5, 2.25, 11.64]], .07], [[[-5, 1.5, 11.5], [-4.98, 2, 11.7], [-4.9, 2.4, 11.95]], .06], [[[-5.02, 1.5, 11.5], [-5.08, 2, 11.3], [-5.1, 2.35, 11]], .06]]) s.dazu(rohr(p, q, 12, 9), "holz", { farbe: "#8f7258" });
  for (let i = 0; i < 6; i++) { const w = i * 1.05; s.dazu(rohr([[-5 + Math.cos(w) * .08, .75, 11.5 + Math.sin(w) * .08], [-5 + Math.cos(w) * .15, .5, 11.5 + Math.sin(w) * .15], [-5 + Math.cos(w) * .34, .41, 11.5 + Math.sin(w) * .34]], .035, 8, 6), "holz", { farbe: "#7f634b" }); }
  for (const [x, y, z, r] of [[-5, 2.75, 11.5, .72], [-4.4, 2.4, 11.3, .52], [-5.6, 2.42, 11.7, .55], [-5.1, 2.35, 10.95, .48], [-4.9, 2.4, 12.05, .5], [-4.6, 2.95, 11.7, .45]])
    s.dazu(blaetterball(r), "farbe", { farbe: ["#7c9358", "#6b854d", "#8aa165"][Math.floor(zufall() * 3)], ort: [x, y, z] });
  s.brett(1.9, .07, .45, [4.9, .46, 11.9]);
  for (const x of [4.15, 5.65]) s.brett(.09, .43, .4, [x, .215, 11.9], { farbe: F.brettDunkel });
  for (const [x, z] of [[-6.4, .75], [6.3, .75], [-1.7, 13.4], [1.7, 13.4]]) {
    s.saeule(.3, .2, .48, "farbe", [x, .24, z], { farbe: F.terra }, 12); s.saeule(.33, .33, .07, "farbe", [x, .5, z], { farbe: "#c0674a" }, 12);
    for (let i = 0; i < 5; i++) s.dazu(blaetterball(.17 + zufall() * .1), "farbe", { farbe: i % 2 ? "#6b854d" : "#7f9a57", ort: [x + (zufall() - .5) * .34, .66 + zufall() * .32, z + (zufall() - .5) * .34] });
  }
  for (const x of [-4.7, 4.7]) laterne(s, x, 3.35, .32, 4.7);
  for (const [x, z, b, t] of [[-2.5, .6, 1.5, .8], [2.5, .6, 1, .9], [3.75, .65, 1.5, .9], [-5, 11.5, 2.7, 2.7], [4.9, 11.9, 2.2, .8], [-6.4, .75, .9, .9], [6.3, .75, .9, .9]]) s.matte(b, t, "fleck", [x, .014, z]);
  hofEinrichten(s);
  const netze = s.bauen(szene, { wirft: true, faengt: true });
  /* Der Deckel der Kasse und die vierzigste Münze sind beweglich. */
  const deckel = new T.Group(), dk = new Sammler(mat);
  dk.brett(.64, .07, .48, [0, 0, .24], { farbe: F.brettDunkel }); dk.kasten(.2, .012, .035, "farbe", [0, .038, .24], { farbe: "#2a150a" });
  dk.bauen(deckel); deckel.position.set(2.5, 1.12, .36); szene.add(deckel);
  const muenze = new T.Group(), mu = new Sammler(mat); praegen(mu, 0, -.008, 0, "#f0b84e", .3, true); mu.bauen(muenze);
  muenze.position.set(3.24 + 9 * .113, .778, .47 + 3 * .118); szene.add(muenze);

  /* Ranken auf den Mauern */
  const ball = blaetterball(1, 14), bluetenForm = blueteBauen(), blatt = [], bluete = [];
  const ranke = (x, z, n) => { for (let i = 0; i < n; i++) { const q = [x + (zufall() - .5) * 1.7, 3.38 - Math.pow(zufall(), 1.7) * 1.05, Math.max(.3, z + (zufall() - .5) * 1.9), .045 + zufall() * .075]; (i % 5 < 2 ? blatt : bluete).push(q); } };
  for (const [x, z] of [[-7.35, 1.3], [7.35, 1.5], [7.4, 10.2], [-7.4, 9.6]]) for (let i = 0; i < 3; i++) ranke(x - Math.sign(x) * (i ? 0 : .1), z + (i - 1) * 1.1, 42);
  for (const [liste, farben, form] of [[blatt, ["#6b854d", "#7f9a57"], ball], [bluete, ["#d8567c", "#ea86a2", "#c93f69"], bluetenForm]]) {
    const netz = new T.InstancedMesh(form, new T.MeshLambertMaterial({ vertexColors: true }), liste.length), m = new T.Matrix4(), dq = new T.Quaternion(), de = new T.Euler();
    netz.castShadow = true;
    liste.forEach(([x, y, z, r], i) => {
      const nah = Math.sign(x) * Math.min(Math.abs(x), y < 3.2 ? 7.35 : 8);
      const g = form === ball ? r * 1.9 : r * 1.25; m.compose(new T.Vector3(nah, y, z), dq.setFromEuler(de.set(zufall() * 6, zufall() * 6, zufall() * 6)), new T.Vector3(g, g, g)); netz.setMatrixAt(i, m); netz.setColorAt(i, new T.Color(farben[i % farben.length]));
    });
    szene.add(netz);
  }

  /* Nachbarhäuser über den Mauern, ohne eigenen Schatten */
  const fern = new Sammler(mat);
  for (const [x, z, b, t, h, d] of [[-14, 1, 6, 8, 4.6, 0], [-15, 10.5, 6, 7, 5.4, 0], [15, 0, 6, 7, 5, 0], [15.5, 12, 6, 8, 4.4, 0], [-6.5, 21, 7, 6, 4.8, 1], [3, 22, 8, 6, 5.4, 1], [12, 21, 6, 6, 4.5, 1], [17, 6, 4, 5, 4.2, 0]]) haus(fern, x, z, b, t, h, d);
  for (const [x, z, r] of [[-11.5, 5.8, 1.6], [12.5, 5.2, 1.3], [12.8, 8.3, 1.5], [-1.5, 19, 1.7], [8, 18.6, 1.4], [-11.5, 15.5, 1.8]]) { fern.dazu(blaetterball(r), "farbe", { farbe: "#7c9358", ort: [x, 3.6, z] }); fern.dazu(blaetterball(r * .7), "farbe", { farbe: "#6b854d", ort: [x + .9, 4.4, z + .5] }); }
  kuppelBauen(fern);
  fern.bauen(szene);

  /* Türflügel: der Drehpunkt liegt am Rahmen */
  const fluegel = [-1, 1].map(seite => {
    const g = new T.Group(), f = new T.Shape(), x = v => -seite * v;
    f.moveTo(x(0), 0); f.lineTo(x(.992), 0); f.lineTo(x(.992), TUER[3] - .012); f.quadraticCurveTo(x(0), TUER[2] + (TUER[3] - TUER[2]) * .66, x(0), TUER[2]); f.closePath();
    const t = new Sammler(mat), geo = aufMass(tief(f, .08, 10));
    if (seite > 0) for (let i = 0, u = geo.attributes.uv; i < u.count; i++) u.setX(i, 1 - u.getX(i));
    t.dazu(geo, "tuer", { uv: "eigen", kante: true, ort: [0, .06, 0] });
    for (const y of [.5, 1.9]) for (let i = 0; i < 5; i++) t.dazu(relief(sternForm(.032), .008, .006), "messing", { farbe: F.messing, ort: [x(.14 + i * .175), y + .06, .08] });
    t.dazu(drechsel([[0, 0], [.07, 0], [.06, .012], [.03, .02], [0, .022]], 22), "messing", { farbe: F.messing, ort: [x(.88), 1.31, .08], dreh: [W, 0, 0] });
    t.dazu(new T.TorusGeometry(.085, .014, 10, 30), "farbe", { farbe: F.messing, ort: [x(.88), 1.22, .115] });
    t.kugel(.035, "farbe", [x(.88), 1.31, .095], { farbe: F.messing });
    t.bauen(g, { wirft: true, faengt: true });
    g.position.set(seite, 0, -.24);
    szene.add(g);
    return g;
  });

  /* Sternmuster auf den Türflügeln: leuchtet beim richtigen Gruß auf, von der Mitte nach außen. */
  const leucht = (farbe, mehr) => new T.MeshBasicMaterial({ color: farbe, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false, ...mehr });
  const umriss = sternForm(.105); umriss.holes.push(sternForm(.082)); const innen = sternForm(.034), musterGeo = [new T.ShapeGeometry(umriss), new T.ShapeGeometry(innen)];
  const musterFeld = [-1, 1].map(seite => {
    const orte = []; for (let j = 0; j < 14; j++) for (let i = 0; i < 4; i++) { const x = .125 + i * .226, y = .2 + j * .226, rand = y > 2 ? 1 - ((y - 2) / 1.32) ** 1.7 : 1; if (x + .06 < rand) orte.push([-seite * (1 - x), y, Math.hypot(x, y - 1.85)]); }
    return musterGeo.map((geo, n) => { const netz = new T.InstancedMesh(geo, leucht(n ? "#fff0bd" : "#ffb642"), orte.length); netz.position.z = .095; netz.visible = false; netz.frustumCulled = false; fluegel[seite < 0 ? 0 : 1].add(netz); return { netz, orte }; });
  }).flat(), mm = new T.Matrix4();
  const sternlicht = (welle, hell = 1) => { for (const { netz, orte } of musterFeld) { netz.visible = hell > .01 && welle > 0; netz.material.opacity = hell * .85; orte.forEach(([x, y, d], i) => { const k = Math.max(0, Math.min(1, welle * 2.6 - d)), g = k * (1.35 - .35 * k); netz.setMatrixAt(i, mm.makeScale(g || .0001, g || .0001, 1).setPosition(x, y, 0)); }); netz.instanceMatrix.needsUpdate = true; } };
  /* Warmes Licht, das durch die offene Tür in den Hof fällt */
  const faecher = new T.BufferGeometry(), LS = 12, LZ = 8, lp = new Float32Array((LS + 1) * (LZ + 1) * 3), lf = new Float32Array(lp.length), li = [];
  for (let j = 0; j <= LZ; j++) for (let i = 0; i <= LS; i++) if (i < LS && j < LZ) { const o = j * (LS + 1) + i; li.push(o, o + LS + 1, o + 1, o + 1, o + LS + 1, o + LS + 2); }
  faecher.setAttribute("position", new T.BufferAttribute(lp, 3)); faecher.setAttribute("color", new T.BufferAttribute(lf, 3)); faecher.setIndex(li);
  const boden = new T.Mesh(faecher, leucht("#ffa544", { vertexColors: true })); boden.position.y = .022; boden.frustumCulled = false; boden.visible = false; boden.renderOrder = 2; szene.add(boden);
  let glanz = .35;
  const tuerlicht = (t, k = glanz) => {
    glanz = k; const w = Math.min(1, t * 1.75 / W), breit = 1 - Math.cos(w * W) * .995; boden.visible = t > .001 && k > .01;
    for (let j = 0; j <= LZ; j++) for (let i = 0; i <= LS; i++) { const o = (j * (LS + 1) + i) * 3, u = i / LS * 2 - 1, v = j / LZ, h = (1 - u * u) ** .8 * (1 - v) ** 1.5 * k; lp[o] = u * (breit * .97 + v * 1.7 * (.25 + .75 * breit)); lp[o + 2] = -.3 + v * 5.2; lf[o] = lf[o + 1] = lf[o + 2] = h; }
    faecher.attributes.position.needsUpdate = faecher.attributes.color.needsUpdate = true;
  };

  /* Der erloschene Stern über der Tür. Jede Zacke ist ein eigenes Teil. */
  const stern = new T.Group(), sr = .5;
  stern.position.set(0, 4.5, .07);
  const ring = new Sammler(mat);
  ring.dazu(tief(sternForm(sr * 1.16), .05), "farbe", { farbe: F.brettDunkel, kante: true, ort: [0, 0, -.06] });
  ring.dazu(tief(sternForm(sr * .27, 8), .05), "farbe", { farbe: F.sand, ort: [0, 0, 0], dreh: [0, 0, Math.PI / 8] });
  ring.bauen(stern);
  const zacken = [...Array(8)].map((_, i) => {
    const n = new T.Mesh(tief(zackenForm(i, sr), .035), new T.MeshBasicMaterial({ color: "#4c5a5c", toneMapped: false }));
    n.add(new T.LineSegments(new T.EdgesGeometry(n.geometry, 30), mat.linie));
    stern.add(n); return n;
  });
  szene.add(stern);

  /* Zwei Paar Schuhe vor der Tür */
  const schuhe = [["#2c727a", -.62, 1.25, .25], ["#b4573a", .3, 1.35, -.3]].map(([farbe, x, z, w]) => {
    const g = new T.Group(), t = new Sammler(mat);
    schuhpaar(t, 0, 0, farbe, 0); t.bauen(g, { wirft: false });
    g.position.set(x, .012, z); g.rotation.y = w; szene.add(g); return g;
  });

  /* Ständer mit den drei Holztafeln, nur bei Station 1 zu sehen */
  const staender = new T.Group(), st = new Sammler(mat);
  for (const x of [-1.02, 1.02]) { st.brett(.07, 1.6, .07, [x, .8, 0], { farbe: F.brettDunkel }); st.brett(.08, .06, .5, [x, .03, 0], { farbe: F.brettDunkel }); }
  for (const y of TAFEL_Y) st.brett(2.04, .05, .13, [0, y - .225, .05], { farbe: F.brettDunkel });
  st.bauen(staender); staender.position.set(-.35, 0, 1.9); staender.visible = false; szene.add(staender);
  const tafeln = TAFEL_Y.map((y, i) => {
    const g = zierTafel(INHALTE.stationen[1].raetsel[0].antworten[i].text, 1.9, .4);
    g.position.set(-.35, y, 1.97); g.visible = false; szene.add(g); return g;
  });
  const dinge = dingeBauen(mat, szene);

  return { szene, netze, sonne, himmelslicht, fluegel, stern, zacken, schuhe, staender, tafeln, sternlicht, tuerlicht, dinge, deckel, muenze, TUER, neuSpiegeln() { szene.environment = spiegelraum(renderer); } };
}

/* ---------- Kleinteile ---------- */
export function hocker(s, x, z) {
  s.brett(.34, .05, .34, [x, .4, z], { r: .02 }); s.brett(.27, .06, .27, [x, .35, z], { farbe: F.brettDunkel });
  for (const a of [-.12, .12]) for (const b of [-.12, .12]) s.brett(.05, .38, .05, [x + a, .19, z + b], { farbe: F.brettDunkel, kante: false });
}
export function schuhpaar(s, x, y, farbe, z = .6) {
  for (const w of [-1, 1]) {
    const f = new T.Shape(); f.moveTo(-.13, .02); f.lineTo(.13, .02); f.quadraticCurveTo(.15, .06, .09, .075); f.quadraticCurveTo(.02, .085, -.02, .13); f.lineTo(-.12, .135); f.quadraticCurveTo(-.145, .08, -.13, .02);
    const g = new T.ExtrudeGeometry(f, { depth: .05, bevelEnabled: true, bevelSize: .014, bevelThickness: .018, bevelSegments: 2, curveSegments: 4 }); g.translate(0, 0, -.025);
    s.dazu(g, "farbe", { farbe, ort: [x + w * .075, y, z], dreh: [0, -W, 0] });
    s.kasten(.095, .024, .3, "farbe", [x + w * .075, y + .012, z], { farbe: "#efe3cb" });
    s.kasten(.05, .012, .1, "farbe", [x + w * .075, y + .146, z - .075], { farbe: "#3a2417" });
  }
}
/* Ein Büschel aus einzelnen Blättern um einen dunklen Kern */
export function blaetterball(r, menge = Math.round(70 + Math.min(1.5, r) * 170)) {
  const p = [], n = [], c = [], o = new T.Object3D(), v = new T.Vector3(), l = menge < 20 ? r * .8 : Math.min(.2, .05 + r * .16), b = l * .36;
  if (menge > 20) { const k = new T.IcosahedronGeometry(r * .74, 1), a = k.attributes.position; k.computeVertexNormals(); for (let i = 0; i < a.count; i++) { p.push(a.getX(i), a.getY(i) * .9, a.getZ(i)); n.push(k.attributes.normal.getX(i), k.attributes.normal.getY(i), k.attributes.normal.getZ(i)); c.push(.5, .55, .5); } }
  for (let i = 0; i < menge; i++) {
    const y = 1 - 2 * (i + .5) / menge, w = i * 2.39996, q = Math.sqrt(1 - y * y), d = r * (.72 + zufall() * .28), nx = q * Math.cos(w), nz = q * Math.sin(w), hell = .72 + zufall() * .5;
    o.position.set(nx * d, y * d * .9, nz * d); o.lookAt(o.position.x + nx + (zufall() - .5) * 1.3, o.position.y + y + (zufall() - .3) * 1.3, o.position.z + nz + (zufall() - .5) * 1.3); o.rotateZ(zufall() * 6.3); o.updateMatrix();
    const s = [[0, -l / 2, 0], [b, 0, l * .12], [0, l / 2, l * .05], [-b, 0, l * .12]].map(a => v.set(...a).applyMatrix4(o.matrix).toArray());
    for (const k of [0, 1, 2, 0, 2, 3, 0, 2, 1, 0, 3, 2]) { p.push(...s[k]); n.push(nx, y, nz); c.push(hell, hell, hell * .9); }
  }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(n, 3)); g.setAttribute("color", new T.Float32BufferAttribute(c, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2));
  return g;
}
/* Blüte aus vier gewölbten Blättern mit gelber Mitte */
function blueteBauen() {
  const p = [], n = [], c = [];
  for (let i = 0; i < 4; i++) { const w = i * W, P = (r, a, h) => [r * Math.cos(w + a), r * Math.sin(w + a), h]; for (const t of [[P(.1, 0, 0), P(.75, -.6, .2), P(1.1, 0, .45)], [P(.1, 0, 0), P(1.1, 0, .45), P(.75, .6, .2)]]) for (const f of [t, [t[0], t[2], t[1]]]) f.forEach((q, k) => { p.push(...q); n.push(q[0] * .5, q[1] * .5, .8); const h = q[2] ? 1 : .7; c.push(h, h, h); }); }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(n, 3)); g.setAttribute("color", new T.Float32BufferAttribute(c, 3)); g.normalizeNormals(); return g;
}
/* Über der Mauer: die Kuppel des Gebetsraums mit Mondsichel. Einen Turm hat diese Moschee nicht, das ist im Finale eine Frage. */
function spitze(s, x, y, z, g) {
  s.dazu(drechsel([[.02, 0], [.16, .02], [.2, .16], [.06, .3], [.12, .42], [.04, .54], [.03, .8]].map(p => p.map(q => q * g)), 20), "messing", { farbe: F.gold, ort: [x, y, z] });
  s.dazu(relief(sichel(.26 * g), .04 * g, .015), "messing", { farbe: F.gold, ort: [x, y + 1.05 * g, z], dreh: [0, 0, W] });
}
function kuppelBauen(s) {
  const z = -7, wieder = (g, u, v) => { const a = g.attributes.uv; for (let i = 0; i < a.count; i++) a.setXY(i, a.getX(i) * u, a.getY(i) * v); return g; };
  s.dazu(eckig([[4, 4.6], [4, 5.9], [4.15, 5.95], [4.15, 6.1], [3.4, 6.2]], 8), "putz", { farbe: F.putz, ort: [0, 0, z] });
  s.dazu(drechsel([[3.1, 6.1], [3.1, 7.2]], 48), "putz", { farbe: "#f9e9cc", ort: [0, 0, z] }); for (const [r, y, h] of [[3.18, 6.2, .1], [3.2, 7.2, .12]]) s.dazu(new T.TorusGeometry(r, h, 10, 64), "marmor", { farbe: F.sand, ort: [0, y, z], dreh: [W, 0, 0] });
  for (let i = 0; i < 16; i++) { const w = (i + .5) * Math.PI / 8, d = [0, w, 0], o = q => [Math.sin(w) * q, 0, z + Math.cos(w) * q]; s.dazu(flach(bogenForm(0, .5, 6.75, 7.02, 6.36)), "farbe", { farbe: "#24454d", ort: o(3.115), dreh: d }); s.dazu(relief(rahmenForm(0, .5, 6.75, 7.02, .08, 6.36), .04, .01, 6), "marmor", { farbe: HELL, ort: o(3.08), dreh: d }); }
  const p = []; for (let i = 0; i <= 20; i++) { const t = i / 20, w = t * W; p.push([3.12 * Math.pow(Math.cos(w), .92), 7.25 + 3.3 * Math.pow(Math.sin(w), 1.05)]); }
  s.dazu(wieder(drechsel(p, 64), 26, 7), "kachel", { uv: "eigen", farbe: "#d9f0ee", ort: [0, 0, z] }); spitze(s, 0, 10.5, z, 1.1);
}
function sichel(r) {
  const f = new T.Shape(); f.absarc(0, 0, r, .75, Math.PI * 2 - .75, false);
  const ex = r * Math.cos(.75), ey = r * Math.sin(.75), c = r * .42, q = Math.hypot(ex - c, ey), a = Math.atan2(ey, ex - c);
  f.absarc(c, 0, q, -a, a - Math.PI * 2 + Math.PI * 2, true); f.closePath(); return f;
}

function haus(s, x, z, b, t, h, quer) {
  s.kasten(b, h, t, "backstein", [x, h / 2, z]);
  const lang = quer ? b : t, kurz = quer ? t : b, dach = kurz * .42, f = new T.Shape();
  f.moveTo(-kurz / 2, 0); f.lineTo(kurz / 2, 0); f.lineTo(0, dach); f.closePath();
  s.dazu(tief(f, lang), "backstein", quer ? { ort: [x - b / 2, h, z], dreh: [0, W, 0] } : { ort: [x, h, z - t / 2] });
  const schraege = Math.hypot(kurz / 2, dach) + .35, w = Math.atan2(dach, kurz / 2);
  for (const seite of [-1, 1]) {
    const g = new T.BoxGeometry(schraege, .12, lang + .5); g.rotateZ(-seite * w); g.translate(seite * kurz / 4, dach / 2 + .06, 0); if (quer) g.rotateY(W);
    s.dazu(g, "ziegel", { ort: [x, h, z] });
  }
  s.kasten(.5, 1.1, .5, "backstein", [x + (quer ? b / 4 : .5), h + dach + .1, z + (quer ? .5 : t / 4)]);
  /* helle Fenster zur Moschee hin */
  for (let i = -1; i <= 1; i++) {
    const wo = quer ? [x + i * b * .3, h - .8, z - t / 2 - .02] : [x - Math.sign(x) * (b / 2 + .02), h - .8, z + i * t * .3];
    s.kasten(quer ? .9 : .06, 1.1, quer ? .06 : .9, "farbe", wo, { farbe: "#fbf0da" });
    const v = quer ? [wo[0], wo[1], wo[2] - .03] : [wo[0] - Math.sign(x) * .03, wo[1], wo[2]];
    s.kasten(quer ? .7 : .04, .9, quer ? .04 : .7, "farbe", v, { farbe: "#5d8791" });
    s.kasten(quer ? .06 : .08, .9, quer ? .08 : .06, "farbe", v, { farbe: "#fbf0da" });
  }
}

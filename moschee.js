/* Hof und Gebetsraum. Beide haben ihre eigene Szene mit eigenem Licht.
   Durch die offene Tür sieht man von einer in die andere. */
import * as T from "./vendor/three/three.module.min.js";
import { zufall, tafel } from "./muster.js";
import { hofEinrichten, raumEinrichten, dingeBauen } from "./einrichtung.js";
import { F, Sammler, bogenForm, bogenLoch, rahmenForm, rechteck, tief, flach, mitLoechern, sternForm, zackenForm, aufMass, laterne, LINKS, RECHTS } from "./bauteile.js";

const TUER = [0, 2, 2.05, 3.2];              // Mitte, Breite, Kämpfer, Scheitel
const FENSTER_Z = [-3, -7, -11], KACHELN = [[-6.9, -4.4], [-6.9, -9.6], [6.9, -5], [6.9, -9]];
const W = Math.PI / 2;
export const TAFEL_Y = [1.32, .85, .38];      // Höhen der drei Holztafeln an der Tür

export function hofBauen(mat) {
  const szene = new T.Scene();
  const himmelslicht = new T.HemisphereLight("#ffffff", "#d9b48a", 1.7);
  const sonne = new T.DirectionalLight("#ffe0a8", 2);
  sonne.castShadow = true;
  sonne.shadow.mapSize.set(1024, 1024);
  Object.assign(sonne.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 70 });
  sonne.shadow.bias = -.0006; sonne.shadow.normalBias = .04;
  sonne.target.position.set(0, 0, 6);
  szene.add(himmelslicht, sonne, sonne.target);

  const s = new Sammler(mat);
  /* Boden und Mauern */
  s.matte(16.6, 14.3, "boden", [0, 0, 7.15], { uv: "welt" });
  s.dazu(tief(mitLoechern(rechteck(-8, 0, 8, 5.3), bogenLoch(...TUER, .001)), .34, 10), "putz", { farbe: F.putz, ort: [0, 0, -.34] });
  s.kasten(16.4, .22, .5, "farbe", [0, 5.35, -.08], { farbe: F.sand, kante: true });
  s.kasten(16.2, .12, .4, "farbe", [0, 5.14, -.05], { farbe: F.stein });
  for (const x of [-7, -4.7, 4.7, 7]) s.kasten(.26, .42, .34, "farbe", [x, 4.87, .1], { farbe: F.sand, kante: true });
  for (const [x, b] of [[-4.95, 5.9], [4.95, 5.9]]) s.kasten(b, .3, .03, "fries", [x, 2.05, .015]);
  for (const [x, b] of [[-4.62, 6.76], [4.62, 6.76]]) s.kasten(b, .3, .06, "farbe", [x, .15, .03], { farbe: F.sand });
  /* Türrahmen mit Kacheln */
  s.dazu(tief(mitLoechern(rechteck(-1.62, 0, 1.62, 3.86), bogenLoch(TUER[0], 2.5, TUER[2], 3.52, .001)), .05, 10), "kachel", { ort: [0, 0, 0] });
  s.dazu(tief(rahmenForm(...TUER, .27), .13, 10), "farbe", { farbe: F.sand, kante: true });
  s.dazu(tief(mitLoechern(rechteck(-1.76, 0, 1.76, 4), rechteck(-1.62, .001, 1.62, 3.86)), .09), "farbe", { farbe: F.sand, kante: true });
  s.kasten(2.3, .06, .5, "farbe", [0, .03, -.1], { farbe: F.stein, kante: true });

  /* Seitenmauern mit Bögen. Rechts in der Mitte ist das Fenster. */
  for (const seite of [-1, 1]) {
    const loch = seite > 0 ? [bogenLoch(7, 1.5, 1.95, 2.72, 1)] : [];
    s.dazu(tief(mitLoechern(rechteck(0, 0, 14, 3.2), ...loch), .3), "putz", { farbe: "#EBCB98", ort: [seite > 0 ? 8.1 : -7.8, 0, 0], dreh: RECHTS });
    s.dazu(tief(mitLoechern(rechteck(0, 0, 14, 3.2), ...[2.6, 7, 11.4].map(z => bogenLoch(z, 3.2, 1.65, 2.8, .001))), .34), "putz", { farbe: F.putz, ort: [seite > 0 ? 7.72 : -7.38, 0, 0], dreh: RECHTS });
    for (const z of [2.6, 7, 11.4]) s.dazu(tief(rahmenForm(z, 3.2, 1.65, 2.8, .13), .06), "farbe", { farbe: F.sand, kante: true, ort: [seite > 0 ? 7.38 : -7.32, 0, 0], dreh: RECHTS });
    s.kasten(.95, .16, 14.3, "farbe", [seite * 7.72, 3.27, 7.1], { farbe: F.sand, kante: true });
    s.dazu(new T.PlaneGeometry(14, .5), "saum", { uv: "eigen", ort: [seite * 7.1, .012, 7], dreh: [-W, 0, seite * -W] });
  }
  s.kasten(16.4, 3.2, .3, "putz", [0, 1.6, 14.15], { farbe: F.putz });
  s.kasten(16.6, .16, .5, "farbe", [0, 3.27, 14.15], { farbe: F.sand, kante: true });
  s.dazu(tief(rahmenForm(0, 1.8, 1.9, 2.7, .2), .1), "farbe", { farbe: F.sand, kante: true, ort: [0, 0, 13.92] });
  s.dazu(aufMass(flach(bogenForm(0, 1.8, 1.9, 2.7))), "tuer", { uv: "eigen", ort: [0, 0, 13.97], dreh: [0, Math.PI, 0] });
  s.dazu(new T.PlaneGeometry(16, .6), "saum", { uv: "eigen", ort: [0, .011, .3], dreh: [-W, 0, Math.PI] });

  /* Station 2: Waschplatz */
  s.dazu(tief(rahmenForm(7, 2.7, 1.55, 2.45, .1), .1), "farbe", { farbe: F.sand, kante: true, ort: [-7.7, 0, 0], dreh: RECHTS });
  s.dazu(flach(bogenForm(7, 2.7, 1.55, 2.45)), "kachel", { ort: [-7.78, 0, 14], dreh: LINKS });
  s.kasten(.1, .5, 2.7, "farbe", [-7.74, .95, 7], { farbe: F.stein, kante: true });
  s.kasten(.62, .1, 2.9, "farbe", [-7.42, .62, 7], { farbe: "#efe0c2", kante: true });
  s.kasten(.55, .57, 2.8, "farbe", [-7.42, .285, 7], { farbe: F.stein, kante: true });
  s.matte(.42, 2.6, "farbe", [-7.42, .675, 7], { farbe: "#5fa3ab" });
  for (let i = 0; i < 4; i++) {
    const z = 7.99 - i * .66;
    s.dazu(new T.CylinderGeometry(.025, .025, .2, 8), "farbe", { farbe: F.messing, ort: [-7.6, 1.02, z], dreh: [0, 0, W] });
    s.saeule(.02, .024, .1, "farbe", [-7.5, .97, z], { farbe: F.messing }, 8);
    s.kasten(.02, .02, .12, "farbe", [-7.6, 1.08, z], { farbe: F.messing });
    s.kasten(.03, .42, .42, "farbe", [-7.77, 1.52, z], { farbe: F.creme, kante: true });
    hocker(s, -6.62, z);
  }
  /* Station 3: Spendenkasse, daneben der Tisch mit 40 Münzen */
  s.kasten(.7, .42, .5, "farbe", [2.5, .21, .6], { farbe: F.stein, kante: true });
  s.kasten(.62, .05, .44, "farbe", [2.5, .445, .6], { farbe: F.sand });
  s.brett(.56, .62, .4, [2.5, .78, .6], { farbe: F.brett });
  s.dazu(aufMass(new T.PlaneGeometry(.44, .44)), "schnitzerei", { uv: "eigen", ort: [2.5, .78, .805] });
  s.brett(1.2, .06, .62, [3.75, .74, .65]);
  for (const x of [3.22, 4.28]) for (const z of [.42, .88]) s.brett(.07, .72, .07, [x, .36, z], { farbe: F.brettDunkel });
  for (let i = 0; i < 39; i++) s.saeule(.043, .043, .016, "farbe", [3.24 + (i % 10) * .113, .778, .47 + Math.floor(i / 10) * .118], { farbe: i % 3 ? "#e0a63e" : "#d3942f" }, 12);
  /* Station 4: geschnitztes Fenster mit Mondsichel */
  s.dazu(tief(rahmenForm(7, 1.5, 1.95, 2.72, .15, 1), .16), "farbe", { farbe: F.sand, kante: true, ort: [7.84, 0, 0], dreh: RECHTS });
  s.kasten(.36, .12, 2, "farbe", [7.68, .95, 7], { farbe: F.sand, kante: true });
  s.dazu(aufMass(flach(bogenForm(7, 1.5, 1.95, 2.72, 1))), "gitter", { uv: "eigen", ort: [7.95, 0, 0], dreh: RECHTS });
  s.dazu(tief(sichel(.27), .04), "farbe", { farbe: F.gold, kante: true, ort: [7.9, 1.98, 7], dreh: RECHTS });
  /* Station 1: Schuhregal */
  for (const x of [-3.08, -1.92]) s.brett(.05, 1.05, .36, [x, .525, .6], { farbe: F.brettDunkel });
  for (const y of [.1, .43, .76, 1.05]) s.brett(1.2, .045, .38, [-2.5, y, .6]);
  schuhpaar(s, -2.75, .785, "#7d4326"); schuhpaar(s, -2.25, .785, "#efe6d4");
  schuhpaar(s, -2.75, .455, "#35577d"); schuhpaar(s, -2.25, .455, "#a9743c");

  /* Baum, Bank, Töpfe, Laternen */
  s.saeule(.95, 1.02, .4, "farbe", [-5, .2, 11.5], { farbe: F.stein, kante: true }, 8);
  s.saeule(.84, .84, .02, "farbe", [-5, .41, 11.5], { farbe: "#6d4a2f" }, 8);
  s.dazu(new T.CylinderGeometry(.09, .15, 1.3, 7), "farbe", { farbe: "#7b5a3c", ort: [-5, 1, 11.5], dreh: [0, 0, .08] });
  s.dazu(new T.CylinderGeometry(.05, .08, .9, 6), "farbe", { farbe: "#7b5a3c", ort: [-4.75, 1.8, 11.45], dreh: [.1, 0, -.5] });
  s.dazu(new T.CylinderGeometry(.05, .08, .8, 6), "farbe", { farbe: "#7b5a3c", ort: [-5.28, 1.8, 11.55], dreh: [.1, 0, .5] });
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
  const muenze = new T.Group(), mu = new Sammler(mat); mu.saeule(.043, .043, .016, "farbe", [0, 0, 0], { farbe: "#e0a63e" }, 12); mu.bauen(muenze);
  muenze.position.set(3.24 + 9 * .113, .778, .47 + 3 * .118); szene.add(muenze);

  /* Ranken auf den Mauern */
  const ball = new T.IcosahedronGeometry(1, 0), blatt = [], bluete = [];
  const ranke = (x, z, n) => { for (let i = 0; i < n; i++) { const q = [x + (zufall() - .5) * 1.7, 3.38 - Math.pow(zufall(), 1.7) * 1.05, Math.max(.3, z + (zufall() - .5) * 1.9), .045 + zufall() * .075]; (i % 5 < 2 ? blatt : bluete).push(q); } };
  for (const [x, z] of [[-7.35, 1.3], [7.35, 1.5], [7.4, 10.2], [-7.4, 9.6]]) for (let i = 0; i < 3; i++) ranke(x - Math.sign(x) * (i ? 0 : .1), z + (i - 1) * 1.1, 42);
  for (const [liste, farben] of [[blatt, ["#6b854d", "#7f9a57"]], [bluete, ["#cf5b7a", "#de7f97", "#c24a6c"]]]) {
    const netz = new T.InstancedMesh(ball, new T.MeshLambertMaterial(), liste.length), m = new T.Matrix4();
    liste.forEach(([x, y, z, r], i) => {
      const nah = Math.sign(x) * Math.min(Math.abs(x), y < 3.2 ? 7.35 : 8);
      netz.setMatrixAt(i, m.makeScale(r, r, r).setPosition(nah, y, z)); netz.setColorAt(i, new T.Color(farben[i % farben.length]));
    });
    szene.add(netz);
  }

  /* Nachbarhäuser über den Mauern, ohne eigenen Schatten */
  const fern = new Sammler(mat);
  for (const [x, z, b, t, h, d] of [[-14, 1, 6, 8, 4.6, 0], [-15, 10.5, 6, 7, 5.4, 0], [15, 0, 6, 7, 5, 0], [15.5, 12, 6, 8, 4.4, 0], [-6.5, 21, 7, 6, 4.8, 1], [3, 22, 8, 6, 5.4, 1], [12, 21, 6, 6, 4.5, 1], [17, 6, 4, 5, 4.2, 0]]) haus(fern, x, z, b, t, h, d);
  for (const [x, z, r] of [[-11.5, 5.8, 1.6], [12.5, 5.2, 1.3], [12.8, 8.3, 1.5], [-1.5, 19, 1.7], [8, 18.6, 1.4], [-11.5, 15.5, 1.8]]) { fern.dazu(blaetterball(r), "farbe", { farbe: "#7c9358", ort: [x, 3.6, z] }); fern.dazu(blaetterball(r * .7), "farbe", { farbe: "#6b854d", ort: [x + .9, 4.4, z + .5] }); }
  fern.bauen(szene);

  /* Türflügel: der Drehpunkt liegt am Rahmen */
  const fluegel = [-1, 1].map(seite => {
    const g = new T.Group(), f = new T.Shape(), x = v => -seite * v;
    f.moveTo(x(0), 0); f.lineTo(x(.992), 0); f.lineTo(x(.992), TUER[3] - .012); f.quadraticCurveTo(x(0), TUER[2] + (TUER[3] - TUER[2]) * .66, x(0), TUER[2]); f.closePath();
    const t = new Sammler(mat), geo = aufMass(tief(f, .08, 10));
    if (seite > 0) for (let i = 0, u = geo.attributes.uv; i < u.count; i++) u.setX(i, 1 - u.getX(i));
    t.dazu(geo, "tuer", { uv: "eigen", kante: true, ort: [0, .06, 0] });
    t.dazu(new T.TorusGeometry(.085, .014, 6, 18), "farbe", { farbe: F.messing, ort: [x(.88), 1.22, .1] });
    t.kugel(.035, "farbe", [x(.88), 1.31, .095], { farbe: F.messing });
    t.bauen(g, { wirft: true, faengt: true });
    g.position.set(seite, 0, -.24);
    szene.add(g);
    return g;
  });

  /* Der erloschene Stern über der Tür. Jede Zacke ist ein eigenes Teil. */
  const stern = new T.Group(), sr = .5;
  stern.position.set(0, 4.5, .07);
  const ring = new Sammler(mat);
  ring.dazu(tief(sternForm(sr * 1.16), .05), "farbe", { farbe: F.brettDunkel, kante: true, ort: [0, 0, -.06] });
  ring.dazu(tief(sternForm(sr * .27, 8), .05), "farbe", { farbe: F.sand, ort: [0, 0, 0], dreh: [0, 0, Math.PI / 8] });
  ring.bauen(stern);
  const zacken = [...Array(8)].map((_, i) => {
    const n = new T.Mesh(tief(zackenForm(i, sr), .035), new T.MeshBasicMaterial({ color: "#4c5a5c" }));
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
    const g = tafel(INHALTE.stationen[1].raetsel[0].antworten[i].text, 1.9, .4, { schrift: .19 });
    g.position.set(-.35, y, 1.97); g.visible = false; szene.add(g); return g;
  });
  const dinge = dingeBauen(mat, szene);

  return { szene, netze, sonne, himmelslicht, fluegel, stern, zacken, schuhe, staender, tafeln, dinge, deckel, muenze, TUER };
}

export function gebetsraumBauen(mat) {
  const szene = new T.Scene();
  const grundlicht = new T.HemisphereLight("#fff4e0", "#dcae8c", 2.5);
  const fensterlicht = new T.DirectionalLight("#ffd79a", 1.05);
  fensterlicht.position.set(9, 7, 2);
  szene.add(grundlicht, fensterlicht);
  const s = new Sammler(mat), VORN = -.36;

  s.matte(14, 13.64, "teppich", [0, 0, -7.18], { uv: "welt" });
  /* Decke mit flacher Kuppel */
  const rund = new T.Path(); rund.absarc(0, -7, 2.5, 0, Math.PI * 2, true);
  s.dazu(flach(mitLoechern(rechteck(-7, -14, 7, -.36), rund), 40), "putz", { farbe: "#F3DAB6", ort: [0, 5, 0], dreh: [W, 0, 0] });
  const kappe = new T.SphereGeometry(3.05, 32, 8, 0, Math.PI * 2, 0, Math.asin(2.5 / 3.05));
  const kn = kappe.index; for (let i = 0; i < kn.count; i += 3) { const a = kn.getX(i); kn.setX(i, kn.getX(i + 1)); kn.setX(i + 1, a); }
  for (let i = 0, n = kappe.attributes.normal; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i));
  s.dazu(kappe, "putz", { farbe: "#F9E9CC", ort: [0, 5 - 3.05 * Math.cos(Math.asin(2.5 / 3.05)), -7] });
  s.dazu(new T.TorusGeometry(2.52, .1, 6, 40), "farbe", { farbe: F.sand, ort: [0, 5, -7], dreh: [W, 0, 0] });
  for (let i = 0; i < 16; i++) { const w = i * Math.PI / 8; s.dazu(flach(sternForm(.17)), "farbe", { farbe: F.petrolHell, ort: [2.93 * Math.cos(w), 4.985, -7 + 2.93 * Math.sin(w)], dreh: [W, 0, 0] }); }
  for (const z of [-2.2, -11.8]) s.brett(14, .24, .28, [0, 4.88, z], { farbe: F.brettDunkel });
  for (const x of [-4.6, 4.6]) s.brett(.28, .24, 9.4, [x, 4.88, -7], { farbe: F.brettDunkel });

  /* Wände: unten Kacheln, darüber ein Fries, dann Putz */
  const SOCKEL = 1.15, wand = { farbe: F.putzInnen };
  s.dazu(flach(mitLoechern(rechteck(-7, 0, 7, 5), bogenLoch(...TUER, .001)), 10), "putz", { ...wand, ort: [0, 0, VORN], dreh: [0, Math.PI, 0] });
  s.dazu(flach(mitLoechern(rechteck(-7, 0, 7, 5), bogenLoch(0, 1.7, 1.75, 2.75, .001)), 10), "putz", { ...wand, ort: [0, 0, -14] });
  s.dazu(new T.PlaneGeometry(14, 5), "putz", { ...wand, ort: [-7, 2.5, -7], dreh: LINKS });
  s.dazu(flach(mitLoechern(rechteck(-14, 0, 0, 5), ...FENSTER_Z.map(z => bogenLoch(z, 1.4, 2.7, 3.75, 1.65)))), "putz", { ...wand, ort: [7, 0, 0], dreh: RECHTS });
  const band = (b, ort, dreh) => {
    s.dazu(new T.PlaneGeometry(b, SOCKEL), "sockel", { ort: [ort[0], SOCKEL / 2, ort[1]], dreh });
    s.dazu(new T.BoxGeometry(b, .3, .03), "fries", { ort: [ort[0], SOCKEL + .15, ort[1]], dreh });
    s.dazu(new T.BoxGeometry(b, .05, .05), "farbe", { farbe: F.sand, ort: [ort[0], SOCKEL + .33, ort[1]], dreh });
    s.dazu(new T.BoxGeometry(b, .12, .05), "farbe", { farbe: F.sand, ort: [ort[0], .06, ort[1]], dreh });
  };
  band(14, [-6.985, -7], LINKS); band(14, [6.985, -7], RECHTS);
  for (const x of [-4.12, 4.12]) band(5.76, [x, VORN - .015], [0, Math.PI, 0]);
  for (const x of [-4.05, 4.05]) band(5.9, [x, -13.985], [0, 0, 0]);
  s.dazu(tief(rahmenForm(...TUER, .16), .06, 10), "farbe", { farbe: F.sand, kante: true, ort: [0, 0, VORN - .06] });
  /* Weiche Schatten in den Ecken */
  for (const [b, ort, dreh] of [
    [14, [-6.65, .012, -7], [-W, 0, -W]], [14, [6.65, .012, -7], [-W, 0, W]], [14, [0, .012, -13.65], [-W, 0, Math.PI]],
    [14, [-6.99, 4.65, -7], [0, W, Math.PI]], [14, [0, 4.65, -13.99], [0, 0, Math.PI]], [14, [6.99, 4.65, -7], [0, -W, Math.PI]], [14, [0, 4.65, VORN - .01], [0, Math.PI, Math.PI]]
  ]) s.dazu(new T.PlaneGeometry(b, .7), "saum", { uv: "eigen", ort, dreh });

  /* Fenster auf der Sonnenseite und ihr Licht auf dem Teppich */
  for (const z of FENSTER_Z) {
    s.dazu(tief(rahmenForm(z, 1.4, 2.7, 3.75, .13, 1.65), .07), "farbe", { farbe: F.sand, kante: true, ort: [7, 0, 0], dreh: RECHTS });
    s.kasten(.3, .09, 1.8, "farbe", [6.88, 1.6, z], { farbe: F.sand, kante: true });
    s.dazu(aufMass(flach(bogenForm(z, 1.4, 2.7, 3.75, 1.65))), "gitter", { uv: "eigen", ort: [7.08, 0, 0], dreh: RECHTS });
    s.dazu(flach(rechteck(z - 1.5, .9, z + 1.5, 4.9)), "hell", { farbe: "#ffe3a6", ort: [7.2, 0, 0], dreh: RECHTS });
    lichtfleck(s, z);
  }

  /* Gebetsnische: leer, nur mit Kacheln */
  const nische = new T.CylinderGeometry(.85, .85, 2.85, 20, 1, true, W, Math.PI), nu = nische.attributes.uv;
  for (let i = 0; i < nu.count; i++) nu.setXY(i, nu.getX(i) * 3 + .5, nu.getY(i) * 2.85 / .89);
  s.dazu(nische, "kachel", { uv: "eigen", ort: [0, 1.425, -14] });
  s.dazu(new T.CircleGeometry(.86, 20, 0, Math.PI), "farbe", { farbe: F.petrolHell, ort: [0, 2.84, -14], dreh: [W, 0, Math.PI] });
  nischeUmdrehen(s);
  s.dazu(new T.CircleGeometry(.85, 20, 0, Math.PI), "farbe", { farbe: F.stein, ort: [0, .02, -14], dreh: [-W, 0, 0] });
  s.kasten(1.7, .03, .12, "farbe", [0, .012, -13.97], { farbe: F.stein });
  s.dazu(tief(mitLoechern(rechteck(-1.5, 0, 1.5, 3.55), bogenLoch(0, 2.1, 1.75, 3.02, .001)), .05, 10), "kachel", { ort: [0, 0, -13.99] });
  s.dazu(tief(rahmenForm(0, 1.7, 1.75, 2.75, .22), .15, 10), "farbe", { farbe: F.sand, kante: true, ort: [0, 0, -14] });
  s.dazu(tief(mitLoechern(rechteck(-1.62, 0, 1.62, 3.68), rechteck(-1.5, .001, 1.5, 3.55)), .1), "farbe", { farbe: F.sand, kante: true, ort: [0, 0, -14] });

  /* Station 7: Kanzel mit genau sechs Stufen */
  const kx = 2.5, tiefe = .36, stufe = .235, z0 = -10.95;
  for (let i = 0; i < 6; i++) {
    s.brett(.9, stufe * (i + 1), tiefe, [kx, stufe * (i + 1) / 2, z0 - (i + .5) * tiefe], { farbe: "#a2622f" });
    s.brett(.92, .04, tiefe + .05, [kx, stufe * (i + 1) + .005, z0 - (i + .5) * tiefe + .02], { farbe: "#c98d55" });
  }
  const hinten = z0 - 6 * tiefe, oben = 6 * stufe;
  for (const x of [kx - .5, kx + .5]) {
    const f = new T.Shape(); f.moveTo(-z0, 0); f.lineTo(-hinten, 0); f.lineTo(-hinten, oben + .72); f.lineTo(-hinten - tiefe, oben + .72); f.lineTo(-z0, .82); f.closePath();
    s.dazu(tief(f, .07), "holz", { farbe: F.brett, kante: true, ort: [x - .035, 0, 0], dreh: [0, W, 0] });
    for (const [z, h] of [[z0 + .02, 1.05], [hinten + .04, oben + 1]]) { s.brett(.13, h, .13, [x, h / 2, z], { farbe: F.brettDunkel }); s.kugel(.085, "farbe", [x, h + .07, z], { farbe: F.brett }); }
    for (const [z, y, g] of [[-11.95, .62, .5], [-12.62, .95, .62], [-12.62, .32, .5], [-11.35, .37, .4]])
      for (const w of [-1, 1]) s.dazu(aufMass(new T.PlaneGeometry(g, g)), "schnitzerei", { uv: "eigen", ort: [x + w * .042, y, z], dreh: [0, w * W, 0] });
  }
  s.dazu(tief(bogenForm(kx, .94, 2.35, 2.95, oben), .07), "holz", { farbe: F.brett, kante: true, ort: [0, 0, hinten + .01] });
  s.dazu(aufMass(new T.PlaneGeometry(.66, .66)), "schnitzerei", { uv: "eigen", ort: [kx, 2.1, hinten + .085] });

  /* Station 8: Buchständer mit Koran auf einem niedrigen Podest */
  s.brett(1.5, .22, 1.05, [-4, .11, -11], { farbe: F.brettDunkel });
  s.brett(1.36, .03, .92, [-4, .235, -11]);
  for (const w of [-1, 1]) s.dazu(new T.BoxGeometry(.62, .035, .42), "holz", { farbe: "#a2622f", kante: true, ort: [-4, .47, -11], dreh: [0, 0, w * .66] });
  const buch = [-4, .73, -11];
  s.kasten(.46, .1, .34, "farbe", buch, { farbe: F.honig });
  for (const y of [-.06, .06]) s.kasten(.5, .02, .38, "farbe", [buch[0], buch[1] + y, buch[2]], { farbe: F.petrol, kante: true });
  s.kasten(.02, .13, .38, "farbe", [buch[0] - .245, buch[1], buch[2]], { farbe: F.petrol });
  s.dazu(flach(sternForm(.12)), "farbe", { farbe: F.gold, ort: [buch[0], buch[1] + .073, buch[2]], dreh: [-W, 0, 0] });
  ["#b4573a", "#f4b557", "#2c727a", "#7a4526", "#e9c48a", "#94342a"].forEach((f, i) => s.kasten(.03, .2, .006, "farbe", [buch[0] - .18 + i * .072, buch[1] - .08, buch[2] + .195], { farbe: f }));

  /* Station 6: vier große Kacheln */
  for (const [x, z] of KACHELN) {
    const d = x < 0 ? LINKS : RECHTS;
    s.dazu(new T.BoxGeometry(1.36, 1.36, .05), "farbe", { farbe: F.sand, kante: true, ort: [x + Math.sign(x) * .07, 2.35, z], dreh: d });
    s.dazu(aufMass(new T.PlaneGeometry(1.22, 1.22)), "namenskachel", { uv: "eigen", ort: [x + Math.sign(x) * .035, 2.35, z], dreh: d });
  }

  /* Station 5: einzelner Gebetsteppich, Kompass und Karte */
  const gebetsteppich = new T.Group(), gt = new Sammler(mat);
  gt.dazu(aufMass(new T.PlaneGeometry(.95, 1.5)), "gebetsteppich", { uv: "eigen", dreh: [-W, 0, 0] }); gt.bauen(gebetsteppich);
  gebetsteppich.position.set(0, .03, -6); gebetsteppich.rotation.y = 2.2; szene.add(gebetsteppich);
  s.saeule(.26, .28, .05, "farbe", [1, .035, -5.6], { farbe: F.messing, kante: true }, 24);
  s.saeule(.23, .23, .01, "farbe", [1, .066, -5.6], { farbe: F.creme }, 24);
  const nord = Math.atan2(.72, -.69);        // Norden liegt bei (-0,72 / 0,69)
  s.dazu(flach(nadel(.2)), "farbe", { farbe: F.terra, ort: [1, .076, -5.6], dreh: [-W, 0, nord] });
  s.dazu(flach(nadel(.2)), "farbe", { farbe: F.petrol, ort: [1, .076, -5.6], dreh: [-W, 0, nord + Math.PI] });
  s.brett(1.72, 1.72, .05, [2.75, 2.5, VORN - .04], { farbe: F.brettDunkel });
  s.dazu(aufMass(new T.PlaneGeometry(1.56, 1.56)), "karte", { uv: "eigen", ort: [2.75, 2.5, VORN - .07], dreh: [0, Math.PI, 0] });
  /* Regal für später */
  s.brett(1.7, .05, .34, [-4.3, 1.75, -13.78]); s.brett(1.7, .05, .34, [-4.3, 2.35, -13.78]);
  for (const x of [-5.15, -3.45]) s.brett(.05, .8, .34, [x, 2.05, -13.78], { farbe: F.brettDunkel });
  let bx = -5.05; for (let i = 0; i < 11; i++) { const b = .07 + zufall() * .06, h = .34 + zufall() * .16; s.kasten(b, h, .24, "farbe", [bx + b / 2, 1.78 + h / 2, -13.78], { farbe: [F.petrol, F.terra, "#94342a", F.sand, F.petrolHell][i % 5], kante: true }); bx += b + .008; }

  for (const [x, z, b, t] of [[kx, -12.1, 1.7, 2.9], [-4, -11, 2.1, 1.6], [1, -5.6, .8, .8]]) s.matte(b, t, "fleck", [x, .016, z]);
  /* Leuchter: Ring mit acht Lampen */
  const ly = 3.35;
  s.dazu(new T.TorusGeometry(.95, .035, 6, 32), "farbe", { farbe: F.messing, ort: [0, ly, -7], dreh: [W, 0, 0] });
  s.dazu(new T.TorusGeometry(.4, .025, 6, 24), "farbe", { farbe: F.messing, ort: [0, ly + .35, -7], dreh: [W, 0, 0] });
  s.saeule(.018, .018, 2.4, "farbe", [0, 5.05, -7], { farbe: "#6b4a26" }, 6);
  for (let i = 0; i < 8; i++) {
    const w = (i + .5) * Math.PI / 4, von = new T.Vector3(.95 * Math.cos(w), ly, -7 + .95 * Math.sin(w)), nach = new T.Vector3(0, ly + .9, -7), d = nach.clone().sub(von);
    const g = new T.CylinderGeometry(.009, .009, d.length(), 4); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()));
    s.dazu(g, "farbe", { farbe: "#6b4a26", ort: von.add(nach).multiplyScalar(.5).toArray() });
    s.saeule(.05, .03, .05, "farbe", [.95 * Math.cos(w), ly + .03, -7 + .95 * Math.sin(w)], { farbe: F.messing }, 8);
  }
  raumEinrichten(s);
  s.bauen(szene);
  const lampen = new T.InstancedMesh(new T.SphereGeometry(.085, 10, 8), new T.MeshBasicMaterial(), 8);
  for (let i = 0; i < 8; i++) { const w = (i + .5) * Math.PI / 4; lampen.setMatrixAt(i, new T.Matrix4().makeScale(1, 1.35, 1).setPosition(.95 * Math.cos(w), ly + .15, -7 + .95 * Math.sin(w))); lampen.setColorAt(i, new T.Color("#7d7566")); }
  szene.add(lampen);
  return { szene, grundlicht, lampen, gebetsteppich, KACHELN };
}

/* ---------- Kleinteile ---------- */
export function hocker(s, x, z) {
  s.brett(.34, .05, .34, [x, .4, z]);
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
export function blaetterball(r) {
  const g = new T.IcosahedronGeometry(r, 1), p = g.attributes.position, merk = {};
  for (let i = 0; i < p.count; i++) {
    const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => v.toFixed(3)).join(), f = merk[k] = merk[k] || .86 + zufall() * .26;
    p.setXYZ(i, p.getX(i) * f, p.getY(i) * f * .9, p.getZ(i) * f);
  }
  g.computeVertexNormals();
  return g;
}
function sichel(r) {
  const f = new T.Shape(); f.absarc(0, 0, r, .75, Math.PI * 2 - .75, false);
  const ex = r * Math.cos(.75), ey = r * Math.sin(.75), c = r * .42, q = Math.hypot(ex - c, ey), a = Math.atan2(ey, ex - c);
  f.absarc(c, 0, q, -a, a - Math.PI * 2 + Math.PI * 2, true); f.closePath(); return f;
}
function nadel(l) { const f = new T.Shape(); f.moveTo(-.03, 0); f.lineTo(.03, 0); f.lineTo(0, l); f.closePath(); return f; }

/* Der Zylinder soll von innen zu sehen sein. */
function nischeUmdrehen(s) {
  const g = s.teile.kachel[s.teile.kachel.length - 1];
  for (const a of Object.values(g.attributes)) for (let i = 0; i < a.count; i += 3) for (let k = 0; k < a.itemSize; k++) { const v = a.getComponent(i, k); a.setComponent(i, k, a.getComponent(i + 1, k)); a.setComponent(i + 1, k, v); }
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i));
}
/* Schräges Viereck: So fällt die Nachmittagssonne durch das Fenster. */
function lichtfleck(s, z) {
  const g = new T.BufferGeometry(), x1 = 5.4, x2 = 1.5, v = -.9, y = .02;
  const a = [x1, y, z + .75], b = [x1, y, z - .75], c = [x2, y, z - .75 + v], d = [x2, y, z + .75 + v];
  g.setAttribute("position", new T.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3));
  g.setAttribute("uv", new T.Float32BufferAttribute([0, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0], 2));
  g.setAttribute("normal", new T.Float32BufferAttribute(Array(6).fill([0, 1, 0]).flat(), 3));
  s.dazu(g, "licht", { uv: "eigen" });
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

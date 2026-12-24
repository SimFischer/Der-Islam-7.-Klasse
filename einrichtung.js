/* Alles, was die Moschee bewohnt wirken lässt: Fahrräder, Tee, Regale, Uhren …
   Nur Schmuck, nichts davon braucht man für ein Rätsel.
   Wer etwas nicht mag, löscht die passende Zeile. Die Wege in stationen.js müssen frei bleiben. */
import * as T from "./vendor/three/three.module.min.js";
import { zufall } from "./muster.js";
import { F, Sammler, laterne } from "./bauteile.js";
import { schuhpaar, blaetterball, hocker } from "./moschee.js";

const W = Math.PI / 2;
const BUNT = [F.petrol, F.terra, "#94342a", F.sand, F.petrolHell, "#6b854d", F.gold];

/* Mehrere Teile zusammen drehen und hinstellen. Vorne ist +z. */
function gruppe(s, ort, winkel, bauen) {
  const t = new Sammler(s.mat), m = new T.Matrix4().makeRotationY(winkel).setPosition(...ort);
  bauen(t);
  for (const [stoff, liste] of Object.entries(t.teile)) for (const g of liste) (s.teile[stoff] = s.teile[stoff] || []).push(g.applyMatrix4(m));
  for (const l of t.linien) s.linien.push(l.applyMatrix4(m));
}
function stab(s, a, b, r, farbe, n = 6) {
  const von = new T.Vector3(...a), nach = new T.Vector3(...b), d = nach.clone().sub(von);
  const g = new T.CylinderGeometry(r, r, d.length(), n);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()));
  s.dazu(g, "farbe", { farbe, ort: von.add(nach).multiplyScalar(.5).toArray() });
}

/* ---------- Einzelne Dinge ---------- */
function kissen(s, x, y, z, farbe, b = .5, h = .13) {
  const g = new T.SphereGeometry(1, 14, 8), p = g.attributes.position, rund = v => Math.sign(v) * Math.pow(Math.abs(v), .45);
  for (let i = 0; i < p.count; i++) p.setXYZ(i, rund(p.getX(i)) * b / 2, p.getY(i) * h / 2, rund(p.getZ(i)) * b / 2);
  g.computeVertexNormals();
  s.dazu(g, "farbe", { farbe, ort: [x, y + h / 2, z] });
}
function topf(s, x, z, r, blueten) {
  s.saeule(r, r * .7, r * 1.5, "farbe", [x, r * .75, z], { farbe: F.terra }, 12);
  s.saeule(r * 1.1, r * 1.1, r * .22, "farbe", [x, r * 1.5, z], { farbe: "#c0674a" }, 12);
  for (let i = 0; i < 4; i++) s.dazu(blaetterball(r * (.6 + zufall() * .35)), "farbe", { farbe: i % 2 ? "#6b854d" : "#7f9a57", ort: [x + (zufall() - .5) * r, r * 2.1 + zufall() * r * .9, z + (zufall() - .5) * r] });
  if (blueten) for (let i = 0; i < 12; i++) { const w = zufall() * 6.3, q = r * (.5 + zufall() * .6); s.dazu(new T.IcosahedronGeometry(r * .17, 0), "farbe", { farbe: blueten, ort: [x + q * Math.cos(w), r * (2.3 + zufall() * 1.1), z + q * Math.sin(w)] }); }
}
export function buecher(s, x0, x1, y, z, hoch = .24) {
  for (let x = x0, i = Math.floor(zufall() * 7); x < x1 - .07; i++) {
    const b = .035 + zufall() * .035, h = hoch * (.75 + zufall() * .25);
    s.kasten(b, h, .17, "farbe", [x + b / 2, y + h / 2, z], { farbe: BUNT[i % 6] });
    s.kasten(b + .002, .014, .172, "farbe", [x + b / 2, y + h * .78, z], { farbe: F.gold });
    x += b + .004;
    if (zufall() < .09) x += .07;
  }
}
function buecherregal(s, b, reihen) {
  const h = reihen * .34 + .06;
  for (const x of [-b / 2, 0, b / 2]) s.brett(.04, h, .28, [x, h / 2, 0], { farbe: F.brettDunkel });
  for (let i = 0; i <= reihen; i++) s.brett(b + .04, .035, .3, [0, .05 + i * .34 - (i === reihen ? .01 : 0), 0]);
  s.brett(b, h, .02, [0, h / 2, -.13], { farbe: F.brettDunkel, kante: false });
  for (let i = 0; i < reihen; i++) { buecher(s, -b / 2 + .04, -.04, .07 + i * .34, .02); buecher(s, .04, b / 2 - .04, .07 + i * .34, .02); }
}
/* Kleiner aufgeklappter Lesepultständer mit Buch */
function lesepult(s, farbe) {
  for (const w of [-1, 1]) s.dazu(new T.BoxGeometry(.42, .025, .28), "holz", { farbe: "#a2622f", kante: true, ort: [0, .17, 0], dreh: [0, 0, w * .62] });
  for (const w of [-1, 1]) {
    s.dazu(new T.BoxGeometry(.2, .02, .25), "farbe", { farbe, ort: [w * .1, .3, 0], dreh: [0, 0, w * .5] });
    s.dazu(new T.BoxGeometry(.18, .02, .23), "farbe", { farbe: F.creme, ort: [w * .092, .318, 0], dreh: [0, 0, w * .5] });
  }
}
function stuhl(s) {
  s.brett(.42, .04, .42, [0, .45, 0]); s.brett(.42, .34, .03, [0, .74, -.2]);
  for (const x of [-.18, .18]) { s.brett(.04, .92, .04, [x, .46, -.2], { farbe: F.brettDunkel, kante: false }); s.brett(.04, .44, .04, [x, .22, .18], { farbe: F.brettDunkel, kante: false }); }
  kissen(s, 0, .46, .01, F.terra, .38, .07);
}
function uhr(s, x, y, z, r, stunde, minute, rand = F.brettDunkel) {
  s.saeule(r, r, .03, "farbe", [x, y, z], { farbe: rand, dreh: [W, 0, 0] }, 24);
  s.saeule(r * .88, r * .88, .036, "farbe", [x, y, z], { farbe: F.creme, dreh: [W, 0, 0] }, 24);
  for (let i = 0; i < 12; i++) { const w = i * Math.PI / 6; s.dazu(new T.BoxGeometry(r * .05, r * .14, .004), "farbe", { farbe: F.tinte, ort: [x + r * .74 * Math.sin(w), y + r * .74 * Math.cos(w), z + .02], dreh: [0, 0, -w] }); }
  for (const [w, l, b] of [[(stunde + minute / 60) * Math.PI / 6, r * .45, r * .09], [minute * Math.PI / 30, r * .66, r * .06]])
    s.dazu(new T.BoxGeometry(b, l, .004), "farbe", { farbe: F.petrol, ort: [x + l / 2 * Math.sin(w), y + l / 2 * Math.cos(w), z + .026], dreh: [0, 0, -w] });
}
/* Schwarzes Brett: Zettel mit Strichen und Farbflecken, keine Schrift */
function pinnwand(s, b, h) {
  s.brett(b + .1, h + .1, .05, [0, 0, .025], { farbe: F.brettDunkel });
  s.kasten(b, h, .02, "farbe", [0, 0, .05], { farbe: "#d9a868" });
  const spalten = Math.floor(b / .36);
  for (let i = 0; i < spalten; i++) for (let j = 0; j < 2; j++) {
    const x = -b / 2 + (i + .5) * b / spalten, y = (j - .5) * h * .47, dreh = [0, 0, (zufall() - .5) * .14], hell = (i + j) % 3 ? F.creme : ["#cfe0dc", "#f6cf8c"][i % 2];
    s.dazu(new T.BoxGeometry(.25, h * .37, .004), "farbe", { farbe: hell, ort: [x, y, .064], dreh });
    s.dazu(new T.BoxGeometry(.18, .05, .003), "farbe", { farbe: BUNT[(i * 2 + j) % 3], ort: [x, y + h * .11, .068], dreh });
    for (let k = 0; k < 3; k++) s.dazu(new T.BoxGeometry(.17 - k * .02, .009, .003), "farbe", { farbe: "#8f7f70", ort: [x, y + h * .02 - k * .035, .068], dreh });
    s.dazu(new T.IcosahedronGeometry(.013, 0), "farbe", { farbe: BUNT[(i + j) % 3], ort: [x, y + h * .165, .072] });
  }
}
function fahrrad(s, farbe) {
  const r = .32, v = [.52, r, 0], h = [-.52, r, 0], tret = [-.08, .28, 0], sattel = [-.24, .82, 0], kopf = [.36, .84, 0];
  for (const [x] of [v, h]) {
    s.dazu(new T.TorusGeometry(r, .02, 6, 22), "farbe", { farbe: "#2e2a28", ort: [x, r, 0] });
    s.dazu(new T.TorusGeometry(r - .025, .007, 4, 22), "farbe", { farbe: "#cfc6b8", ort: [x, r, 0] });
    for (let i = 0; i < 4; i++) { const w = i * Math.PI / 4 + .2, a = Math.cos(w) * r, b = Math.sin(w) * r; stab(s, [x - a, r - b, 0], [x + a, r + b, 0], .003, "#cfc6b8", 3); }
  }
  for (const [a, b] of [[tret, sattel], [tret, kopf], [sattel, kopf], [h, tret], [h, sattel], [v, [.34, .92, 0]]]) stab(s, a, b, .017, farbe);
  stab(s, [.34, .92, -.24], [.34, .92, .24], .013, "#4a4440"); for (const z of [-.2, .2]) stab(s, [.34, .92, z], [.24, .9, z * 1.15], .017, "#2e2a28");
  s.kasten(.24, .05, .13, "farbe", [-.26, .86, 0], { farbe: "#3a2417" });
  s.kasten(.34, .02, .13, "farbe", [-.62, .7, 0], { farbe: "#4a4440" }); stab(s, [-.62, .7, 0], h, .01, "#4a4440");
  s.kasten(.24, .2, .3, "farbe", [.52, .84, 0], { farbe: "#c69a5c", kante: true });
  s.saeule(.07, .07, .01, "farbe", [-.08, .28, .04], { farbe: "#8b8178", dreh: [W, 0, 0] }, 12);
}
function teetablett(s, x, y, z) {
  s.saeule(.25, .25, .015, "farbe", [x, y + .008, z], { farbe: F.messing }, 20);
  s.kugel(.075, "farbe", [x, y + .09, z], { farbe: "#b9c4c4" }); s.saeule(.03, .05, .05, "farbe", [x, y + .165, z], { farbe: "#b9c4c4" }, 10); s.kugel(.014, "farbe", [x, y + .2, z], { farbe: F.brettDunkel });
  stab(s, [x + .06, y + .08, z], [x + .15, y + .15, z], .011, "#b9c4c4");
  s.dazu(new T.TorusGeometry(.045, .008, 5, 12), "farbe", { farbe: F.brettDunkel, ort: [x - .085, y + .1, z] });
  for (let i = 0; i < 5; i++) { const w = i * 1.25 + .6; s.saeule(.024, .018, .06, "farbe", [x + .185 * Math.cos(w), y + .045, z + .185 * Math.sin(w)], { farbe: "#b4562a" }, 8); }
}
/* Schale mit Datteln */
function schale(s, x, y, z, farbe = "#6a3a1e") {
  s.saeule(.12, .06, .05, "farbe", [x, y + .025, z], { farbe: F.petrolHell }, 14);
  for (let i = 0; i < 9; i++) { const w = i * 2.4, q = .025 * Math.sqrt(i); s.dazu(new T.IcosahedronGeometry(.026, 0), "farbe", { farbe, ort: [x + q * Math.cos(w), y + .062, z + q * Math.sin(w)] }); }
}
function kiste(s, x, y, z, frucht) {
  s.brett(.52, .03, .36, [x, y + .015, z]);
  for (const w of [-1, 1]) for (const h of [.07, .17]) { s.brett(.52, .07, .02, [x, y + h, z + w * .17]); s.brett(.02, .07, .34, [x + w * .25, y + h, z]); }
  if (frucht) for (let i = 0; i < 15; i++) s.dazu(new T.IcosahedronGeometry(.055, 1), "farbe", { farbe: frucht[i % frucht.length], ort: [x - .19 + (i % 5) * .095, y + .18 + (i % 2) * .015, z - .1 + Math.floor(i / 5) * .1] });
}
function gerollterTeppich(s, x, y, z, farbe, h = .72) {
  s.saeule(.058, .058, h, "farbe", [x, y + h / 2, z], { farbe }, 12);
  for (const q of [.08, .2, h - .2, h - .08]) s.saeule(.0595, .0595, .022, "farbe", [x, y + q, z], { farbe: F.sand }, 12);
  s.saeule(.036, .036, .004, "farbe", [x, y + h + .001, z], { farbe: F.sand }, 10); s.saeule(.022, .022, .006, "farbe", [x, y + h + .002, z], { farbe }, 10);
}
export function korb(s, x, y, z, r = .26, h = .36) {
  const n = 6;
  for (let i = 0; i < n; i++) { const q = r * (.8 + .2 * i / (n - 1)); s.dazu(new T.TorusGeometry(q, h / n * .55, 5, 20), "farbe", { farbe: i % 2 ? "#c69a5c" : "#b5874a", ort: [x, y + (i + .5) * h / n, z], dreh: [W, 0, 0] }); }
  s.saeule(r * .78, r * .78, .02, "farbe", [x, y + .02, z], { farbe: "#8a6234" }, 16);
}
export function gebetskette(s, x, y, z, farbe, r = .12, dreh = [W, 0, 0]) {
  const m = new T.Euler(...dreh);
  for (let i = 0; i < 33; i++) { const w = i / 33 * Math.PI * 2, p = new T.Vector3(r * Math.cos(w), r * Math.sin(w), 0).applyEuler(m); s.dazu(new T.IcosahedronGeometry(i % 11 ? .0125 : .018, 0), "farbe", { farbe: i % 11 ? farbe : F.gold, ort: [x + p.x, y + p.y, z + p.z] }); }
  const u = new T.Vector3(0, -r - .035, 0).applyEuler(m); s.dazu(new T.ConeGeometry(.016, .06, 6), "farbe", { farbe: F.gold, ort: [x + u.x, y + u.y, z + u.z], dreh: [dreh[0], 0, 0] });
}
function jacke(s, x, y, z, farbe) {
  const f = new T.Shape(); f.moveTo(-.05, 0); f.lineTo(.05, 0); f.quadraticCurveTo(.2, -.03, .24, -.12); f.lineTo(.27, -.56); f.lineTo(.18, -.57); f.lineTo(.165, -.24); f.lineTo(.19, -.72); f.lineTo(-.19, -.72); f.lineTo(-.165, -.24); f.lineTo(-.18, -.57); f.lineTo(-.27, -.56); f.lineTo(-.24, -.12); f.quadraticCurveTo(-.2, -.03, -.05, 0);
  s.dazu(new T.ExtrudeGeometry(f, { depth: .06, bevelEnabled: true, bevelSize: .015, bevelThickness: .02, bevelSegments: 1, curveSegments: 4 }), "farbe", { farbe, kante: true, ort: [x, y, z] });
  s.kasten(.008, .6, .004, "farbe", [x, y - .38, z + .083], { farbe: "#2e211b" });
}
function hakenleiste(s, b, n) { s.brett(b, .1, .03, [0, 0, .015]); for (let i = 0; i < n; i++) stab(s, [-b / 2 + (i + .5) * b / n, -.01, .03], [-b / 2 + (i + .5) * b / n, .02, .09], .009, F.messing, 5); }
function handtuch(s, x, y, z, farbe) { s.kasten(.26, .5, .03, "farbe", [x, y - .25, z], { farbe, kante: true }); s.kasten(.262, .03, .034, "farbe", [x, y - .42, z], { farbe: F.creme }); s.kasten(.262, .012, .034, "farbe", [x, y - .37, z], { farbe: F.creme }); }

/* Lichterkette, die zwischen zwei Punkten durchhängt */
function lichterkette(s, a, b, haengt, n) {
  const p = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - haengt * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t];
  for (let i = 0; i < n; i++) {
    stab(s, p(i / n), p((i + 1) / n), .007, "#5a4030", 3);
    const q = p((i + .5) / n);
    s.saeule(.018, .018, .04, "farbe", [q[0], q[1] - .025, q[2]], { farbe: "#5a4030" }, 5);
    s.dazu(new T.IcosahedronGeometry(.048, 1), "hell", { farbe: i % 2 ? "#ffe2a0" : "#ffd07a", ort: [q[0], q[1] - .08, q[2]] });
  }
}

/* ================= HOF ================= */
export function hofEinrichten(s) {
  /* Fußmatte und Korb an der Tür */
  s.kasten(1.5, .025, .62, "farbe", [0, .0125, .72], { farbe: "#8f6238", kante: true });
  s.kasten(1.36, .004, .48, "farbe", [0, .027, .72], { farbe: "#a57646" });
  korb(s, 1.62, 0, .5);
  hocker(s, .8, 1.2);

  /* Großes Schuhregal am linken Bogen, darüber eine Pinnwand */
  gruppe(s, [-7.12, 0, 2.6], W, t => {
    for (const x of [-1.15, 0, 1.15]) t.brett(.05, 1.02, .34, [x, .51, 0], { farbe: F.brettDunkel });
    for (const y of [.12, .45, .78, 1.02]) t.brett(2.36, .04, .36, [0, y, 0]);
    const f = ["#7d4326", "#35577d", "#efe6d4", "#4a4a4a", "#a9743c", "#94342a", "#6b854d", "#d9a23f", "#2c727a", "#c98a94"];
    let i = 0;
    for (const y of [.14, .47, .8]) for (const x of [-.9, -.56, -.22, .24, .58, .92]) if ((i++ * 7) % 5) schuhpaar(t, x, y, f[i % 10], 0);
  });
  gruppe(s, [-7.36, 1.72, 2.6], W, t => pinnwand(t, 1.5, .84));

  /* Waschplatz: Handtücher, Seife, Badeschuhe, Eimer */
  for (const [z, farben] of [[4.98, [F.terra, F.petrolHell]], [9.02, [F.gold, F.creme]]]) gruppe(s, [-7.36, 1.72, z], W, t => { hakenleiste(t, .7, 2); handtuch(t, -.17, -.02, .07, farben[0]); handtuch(t, .17, -.02, .07, farben[1]); });
  for (const z of [6.02, 7.34]) { s.saeule(.035, .035, .12, "farbe", [-7.22, .73, z], { farbe: "#d98a5c" }, 10); s.saeule(.01, .01, .05, "farbe", [-7.22, .81, z], { farbe: F.creme }, 6); }
  schuhpaar(s, -6.75, 0, "#5e97a0", 5.35); schuhpaar(s, -6.35, 0, "#d98a5c", 5.4); schuhpaar(s, -6.7, 0, "#8aa165", 8.75);
  s.saeule(.15, .11, .26, "farbe", [-6.95, .13, 9.05], { farbe: "#5e97a0" }, 14);

  /* Vor der Mauer: Besen, Gießkanne, Kräutertöpfe */
  stab(s, [-5.45, .1, .42], [-5.3, 1.5, .1], .014, "#a2703a"); s.kasten(.3, .16, .07, "farbe", [-5.46, .1, .43], { farbe: "#c69a5c", dreh: [-.2, 0, 0] });
  topf(s, -5.0, .5, .17, "#e8b7c4"); topf(s, -4.55, .45, .14); topf(s, -4.15, .55, .17, F.gold);
  topf(s, 5.1, .45, .15, "#de7f97"); topf(s, 5.55, .55, .19, F.creme);
  s.saeule(.12, .13, .24, "farbe", [5.98, .13, 1.0], { farbe: F.petrolHell }, 14); stab(s, [5.88, .1, 1.05], [5.62, .33, 1.18], .018, F.petrolHell);
  s.dazu(new T.TorusGeometry(.1, .012, 5, 14, Math.PI), "farbe", { farbe: F.petrolHell, ort: [5.98, .25, 1.0] });

  /* Rechts: Kisten mit Obst zum Mitnehmen */
  gruppe(s, [6.95, 0, 2.6], -W, t => {
    t.brett(1.9, .05, .55, [0, .5, 0]); for (const x of [-.85, .85]) for (const z of [-.2, .2]) t.brett(.06, .48, .06, [x, .24, z], { farbe: F.brettDunkel });
    kiste(t, -.62, .525, 0, ["#e08a34", "#e89a45"]); kiste(t, 0, .525, 0, ["#b4402f", "#c75a3c", "#8aa04a"]); kiste(t, .62, .525, 0, ["#e6c04c", "#d9ae3c"]);
    kiste(t, -.45, 0, .02, ["#8aa04a", "#7b9340"]); kiste(t, .4, 0, .02);
  });
  /* Fahrräder an der rechten Mauer */
  gruppe(s, [6.85, 0, 10.5], W, t => fahrrad(t, "#2c727a")); gruppe(s, [6.45, 0, 11.9], W + .12, t => fahrrad(t, "#b4573a"));

  /* Tee auf der Bank am Tor */
  s.brett(.9, .05, .55, [3.55, .44, 11.1]); for (const x of [3.2, 3.9]) for (const z of [10.92, 11.28]) s.brett(.05, .42, .05, [x, .21, z], { farbe: F.brettDunkel });
  teetablett(s, 3.42, .465, 11.1); schale(s, 3.82, .465, 11.1);
  hocker(s, 2.75, 11.3); hocker(s, 3.45, 10.3);
  kissen(s, 4.45, .495, 11.9, F.terra, .42); kissen(s, 5.3, .495, 11.9, F.petrolHell, .42);

  /* Töpfe entlang der Mauern */
  for (const [x, z, r, f] of [[-7, 4.35, .2, "#cf5b7a"], [-7, 9.75, .2, F.gold], [7, 4.5, .2, F.creme], [7, 9.2, .18, "#cf5b7a"], [2.35, 13.45, .2, "#de7f97"], [-2.35, 13.45, .2, F.gold], [-6.9, 13.3, .26, F.creme], [6.9, 13.35, .26, "#de7f97"]]) topf(s, x, z, r, f);

  /* Lichterketten an beiden Seiten, der Stern in der Mitte bleibt frei */
  lichterkette(s, [-3.4, 4.75, .2], [-7.3, 3.5, 7], .55, 12); lichterkette(s, [-7.3, 3.5, 7], [-4.4, 3.45, 14], .5, 12);
  lichterkette(s, [3.4, 4.75, .2], [7.3, 3.5, 7], .55, 12); lichterkette(s, [7.3, 3.5, 7], [4.4, 3.45, 14], .5, 12);
  for (const [x, z, b, t] of [[-7.05, 2.6, .8, 2.9], [6.95, 2.6, 1, 2.4], [6.75, 11.1, 1, 3.2], [3.55, 11.1, 1.3, 1], [1.62, .5, .9, .9]]) s.matte(b, t, "fleck", [x, .015, z]);
}

/* ================= GEBETSRAUM ================= */
export function raumEinrichten(s) {
  const HINTEN = -.42;                            // Wand mit der Tür, von innen
  /* Neben der Tür: Garderobe, Taschentücher, Bücher, Stühle für Ältere */
  gruppe(s, [-5.7, 1.85, HINTEN], Math.PI, t => { hakenleiste(t, 1.9, 5); jacke(t, -.76, -.05, .04, "#35577d"); jacke(t, -.02, -.05, .04, "#94342a"); jacke(t, .72, -.05, .04, "#6b6f52"); });
  gruppe(s, [-2.9, 0, HINTEN - .16], Math.PI, t => {
    buecherregal(t, 1.9, 2);
    t.kasten(.24, .08, .13, "farbe", [-.62, .8, 0], { farbe: F.petrolHell, kante: true }); t.kasten(.1, .07, .02, "farbe", [-.62, .86, 0], { farbe: "#ffffff" });
    korb(t, .55, .77, 0, .13, .12); for (let i = 0; i < 4; i++) t.dazu(blaetterball(.055), "farbe", { farbe: BUNT[i], ort: [.49 + i * .04, .9, (i % 2 - .5) * .07] });
  });
  for (const x of [4.45, 5.1, 5.75]) gruppe(s, [x, 0, -.95], Math.PI, stuhl);
  topf(s, 6.45, -.95, .22); topf(s, 6.35, -13.35, .26); topf(s, -6.4, -13.4, .26);
  gruppe(s, [0, 4.12, HINTEN + .04], Math.PI, t => uhr(t, 0, 0, 0, .3, 3, 40));

  /* Kinderecke mit niedrigem Tisch */
  gruppe(s, [-5.5, 0, -2.35], .12, t => {
    t.brett(1.25, .05, .75, [0, .34, 0]); for (const x of [-.55, .55]) for (const z of [-.3, .3]) t.brett(.06, .32, .06, [x, .16, z], { farbe: F.brettDunkel });
    [["#cfe0dc", -.35, -.14], [F.creme, .02, .16], ["#fbe0a8", .4, -.1]].forEach(([f, x, z], i) => {
      t.dazu(new T.BoxGeometry(.24, .004, .32), "farbe", { farbe: f, ort: [x, .368, z], dreh: [0, i * .5 - .4, 0] });
      t.dazu(new T.CylinderGeometry(.06, .06, .003, 8), "farbe", { farbe: BUNT[i], ort: [x, .372, z] });
    });
    t.saeule(.045, .04, .11, "farbe", [.05, .42, -.24], { farbe: F.terra }, 12);
    for (let i = 0; i < 6; i++) stab(t, [.05 + (i - 2.5) * .01, .4, -.24], [.05 + (i - 2.5) * .026, .57, -.24 + (i % 2 - .5) * .05], .007, BUNT[i], 5);
    [[-.4, .75], [.35, .8], [-.95, 0], [.95, -.05]].forEach(([x, z], i) => kissen(t, x, .012, z, [F.petrolHell, F.gold, F.terra, "#8aa165"][i], .46));
  });
  [[-6.55, .06, -3.35, F.terra], [-6.42, .06, -3.3, F.gold], [-6.5, .18, -3.34, F.petrolHell], [-6.62, .06, -3.2, "#8aa165"]].forEach(([x, y, z, f], i) => s.dazu(new T.BoxGeometry(.12, .12, .12), "farbe", { farbe: f, kante: true, ort: [x, y + .012, z], dreh: [0, i * .4, 0] }));

  /* Bücherwand links zwischen den großen Kacheln, darüber Gebetsketten */
  gruppe(s, [-6.8, 0, -7], W, t => { buecherregal(t, 2.3, 3); gruppe(t, [-.75, 1.1, 0], .2, q => lesepult(q, F.terra)); gruppe(t, [.7, 1.1, 0], -.15, q => lesepult(q, "#35577d")); });
  gruppe(s, [-6.97, 2.66, -7], W, t => { hakenleiste(t, 1.5, 5); ["#7a4526", "#2c727a", "#efe6d4", "#94342a", "#3a2417"].forEach((f, i) => gebetskette(t, -.6 + i * .3, -.1, .07, f, .1, [0, 0, 0])); });

  /* Vorn links: Korb mit gerollten Gebetsteppichen */
  korb(s, -6.35, 0, -12.5, .32, .42);
  [["#94342a", -.12, .06], [F.petrol, .1, .1], ["#6b854d", .02, -.13], [F.terra, -.16, -.12], ["#35577d", .17, -.07]].forEach(([f, x, z], i) => gerollterTeppich(s, -6.35 + x, .06, -12.5 + z, f, .74 + (i % 3) * .05));

  /* Vorn rechts: Tafel mit sechs Uhren für die Gebetszeiten */
  gruppe(s, [5.2, 2.5, -13.98], 0, t => {
    t.brett(1.9, 1.3, .05, [0, 0, .025], { farbe: F.brettDunkel }); t.kasten(1.76, 1.16, .02, "farbe", [0, 0, .05], { farbe: F.petrol });
    [[6, 10], [8, 20], [13, 25], [17, 5], [20, 45], [22, 30]].forEach(([h, m], i) => { uhr(t, -.57 + (i % 3) * .57, i < 3 ? .27 : -.29, .075, .2, h, m, F.messing); });
  });
  /* Mikrofon an der Gebetsnische, zwei Lautsprecher */
  s.saeule(.13, .15, .03, "farbe", [-1.35, .03, -13.1], { farbe: "#3b3632" }, 16); stab(s, [-1.35, .03, -13.1], [-1.35, 1.35, -13.1], .012, "#3b3632"); stab(s, [-1.35, 1.35, -13.1], [-1.1, 1.5, -13.2], .01, "#3b3632"); s.kugel(.035, "farbe", [-1.08, 1.51, -13.21], { farbe: "#3b3632" });
  for (const x of [-6.5, 6.5]) { s.kasten(.26, .44, .22, "farbe", [x, 3.75, -13.86], { farbe: "#5a4a3e", kante: true }); s.saeule(.085, .085, .01, "farbe", [x, 3.68, -13.745], { farbe: "#2e2a28", dreh: [W, 0, 0] }, 16); s.saeule(.045, .045, .01, "farbe", [x, 3.86, -13.745], { farbe: "#2e2a28", dreh: [W, 0, 0] }, 12); }

  /* Rechts unter den Fenstern: Leseplätze mit Kissen */
  for (const [z, f, g] of [[-6.35, F.petrolHell, F.terra], [-7.65, F.gold, "#35577d"], [-10.6, F.terra, F.petrol]]) { kissen(s, 6.5, .012, z, f, .58, .16); gruppe(s, [5.95, .012, z], -W, t => lesepult(t, g)); }
  [["#8aa165", 0], [F.petrolHell, .15], [F.terra, .3]].forEach(([f, y]) => kissen(s, 6.45, .012 + y, -11.7, f, .54, .16));
  s.brett(.5, .04, .5, [6.45, .36, -4]); for (const x of [-.2, .2]) for (const z of [-.2, .2]) s.brett(.05, .34, .05, [6.45 + x, .17, -4 + z], { farbe: F.brettDunkel });
  teetablett(s, 6.45, .38, -4);

  /* Hängelaternen an den Seiten */
  for (const x of [-5, 5]) for (const z of [-3.6, -10.4]) laterne(s, x, 3.3, z, 5);
  for (const [x, z, b, t] of [[-2.9, -.6, 2.3, .8], [-5.5, -2.35, 1.8, 1.3], [-6.75, -7, .9, 2.8], [-6.35, -12.5, 1, 1], [5.1, -.95, 2.2, .9], [6.45, -4, .8, .8]]) s.matte(b, t, "fleck", [x, .017, z]);
}

/* ================= DINGE ZUM SORTIEREN (Station 1) ================= */
export function dingeBauen(mat, szene) {
  const ding = (ort, dreh, bauen) => { const g = new T.Group(), t = new Sammler(mat); bauen(t); t.bauen(g); g.position.set(...ort); g.rotation.set(...dreh); szene.add(g); return g; };
  return {
    ball: ding([-1.3, .135, 1.6], [.4, .3, 0], t => {
      t.dazu(new T.IcosahedronGeometry(.13, 3), "farbe", { farbe: "#f3ead8" });
      const k = new T.IcosahedronGeometry(1, 0).attributes.position, schon = new Set();
      for (let i = 0; i < k.count; i++) {
        const p = new T.Vector3().fromBufferAttribute(k, i), s = p.toArray().map(v => v.toFixed(2)).join(); if (schon.has(s)) continue; schon.add(s);
        const g = new T.CircleGeometry(.045, 5); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), p)); t.dazu(g, "farbe", { farbe: "#3a332e", ort: p.multiplyScalar(.1285).toArray() });
      }
      /* Matsch */
      for (let i = 0; i < 9; i++) { const p = new T.Vector3(zufall() - .5, zufall() - .5, zufall() - .5).normalize(), g = new T.CircleGeometry(.018 + zufall() * .022, 7); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), p)); t.dazu(g, "farbe", { farbe: "#8a5f38", ort: p.multiplyScalar(.1315).toArray() }); }
    }),
    rolle: ding([.8, .485, 1.13], [0, 0, W], t => gerollterTeppich(t, 0, -.3, 0, "#94342a", .6)),
    kette: ding([.8, .44, 1.3], [0, 0, 0], t => gebetskette(t, 0, 0, 0, "#2c727a", .1))
  };
}

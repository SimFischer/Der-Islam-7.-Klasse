/* Die Kirche: ein einfacher Raum aus demselben Baukasten.
   Der Eingang liegt bei z = 0, der Altar im Osten bei z = -17. */
import * as T from "./vendor/three/three.module.min.js";
import { F, Sammler, bogenForm, bogenLoch, rahmenForm, rechteck, tief, flach, mitLoechern, aufMass, LINKS, RECHTS } from "./bauteile.js";
import { brettMit, zeichenBild } from "./muster.js";

const W = Math.PI / 2, B = 5, L = 18, H = 6.4, FENSTER = [-4.5, -8.5, -12.5];

export function kircheBauen(mat) {
  const szene = new T.Scene();
  const oben = new T.HemisphereLight("#fff6e4", "#d2b698", 2.85), seite = new T.DirectionalLight("#ffe2b0", 1);
  seite.position.set(6, 7, 3);
  szene.add(oben, seite);
  const s = new Sammler(mat), weiss = { farbe: "#fbf4e6" };

  s.matte(B * 2, L, "boden", [0, 0, -L / 2], { uv: "welt", farbe: "#efe2d2" });
  /* Wände */
  s.dazu(flach(mitLoechern(rechteck(-B, 0, B, H + 3), bogenLoch(0, 2, 2.2, 3.2, .001))), "putz", { ...weiss, dreh: [0, Math.PI, 0] });
  s.dazu(flach(mitLoechern(rechteck(-B, 0, B, H + 3), bogenLoch(0, 1.9, 4.4, 5.9, 2.4))), "putz", { ...weiss, ort: [0, 0, -L] });
  for (const w of [-1, 1]) {
    const loecher = FENSTER.map(z => w > 0 ? z : -z).map(z => bogenLoch(z, 1.3, 3.7, 4.9, 1.9));
    s.dazu(flach(mitLoechern(w > 0 ? rechteck(-L, 0, 0, H) : rechteck(0, 0, L, H), ...loecher)), "putz", { ...weiss, ort: [w * B, 0, 0], dreh: w > 0 ? RECHTS : LINKS });
    for (const z of FENSTER) {
      const m = w > 0 ? z : -z, dreh = w > 0 ? RECHTS : LINKS;
      s.dazu(aufMass(flach(bogenForm(m, 1.3, 3.7, 4.9, 1.9))), "glas", { uv: "eigen", ort: [w * (B + .1), 0, 0], dreh });
      s.dazu(tief(rahmenForm(m, 1.3, 3.7, 4.9, .22, 1.9), .06), "backstein", { ort: [w * B, 0, 0], dreh });
      s.kasten(.16, .1, 1.9, "farbe", [w * (B - .04), 1.86, z], { farbe: F.stein, kante: true });
    }
    /* Pfeiler aus Backstein und Dachschrägen */
    for (const z of [-2.5, -6.5, -10.5, -14.5]) {
      s.kasten(.34, H, .5, "backstein", [w * (B - .17), H / 2, z]);
      const g = new T.BoxGeometry(.3, 6.1, .3); g.rotateZ(w * .98); s.dazu(g, "holz", { farbe: F.brettDunkel, ort: [w * 2.45, H + 1.45, z] });
    }
    const g = new T.PlaneGeometry(6.1, L); g.rotateX(W); g.rotateZ(-w * .59); s.dazu(g, "holz", { farbe: "#c08a58", ort: [w * 2.5, H + 1.68, -L / 2] });
    s.kasten(.05, .7, L, "backstein", [w * (B - .025), .35, -L / 2]);
    s.dazu(new T.PlaneGeometry(L, .6), "saum", { uv: "eigen", ort: [w * (B - .35), .012, -L / 2], dreh: [-W, 0, -w * -W] });
  }
  s.dazu(new T.PlaneGeometry(B * 2, .7), "saum", { uv: "eigen", ort: [0, .013, -.35], dreh: [-W, 0, 0] });

  /* Eingang */
  s.dazu(tief(rahmenForm(0, 2, 2.2, 3.2, .3), .14), "backstein", { ort: [0, 0, -.14] });
  s.dazu(aufMass(flach(bogenForm(0, 2.3, 2.3, 3.45))), "holz", { farbe: F.brettDunkel, uv: "holz", ort: [0, 0, .02], dreh: [0, Math.PI, 0] });
  for (let i = -4; i <= 4; i++) s.kasten(.02, 2.75 - Math.abs(i) * .11, .02, "farbe", [i * .22, 1.4 - Math.abs(i) * .055, .005], { farbe: "#4d2912" });
  for (const y of [.6, 2]) for (const w of [-1, 1]) s.kasten(.8, .07, .03, "farbe", [w * .52, y, -.01], { farbe: "#3d3a36" });
  s.dazu(new T.TorusGeometry(.08, .014, 6, 16), "farbe", { farbe: F.messing, ort: [.14, 1.15, -.03] });
  /* Garderobe mit Haken für Hüte */
  s.brett(2.6, .2, .05, [-3.2, 1.86, -.04], { farbe: F.brett });
  s.brett(2.8, .05, .32, [-3.2, 2.16, -.17], { farbe: F.brettDunkel });
  for (const x of [-4.4, -2]) s.brett(.06, .3, .26, [x, 2, -.14], { farbe: F.brettDunkel });
  const haken = [-4.2, -3.7, -3.2, -2.7, -2.2];
  for (const x of haken) { s.dazu(new T.CylinderGeometry(.015, .015, .14, 6), "farbe", { farbe: F.messing, ort: [x, 1.84, -.13], dreh: [W, 0, 0] }); s.kugel(.026, "farbe", [x, 1.85, -.21], { farbe: F.messing }); }
  hut(s, haken[0], 1.74, "#4a3a30", "#b4573a"); hut(s, haken[2], 1.74, "#8a7a5c", "#2e211b"); hut(s, haken[4], 1.74, "#35474c", "#e9c48a");
  muetze(s, haken[1], 1.72, "#2c727a");
  s.brett(1.9, .06, .4, [-3.2, .47, -.3]); for (const x of [-4, -2.4]) s.brett(.07, .44, .34, [x, .22, -.3], { farbe: F.brettDunkel });
  s.matte(2.3, .8, "fleck", [-3.2, .015, -.35]);
  /* Tisch mit Kollektenkorb */
  s.brett(.7, .05, .5, [2.4, .8, -.5]); for (const x of [2.12, 2.68]) for (const z of [-.7, -.3]) s.brett(.05, .78, .05, [x, .39, z], { farbe: F.brettDunkel });
  s.saeule(.2, .14, .13, "farbe", [2.4, .89, -.5], { farbe: "#cf9f5a", kante: true }, 14); s.saeule(.18, .18, .01, "farbe", [2.4, .952, -.5], { farbe: "#8f6430" }, 14);

  /* Bänke */
  for (let i = 0; i < 6; i++) for (const w of [-1, 1]) {
    const z = -4.4 - i * 1.25;
    s.brett(3, .06, .4, [w * 2.75, .46, z]); s.brett(3, .52, .05, [w * 2.75, .74, z + .22]);
    for (const x of [1.22, 4.28]) s.brett(.07, 1.02, .52, [w * x, .51, z + .04], { farbe: F.brettDunkel });
  }
  /* Altarraum */
  s.kasten(B * 2, .16, 5, "farbe", [0, .08, -L + 2.5], { farbe: F.stein, kante: true });
  s.brett(2.2, .95, .9, [0, .63, -15.6], { farbe: F.brett });
  s.kasten(2.44, .05, 1.06, "farbe", [0, 1.13, -15.6], { farbe: "#fffaf0", kante: true }); s.kasten(2.44, .24, .02, "farbe", [0, 1, -15.06], { farbe: "#fffaf0" });
  s.kasten(.7, .8, .02, "farbe", [0, .74, -15.04], { farbe: F.petrol });
  s.brett(.09, .85, .06, [0, 1.6, -15.8], { farbe: F.brettDunkel }); s.brett(.46, .09, .06, [0, 1.76, -15.8], { farbe: F.brettDunkel });
  for (const x of [-.85, .85]) { s.saeule(.05, .08, .1, "farbe", [x, 1.2, -15.6], { farbe: F.messing }); s.saeule(.035, .035, .3, "farbe", [x, 1.4, -15.6], { farbe: "#fffaf0" }); s.kugel(.03, "hell", [x, 1.59, -15.6], { farbe: "#ffd36e" }); }
  s.kasten(.42, .06, .3, "farbe", [0, 1.18, -15.4], { farbe: F.petrol }); s.kasten(.4, .03, .28, "farbe", [0, 1.22, -15.4], { farbe: "#ecd6a6", kante: true });
  s.kasten(.012, .034, .28, "farbe", [0, 1.222, -15.4], { farbe: "#8f6430" });
  for (const w of [-1, 1]) for (let i = 0; i < 6; i++) s.kasten(.13, .002, .009, "farbe", [w * .1, 1.237, -15.5 + i * .038], { farbe: "#7a4526" });
  s.dazu(aufMass(flach(bogenForm(0, 1.9, 4.4, 5.9, 2.4))), "glas", { uv: "eigen", ort: [0, 0, -L - .1] });
  s.dazu(tief(rahmenForm(0, 1.9, 4.4, 5.9, .28, 2.4), .08), "backstein", { ort: [0, 0, -L] });
  /* Taufbecken links, Kanzel rechts */
  s.saeule(.28, .36, .16, "farbe", [-3, .24, -14.6], { farbe: F.stein, kante: true }, 8); s.saeule(.18, .22, .5, "farbe", [-3, .55, -14.6], { farbe: F.stein }, 8);
  s.saeule(.5, .26, .34, "farbe", [-3, .95, -14.6], { farbe: F.stein, kante: true }, 8); s.saeule(.42, .42, .01, "farbe", [-3, 1.125, -14.6], { farbe: "#7fb4bb" }, 8);
  s.dazu(new T.CylinderGeometry(.62, .62, 1, 6), "holz", { farbe: F.brett, kante: true, ort: [3.3, 1.75, -14.4] });
  s.dazu(new T.CylinderGeometry(.7, .7, .08, 6), "holz", { farbe: F.brettDunkel, kante: true, ort: [3.3, 2.28, -14.4] });
  s.dazu(new T.CylinderGeometry(.55, .25, .5, 6), "holz", { farbe: F.brettDunkel, kante: true, ort: [3.3, 1, -14.4] }); s.brett(.36, .75, .36, [3.3, .5, -14.4], { farbe: F.brettDunkel });
  s.bauen(szene);
  /* Violettes Tuch für die Zeit vor Ostern, nur bei Station 4 */
  const tuch = new T.Group(), t = new Sammler(mat);
  t.kasten(.9, .82, .025, "farbe", [0, .74, -15.02], { farbe: "#6b4a86" }); t.kasten(.9, .012, 1.08, "farbe", [0, 1.162, -15.58], { farbe: "#6b4a86" });
  t.bauen(tuch); tuch.visible = false; szene.add(tuch);
  /* Vier Felder vor dem mittleren Fenster links, eines ist leer. Nur bei Station 6 */
  const felder = new T.Group();
  [["stab", 0, 1], ["burg", 1, 1], ["licht", 0, 0], ["leer", 1, 0]].forEach(([art, x, y]) => {
    const n = brettMit(zeichenBild(art), .86, .86, .05); n.position.set(-4.86, 1.95 + y * .92, -8.04 - x * .92); n.rotation.y = W; felder.add(n);
  });
  felder.visible = false; szene.add(felder);
  return { szene, tuch, felder };
}

/* Der Hut hängt am Haken, die Öffnung zeigt zur Wand. */
function hut(s, x, y, farbe, band) {
  const d = [-W - .25, 0, 0];
  s.dazu(new T.CylinderGeometry(.2, .2, .018, 20), "farbe", { farbe, ort: [x, y, -.12], dreh: d });
  s.dazu(new T.CylinderGeometry(.1, .125, .13, 16), "farbe", { farbe, ort: [x, y + .015, -.19], dreh: d });
  s.dazu(new T.CylinderGeometry(.126, .129, .04, 16), "farbe", { farbe: band, ort: [x, y + .005, -.148], dreh: d });
}
function muetze(s, x, y, farbe) {
  s.dazu(new T.SphereGeometry(.13, 14, 8, 0, Math.PI * 2, 0, Math.PI * .55), "farbe", { farbe, ort: [x, y - .06, -.13] });
  s.saeule(.135, .135, .06, "farbe", [x, y - .09, -.13], { farbe: "#e9c48a" }, 14); s.kugel(.04, "farbe", [x, y + .09, -.13], { farbe: "#e9c48a" });
}

/* Die Kirche. Der Eingang liegt bei z = 0, der Altar im Osten bei z = -17.
   Was man antippen kann, steht mit seinen Maßen in kirchgang.js: Wer hier etwas
   verschiebt, muss es dort auch verschieben. */
import * as T from "./vendor/three/three.module.min.js";
import { F, Sammler, bogenForm, bogenLoch, rechteck, tief, flach, mitLoechern, aufMass, LINKS, RECHTS } from "./bauteile.js";
import { brettMit, zeichenBild, tafelBild } from "./muster.js";
import { rund, drechsel, eckig, relief, rohr, deckenrand, behang } from "./feinformen.js";
import { kirchenstoffe, spiegelraum, SONNE, FENSTER } from "./kirchenstoffe.js";

const W = Math.PI / 2, B = 5, L = 18, H = 6.4;
const EICHE = "#b27643", DUNKEL = "#7d4a28", TIEF = "#5a321a", STEIN = "#e2d3b8", GOLD = "#d9a441";
/* Bogenrahmen. Das Loch läuft andersherum als der Rand, damit auch die Innenseite zu sehen ist. */
const rahmenForm = (m, b, k, s, d, u = 0) => mitLoechern(bogenForm(m, b + 2 * d, k, s + d * 1.25, u), new T.Path(bogenLoch(m, b, k, s, u + .0001).getPoints(14).reverse()));
const BAENKE = [0, 1, 2, 3, 4, 5].map(i => -4.4 - i * 1.25);

export function kircheBauen(renderer) {
  const szene = new T.Scene();
  const mat = kirchenstoffe([
    ...BAENKE.flatMap(z => [-2.75, 2.75].map(x => [x, z + .05, 1.55, .26, .8])), [0, -15.6, 1.1, .45, 1.2], [-3, -14.6, .3, .3, 1.2], [3.3, -14.4, .25, .25, 1.2], [3.3, -16.2, .36, 1.1, .6],
    [2.4, -.5, .32, .22, .7], [-3.2, -.3, .95, .18, .8], [-4.15, -15.4, .16, .16, 1], [-4.55, -.75, .16, .16, 1], ...[-2.5, -6.5, -10.5, -14.5].flatMap(z => [-4.83, 4.83].map(x => [x, z, .17, .25, .9]))
  ]);
  szene.environment = spiegelraum(renderer); szene.environmentIntensity = .62;
  const oben = new T.HemisphereLight("#fff3dc", "#a07a58", 1.25), sonne = new T.DirectionalLight("#fff0d2", 4.6), kerzenlicht = new T.PointLight("#ffb765", 5, 6, 1.6);
  sonne.position.copy(SONNE).multiplyScalar(22).add(new T.Vector3(0, 1.5, -9)); sonne.target.position.set(0, 1.5, -9);
  sonne.castShadow = true; sonne.shadow.mapSize.set(2048, 2048); sonne.shadow.bias = -.0006; sonne.shadow.normalBias = .02;
  Object.assign(sonne.shadow.camera, { left: -10, right: 10, top: 7, bottom: -7, near: 1, far: 45 }); sonne.shadow.camera.updateProjectionMatrix();
  kerzenlicht.position.set(0, 1.95, -15.15); szene.add(oben, sonne, sonne.target, kerzenlicht);

  /* r: Raum, wirft keinen Schatten. s: alles, was darin steht */
  const r = new Sammler(mat), s = new Sammler(mat);
  const brett = (b, h, t, ort, farbe = EICHE, mehr = {}) => s.dazu(rund(b, h, t, mehr.r || .012, mehr.k || 1), "holz", { ort, farbe, streuung: .12, ...mehr });
  const ding = (geo, stoff, ort, farbe, dreh) => s.dazu(geo, stoff, { ort, farbe, dreh });

  raumBauen(r, brett, ding);
  eingangBauen(s, brett, ding);
  orgelBauen(s, brett, ding);
  for (const z of BAENKE) for (const w of [-1, 1]) bank(s, brett, ding, w * 2.75, z);
  altarBauen(s, brett, ding);
  taufbecken(s, ding);
  kanzel(s, brett, ding);
  for (const [z, y] of [[-5.2, 4.5], [-10, 5.3]]) leuchter(s, ding, 0, y, z);
  r.bauen(szene, { faengt: true }); s.bauen(szene, { wirft: true, faengt: true });
  for (const n of szene.children) if (n.isMesh && [mat.hell, mat.glas, mat.ostglas, mat.strahl].includes(n.material)) n.castShadow = n.receiveShadow = false;

  /* Schein um die Kerzen am Altar */
  const glut = new T.SpriteMaterial({ map: scheinBild(), color: "#ffb45a", transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: .6 });
  for (const [x, y, z, g] of [[-.85, 1.66, -15.6, .55], [.85, 1.66, -15.6, .55], [-4.15, 1.93, -15.4, .5]]) { const n = new T.Sprite(glut); n.position.set(x, y, z); n.scale.setScalar(g); szene.add(n); }

  /* Violettes Tuch für die Zeit vor Ostern, nur bei Station 4 */
  const tuch = new T.Group(), t = new Sammler(mat);
  t.dazu(behang(.92, .84), "lila", { ort: [0, 1.163, -14.985] }); t.dazu(rund(.92, .008, .55, .003), "tuch", { farbe: "#6b4390", ort: [0, 1.16, -15.257] });
  t.bauen(tuch, { faengt: true }); tuch.visible = false; szene.add(tuch);
  /* Vier Felder vor dem mittleren Fenster links, eines ist leer. Nur bei Station 6 */
  const felder = new T.Group();
  [["stab", 0, 1], ["burg", 1, 1], ["licht", 0, 0], ["leer", 1, 0]].forEach(([art, x, y]) => {
    const n = brettMit(zeichenBild(art), .86, .86, .05); n.position.set(-4.86, 1.95 + y * .92, -8.04 - x * .92); n.rotation.y = W; felder.add(n);
  });
  felder.visible = false; szene.add(felder);
  const lieder = brettMit(tafelBild("316 | 171 | 100", .36, .54, { grund: "#4a2a17", tinte: "#f3e6cb", rand: "#7d4a28", schrift: .15, holz: false }), .36, .54, .012); lieder.position.set(4.6, 2.2, -14.202); szene.add(lieder);
  return { szene, tuch, felder, neuSpiegeln() { szene.environment = spiegelraum(renderer); } };
}

/* ================= Der Raum ================= */
function raumBauen(r, brett, ding) {
  const weiss = { farbe: "#f7ecd8" }, stein = { farbe: STEIN };
  r.matte(B * 2, L, "boden", [0, 0, -L / 2], { uv: "welt", farbe: "#f2e6d2" });
  r.dazu(flach(mitLoechern(rechteck(-B, 0, B, H + 3.4), bogenLoch(0, 2, 2.2, 3.2, .001))), "putz", { ...weiss, dreh: [0, Math.PI, 0] });
  r.dazu(flach(mitLoechern(rechteck(-B, 0, B, H + 3.4), bogenLoch(0, 2.4, 4.4, 5.9, 1.9))), "putz", { ...weiss, ort: [0, 0, -L] });
  for (const w of [-1, 1]) {
    const dreh = w > 0 ? RECHTS : LINKS, m = z => w > 0 ? z : -z;
    r.dazu(flach(mitLoechern(w > 0 ? rechteck(-L, 0, 0, H) : rechteck(0, 0, L, H), ...FENSTER.map(z => bogenLoch(m(z), 1.3, 3.7, 4.9, 1.9)))), "putz", { ...weiss, ort: [w * B, 0, 0], dreh });
    FENSTER.forEach((z, i) => {
      const g = aufMass(flach(bogenForm(m(z), 1.3, 3.7, 4.9, 1.9), 16)), uv = g.attributes.uv;
      for (let k = 0; k < uv.count; k++) uv.setX(k, (i + (w > 0 ? uv.getX(k) : uv.getX(k))) / 3);
      r.dazu(g, "glas", { uv: "eigen", ort: [w * (B + .24), 0, 0], dreh, farbe: "#fffaf0" });
      laibung(r, m(z), 1.3, 3.7, 4.9, 1.9, .24, [w * B, 0, 0], dreh);
      for (const y of [2.55, 3.25, 3.95]) r.dazu(new T.CylinderGeometry(.009, .009, 1.24, 6), "eisen", { farbe: "#2c2825", ort: [w * (B + .2), y, z], dreh: [W, 0, 0] });
      r.dazu(rund(.24, .09, 1.72, .03, 2), "stein", { ...stein, ort: [w * (B - .03), 1.85, z] });
    });
    for (const z of [-2.5, -6.5, -10.5, -14.5]) {
      /* Pfeiler mit Fuß und Kopf aus Stein, darüber der Dachbinder */
      r.dazu(rund(.34, H - .5, .5, .02), "backstein", { ort: [w * (B - .17), H / 2 + .05, z] });
      r.dazu(rund(.44, .34, .62, .03, 2), "stein", { ...stein, ort: [w * (B - .2), .17, z] }); r.dazu(rund(.4, .06, .56, .025, 2), "stein", { ...stein, ort: [w * (B - .19), .39, z] });
      for (const [y, h, b] of [[5.35, .07, .4], [5.47, .14, .5], [5.6, .08, .6]]) r.dazu(rund(b * .85, h, b + .1, .03, 2), "stein", { ...stein, ort: [w * (B - .2), y, z] });
      const g = rund(.24, 6.1, .26, .03); g.rotateZ(w * .98); r.dazu(g, "decke", { farbe: DUNKEL, ort: [w * 2.45, H + 1.42, z] });
      /* Geschwungene Streben vom Pfeiler in den Raum */
      r.dazu(strebe(), "decke", { farbe: DUNKEL, ort: [w * (B - .12), 5.62, z + (w > 0 ? -.1 : .1)], dreh: [0, w > 0 ? Math.PI : 0, 0] });
    }
    const g = new T.PlaneGeometry(6.1, L, 6, 1); g.rotateX(W); g.rotateZ(-w * .59); r.dazu(g, "decke", { farbe: "#a5703f", ort: [w * 2.5, H + 1.68, -L / 2] });
    for (const t of [.18, .5, .82]) { const x = w * (5 - 5 * t); r.dazu(rund(.16, .18, L, .02), "decke", { farbe: DUNKEL, ort: [x, 6.3 + 3.38 * t, -L / 2] }); }
    r.dazu(rund(.06, .62, L, .015), "backstein", { ort: [w * (B - .03), .31, -L / 2] }); r.dazu(rund(.11, .07, L, .025, 2), "stein", { ...stein, ort: [w * (B - .045), .65, -L / 2] });
    r.dazu(rund(.16, .16, L, .05, 2), "stein", { ...stein, ort: [w * (B - .06), H - .05, -L / 2] });
  }
  for (const z of [-2.5, -6.5, -10.5, -14.5]) { r.dazu(rund(6.4, .22, .22, .025), "decke", { farbe: DUNKEL, ort: [0, 7.55, z] }); r.dazu(rund(.2, 2.2, .2, .025), "decke", { farbe: DUNKEL, ort: [0, 8.65, z] }); r.dazu(drechsel([[0, -.26], [.05, -.22], [.09, -.14], [.06, -.06], [.12, 0]], 16), "decke", { farbe: DUNKEL, ort: [0, 7.46, z] }); }
  /* Fenster im Osten */
  r.dazu(aufMass(flach(bogenForm(0, 2.4, 4.4, 5.9, 1.9), 20)), "ostglas", { uv: "eigen", ort: [0, 0, -L - .3], farbe: "#fffaf0" });
  laibung(r, 0, 2.4, 4.4, 5.9, 1.9, .3, [0, 0, -L], [0, 0, 0]);
  for (const x of [-.4, .4]) r.dazu(new T.CylinderGeometry(.012, .012, 3.9, 6), "eisen", { farbe: "#2c2825", ort: [x, 3.75, -L - .27] });
  for (const y of [2.6, 3.3, 4, 4.7]) r.dazu(new T.CylinderGeometry(.01, .01, 2.36, 6), "eisen", { farbe: "#2c2825", ort: [0, y, -L - .27], dreh: [0, 0, W] });
  r.dazu(rund(2.9, .1, .26, .035, 2), "stein", { ...stein, ort: [0, 1.84, -L + .03] });
  /* Altarraum: eine Stufe mit runder Kante */
  r.dazu(rund(B * 2 + .1, .16, 5.1, .035, 2), "stein", { farbe: "#ecdfc6", ort: [0, .08, -L + 2.55], uv: "welt" });
  r.matte(B * 2, 4.9, "boden", [0, .1605, -L + 2.45], { uv: "welt", farbe: "#fbf0dc" });
  /* Sonnenstrahlen durch die Fenster rechts */
  for (const z of FENSTER) for (const d of [-.5, -.17, .17, .5]) {
    const k = SONNE, u = [B, 2.05, z + d], o = [B, 4.3, z + d], a = 1.95 / k.y, g = new T.BufferGeometry(), weiter = (p, t) => [p[0] - k.x * t, p[1] - k.y * t, p[2] - k.z * t], p = [u, o, weiter(o, a * 2.1), weiter(u, a)];
    g.setAttribute("position", new T.Float32BufferAttribute([...p[0], ...p[1], ...p[2], ...p[0], ...p[2], ...p[3]], 3)); g.setAttribute("uv", new T.Float32BufferAttribute([0, 1, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0], 2)); g.setAttribute("normal", new T.Float32BufferAttribute(Array(6).fill([0, 0, 1]).flat(), 3));
    r.dazu(g, "strahl", { uv: "eigen" });
  }
}
/* Fensterlaibung: Stein innen, Backsteinbogen außen herum */
function laibung(r, m, b, k, s, u, t, ort, dreh) {
  r.dazu(tief(rahmenForm(m, b - .002, k, s, .03, u), t, 14), "stein", { farbe: STEIN, ort: schieben(ort, dreh, -t), dreh });
  r.dazu(relief(rahmenForm(m, b, k, s, .1, u), .04, .02, 14), "stein", { farbe: STEIN, ort, dreh });
  r.dazu(relief(rahmenForm(m, b + .2, k, s + .12, .2, u), .012, .012, 14), "backstein", { ort, dreh });
}
const schieben = (ort, dreh, t) => [ort[0] + Math.sin(dreh[1]) * t, ort[1], ort[2] + Math.cos(dreh[1]) * t];
function strebe() { const f = new T.Shape(); f.moveTo(0, 0); f.lineTo(.16, 0); f.quadraticCurveTo(.3, 1.35, 1.75, 1.8); f.lineTo(1.75, 2); f.lineTo(1.5, 2); f.quadraticCurveTo(.1, 1.6, 0, .5); f.closePath(); return relief(f, .16, .02, 12); }

/* ================= Eingang ================= */
function eingangBauen(s, brett, ding) {
  s.dazu(relief(rahmenForm(0, 2, 2.2, 3.2, .1, 0), .1, .025, 14), "stein", { farbe: STEIN, ort: [0, 0, -.12] }); s.dazu(relief(rahmenForm(0, 2.24, 2.2, 3.34, .22, 0), .04, .015, 14), "backstein", { ort: [0, 0, -.05] });
  /* Zwei Flügel aus einzelnen Brettern, dahinter eine dunkle Fläche */
  s.dazu(aufMass(flach(bogenForm(0, 2, 2.2, 3.2))), "holz", { farbe: TIEF, ort: [0, 0, .06], dreh: [0, Math.PI, 0] });
  const bogenHoehe = x => { const t = Math.sqrt(Math.max(0, 1 - Math.abs(x) / .985)); return (1 - t) ** 2 * 2.2 + 2 * t * (1 - t) * 2.86 + t * t * 3.19; };
  for (let i = 0; i < 10; i++) { const a = -1 + i * .2 + .006, f = new T.Shape(); f.moveTo(a, .01); f.lineTo(a + .188, .01); for (let j = 6; j >= 0; j--) { const x = a + .188 * j / 6; f.lineTo(x, bogenHoehe(x) - .012); } f.closePath(); s.dazu(relief(f, .04, .005), "holz", { farbe: i % 2 ? "#8c5530" : "#96602f", ort: [0, 0, -.015] }); }
  brett(.05, 2.95, .04, [0, 1.48, -.035], DUNKEL);
  for (const y of [.55, 1.95]) for (const w of [-1, 1]) {
    ding(rund(.72, .07, .018, .006), "eisen", [w * .58, y, -.032], "#3a3631"); for (let i = 0; i < 4; i++) ding(new T.SphereGeometry(.017, 8, 6), "eisen", [w * (.3 + i * .18), y, -.043], "#4a453f");
    for (const d of [-1, 1]) ding(rohr([[w * .24, y, -.034], [w * .16, y + d * .04, -.034], [w * .14, y + d * .1, -.034], [w * .2, y + d * .13, -.034], [w * .235, y + d * .09, -.034]], .012, 18, 6), "eisen", [0, 0, 0], "#3a3631");
  }
  ding(drechsel([[0, 0], [.075, 0], [.07, .012], [.03, .02], [0, .02]], 24), "messing", [.16, 1.16, -.03], GOLD, [-W, 0, 0]); ding(new T.TorusGeometry(.07, .013, 10, 28), "messing", [.16, 1.09, -.06], GOLD);
  /* Garderobe */
  brett(2.7, .24, .04, [-3.2, 1.86, -.03], EICHE, { r: .016 }); brett(2.86, .045, .34, [-3.2, 2.17, -.18], DUNKEL, { r: .018 }); brett(2.7, .03, .03, [-3.2, 2.0, -.06], DUNKEL);
  const konsole = new T.Shape(); konsole.moveTo(0, 0); konsole.lineTo(.27, 0); konsole.quadraticCurveTo(.25, -.09, .13, -.11); konsole.quadraticCurveTo(.05, -.14, .05, -.3); konsole.lineTo(0, -.3); konsole.closePath();
  for (const x of [-4.4, -3.2, -2]) ding(relief(konsole, .035, .008), "holz", [x - .018, 2.145, -.03], DUNKEL, [0, W, 0]);
  const haken = [-4.2, -3.7, -3.2, -2.7, -2.2];
  for (const x of haken) { ding(drechsel([[0, 0], [.034, 0], [.03, .01], [.012, .016], [.01, .02]], 18), "messing", [x, 1.86, -.05], GOLD, [-W, 0, 0]); ding(rohr([[x, 1.86, -.06], [x, 1.83, -.12], [x, 1.8, -.17], [x, 1.83, -.21], [x, 1.88, -.2]], .009, 18, 8), "messing", [0, 0, 0], GOLD); ding(new T.SphereGeometry(.019, 12, 8), "messing", [x, 1.89, -.2], GOLD); }
  hut(ding, haken[0], 1.74, "#4a3a30", "#a8452f"); hut(ding, haken[2], 1.74, "#8d7c5a", "#2e211b"); hut(ding, haken[4], 1.74, "#35474c", "#d9b06a"); muetze(ding, haken[1], 1.72, "#2c727a");
  /* Schal über dem vierten Haken */
  for (const [d, l] of [[-.035, .74], [.04, .6]]) { const g = behang(.1, l, .02); ding(g, "tuch", [haken[3] + d, 1.87, -.17 - d * .3], "#a8452f"); for (const y of [.08, .13]) ding(rund(.102, .018, .03, .004), "tuch", [haken[3] + d, 1.87 - l + y, -.155 - d * .3], "#e9c48a"); }
  /* Bank, Schirme und Liedertafel */
  brett(1.94, .05, .4, [-3.2, .475, -.3], EICHE, { r: .02, k: 2 }); brett(1.7, .09, .03, [-3.2, .4, -.13], DUNKEL);
  for (const x of [-4, -2.4]) { const f = new T.Shape(); f.moveTo(-.17, 0); f.lineTo(-.07, 0); f.quadraticCurveTo(0, .13, .07, 0); f.lineTo(.17, 0); f.quadraticCurveTo(.1, .22, .15, .44); f.lineTo(-.15, .44); f.quadraticCurveTo(-.1, .22, -.17, 0); ding(relief(f, .04, .01), "holz", [x + .03, .005, -.3], DUNKEL, [0, -W, 0]); }
  ding(drechsel([[0, .01], [.12, .01], [.14, .06], [.13, .3], [.155, .52], [.165, .54], [.15, .55], [.13, .5], [.12, .06], [0, .05]], 28), "lack", [-4.55, 0, -.75], "#2f6f78");
  for (const [x, z, f, n] of [[-.03, .02, "#7a2f2a", .05], [.04, -.03, "#2e3f58", -.05]]) { ding(drechsel([[.008, .08], [.02, .16], [.045, .5], [.03, .62], [.012, .66], [.008, .84]], 12), "tuch", [-4.55 + x, 0, -.75 + z], f, [0, 0, n]); ding(rohr([[-4.55 + x - n * .8, .82, -.75 + z], [-4.55 + x - n * .88, .92, -.75 + z], [-4.55 + x - n * .5, .95, -.75 + z], [-4.55 + x - n * .2, .9, -.75 + z]], .012, 14, 8), "holz", [0, 0, 0], TIEF); }
  /* Tisch mit Kollektenkorb */
  s.dazu(rund(.76, .045, .56, .018, 2), "holz", { farbe: EICHE, ort: [2.4, .8, -.5] }); brett(.64, .09, .44, [2.4, .74, -.5], DUNKEL);
  for (const x of [2.1, 2.7]) for (const z of [-.7, -.3]) ding(drechsel([[.018, 0], [.026, .03], [.016, .06], [.03, .14], [.034, .3], [.02, .44], [.028, .47], [.022, .5], [.034, .56], [.034, .74]], 16), "holz", [x, 0, z], DUNKEL);
  const korb = drechsel([[.05, 0], [.14, 0], [.175, .04], [.2, .1], [.205, .14], [.19, .14], [.165, .05], [.13, .02], [0, .02]], 36), uv = korb.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 6, uv.getY(i) * 2);
  ding(korb, "korb", [2.4, .823, -.5], "#ffffff"); const zopf = []; for (let i = 0; i < 48; i++) { const w = i * Math.PI / 24; zopf.push([Math.cos(w) * (.198 + .006 * Math.cos(w * 12)), .14 + .007 * Math.sin(w * 12), Math.sin(w) * (.198 + .006 * Math.cos(w * 12))]); } ding(rohr(zopf, .012, 160, 6, true), "farbe", [2.4, .823, -.5], "#a9763a");
  [[-.05, .03], [.04, .05], [.02, -.05], [-.07, -.04], [.08, -.01], [0, .01]].forEach(([x, z], i) => ding(new T.CylinderGeometry(.022, .022, .005, 20), "messing", [2.4 + x, .85 + i * .003, -.5 + z], i % 2 ? "#d9a441" : "#c9ccd0", [i * .13 - .3, 0, i * .11 - .2]));
}
/* Der Hut hängt am Haken, die Öffnung zeigt zur Wand. */
function hut(ding, x, y, farbe, band) {
  const d = [-W - .25, 0, 0];
  ding(drechsel([[.118, .0], [.15, -.002], [.19, .008], [.205, .022], [.2, .026], [.16, .012], [.128, .012], [.122, .05], [.112, .115], [.095, .135], [.05, .128], [0, .118]], 36), "tuch", [x, y, -.12], farbe, d);
  ding(drechsel([[.129, .014], [.131, .016], [.126, .05], [.123, .051]], 36), "lack", [x, y, -.12], band, d);
}
function muetze(ding, x, y, farbe) {
  const g = drechsel([[.128, -.1], [.14, -.09], [.14, -.045], [.13, -.035], [.132, 0], [.115, .06], [.07, .1], [0, .112]], 40), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const w = Math.atan2(p.getZ(i), p.getX(i)), q = 1 + .025 * Math.sin(w * 20); p.setX(i, p.getX(i) * q); p.setZ(i, p.getZ(i) * q); } g.computeVertexNormals();
  ding(g, "tuch", [x, y - .03, -.13], farbe); ding(drechsel([[.142, -.092], [.147, -.08], [.147, -.055], [.142, -.043]], 40), "tuch", [x, y - .03, -.13], "#e9c48a");
  for (let i = 0; i < 26; i++) { const a = i * 2.4, h = 1 - 2 * (i + .5) / 26, q = Math.sqrt(1 - h * h); ding(new T.SphereGeometry(.016, 6, 5), "tuch", [x + Math.cos(a) * q * .03, y + .1 + h * .03, -.13 + Math.sin(a) * q * .03], "#f0d6a4"); }
}

/* ================= Empore mit Orgel über dem Eingang ================= */
function orgelBauen(s, brett, ding) {
  brett(9.9, .14, 2.2, [0, 3.72, -1.1], DUNKEL, { r: .03 }); brett(9.9, .2, .16, [0, 3.62, -2.2], EICHE, { r: .03 });
  for (const x of [-4.2, -2.1, 2.1, 4.2]) brett(.16, .18, 2.1, [x, 3.57, -1.05], DUNKEL, { r: .025 });
  brett(9.9, .08, .16, [0, 4.72, -2.22], DUNKEL, { r: .03, k: 2 }); brett(9.9, .16, .1, [0, 3.85, -2.22], DUNKEL); for (let i = 0; i <= 12; i++) brett(.12, .86, .08, [-4.953 + i * .8255, 4.29, -2.2], DUNKEL);
  for (let i = 0; i < 12; i++) { const x = -4.54 + i * .8255; brett(.74, .74, .04, [x, 4.29, -2.2], EICHE); s.dazu(relief(rahmenForm(0, .3, 4.36, 4.56, .035, 4.02), .012, .008, 8), "holz", { farbe: DUNKEL, ort: [x, 0, -2.225], dreh: [0, Math.PI, 0] }); }
  /* Gehäuse: drei Türme und zwei Felder dazwischen */
  brett(4.6, .9, .7, [0, 4.6, -.62], DUNKEL); brett(4.76, .1, .84, [0, 5.06, -.66], EICHE, { r: .03, k: 2 });
  const pfeife = (x, z, r, u, h, f = "#dfe2e4") => { ding(drechsel([[r * .22, 0], [r * .95, h * .16], [r, h * .165], [r, h]], 16), "zinn", [x, u, z], f); ding(new T.SphereGeometry(r * .5, 10, 6, 0, Math.PI), "eisen", [x, u + h * .2, z - r * .86], "#3b3d40", [0, Math.PI, 0]); };
  for (const [x, n, h, r] of [[0, 7, 2.3, .085], [-1.95, 5, 1.75, .07], [1.95, 5, 1.75, .07]]) {
    for (let i = 0; i < n; i++) { const w = (i - (n - 1) / 2) / ((n - 1) / 2), a = w * 1.25; pfeife(x + Math.sin(a) * r * (n - 1) * .62, -.72 - Math.cos(a) * r * 3, r * .92, 5.12, h * (1 - .13 * Math.abs(w)), "#e6d3a0"); }
    const q = r * n * .78; s.dazu(new T.CylinderGeometry(q, q * .92, .1, 24, 1, false, W, Math.PI), "holz", { farbe: EICHE, ort: [x, 5.16, -.74] }); s.dazu(new T.CylinderGeometry(q * 1.12, q, .14, 24, 1, false, W, Math.PI), "holz", { farbe: EICHE, ort: [x, 5.2 + h, -.74] });
    for (const w of [-1, 1]) brett(.09, h + .2, .4, [x + w * (q + .02), 5.12 + h / 2, -.55], DUNKEL); ding(drechsel([[.1, 0], [.12, .03], [.05, .06], [.07, .12], [.03, .2], [0, .25]], 16), "messing", [x, 5.27 + h, -.8], GOLD);
  }
  for (const w of [-1, 1]) for (let i = 0; i < 9; i++) pfeife(w * (.62 + i * .098), -.86, .042, 5.12, 1.45 - Math.sin((i + .5) / 9 * Math.PI) * .45);
  for (const w of [-1, 1]) { ding(rohr([[w * .55, 6.75, -.86], [w * .8, 6.72, -.86], [w * 1.05, 6.52, -.86], [w * 1.3, 6.62, -.86], [w * 1.52, 6.88, -.86]], .035, 24, 8), "messing", [0, 0, 0], GOLD); }
}

/* ================= Eine Bank ================= */
const WANGE = (() => { const f = new T.Shape(); f.moveTo(-.25, 0); f.lineTo(.25, 0); f.lineTo(.25, .1); f.quadraticCurveTo(.2, .3, .235, .5); f.lineTo(.29, .97); f.bezierCurveTo(.31, 1.08, .13, 1.09, .15, .95); f.quadraticCurveTo(.14, .7, -.08, .69); f.bezierCurveTo(-.3, .7, -.3, .54, -.2, .52); f.quadraticCurveTo(-.17, .3, -.25, .1); f.closePath(); return f; })();
function bank(s, brett, ding, x, z) {
  for (const w of [-1.53, 1.53]) { s.dazu(relief(WANGE, .05, .012, 8), "holz", { farbe: DUNKEL, streuung: .1, ort: [x + w + .025, 0, z + .04], dreh: [0, -W, 0] }); }
  brett(3.02, .045, .42, [x, .46, z], EICHE, { r: .018, dreh: [.03, 0, 0] });
  const lehne = [-.1, 0, 0]; brett(3.02, .56, .028, [x, .74, z + .235], EICHE, { dreh: lehne }); brett(3.04, .06, .07, [x, 1.0, z + .262], DUNKEL, { r: .025, k: 2, dreh: lehne });
  for (const y of [.52, .92]) brett(3.02, .06, .022, [x, y, z + .255 + (y - .74) * .1], DUNKEL, { dreh: lehne }); for (const d of [-1.02, 0, 1.02]) brett(.07, .38, .022, [x + d, .72, z + .254], DUNKEL, { dreh: lehne });
  brett(2.9, .02, .14, [x, .81, z + .335], EICHE); brett(2.9, .05, .015, [x, .83, z + .4], EICHE);
  const n = Math.round(Math.abs(x * 7 + z * 13)); for (let i = 0; i < 3; i++) { const q = ((n * (i + 3) * 37) % 100) / 100; ding(rund(.13, .035, .1, .006), "lack", [x - 1.1 + i * .95 + q * .35, .838, z + .335], ["#7a2f2a", "#2e4a4f", "#3a3154"][(i + n) % 3], [0, (q - .5) * .4, 0]); }
}

/* ================= Altar ================= */
function altarBauen(s, brett, ding) {
  brett(2.36, .1, 1.04, [0, .21, -15.6], DUNKEL, { r: .03, k: 2 }); brett(2.14, .84, .84, [0, .66, -15.6], EICHE); brett(2.3, .06, .98, [0, 1.09, -15.6], DUNKEL, { r: .02 });
  for (let i = 0; i < 5; i++) { const x = (i - 2) * .42; s.dazu(relief(rahmenForm(x, .24, .72, .9, .035, .32), .02, .01, 10), "holz", { farbe: DUNKEL, ort: [0, 0, -15.185] }); s.dazu(flach(bogenForm(x, .24, .72, .9, .32)), "holz", { farbe: "#c98c52", ort: [0, 0, -15.176] }); }
  for (const x of [-1.05, 1.05]) ding(drechsel([[.05, .26], [.06, .3], [.035, .34], [.045, .5], [.045, .85], [.035, .98], [.06, 1.02], [.06, 1.06]], 18), "holz", [x, 0, -15.17], DUNKEL);
  /* Weiße Decke mit Falten und Spitzenrand */
  s.dazu(rund(2.4, .022, 1.06, .01), "tuch", { farbe: "#fbf6ea", ort: [0, 1.136, -15.6] }); s.dazu(deckenrand(2.4, 1.06, .27), "tuch", { farbe: "#fbf6ea", ort: [0, 1.146, -15.6], uv: "eigen" });
  s.dazu(behang(.72, .76), "gruen", { ort: [0, 1.155, -15.003] }); s.dazu(rund(.72, .007, .5, .003), "tuch", { farbe: "#1f5d66", ort: [0, 1.152, -15.25] });
  /* Kreuz */
  brett(.3, .04, .18, [0, 1.17, -15.8], TIEF, { r: .014 }); brett(.2, .04, .13, [0, 1.205, -15.8], TIEF, { r: .014 }); brett(.075, .84, .05, [0, 1.62, -15.8], DUNKEL, { r: .014 }); brett(.46, .075, .05, [0, 1.76, -15.8], DUNKEL, { r: .014 });
  for (const [x, y] of [[-.235, 1.76], [.235, 1.76], [0, 2.045]]) ding(drechsel([[0, -.032], [.05, -.03], [.052, 0], [.05, .03], [0, .032]], 20), "messing", [x, y, -15.8], GOLD, [W, 0, 0]); ding(new T.TorusGeometry(.1, .011, 10, 36), "messing", [0, 1.76, -15.8], GOLD);
  /* Leuchter */
  for (const x of [-.85, .85]) { ding(drechsel([[0, 0], [.085, 0], [.08, .014], [.045, .026], [.02, .045], [.034, .065], [.018, .085], [.022, .12], [.036, .135], [.06, .15], [.055, .16], [0, .158]], 28), "messing", [x, 1.147, -15.6], GOLD); kerze(ding, x, 1.3, -15.6, .032, .29); }
  /* Aufgeschlagene Bibel auf einem kleinen Pult */
  const seite = w => { const g = new T.PlaneGeometry(.2, .27, 12, 1); g.rotateX(-W); g.translate(w * .1, 0, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const d = Math.abs(p.getX(i)) / .2; p.setY(i, .032 * Math.sin(Math.min(1, d * 2.6) * W) - .018 * d * d); } g.computeVertexNormals(); return g; }, kipp = [.16, 0, 0], O = [0, 1.186, -15.38];
  ding(rund(.45, .014, .31, .005), "lack", O, "#6d2320", kipp); for (const w of [-1, 1]) { ding(rund(.2, .022, .275, .005), "farbe", [w * .102, 1.199, -15.38], "#efdfb8", kipp); ding(seite(w), "farbe", [0, 1.207, -15.38], "#fbf3dc", kipp); for (let i = 0; i < 9; i++) ding(new T.BoxGeometry(.135, .001, .006), "farbe", [w * .112, 1.2375 - Math.sin(.16) * (-.095 + i * .024), -15.38 - .095 + i * .024], i ? "#8d7a63" : "#a8322a", kipp); }
  ding(rund(.016, .002, .34, .001), "tuch", [.02, 1.243, -15.36], "#a8322a", kipp);
  /* Zwei Sträuße */
  for (const x of [-.5, .5]) { ding(drechsel([[0, 0], [.04, 0], [.062, .05], [.055, .1], [.03, .14], [.042, .165], [.036, .165], [.024, .14], [0, .13]], 24), "lack", [x, 1.147, -15.86], "#2f6f78"); for (let i = 0; i < 17; i++) { const w = i * 2.4, q = Math.sqrt(i / 17), px = x + Math.cos(w) * q * .13, pz = -15.86 + Math.sin(w) * q * .11, py = 1.47 - q * q * .1; ding(rohr([[x, 1.29, -15.86], [(x + px) / 2, 1.39, (pz - 15.86) / 2], [px, py, pz]], .003, 5, 4), "farbe", [0, 0, 0], "#4f7a3a"); bluete(ding, px, py, pz, ["#fdf6e6", "#e8b13e", "#c9503a"][i % 3], w); } }
  /* Osterkerze neben dem Taufbecken */
  ding(drechsel([[0, 0], [.17, 0], [.16, .03], [.06, .06], [.03, .12], [.05, .17], [.028, .24], [.026, .6], [.045, .66], [.03, .72], [.05, .82], [.1, .86], [.09, .88], [0, .875]], 28), "messing", [-4.15, .16, -15.4], GOLD); kerze(ding, -4.15, 1.03, -15.4, .045, .82);
  ding(rund(.012, .2, .006, .002), "farbe", [-4.15, 1.5, -15.353], "#a8322a"); ding(rund(.1, .012, .006, .002), "farbe", [-4.15, 1.54, -15.353], "#a8322a");
}
function kerze(ding, x, y, z, r, h) {
  ding(drechsel([[0, 0], [r, 0], [r, h - .012], [r * .92, h], [r * .6, h - .008], [0, h - .012]], 20), "farbe", [x, y, z], "#fbf1d8"); ding(new T.CylinderGeometry(.003, .003, .025, 5), "farbe", [x, y + h, z], "#2b211b");
  ding(drechsel([[0, 0], [.012, .012], [.015, .026], [.009, .05], [0, .078]], 12, 3), "hell", [x, y + h + .006, z], "#ffd27a");
}
function bluete(ding, x, y, z, farbe, w) { for (let i = 0; i < 6; i++) { const a = w + i * Math.PI / 3; ding(new T.SphereGeometry(.017, 6, 5).scale(1, .45, .7), "tuch", [x + Math.cos(a) * .018, y + .002, z + Math.sin(a) * .018], farbe, [0, -a, .35]); } ding(new T.SphereGeometry(.01, 7, 5), "farbe", [x, y + .01, z], "#c98a24"); }

/* ================= Taufbecken ================= */
function taufbecken(s, ding) {
  const o = [-3, .16, -14.6], stein = (p, f = STEIN) => s.dazu(eckig(p, 8), "stein", { farbe: f, ort: o });
  stein([[0, 0], [.5, 0], [.5, .07], [.47, .09], [.42, .09], [.42, .15], [.36, .19], [.24, .22], [.2, .27], [.2, .5], [.25, .55], [.25, .58], [.3, .6], [.44, .72], [.53, .76], [.53, .93], [.55, .945], [.55, .985], [.52, 1], [.45, 1], [.42, .96], [.3, .86], [0, .84]]);
  for (let i = 0; i < 8; i++) { const w = i * Math.PI / 4, a = .53 * Math.cos(Math.PI / 8), p = [o[0] + Math.sin(w) * a, 0, o[2] + Math.cos(w) * a], dreh = [0, w, 0]; ding(new T.TorusGeometry(.055, .009, 8, 24), "stein", [p[0], 1.005, p[2]], "#f3e8d2", dreh); ding(new T.SphereGeometry(.02, 10, 8), "stein", [p[0], 1.005, p[2]], "#f3e8d2"); for (const x of [-.13, .13]) ding(rund(.012, .13, .016, .004), "stein", [p[0] + Math.cos(w) * x, 1.005, p[2] - Math.sin(w) * x], "#f3e8d2", dreh);
    const v = w + Math.PI / 8; ding(drechsel([[.03, 0], [.02, .02], [.022, .2], [.032, .23]], 12), "stein", [o[0] + Math.sin(v) * .205, o[1] + .27, o[2] + Math.cos(v) * .205], "#f3e8d2"); }
  ding(new T.CylinderGeometry(.42, .42, .004, 40), "lack", [-3, 1.108, -14.6], "#4f93a0"); for (const r of [.12, .22]) ding(new T.TorusGeometry(r, .0025, 6, 40), "lack", [-2.95, 1.111, -14.56], "#8cc0c8", [W, 0, 0]);
}

/* ================= Kanzel ================= */
function kanzel(s, brett, ding) {
  const X = 3.3, Z = -14.4, sechs = (p, f = DUNKEL) => s.dazu(eckig(p, 6), "holz", { farbe: f, ort: [X, 0, Z] });
  ding(drechsel([[0, .16], [.27, .16], [.27, .21], [.2, .25], [.14, .29], [.17, .34], [.12, .4], [.13, .7], [.17, .76], [.13, .81], [.2, .9]], 32), "holz", [X, 0, Z], DUNKEL);
  sechs([[.2, .88], [.24, .92], [.3, 1.02], [.44, 1.14], [.6, 1.2], [.65, 1.22], [.65, 1.27], [.6, 1.3], [.57, 1.3], [.57, 2.12], [.63, 2.16], [.66, 2.2], [.7, 2.22], [.7, 2.28], [.52, 2.28], [.52, 1.35], [0, 1.35]], EICHE);
  for (let i = 0; i < 6; i++) {
    const w = i * Math.PI / 3, a = .57 * Math.cos(Math.PI / 6), dreh = [0, w, 0], an = (x, z) => [X + Math.sin(w) * (a + z) + Math.cos(w) * x, 0, Z + Math.cos(w) * (a + z) - Math.sin(w) * x];
    if (i !== 3) { s.dazu(relief(rahmenForm(0, .3, 1.78, 2, .035, 1.4), .02, .009, 10), "holz", { farbe: DUNKEL, ort: an(0, 0), dreh }); s.dazu(flach(bogenForm(0, .3, 1.78, 2, 1.4), 10), "holz", { farbe: "#c98c52", ort: an(0, .003), dreh });
      /* Geschnitzte Ranke mit Rosette */
      const q = an(0, .012), dr = (p, r) => ding(rohr(p.map(([x, y]) => { const m = an(x, .014); return [m[0], y, m[2]]; }), r, 20, 6), "holz", [0, 0, 0], "#e0ab6d"); dr([[0, 1.45], [0, 1.6], [0, 1.72]], .009); for (const e of [-1, 1]) { dr([[0, 1.5], [e * .06, 1.54], [e * .1, 1.62], [e * .07, 1.68], [e * .04, 1.64]], .007); }
      ding(new T.TorusGeometry(.055, .009, 8, 24), "messing", [q[0], 1.8, q[2]], GOLD, dreh); for (let k = 0; k < 6; k++) { const v = k * Math.PI / 3, m = an(Math.cos(v) * .027, .014); ding(new T.SphereGeometry(.015, 8, 6), "messing", [m[0], 1.8 + Math.sin(v) * .027, m[2]], GOLD); } }
    const v = w + Math.PI / 6; ding(drechsel([[.045, 1.3], [.045, 1.35], [.026, 1.39], [.034, 1.46], [.03, 1.7], [.022, 1.94], [.036, 1.98], [.026, 2.02], [.045, 2.06], [.045, 2.14]], 16), "holz", [X + Math.sin(v) * .585, 0, Z + Math.cos(v) * .585], DUNKEL);
  }
  /* Lesepult mit Tuch, Schalldeckel mit Goldstern, Treppe */
  brett(.46, .025, .34, [X - .02, 2.36, Z + .3], EICHE, { dreh: [.42, 0, 0] }); s.dazu(behang(.36, .4, .01), "gruen", { ort: [X, 2.26, Z + .625] });
  sechs([[0, 3.42], [.62, 3.42], [.72, 3.4], [.8, 3.44], [.8, 3.52], [.74, 3.56], [.6, 3.6], [.3, 3.7], [.16, 3.86], [.05, 3.98], [0, 4]], EICHE); ding(drechsel([[0, 0], [.05, .01], [.06, .05], [.03, .09], [.05, .12], [0, .17]], 18), "messing", [X, 3.97, Z], GOLD); ding(new T.CylinderGeometry(.012, .012, 3.4, 8), "eisen", [X, 5.8, Z], "#3a3631");
  for (let i = 0; i < 6; i++) { const v = i * Math.PI / 3 + Math.PI / 6; ding(drechsel([[0, -.1], [.03, -.07], [.018, -.03], [.03, 0]], 12), "messing", [X + Math.sin(v) * .73, 3.42, Z + Math.cos(v) * .73], GOLD); }
  for (let i = 0; i < 6; i++) { brett(.62, .045, .34, [X, .34 + i * .19, -17.1 + i * .37], EICHE, { r: .016 }); for (const w of [-1, 1]) ding(drechsel([[.016, 0], [.024, .06], [.014, .16], [.022, .42], [.012, .66], [.02, .76]], 10), "holz", [X + w * .33, .36 + i * .19, -17.1 + i * .37], DUNKEL); }
  for (const w of [-1, 1]) { brett(.045, .24, 2.35, [X + w * .33, .76, -16.17], DUNKEL, { dreh: [-.474, 0, 0] }); brett(.06, .05, 2.3, [X + w * .33, 1.6, -16.17], EICHE, { r: .022, k: 2, dreh: [-.474, 0, 0] }); }
  /* Liedertafel am Pfeiler daneben */
  brett(.42, .62, .04, [4.6, 2.2, -14.23], DUNKEL, { r: .014 });
}

/* ================= Kronleuchter ================= */
function leuchter(s, ding, x, y, z) {
  ding(drechsel([[0, -.34], [.03, -.32], [.05, -.27], [.02, -.22], [.09, -.12], [.1, -.05], [.05, .03], [.03, .1], [.05, .16], [.02, .22], [.02, .5]], 24), "messing", [x, y, z], GOLD); ding(new T.CylinderGeometry(.008, .008, 9.6 - y, 6), "eisen", [x, (9.6 + y) / 2 + .3, z], "#3a3631");
  for (let i = 0; i < 10; i++) { const w = i * Math.PI / 5, p = (r, h) => [x + Math.cos(w) * r, y + h, z + Math.sin(w) * r]; ding(rohr([p(.07, -.05), p(.24, -.17), p(.44, -.13), p(.56, .02)], .012, 16, 7), "messing", [0, 0, 0], GOLD); ding(drechsel([[0, 0], [.055, .01], [.05, .016], [.02, .02], [.022, .05], [0, .05]], 16), "messing", p(.56, .02), GOLD); kerze(ding, ...p(.56, .06), .014, .15); }
  ding(new T.TorusGeometry(.34, .01, 8, 48), "messing", [x, y - .15, z], GOLD, [W, 0, 0]);
}
function scheinBild() { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "#fff"); g.addColorStop(.25, "rgba(255,255,255,.4)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); }

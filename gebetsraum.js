/* Der Gebetsraum. Die Tür liegt bei z = -0,36, die Gebetsnische bei z = -14.
   Wo die Rätsel ihre Teile hinstellen, steht in stationen.js und raetsel3d.js. */
import * as T from "./vendor/three/three.module.min.js";
import { zufall } from "./muster.js";
import { raumEinrichten } from "./einrichtung.js";
import { TUER } from "./moschee.js";
import { SONNE, LAMPEN } from "./moscheestoffe.js";
import { spiegelraum } from "./kirchenstoffe.js";
import { rund, drechsel, eckig, relief, rohr } from "./feinformen.js";
import { F, Sammler, bogenForm, bogenLoch, bogenPunkt, rahmenForm, rechteck, tief, flach, mitLoechern, sternForm, aufMass, keilsteine, saeulchen, sternGitter, LINKS, RECHTS } from "./bauteile.js";

const W = Math.PI / 2, VORN = -.36, SOCKEL = 1.15;
const FENSTER_Z = [-3, -7, -11], KACHELN = [[-6.9, -4.4], [-6.9, -9.6], [6.9, -5], [6.9, -9]];
const EICHE = "#a9683a", NUSS = "#7a4526", TIEF = "#5a3219", HELL = "#c98d55", STUCK = "#fff3df";
const sternRing = (r, d, t) => tief(mitLoechern(sternForm(r), new T.Path(sternForm(r - d).getPoints())), t);

export function gebetsraumBauen(mat, renderer) {
  const szene = new T.Scene();
  szene.environment = spiegelraum(renderer); szene.environmentIntensity = .8;
  const grundlicht = new T.HemisphereLight("#fffaf2", "#d9a886", 2.3), fensterlicht = new T.DirectionalLight("#ffe6bd", 4.4);
  fensterlicht.target.position.set(0, 0, -7); fensterlicht.position.copy(SONNE).multiplyScalar(20).add(fensterlicht.target.position);
  fensterlicht.castShadow = true; fensterlicht.shadow.mapSize.set(2048, 2048); fensterlicht.shadow.bias = -.0006; fensterlicht.shadow.normalBias = .025;
  Object.assign(fensterlicht.shadow.camera, { left: -9, right: 9, top: 8, bottom: -7, near: 1, far: 40 });
  szene.add(grundlicht, fensterlicht, fensterlicht.target);
  /* r: Raum, wirft keinen Schatten. s: alles, was darin steht */
  const r = new Sammler(mat), s = new Sammler(mat);

  waendeBauen(r); deckeBauen(r); fensterBauen(r); nischeBauen(r);
  kanzelBauen(s); buchBauen(s); regalBauen(s); leuchterBauen(s);

  /* Station 6: vier große Kacheln in Stuckrahmen */
  for (const [x, z] of KACHELN) {
    const d = x < 0 ? LINKS : RECHTS, w = Math.sign(x);
    r.dazu(relief(mitLoechern(rechteck(-.74, -.74, .74, .74), new T.Path(rechteck(-.61, -.61, .61, .61).getPoints().reverse())), .035, .014), "marmor", { farbe: F.sand, ort: [x + w * .1, 2.35, z], dreh: d });
    r.dazu(aufMass(new T.PlaneGeometry(1.24, 1.24)), "namenskachel", { uv: "eigen", ort: [x + w * .075, 2.35, z], dreh: d });
    for (const a of [-1, 1]) for (const b of [-1, 1]) r.dazu(relief(sternForm(.05), .012, .008), "messing", { farbe: F.gold, ort: [x + w * .045, 2.35 + a * .675, z + b * .675], dreh: d });
  }
  /* Station 5: Gebetsteppich mit Fransen, Kompass und Karte */
  const gebetsteppich = new T.Group(), gt = new Sammler(mat);
  gt.dazu(aufMass(new T.PlaneGeometry(.95, 1.5)), "gebetsteppich", { uv: "eigen", ort: [0, .006, 0], dreh: [-W, 0, 0] }); gt.kasten(.95, .02, 1.5, "farbe", [0, -.006, 0], { farbe: "#174750" });
  for (const w of [-1, 1]) for (let i = 0; i < 46; i++) gt.dazu(new T.BoxGeometry(.007, .006, .06), "farbe", { farbe: "#f3e2bd", ort: [-.46 + i * .0204, -.008, w * .775], dreh: [0, (zufall() - .5) * .35, 0] });
  gt.bauen(gebetsteppich, { faengt: true }); gebetsteppich.position.set(0, .03, -6); gebetsteppich.rotation.y = 2.2; szene.add(gebetsteppich);
  s.dazu(drechsel([[0, .012], [.27, .012], [.29, .022], [.27, .04], [.275, .055], [.26, .068], [.238, .06], [.235, .055]], 48), "messing", { farbe: F.messing, ort: [1, 0, -5.6] });
  s.saeule(.236, .236, .01, "farbe", [1, .06, -5.6], { farbe: F.creme }, 48);
  const nord = Math.atan2(.72, -.69);        // Norden liegt bei (-0,72 / 0,69)
  for (let i = 0; i < 32; i++) { const w = i * Math.PI / 16, l = i % 4 ? .02 : .04; s.dazu(new T.BoxGeometry(i % 8 ? .004 : .008, .002, l), "farbe", { farbe: F.tinte, ort: [1 + Math.sin(w + nord) * (.222 - l / 2), .067, -5.6 + Math.cos(w + nord) * (.222 - l / 2)], dreh: [0, w + nord, 0] }); }
  for (const [f, w] of [[F.terra, 0], [F.petrol, Math.PI]]) s.dazu(relief(nadel(.175), .004, .003), "lack", { farbe: f, ort: [1, .074, -5.6], dreh: [-W, 0, nord + w] });
  s.dazu(drechsel([[0, 0], [.02, 0], [.016, .012], [0, .018]], 18), "messing", { farbe: F.gold, ort: [1, .078, -5.6] });
  r.dazu(relief(mitLoechern(rechteck(-.88, -.88, .88, .88), new T.Path(rechteck(-.77, -.77, .77, .77).getPoints().reverse())), .04, .02), "holz", { farbe: NUSS, ort: [2.75, 2.5, VORN - .01], dreh: [0, Math.PI, 0] });
  r.dazu(aufMass(new T.PlaneGeometry(1.56, 1.56)), "karte", { uv: "eigen", ort: [2.75, 2.5, VORN - .025], dreh: [0, Math.PI, 0] });

  for (const [x, z, b, t] of [[2.5, -12.1, 1.7, 2.9], [-4, -11, 2.1, 1.6], [1, -5.6, .8, .8]]) r.matte(b, t, "fleck", [x, .016, z]);
  raumEinrichten(s);
  r.bauen(szene, { faengt: true }); s.bauen(szene, { wirft: true, faengt: true });

  /* Acht Lampen am Leuchter. Für jede gelöste Station brennt eine mehr. */
  const orte = [...Array(8)].map((_, i) => { const w = (i + .5) * Math.PI / 4; return [.95 * Math.cos(w), 3.5, -7 + .95 * Math.sin(w)]; });
  const lampen = new T.InstancedMesh(drechsel([[0, -.09], [.035, -.08], [.07, -.03], [.075, .02], [.05, .08], [.03, .12], [.038, .14]], 20, 2), new T.MeshBasicMaterial({ toneMapped: false }), 8);
  orte.forEach((o, i) => { lampen.setMatrixAt(i, new T.Matrix4().setPosition(...o)); lampen.setColorAt(i, new T.Color("#7d7566")); });
  szene.add(lampen);
  const glut = new T.SpriteMaterial({ map: scheinBild(), color: "#ffb45a", transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: .55 }), schein = orte.map(o => { const n = new T.Sprite(glut); n.position.set(...o); n.scale.setScalar(.75); n.visible = false; szene.add(n); return n; });
  for (const x of [-5, 5]) for (const z of [-3.6, -10.4]) { const n = new T.Sprite(glut); n.position.set(x, 3.34, z); n.scale.setScalar(1.1); szene.add(n); }
  const licht = menge => { LAMPEN.value = menge / 8; schein.forEach((n, i) => { n.visible = i < menge; }); };
  return { szene, grundlicht, lampen, licht, gebetsteppich, KACHELN, neuSpiegeln() { szene.environment = spiegelraum(renderer); } };
}

/* ================= Wände ================= */
function waendeBauen(r) {
  const wand = { farbe: F.putzInnen };
  r.matte(14, 13.64, "teppich", [0, 0, -7.18], { uv: "welt" });
  r.dazu(flach(mitLoechern(rechteck(-7, 0, 7, 5), bogenLoch(...TUER, .001)), 10), "putz", { ...wand, ort: [0, 0, VORN], dreh: [0, Math.PI, 0] });
  r.dazu(flach(mitLoechern(rechteck(-7, 0, 7, 5), bogenLoch(0, 1.7, 1.75, 2.75, .001)), 14), "putz", { ...wand, ort: [0, 0, -14] });
  r.dazu(new T.PlaneGeometry(14, 5), "putz", { ...wand, ort: [-7, 2.5, -7], dreh: LINKS });
  r.dazu(flach(mitLoechern(rechteck(-14, 0, 0, 5), ...FENSTER_Z.map(z => bogenLoch(z, 1.4, 2.7, 3.75, 1.65)))), "putz", { ...wand, ort: [7, 0, 0], dreh: RECHTS });
  /* Unten glasierte Kacheln, darüber Fries und Gesims, oben ein Band aus Stuck */
  const band = (b, ort, dreh, voll) => {
    const an = (geo, stoff, y, farbe) => r.dazu(geo, stoff, { farbe, ort: [ort[0], y, ort[1]], dreh });
    an(new T.PlaneGeometry(b, SOCKEL), "sockel", SOCKEL / 2); an(rund(b, .3, .04, .008), "fries", SOCKEL + .15);
    an(rund(b, .05, .1, .022, 2), "marmor", SOCKEL + .33, F.sand); an(rund(b, .03, .07, .014), "marmor", SOCKEL + .37, "#f3e4c6"); an(rund(b, .04, .07, .014), "marmor", SOCKEL - .01, F.sand); an(rund(b, .15, .07, .02), "marmor", .075, F.sand);
    if (!voll) return;
    an(new T.BoxGeometry(b, .45, .03), "stuck", 4.3, STUCK); an(rund(b, .06, .1, .025, 2), "marmor", 4.05, "#f3e4c6"); an(rund(b, .07, .12, .03, 2), "marmor", 4.56, "#f3e4c6"); an(rund(b, .16, .22, .07, 2), "marmor", 4.9, "#f0dfc0");
  };
  band(14, [-6.985, -7], LINKS, 1); band(14, [6.985, -7], RECHTS, 1);
  for (const x of [-4.12, 4.12]) band(5.76, [x, VORN - .015], [0, Math.PI, 0]);
  for (const x of [-4.31, 4.31]) band(5.38, [x, -13.985], [0, 0, 0]);
  for (const [z, d] of [[VORN - .015, [0, Math.PI, 0]], [-13.985, [0, 0, 0]]]) for (const [y, h, t, f, st] of [[4.3, .45, .03, STUCK, "stuck"], [4.05, .06, .1, "#f3e4c6", "marmor"], [4.56, .07, .12, "#f3e4c6", "marmor"], [4.9, .16, .22, "#f0dfc0", "marmor"]]) r.dazu(st === "stuck" ? new T.BoxGeometry(14, h, t) : rund(14, h, t, .025, 2), st, { farbe: f, ort: [0, y, z], dreh: d });
  /* Tür von innen */
  keilsteine(r, TUER, .2, .06, [F.sand, "#c88a62"], { ort: [0, 0, VORN - .08] });
  for (const w of [-1, 1]) saeulchen(r, w * 1.3, 0, VORN - .1, 2.12, .065);
}

/* ================= Decke und Kuppel ================= */
function deckeBauen(r) {
  const loch = new T.Path(); loch.absarc(0, -7, 2.5, 0, Math.PI * 2, true);
  r.dazu(flach(mitLoechern(rechteck(-7, -14, 7, VORN), loch), 48), "putz", { farbe: "#f3e0c2", ort: [0, 5, 0], dreh: [W, 0, 0] });
  /* Bemalte Kuppel mit Rippen auf einem Kranz aus kleinen Bögen */
  const R = 2.8, tiefe = Math.sqrt(R * R - 2.5 * 2.5), kappe = new T.SphereGeometry(R, 64, 20, 0, Math.PI * 2, 0, Math.asin(2.5 / R)).toNonIndexed(), p = kappe.attributes.position, uv = kappe.attributes.uv;
  umdrehen(kappe); for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 5.02 + .5, p.getZ(i) / 5.02 + .5);
  const yk = 5.42 - tiefe; r.dazu(kappe, "kuppel", { uv: "eigen", ort: [0, yk, -7] });
  const trommel = new T.CylinderGeometry(2.5, 2.5, .42, 64, 1, true).toNonIndexed(); umdrehen(trommel); { const u = trommel.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 36, u.getY(i)); }
  r.dazu(trommel, "stuck", { uv: "eigen", farbe: STUCK, ort: [0, 5.21, -7] });
  for (const [q, d, y] of [[2.54, .1, 4.99], [2.47, .045, 5.4], [2.75, .035, 4.985]]) r.dazu(new T.TorusGeometry(q, d, 10, 72), "marmor", { farbe: "#f0dfc0", ort: [0, y, -7], dreh: [W, 0, 0] });
  for (let i = 0; i < 16; i++) { const w = i * Math.PI / 8, z = []; for (let k = 0; k <= 8; k++) { const a = Math.asin(2.48 / R) * (1 - k / 8 * .82); z.push([Math.sin(a) * (R - .01) * Math.cos(w), yk + Math.cos(a) * (R - .01), -7 + Math.sin(a) * (R - .01) * Math.sin(w)]); } r.dazu(rohr(z, .018, 14, 6), "messing", { farbe: F.gold });
    r.dazu(relief(sternForm(.15), .012, .01), "messing", { farbe: F.gold, ort: [2.98 * Math.cos(w), 4.985, -7 + 2.98 * Math.sin(w)], dreh: [W, 0, w] }); }
  /* Holzbalken und Felder mit Sternen */
  const balken = (b, h, t, x, y, z) => r.dazu(rund(b, h, t, .022, 2), "holz", { farbe: "#8a5230", streuung: .1, ort: [x, y, z] });
  for (const z of [-2.2, -11.8]) balken(14, .26, .28, 0, 4.87, z); for (const x of [-4.6, 4.6]) balken(.28, .26, 9.6, x, 4.87, -7);
  const feld = (x1, x2, z1, z2) => { const x = (x1 + x2) / 2, z = (z1 + z2) / 2, b = x2 - x1, t = z2 - z1; r.kasten(b, .02, t, "holz", [x, 4.985, z], { farbe: "#b5774a", streuung: .12 }); r.dazu(sternRing(.36, .05, .02), "holz", { farbe: NUSS, ort: [x, 4.972, z], dreh: [W, 0, 0] }); r.dazu(relief(sternForm(.17), .012, .01), "messing", { farbe: F.gold, ort: [x, 4.965, z], dreh: [W, 0, 0] }); };
  for (const [z1, z2] of [[-13.9, -11.94], [-2.06, VORN - .1]]) for (let i = 0; i < 7; i++) { const x = -7 + i * 2; feld(x + .06, x + 1.94, z1, z2); if (i) balken(.12, .14, z2 - z1 + .1, x, 4.93, (z1 + z2) / 2); }
  for (const w of [-1, 1]) for (let i = 0; i < 5; i++) { const z = -11.66 + i * 1.864; feld(Math.min(w * 4.74, w * 6.9), Math.max(w * 4.74, w * 6.9), z + .05, z + 1.81); if (i) balken(2.2, .14, .12, w * 5.82, 4.93, z); }
  /* Ecken um die Kuppel */
  for (const a of [-1, 1]) for (const b of [-1, 1]) { r.dazu(sternRing(.5, .07, .02), "stuck", { farbe: STUCK, uv: "welt", ort: [a * 3.65, 4.99, -7 + b * 3.8], dreh: [W, 0, 0] }); r.dazu(relief(sternForm(.24), .015, .012), "messing", { farbe: F.gold, ort: [a * 3.65, 4.985, -7 + b * 3.8], dreh: [W, 0, 0] }); }
}
function umdrehen(g) {
  for (const a of Object.values(g.attributes)) for (let i = 0; i < a.count; i += 3) for (let k = 0; k < a.itemSize; k++) { const v = a.getComponent(i, k); a.setComponent(i, k, a.getComponent(i + 1, k)); a.setComponent(i + 1, k, v); }
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i));
}

/* ================= Fenster ================= */
function fensterBauen(r) {
  for (const z of FENSTER_Z) {
    r.dazu(tief(rahmenForm(z, 1.4, 2.7, 3.75, .04, 1.65), .3, 14), "marmor", { farbe: "#f3e4c6", ort: [7.3, 0, 0], dreh: RECHTS });
    r.dazu(aufMass(flach(bogenForm(z, 1.4, 2.7, 3.75, 1.65), 16)), "fenster", { uv: "eigen", ort: [7.24, 0, 0], dreh: RECHTS });
    sternGitter(r, z, 1.4, 1.65, 2.1, { ort: [7.2, 0, 0], dreh: RECHTS });
    keilsteine(r, [z, 1.4, 2.7, 3.75], .15, .035, [F.sand, "#c88a62"], { ort: [7, 0, 0], dreh: RECHTS }, { u: 1.65 });
    r.kasten(.34, .1, 1.9, "marmor", [6.88, 1.59, z], { farbe: "#f0dfc0", r: .03 });
  }
}

/* ================= Gebetsnische: leer, nur mit Kacheln ================= */
function nischeBauen(r) {
  const nische = new T.CylinderGeometry(.85, .85, 1.75, 40, 1, true, W, Math.PI).toNonIndexed(), nu = nische.attributes.uv;
  for (let i = 0; i < nu.count; i++) nu.setXY(i, nu.getX(i) * 3 + .5, nu.getY(i) * 2);
  umdrehen(nische); r.dazu(nische, "kachel", { uv: "eigen", ort: [0, .875, -14] });
  /* Das Gewölbe öffnet sich wie eine Muschel: neun Rillen mit goldenen Graten */
  const nw = 108, nh = 22, pos = [], farbe = [], idx = [], gold = new T.Color("#e9b04c"), hell = new T.Color("#fff3df"), schatten = new T.Color("#cfe0da");
  for (let j = 0; j <= nh; j++) for (let i = 0; i <= nw; i++) {
    const [h, y] = bogenPunkt(1.7, 1.75, 2.75, j / nh), w = Math.PI * i / nw, a = Math.abs(Math.sin(9 * w)), q = h * (1 + .13 * Math.pow(a, .7) * Math.min(1, j / 3) * (1 - .5 * j / nh));
    pos.push(q * Math.cos(w), y, -q * Math.sin(w)); const f = a < .2 && j ? gold : hell.clone().lerp(schatten, a * .55); farbe.push(f.r, f.g, f.b);
  }
  for (let j = 0; j < nh; j++) for (let i = 0; i < nw; i++) { const a = j * (nw + 1) + i, b = a + nw + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new T.Float32BufferAttribute(farbe, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.setIndex(idx); g.computeVertexNormals();
  if (g.attributes.normal.getZ(Math.floor(nw / 2) + (nw + 1) * 4) < 0) { for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]]; g.setIndex(idx); g.computeVertexNormals(); }
  r.dazu(g, "marmor", { ort: [0, 0, -14], uv: "eigen" });
  for (const [y, d, f] of [[1.75, .035, F.gold], [1.68, .02, "#f3e4c6"]]) r.dazu(new T.TorusGeometry(.84, d, 10, 40, Math.PI), f === F.gold ? "messing" : "marmor", { farbe: f, ort: [0, y, -14], dreh: [-W, 0, 0] });
  r.dazu(new T.CircleGeometry(.86, 40, 0, Math.PI), "marmor", { farbe: "#f3e4c6", ort: [0, .02, -14], dreh: [-W, 0, 0] }); r.kasten(1.9, .04, .16, "marmor", [0, .02, -13.95], { farbe: F.sand });
  /* Bogen, Kachelfeld, Rahmen und Säulen */
  keilsteine(r, [0, 1.7, 1.75, 2.75], .2, .1, ["#f3e4c6", "#2c727a"], { ort: [0, 0, -13.99] }, { n: 8 });
  r.dazu(tief(mitLoechern(rechteck(-1.42, 0, 1.42, 3.5), bogenLoch(0, 2.1, 1.75, 2.98, .001)), .05, 14), "kachel", { ort: [0, 0, -14] });
  const rahmen = (a, h, d, t, st, f) => r.dazu(relief(mitLoechern(rechteck(-a - d, 0, a + d, h + d), new T.Path(rechteck(-a, .001, a, h).getPoints().reverse())), t, .014), st, { farbe: f, ort: [0, 0, -13.99] });
  rahmen(1.42, 3.5, .05, .1, "marmor", F.sand); rahmen(1.47, 3.55, .15, .06, "stuck", STUCK); rahmen(1.62, 3.7, .06, .12, "marmor", "#f3e4c6");
  for (let i = 0; i < 11; i++) { const f = new T.Shape(); f.moveTo(-.13, 0); f.lineTo(.13, 0); f.quadraticCurveTo(.13, .1, 0, .2); f.quadraticCurveTo(-.13, .1, -.13, 0); r.dazu(relief(f, .05, .01), "marmor", { farbe: i % 2 ? "#f3e4c6" : F.sand, ort: [-1.52 + i * .304, 3.77, -13.97] }); }
  for (const w of [-1, 1]) { saeulchen(r, w * 1.17, .04, -13.82, 1.78, .075, "#6fa3a3"); r.dazu(relief(sternForm(.17), .02, .012), "messing", { farbe: F.gold, ort: [w * 1.05, 3.08, -13.94] }); r.dazu(sternRing(.24, .03, .02), "marmor", { farbe: "#f3e4c6", ort: [w * 1.05, 3.08, -13.945] }); }
}

/* ================= Station 7: Kanzel mit genau sechs Stufen ================= */
function kanzelBauen(s) {
  const kx = 2.5, tiefe = .36, stufe = .235, z0 = -10.95, hinten = z0 - 6 * tiefe, oben = 6 * stufe;
  for (let i = 0; i < 6; i++) {
    const z = z0 - (i + .5) * tiefe; s.brett(.9, stufe * (i + 1) - .02, tiefe, [kx, stufe * (i + 1) / 2, z], { farbe: "#96592f" });
    s.kasten(.94, .045, tiefe + .06, "holz", [kx, stufe * (i + 1) + .003, z + .02], { farbe: HELL, r: .02 }); s.kasten(.86, .012, .02, "holz", [kx, stufe * (i + .5), z + tiefe / 2 + .004], { farbe: NUSS });
  }
  s.kasten(.95, oben, .5, "holz", [kx, oben / 2, -13.6], { farbe: "#96592f" }); s.kasten(.95, .045, .56, "holz", [kx, oben + .003, -13.6], { farbe: HELL, r: .02 });
  const kante = z => .82 + (z0 - z) / (z0 - hinten) * (oben + .72 - .82);                // Oberkante der Wange
  for (const x of [kx - .5, kx + .5]) {
    const f = new T.Shape(); f.moveTo(-z0, 0); f.lineTo(-hinten + .8, 0); f.lineTo(-hinten + .8, oben + .72); f.lineTo(-hinten, oben + .72); f.lineTo(-z0, .82); f.closePath();
    s.dazu(relief(f, .05, .012), "holz", { farbe: EICHE, ort: [x - .025, 0, 0], dreh: [0, W, 0] });
    const w = x < kx ? -1 : 1, X = x + w * .036, dreh = [0, w * W, 0];
    /* Geschnitztes Sternmuster auf der Wange */
    const st = .27; for (let i = 0; i < 11; i++) for (let j = 0; j < 8; j++) { const z = z0 - .2 - i * st, y = .27 + j * st; if (z < -13.8 || y + st * .5 > kante(Math.max(z + st / 2, hinten)) - .06) continue; s.dazu(sternRing(st * .52, .028, .014), "holz", { farbe: TIEF, ort: [X, y, z], dreh }); s.dazu(relief(sternForm(st * .2), .006, .006, 1), (i + j) % 2 ? "holz" : "messing", { farbe: (i + j) % 2 ? HELL : F.gold, ort: [X, y, z], dreh }); }
    /* Handlauf und Leisten */
    const l = Math.hypot(z0 - hinten, oben - .1), nei = Math.atan2(oben - .1, z0 - hinten); s.dazu(rund(.12, .07, l + .06, .028, 2), "holz", { farbe: NUSS, ort: [x, (kante(z0) + kante(hinten)) / 2 + .03, (z0 + hinten) / 2], dreh: [nei, 0, 0] }); s.kasten(.12, .07, .8, "holz", [x, oben + .75, hinten - .4], { farbe: NUSS, r: .028 }); s.kasten(.1, .1, 3, "holz", [x, .05, -12.45], { farbe: NUSS });
    /* Pfosten vorn, Stützen für den Baldachin */
    s.kasten(.14, 1.5, .14, "holz", [x, .75, z0 + .03], { farbe: NUSS, r: .02 }); knauf(s, x, 1.5, z0 + .03, .07);
    for (const z of [hinten - .02, -13.86]) { s.kasten(.11, 1.32, .11, "holz", [x, oben + .66 + .02, z], { farbe: NUSS }); s.dazu(drechsel([[.05, 0], [.062, .02], [.04, .06], [.046, .12], [.036, .4], [.03, .62], [.044, .68], [.032, .72], [.062, .8]], 20), "holz", { farbe: EICHE, ort: [x, oben + 1.32, z] }); }
  }
  /* Rückwand mit Bogenfeld */
  s.kasten(.95, 1.5, .05, "holz", [kx, oben + .75, -13.9], { farbe: EICHE }); s.dazu(relief(rahmenForm(kx, .5, 2.3, 2.7, .05, 1.65), .015, .01), "holz", { farbe: NUSS, ort: [0, 0, -13.875] }); s.dazu(relief(sternForm(.16), .012, .01), "messing", { farbe: F.gold, ort: [kx, 2.12, -13.87] }); s.dazu(sternRing(.23, .03, .015), "holz", { farbe: NUSS, ort: [kx, 2.12, -13.874] });
  /* Baldachin: Kranz aus Bögen, darüber ein achteckiger Turm mit Mondsichel */
  const by = oben + 2.1, bz = -13.49; s.kasten(1.22, .09, .98, "holz", [kx, by + .04, bz], { farbe: NUSS, r: .03 }); s.kasten(1.12, .2, .9, "holz", [kx, by + .18, bz], { farbe: EICHE }); s.kasten(1.26, .07, 1.0, "holz", [kx, by + .31, bz], { farbe: NUSS, r: .03 });
  for (let i = 0; i < 5; i++) s.dazu(relief(sternForm(.07), .008, .006), "messing", { farbe: F.gold, ort: [kx - .42 + i * .21, by + .18, bz + .455] });
  s.dazu(relief(mitLoechern(rechteck(-.52, -.34, .52, 0), new T.Path(bogenForm(0, .9, -.3, -.04, -.339).getPoints(8).reverse())), .03, .008), "holz", { farbe: EICHE, ort: [kx, by, bz + .42] });
  s.dazu(eckig([[.5, 0], [.5, .06], [.42, .1], [.42, .3], [.47, .34], [.47, .38]], 8), "holz", { farbe: EICHE, ort: [kx, by + .34, bz] }); s.dazu(eckig([[.45, 0], [.3, .28], [.14, .62], [.05, .92], [0, .96]], 8), "lack", { farbe: F.petrol, ort: [kx, by + .72, bz] });
  s.dazu(drechsel([[0, 0], [.035, 0], [.06, .05], [.02, .1], [.035, .14], [.012, .19], [0, .24]], 18), "messing", { farbe: F.gold, ort: [kx, by + 1.62, bz] });
  /* Bogen über dem Aufgang */
  s.kasten(1.18, .07, .16, "holz", [kx, 1.53, z0 + .03], { farbe: NUSS });
  function knauf(s, x, y, z, r) { s.dazu(drechsel([[0, 0], [r * .9, 0], [r, r * .3], [r * .5, r * .6], [r * 1.1, r * 1.5], [r * .8, r * 2.3], [r * .25, r * 2.8], [0, r * 3.2]], 22, 2), "holz", { farbe: EICHE, ort: [x, y + .03, z] }); }
}

/* ================= Station 8: Buchständer mit Koran auf einem niedrigen Podest ================= */
function buchBauen(s) {
  const X = -4, Z = -11;
  s.kasten(1.5, .16, 1.05, "holz", [X, .13, Z], { farbe: NUSS, r: .02 }); s.kasten(1.56, .05, 1.11, "holz", [X, .025, Z], { farbe: TIEF, r: .02 }); s.kasten(1.56, .045, 1.11, "holz", [X, .228, Z], { farbe: EICHE, r: .02 });
  for (let i = 0; i < 9; i++) s.dazu(relief(sternForm(.05), .008, .006), "messing", { farbe: F.gold, ort: [X - .64 + i * .16, .13, Z + .525] });
  /* Zwei verschränkte Bretter mit durchbrochenem Muster */
  for (const w of [-1, 1]) {
    const f = new T.Shape(); f.moveTo(-.2, -.33); f.lineTo(-.08, -.33); f.quadraticCurveTo(0, -.2, .08, -.33); f.lineTo(.2, -.33); f.lineTo(.2, .22); f.quadraticCurveTo(.2, .33, .08, .34); f.quadraticCurveTo(0, .4, -.08, .34); f.quadraticCurveTo(-.2, .33, -.2, .22); f.closePath();
    const g = relief(mitLoechern(f, new T.Path(sternForm(.075).getPoints().map(p => p.clone().add(new T.Vector2(0, -.13))))), .024, .008); g.translate(0, 0, -.012); g.rotateY(W); g.rotateZ(w * (W - .66)); s.dazu(g, "holz", { farbe: EICHE, ort: [X, .47, Z] });
  }
  /* Das Buch: Einband mit Goldprägung, Schnitt aus feinen Lagen */
  const y = .73; s.dazu(rund(.46, .1, .34, .01), "farbe", { farbe: "#f3e3bd", ort: [X + .008, y, Z] }); for (let i = 0; i < 7; i++) s.dazu(new T.BoxGeometry(.462, .002, .342), "farbe", { farbe: "#d9c08c", ort: [X + .008, y - .04 + i * .0133, Z] });
  for (const w of [-1, 1]) s.kasten(.5, .02, .38, "lack", [X, y + w * .06, Z], { farbe: F.petrol, r: .006 }); s.dazu(new T.CylinderGeometry(.068, .068, .38, 18, 1, false, Math.PI, Math.PI), "lack", { farbe: F.petrol, ort: [X - .238, y, Z], dreh: [W, 0, 0] });
  s.dazu(relief(sternForm(.1), .003, .003, 1), "messing", { farbe: F.gold, ort: [X, y + .071, Z], dreh: [-W, 0, 0] }); s.dazu(relief(sternForm(.05), .003, .003, 1), "lack", { farbe: F.petrol, ort: [X, y + .076, Z], dreh: [-W, 0, 0] });
  s.dazu(relief(mitLoechern(rechteck(-.225, -.165, .225, .165), new T.Path(rechteck(-.215, -.155, .215, .155).getPoints().reverse())), .001, .002, 1), "messing", { farbe: F.gold, ort: [X, y + .071, Z], dreh: [-W, 0, 0] }); for (const a of [-1, 1]) for (const b of [-1, 1]) s.dazu(relief(sternForm(.026), .002, .002, 1), "messing", { farbe: F.gold, ort: [X + a * .185, y + .071, Z + b * .125], dreh: [-W, 0, 0] });
  ["#b4573a", "#f4b557", "#2c727a", "#7a4526", "#e9c48a", "#94342a"].forEach((f, i) => s.dazu(rund(.026, .2, .005, .002), "farbe", { farbe: f, ort: [X - .18 + i * .072, y - .09, Z + .192], dreh: [-.06, 0, (i % 3 - 1) * .05] }));
}
function regalBauen(s) {
  for (const y of [1.75, 2.35]) s.kasten(1.76, .05, .36, "holz", [-4.3, y, -13.78], { farbe: EICHE, r: .018 }); for (const x of [-5.15, -3.45]) s.kasten(.05, .84, .34, "holz", [x, 2.05, -13.78], { farbe: NUSS }); s.kasten(1.7, .6, .02, "holz", [-4.3, 2.05, -13.95], { farbe: NUSS });
  let bx = -5.05; for (let i = 0; i < 11; i++) { const b = .07 + zufall() * .06, h = .34 + zufall() * .16, f = [F.petrol, F.terra, "#94342a", "#6b854d", F.petrolHell][i % 5]; s.kasten(b, h, .24, "lack", [bx + b / 2, 1.78 + h / 2, -13.78], { farbe: f }); s.dazu(rund(b, h, .03, .012, 2), "lack", { farbe: f, ort: [bx + b / 2, 1.78 + h / 2, -13.66] }); for (const q of [.16, .8]) s.dazu(new T.BoxGeometry(b + .002, .012, .006), "messing", { farbe: F.gold, ort: [bx + b / 2, 1.78 + h * q, -13.645] }); bx += b + .008; }
}

/* ================= Leuchter ================= */
function leuchterBauen(s) {
  const y = 3.35, z = -7, an = (geo, ort = [0, 0, 0], dreh) => s.dazu(geo, "messing", { farbe: F.messing, ort: [ort[0], y + ort[1], z + ort[2]], dreh });
  an(new T.TorusGeometry(.95, .03, 10, 72), [0, 0, 0], [W, 0, 0]); an(new T.TorusGeometry(.95, .014, 8, 72), [0, -.09, 0], [W, 0, 0]); an(new T.TorusGeometry(.42, .022, 10, 48), [0, .35, 0], [W, 0, 0]);
  an(drechsel([[0, -.42], [.02, -.4], [.045, -.35], [.02, -.3], [.08, -.2], [.1, -.1], [.05, 0], [.03, .1], [.05, .2], [.028, .3], [.06, .36], [.03, .42], [.018, .5], [.018, 3]], 28));
  for (let i = 0; i < 32; i++) { const w = i * Math.PI / 16; an(sternRing(.042, .014, .008), [.95 * Math.sin(w), -.045, .95 * Math.cos(w)], [0, w, 0]); }
  for (let i = 0; i < 8; i++) {
    const w = (i + .5) * Math.PI / 4, c = Math.cos(w), q = Math.sin(w), p = (r, h) => [r * c, h, r * q];
    an(rohr([p(.05, -.15), p(.3, -.24), p(.62, -.16), p(.95, 0)], .012, 18, 7)); an(rohr([p(.95, .02), p(.68, .16), p(.42, .35)], .006, 10, 5)); an(rohr([p(.42, .35), p(.2, .6), p(.02, .95)], .006, 10, 5));
    an(drechsel([[0, 0], [.03, .01], [.065, .035], [.07, .05], [.05, .055], [0, .055]], 20), p(.95, .02));
  }
}
function nadel(l) { const f = new T.Shape(); f.moveTo(-.026, 0); f.lineTo(.026, 0); f.lineTo(0, l); f.closePath(); return f; }
function scheinBild() { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "#fff"); g.addColorStop(.25, "rgba(255,255,255,.35)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); }

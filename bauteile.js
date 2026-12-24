/* Der Baukasten: Materialien, einfache Formen und der Sammler, der
   unbewegte Teile zu wenigen Zeichenaufrufen zusammenfasst. */
import * as T from "./vendor/three/three.module.min.js";
import { zufall } from "./muster.js";

export const F = {
  petrol: "#1F5D66", petrolHell: "#2C727A", creme: "#FBF0DA", honig: "#FBE6BE", gold: "#F4B557", sand: "#E9C48A",
  holz: "#7A4526", terra: "#B4573A", tinte: "#2E211B",
  putz: "#F6DFB8", putzInnen: "#F8E2C4", brett: "#B0703F", brettDunkel: "#8A5028", messing: "#C8923F", stein: "#E8D3AE"
};

/* "meter": so viele Meter ist eine Wiederholung des Musters breit und hoch */
export function materialien(m) {
  const matt = (map, meter = [1, 1], mehr = {}) => {
    const s = new T.MeshLambertMaterial({ map, vertexColors: true, ...mehr });
    s.userData.meter = meter;
    return s;
  };
  const leuchtend = (map, mehr = {}) => new T.MeshBasicMaterial({ map, vertexColors: true, ...mehr });
  const durch = { transparent: true, depthWrite: false };
  return {
    farbe: matt(null),
    putz: matt(m.putz, [3, 3]),
    boden: matt(m.stein, [4, 4]),
    holz: matt(m.holz, [1.6, .8]),
    kachel: matt(m.kachel, [.8, .8]),
    fries: matt(m.kachel, [.6, .6]),
    sockel: matt(m.sockel, [.8, .8]),
    teppich: matt(m.teppich, [1.4, 2.4]),
    backstein: matt(m.backstein, [1.2, 1.2]),
    ziegel: matt(m.ziegel, [1.2, 1.2]),
    tuer: matt(m.tuer), schnitzerei: matt(m.schnitzerei), namenskachel: matt(m.namenskachel), karte: matt(m.karte),
    gebetsteppich: matt(m.gebetsteppich),
    gitter: matt(m.gitter, [1, 1], { alphaTest: .5, side: T.DoubleSide }),
    hell: leuchtend(null),
    glas: leuchtend(m.kirchenfenster),
    licht: leuchtend(m.licht, { ...durch, blending: T.AdditiveBlending, opacity: .42 }),
    saum: leuchtend(m.saum, durch),
    fleck: leuchtend(m.fleck, durch),
    linie: new T.LineBasicMaterial({ color: "#5a3219", transparent: true, opacity: .55 })
  };
}

export class Sammler {
  constructor(mat) { this.mat = mat; this.teile = {}; this.linien = []; }

  /* uv: "welt" legt das Muster in Metern an, "holz" lässt die Maserung längs laufen, "eigen" behält die Form */
  dazu(geo, stoff, { farbe = "#ffffff", ort = [0, 0, 0], dreh = [0, 0, 0], uv, kante = false, streuung = 0 } = {}) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    const mat = this.mat[stoff];
    uv = uv || (stoff === "holz" ? "holz" : mat.userData.meter && mat.map ? "welt" : "eigen");
    const [mu, mv] = mat.userData.meter || [1, 1];
    if (uv === "holz") {
      g.computeBoundingBox();
      const s = g.boundingBox.getSize(new T.Vector3()).toArray(), p = g.attributes.position, n = g.attributes.normal, a = [], v0 = zufall(), u0 = zufall();
      for (let i = 0; i < p.count; i++) {
        const nn = [Math.abs(n.getX(i)), Math.abs(n.getY(i)), Math.abs(n.getZ(i))], w = nn.indexOf(Math.max(...nn));
        let [e, f] = [0, 1, 2].filter(k => k !== w);
        if (s[f] > s[e]) [e, f] = [f, e];
        a.push(p.getComponent(i, e) / mu + u0, p.getComponent(i, f) / mv + v0);
      }
      g.setAttribute("uv", new T.Float32BufferAttribute(a, 2));
    }
    const matrix = new T.Matrix4().compose(new T.Vector3(...ort), new T.Quaternion().setFromEuler(new T.Euler(...dreh)), new T.Vector3(1, 1, 1));
    if (kante) this.linien.push(new T.EdgesGeometry(geo, 35).applyMatrix4(matrix));
    g.applyMatrix4(matrix);
    if (uv === "welt") {
      const p = g.attributes.position, n = g.attributes.normal, a = [];
      for (let i = 0; i < p.count; i++) {
        const x = Math.abs(n.getX(i)), y = Math.abs(n.getY(i)), z = Math.abs(n.getZ(i));
        if (y >= x && y >= z) a.push(p.getX(i) / mu, -p.getZ(i) / mv);
        else if (x > z) a.push(p.getZ(i) / mu, p.getY(i) / mv);
        else a.push(p.getX(i) / mu, p.getY(i) / mv);
      }
      g.setAttribute("uv", new T.Float32BufferAttribute(a, 2));
    }
    const f = new T.Color(farbe);
    if (streuung) f.multiplyScalar(1 - streuung / 2 + zufall() * streuung);
    const farben = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < farben.length; i += 3) { farben[i] = f.r; farben[i + 1] = f.g; farben[i + 2] = f.b; }
    g.setAttribute("color", new T.BufferAttribute(farben, 3));
    (this.teile[stoff] = this.teile[stoff] || []).push(g);
    return this;
  }
  kasten(b, h, t, stoff, ort, mehr = {}) { return this.dazu(new T.BoxGeometry(b, h, t), stoff, { ort, ...mehr }); }
  brett(b, h, t, ort, mehr = {}) { return this.kasten(b, h, t, "holz", ort, { farbe: F.brett, kante: true, streuung: .14, ...mehr }); }
  saeule(r1, r2, h, stoff, ort, mehr = {}, n = 12) { return this.dazu(new T.CylinderGeometry(r1, r2, h, n), stoff, { ort, ...mehr }); }
  kugel(r, stoff, ort, mehr = {}) { return this.dazu(new T.SphereGeometry(r, 12, 8), stoff, { ort, ...mehr }); }
  /* Liegende Fläche, zum Beispiel ein Schatten auf dem Boden */
  matte(b, t, stoff, ort, mehr = {}) { return this.dazu(new T.PlaneGeometry(b, t), stoff, { ort, dreh: [-Math.PI / 2, 0, mehr.winkel || 0], uv: "eigen", ...mehr }); }

  bauen(ziel, { wirft = false, faengt = false } = {}) {
    const fertig = {};
    for (const [stoff, liste] of Object.entries(this.teile)) {
      const g = new T.BufferGeometry();
      for (const [name, n] of [["position", 3], ["normal", 3], ["uv", 2], ["color", 3]]) {
        const alle = new Float32Array(liste.reduce((s, t) => s + t.attributes.position.count * n, 0));
        let i = 0;
        for (const t of liste) { alle.set(t.attributes[name].array, i); i += t.attributes.position.count * n; }
        g.setAttribute(name, new T.BufferAttribute(alle, n));
      }
      const netz = new T.Mesh(g, this.mat[stoff]), flach = this.mat[stoff].transparent;
      netz.castShadow = wirft && !flach; netz.receiveShadow = faengt && !flach;
      if (flach) netz.renderOrder = 1;
      ziel.add(netz); fertig[stoff] = netz;
    }
    if (this.linien.length) {
      const alle = new Float32Array(this.linien.reduce((s, l) => s + l.attributes.position.array.length, 0));
      let i = 0;
      for (const l of this.linien) { alle.set(l.attributes.position.array, i); i += l.attributes.position.array.length; }
      const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(alle, 3));
      ziel.add(new T.LineSegments(g, this.mat.linie));
    }
    return fertig;
  }
}

/* ---------- Formen ---------- */

/* Spitzbogen um x = mitte, Breite b, Kämpferhöhe k, Scheitel s, Unterkante u */
export function bogen(form, mitte, b, k, s, u = 0) {
  const a = b / 2, m = k + (s - k) * .66;
  form.moveTo(mitte - a, u); form.lineTo(mitte - a, k);
  form.quadraticCurveTo(mitte - a, m, mitte, s);
  form.quadraticCurveTo(mitte + a, m, mitte + a, k);
  form.lineTo(mitte + a, u); form.closePath();
  return form;
}
export const bogenForm = (...a) => bogen(new T.Shape(), ...a);
export const bogenLoch = (...a) => bogen(new T.Path(), ...a);
export function rechteck(x1, y1, x2, y2) {
  const f = new T.Shape(); f.moveTo(x1, y1); f.lineTo(x2, y1); f.lineTo(x2, y2); f.lineTo(x1, y2); f.closePath(); return f;
}
export const tief = (form, t, n = 8) => new T.ExtrudeGeometry(form, { depth: t, bevelEnabled: false, curveSegments: n });
export const flach = (form, n = 8) => new T.ShapeGeometry(form, n);
export const mitLoechern = (form, ...loecher) => { form.holes.push(...loecher); return form; };
/* Bogenrahmen als Ring */
export const rahmenForm = (mitte, b, k, s, d, u = 0) => mitLoechern(bogenForm(mitte, b + 2 * d, k, s + d * 1.25, u), bogenLoch(mitte, b, k, s, u + .0001));

export function sternForm(r, n = 8, innen = .7654) {
  const f = new T.Shape();
  for (let i = 0; i < n * 2; i++) { const w = i * Math.PI / n + Math.PI / 2, l = i % 2 ? r * innen : r; f[i ? "lineTo" : "moveTo"](l * Math.cos(w), l * Math.sin(w)); }
  f.closePath(); return f;
}
export function zackenForm(i, r) {
  const f = new T.Shape(), p = (l, g) => [l * Math.cos(g * Math.PI / 180), l * Math.sin(g * Math.PI / 180)], w = 90 - i * 45;
  f.moveTo(...p(r * .28, w)); f.lineTo(...p(r * .7654, w - 22.5)); f.lineTo(...p(r, w)); f.lineTo(...p(r * .7654, w + 22.5)); f.closePath();
  return f;
}
/* Fläche mit Muster genau einmal über Breite und Höhe */
export function aufMass(geo) {
  geo.computeBoundingBox();
  const { min, max } = geo.boundingBox, p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - min.x) / (max.x - min.x), (p.getY(i) - min.y) / (max.y - min.y));
  return geo;
}
export const LINKS = [0, Math.PI / 2, 0];      // Fläche zeigt nach +x, hängt also an der linken Wand
export const RECHTS = [0, -Math.PI / 2, 0];    // Fläche zeigt nach -x

export function laterne(s, x, y, z, oben) {
  s.saeule(.012, .012, oben - y - .3, "farbe", [x, (oben + y + .3) / 2, z], { farbe: "#6b4a26" }, 5);
  s.saeule(.02, .14, .14, "farbe", [x, y + .25, z], { farbe: F.messing }, 8);
  s.saeule(.12, .09, .28, "hell", [x, y + .04, z], { farbe: "#ffd98c" }, 8);
  s.saeule(.1, .05, .06, "farbe", [x, y - .13, z], { farbe: F.messing }, 8);
  for (let i = 0; i < 8; i++) { const w = i * Math.PI / 4; s.kasten(.014, .3, .014, "farbe", [x + .11 * Math.cos(w), y + .04, z + .11 * Math.sin(w)], { farbe: "#8a6128" }); }
}

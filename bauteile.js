/* Der Baukasten: Materialien, einfache Formen und der Sammler, der
   unbewegte Teile zu wenigen Zeichenaufrufen zusammenfasst. */
import * as T from "./vendor/three/three.module.min.js";
import { zufall } from "./muster.js";
import { rund, drechsel, relief } from "./feinformen.js";

export const F = {
  petrol: "#1F5D66", petrolHell: "#2C727A", creme: "#FBF0DA", honig: "#FBE6BE", gold: "#F4B557", sand: "#E9C48A",
  holz: "#7A4526", terra: "#B4573A", tinte: "#2E211B",
  putz: "#F6DFB8", putzInnen: "#F8E2C4", brett: "#B0703F", brettDunkel: "#8A5028", messing: "#C8923F", stein: "#E8D3AE"
};

export { materialien } from "./moscheestoffe.js";

export class Sammler {
  constructor(mat) { this.mat = mat; this.teile = {}; this.linien = []; }

  /* uv: "welt" legt das Muster in Metern an, "holz" lässt die Maserung längs laufen, "eigen" behält die Form */
  dazu(geo, stoff, { farbe = "#ffffff", ort = [0, 0, 0], dreh = [0, 0, 0], uv, streuung = 0 } = {}) {
    if (stoff === "farbe" && this.mat.messing) stoff = farbe === F.messing || farbe === F.gold ? "messing" : farbe === F.stein || farbe === F.sand ? "marmor" : stoff;
    const g = geo.clone();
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
    const farben = new Float32Array(g.attributes.position.count * 3), eigen = g.attributes.color && g.attributes.color.array;
    for (let i = 0; i < farben.length; i += 3) { farben[i] = f.r * (eigen ? eigen[i] : 1); farben[i + 1] = f.g * (eigen ? eigen[i + 1] : 1); farben[i + 2] = f.b * (eigen ? eigen[i + 2] : 1); }
    g.setAttribute("color", new T.BufferAttribute(farben, 3));
    (this.teile[stoff] = this.teile[stoff] || []).push(g);
    return this;
  }
  kasten(b, h, t, stoff, ort, mehr = {}) {
    const k = Math.min(b, h, t), weich = k >= .018 && (stoff === "holz" || stoff === "farbe" || stoff === "marmor");
    return this.dazu(weich ? rund(b, h, t, Math.min(mehr.r || .016, k * .3)) : new T.BoxGeometry(b, h, t), stoff, { ort, ...mehr });
  }
  brett(b, h, t, ort, mehr = {}) { return this.kasten(b, h, t, "holz", ort, { farbe: F.brett, kante: true, streuung: .14, ...mehr }); }
  saeule(r1, r2, h, stoff, ort, mehr = {}, n = 12) {
    if (n < 10) return this.dazu(new T.CylinderGeometry(r1, r2, h, r1 < .1 && n > 4 ? 12 : n), stoff, { ort, ...mehr });
    const b = Math.min(.012, h * .2, r1 * .2), o = h / 2;
    return this.dazu(drechsel([[0, -o], [r2 - 2 * b, -o], [r2 - b * .3, -o + b * .3], [r2, -o + b], [r1, o - b], [r1 - b * .3, o - b * .3], [r1 - 2 * b, o], [0, o]], Math.max(n, 26)), stoff, { ort, ...mehr });
  }
  kugel(r, stoff, ort, mehr = {}) { return this.dazu(new T.SphereGeometry(r, 18, 12), stoff, { ort, ...mehr }); }
  /* Liegende Fläche, zum Beispiel ein Schatten auf dem Boden */
  matte(b, t, stoff, ort, mehr = {}) { return this.dazu(new T.PlaneGeometry(b, t), stoff, { ort, dreh: [-Math.PI / 2, 0, mehr.winkel || 0], uv: "eigen", ...mehr }); }

  bauen(ziel, { wirft = false, faengt = false } = {}) {
    const fertig = {};
    const ecken = g => g.index ? g.index.count : g.attributes.position.count;
    for (const [stoff, alle] of Object.entries(this.teile)) {
      /* Große Mengen werden nach Ort in Stücke geteilt. Was hinter der Kamera liegt, wird dann gar nicht erst gezeichnet. */
      const flach = this.mat[stoff].transparent, stuecke = new Map();
      if (!flach && alle.reduce((s, g) => s + ecken(g), 0) > 30000) for (const g of alle) {
        g.computeBoundingSphere(); const { x, z } = g.boundingSphere.center, ort = Math.floor(x / 5.5 + .5) + "|" + Math.floor(z / 5.5 + .5);
        if (!stuecke.has(ort)) stuecke.set(ort, []); stuecke.get(ort).push(g);
      } else stuecke.set("", alle);
      for (const liste of stuecke.values()) {
        const g = new T.BufferGeometry(), menge = liste.reduce((s, t) => s + t.attributes.position.count, 0);
        for (const [name, n] of [["position", 3], ["normal", 3], ["uv", 2], ["color", 3]]) {
          const werte = new Float32Array(menge * n);
          let i = 0;
          for (const t of liste) { werte.set(t.attributes[name].array, i); i += t.attributes.position.count * n; }
          g.setAttribute(name, new T.BufferAttribute(werte, n));
        }
        const folge = new (menge > 65535 ? Uint32Array : Uint16Array)(liste.reduce((s, t) => s + ecken(t), 0));
        let i = 0, ab = 0;
        for (const t of liste) { const n = ecken(t), x = t.index && t.index.array; for (let j = 0; j < n; j++) folge[i++] = ab + (x ? x[j] : j); ab += t.attributes.position.count; }
        g.setIndex(new T.BufferAttribute(folge, 1));
        const netz = new T.Mesh(g, this.mat[stoff]);
        netz.castShadow = wirft && !flach; netz.receiveShadow = faengt && !flach;
        if (flach) netz.renderOrder = 1;
        ziel.add(netz); fertig[stoff] = netz;
      }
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
/* Das Loch läuft andersherum als der Rand, damit auch die Innenseite zu sehen ist. */
export const rahmenForm = (mitte, b, k, s, d, u = 0) => mitLoechern(bogenForm(mitte, b + 2 * d, k, s + d * 1.25, u), new T.Path(bogenLoch(mitte, b, k, s, u + .0001).getPoints(14).reverse()));
/* Halbe Breite und Höhe eines Spitzbogens: t = 0 am Kämpfer, 1 im Scheitel */
export const bogenPunkt = (b, k, s, t) => { const m = k + (s - k) * .66; return [b / 2 * (1 - t * t), (1 - t) ** 2 * k + 2 * t * (1 - t) * m + t * t * s]; };
/* Bogen aus einzelnen Keilsteinen in zwei Farben */
export function keilsteine(smp, [m, b, k, s], d, t, farben, lage, { n = 7, u = 0, stoff = "marmor" } = {}) {
  for (const w of [-1, 1]) {
    const p = (q, aus) => { const [x, y] = aus ? bogenPunkt(b + 2 * d, k, s + d * 1.25, q) : bogenPunkt(b, k, s, q); return [m + w * x, y]; };
    for (let i = 0; i < n; i++) {
      const f = new T.Shape(), a = i / n, e = (i + 1) / n, g = .006;
      for (let j = 0; j <= 3; j++) f[j ? "lineTo" : "moveTo"](...p(a + g + (e - a - 2 * g) * j / 3)); for (let j = 3; j >= 0; j--) f.lineTo(...p(a + g + (e - a - 2 * g) * j / 3, true)); f.closePath();
      smp.dazu(relief(f, t, .008, 2), stoff, { farbe: farben[(i + 1) % 2], ...lage });
    }
    const reihen = Math.max(1, Math.round((k - u) / .36)), h = (k - u) / reihen;
    for (let i = 0; i < reihen; i++) { const x1 = m + w * (b / 2), x2 = m + w * (b / 2 + d), f = rechteck(Math.min(x1, x2), u + i * h + .006, Math.max(x1, x2), u + (i + 1) * h - .006); smp.dazu(relief(f, t, .008, 1), stoff, { farbe: farben[(reihen - i) % 2 ? 0 : 1], ...lage }); }
  }
}
/* Schlanke Säule mit Fuß und Kapitell */
export function saeulchen(smp, x, y, z, h, r, farbe = "#efe2c8", kopf = F.gold) {
  smp.dazu(drechsel([[0, 0], [r * 1.7, 0], [r * 1.7, r * .5], [r * 1.35, r * .7], [r * 1.5, r * 1.1], [r * 1.05, r * 1.6], [r, r * 1.9], [r * .92, h - r * 3.4]], 24), "marmor", { ort: [x, y, z], farbe });
  smp.dazu(drechsel([[r * .92, 0], [r * 1.15, r * .15], [r * .98, r * .4], [r * 1.05, r * .9], [r * 1.5, r * 2], [r * 1.75, r * 2.5], [0, r * 2.5]], 24), kopf === F.gold ? "messing" : "marmor", { ort: [x, y + h - r * 3.4, z], farbe: kopf });
  smp.kasten(r * 3.7, r * .9, r * 3.7, "marmor", [x, y + h - r * .45, z], { farbe });
}
/* Gitter aus Sternen vor einer Bogenöffnung. Was übersteht, verschwindet in der Wand. */
export function sternGitter(smp, m, b, u, h, lage, farbe = "#8a5028") {
  const z = b / 4;
  for (let i = 0; i < 4; i++) for (let j = 0; j < Math.ceil(h / z); j++) {
    const g = tief(mitLoechern(sternForm(z * .52), new T.Path(sternForm(z * .4).getPoints())), .035); g.translate(m - b / 2 + (i + .5) * z, u + (j + .5) * z, 0);
    smp.dazu(g, "holz", { farbe, ...lage });
  }
}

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

/* Achteckige Hängelaterne aus Messing mit leuchtendem Glas */
export function laterne(s, x, y, z, oben) {
  s.saeule(.008, .008, oben - y - .36, "farbe", [x, (oben + y + .36) / 2, z], { farbe: "#6b4a26" }, 5);
  s.dazu(drechsel([[.16, .17], [.165, .185], [.12, .22], [.07, .27], [.05, .31], [.025, .33], [.03, .35], [0, .37]], 8), "messing", { farbe: F.messing, ort: [x, y, z] });
  s.dazu(drechsel([[0, -.23], [.02, -.21], [.035, -.18], [.02, -.16], [.09, -.12], [.125, -.1], [.12, -.085]], 8), "messing", { farbe: F.messing, ort: [x, y, z] });
  s.dazu(new T.CylinderGeometry(.135, .108, .26, 8), "hell", { farbe: "#ffd98c", ort: [x, y + .04, z] });
  for (let i = 0; i < 8; i++) {
    const w = i * Math.PI / 4, m = w + Math.PI / 8;
    s.dazu(new T.CylinderGeometry(.009, .009, .28, 6), "messing", { farbe: F.messing, ort: [x + .128 * Math.sin(w), y + .04, z + .128 * Math.cos(w)], dreh: [Math.cos(w) * .1, 0, -Math.sin(w) * .1] });
    const st = tief(mitLoechern(sternForm(.045), new T.Path(sternForm(.03).getPoints())), .006); s.dazu(st, "messing", { farbe: F.messing, ort: [x + .117 * Math.sin(m), y + .04, z + .117 * Math.cos(m)], dreh: [0, m, 0] });
  }
}

/* Feinere Formen: gerundete Bretter, Gedrechseltes, Schnitzfelder und fallende Stoffe. */
import * as T from "./vendor/three/three.module.min.js";

/* Kasten mit gerundeten Kanten. k: 1 für kleine Teile, 2 für große Rundungen */
export function rund(b, h, t, r = .012, k = 1) {
  const N = 2 * k + 1, Q = k === 1 ? [-1, 0, 0, 1] : [-1, -.4142, 0, 0, .4142, 1], g = new T.BoxGeometry(2, 2, 2, N, N, N);
  const halb = [b / 2, h / 2, t / 2], p = g.attributes.position, n = g.attributes.normal; r = Math.min(r, ...halb);
  for (let i = 0; i < p.count; i++) {
    const nr = [p.getX(i), p.getY(i), p.getZ(i)].map(c => Math.round((c + 1) / 2 * N)), q = nr.map(a => Q[a]), l = Math.hypot(...q);
    const o = nr.map((a, j) => (a <= k ? -1 : 1) * (halb[j] - r) + q[j] / l * r);
    p.setXYZ(i, ...o); n.setXYZ(i, q[0] / l, q[1] / l, q[2] / l);
  }
  return g;
}

/* Gedrechselt: Punkte [Radius, Höhe] von unten nach oben. glatt: Zwischenpunkte je Stück */
export function drechsel(punkte, n = 28, glatt = 0) {
  let p = punkte.map(([r, y]) => new T.Vector2(Math.max(r, .0001), y));
  if (glatt) p = new T.SplineCurve(p).getPoints(p.length * glatt).map(q => (q.x = Math.max(q.x, .0001), q));
  return new T.LatheGeometry(p, n);
}
/* Dasselbe mit geraden Seiten, zum Beispiel sechs- oder achteckig. Eine Seite zeigt nach vorn (+z). */
export function eckig(punkte, n) {
  const g = new T.LatheGeometry(punkte.map(([r, y]) => new T.Vector2(Math.max(r, .0001), y)), n, Math.PI / n).toNonIndexed();
  g.computeVertexNormals(); return g;
}
/* Form mit Tiefe und gebrochenen Kanten */
export const relief = (form, t = .03, fase = .012, n = 10) => new T.ExtrudeGeometry(form, { depth: t, bevelEnabled: true, bevelSize: fase, bevelThickness: fase, bevelSegments: 2, curveSegments: n });
/* Rundstab entlang von Punkten */
export const rohr = (punkte, r, n = 24, seiten = 8, zu = false) => new T.TubeGeometry(new T.CatmullRomCurve3(punkte.map(p => new T.Vector3(...p)), zu), n, r, seiten, zu);

/* Der hängende Rand einer Tischdecke mit Falten, Oberkante bei y = 0 */
export function deckenrand(b, t, h, { r = .05, tiefe = .035, falten = 9, m = 9 } = {}) {
  const N = 240, seiten = [[b / 2 - r, -t / 2, 1, 0], [b / 2, t / 2 - r, 0, 1], [-b / 2 + r, t / 2, -1, 0], [-b / 2, -t / 2 + r, 0, -1]], lang = [b - 2 * r, t - 2 * r], ecke = Math.PI * r / 2, um = 2 * (lang[0] + lang[1]) + 4 * ecke;
  const rand = s => {                                   // läuft hinten los, einmal herum
    s = ((s % um) + um) % um; let x = 0, z = -t / 2;
    const st = [[lang[0] / 2, 1, 0], [lang[1], 0, 1], [lang[0], -1, 0], [lang[1], 0, -1], [lang[0] / 2, 1, 0]];
    for (let i = 0; i < 5; i++) {
      const [l, dx, dz] = st[i]; if (s <= l) return [x + dx * s, z + dz * s, dz, -dx];
      x += dx * l; z += dz * l; s -= l; if (i === 4) break;
      const [ox, oz] = [dz, -dx], mx = x - ox * r, mz = z - oz * r;
      if (s <= ecke) { const w = s / r, c = Math.cos(w), q = Math.sin(w), nx = ox * c + dx * q, nz = oz * c + dz * q; return [mx + nx * r, mz + nz * r, nx, nz]; }
      x = mx + dx * r; z = mz + dz * r; s -= ecke;
    }
    return [0, -t / 2, 0, -1];
  };
  const p = [], uv = [], idx = [];
  for (let j = 0; j <= m; j++) for (let i = 0; i <= N; i++) {
    const s = i / N * um, d = j / m, [x, z, nx, nz] = rand(s), w = s * falten;
    const aus = .006 + Math.sin(Math.min(1, d * 6) * Math.PI / 2) * .012 + tiefe * d * (.55 + .45 * Math.sin(w + 1.4 * Math.sin(s * 2.3))) * (1 - .15 * d);
    p.push(x + nx * aus, -h * d * (1 + .02 * Math.sin(w * .5)), z + nz * aus); uv.push(s, -h * d);
  }
  for (let j = 0; j < m; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, c = a + N + 1; idx.push(a, a + 1, c, a + 1, c + 1, c); }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
/* Ein Behang mit leichten Wellen, hängt von y = 0 nach unten, das Bild läuft einmal darüber */
export function behang(b, h, tiefe = .012) {
  const g = new T.PlaneGeometry(b, h, 40, 16), p = g.attributes.position; g.translate(0, -h / 2, 0);
  for (let i = 0; i < p.count; i++) { const d = -p.getY(i) / h; p.setZ(i, tiefe * d * (1 + Math.sin(p.getX(i) / b * 15 + d * .8))); }
  g.computeVertexNormals(); return g;
}

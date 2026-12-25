// Schnitzwerkzeug: Eine Figur ist eine Formel, die für jeden Punkt den Abstand zur Oberfläche nennt.
// Daraus wird ein glattes Netz mit Farben und eingerechneten Schatten in den Falten.
import * as T from "../vendor/three/three.module.min.js";

const { sin, cos, abs, min, max, sqrt, hypot, atan2, PI } = Math;
export { sin, cos, abs, min, max, sqrt, hypot, atan2, PI };
export const klemm = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const stufe = (a, b, x) => { x = klemm((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const mix = (a, b, t) => a + (b - a) * t;

/* ---------- Grundformen ---------- */
export const kugel = (x, y, z, a, b, c, r) => hypot(x - a, y - b, z - c) - r;
export function ell(x, y, z, a, b, c, rx, ry, rz) {
  x -= a; y -= b; z -= c;
  const k = sqrt((x / rx) ** 2 + (y / ry) ** 2 + (z / rz) ** 2), l = sqrt((x / (rx * rx)) ** 2 + (y / (ry * ry)) ** 2 + (z / (rz * rz)) ** 2);
  return l < 1e-6 ? -min(rx, ry, rz) : k * (k - 1) / l;
}
export function kap(x, y, z, ax, ay, az, bx, by, bz, r1, r2 = r1) {
  const px = x - ax, py = y - ay, pz = z - az, dx = bx - ax, dy = by - ay, dz = bz - az;
  const t = klemm((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz));
  return hypot(px - dx * t, py - dy * t, pz - dz * t) - (r1 + (r2 - r1) * t);
}
export function kasten(x, y, z, a, b, c, hx, hy, hz, r) {
  const qx = abs(x - a) - hx + r, qy = abs(y - b) - hy + r, qz = abs(z - c) - hz + r;
  return hypot(max(qx, 0), max(qy, 0), max(qz, 0)) + min(max(qx, qy, qz), 0) - r;
}
export const reif = (x, y, z, a, b, c, R, r, sx = 1, sz = 1) => hypot(hypot((x - a) / sx, (z - c) / sz) - R, y - b) - r;
export function walze(q, y, b, h, r, rund = 0) { // q = Abstand zur Achse
  const u = q - r + rund, v = abs(y - b) - h + rund;
  return min(max(u, v), 0) + hypot(max(u, 0), max(v, 0)) - rund;
}
export const eins = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; };
export const ohne = (a, b, k) => -eins(-a, b, k);
export const drehen = (x, y, w) => { const c = cos(w), s = sin(w); return [c * x + s * y, c * y - s * x]; };

// Der jeweils nächste Stoff bestimmt die Farbe
export const wahl = { d: 0, m: 0 };
export const beginn = () => { wahl.d = 1e9; };
export const dazu = (d, m) => { if (d < wahl.d) { wahl.d = d; wahl.m = m; } };

function rausch3(x, y, z) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z), h = (a, b, c) => { const s = sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };
  const u = stufe(0, 1, x - ix), v = stufe(0, 1, y - iy), w = stufe(0, 1, z - iz);
  const e = (c) => mix(mix(h(ix, iy, c), h(ix + 1, iy, c), u), mix(h(ix, iy + 1, c), h(ix + 1, iy + 1, c), u), v);
  return mix(e(iz), e(iz + 1), w);
}
export const rauschen = (x, y, z) => rausch3(x, y, z) * .6 + rausch3(x * 2.1, y * 2.1, z * 2.1) * .28 + rausch3(x * 4.3, y * 4.3, z * 4.3) * .12;

/* ---------- Netz (Surface Nets) ---------- */
export function netz(form, [x0, y0, z0], [x1, y1, z1], h) {
  const f = (x, y, z) => { form(x, y, z); return wahl.d; };
  const nx = Math.ceil((x1 - x0) / h) + 1, ny = Math.ceil((y1 - y0) / h) + 1, nz = Math.ceil((z1 - z0) / h) + 1;
  const w = new Float32Array(nx * ny * nz), nr = (i, j, k) => i + nx * (j + ny * k), B = 6, halb = B * h * .5 * 1.7321;
  const nah = [];
  for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) {
    const d = f(x0 + (i + B / 2) * h, y0 + (j + B / 2) * h, z0 + (k + B / 2) * h), fern = abs(d) > halb * 1.35 + h;
    if (!fern) nah.push([i, j, k]);
    for (let c = k; c < min(k + B, nz); c++) for (let b = j; b < min(j + B, ny); b++) for (let a = i; a < min(i + B, nx); a++)
      w[nr(a, b, c)] = fern ? d : f(x0 + a * h, y0 + b * h, z0 + c * h);
  }
  const punkte = [], nummer = new Map(), index = [];
  const ecke = (i, j, k) => {
    const s = nr(i, j, k); let n = nummer.get(s); if (n !== undefined) return n;
    let sx = 0, sy = 0, sz = 0, z = 0;
    const kante = (a, b, c, d, e, g) => {
      const p = w[nr(i + a, j + b, k + c)], q = w[nr(i + d, j + e, k + g)];
      if (p < 0 !== q < 0) { const t = p / (p - q); sx += a + (d - a) * t; sy += b + (e - b) * t; sz += c + (g - c) * t; z++; }
    };
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { kante(0, a, b, 1, a, b); kante(a, 0, b, a, 1, b); kante(a, b, 0, a, b, 1); }
    n = punkte.length / 3; punkte.push(x0 + (i + sx / z) * h, y0 + (j + sy / z) * h, z0 + (k + sz / z) * h); nummer.set(s, n); return n;
  };
  const flaeche = (a, b, c, d, um) => um ? index.push(a, b, c, a, c, d) : index.push(a, c, b, a, d, c);
  const kanten = (i, j, k) => {
    if (i < 1 || j < 1 || k < 1 || i >= nx - 1 || j >= ny - 1 || k >= nz - 1) return;
    const s = w[nr(i, j, k)] < 0;
    if (s !== w[nr(i + 1, j, k)] < 0) flaeche(ecke(i, j - 1, k - 1), ecke(i, j, k - 1), ecke(i, j, k), ecke(i, j - 1, k), s);
    if (s !== w[nr(i, j + 1, k)] < 0) flaeche(ecke(i - 1, j, k - 1), ecke(i - 1, j, k), ecke(i, j, k), ecke(i, j, k - 1), s);
    if (s !== w[nr(i, j, k + 1)] < 0) flaeche(ecke(i - 1, j - 1, k), ecke(i, j - 1, k), ecke(i, j, k), ecke(i - 1, j, k), s);
  };
  for (const [i, j, k] of nah) for (let c = k; c < k + B; c++) for (let b = j; b < j + B; b++) for (let a = i; a < i + B; a++) kanten(a, b, c);

  const n = punkte.length / 3, normal = new Float32Array(n * 3), stoff = new Uint8Array(n), ao = new Float32Array(n), e = h * .55;
  for (let i = 0; i < n; i++) {
    let x = punkte[i * 3], y = punkte[i * 3 + 1], z = punkte[i * 3 + 2], gx, gy, gz, l;
    const grad = () => { gx = f(x + e, y, z) - f(x - e, y, z); gy = f(x, y + e, z) - f(x, y - e, z); gz = f(x, y, z + e) - f(x, y, z - e); l = hypot(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l; };
    grad(); const d = klemm(f(x, y, z), -h * .5, h * .5); x -= gx * d; y -= gy * d; z -= gz * d;
    f(x, y, z); stoff[i] = wahl.m;
    let a = 0, g = 1; for (const t of [.02, .05, .1, .18]) { a += max(0, t - f(x + gx * t, y + gy * t, z + gz * t)) / t * g; g *= .8; }
    ao[i] = klemm(1 - a * .36, .12, 1);
    punkte[i * 3] = x; punkte[i * 3 + 1] = y; punkte[i * 3 + 2] = z; normal[i * 3] = gx; normal[i * 3 + 1] = gy; normal[i * 3 + 2] = gz;
  }
  return { ort: new Float32Array(punkte), normal, stoff, ao, index: new Uint32Array(index) };
}

/* ---------- Farben und Material ---------- */
// Palette: Stoffnummer -> [Farbe, Metall 0..1, Rauheit 0..1]
export function faerben(n, palette) {
  const g = new T.BufferGeometry(), c = new Float32Array(n.stoff.length * 3), m = new Float32Array(n.stoff.length * 2), f = palette.map(p => new T.Color(p[0]));
  n.stoff.forEach((s, i) => { const a = n.ao[i], k = f[s]; c[i * 3] = k.r * a; c[i * 3 + 1] = k.g * a; c[i * 3 + 2] = k.b * a; m[i * 2] = palette[s][1]; m[i * 2 + 1] = palette[s][2]; });
  g.setAttribute("position", new T.BufferAttribute(n.ort, 3)); g.setAttribute("normal", new T.BufferAttribute(n.normal, 3));
  g.setAttribute("color", new T.BufferAttribute(c, 3)); g.setAttribute("stoff", new T.BufferAttribute(m, 2)); g.setIndex(new T.BufferAttribute(n.index, 1));
  return g;
}

export const RAUSCH = `float hsh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float rau(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hsh(i),hsh(i+vec3(1,0,0)),f.x),mix(hsh(i+vec3(0,1,0)),hsh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hsh(i+vec3(0,0,1)),hsh(i+vec3(1,0,1)),f.x),mix(hsh(i+vec3(0,1,1)),hsh(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 beule(vec3 n,vec3 p,float h){vec3 a=dFdx(p),b=dFdy(p);float x=dFdx(h),y=dFdy(h);vec3 r=cross(b,n),s=cross(n,a);float d=dot(a,r);vec3 g=sign(d)*(x*r+y*s);return normalize(abs(d)*n-g);}`;

// Gemeinsames Material aller geschnitzten Dinge. „bewegung“ verschiebt transformed im Vertex-Shader.
export function schnitzStoff({ bewegung = "", koernung = .004, uniforms = {}, ...rest } = {}) {
  const m = new T.MeshStandardMaterial({ vertexColors: true, metalness: 1, roughness: 1, ...rest });
  m.userData.uniforms = { zeit: { value: 0 }, ...uniforms };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, m.userData.uniforms);
    const u = Object.keys(m.userData.uniforms).map(k => `uniform float ${k};`).join("");
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\nattribute vec2 stoff; varying vec2 vStoff; varying vec3 vOrt; ${u}`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>\nvStoff=stoff; vOrt=position; ${bewegung}`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec2 vStoff; varying vec3 vOrt; ${RAUSCH}`)
      .replace("#include <color_fragment>", "#include <color_fragment>\nfloat kn=rau(vOrt*34.); diffuseColor.rgb*=.9+.17*kn;")
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor=clamp(vStoff.y+(kn-.5)*.22,.08,1.);")
      .replace("#include <metalnessmap_fragment>", "float metalnessFactor=vStoff.x;")
      .replace("#include <normal_fragment_maps>", `normal=beule(normal,-vViewPosition,kn*${koernung.toFixed(4)});`);
  };
  m.customProgramCacheKey = () => bewegung + koernung;
  return m;
}

// Fügt einfache Netze zu einem zusammen: [Geometrie, Farbe, Metall, Rauheit, Ort, Drehung, Größe]
export function buendel(teile) {
  const p = [], n = [], c = [], s = [], m4 = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), farbe = new T.Color();
  for (const [geo, f, metall = 0, rau = .8, ort = [0, 0, 0], dreh = [0, 0, 0], gross = [1, 1, 1]] of teile) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    m4.compose(new T.Vector3(...ort), q.setFromEuler(e.set(...dreh)), new T.Vector3(...gross)); g.applyMatrix4(m4); farbe.set(f);
    const a = g.attributes.position, b = g.attributes.normal, eigen = g.attributes.color;
    for (let i = 0; i < a.count; i++) {
      p.push(a.getX(i), a.getY(i), a.getZ(i)); n.push(b.getX(i), b.getY(i), b.getZ(i)); s.push(metall, rau);
      if (eigen) c.push(eigen.getX(i), eigen.getY(i), eigen.getZ(i)); else c.push(farbe.r, farbe.g, farbe.b);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(n, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(c, 3)); g.setAttribute("stoff", new T.Float32BufferAttribute(s, 2));
  return g;
}

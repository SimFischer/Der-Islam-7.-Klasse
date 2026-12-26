/* Wo man stehen und gehen kann. Ein Tipp auf den Boden führt genau dorthin, um Möbel herum und nie durch eine Wand.
   Jede Zeile ist ein Hindernis: [x von, x bis, z von, z bis, Höhe]. Maße in Metern wie in stationen.js. */
const HINDERNISSE = {
  moschee: [
    /* Wand zwischen Hof und Gebetsraum mit der offenen Tür */
    [-9, -.75, -.8, .3, 9], [.75, 9, -.8, .3, 9], [-1.25, -.75, -1.05, -.5, 3], [.75, 1.25, -1.05, -.5, 3],
    /* Hof: Wände, Waschplatz, Säulen, Regal, Kasse, Hocker, Baum, Beet und Bank */
    [-9, -7.75, 0, 15, 9], [7.25, 9, 0, 15, 9], [-9, 9, 13, 15, 9],
    [-7.75, -6.25, 0, 13, 1], [6.5, 7.25, 1.4, 3.7, 9], [6.1, 7.25, 4.1, 4.95, 9], [6.4, 7.25, 8.7, 10.3, 9], [5.9, 7.25, 10.4, 13, 1],
    [-9, -1.25, .3, 1, 1.2], [.95, 4.6, .3, 1, 1], [.5, 1, .95, 1.55, .6], [4.6, 9, .3, 1.15, 1.2],
    [-6, -4, 10.5, 12.5, .7], [2.5, 4.25, 10, 11.6, .6], [3.7, 6.2, 11.4, 12.5, .8],
    /* Gebetsraum: Wände, Regale, Lesepult, Kanzel */
    [-9, -6.5, -15, 0, 9], [6.2, 9, -15, 0, 9], [-9, 9, -15, -13.7, 9],
    [-6.5, -5.75, -14, -12.1, 1.2], [-5.25, -3.25, -11.8, -10.2, 1], [1.75, 3.25, -14, -10.8, 3], [-1.8, -1.2, -13.4, -13, .8],
    [5.5, 6.2, -14, -10.3, 1.2], [5.7, 6.2, -8.1, -6, 1.2], [5.7, 6.2, -4.4, -3.4, 1.2], [-6.5, -4.6, -3.1, -1.6, 1], [3.9, 6.2, -1.35, -.8, 1.2]
  ],
  kirche: [
    [-6, -4.75, -19, 1, 9], [4.75, 6, -19, 1, 9], [-6, 6, -.55, 1, 9], [-6, 6, -19, -17.9, 9],
    [-6, 6, -17.9, -12.9, .2],                                   // Stufe zum Altar
    [-4.75, -1, -11.1, -3.95, 1], [1, 4.75, -11.1, -3.95, 1],      // Bänke
    [-4.75, -4.2, -1.1, -.55, 1], [2, 3, -1.1, -.55, 1]
  ]
};
const TUER_ZU = [-1, 1, -.5, .35, 9], KOERPER = .42, RASTER = .2, ZU_HOCH = 1.2;
const FELD = { moschee: [-7.4, 7.4, -13.8, 13.2], kirche: [-4.8, 4.8, -13, -.4] };

const liste = (raum, zu) => zu && raum === "moschee" ? [...HINDERNISSE.moschee, TUER_ZU] : HINDERNISSE[raum];
/* Abstand einer Stelle von einem Hindernis */
const abstand = (h, x, z) => Math.hypot(Math.max(h[0] - x, 0, x - h[1]), Math.max(h[2] - z, 0, z - h[3]));
export function frei(raum, x, z, zu = false, breit = KOERPER) {
  const f = FELD[raum];
  return x >= f[0] && x <= f[1] && z >= f[2] && z <= f[3] && liste(raum, zu).every(h => abstand(h, x, z) >= breit);
}

/* Alle Rasterpunkte, an denen man stehen kann. Wird je Raum einmal berechnet. */
const netze = {};
function netz(raum, zu) {
  const name = raum + zu; if (netze[name]) return netze[name];
  const [x0, x1, z0, z1] = FELD[raum], nx = Math.round((x1 - x0) / RASTER) + 1, nz = Math.round((z1 - z0) / RASTER) + 1, da = new Uint8Array(nx * nz);
  const punkt = i => [x0 + (i % nx) * RASTER, z0 + Math.floor(i / nx) * RASTER];
  for (let i = 0; i < da.length; i++) da[i] = frei(raum, ...punkt(i), zu) ? 1 : 0;
  return netze[name] = { nx, nz, da, punkt };
}
/* Schon beim Laden rechnen, damit der erste Tipp nicht stockt */
export const vorbereiten = () => { netz("moschee", true); netz("moschee", false); netz("kirche", false); };
/* Alles, was man von einem Rasterpunkt aus erreicht, mit dem kürzesten Weg zurück */
const NACHBARN = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]];
function wegeAb(n, start) {
  const weit = new Float32Array(n.da.length).fill(Infinity), her = new Int32Array(n.da.length).fill(-1), faecher = [[start]];
  weit[start] = 0;
  for (let f = 0; f < faecher.length; f++) for (const i of faecher[f] || []) {
    if (Math.floor(weit[i]) !== f) continue;
    const x = i % n.nx, z = Math.floor(i / n.nx);
    for (const [a, b, w] of NACHBARN) {
      const p = x + a, q = z + b; if (p < 0 || q < 0 || p >= n.nx || q >= n.nz) continue;
      const j = q * n.nx + p, d = weit[i] + w; if (!n.da[j] || d >= weit[j] - 1e-4) continue;
      weit[j] = d; her[j] = i; (faecher[Math.floor(d)] = faecher[Math.floor(d)] || []).push(j);
    }
  }
  return { weit, her };
}
function naechster(n, x, z, geht = () => true) {
  let best = -1, weit = Infinity;
  for (let i = 0; i < n.da.length; i++) if (n.da[i] && geht(i)) { const [a, b] = n.punkt(i), d = Math.hypot(a - x, b - z); if (d < weit) { weit = d; best = i; } }
  return best;
}
function gerade(raum, a, b, zu) {
  const m = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / .1);
  for (let i = 0; i <= m; i++) if (!frei(raum, a[0] + (b[0] - a[0]) * i / m, a[1] + (b[1] - a[1]) * i / m, zu)) return false;
  return true;
}
/* Weg von a nach b als Liste von Punkten [x, z]. Steht das Ziel an einer engen Stelle, ist nur das letzte Stück gerade. */
export function pfad(raum, a, b, zu = false) {
  if (gerade(raum, a, b, zu)) return [a, b];
  const n = netz(raum, zu), start = naechster(n, ...a), { weit, her } = wegeAb(n, start), ende = naechster(n, ...b, i => weit[i] < Infinity);
  const roh = [b]; for (let i = ende; i >= 0; i = her[i]) roh.unshift(n.punkt(i));
  roh.unshift(a);
  const weg = [a];
  for (let i = 0; i < roh.length - 1;) { let j = roh.length - 1; while (j > i + 1 && !gerade(raum, roh[i], roh[j], zu)) j--; weg.push(roh[j]); i = j; }
  return weg;
}
/* Wohin führt ein Tipp? Der Blick läuft vom Auge bis zum Boden oder bis zum ersten Hindernis. Davor bleibt man stehen. */
export function standplatz(raum, auge, richtung, zu = false) {
  if (richtung.y > -.001) return null;
  const alle = liste(raum, zu), bis = Math.min(40, auge.y / -richtung.y), flach = Math.hypot(richtung.x, richtung.z);
  let t = bis;
  for (let s = 0; s < bis; s += .05 / Math.max(.05, flach)) {
    const y = auge.y + richtung.y * s;
    if (alle.some(h => y < h[4] && !abstand(h, auge.x + richtung.x * s, auge.z + richtung.z * s))) { if (y > ZU_HOCH) return null; t = s; break; }
  }
  const x = auge.x + richtung.x * t, z = auge.z + richtung.z * t;
  if (frei(raum, x, z, zu)) return [x, z];
  const n = netz(raum, zu), { weit } = wegeAb(n, naechster(n, auge.x, auge.z)), i = naechster(n, x, z, j => weit[j] < Infinity);
  return i < 0 ? null : n.punkt(i);
}

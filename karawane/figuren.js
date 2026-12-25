// Alle Figuren der Probe, geschnitzt aus Formeln.
import * as T from "../vendor/three/three.module.min.js";
import { sin, cos, abs, min, max, hypot, atan2, PI, klemm, stufe, mix, kugel, ell, kap, kasten, reif, walze, eins, ohne, drehen, wahl, beginn, dazu, rauschen, netz, faerben, schnitzStoff, buendel } from "./formen.js";

/* Stoffe: 0 Körper, 1 Mantel, 2 Gold, 3 Haut, 4 Bart, 5 Leder, 6 Holz, 7 Sockel, 8 Turban, 9 Stein, 10 dunkel */
const GOLD = ["#E8B04A", 1, .28];
export const PALETTE = [
  [["#EDE2CB", 0, .5], ["#0F6A70", 0, .6], GOLD, ["#E3CDAE", 0, .5], ["#D9CDB6", 0, .7], ["#7A3B22", 0, .5], ["#8A5A33", 0, .7], ["#D8CBB0", 0, .35], ["#F6EEDC", 0, .6], ["#C9B48E", 0, .85], ["#241A16", 0, .6]],
  [["#4A3A36", .25, .4], ["#7B2A4E", 0, .6], GOLD, ["#7D5A42", .1, .45], ["#2B211E", 0, .6], ["#A5532C", 0, .5], ["#6B4326", 0, .7], ["#3A2E2C", .2, .3], ["#6A524A", .1, .5], ["#8E7A62", 0, .85], ["#171110", 0, .6]]
];

/* ---------- Sockel: achteckig, mit Goldring ---------- */
function sockel(x, y, z, r = .46) {
  const w = PI / 4, a = atan2(z, x), q = hypot(x, z), s = q * cos(((a % w) + w * 1.5) % w - w / 2);
  dazu(walze(s, y, .045, .045, r, .015), 7); dazu(walze(s, y, .125, .035, r * .88, .012), 7);
  dazu(reif(x, y, z, 0, .092, 0, r * .9, .012), 2);
}
const SO = .16; // Oberkante des Sockels

/* ---------- Der Sternkundige ---------- */
const rumpf = y => y < .95 ? mix(.375, .165, Math.pow(klemm((y - SO) / .72), .72)) : mix(.165, .185, stufe(.95, 1.15, y));
function sternLeib(x, y, z) {
  beginn(); sockel(x, y, z);
  const a = atan2(z, x), schulter = stufe(1.02, 1.24, y), sx = 1 + .28 * stufe(.85, 1.15, y), q = hypot(x / sx, z / (1 - .12 * schulter));
  const weit = 1 - stufe(.25, 1, y);
  const falte = weit * (.024 * sin(a * 9 + sin(y * 6) * .8) + .012 * sin(a * 17 + 1.7 + y * 3)) + .006 * sin(a * 21 + y * 9) * stufe(1.1, .7, y);
  const deckel = y - 1.3 + (hypot(x, z) * .32);
  // Untergewand
  dazu(max((q - rumpf(y) - falte) * .72, SO - .005 - y, deckel + .05), 0);
  dazu(max(abs((q - rumpf(y) - falte - .004) * .72) - .008, abs(y - SO - .035) - .02), 2);
  // Gürtel mit Schärpe
  const g = hypot(q - rumpf(.86) - .012, (y - .87) * .55) - .02; dazu(g * .9, 5);
  dazu(kap(x, y, z, .05, .86, .175, .075, .48, .28, .02, .035) * .9 + .004 * sin(x * 160), 5);
  dazu(kugel(x, y, z, .0, .87, .195, .032), 2);
  // Mantel: offene Schale mit Goldkante
  const rm = rumpf(y) + .045 + .05 * weit, fm = weit * (.03 * sin(a * 7 + 2.1 + sin(y * 4)) + .014 * sin(a * 15 + y * 5)) + .008 * sin(a * 11 + y * 14) * schulter;
  const front = abs(atan2(x, z)), offen = mix(.62, .3, stufe(.3, 1.2, y)), rand = (front - offen) * q, saum = y - SO - .045 - .02 * sin(a * 7);
  const schale = abs((q - rm - fm) * .7) - .013;
  const mantel = max(schale, -rand, -saum, y - 1.33 + hypot(x, z) * .42);
  dazu(mantel, rand < .034 || saum < .045 ? 2 : 1);
  // Kragen
  dazu(hypot(hypot(x, z * 1.08) - .105, y - 1.265) - .036, 1); dazu(hypot(hypot(x, z * 1.08) - .118, y - 1.292) - .012, 2);
  // Linker Arm hält ein Buch
  let arm = eins(kap(x, y, z, -.2, 1.2, 0, -.33, .99, .07, .085, .088), kap(x, y, z, -.33, .99, .07, -.13, .97, .25, .08, .068), .06);
  arm = eins(arm, ell(x, y, z, -.25, .87, .15, .09, .14, .07), .08) + .006 * sin(y * 46 + x * 22);
  dazu(arm * .8, 1);
  dazu(hypot(kap(x, y, z, -.155, .975, .232, -.125, .972, .258, .072) , 0), 2);
  dazu(eins(ell(x, y, z, -.09, .965, .285, .05, .036, .04), kap(x, y, z, -.075, .98, .3, -.02, 1.0, .315, .015, .012), .02), 3);
  for (let i = 0; i < 3; i++) dazu(kap(x, y, z, -.075, .965 - i * .022, .3, -.018, .97 - i * .022, .318, .013, .011), 3);
  const [bx, bz] = drehen(x + .045, z - .262, .32), [bx2, by] = drehen(bx, y - 1.0, -.18);
  dazu(kasten(bx2, by, bz, 0, 0, 0, .085, .115, .026, .008), 5); dazu(kasten(bx2, by, bz, .006, 0, 0, .084, .105, .019, .003), 0);
  dazu(kasten(bx2, by, bz, 0, 0, .024, .05, .075, .005, .004), 2); dazu(kasten(bx2, by, bz, 0, 0, .026, .042, .067, .005, .003), 5);
}
// Rechter Arm, Drehpunkt an der Schulter (.2, 1.2, 0)
function sternArm(x, y, z) {
  beginn();
  let a = eins(kap(x, y, z, 0, 0, 0, .19, -.04, .1, .088, .084), kap(x, y, z, .19, -.04, .1, .29, .2, .2, .08, .075), .05);
  a = eins(a, ell(x, y, z, .235, -.04, .13, .075, .13, .075), .09);
  a += .006 * sin(y * 40 - x * 30) + .004 * sin(x * 70 + z * 30);
  dazu(a * .8, 1);
  dazu(kap(x, y, z, .283, .185, .193, .296, .212, .206, .079) , 2);
  dazu(kap(x, y, z, .28, .18, .19, .325, .29, .235, .038, .03), 3);
  let h = ell(x, y, z, .337, .322, .247, .036, .046, .03);
  h = eins(h, kap(x, y, z, .33, .345, .25, .345, .41, .268, .014, .011), .016);
  h = eins(h, kap(x, y, z, .35, .345, .245, .372, .4, .262, .013, .01), .016);
  h = eins(h, kap(x, y, z, .312, .335, .26, .322, .375, .29, .014, .011), .016);
  dazu(h, 3);
}
// Kopf, Drehpunkt am Hals (0, 1.28, 0)
function sternKopf(x, y, z) {
  beginn();
  const s = abs(x);
  let k = ell(x, y, z, 0, .185, .0, .1, .13, .118);
  k = eins(k, ell(x, y, z, 0, .1, .035, .07, .06, .075), .05);
  k = eins(k, kap(x, y, z, 0, -.03, -.01, 0, .09, 0, .06, .055), .03);
  k = eins(k, ell(s, y, z, .055, .15, .08, .03, .024, .026), .03);
  k = ohne(k, ell(s, y, z, .04, .186, .125, .026, .017, .022), .02);
  k = eins(k, kap(s, y, z, .016, .212, .118, .062, .213, .095, .013, .009), .016);
  k = eins(k, kap(x, y, z, 0, .205, .118, 0, .152, .15, .012, .017), .014);
  k = eins(k, ell(s, y, z, .014, .146, .134, .011, .009, .012), .01);
  k = eins(k, ell(s, y, z, .101, .165, -.005, .013, .032, .02), .012);
  dazu(k, 3);
  dazu(ell(s, y, z, .04, .182, .0975, .0175, .0105, .014), 0); dazu(kugel(s, y, z, .0385, .1815, .1075, .0062), 10); dazu(kap(s, y, z, .024, .191, .1085, .056, .19, .1, .0058, .0045), 3); dazu(kap(s, y, z, .026, .1725, .1065, .054, .174, .099, .004, .0035), 3);
  dazu(kap(s, y, z, .018, .216, .13, .064, .218, .1, .0075, .005) + .002 * sin(s * 300), 4);
  // Bart mit Strähnen, Schnurrbart, Mund
  const str = .0045 * sin(x * 150 + sin(y * 40) * 1.5) + .003 * sin(x * 260 + y * 60);
  let b = ell(x, y, z, 0, .045, .092, .066, .1, .05);
  b = eins(b, kap(x, y, z, 0, .02, .1, 0, -.09, .115, .045, .012), .04);
  b = eins(b, kap(s, y, z, .072, .15, .045, .055, .075, .085, .018, .028), .03);
  b = ohne(b, ell(x, y, z, 0, .113, .146, .024, .006, .02), .008);
  dazu((b + str) * .8, 4);
  dazu(kap(s, y, z, .006, .131, .146, .052, .105, .122, .013, .006) + str * .5, 4);
  // Turban aus gewickelten Bahnen
  const ty = y - .29, a = atan2(z, x), [u] = drehen(ty, x * .35 + z * .1, 0);
  const wickel = abs(sin((ty + .055 * sin(a + .6) + x * .22) * 62));
  let t = ell(x, y, z, 0, .285, -.012, .158, .092, .162) - .013 * wickel;
  const [vx, vy] = drehen(x, ty, .5); t = eins(t, hypot(hypot(vx, z + .01) - .115, vy - .012) - .036 - .004 * sin(a * 14), .018);
  t = max(t, -ell(x, y, z, 0, .15, .02, .115, .105, .125));
  dazu(t * .75, 8);
  dazu(ell(x, y, z, 0, .372, -.012, .075, .05, .075), 1);
  dazu(ell(x, y, z, 0, .29, .152, .02, .026, .014), 2); dazu(kugel(x, y, z, 0, .29, .166, .011), 5);
  // Ende des Tuchs im Nacken
  dazu((kap(x, y, z, .03, .22, -.13, .05, -.04, -.17, .03, .042) + .006 * sin(x * 120)) * .8, 8);
}

/* ---------- Kamel ---------- */
function kamel(x, y, z) {
  beginn(); const s = abs(z);
  const fell = .006 * (rauschen(x * 26, y * 14, z * 26) - .5);
  let k = ell(x, y, z, 0, .86, 0, .44, .235, .2);
  k = eins(k, ell(x, y, z, .28, .84, 0, .2, .23, .17), .1); k = eins(k, ell(x, y, z, -.34, .86, 0, .19, .2, .16), .1);
  k = eins(k, ell(x, y, z, -.02, 1.08, 0, .21, .2, .12), .13);
  k = eins(k, kap(x, y, z, .38, .84, 0, .62, .78, 0, .13, .095), .1); k = eins(k, kap(x, y, z, .62, .78, 0, .8, 1.08, 0, .095, .068), .07);
  k = eins(k, kap(x, y, z, .8, 1.08, 0, .82, 1.32, 0, .066, .06), .05);
  k = eins(k, ell(x, y, z, .86, 1.36, 0, .1, .075, .066), .04); k = eins(k, kap(x, y, z, .92, 1.35, 0, 1.05, 1.3, 0, .052, .042), .03);
  k = eins(k, ell(x, y, z, 1.065, 1.285, 0, .04, .038, .036), .02);
  k = ohne(k, kap(x, y, s, 1.0, 1.278, .04, 1.11, 1.268, .02, .004), .012); k = ohne(k, kugel(x, y, s, 1.092, 1.315, .018, .007), .008);
  k = eins(k, kap(x, y, s, .8, 1.41, .04, .765, 1.465, .062, .018, .01), .02);
  k = eins(k, ell(x, y, s, .905, 1.392, .047, .03, .018, .02), .012);
  // Beine mit Knien und breiten Füßen
  const bein = (bx, bz, v) => {
    let b = kap(x, y, s, bx, .74, bz, bx + .015 * v, .42, bz, .088, .046); b = eins(b, kugel(x, y, s, bx + .015 * v, .42, bz, .052), .03);
    b = eins(b, kap(x, y, s, bx + .015 * v, .42, bz, bx - .01 * v, .09, bz, .036, .032), .02);
    return eins(b, ell(x, y, s, bx + .02, .045, bz, .068, .045, .052), .03);
  };
  k = eins(k, bein(.32, .105, -1), .07); k = eins(k, bein(-.38, .1, 2), .07);
  k = eins(k, kap(x, y, z, -.5, .95, 0, -.57, .62, .02, .022, .014), .03);
  dazu((k + fell) * .92, 0); dazu(ell(x, y, z, -.575, .58, .02, .022, .055, .022) + .003 * sin(z * 200), 4);
  dazu(ell(x, y, s, .915, 1.382, .06, .014, .012, .01), 10);
  dazu((ell(x, y, z, .8, 1.43, 0, .055, .035, .045) + .006 * sin(x * 160)) * .8, 4);
  dazu(ell(x, y, z, .7, .87, 0, .06, .07, .03) + .008 * sin(x * 90 + z * 80), 4);
  // Satteldecke mit Goldrand und Fransen
  const huelle = eins(ell(x, y, z, 0, .87, 0, .46, .25, .215), ell(x, y, z, -.02, 1.08, 0, .23, .215, .135), .13);
  const lx = abs(x + .02) - .27, ly = .74 - y; const decke = max(abs(huelle - .012) - .014, lx, ly);
  dazu(decke, max(lx, ly) > -.03 ? 2 : 1);
  dazu(max(abs(huelle - .012) - .008, abs(x + .02) - .26, abs(y - .715) - .035, .35 - abs(sin(x * 58))) * .6, 2);
  // Sattel, Packtaschen, Zaumzeug
  dazu(eins(kap(x, y, z, .15, 1.2, 0, .2, 1.32, 0, .03, .022), kap(x, y, z, -.2, 1.2, 0, -.25, 1.3, 0, .03, .022), .02), 6);
  dazu(ell(x, y, z, -.02, 1.27, 0, .19, .055, .12) + .004 * sin(x * 60) * sin(z * 60), 5);
  dazu(ell(x, y, s, -.03, .8, .27, .15, .13, .06) - .008 * abs(sin(x * 30)), 5); dazu(kasten(x, y, s, -.03, .85, .325, .1, .012, .008, .005), 2);
  const [hx, hy] = drehen(x - .985, y - 1.325, -.3); dazu(hypot(hypot(hy, z) - .056, hx) - .009, 2);
  const [gx, gy] = drehen(x - .815, y - 1.25, .1); dazu(hypot(hypot(gx, z) - .07, gy) - .011, 2);
  dazu(kap(x, y, s, .97, 1.33, .055, .82, 1.27, .066, .007), 2); dazu(kugel(x, y, z, .845, 1.17, 0, .026), 2);
}

/* ---------- Brunnen aus Quadern ---------- */
function brunnenRing(x, y, z) {
  beginn(); sockel(x, y, z, .66);
  const q = hypot(x, z), a = atan2(z, x), lage = Math.floor((y - SO) / .125), v = ((y - SO) / .125) % 1, zahl = 11, u = ((a / (2 * PI) * zahl + (lage % 2) * .5) % 1 + 1) % 1;
  const nr = Math.floor(a / (2 * PI) * zahl + (lage % 2) * .5 + zahl), eigen = sin(nr * 12.9 + lage * 78.2) * .5 + .5;
  const fuge = min(min(v, 1 - v) * .125, min(u, 1 - u) * 2 * PI * .5 / zahl);
  const r = .02 * stufe(.018, 0, fuge) - .012 * eigen + .012 * (rauschen(x * 13, y * 13, z * 13) - .5);
  let w = max(q - .5 + r, .36 - q + r * .6, abs(y - SO - .25) - .25); dazu(w * .85, 9);
  // Abdeckung mit Goldrille
  const deck = max(abs(q - .435) - .1, abs(y - .69) - .035) - .012 + .008 * (rauschen(x * 16, y * 16, z * 16) - .5) + .01 * stufe(.012, 0, abs(((a / (2 * PI) * 8) % 1 + 1) % 1 - .5) * .3);
  dazu(deck * .9, 7); dazu(hypot(q - .5, y - .735) - .009, 2); dazu(max(q - .37, y - .3, SO - y), 10);
}

/* ---------- Dürrer Baum auf Felsen ---------- */
const AESTE = (() => {
  const l = []; let s = 11; const z = () => (s = s * 16807 % 2147483647) / 2147483647;
  const wachse = (p, d, laenge, r, tiefe) => {
    let a = p, v = d; for (let i = 0; i < 3; i++) {
      const b = [a[0] + v[0] * laenge / 3, a[1] + v[1] * laenge / 3, a[2] + v[2] * laenge / 3], r2 = Math.max(.02, r * .9); l.push([...a, ...b, r, r2]); a = b; r = r2;
      v = [v[0] + (z() - .5) * .55, v[1] + (z() - .4) * .25, v[2] + (z() - .5) * .55]; const n = hypot(...v); v = v.map(c => c / n);
    }
    if (tiefe) { const n = tiefe > 1 ? 3 : 2; for (let i = 0; i < n; i++) { const w = i * 6.28 / n + z() * 1.2, e = [v[0] + cos(w) * .95, v[1] + .25, v[2] + sin(w) * .95], m = hypot(...e); wachse(a, e.map(c => c / m), laenge * .66, r * .74, tiefe - 1); } }
  };
  wachse([0, .2, 0], [.12, 1, .05], .62, .085, 2); return l;
})();
function baum(x, y, z) {
  beginn(); sockel(x, y, z);
  let d = 1e9; for (const a of AESTE) { const k = kap(x, y, z, ...a); if (k < d + .06) d = eins(d, k, .035); }
  for (let i = 0; i < 5; i++) { const w = i * 1.26 + .4; d = eins(d, kap(x, y, z, 0, .3, 0, cos(w) * .24, .15, sin(w) * .24, .045, .018), .05); }
  dazu((d + .008 * sin(atan2(z, x) * 7 + y * 22) + .01 * (rauschen(x * 18, y * 7, z * 18) - .5)) * .8, 6);
  const f = (a, b, c, r) => { const n = rauschen(x * 5 + a * 9, y * 5, z * 5 + c * 7); return max(ell(x, y, z, a, b, c, r, r * .72, r * .9) + .09 * (n - .45), abs((x - a) * .7 + (y - b) * .7) - r * .72, abs((z - c) * .8 - (y - b) * .5) - r * .7) * .8; };
  dazu(min(f(.22, .22, .16, .17), f(-.24, .2, .1, .13), f(-.05, .19, -.26, .14), f(.05, .17, .3, .08)), 9);
}

/* ---------- Offener Gewürzsack ---------- */
function sack(x, y, z) {
  beginn(); const q = hypot(x, z), a = atan2(z, x), f = .012 * sin(a * 7 + y * 9) + .006 * sin(a * 13);
  dazu(max((q - .2 + .35 * max(0, .1 - y) ** 2 * 8 - .03 * sin(y * 8) + f * stufe(0, .3, y)) * .8, y - .38, -y), 0);
  dazu(hypot(q - .195 + f, y - .375) - .036 - .006 * sin(a * 18), 0);
  dazu(max((y - .5 + q * .85 + .008 * rauschen(x * 60, y * 60, z * 60)) * .72, q - .19, .33 - y), 1);
}

/* ---------- Bauen ---------- */
const lager = {};
// Das Schnitzen dauert lange. Deshalb liegt das Ergebnis fertig in figuren.bin.
export function verpacken() {
  const kopf = [], stuecke = []; let ort = 0;
  const lege = a => { const b = new Uint8Array(a.buffer, a.byteOffset, a.byteLength), o = ort; stuecke.push(b); ort += b.length; const r = (4 - ort % 4) % 4; if (r) { stuecke.push(new Uint8Array(r)); ort += r; } return o; };
  for (const name in lager) {
    const n = lager[name], z = n.stoff.length, a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9];
    n.ort.forEach((v, i) => { a[i % 3] = min(a[i % 3], v); b[i % 3] = max(b[i % 3], v); });
    const gross = max(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    kopf.push({ name, z, m: n.index.length, a, gross, ort: lege(Uint16Array.from(n.ort, (v, i) => (v - a[i % 3]) / gross * 65535)), normal: lege(Int8Array.from(n.normal, v => Math.round(v * 127))), stoff: lege(n.stoff), ao: lege(Uint8Array.from(n.ao, v => v * 255)), index: lege(z < 65536 ? Uint16Array.from(n.index) : n.index) });
  }
  const text = new TextEncoder().encode(JSON.stringify(kopf).padEnd(Math.ceil(JSON.stringify(kopf).length / 4) * 4)), alles = new Uint8Array(4 + text.length + ort);
  new DataView(alles.buffer).setUint32(0, text.length, true); alles.set(text, 4); let o = 4 + text.length; for (const s of stuecke) { alles.set(s, o); o += s.length; } return alles;
}
function auspacken(p) {
  const l = new DataView(p).getUint32(0, true), kopf = JSON.parse(new TextDecoder().decode(new Uint8Array(p, 4, l))), o = 4 + l;
  for (const k of kopf) lager[k.name] = {
    ort: Float32Array.from(new Uint16Array(p, o + k.ort, k.z * 3), (v, i) => v / 65535 * k.gross + k.a[i % 3]), normal: Float32Array.from(new Int8Array(p, o + k.normal, k.z * 3), v => v / 127),
    stoff: new Uint8Array(p, o + k.stoff, k.z), ao: Float32Array.from(new Uint8Array(p, o + k.ao, k.z), v => v / 255), index: new (k.z < 65536 ? Uint16Array : Uint32Array)(p, o + k.index, k.m)
  };
}
export async function laden(melde) {
  melde("Figuren werden aufgestellt", .2);
  if (window.PAKET) return auspacken(await PAKET.bild("karawane/figuren.bin").arrayBuffer());
  const a = await fetch("figuren.bin"); if (!a.ok) throw new Error("figuren.bin fehlt"); auspacken(await a.arrayBuffer());
}
export async function schnitzen(melde) {
  const plan = [
    ["leib", "Der Sternkundige wird geschnitzt", () => netz(sternLeib, [-.52, -.02, -.52], [.52, 1.4, .52], .0125)],
    ["arm", "", () => netz(sternArm, [-.13, -.24, -.13], [.44, .47, .36], .0105)],
    ["kopf", "", () => netz(sternKopf, [-.21, -.13, -.24], [.21, .46, .2], .0075)],
    ["kamel", "Kamele werden gesattelt", () => netz(kamel, [-.68, -.03, -.38], [1.16, 1.52, .38], .0155)],
    ["ring", "Der Brunnen wird gemauert", () => netz(brunnenRing, [-.76, -.02, -.76], [.76, .78, .76], .0165)],
    ["baum", "Die Wüste trocknet aus", () => netz(baum, [-.78, -.02, -.78], [.78, 1.75, .78], .0165)],
    ["sack", "Waren werden verladen", () => netz(sack, [-.28, -.02, -.28], [.28, .54, .28], .0125)]
  ];
  for (let i = 0; i < plan.length; i++) { const [n, t, tu] = plan[i]; if (t) melde(t, i / plan.length); await new Promise(f => setTimeout(f, 16)); lager[n] = tu(); }
  melde("Laternen werden angezündet", .95);
}

const netzTeil = (g, geo, mat, ort, dreh) => { const m = new T.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; if (ort) m.position.set(...ort); if (dreh) m.rotation.set(...dreh); g.add(m); return m; };
const cache = new Map(), einmal = (k, tu) => { if (!cache.has(k)) cache.set(k, tu()); return cache.get(k); };
const farbig = (n, wer) => einmal(n + wer, () => faerben(lager[n], PALETTE[wer]));
export const stoffe = { fest: schnitzStoff(), leben: schnitzStoff({ bewegung: "float hb=smoothstep(.45,1.1,position.x); transformed.y+=hb*sin(zeit*.9)*.022; transformed.z+=hb*sin(zeit*.55)*.035; transformed.xz*=1.+.006*sin(zeit*1.7)*(1.-hb);" }), tuch: schnitzStoff({ bewegung: "float hs=(1.-smoothstep(.2,1.,position.y))*smoothstep(.16,.3,position.y); transformed.x+=hs*sin(zeit*1.3+position.y*4.)*.014; transformed.z+=hs*cos(zeit*1.05+position.x*5.)*.012; transformed.xz*=1.+.012*sin(zeit*1.6)*smoothstep(.9,1.1,position.y);" }) };

// Das Astrolabium: gravierte Messingscheibe
const astroBild = () => einmal("astro", () => {
  const c = document.createElement("canvas"); c.width = c.height = 512; const x = c.getContext("2d"); x.translate(256, 256);
  x.fillStyle = "#C98F35"; x.fillRect(-256, -256, 512, 512); x.strokeStyle = "#4A2C0A"; x.fillStyle = "#4A2C0A";
  for (const [r, w] of [[246, 6], [214, 4], [176, 3], [112, 3], [60, 4]]) { x.lineWidth = w; x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); }
  for (let i = 0; i < 72; i++) { x.save(); x.rotate(i * PI / 36); x.fillRect(-1.5, -244, 3, i % 6 ? 14 : 28); x.restore(); }
  x.lineWidth = 3; for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(0, 170 + i * 42, 90 + i * 45, PI * 1.12, PI * 1.88); x.stroke(); }
  x.strokeStyle = "#FFE3A0"; x.lineWidth = 9; x.beginPath(); x.arc(0, -44, 104, 0, 7); x.stroke();
  x.beginPath(); for (let i = 0; i <= 16; i++) { const w = i * PI / 8, r = i % 2 ? 40 : 58; x.lineTo(sin(w) * r, cos(w) * r); } x.stroke();
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
});
function astrolab() {
  const g = new T.Group(), messing = einmal("messing", () => new T.MeshStandardMaterial({ color: "#F0B850", metalness: 1, roughness: .25 }));
  const scheibe = einmal("scheibe", () => new T.MeshStandardMaterial({ map: astroBild(), metalness: .85, roughness: .32, bumpMap: astroBild(), bumpScale: 1.2, emissive: "#8A5A18", emissiveIntensity: .35 }));
  const s = netzTeil(g, einmal("asG", () => new T.CylinderGeometry(.15, .15, .018, 40)), [messing, scheibe, scheibe], [0, -.2, 0], [PI / 2, 0, 0]); s.name = "s";
  netzTeil(g, einmal("asR", () => new T.TorusGeometry(.152, .013, 8, 44)), messing, [0, -.2, 0]);
  netzTeil(g, einmal("asT", () => new T.ConeGeometry(.04, .05, 6)), messing, [0, -.035, 0]); netzTeil(g, einmal("asO", () => new T.TorusGeometry(.025, .006, 6, 16)), messing, [0, .0, 0]);
  const z = netzTeil(g, einmal("asZ", () => new T.BoxGeometry(.26, .022, .008)), messing, [0, -.2, .014]); z.name = "zeiger";
  return g;
}

function dachUndWinde(wer) {
  return einmal("dach" + wer, () => {
    const t = [], holz = wer ? "#4E2F1D" : "#7A4A28", k = (a, b, c) => new T.BoxGeometry(a, b, c); let s = 3; const z = () => (s = s * 16807 % 2147483647) / 2147483647;
    const rund = (a, b, h, n = 12) => new T.CylinderGeometry(a, b, h, n);
    for (const x of [-.44, .44]) {
      t.push([rund(.04, .048, 1.02), holz, 0, .7, [x, 1.2, 0]]);
      for (const y of [.8, 1.05, 1.52]) t.push([rund(.055, .055, .03), GOLD[0], 1, .3, [x, y, 0]]);
      t.push([k(.05, .05, .62), holz, 0, .7, [x, 1.66, 0]]); for (const v of [-1, 1]) t.push([k(.035, .3, .035), holz, 0, .7, [x, 1.56, v * .13], [v * .8, 0, 0]]);
    }
    t.push([rund(.05, .05, .84), holz, 0, .7, [0, 1.22, 0], [0, 0, PI / 2]]);
    for (let i = 0; i < 9; i++) t.push([new T.TorusGeometry(.055, .013, 6, 14), "#CDAE78", 0, .95, [-.1 + i * .025, 1.22, 0], [0, PI / 2, .1]]);
    t.push([rund(.014, .014, .16, 6), GOLD[0], 1, .3, [.53, 1.22, 0], [0, 0, PI / 2]], [rund(.014, .014, .17, 6), GOLD[0], 1, .3, [.6, 1.3, 0]], [rund(.02, .02, .1, 8), holz, 0, .6, [.65, 1.38, 0], [0, 0, PI / 2]]);
    // Ziegeldach
    for (const v of [-1, 1]) for (let r = 0; r < 6; r++) for (let i = 0; i < 11; i++) {
      const f = new T.Color(wer ? "#6E2E4A" : "#B9512E").offsetHSL((z() - .5) * .02, (z() - .5) * .12, (z() - .5) * .1), g = new T.CylinderGeometry(.058, .062, .155, 7, 1, false, 0, PI);
      t.push([g, "#" + f.getHexString(), 0, .75, [-.56 + i * .112 + (z() - .5) * .008, 1.985 - r * .073, v * (.03 + r * .083)], [v * (PI / 2 - .72) + (v < 0 ? 0 : 0), 0, 0], [1, 1, .8 * (v)]]);
    }
    for (const v of [-1, 1]) t.push([k(1.22, .02, .56), holz, 0, .8, [0, 1.79, v * .245], [v * .72, 0, 0]]);
    t.push([rund(.045, .045, 1.28), wer ? "#5A2440" : "#9C3F22", 0, .7, [0, 2.03, 0], [0, 0, PI / 2]]);
    for (const x of [-.65, .65]) t.push([new T.SphereGeometry(.055, 14, 10), GOLD[0], 1, .25, [x, 2.03, 0]]);
    return buendel(t);
  });
}
const eimer = () => einmal("eimer", () => {
  const t = [], r = (a, b, h, n) => new T.CylinderGeometry(a, b, h, n);
  for (let i = 0; i < 14; i++) { const w = i * PI / 7; t.push([new T.BoxGeometry(.044, .19, .016), i % 2 ? "#8A5A33" : "#74482A", 0, .75, [sin(w) * .094, 0, cos(w) * .094], [.12, w, 0]]); }
  t.push([r(.08, .08, .02, 14), "#5A371F", 0, .8, [0, -.08, 0]], [r(.1, .1, .01, 14), "#1F6E86", .1, .1, [0, .05, 0]]);
  for (const y of [-.06, .05]) t.push([new T.TorusGeometry(.098 + y * .1, .009, 6, 22), GOLD[0], 1, .35, [0, y, 0], [PI / 2, 0, 0]]);
  t.push([new T.TorusGeometry(.095, .007, 6, 18, PI), "#3A3230", .8, .4, [0, .085, 0]], [r(.008, .008, .3, 6), "#CDAE78", 0, .95, [0, .33, 0]]);
  return buendel(t);
});

export const wasserStoff = new T.ShaderMaterial({
  uniforms: { zeit: { value: 0 } }, vertexShader: "varying vec2 v; void main(){ v=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
  fragmentShader: `uniform float zeit; varying vec2 v; void main(){ float r=length(v),w=sin(r*42.-zeit*3.)+sin(v.x*23.+zeit*1.7)*sin(v.y*21.-zeit*1.3); vec3 f=mix(vec3(.01,.12,.17),vec3(.06,.42,.5),.45+.22*w); f+=vec3(1.,.75,.4)*pow(max(0.,w*.5),7.)*.7; gl_FragColor=vec4(f,1.);
    #include <colorspace_fragment>
  }`
});

export function figur(art, wer) {
  const g = new T.Group(), fest = stoffe.fest;
  if (art === "sternkundiger") {
    netzTeil(g, farbig("leib", wer), stoffe.tuch);
    const kopf = netzTeil(g, farbig("kopf", wer), fest, [0, 1.28, 0]); kopf.name = "kopf";
    const arm = netzTeil(g, farbig("arm", wer), fest, [.2, 1.2, 0]); arm.name = "arm";
    const a = astrolab(); a.name = "astrolab"; a.position.set(.345, .345, .285); a.scale.setScalar(1.12); arm.add(a);
    g.userData.bewegen = t => {
      kopf.rotation.set(-.1 + sin(t * .7) * .05, .22 * sin(t * .45) + .15, .03 * sin(t * .6)); arm.rotation.set(sin(t * .8) * .05, sin(t * .5) * .05, .04 + sin(t * .65) * .06);
      a.rotation.set(-arm.rotation.x, .35 * sin(t * .9), -arm.rotation.z + sin(t * 1.4) * .08); a.getObjectByName("zeiger").rotation.z = t * .4;
    };
  } else if (art === "brunnen") {
    netzTeil(g, farbig("ring", wer), fest); netzTeil(g, dachUndWinde(wer), fest);
    const e = netzTeil(g, eimer(), fest, [0, .92, 0]);
    const w = new T.Mesh(einmal("wasser", () => new T.CircleGeometry(.38, 32)), wasserStoff); w.rotation.x = -PI / 2; w.position.y = .56; g.add(w);
    g.userData.bewegen = t => { e.rotation.set(sin(t * 1.1) * .07, t * .15, sin(t * .9) * .07); e.position.y = .93 + sin(t * .5) * .02; };
  } else if (art === "duerre") {
    netzTeil(g, farbig("baum", wer), fest);
    g.userData.bewegen = t => { g.children[0].rotation.y = sin(t * .4) * .06; };
  } else if (art === "sandsturm") {
    netzTeil(g, einmal("wind" + wer, () => faerben(netz((x, y, z) => { beginn(); sockel(x, y, z); dazu(max(ell(x, y, z, 0, .13, 0, .38, .12, .36) + .05 * sin(atan2(z, x) * 3 + hypot(x, z) * 22), .15 - y) * .7, 9); }, [-.5, -.02, -.5], [.5, .32, .5], .016), PALETTE[wer])), fest);
    const lagen = [];
    for (let i = 0; i < 4; i++) {
      const m = new T.ShaderMaterial({
        transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { zeit: { value: 0 }, lage: { value: i } },
        vertexShader: `uniform float zeit,lage; varying vec2 vU; varying float vS; void main(){ vU=uv; float y=uv.y, r=(.07+.52*pow(y,1.4))*(1.-lage*.17)*(1.+.09*sin(uv.x*12.566+y*9.-zeit*4.)); float a=uv.x*6.2832;
          vec3 p=vec3(cos(a)*r+sin(zeit*1.3+y*4.)*.09*y,.16+y*1.65,sin(a)*r+cos(zeit*1.1+y*3.5)*.09*y); vec3 n=normalize(normalMatrix*vec3(cos(a),.3,sin(a))); vS=abs(n.z); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
        fragmentShader: `uniform float zeit,lage; varying vec2 vU; varying float vS; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p,float w){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,w),b=mod(i.x+1.,w);return mix(mix(h(vec2(a,i.y)),h(vec2(b,i.y)),f.x),mix(h(vec2(a,i.y+1.)),h(vec2(b,i.y+1.)),f.x),f.y);}
          void main(){ vec2 u=vec2(vU.x+zeit*(.55+lage*.13)+vU.y*1.5,vU.y); float a=n(vec2(u.x*7.,u.y*26.-zeit*.7),7.)*.6+n(vec2(u.x*19.,u.y*58.),19.)*.4;
          float d=smoothstep(.34,.74,a)*(.35+.65*vS)*smoothstep(0.,.05,vU.y)*smoothstep(1.,.72,vU.y); vec3 f=mix(vec3(.4,.19,.06),vec3(1.,.74,.38),a*1.1); gl_FragColor=vec4(f,d*.85);
          #include <colorspace_fragment>
        }`
      });
      const k = new T.Mesh(einmal("wirbel", () => new T.PlaneGeometry(1, 1, 48, 24)), m); k.frustumCulled = false; k.renderOrder = 4; g.add(k); lagen.push(m);
    }
    g.userData.bewegen = t => { for (const m of lagen) m.uniforms.zeit.value = t; };
  }
  return g;
}

/* ---------- Was fest im Lager steht ---------- */
export function kamelBauen(wer) {
  const p = PALETTE[wer].slice(); p[4] = wer ? ["#1F1715", 0, .8] : ["#BFA988", 0, .8];
  const m = new T.Mesh(einmal("kam" + wer, () => faerben(lager.kamel, p)), stoffe.leben); m.castShadow = m.receiveShadow = true; return m;
}

const TUCH = [["#0F6A70", "#F2E6CC"], ["#7B2A4E", "#E9D3AE"]];
export function zeltBauen(wer) {
  return einmal("zelt" + wer, () => {
    const n = 96, m = 22, p = [], c = [], idx = [], [f1, f2] = TUCH[wer].map(f => new T.Color(f)), gold = new T.Color(GOLD[0]), acht = 8;
    const punkt = (i, j) => { // Dach j 0..14, Volant 15..16, Wand 17..22
      const a = i / n * PI * 2, u = i / n * acht % 1, sack = sin(u * PI), falt = sin(a * 48) * .008;
      let r, y;
      if (j <= 14) { const t = j / 14; r = 1.12 * t; y = 1.86 - .92 * Math.pow(t, .62) - .07 * sack * sin(t * PI) * t; r *= 1 - .035 * sack * t; }
      else if (j <= 16) { const t = (j - 14) / 2; r = 1.12 * (1 - .035 * sack) + .012 + falt; y = .94 - .15 * t * (.62 + .38 * abs(sin(u * PI * 3))); }
      else { const t = (j - 17) / 5; r = .985 - .02 * sack + .02 * sin(a * 40) * (1 - t * .3) + falt; y = .9 * (1 - t) + .02 * t; }
      return [cos(a) * r, y, sin(a) * r];
    };
    const teil = (von, bis, offen) => {
      const start = p.length / 3;
      for (let j = von; j <= bis; j++) for (let i = 0; i <= n; i++) {
        const q = punkt(i, j); if (offen) { const w = Math.abs(((i / n * PI * 2 - PI / 2) + PI * 3) % (2 * PI) - PI), z = klemm((w - .02) / .5), t = (j - von) / (bis - von); if (w < .55) { const v = .2 + (.55 - .2) * z, s = (i / n * PI * 2 - PI / 2) < 0 ? -1 : 1, a = PI / 2 + s * (v + .1 * sin(t * 2.4)); q[0] = cos(a) * .99; q[2] = sin(a) * .99 + .03 * sin(z * 20); } }
        p.push(...q); let f = Math.floor(i / n * 16) % 2 ? f1 : f2;
        if (von === 14 && j === 16 || j === 14 && von === 0) f = gold; const d = von === 17 ? .72 + .25 * (1 - (j - 17) / 5) + .12 * sin(i / n * PI * 80) : von === 0 ? .8 + .2 * j / 14 : 1; c.push(f.r * d, f.g * d, f.b * d);
      }
      for (let j = 0; j < bis - von; j++) for (let i = 0; i < n; i++) { const a = start + j * (n + 1) + i, b = a + n + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    };
    teil(0, 14); teil(14, 16); teil(17, 22, true);
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("color", new T.Float32BufferAttribute(c, 3)); g.setIndex(idx); g.computeVertexNormals();
    const s = []; for (let i = 0; i < p.length / 3; i++) s.push(0, .85); g.setAttribute("stoff", new T.Float32BufferAttribute(s, 2));
    const gr = new T.Group(); const z = new T.Mesh(g, einmal("zeltStoff", () => schnitzStoff({ side: T.DoubleSide, koernung: .006 }))); z.castShadow = z.receiveShadow = true; gr.add(z);
    const t = [[new T.SphereGeometry(.07, 16, 12), GOLD[0], 1, .25, [0, 1.93, 0]], [new T.ConeGeometry(.035, .16, 10), GOLD[0], 1, .25, [0, 2.05, 0]]];
    for (let i = 0; i < 8; i++) { const a = i * PI / 4; t.push([new T.SphereGeometry(.035, 10, 8), GOLD[0], 1, .3, [cos(a) * 1.13, .95, sin(a) * 1.13]], [new T.CylinderGeometry(.006, .006, 1.0, 5), "#CDAE78", 0, .9, [cos(a) * 1.3, .48, sin(a) * 1.3], [sin(a) * -.36, 0, cos(a) * .36].map((v, k) => k === 0 ? -sin(a) * .36 : k === 2 ? cos(a) * .36 : 0)]); }
    netzTeil(gr, buendel(t), stoffe.fest); return gr;
  });
}

// Palme: Stamm mit Ringen, Wedel aus einzelnen Blättchen
export function palmenBauen(laubStoff, plaetze) {
  const g = new T.Group(), st = [], laub = [], ln = [], lc = [], lr = [], ls = []; let s = 5; const z = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (const [px, pz, h, neig] of plaetze) {
    const bx = t => px + neig * t * t, by = t => h * t, tief = 26, rund = 9, p = [];
    const ring = j => { const t = j / tief, r = (.085 - .035 * t) * (j % 2 ? 1.18 : .86) * (1 + .6 * Math.max(0, .08 - t) * 6); return Array.from({ length: rund + 1 }, (_, i) => { const a = i / rund * PI * 2; return [bx(t) + cos(a) * r, by(t) + (j % 2 ? .012 : 0), pz + sin(a) * r]; }); };
    for (let j = 0; j < tief; j++) { const a = ring(j), b = ring(j + 1); for (let i = 0; i < rund; i++) p.push(...a[i], ...b[i], ...a[i + 1], ...a[i + 1], ...b[i], ...b[i + 1]); }
    const geo = new T.BufferGeometry(); geo.setAttribute("position", new T.Float32BufferAttribute(p, 3)); geo.computeVertexNormals(); st.push([geo, "#8A6238", 0, .9]);
    for (let i = 0; i < 7; i++) st.push([new T.SphereGeometry(.035, 8, 6), "#A4561F", 0, .5, [px + neig + (z() - .5) * .16, h - .08 - z() * .1, pz + (z() - .5) * .16]]);
    const wedel = 15;
    for (let w = 0; w < wedel; w++) {
      const a = w / wedel * PI * 2 * 1.0 + z() * .3, hoch = w % 3 === 0 ? 1.0 : w % 3 === 1 ? .55 : .12, l = .74 + z() * .2, ca = cos(a), sa = sin(a), f = new T.Color("#5E8A34").offsetHSL((z() - .5) * .04, 0, (z() - .5) * .08);
      const pkt = t => { const r = l * (t * .95), y = hoch * .55 * t - (.62 + hoch * .25) * t * t; return [r, y]; };
      const N = 20; let vor = pkt(0);
      for (let i = 1; i <= N; i++) {
        const t = i / N, q = pkt(t), len = .25 * sin(PI * Math.pow(t, .65) * .93 + .12) + .02;
        for (const v of [-1, 1]) {
          const spitz = [q[0] + len * .55, q[1] - len * .32, v * len * .86], basis = [[vor[0], vor[1], 0], [q[0] + .008, q[1], 0], spitz], mitte = [(vor[0] + spitz[0]) / 2 + .015, (vor[1] + spitz[1]) / 2 + .018, v * len * .46];
          for (const d of [[basis[0], mitte, basis[1]], [mitte, spitz, basis[1]]]) for (const e of d) {
            laub.push(px + neig + e[0] * ca - e[2] * sa, h + e[1] + .03, pz + e[0] * sa + e[2] * ca); ln.push(-e[2] * sa * .9 * v * v, 1, e[2] * ca * .9); const d2 = .55 + .45 * t; lc.push(f.r * d2, f.g * d2, f.b * d2); lr.push(e[0], w + px); ls.push(0, .62);
          }
        }
        vor = q;
      }
    }
  }
  netzTeil(g, buendel(st), stoffe.fest);
  const lg = new T.BufferGeometry(); for (const [n, a, k] of [["position", laub, 3], ["normal", ln, 3], ["color", lc, 3], ["stoff", ls, 2], ["wedel", lr, 2]]) lg.setAttribute(n, new T.Float32BufferAttribute(a, k));
  netzTeil(g, lg, laubStoff); return g;
}

const krug = (f, g2) => { const p = [[0, 0], [.09, 0], [.1, .02], [.2, .14], [.225, .25], [.19, .36], [.1, .43], [.085, .48], [.125, .52], [.12, .535], [.075, .5], [.07, .44]].map(a => new T.Vector2(...a)), k = new T.SplineCurve(p).getPoints(40);
  const t = [[new T.LatheGeometry(k, 28), f, 0, .42]]; for (const [y, r] of [[.17, .215], [.31, .213]]) t.push([new T.TorusGeometry(r, .008, 6, 32), g2, 1, .3, [0, y, 0], [PI / 2, 0, 0]]);
  for (const v of [-1, 1]) t.push([new T.TorusGeometry(.075, .015, 7, 14, PI * 1.05), f, 0, .45, [v * .13, .42, 0], [0, 0, v > 0 ? -1.35 : PI - .2 - 1.6]]); return t; };
export function wareBauen(i, wer) {
  const art = i % 5, G = GOLD[0];
  const geo = einmal("ware" + art + wer, () => {
    if (art === 0) { // Truhe
      const t = [[new T.BoxGeometry(.5, .24, .32), "#6E4022", 0, .6, [0, .13, 0]], [new T.CylinderGeometry(.16, .16, .5, 20, 1, false, 0, PI), "#7D4B28", 0, .6, [0, .25, 0], [PI / 2, 0, PI / 2]]];
      for (const x of [-.2, 0, .2]) t.push([new T.BoxGeometry(.035, .25, .335), G, 1, .32, [x, .13, 0]], [new T.CylinderGeometry(.168, .168, .035, 20, 1, false, 0, PI), G, 1, .32, [x, .25, 0], [PI / 2, 0, PI / 2]]);
      t.push([new T.BoxGeometry(.52, .025, .34), G, 1, .32, [0, .25, 0]], [new T.BoxGeometry(.08, .1, .03), G, 1, .25, [0, .22, .17]], [new T.SphereGeometry(.016, 8, 6), "#241A16", 0, .5, [0, .215, .187]]); return buendel(t);
    }
    if (art === 1) return buendel(krug(wer ? "#7C4630" : "#B8572F", G));
    if (art === 2 || art === 4) { const p = PALETTE[wer].slice(); p[0] = ["#C9A56E", 0, .95]; p[1] = art === 2 ? ["#D9861A", 0, .9] : ["#A8281E", 0, .9]; return faerben(lager.sack, p); }
    const t = []; [[0, .1, -.11, "#9C2B2E"], [0, .1, .11, "#1E5C74"], [0, .285, 0, "#C98A2B"]].forEach(([x, y, z, f]) => { // Teppichrollen
      t.push([new T.CylinderGeometry(.1, .1, .56, 22), f, 0, .95, [x, y, z], [0, 0, PI / 2]]); for (const e of [-.2, .2]) t.push([new T.CylinderGeometry(.103, .103, .02, 22), "#F2E0B8", 0, .9, [x + e, y, z], [0, 0, PI / 2]], [new T.CylinderGeometry(.1025, .1025, .012, 22), G, .8, .4, [x + e * .8, y, z], [0, 0, PI / 2]]);
      for (const e of [-.283, .283]) for (let r = .025; r < .1; r += .024) t.push([new T.TorusGeometry(r, .006, 4, 18), r % .048 < .024 ? "#F2E0B8" : "#5A2A1A", 0, .95, [x + e, y, z], [0, PI / 2, 0]]);
    }); return buendel(t);
  });
  const m = new T.Mesh(geo, stoffe.fest); m.castShadow = m.receiveShadow = true; const g = new T.Group(); g.add(m); m.rotation.y = art === 0 || art === 3 ? sin(i * 7) * .16 : i * 1.7; return g;
}

/* ---------- Messinglaterne mit Sternmuster ---------- */
export function laterne() {
  return einmal("lat", () => {
    const c = document.createElement("canvas"); c.width = 512; c.height = 256; const x = c.getContext("2d"); x.fillStyle = "#000"; x.fillRect(0, 0, 512, 256);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { const a = i * 64 + 32, b = j * 64 + 32; x.fillStyle = "#FFB347"; x.beginPath(); for (let k = 0; k < 16; k++) { const w = k * PI / 8, r = k % 2 ? 15 : 25; x.lineTo(a + sin(w) * r, b + cos(w) * r); } x.fill(); x.fillStyle = "#FF8A24"; x.fillRect(a + 27, b + 27, 10, 10); }
    const leucht = new T.CanvasTexture(c); leucht.colorSpace = T.SRGBColorSpace;
    const mat = new T.MeshStandardMaterial({ color: "#B07A2C", metalness: 1, roughness: .32, emissiveMap: leucht, emissive: "#FFB35C", emissiveIntensity: 3.2 });
    const g = new T.Group(), prof = [[.12, 0], [.2, .08], [.235, .2], [.215, .33], [.14, .42]].map(a => new T.Vector2(...a));
    const k = new T.Mesh(new T.LatheGeometry(new T.SplineCurve(prof).getPoints(18), 32), mat); k.position.y = .14; g.add(k);
    const t = [[new T.CylinderGeometry(.13, .19, .06, 8), GOLD[0], 1, .3, [0, .03, 0]], [new T.CylinderGeometry(.1, .13, .08, 16), GOLD[0], 1, .3, [0, .1, 0]], [new T.TorusGeometry(.142, .018, 8, 28), GOLD[0], 1, .25, [0, .56, 0], [PI / 2, 0, 0]], [new T.TorusGeometry(.125, .016, 8, 28), GOLD[0], 1, .25, [0, .14, 0], [PI / 2, 0, 0]],
      [new T.LatheGeometry(new T.SplineCurve([[.15, 0], [.13, .07], [.05, .15], [.02, .22]].map(a => new T.Vector2(...a))).getPoints(14), 24), GOLD[0], 1, .28, [0, .57, 0]], [new T.SphereGeometry(.03, 12, 10), GOLD[0], 1, .25, [0, .81, 0]], [new T.TorusGeometry(.05, .009, 6, 20), GOLD[0], 1, .25, [0, .88, 0]]];
    const n = new T.Mesh(buendel(t), stoffe.fest); n.castShadow = true; g.add(n); return g;
  }).clone();
}

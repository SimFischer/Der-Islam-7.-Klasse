// Das Kamel: geschnitzt wie die Figuren, dazu ein Gerüst aus Knochen, damit es laufen, kauen und sich umsehen kann.
// x zeigt nach vorn, y nach oben. Alle Maße gelten für ein Tier, das ungefähr 1,5 hoch ist.
import * as T from "../vendor/three/three.module.min.js";
import { sin, cos, abs, min, max, hypot, PI, klemm, stufe, mix, kugel, ell, kap, kasten, eins, ohne, wahl, beginn, dazu, rauschen, faerben, schnitzStoff, buendel } from "./formen.js";

/* Stoffe: 0 Fell, 1 Decke, 2 Gold, 3 Kissen, 4 Wolle, 5 Leder, 6 Holz, 7 Tasche, 8 Teppichrolle, 9 Quaste, 10 dunkel */
const GOLD = ["#E8B04A", 1, .28];
const FARBEN = [
  [["#CDA068", 0, .92], ["#0F6A70", 0, .86], GOLD, ["#8E3A24", 0, .7], ["#9C6B3C", 0, .96], ["#6B3420", 0, .5], ["#7E4E2A", 0, .6], ["#A33424", 0, .86], ["#D59A34", 0, .9], ["#B8332A", 0, .85], ["#2A1A12", 0, .5]],
  [["#6A452C", 0, .92], ["#7B2A4E", 0, .86], GOLD, ["#3D2A58", 0, .7], ["#3A2417", 0, .96], ["#4A2418", 0, .5], ["#54331D", 0, .6], ["#4B2A62", 0, .86], ["#C4622E", 0, .9], ["#E0A03A", 0, .85], ["#140C08", 0, .5]]
];
const HELL = ["#F3DFB6", "#A67A52"], TIEF = ["#8A5A30", "#2A180E"];

/* ---------- Rumpf, Hals, Beine, Sattel ---------- */
const hoecker = (x, y, z) => eins(ell(x, y, z, -.06, 1.19, 0, .25, .19, .12), ell(x, y, z, -.09, 1.34, 0, .11, .1, .066), .1);
function rumpf(x, y, z) {
  const s = abs(z);
  let k = ell(x, y, z, .14, .95, 0, .36, .235, .185);
  k = eins(k, ell(x, y, z, -.22, .985, 0, .32, .185, .16), .12); k = eins(k, ell(x, y, z, -.44, 1, 0, .17, .175, .135), .1); k = eins(k, ell(x, y, z, .37, .96, 0, .15, .22, .145), .1);
  k = eins(k, hoecker(x, y, z), .12); k = eins(k, ell(x, y, s, .345, .87, .1, .1, .18, .062), .05); return eins(k, ell(x, y, s, -.43, .88, .095, .135, .2, .072), .05);
}
const schnitt = (x, y) => (x - .975) * .2 + (y - 1.25) * .98;   // Hier sitzen Hals und Kopf aneinander, darüber liegt das Halsband
function hals(x, y, z) {
  let h = eins(kap(x, y, z, .44, .95, 0, .7, .835, 0, .15, .108), kap(x, y, z, .7, .835, 0, .87, .945, 0, .108, .09), .09);
  h = eins(h, kap(x, y, z, .87, .945, 0, .96, 1.16, 0, .09, .076), .08); return eins(h, kap(x, y, z, .96, 1.16, 0, 1.005, 1.38, 0, .076, .064), .06);
}
function vorderbein(x, y, s) {
  let b = kap(x, y, s, .35, .84, .11, .336, .49, .106, .084, .049); b = eins(b, ell(x, y, s, .34, .46, .105, .05, .058, .047), .03);
  b = eins(b, kap(x, y, s, .334, .45, .105, .33, .12, .105, .037, .03), .025); return fuss(b, x, y, s, .33);
}
function hinterbein(x, y, s) {
  let b = kap(x, y, s, -.42, .82, .1, -.365, .62, .108, .1, .06); b = eins(b, kap(x, y, s, -.365, .62, .108, -.46, .43, .105, .058, .041), .05); b = eins(b, ell(x, y, s, -.468, .425, .105, .044, .05, .038), .025);
  b = eins(b, kap(x, y, s, -.462, .41, .105, -.435, .12, .105, .036, .03), .025); return fuss(b, x, y, s, -.435);
}
// Schwielenfuß mit zwei Zehen, unten flach
function fuss(b, x, y, s, fx) {
  b = eins(b, kugel(x, y, s, fx, .115, .105, .037), .02); let f = eins(ell(x, y, s, fx + .025, .045, .132, .078, .043, .036), ell(x, y, s, fx + .025, .045, .079, .078, .043, .036), .014);
  return eins(b, max(f, -y), .035);
}
export function kamelLeib(x, y, z) {
  beginn(); const s = abs(z), t = rumpf(x, y, z), strich = rauschen(x * 30, y * 13, z * 30) - .5, wolle = rauschen(x * 19, y * 15, z * 19) - .5;
  let k = eins(t, max(hals(x, y, z), schnitt(x, y)), .1);
  // Mähne unter dem Hals
  const maehne = eins(kap(x, y, z, .56, .74, 0, .82, .81, 0, .05, .055), kap(x, y, z, .82, .81, 0, 1.0, 1.05, 0, .055, .03), .06); k = eins(k, max(maehne + .05 * wolle, schnitt(x, y)), .06);
  k = eins(k, vorderbein(x, y, s), .06); k = eins(k, hinterbein(x, y, s), .06); k = eins(k, kap(x, y, z, -.565, 1.05, 0, -.635, .76, 0, .026, .016), .03);
  const zottig = stufe(1.2, 1.36, y) * stufe(.3, .1, abs(x + .08)) + stufe(.5, .62, x) * stufe(1.0, .85, y) * .7;
  dazu((k + .007 * strich + .02 * wolle * zottig) * .92, 0); dazu((ell(x, y, z, -.645, .7, 0, .026, .085, .026) + .012 * sin(z * 190 + y * 20) * .5) * .85, 4);
  for (const [fx] of [[.33], [-.435]]) for (const a of [.079, .132]) dazu(ell(x, y, s, fx + .098, .04, a, .012, .013, .018), 10);
  if (x > -.6 && x < .5 && y > .58) {
    // Decke: folgt dem Rücken, hängt an den Seiten gerade herunter
    const falte = stufe(.95, .68, y) * .007 * sin(x * 46), d = rumpf(x, max(y, .94), z) - .02 - falte, lx = abs(x + .05) - .3, ly = .69 + .012 * abs(sin(x * 34)) - y;
    const oben = y - 1.2; dazu(max(abs(d) - .011, lx, ly, oben) * .9, max(lx, ly) > -.014 ? 2 : 1);
    // Kissen um den Höcker, Holzsattel mit Goldknäufen
    dazu((max(abs(rumpf(x, y, z) - .045) - .03, abs(y - 1.17 - .3 * (x + .06) ** 2) - .05, abs(x + .06) - .27) - .008) * .85 + .005 * sin(x * 70), 3);
    for (const [ax, w] of [[.15, .05], [-.27, -.05]]) {
      const bock = eins(kap(x, y, s, ax, 1.12, .19, ax + w * .5, 1.36, .055, .019, .017), kap(x, y, z, ax + w * .5, 1.36, 0, ax + w * 1.6, 1.53, 0, .024, .015), .035);
      dazu(bock, 6); dazu(kugel(x, y, z, ax + w * 1.6, 1.545, 0, .026), 2); dazu(kap(x, y, s, ax, 1.115, .195, ax, 1.09, .2, .026), 2);
    }
    dazu(kap(x, y, s, -.31, 1.145, .185, .2, 1.145, .185, .014), 6);
    // Satteltaschen mit Klappe und Schnalle
    const tasche = kasten(x, y, s, -.06, .915, .262, .15, .115, .05, .045) - .008 * sin(x * 20 + 1.5); dazu(tasche * .9, 7);
    dazu(max(abs(tasche - .006) - .006, .945 - y) * .9, 5); dazu(max(abs(tasche - .008) - .006, abs(y - .948) - .009) * .9, 2); dazu(kasten(x, y, s, -.06, .925, .325, .018, .026, .01, .004), 2);
    for (const v of [-.15, .03]) dazu(kap(x, y, s, v, 1.14, .188, v, 1.0, .235, .011), 5);
    // Teppichrolle hinter dem Sattel
    const q = hypot(x + .375, y - 1.195), rolle = max(q - .06 + .003 * sin(z * 150), s - .2); dazu(rolle * .9, 8); dazu(max(abs(q - .061) - .006, abs(s - .13) - .012), 5); dazu(max(abs(((q * 90) % 1.6) - .8) * .011 - .003, abs(s - .2) - .004, q - .058), 5);
    // Schweif- und Bauchgurt
    dazu(max(abs(t - .008) - .007, abs(x - .235) - .014, y - .96) * .9, 5);
  }
  // Brustgeschirr und Halsband folgen dem Hals
  if (x > .35) {
    const b = (x - .555) * .94 - (y - .885) * .34; dazu(max(abs(k - .008) - .009, abs(b) - .03, .7 - y) * .9, abs(b) > .02 ? 2 : 9); if (abs(b) < .06) dazu(ell(x, y, z, .625, .735, 0, .035, .04, .03), 2);
    const h = schnitt(x, y); dazu(max(abs(hals(x, y, z) - .01) - .012, abs(h) - .024) * .9, abs(h) > .013 ? 2 : 5);
  }
}

/* ---------- Kopf ---------- */
const AUGE = [1.083, 1.447, .05];
export function kamelKopf(x, y, z) {
  beginn(); const s = abs(z), strich = rauschen(x * 52, y * 30, z * 52) - .5;
  let k = ell(x, y, z, 1.03, 1.43, 0, .1, .078, .066); k = eins(k, kap(x, y, z, 1.07, 1.425, 0, 1.235, 1.374, 0, .06, .042), .04); k = eins(k, ell(x, y, z, 1.256, 1.368, 0, .042, .037, .04), .025);
  k = eins(k, ell(x, y, s, 1.268, 1.338, .013, .036, .031, .024), .016);
  const kiefer = eins(kap(x, y, z, 1.04, 1.378, 0, 1.232, 1.302, 0, .044, .025), ell(x, y, z, 1.24, 1.298, 0, .036, .022, .028), .02); k = eins(k, kiefer, .009);
  k = eins(k, ell(x, y, s, 1.045, 1.395, .036, .055, .045, .028), .03); k = eins(k, kap(x, y, s, 1.045, 1.486, .044, 1.115, 1.476, .044, .015, .011), .022);
  k = ohne(k, ell(x, y, s, AUGE[0], AUGE[1], .07, .031, .023, .018), .014); k = ohne(k, kap(x, y, s, 1.258, 1.392, .034, 1.283, 1.368, .02, .0085), .009); k = ohne(k, kap(x, y, z, 1.29, 1.355, 0, 1.312, 1.32, 0, .004), .008);
  k = eins(k, kap(x, y, s, 1.052, 1.462, .062, 1.112, 1.459, .06, .008, .006), .008); k = eins(k, kap(x, y, s, 1.058, 1.43, .063, 1.108, 1.431, .06, .006, .005), .008);
  const schaedel = k;
  // Ohren
  let o = kap(x, y, s, .992, 1.485, .046, .95, 1.548, .072, .02, .007); o = ohne(o, kap(x, y, s, .995, 1.505, .062, .958, 1.548, .084, .011, .004), .008); k = eins(k, o, .014);
  k = eins(k, max(kap(x, y, z, .96, 1.16, 0, 1.005, 1.38, 0, .076, .064), -schnitt(x, y) - .012), .04); k = eins(k, max(kap(x, y, z, 1.02, 1.2, 0, 1.03, 1.34, 0, .032, .025) + .02 * strich, -schnitt(x, y)), .04);
  dazu((k + .004 * strich) * .92, 0);
  dazu((ell(x, y, z, .985, 1.505, 0, .055, .03, .042) + .014 * strich + .004 * sin(z * 220)) * .8, 4);
  dazu(kap(x, y, s, 1.058, 1.466, .07, 1.112, 1.464, .067, .0034, .0024), 10); for (let i = 0; i < 4; i++) dazu(kap(x, y, s, 1.064 + i * .014, 1.466, .069, 1.07 + i * .017, 1.477, .088, .0032, .0016), 10);
  // Halfter: Nasenband, Backenriemen, Stirnband
  const b1 = (x - 1.165) * .95 - (y - 1.38) * .3, b2 = (x - 1.0) * .8 + (y - 1.41) * .16, haut = abs(schaedel - .006) - .006;
  dazu(max(haut, abs(b1) - .013) * .9, abs(b1) > .0075 ? 2 : 9); dazu(max(haut, abs(b2) - .011, 1.36 - y) * .9, 9);
  const b3 = (y - 1.408) + (x - 1.08) * .22; dazu(max(haut, abs(b3) - .009, .99 - x, x - 1.17, .02 - s) * .9, 9); dazu(ell(x, y, s, 1.168, 1.398, .06, .015, .015, .008), 2); dazu(ell(x, y, s, 1.012, 1.42, .073, .017, .017, .009), 2);
}
export const KAMELPLAN = [["kamelLeib", kamelLeib, [-.72, -.03, -.36], [1.1, 1.6, .36], .0138], ["kamelKopf", kamelKopf, [.86, 1.19, -.13], [1.34, 1.58, .13], .0066]];

/* ---------- Knochen ---------- */
// [Name, Eltern, Gelenk]
const KNOCHEN = [["leib", -1, [0, .9, 0]], ["hals", 0, [.48, .92, 0]], ["nacken", 1, [.84, .93, 0]], ["kopf", 2, [1.0, 1.38, 0]], ["maul", 3, [1.06, 1.392, 0]], ["schweif", 0, [-.565, 1.05, 0]],
  ...[[.35, .82, .336, .46, .33, 1], [.35, .82, .336, .46, .33, -1], [-.42, .84, -.465, .425, -.435, 1], [-.42, .84, -.465, .425, -.435, -1]].flatMap(([a, b, c, d, e, v], i) => [["o" + i, 0, [a, b, .105 * v]], ["u" + i, 6 + i * 3, [c, d, .105 * v]], ["f" + i, 7 + i * 3, [e, .115, .105 * v]]])];
function gewichte(x, y, z, m, i4, w4) {
  const w = [], gib = (b, g) => { if (g > .004) w.push([b, g]); }, s = abs(z);
  if (x > .44) {
    const a = stufe(.46, .66, x), b = stufe(.84, 1.1, y) * stufe(.7, .8, x), c = stufe(1.24, 1.4, y) * stufe(.85, .95, x), kinn = m === 9 || m === 2 ? 0 : stufe(.004, -.012, y - (1.386 - (x - 1.06) * .29)) * stufe(1.06, 1.11, x) * stufe(1.22, 1.26, y);
    gib(0, 1 - a); gib(1, a * (1 - b)); gib(2, a * b * (1 - c)); gib(3, a * b * c * (1 - kinn)); gib(4, a * b * c * kinn);
  } else if (x < -.54 && s < .06 && y < 1.08 && y > .55) { const a = stufe(-.55, -.6, x); gib(0, 1 - a); gib(5, a); }
  else if (y < .86 && (m === 0 || m === 10)) {
    const vorn = x > -.05, bein = (vorn ? 0 : 2) + (z < 0 ? 1 : 0), achse = vorn ? .34 : mix(-.44, -.42, stufe(.4, .8, y)), nah = y < .6 ? 1 : stufe(.24, .13, abs(x - achse)) * stufe(.0, .06, s);
    const o = stufe(.86, .66, y) * nah, u = stufe(.52, .41, y), f = stufe(.15, .09, y), b = 6 + bein * 3; gib(0, 1 - o); gib(b, o * (1 - u)); gib(b + 1, o * u * (1 - f)); gib(b + 2, o * u * f);
  } else gib(0, 1);
  w.sort((a, b) => b[1] - a[1]); let q = 0; for (let j = 0; j < 4; j++) q += w[j]?.[1] || 0; for (let j = 0; j < 4; j++) { i4.push(w[j]?.[0] || 0); w4.push((w[j]?.[1] || 0) / q); }
}

/* ---------- Schmuck, der nicht geschnitzt wird: Quasten, Glöckchen ---------- */
function schmuck(wer) {
  const t = [], P = FARBEN[wer], rot = P[9][0], gold = GOLD[0];
  const quaste = (x, y, z, g = 1, f = rot) => t.push([new T.SphereGeometry(.013 * g, 8, 6), gold, 1, .3, [x, y, z]], [new T.CylinderGeometry(.009 * g, .021 * g, .055 * g, 8), f, 0, .9, [x, y - .037 * g, z]], [new T.CylinderGeometry(.0135 * g, .0135 * g, .008 * g, 8), gold, 1, .35, [x, y - .018 * g, z]]);
  for (const v of [-1, 1]) {
    for (let i = 0; i < 9; i++) quaste(-.33 + i * .07, .688, v * (.188 - .05 * abs(i / 8 - .5) ** 2), 1, i % 2 ? "#F1D9A0" : rot);
    for (let i = 0; i < 4; i++) quaste(-.165 + i * .07, .8, v * .28, .85, i % 2 ? rot : "#F1D9A0");
    quaste(1.168, 1.392, v * .069, .85); quaste(1.012, 1.412, v * .083, 1.1);
    for (let i = 0; i < 3; i++) quaste(.53 + i * .035, .86 - i * .05, v * (.135 - i * .035), .9, i % 2 ? "#F1D9A0" : rot);
  }
  // Glocke am Halsband, goldener Stern auf der Stirn
  t.push([new T.LatheGeometry([[.036, -.012], [.03, 0], [.026, .02], [.018, .046], [.004, .05]].map(([r, h]) => new T.Vector2(r * 1.5, h * 1.5)), 18), gold, 1, .22, [1.07, 1.13, 0], [0, 0, -.1]], [new T.SphereGeometry(.015, 8, 6), gold, 1, .3, [1.07, 1.105, 0]]);
  return buendel(t);
}

/* ---------- Zusammenbau ---------- */
const PELZ = "float fe=step(.5,vArt)*step(vArt,1.5), de=step(1.5,vArt)*step(vArt,2.5), ta=step(2.5,vArt)*step(vArt,3.5);";
function stoff() {
  const m = schnitzStoff({ koernung: .0022, bewegung: "vArt=art; if(art>3.5) { float q=sin(zeit*2.1+position.x*11.+position.z*4.); transformed.x+=q*.006; transformed.z+=cos(zeit*1.7+position.x*8.)*.004; }" }), alt = m.onBeforeCompile;
  m.onBeforeCompile = s => {
    alt(s); s.vertexShader = s.vertexShader.replace("attribute vec2 stoff;", "attribute vec2 stoff; attribute float art; varying float vArt;");
    s.fragmentShader = s.fragmentShader.replace("varying vec2 vStoff;", `varying vec2 vStoff; varying float vArt; float achtstern(vec2 p){p=abs(p);return min(max(p.x,p.y),(p.x+p.y)*.7071);}`)
      .replace("float kn=rau(vOrt*34.);", `${PELZ} float kn=rau(vOrt*34.), ha=rau(vec3(vOrt.x*95.+vOrt.y*22.,vOrt.y*30.,vOrt.z*95.)); kn=mix(kn,ha*.7+rau(vec3(vOrt.x*190.,vOrt.y*62.,vOrt.z*190.))*.3,fe);
        if(de+ta>.5){ vec3 creme=vec3(.86,.72,.47), gold=vec3(.83,.5,.1), rot=vec3(.42,.045,.03); vec3 f=diffuseColor.rgb; float u=vOrt.x+.05, v=vOrt.y;
          if(ta>.5){ vec2 q=vec2(fract(u*11.+.5)-.5,fract((v-.86)*11.+.5)-.5); float r=abs(q.x)+abs(q.y); f=mix(f,creme,step(r,.46)); f=mix(f,rot*.6,step(r,.34)); f=mix(f,gold,step(r,.18)); }
          else { float unten=v-.69; vec2 q=vec2(fract(u*11.76+.5)-.5,fract((v-.86)*11.76+.5)-.5); float st=achtstern(q); f=mix(f,creme,step(st,.33)); f=mix(f,rot,step(st,.25)); f=mix(f,gold,step(st,.12));
            float zi=abs(fract(u*20.)-.5)*.045; if(unten<.105){ f=diffuseColor.rgb*.55; f=mix(f,creme,step(abs(unten-.05-zi),.006)); f=mix(f,rot*1.5,step(unten,.045+zi)*step(.02,unten)); f=mix(f,gold,step(abs(unten-.097),.006)+step(abs(unten-.017),.004)); } }
          float fa=.82+.18*sin(vOrt.x*620.)*sin((vOrt.y+vOrt.z*.6)*620.); diffuseColor.rgb=f*fa; }`)
      .replace("#include <emissivemap_fragment>", "float ri=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.6); totalEmissiveRadiance+=diffuseColor.rgb*ri*(.09+.2*ha)*fe;")
      .replace("diffuseColor.rgb*=.9+.17*kn;", "diffuseColor.rgb*=mix(.9+.17*kn,.66+.62*kn,fe);").replace(/kn\*0\.0022/, "kn*mix(.0022,.0062,fe)");
  };
  m.customProgramCacheKey = () => "kamel"; return m;
}
export const kamelStoff = stoff();
const cache = {};
function form(netze, wer) {
  if (cache[wer]) return cache[wer];
  const P = FARBEN[wer], grund = new T.Color(P[0][0]), hell = new T.Color(HELL[wer]), tief = new T.Color(TIEF[wer]), f = new T.Color(), teile = [faerben(netze[0], P), faerben(netze[1], P), schmuck(wer)];
  const ort = [], normal = [], farbe = [], st = [], art = [], idx = [], i4 = [], w4 = []; let start = 0;
  teile.forEach((g, nr) => {
    const p = g.attributes.position, n = g.attributes.normal, c = g.attributes.color, q = g.attributes.stoff, netz = netze[nr];
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), m = netz ? netz.stoff[i] : 9; ort.push(x, y, z); normal.push(n.getX(i), n.getY(i), n.getZ(i)); st.push(q.getX(i), q.getY(i)); art.push(!netz ? 4 : m === 0 || m === 4 ? 1 : m === 1 ? 2 : m === 7 ? 3 : 0);
      if (netz && m === 0) {
        // Fell: Rücken, Hals unten und Stirn dunkler, Bauch, Maul und Beine innen heller
        const ao = netz.ao[i], d = klemm(stufe(1.15, 1.42, y) * stufe(.3, .05, abs(x + .08)) * .75 + stufe(.62, .5, y) * stufe(.3, .5, y) * .5 + stufe(.5, .7, x) * stufe(.9, .76, y) * .6 + stufe(1.46, 1.52, y) * stufe(.9, .98, x) * .5 + stufe(1.262, 1.3, x) * .35 + stufe(.1, .02, y) * .4);
        const h = klemm(stufe(.86, .74, y) * stufe(.3, .1, abs(x)) * .9 + stufe(1.14, 1.24, x) * .5 + stufe(.42, .2, y) * .35 + stufe(1.0, 1.06, x) * stufe(1.42, 1.36, y) * .4 + stufe(-.3, -.5, n.getY(i)) * .25), v = rauschen(x * 6, y * 6, z * 6);
        f.copy(grund).lerp(tief, d * .8).lerp(hell, h * .7).multiplyScalar(ao * (.86 + .28 * v)); farbe.push(f.r, f.g, f.b);
      } else { const heller = netz && m === 2 ? (.55 + .45 * netz.ao[i]) / max(.12, netz.ao[i]) : 1; farbe.push(c.getX(i) * heller, c.getY(i) * heller, c.getZ(i) * heller); }
      gewichte(x, y, z, netz ? m : 9, i4, w4);
    }
    if (g.index) for (const v of g.index.array) idx.push(v + start); else for (let i = 0; i < p.count; i++) idx.push(start + i); start += p.count;
  });
  const g = new T.BufferGeometry(); for (const [n, a, k] of [["position", ort, 3], ["normal", normal, 3], ["color", farbe, 3], ["stoff", st, 2], ["art", art, 1], ["skinWeight", w4, 4]]) g.setAttribute(n, new T.Float32BufferAttribute(a, k));
  g.setAttribute("skinIndex", new T.Uint8BufferAttribute(i4, 4)); g.setIndex(new T.Uint32BufferAttribute(idx, 1)); g.computeBoundingBox(); g.computeBoundingSphere(); return cache[wer] = g;
}
const augeGeo = new T.SphereGeometry(.0225, 18, 14), lidGeo = new T.SphereGeometry(.0243, 18, 8, 0, PI * 2, 0, PI / 2), augeStoff = new T.MeshStandardMaterial({ color: "#1B0E07", roughness: .06, metalness: .1, emissive: "#1A0C04" });
const lidStoff = [0, 1].map(w => new T.MeshStandardMaterial({ color: w ? "#4A2E1C" : "#A87B4B", roughness: .9 }));

export function kamelAusNetz(netze, wer) {
  const geo = form(netze, wer), m = new T.SkinnedMesh(geo, kamelStoff), k = [], ruhe = KNOCHEN.map(([, , p]) => p);
  KNOCHEN.forEach(([name, eltern, p], i) => { const b = k[i] = new T.Bone(); b.name = name; const e = eltern < 0 ? [0, 0, 0] : ruhe[eltern]; b.position.set(p[0] - e[0], p[1] - e[1], p[2] - e[2]); if (eltern >= 0) k[eltern].add(b); });
  m.add(k[0]); m.updateMatrixWorld(true); m.bind(new T.Skeleton(k)); m.castShadow = m.receiveShadow = true; m.frustumCulled = false;
  m.computeBoundingBox = () => { m.boundingBox = geo.boundingBox.clone(); }; m.computeBoundingSphere = () => { m.boundingSphere = geo.boundingSphere.clone(); };
  const lider = [-1, 1].map(v => { const a = new T.Mesh(augeGeo, augeStoff), l = new T.Mesh(lidGeo, lidStoff[wer]); for (const o of [a, l]) { o.position.set(AUGE[0] - 1.0, AUGE[1] - 1.38, v * AUGE[2]); k[3].add(o); } return l; });
  const [leib, hal, nacken, kopf, maul, schweif] = k, bein = i => [k[6 + i * 3], k[7 + i * 3], k[8 + i * 3]], eigen = wer * 3.7;
  // weg: zurückgelegte Strecke, gang: 0 steht bis 1 läuft, dreh und nick: wohin es schaut
  const tier = m.userData.tier = { weg: 0, gang: 0, dreh: 0, nick: 0, kaut: 1,
    bild(t) {
      const { gang: g, dreh, nick } = tier, p = tier.weg / 1.18 * PI * 2; t += eigen;
      // Passgang: Beide Beine einer Seite schwingen zusammen, das Tier wiegt sich
      for (let i = 0; i < 4; i++) {
        const [o, u, f] = bein(i), hinten = i > 1, q = p + (i % 2 ? PI : 0) + (hinten ? .5 : 0), s = sin(q), hub = max(0, cos(q)) ** 1.4 * g;
        o.rotation.z = (s * (hinten ? .3 : .36) + (hinten ? .02 : .1) * hub) * g; u.rotation.z = (hinten ? .5 : -.85) * hub; f.rotation.z = -o.rotation.z - u.rotation.z - (hinten ? .25 : .1) * hub + .1 * s * g;
      }
      const atem = sin(t * 1.5) * (1 - g * .7), schau = sin(t * .31) * .5 + sin(t * .73 + 1) * .3;
      leib.position.y = .9 + g * (abs(sin(p)) * .028 - .02) + atem * .003; leib.rotation.set(sin(p) * .045 * g, sin(p) * .02 * g, sin(p * 2 + .6) * .018 * g); leib.scale.set(1, 1 + atem * .006, 1 + atem * .012);
      hal.rotation.set(0, dreh * .42 + schau * .1 * (1 - g), sin(p * 2 + 1.2) * .06 * g + nick * .35 + sin(t * .5) * .025); nacken.rotation.set(0, dreh * .4 + schau * .12, -sin(p * 2 + 1.6) * .05 * g + nick * .3); kopf.rotation.set(sin(t * .43) * .05, dreh * .35 + schau * .14, -hal.rotation.z - nacken.rotation.z * .8 + nick * .75 + sin(t * .9) * .02);
      const kau = (sin(t * .17 + eigen) > -.35 ? 1 : 0) * tier.kaut; maul.rotation.set(0, sin(t * 5.2) * .09 * kau, -max(0, sin(t * 10.4)) * .1 * kau);
      schweif.rotation.set(sin(t * 1.9) * .22 + sin(t * .37) * .15, 0, -.06 - .14 * abs(sin(t * .8)) - .1 * g);
      const z = (t * .23) % 1, blinzel = z < .03 ? sin(z / .03 * PI) : 0; for (const [i, l] of lider.entries()) l.rotation.set((i ? 1 : -1) * mix(-.85, .5, blinzel), 0, -.1);
    } };
  tier.bild(0); return m;
}

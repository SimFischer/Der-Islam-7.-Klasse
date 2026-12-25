/* Oberflächen und Licht der Kirche. Alle Bilder werden beim Start gemalt.
   Die Sonne scheint durch die Fenster auf der rechten Seite: Für jeden Punkt wird
   geprüft, durch welches Stück Glas das Licht kommt, daher die Farben am Boden. */
import * as T from "./vendor/three/three.module.min.js";

const PI2 = Math.PI * 2;
let same = 41;
const z = () => (same = (same * 16807) % 2147483647) / 2147483647;
export const SONNE = new T.Vector3(1, .74, .27).normalize();       // dorthin schaut man zur Sonne
export const FENSTER = [-4.5, -8.5, -12.5];

/* ---------- Malen ---------- */
export function leinwand(b, h, malen) { const c = document.createElement("canvas"); c.width = b; c.height = h; malen(c.getContext("2d"), b, h); return c; }
export function bild(c, { farbe = true, wiederholen = true } = {}) {
  const t = new T.CanvasTexture(c); if (farbe) t.colorSpace = T.SRGBColorSpace;
  if (wiederholen) t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t;
}
/* Weiches Rauschen, das sich nahtlos wiederholt */
export function rauschen(n) { const w = Float32Array.from({ length: n * n }, z); return (x, y) => { x = ((x % n) + n) % n; y = ((y % n) + n) % n; const i = x | 0, j = y | 0, u = x - i, v = y - j, a = (i + 1) % n, b = (j + 1) % n, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v); return (w[j * n + i] * (1 - s) + w[j * n + a] * s) * (1 - t) + (w[b * n + i] * (1 - s) + w[b * n + a] * s) * t; }; }
/* Legt feines Korn über ein Bild: f(x, y) liefert einen Faktor um 1 */
export function koernen(c, b, h, f) { const d = c.getImageData(0, 0, b, h), a = d.data; for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < b; x++, i += 4) { const k = f(x / b, y / h); a[i] *= k; a[i + 1] *= k; a[i + 2] *= k; } c.putImageData(d, 0, 0); }

const grau = v => `rgb(${v},${v},${v})`;
/* Moschee und Kirche teilen sich diese Bilder, jedes wird nur einmal gemalt. */
const merken = f => { const m = {}; return h => m[h ? 1 : 0] ||= f(h); };
const holz = merken(holzMalen), platten = merken(plattenMalen), ziegel = merken(ziegelMalen), putz = merken(putzMalen);
export { holz, platten, ziegel, putz };
function holzMalen(hoehe) {
  same = 77; const r1 = rauschen(8), r2 = rauschen(64), r3 = rauschen(128);
  return leinwand(512, 512, (c, b, h) => { c.fillStyle = "#fff"; c.fillRect(0, 0, b, h);
    koernen(c, b, h, (x, y) => { const w = r1(x * 8, y * 8) * .9, ring = Math.sin((y * 26 + w * 5) * PI2) * .5 + .5, faser = r2(x * 64, y * 64) * .15 + r3(0, y * 128) * .5 + r2(0, y * 64) * .35; return hoehe ? .55 + ring * .12 + faser * .33 : .66 + ring * .13 + faser * .24; }); });
}
function plattenMalen(hoehe) {
  same = 913; const r = rauschen(16), f = rauschen(128);
  return leinwand(1024, 1024, (c, b, h) => {
    c.fillStyle = hoehe ? grau(70) : "#7d6a53"; c.fillRect(0, 0, b, h); const reihe = h / 5;
    for (let j = 0; j < 5; j++) { let x = -(j * 137 % 230); const start = x; const br = [250, 190, 280, 205, 99]; for (let i = 0; i < 5; i++) { const w = br[(i + j) % 5], t = z(); for (const d of [0, b]) {
      c.fillStyle = hoehe ? grau(196 + t * 26) : `hsl(${32 + t * 8},${26 + t * 14}%,${66 + (t * 7919 % 1) * 13}%)`; c.beginPath(); c.roundRect ? c.roundRect(x + d + 4, j * reihe + 4, w - 8, reihe - 8, 7) : c.rect(x + d + 4, j * reihe + 4, w - 8, reihe - 8); c.fill(); } x += w; } }
    koernen(c, b, h, (x, y) => .84 + r(x * 16, y * 16) * .13 + f(x * 128, y * 128) * .13); });
}
function ziegelMalen(hoehe) {
  same = 501; const f = rauschen(128), r = rauschen(24);
  return leinwand(512, 512, (c, b, h) => {
    c.fillStyle = hoehe ? grau(90) : "#cdb79c"; c.fillRect(0, 0, b, h); const rh = h / 16, w = b / 4;
    for (let j = 0; j < 16; j++) for (let i = 0; i < 4; i++) { const t = z(), x = i * w + (j % 2 ? w / 2 : 0); for (const d of [0, -b]) { c.fillStyle = hoehe ? grau(195 + t * 45) : `hsl(${12 + t * 8},${44 + (t * 97 % 1) * 14}%,${39 + (t * 31 % 1) * 13}%)`; c.beginPath(); c.roundRect ? c.roundRect(x + d + 2.5, j * rh + 2.5, w - 5, rh - 5, 4) : c.rect(x + d + 2.5, j * rh + 2.5, w - 5, rh - 5); c.fill(); } }
    koernen(c, b, h, (x, y) => .78 + r(x * 24, y * 24) * .2 + f(x * 128, y * 128) * .18); });
}
function putzMalen(hoehe) { same = 33; const r = rauschen(8), f = rauschen(64), g = rauschen(128); return leinwand(512, 512, (c, b, h) => { c.fillStyle = "#fff"; c.fillRect(0, 0, b, h); koernen(c, b, h, (x, y) => hoehe ? .4 + r(x * 8, y * 8) * .25 + f(x * 64, y * 64) * .2 + g(x * 128, y * 128) * .15 : .95 + r(x * 8, y * 8) * .025 + g(x * 128, y * 128) * .025); }); }
const gewebe = () => leinwand(64, 64, (c, b) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { c.fillStyle = grau((x + y) % 2 ? 215 : 130); c.fillRect(x * 4, y * 4, 4, 4); } });
const geflecht = hoehe => leinwand(256, 256, (c, b) => { c.fillStyle = hoehe ? grau(40) : "#5d3c1c"; c.fillRect(0, 0, b, b); for (let y = 0; y < 8; y++) for (let x = 0; x < 9; x++) { const X = x * 32 - (y % 2 ? 16 : 0), g = c.createLinearGradient(X, 0, X + 32, 0); g.addColorStop(0, hoehe ? grau(60) : "#8a5f2e"); g.addColorStop(.5, hoehe ? grau(240) : "#dcb272"); g.addColorStop(1, hoehe ? grau(60) : "#8a5f2e"); c.fillStyle = g; c.fillRect(X + 1, y * 32 + 3, 30, 26); } });

/* ---------- Bleiglas ---------- */
function bogenPfad(c, b, h, kaempfer) { const k = h * (1 - kaempfer), m = k * (1 - .66); c.beginPath(); c.moveTo(0, h); c.lineTo(0, k); c.quadraticCurveTo(0, m, b / 2, 0); c.quadraticCurveTo(b, m, b, k); c.lineTo(b, h); c.closePath(); }
const BLEI = "#26221f";
function glas(c, pfad, farbe, blei = 5) { pfad(); c.fillStyle = farbe; c.fill(); c.lineWidth = blei; c.strokeStyle = BLEI; c.stroke(); }
const vieleck = (c, ...p) => () => { c.beginPath(); p.forEach(q => c.lineTo(...q)); c.closePath(); };
const kreis = (c, x, y, r) => () => { c.beginPath(); c.arc(x, y, r, 0, PI2); };
const HELL = ["#f7e7b4", "#f3d98f", "#e6ecd0", "#cfe3dc", "#f9efcf", "#f0cf86"], BUNT = ["#c2412f", "#1f6f86", "#e2a02c", "#2d7d5a", "#7b3f86", "#1c4f7a"];

/* Drei Fenster nebeneinander, in der Mitte ein Zeichen: Fisch, Ähre, Taube */
function seitenfenster() {
  return leinwand(1152, 896, (c, b, h) => {
    same = 1207; c.fillStyle = "#000"; c.fillRect(0, 0, b, h); c.lineJoin = c.lineCap = "round"; const B = 384;
    for (let n = 0; n < 3; n++) {
      c.save(); c.translate(n * B, 0); bogenPfad(c, B, h, .6); c.clip();
      for (let y = -1; y < 15; y++) for (let x = -1; x < 6; x++) { const X = x * 76 + (y % 2 ? 38 : 0) + 4, Y = y * 64; glas(c, vieleck(c, [X, Y], [X + 38, Y + 64], [X, Y + 128], [X - 38, Y + 64]), HELL[Math.floor(z() * 6)], 4); }
      /* Rand aus kleinen Scheiben, er folgt dem Bogen */
      c.lineWidth = 92; c.strokeStyle = BLEI; bogenPfad(c, B, h, .6); c.stroke();
      BUNT.forEach((f, i) => { c.lineWidth = 78; c.strokeStyle = f; c.lineCap = "butt"; c.setLineDash([42, 6 * 48 - 42]); c.lineDashOffset = -i * 48; bogenPfad(c, B, h, .6); c.stroke(); }); c.setLineDash([]); c.lineCap = "round";
      const x = B / 2, y = 430, R = 118;
      glas(c, kreis(c, x, y, R + 26), ["#e2a02c", "#c2412f", "#e2a02c"][n], 7);
      for (let i = 0; i < 16; i++) { const w = i * PI2 / 16; c.beginPath(); c.moveTo(x + R * Math.cos(w), y + R * Math.sin(w)); c.lineTo(x + (R + 26) * Math.cos(w), y + (R + 26) * Math.sin(w)); c.lineWidth = 4; c.stroke(); }
      glas(c, kreis(c, x, y, R), ["#1c4f7a", "#2b6f8c", "#24618a"][n], 7);
      if (n === 0) { glas(c, () => { c.beginPath(); c.moveTo(x - 88, y); c.quadraticCurveTo(x - 20, y - 74, x + 48, y); c.quadraticCurveTo(x - 20, y + 74, x - 88, y); c.closePath(); }, "#f3d98f"); glas(c, vieleck(c, [x + 46, y], [x + 92, y - 44], [x + 80, y], [x + 92, y + 44]), "#e2a02c"); glas(c, kreis(c, x - 56, y - 8, 6), "#26221f", 1); for (const d of [-26, 4]) { c.beginPath(); c.arc(x + d - 34, y, 46, -.9, .9); c.lineWidth = 4; c.stroke(); } }
      if (n === 1) { for (const w of [-.42, 0, .42]) { c.save(); c.translate(x, y + 92); c.rotate(w); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -110); c.lineWidth = 7; c.strokeStyle = "#e2a02c"; c.stroke(); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) glas(c, () => { c.beginPath(); c.ellipse(s * 13, -88 - i * 19, 8, 15, s * .5, 0, PI2); }, i % 2 ? "#f3d98f" : "#f0bf52", 3); c.restore(); } }
      if (n === 2) { glas(c, () => { c.beginPath(); c.moveTo(x - 90, y - 34); c.quadraticCurveTo(x - 40, y - 60, x - 6, y - 12); c.quadraticCurveTo(x + 34, y - 100, x + 78, y - 78); c.quadraticCurveTo(x + 66, y - 26, x + 34, y + 14); c.quadraticCurveTo(x + 10, y + 52, x - 34, y + 36); c.lineTo(x - 62, y + 78); c.lineTo(x - 84, y + 48); c.quadraticCurveTo(x - 46, y + 10, x - 90, y - 34); c.closePath(); }, "#fbf7ea"); glas(c, () => { c.beginPath(); c.moveTo(x + 34, y + 14); c.quadraticCurveTo(x + 62, y + 2, x + 72, y + 22); c.lineTo(x + 46, y + 34); c.closePath(); }, "#fbf7ea"); glas(c, kreis(c, x + 55, y + 16, 3), "#26221f", 1); }
      c.restore();
    }
  });
}
/* Das große Fenster im Osten: die aufgehende Sonne über Wasser und Hügeln */
function ostfenster() {
  return leinwand(768, 1280, (c, b, h) => {
    same = 88; c.fillStyle = "#000"; c.fillRect(0, 0, b, h); c.lineJoin = "round"; c.save(); bogenPfad(c, b, h, .625); c.clip();
    const x = b / 2, y = 800, ringe = [170, 300, 430, 560, 700, 860, 1040], toene = [["#ffe9a0", "#ffd968"], ["#ffcf57", "#f7b53e"], ["#f39a3c", "#f7b85a"], ["#e26d3a", "#ec8a4c"], ["#c74a3c", "#d86349"], ["#6d4a86", "#8a5a94"], ["#2d5f96", "#1f4d80"]];
    for (let r = ringe.length - 1; r >= 0; r--) { const n = 14 + r * 2, aus = ringe[r], ein = r ? ringe[r - 1] : 0; for (let i = 0; i < n; i++) { const a = Math.PI + i * Math.PI / n, e = a + Math.PI / n; glas(c, () => { c.beginPath(); c.arc(x, y, aus, a, e); c.arc(x, y, ein, e, a, true); c.closePath(); }, toene[r][(i + r) % 2], 5); } }
    glas(c, kreis(c, x, y, 112), "#fff6cf", 8);
    c.fillStyle = "#3f7d4c"; c.fillRect(0, 806, b, h);
    const huegel = [["#3f7d4c", 800, 90, .9], ["#2d6a52", 860, 70, 2.2]];
    for (const [f, y0, a, p] of huegel) glas(c, () => { c.beginPath(); c.moveTo(-10, h); for (let i = -10; i <= b + 10; i += 24) c.lineTo(i, y0 + a * (1 - Math.abs(Math.sin(i / b * 3.1 + p)))); c.lineTo(b + 10, h); c.closePath(); }, f, 7);
    const wasser = ["#2f86a0", "#1f6f8c", "#58a7b4", "#1c5b7e", "#f0bf52", "#2f86a0"];
    for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const X = i * 140 - (j % 2 ? 70 : 0), Y = 960 + j * 52; glas(c, () => { c.beginPath(); c.moveTo(X, Y); c.quadraticCurveTo(X + 35, Y - 22, X + 70, Y); c.quadraticCurveTo(X + 105, Y + 22, X + 140, Y); c.lineTo(X + 140, Y + 60); c.lineTo(X, Y + 60); c.closePath(); }, Math.abs(X + 70 - x) < 90 && j < 4 ? ["#ffd968", "#f7b53e"][j % 2] : wasser[(i + j * 2) % 6 === 4 ? 0 : (i + j * 2) % 6], 5); }
    c.lineWidth = 88; c.strokeStyle = BLEI; bogenPfad(c, b, h, .625); c.stroke(); BUNT.forEach((f, i) => { c.lineWidth = 74; c.strokeStyle = f; c.setLineDash([58, 6 * 64 - 58]); c.lineDashOffset = -i * 64; bogenPfad(c, b, h, .625); c.stroke(); }); c.setLineDash([]);
    c.restore();
  });
}
/* Bestickter Behang am Altar */
function stickerei(grund, dunkel) {
  return leinwand(512, 512, (c, b, h) => {
    c.fillStyle = grund; c.fillRect(0, 0, b, h); for (let i = 0; i < 256; i++) { c.fillStyle = i % 2 ? "rgba(0,0,0,.07)" : "rgba(255,255,255,.05)"; c.fillRect(0, i * 2, b, 2); }
    c.lineCap = c.lineJoin = "round"; const gold = "#e8b95a";
    c.strokeStyle = dunkel; c.lineWidth = 34; c.strokeRect(20, -30, b - 40, h - 26); c.strokeStyle = gold; c.lineWidth = 6; c.strokeRect(38, -30, b - 76, h - 44); c.lineWidth = 3; c.strokeRect(6, -30, b - 12, h - 8);
    for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(56 + i * 50, h - 40, 6, 0, PI2); c.fillStyle = gold; c.fill(); }
    c.lineWidth = 15; c.beginPath(); c.moveTo(b / 2, 90); c.lineTo(b / 2, 390); c.moveTo(b / 2 - 92, 190); c.lineTo(b / 2 + 92, 190); c.stroke();
    c.lineWidth = 6; c.beginPath(); c.arc(b / 2, 190, 62, 0, PI2); c.stroke();
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(b / 2, 385); c.quadraticCurveTo(b / 2 + s * 100, 370, b / 2 + s * 120, 262); c.stroke(); for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(b / 2 + s * (62 + i * 18), 352 - i * 25, 14, 6, s * (-.9 - i * .15), 0, PI2); c.fillStyle = gold; c.fill(); } }
    for (let i = 0; i < 64; i++) { c.fillStyle = i % 2 ? gold : "#b98534"; c.fillRect(i * 8, h - 16, 7, 16); }
  });
}
/* Dunkle, weiche Flecken unter allem, was auf dem Boden steht. flecken: [x, z, halbe Breite, halbe Tiefe, Stärke] */
function bodenschatten(flecken) {
  const q = 40, c = leinwand(400, 720, (c, b, h) => { c.fillStyle = "#fff"; c.fillRect(0, 0, b, h);
    for (const [x, zz, hb, ht, s] of flecken) for (const [weit, a] of [[.34, .16], [.22, .2], [.11, .26], [.03, .3]]) { c.save(); c.shadowColor = `rgba(38,20,10,${a * s})`; c.shadowBlur = weit * q * 1.4; c.shadowOffsetX = 2000; c.fillStyle = "#000"; c.fillRect((x + 5 - hb) * q - 2000, (zz + 18 - ht) * q, hb * 2 * q, ht * 2 * q); c.restore(); } });
  const t = bild(c, { wiederholen: false }); t.flipY = false; return t;
}

/* ---------- Stoffe ---------- */
export function kirchenstoffe(flecken) {
  const glasBild = bild(seitenfenster(), { wiederholen: false }), schattenBild = bodenschatten(flecken);
  const gemeinsam = { glasBild: { value: glasBild }, bodenBild: { value: schattenBild }, sonne: { value: SONNE } };
  function stoff(map, hoehe, meter, mehr = {}, beule = 1) {
    /* Matte Flächen spiegeln nicht und bekommen das einfachere, schnellere Material. */
    const { roughness = .8, ...rest } = mehr, matt = roughness >= .6;
    const m = new (matt ? T.MeshLambertMaterial : T.MeshStandardMaterial)({ map: map && bild(map), bumpMap: hoehe && bild(hoehe, { farbe: false }), bumpScale: beule, vertexColors: true, ...(matt ? {} : { roughness }), ...rest });
    if (meter) m.userData.meter = meter;
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, gemeinsam);
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWelt; varying vec3 vNormW;").replace("#include <project_vertex>", "#include <project_vertex>\nvWelt=(modelMatrix*vec4(transformed,1.)).xyz; vNormW=mat3(modelMatrix)*normal;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vWelt; varying vec3 vNormW; uniform sampler2D glasBild, bodenBild; uniform vec3 sonne;
vec3 durchsGlas(vec3 p){ if(p.x>4.99) return vec3(0.); vec3 q=p+sonne*((5.-p.x)/sonne.x); float v=(q.y-1.9)/3.; if(v<0.||v>1.) return vec3(0.);
  float weich=clamp((5.-p.x)*.55,0.,4.2);
  float n=floor((-q.z-2.5)/4.); if(n<0.||n>2.) return vec3(0.); float u=(q.z+4.5+4.*n)/1.3+.5; if(u<.012||u>.988) return vec3(0.);
  vec3 g=textureLod(glasBild,vec2((n+u)/3.,v),weich).rgb; return g*smoothstep(0.,.05,v)*2.1; }
float ecke(float d){ return 1.-.36*exp(-max(d,0.)*1.9); }`)
        .replace("#include <color_fragment>", `#include <color_fragment>
{ vec3 a=abs(normalize(vNormW)); float o=mix(1.,ecke(5.-abs(vWelt.x)),1.-a.x)*mix(1.,ecke(min(-vWelt.z,18.+vWelt.z)),1.-a.z)*mix(1.,ecke(vWelt.y),1.-a.y);
  if(vNormW.y>.7&&vWelt.y<.2) o*=texture2D(bodenBild,vec2((vWelt.x+5.)/10.,(vWelt.z+18.)/18.)).r; if(vNormW.y<-.5) o*=.62; diffuseColor.rgb*=o; }`)
        .replace("#include <lights_fragment_begin>", T.ShaderChunk.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );", "getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=durchsGlas(vWelt);") + (matt ? "\nirradiance+=vec3(1.5,1.26,.98)*(.88+.12*normalize(vNormW).x);" : ""));
    };
    m.customProgramCacheKey = () => "kirche" + (matt ? "m" : "g") + (map ? 1 : 0) + (hoehe ? 1 : 0);
    return m;
  }
  const eigen = c => bild(c, { wiederholen: false });
  const st = {
    farbe: stoff(null, null, null),
    lack: stoff(null, null, null, { roughness: .3 }),
    messing: stoff(null, null, null, { metalness: 1, roughness: .28 }),
    zinn: stoff(null, null, null, { metalness: 1, roughness: .36 }),
    eisen: stoff(null, null, null, { metalness: .7, roughness: .5 }),
    holz: stoff(holz(), holz(true), [1.3, .62], { roughness: .52 }, 1.4),
    decke: stoff(holz(), holz(true), [1.3, .62], { roughness: .8 }, 1.4),
    boden: stoff(platten(), platten(true), [3.4, 3.4], { roughness: .62 }, 3.5),
    stein: stoff(putz(), putz(true), [.9, .9], { roughness: .78 }, 1.6),
    putz: stoff(putz(), putz(true), [2.2, 2.2], { roughness: .95 }, 2.2),
    backstein: stoff(ziegel(), ziegel(true), [1.05, 1.05], { roughness: .9 }, 3),
    korb: stoff(geflecht(), geflecht(true), null, { roughness: .85 }, 3),
    tuch: stoff(null, gewebe(), [.05, .05], { roughness: .95, side: T.DoubleSide }, .35),
    gruen: stoff(stickerei("#1f5d66", "#174750"), gewebe(), null, { roughness: .8, side: T.DoubleSide }, .2),
    lila: stoff(stickerei("#6b4390", "#4f2f70"), gewebe(), null, { roughness: .8, side: T.DoubleSide }, .2),
    hell: new T.MeshBasicMaterial({ vertexColors: true }),
    glas: new T.MeshBasicMaterial({ map: glasBild, vertexColors: true }),
    ostglas: new T.MeshBasicMaterial({ map: eigen(ostfenster()), vertexColors: true }),
    strahl: new T.MeshBasicMaterial({ map: eigen(leinwand(64, 128, (c, b, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#ffe2a8"); g.addColorStop(.5, "#7d6440"); g.addColorStop(1, "#000"); c.fillStyle = g; c.fillRect(0, 0, b, h); const s = c.createLinearGradient(0, 0, b, 0); s.addColorStop(0, "#000"); s.addColorStop(.3, "rgba(0,0,0,0)"); s.addColorStop(.7, "rgba(0,0,0,0)"); s.addColorStop(1, "#000"); c.fillStyle = s; c.fillRect(0, 0, b, h); })), vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, opacity: .1 }),
    linie: new T.LineBasicMaterial()
  };
  st.tuch.userData.meter = [.05, .05];
  return st;
}
/* Ein kleiner heller Raum, der sich in Messing und poliertem Holz spiegelt */
export function spiegelraum(renderer) {
  const s = new T.Scene(), teil = (f, b, h, ort, dreh = [0, 0, 0]) => { const m = new T.Mesh(new T.PlaneGeometry(b, h), new T.MeshBasicMaterial({ color: new T.Color(...f), side: T.DoubleSide })); m.position.set(...ort); m.rotation.set(...dreh); s.add(m); };
  s.background = new T.Color("#8a735a");
  teil([.5, .36, .24], 20, 20, [0, -4, 0], [-Math.PI / 2, 0, 0]); teil([.32, .22, .14], 20, 20, [0, 7, 0], [Math.PI / 2, 0, 0]);
  for (const x of [-7, 0, 7]) { teil([7, 5.8, 3.6], 2, 6, [9, 2, x], [0, Math.PI / 2, 0]); teil([3.2, 3.1, 2.6], 2, 6, [-9, 2, x], [0, Math.PI / 2, 0]); } teil([6, 4.4, 2.4], 3, 6, [0, 2, -9]);
  const p = new T.PMREMGenerator(renderer), t = p.fromScene(s, .03).texture; p.dispose(); return t;
}

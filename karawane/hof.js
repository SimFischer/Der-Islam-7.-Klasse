// Die Umgebung: Tisch, Teppich, Innenhof einer Karawanserei, Laternen, Sternenhimmel.
import * as T from "../vendor/three/three.module.min.js";
import { laterne } from "./figuren.js";
import { stufe } from "./formen.js";

const { sin, cos, PI } = Math, NACHT = new T.Color("#060C28"), NACHT2 = new T.Color("#1B2656");
let s = 17; const z = () => (s = s * 16807 % 2147483647) / 2147483647;

function flaeche(b, h, malen, wdh) {
  const c = document.createElement("canvas"); c.width = b; c.height = h; malen(c.getContext("2d"), b, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  if (wdh) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...wdh); } return t;
}
const stern = (x, a, b, r, q = .72) => { x.beginPath(); for (let i = 0; i < 16; i++) { const w = i * PI / 8, k = i % 2 ? r * q : r; x.lineTo(a + sin(w) * k, b - cos(w) * k); } x.closePath(); };
const korn = (x, b, h, n, f) => { for (let i = 0; i < n; i++) { x.fillStyle = f(z()); x.fillRect(z() * b, z() * h, 1 + z() * 2, 1 + z() * 2); } };

const holzBild = (x, b, h) => {
  x.fillStyle = "#5A2F18"; x.fillRect(0, 0, b, h);
  for (let i = 0; i < 260; i++) { const y = z() * h, d = z(); x.strokeStyle = d > .5 ? `rgba(30,12,4,${.1 + z() * .25})` : `rgba(170,98,48,${.05 + z() * .16})`; x.lineWidth = .6 + z() * 2.4; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(b * .3, y + (z() - .5) * 16, b * .6, y + (z() - .5) * 16, b, y); x.stroke(); }
};
const einlegeBild = (x, b, h) => {
  holzBild(x, b, h); x.fillStyle = "#D9A441"; x.fillRect(0, 7, b, 5); x.fillRect(0, h - 12, b, 5);
  for (let i = -1; i < 8; i++) {
    const a = (i + .5) * b / 8; x.fillStyle = "#EBD9B2"; stern(x, a, h / 2, h * .32); x.fill(); x.fillStyle = "#11585E"; stern(x, a, h / 2, h * .22); x.fill(); x.fillStyle = "#D9A441"; stern(x, a, h / 2, h * .1); x.fill();
    x.save(); x.translate(a + b / 16, h / 2); x.rotate(PI / 4); x.fillStyle = "#D9A441"; x.fillRect(-h * .12, -h * .12, h * .24, h * .24); x.fillStyle = "#7A1F24"; x.fillRect(-h * .07, -h * .07, h * .14, h * .14); x.restore();
  }
};
const teppichBild = (x, b, h) => {
  const rahmen = [["#3A0D12", 0], ["#C9A05A", 26], ["#7A1A20", 34], ["#0F3D4A", 96], ["#C9A05A", 104], ["#8E2025", 112]];
  for (const [f, r] of rahmen) { x.fillStyle = f; x.fillRect(r, r, b - 2 * r, h - 2 * r); }
  const rand = 65; for (const [x0, y0, x1, y1, n] of [[rand, rand, b - rand, rand, 26], [rand, h - rand, b - rand, h - rand, 26], [rand, rand, rand, h - rand, 20], [b - rand, rand, b - rand, h - rand, 20]]) for (let i = 0; i <= n; i++) { const a = x0 + (x1 - x0) * i / n, c = y0 + (y1 - y0) * i / n; x.fillStyle = i % 2 ? "#E3C68C" : "#1E6A72"; stern(x, a, c, 17); x.fill(); x.fillStyle = "#7A1A20"; stern(x, a, c, 8); x.fill(); }
  for (let j = 0; j < 9; j++) for (let i = 0; i < 12; i++) { const a = 170 + i * (b - 340) / 11, c = 165 + j * (h - 330) / 8; x.fillStyle = (i + j) % 2 ? "#0F3D4A" : "#5E1218"; stern(x, a, c, 40); x.fill(); x.fillStyle = "#C9A05A"; stern(x, a, c, 23); x.fill(); x.fillStyle = "#8E2025"; stern(x, a, c, 13); x.fill(); }
  for (let y = 0; y < h; y += 3) { x.fillStyle = `rgba(0,0,0,${.05 + z() * .09})`; x.fillRect(0, y, b, 1); }
  korn(x, b, h, 24000, r => r > .5 ? "rgba(255,230,190,.07)" : "rgba(0,0,0,.12)");
};
const pflasterBild = (x, b, h) => {
  x.fillStyle = "#1E1914"; x.fillRect(0, 0, b, h); const n = 6, q = b / n;
  for (let j = 0; j < n; j++) for (let i = -1; i < n; i++) { const g = 88 + z() * 34, a = i * q + (j % 2) * q / 2; x.fillStyle = `rgb(${g + 12},${g},${g - 16})`; x.beginPath(); x.roundRect(a + 4, j * q + 4, q - 8, q - 8, 7); x.fill(); if (i < 0) { x.beginPath(); x.roundRect(a + b + 4, j * q + 4, q - 8, q - 8, 7); x.fill(); } }
  korn(x, b, h, 16000, r => r > .5 ? "rgba(255,235,200,.09)" : "rgba(0,0,0,.2)");
};
const mauerBild = (x, b, h) => {
  x.fillStyle = "#4A3826"; x.fillRect(0, 0, b, h); const n = 8, q = h / n;
  for (let j = 0; j < n; j++) for (let i = -1; i < 4; i++) { const g = 150 + z() * 36, a = i * b / 4 + (j % 2) * b / 8, zeile = j % 2 ? 1 : .84; for (const v of i < 0 ? [0, b] : [0]) { x.fillStyle = `rgb(${g * zeile + 18},${g * .82 * zeile},${g * .58 * zeile})`; x.fillRect(a + v + 2, j * q + 2, b / 4 - 4, q - 4); } }
  korn(x, b, h, 14000, r => r > .5 ? "rgba(255,240,210,.1)" : "rgba(0,0,0,.16)");
};

export const gluehen = (() => { let t; return () => t ||= flaeche(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "#fff"); g.addColorStop(.22, "rgba(255,255,255,.5)"); g.addColorStop(.55, "rgba(255,255,255,.12)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }); })();
export const schein = (f, gross, hell = true) => { const m = new T.Sprite(new T.SpriteMaterial({ map: gluehen(), color: f, transparent: true, depthWrite: false, fog: false, blending: hell ? T.AdditiveBlending : T.NormalBlending })); m.scale.setScalar(gross); return m; };

// Was sich in Gold und Messing spiegelt: dunkler Himmel, warme Lichter
export function spiegelung(renderer) {
  const e = new T.Scene(), kugel = (f, i, x, y, q, a, b) => { const m = new T.Mesh(new T.SphereGeometry(1, 16, 12), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, q); m.scale.set(a, b, a); e.add(m); };
  e.background = new T.Color("#1A2340"); kugel("#FFAA50", 11, -6, 3, 3, 1.5, 1.5); kugel("#FFB868", 9, 6, 3, 2.5, 1.4, 1.4); kugel("#FFAA50", 7, -5, 3, -5, 1.2, 1.2); kugel("#FFAA50", 7, 5, 3, -5, 1.2, 1.2); kugel("#7C9BEA", 2.2, 0, 9, -4, 5, 2); kugel("#5A3216", 1, 0, -10, 0, 9, 4);
  const p = new T.PMREMGenerator(renderer), t = p.fromScene(e, .035).texture; p.dispose(); return t;
}

export function hofBauen(szene) {
  const netz = (geo, mat, x = 0, y = 0, q = 0, wirft = true) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, q); m.castShadow = wirft; m.receiveShadow = true; szene.add(m); return m; };
  const messing = new T.MeshStandardMaterial({ color: "#E0A640", metalness: 1, roughness: .3 });

  // Tisch: dunkles Holz, Rand mit Einlegearbeit
  const holz = flaeche(512, 512, holzBild, [3, 1]), holzM = new T.MeshStandardMaterial({ map: holz, bumpMap: holz, bumpScale: 1.5, roughness: .42 });
  netz(new T.BoxGeometry(14.5, .55, 11.2), holzM, 0, -.42, 0); netz(new T.BoxGeometry(13.7, .5, 10.4), holzM, 0, -.9, 0);
  const leiste = (n) => { const t = flaeche(1024, 128, einlegeBild, [n, 1]); return new T.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 1, roughness: .36, metalness: .12 }); };
  for (const v of [-1, 1]) {
    const a = netz(new T.BoxGeometry(12.6, .3, .74), [holzM, holzM, leiste(2), holzM, holzM, holzM], 0, .0, v * 5.08); a.name = "leiste";
    const b = netz(new T.BoxGeometry(9.42, .3, .74), [holzM, holzM, leiste(1.5), holzM, holzM, holzM], v * 6.67, 0, 0); b.rotation.y = PI / 2;
    netz(new T.BoxGeometry(12.6, .06, .05), messing, 0, .15, v * 4.71); netz(new T.BoxGeometry(.05, .06, 9.42), messing, v * 6.3, .15, 0);
    netz(new T.BoxGeometry(14.5, .05, .05), messing, 0, -.14, v * 5.6); netz(new T.BoxGeometry(.05, .05, 11.2), messing, v * 7.25, -.14, 0);
  }

  // Laternen auf den Ecken
  const laternen = [];
  for (const x of [-1, 1]) for (const q of [-1, 1]) {
    netz(new T.BoxGeometry(.8, .36, .8), holzM, x * 6.67, .03, q * 5.08); netz(new T.CylinderGeometry(.36, .38, .05, 8), messing, x * 6.67, .23, q * 5.08);
    const fleck = new T.Mesh(new T.PlaneGeometry(6.4, 6.4), new T.MeshBasicMaterial({ map: gluehen(), color: "#FF8126", transparent: true, depthWrite: false, fog: false, blending: T.AdditiveBlending })); fleck.rotation.x = -PI / 2; fleck.position.set(x * 6.2, .24, q * 4.6); fleck.renderOrder = 2; szene.add(fleck); laternen.push(fleck);
    const l = laterne(); l.position.set(x * 6.67, .25, q * 5.08); l.scale.setScalar(1.35); szene.add(l);
    const g = schein("#FF9A3C", 3.4); g.position.set(x * 6.67, .75, q * 5.08); szene.add(g); laternen.push(g);
  }
  const lichter = [[-6.2, 2.1, -.6], [6.2, 2.1, -.6]].map(p => { const l = new T.PointLight("#FF9440", 46, 17, 1.6); l.position.set(...p); szene.add(l); return l; });

  // Teppich und Pflaster
  const tep = flaeche(1536, 1152, teppichBild); netz(new T.PlaneGeometry(23, 17.5), new T.MeshLambertMaterial({ map: tep, color: "#B9A79A" }), 0, -2.36, 0, false).rotation.x = -PI / 2;
  const pfl = flaeche(1024, 1024, pflasterBild, [7, 7]); netz(new T.PlaneGeometry(70, 70), new T.MeshLambertMaterial({ map: pfl, bumpMap: pfl, bumpScale: 4 }), 0, -2.4, -4, false).rotation.x = -PI / 2;

  // Bogengang
  const mauer = flaeche(512, 512, mauerBild, [.22, .22]), mauerM = new T.MeshLambertMaterial({ map: mauer, bumpMap: mauer, bumpScale: 3 });
  const wand = new T.Shape(); wand.moveTo(-30, 0); wand.lineTo(30, 0); wand.lineTo(30, 8.6); wand.lineTo(-30, 8.6); wand.closePath();
  const bogen = (p, x, b, h, k) => { p.moveTo(x - b, 0); p.lineTo(x - b, h); p.bezierCurveTo(x - b, h + k * .62, x - b * .42, h + k * .84, x, h + k); p.bezierCurveTo(x + b * .42, h + k * .84, x + b, h + k * .62, x + b, h); p.lineTo(x + b, 0); p.closePath(); };
  const mitten = [-20, -15, -10, -5, 0, 5, 10, 15, 20];
  for (const m of mitten) { const p = new T.Path(); bogen(p, m, 1.75, 3.5, 2.5); wand.holes.push(p); }
  netz(new T.ExtrudeGeometry(wand, { depth: 1.1, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 2, curveSegments: 14 }), mauerM, 0, -2.4, -16, false);
  for (const m of mitten) {
    const r = new T.Shape(); bogen(r, m, 2.02, 3.5, 2.86); const i = new T.Path(); bogen(i, m, 1.78, 3.5, 2.55); r.holes.push(i);
    netz(new T.ExtrudeGeometry(r, { depth: .16, bevelEnabled: false, curveSegments: 14 }), new T.MeshLambertMaterial({ color: "#1C6C72" }), 0, -2.4, -14.86, false);
    const g = schein("#FF9A3C", 4.6); g.position.set(m, 1.9, -15.4); szene.add(g); laternen.push(g);
    const l = laterne(); l.position.set(m, 1.3, -15.4); l.scale.setScalar(1.5); szene.add(l); netz(new T.CylinderGeometry(.02, .02, 1.2, 5), messing, m, 3.1, -15.4, false);
  }
  // Blick durch die Bögen: Dünen, Palmen und eine Stadt, die mit der Tageszeit die Farbe wechseln
  const fern = (() => {
    const bild = flaeche(2048, 384, (x, b, h) => {   // rot = Dünen, grün = Licht darauf, blau = Umrisse
      x.fillStyle = "#000"; x.fillRect(0, 0, b, h); const duene = (y, a, w, f1, f2) => { const g = x.createLinearGradient(0, y - a, 0, h); g.addColorStop(0, f1); g.addColorStop(1, f2); x.fillStyle = g; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= b; i += 8) x.lineTo(i, y - a * (sin(i / b * PI * 2 * w + y) * .6 + sin(i / b * PI * 2 * (w * 2 + 1) + y * 2) * .4)); x.lineTo(b, h); x.fill(); };
      duene(225, 26, 2, "#50FF00", "#502000"); x.fillStyle = "#0000A0"; const u = 232; x.save(); x.translate(0, u * .42); x.scale(1, .58);
      for (const m of [330, 985, 1640]) { for (const [a, w, k, kuppel] of [[-120, 36, 26, 0], [-84, 46, 38, 1], [-34, 74, 46, 2], [44, 44, 32, 0], [92, 30, 40, 1]]) { x.fillRect(m + a, u - k, w, k + 110); if (kuppel) { x.beginPath(); x.arc(m + a + w / 2, u - k, w * .4, PI, 0); x.fill(); x.fillRect(m + a + w / 2 - 1, u - k - w * .4 - 9, 2, 10); } } for (const a of [-132, 28, 128]) { x.fillRect(m + a, u - 92, 9, 190); x.fillRect(m + a - 3, u - 74, 15, 5); x.beginPath(); x.moveTo(m + a - 2, u - 92); x.lineTo(m + a + 4.5, u - 110); x.lineTo(m + a + 11, u - 92); x.fill(); } } x.restore();
      duene(268, 20, 3, "#A0FF00", "#A04000"); x.strokeStyle = x.fillStyle = "#0000FF"; x.lineCap = "round"; x.save(); x.translate(0, 312 * .4); x.scale(1, .6);
      for (const [m, k] of [[90, 120], [150, 84], [610, 130], [690, 92], [1290, 118], [1350, 86], [1905, 128], [1975, 90]]) { const y = 312; x.lineWidth = 7; x.beginPath(); x.moveTo(m - 3, y + 45); x.quadraticCurveTo(m + 5, y - k * .5, m + 14, y - k); x.stroke(); for (let i = 0; i < 9; i++) { const w = PI + i * PI / 8; x.lineWidth = 5; x.beginPath(); x.moveTo(m + 14, y - k); x.quadraticCurveTo(m + 14 + cos(w) * 28, y - k + sin(w) * 34 - 5, m + 14 + cos(w) * 46, y - k + sin(w) * 20 + 16); x.stroke(); } } x.restore();
      duene(318, 12, 5, "#FFD000", "#FF3000");
    }); bild.colorSpace = T.NoColorSpace; bild.wrapS = T.RepeatWrapping;
    const m = new T.ShaderMaterial({ uniforms: { bild: { value: bild }, oben: { value: new T.Color() }, unten: { value: new T.Color() }, sand: { value: new T.Color() }, hoch: { value: 1 }, nacht: { value: 0 }, trueb: { value: 0 }, zeit: { value: 0 } }, vertexShader: "varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `uniform sampler2D bild; uniform vec3 oben,unten,sand; uniform float hoch,nacht,trueb,zeit; varying vec2 u; void main(){ vec3 b=texture2D(bild,vec2(u.x*2.+.08,u.y)).rgb; float h=clamp((u.y-.3)/.7,0.,1.); vec3 f=mix(unten,oben,pow(h,.75)); vec2 p=vec2((u.x-.5)*60.,(u.y-.2)*11.);
        float mond=step(1.05,hoch); vec2 o=vec2(mix(-5.6,5.,mond),mix(1.6,6.6,min(1.,hoch))); float d=length(p-o); float si=smoothstep(.95,.9,d)*(1.-mond*(smoothstep(.95,.9,length(p-o-vec2(.42,.16))))); vec3 sf=mix(vec3(1.,.93,.7),vec3(.95,.96,1.),mond); f+=sf*exp(-d*.6)*mix(.34,.2,mond); f=mix(f,sf*1.15,si);
        vec2 g=floor(p*2.6), q=fract(p*2.6)-.5; float r=fract(sin(dot(g,vec2(12.9,78.2)))*43758.5); f+=nacht*step(.9,r)*smoothstep(.16,.0,length(q))*(.5+.5*sin(zeit*2.+r*90.))*h;
        float du=smoothstep(.1,.32,b.r); vec3 s=mix(sand*.55,sand*1.15,b.g*.75+.1); s=mix(s*.8,unten,.42*(1.-smoothstep(.3,1.,b.r))); f=mix(f,s,du); f=mix(f,mix(sand*.13,unten,.16*(1.-b.b)),smoothstep(.3,.6,b.b)*(1.-du*.0)); f=mix(f,vec3(.62,.42,.24),trueb*.8); gl_FragColor=vec4(f*.92,1.);
        #include <colorspace_fragment>
      }` });
    const p = new T.Mesh(new T.PlaneGeometry(66, 10), m); p.position.set(0, 2.4, -21.5); szene.add(p); const v = m.uniforms;
    return { zeigen(fo, fu, fd, fs, welt, t) { v.oben.value.copy(fo); v.unten.value.copy(fu); v.sand.value.copy(fd); v.hoch.value = welt.nacht > .5 ? 1.4 : fs; v.nacht.value = Math.max(stufe(1, 1.3, fs), welt.nacht); v.oben.value.lerp(NACHT, welt.nacht); v.unten.value.lerp(NACHT2, welt.nacht); v.sand.value.lerp(NACHT, welt.nacht * .8); v.trueb.value = Math.max(welt.staub, welt.regen * .35); v.zeit.value = t; } };
  })();
  // Fries aus Kacheln über den Bögen, Wandteppiche an den Pfeilern
  const fries = flaeche(1024, 128, einlegeBild, [9, 1]); netz(new T.BoxGeometry(60, .62, .12), new T.MeshLambertMaterial({ map: fries }), 0, 4.95, -14.84, false); for (const y of [4.6, 5.3]) netz(new T.BoxGeometry(60, .06, .18), messing, 0, y, -14.84, false);
  const behang = flaeche(256, 640, (x, b, h) => { x.fillStyle = "#7A1A20"; x.fillRect(0, 0, b, h); x.strokeStyle = "#D9A441"; x.lineWidth = 8; x.strokeRect(14, 14, b - 28, h - 28); x.lineWidth = 3; x.strokeRect(30, 30, b - 60, h - 60); for (let i = 0; i < 5; i++) { const y = 100 + i * 110; x.fillStyle = i % 2 ? "#0F4C54" : "#D9A441"; stern(x, b / 2, y, 58); x.fill(); x.fillStyle = "#F0DDB4"; stern(x, b / 2, y, 36); x.fill(); x.fillStyle = "#7A1A20"; stern(x, b / 2, y, 20); x.fill(); } for (let y = 0; y < h; y += 3) { x.fillStyle = `rgba(0,0,0,${.06 + z() * .1})`; x.fillRect(0, y, b, 1); } });
  const bm = new T.MeshLambertMaterial({ map: behang }); for (let i = 0; i < 8; i++) { netz(new T.PlaneGeometry(.78, 1.95), bm, -17.5 + i * 5, 2.9, -14.7, false); netz(new T.CylinderGeometry(.045, .045, 1, 8), messing, -17.5 + i * 5, 3.9, -14.68, false).rotation.z = PI / 2; }
  for (let i = 0; i < 31; i++) { const zinne = netz(new T.BoxGeometry(1.1, .75, .8), mauerM, -30 + i * 2, 6.55, -15.4, false); zinne.name = "zinne"; }
  netz(new T.BoxGeometry(60, .22, 1.5), mauerM, 0, 5.6, -15.4, false);

  // Sterne über dem Hof
  const ort = [], hell = []; for (let i = 0; i < 700; i++) { ort.push((z() - .5) * 110, 5 + z() * 48, -44 - z() * 10); const h = .25 + Math.pow(z(), 4) * .75; hell.push(h, h * .95, h * (1 + z() * .3)); }
  const sg = new T.BufferGeometry(); sg.setAttribute("position", new T.Float32BufferAttribute(ort, 3)); sg.setAttribute("color", new T.Float32BufferAttribute(hell, 3));
  const sterne = new T.Points(sg, new T.PointsMaterial({ size: .62, map: gluehen(), vertexColors: true, transparent: true, depthWrite: false, fog: false, blending: T.AdditiveBlending })); szene.add(sterne);

  // Funken und Staub im Laternenlicht
  const fo = []; for (let i = 0; i < 90; i++) fo.push(z(), z(), z());
  const fg = new T.BufferGeometry(); fg.setAttribute("position", new T.Float32BufferAttribute(fo, 3));
  const funken = new T.Points(fg, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { zeit: { value: 0 }, mass: { value: 800 } },
    vertexShader: "uniform float zeit,mass; varying float v; void main(){ float t=fract(position.y+zeit*(.02+.03*position.x)); vec3 p=vec3((position.x-.5)*15.+sin(zeit*.4+position.z*20.)*.6,t*5.,(position.z-.5)*11.+cos(zeit*.35+position.x*20.)*.6); v=sin(t*3.14)*(.5+.5*sin(zeit*2.+position.x*40.)); vec4 m=modelViewMatrix*vec4(p,1.); gl_PointSize=mass*.055/-m.z; gl_Position=projectionMatrix*m; }",
    fragmentShader: "varying float v; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,.66,.28,smoothstep(.5,.0,d)*v*.55); }" })); funken.frustumCulled = false; szene.add(funken);

  return { fern, laternen, lichter, sterne, funken };
}

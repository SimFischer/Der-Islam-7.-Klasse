// Der Spieltisch in 3D: zwei Lager, Karten, aus denen Figuren aufsteigen, Wetter und Kamerafahrten.
import * as T from "../vendor/three/three.module.min.js";
import { RANDFARBE, kartenFlaeche } from "./kartenbild.js";
import { RAUSCH, mix, stufe, schnitzStoff } from "./formen.js";
import { figur as geschnitzt, laden, kamelBauen, zeltBauen, palmenBauen, wareBauen, stoffe, wasserStoff } from "./figuren.js";
import { ding } from "./gegenstaende.js";
import { KARTEN, rangVon } from "./karten.js";
import { GESCHNITZT, aufstieg, lichtVon, stehend, wucht } from "./effekte.js";
import { packBuehne } from "./packbuehne.js";
import { lagerSchmuck, ereignisse } from "./brett.js";
import { hofBauen, spiegelung, schein, gluehen } from "./hof.js";

const figur = (art, wer) => GESCHNITZT.includes(art) ? geschnitzt(art, wer) : ding(art, wer);
const PLATZ = 15, TEMPO = 1.35, ORT = new T.Vector3(.75, 0, .78), SERAI = new T.Vector3(2.35, 0, .82);   // so viele Waren passen aufs Bild
const sanft = t => t * t * (3 - 2 * t), federn = t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2, gleich = t => t;
const SLOT = new T.Vector3(3.6, .07, 2.35), LAGER = new T.Vector3(-.9, 0, 2.1);
const huegel = (x, z) => .035 * Math.sin(x * .9 + z * 1.3) * Math.cos(z * 1.1 - x * .4) + .16 * stufe(5.3, 6.4, Math.abs(x)) + .14 * stufe(4, 4.8, Math.abs(z));

export async function tischBauen(leinwand, { beiVerlust, zeigeLeistung, melde }) {
  await laden(melde);
  const renderer = new T.WebGLRenderer({ canvas: leinwand, antialias: true, powerPreference: "high-performance", alpha: true });
  let dichte = Math.min(devicePixelRatio || 1, 1.75), spar = 0;
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  const szene = new T.Scene(), kamera = new T.PerspectiveCamera(34, 1, .3, 120);
  szene.background = new T.Color(); szene.fog = new T.Fog("#000", 24, 62); szene.environment = spiegelung(renderer);

  /* ---------- Bewegungen ---------- */
  const laufend = new Set(), lose = new Set(); let tempo = TEMPO;
  const lauf = (dauer, tun, kurve = sanft) => new Promise(fertig => { tun(kurve(0)); laufend.add({ t: 0, dauer, tun, kurve, fertig }); });
  const warte = s => lauf(s, () => {});
  const zu = (ding, ziele, dauer, kurve) => { const von = {}; for (const k in ziele) von[k] = ding[k]; return lauf(dauer, t => { for (const k in ziele) ding[k] = mix(von[k], ziele[k], t); }, kurve); };

  /* ---------- Licht ---------- */
  const himmel = new T.HemisphereLight(), haupt = new T.DirectionalLight(), kante = new T.DirectionalLight("#7E9CFF", 1);
  haupt.position.set(-6, 10, 6.5); haupt.castShadow = true; haupt.shadow.mapSize.set(2048, 2048); kante.position.set(5, 6, -9);
  Object.assign(haupt.shadow.camera, { left: -9, right: 9, top: 8, bottom: -8, near: 1, far: 26 }); haupt.shadow.bias = -.0008; haupt.shadow.normalBias = .025; haupt.shadow.radius = 3;
  szene.add(himmel, haupt, kante);
  const F = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === "string" ? new T.Color(v) : v]));
  // Tageszeiten: Die Sonne wandert, Schatten und Farben gehen mit
  const TAG = {
    morgen: F({ grund: "#E9A98E", oben: "#FFDCCB", unten: "#8C5C46", licht: "#FFC9A2", h: 1.0, l: 3.1, k: .55, um: .5, lampe: .4, bel: 1.06, stern: .05, sx: -9, sy: 5.2, sz: 5, fo: "#7FA6D8", fu: "#FFC6A0", fd: "#C98A68", fs: .16 }),
    mittag: F({ grund: "#7FC0E0", oben: "#D6EAFF", unten: "#C0905E", licht: "#FFF3DE", h: 1.2, l: 4.1, k: .3, um: .6, lampe: .1, bel: 1.06, stern: 0, sx: -2.5, sy: 12, sz: 5, fo: "#3F8FD0", fu: "#CBE8F6", fd: "#E8BC7E", fs: .8 }),
    abendrot: F({ grund: "#C4604A", oben: "#FFB896", unten: "#6E3A34", licht: "#FF9A52", h: .95, l: 3.5, k: .7, um: .5, lampe: .65, bel: 1.06, stern: .15, sx: 9, sy: 4.4, sz: 4.4, fo: "#5A3C86", fu: "#FF9A52", fd: "#9A4C46", fs: .2 }),
    nachts: F({ grund: "#0A1230", oben: "#93A9F5", unten: "#33304E", licht: "#A9BFFF", h: .6, l: 1.5, k: 1.3, um: .42, lampe: .62, bel: 1.0, stern: 1, sx: 4, sy: 10, sz: 5.5, fo: "#0A1540", fu: "#38407E", fd: "#1C2048", fs: 1.6 }),
    abend: F({ grund: "#101A38", oben: "#8FA3E0", unten: "#5A3A20", licht: "#FFC98C", h: .6, l: 1.45, k: 1.1, um: .6, lampe: .85, bel: .96, stern: .55, sx: -6, sy: 10, sz: 6.5, fo: "#152054", fu: "#C0685C", fd: "#3A2440", fs: 1.4 })
  }, tz = { a: "abend", b: "abend", t: 1, dauer: 5, wechsel: false }, sonne = { von: new T.Vector3(), nach: new T.Vector3(), jetzt: new T.Vector3(), kraft: 1 };
  // Von morgens bis abends zieht die Sonne einmal über das Feld. Bei jedem anderen Wechsel wird es dazwischen kurz dunkel:
  // Der Schatten verblasst, die Lichtquelle wandert ungesehen weiter und der neue Schatten kommt langsam wieder.
  const sonnenstand = dt => {
    const t = tz.t * tz.t * (3 - 2 * tz.t), w = sonne.von.angleTo(sonne.nach), s = tz.wechsel ? stufe(.32, .68, tz.t) : t;
    if (w < .001) sonne.jetzt.copy(sonne.nach); else sonne.jetzt.copy(sonne.von).multiplyScalar(Math.sin((1 - s) * w) / Math.sin(w)).addScaledVector(sonne.nach, Math.sin(s * w) / Math.sin(w));
    const ziel = tz.wechsel && tz.t < 1 ? 1 - stufe(0, .28, tz.t) + stufe(.72, 1, tz.t) : 1; sonne.kraft += (ziel - sonne.kraft) * Math.min(1, dt * 7);
    haupt.position.copy(sonne.jetzt).multiplyScalar(13); haupt.shadow.intensity = sonne.kraft;
  };
  const LAGE = {
    regen: F({ grund: "#4A5566", oben: "#B4C4D8", unten: "#5A4A3C", licht: "#C6D4E6", h: 1.15, l: 1.0, k: .6, um: .55, lampe: .7, bel: 1.0, stern: 0 }),
    glut: F({ grund: "#B4622A", oben: "#FFD9A0", unten: "#C0713A", licht: "#FFD08A", h: 1.35, l: 4.6, k: .3, um: .55, lampe: .15, bel: 1.12, stern: 0 }),
    staub: F({ grund: "#6E4A26", oben: "#D9A868", unten: "#8A5A2C", licht: "#E0A45C", h: 1.1, l: 1.3, k: .2, um: .3, lampe: .8, bel: 1.0, stern: 0 }),
    nacht: F({ grund: "#050A1E", oben: "#7F98F0", unten: "#1A2244", licht: "#9DB4FF", h: .55, l: 1.25, k: 1.5, um: .45, lampe: .4, bel: 1.1, stern: 1.15 })
  };
  const welt = { nacht: 0, glut: 0, staub: 0, regen: 0 }, farbe = new T.Color();
  for (const n in TAG) TAG[n].richtung = new T.Vector3(TAG[n].sx, TAG[n].sy, TAG[n].sz).normalize();
  sonne.von.copy(TAG.abend.richtung); sonne.nach.copy(TAG.abend.richtung);
  const tagZ = k => mix(TAG[tz.a][k], TAG[tz.b][k], sanft(tz.t));
  const ferne = { fo: new T.Color(), fu: new T.Color(), fd: new T.Color() }, mischT = k => ferne[k].copy(TAG[tz.a][k]).lerp(TAG[tz.b][k], sanft(tz.t));
  const mischF = k => farbe.copy(TAG[tz.a][k]).lerp(TAG[tz.b][k], sanft(tz.t)).lerp(LAGE.regen[k], welt.regen).lerp(LAGE.glut[k], welt.glut).lerp(LAGE.staub[k], welt.staub).lerp(LAGE.nacht[k], welt.nacht);
  const mischZ = k => mix(mix(mix(mix(tagZ(k), LAGE.regen[k], welt.regen), LAGE.glut[k], welt.glut), LAGE.staub[k], welt.staub), LAGE.nacht[k], welt.nacht);
  melde("Der Hof wird geschmückt", .55); await new Promise(f => setTimeout(f, 16));
  const hof = hofBauen(szene), lampen = hof.lichter.map(l => l.intensity);

  /* ---------- Risse als Bild: r = Riss, g = Scholle ---------- */
  const rissBild = (() => {
    const b = 768, h = 288, daten = new Uint8Array(b * h * 4), p = [], X = 15, Y = 6; let s = 7; const z = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let y = -1; y <= Y; y++) for (let x = -1; x <= X; x++) p.push([(x + .1 + z() * .8) * b / X, (y + .1 + z() * .8) * h / Y, z()]);
    for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) {
      const u = x + 5 * Math.sin(y * .09) + 2.4 * Math.sin(y * .31 + x * .1), v = y + 5 * Math.sin(x * .08) + 2.4 * Math.sin(x * .27), gx = Math.floor(u / b * X) + 1, gy = Math.floor(v / h * Y) + 1; let d1 = 1e9, d2 = 1e9, f = 0;
      for (let j = Math.max(0, gy - 2); j <= Math.min(Y + 1, gy + 2); j++) for (let i = Math.max(0, gx - 2); i <= Math.min(X + 1, gx + 2); i++) { const q = p[j * (X + 2) + i], d = Math.hypot(u - q[0], v - q[1]); if (d < d1) { d2 = d1; d1 = d; f = q[2]; } else if (d < d2) d2 = d; }
      const k = (y * b + x) * 4; daten[k] = 255 * Math.max(0, 1 - (d2 - d1) / 15); daten[k + 1] = 255 * f; daten[k + 3] = 255;
    }
    const t = new T.DataTexture(daten, b, h); t.magFilter = t.minFilter = T.LinearFilter; t.needsUpdate = true; return t;
  })();

  // Feines Rauschen als Kachel: r = weich, g = mittel, b = Körner
  const kornBild = (() => {
    const n = 256, daten = new Uint8Array(n * n * 4), z = Array.from({ length: 128 * 128 }, Math.random);
    const r = (x, y, q) => { x *= q / n; y *= q / n; const i = Math.floor(x), j = Math.floor(y), u = sanft(x - i), v = sanft(y - j), h = (a, b) => z[(a % q) + (b % q) * q]; return mix(mix(h(i, j), h(i + 1, j), u), mix(h(i, j + 1), h(i + 1, j + 1), u), v); };
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const k = (y * n + x) * 4; daten[k] = 255 * r(x, y, 8); daten[k + 1] = 255 * (r(x, y, 16) * .6 + r(x, y, 32) * .4); daten[k + 2] = 255 * r(x, y, 128); daten[k + 3] = 255; }
    const t = new T.DataTexture(daten, n, n); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
  })();

  const sand = { fluss: { value: 0 }, nass: { value: 0 } };
  function sandStoff() {
    const m = new T.MeshStandardMaterial({ color: "#fff", roughness: 1 });
    const u = m.userData.uniforms = { karte: { value: rissBild }, korn: { value: kornBild }, riss: { value: 0 }, wasser: { value: 0 }, bach: { value: 0 }, gruen: { value: 0 }, zeit: { value: 0 }, fluss: sand.fluss, regennass: sand.nass, quelle: { value: new T.Vector2(SLOT.x, SLOT.z) } };
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vO,vW;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvO=position; vW=(modelMatrix*vec4(position,1.)).xyz;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vO,vW; uniform sampler2D karte,korn; uniform float riss,wasser,bach,gruen,zeit,fluss,regennass; uniform vec2 quelle; ${RAUSCH.slice(RAUSCH.indexOf("vec3 beule"))}`)
        .replace("#include <color_fragment>", `
          vec2 P=vW.xz; vec4 k1=texture2D(korn,P*.11), k2=texture2D(korn,P*.47+.3); vec4 kt=texture2D(karte,vec2(vO.x/12.6+.5,vO.z/4.75)); float mr=smoothstep(.1,.7,vO.z);
          float ds=distance(vO.xz,quelle)+kt.g*.6+k1.r*.5, nass=(1.-smoothstep(wasser-.8,wasser,ds))*mr, tr=riss*(1.-nass)*mr;
          float sk=max(tr,bach*nass*.85), ri=smoothstep(1.-sk*.4,1.-sk*.4+.14,kt.r)*step(.01,sk), wa=ri*nass;
          float gr=k1.g*.55+k2.r*.45, fein=k2.b, rip=sin((P.x*.7+P.y*2.4+k1.r*3.4)*5.2)*.5+.5;
          vec3 sand=mix(vec3(.40,.22,.09),vec3(.64,.40,.185),gr*.65+rip*.35)*(.86+.28*fein);
          vec3 lehm=mix(vec3(.50,.30,.17),vec3(.72,.50,.31),kt.g*.6+gr*.4)*(.9+.2*fein); vec3 f=mix(sand,lehm,tr);
          float halm=texture2D(korn,P*vec2(1.7,.7)).g, gras=clamp(gruen*nass*1.5-(1.-gr)*.6,0.,1.)*(1.-ri); f=mix(f,mix(vec3(.045,.13,.02),vec3(.26,.42,.08),halm),gras*.92);
          f=mix(f,vec3(.07,.026,.012),ri*(1.-nass)); float wel=sin(ds*9.-zeit*5.+gr*6.)*.5+.5; f=mix(f,mix(vec3(.012,.13,.19),vec3(.05,.36,.44),wel),wa);
          // Der Fluss in der Mitte, seine feuchten Ufer und das Grün daran
          float ufer=abs(P.y-.13*sin(P.x*.8)-.05*sin(P.x*2.3))+(k1.r-.5)*.16, br=.47*fluss, wf=smoothstep(br,br-.07,ufer)*step(.02,fluss), ab=smoothstep(br+.5,br,ufer)*fluss;
          float fle=smoothstep(.75-regennass*.6,.95-regennass*.45,gr*.7+k2.g*.3); f*=1.-.42*regennass*(1.-wa)*mix(1.,.75,fle);
          float gf=clamp(smoothstep(br+1.25,br+.05,ufer)*1.5*fluss-(1.-gr)*.75,0.,1.); f=mix(f,mix(vec3(.05,.15,.02),vec3(.3,.46,.1),halm),gf*.9); f=mix(f,vec3(.16,.085,.035),ab*(1.-gf)*.8);
          float st1=texture2D(korn,vec2(P.x*.35-zeit*.16,P.y*1.3)).g, st2=texture2D(korn,vec2(P.x*.8-zeit*.3,P.y*2.2+.4)).g, w2=st1*.6+st2*.4; vec3 fw=mix(vec3(.015,.15,.2),vec3(.08,.42,.48),smoothstep(.35,.7,w2)); fw=mix(fw,vec3(.62,.84,.86),smoothstep(br-.13,br-.03,ufer)*smoothstep(.42,.6,w2)*.85+smoothstep(.69,.76,w2)*.6); f=mix(f,fw,wf); wel=mix(wel,w2*1.5,wf); wa=max(wa,wf); gras=max(gras,gf);
          diffuseColor.rgb=f; float hoch=(rip*.05*(1.-tr)*(1.-gras)+gr*.02+fein*.006)*(1.-ri)+tr*(1.-smoothstep(.2,.95,kt.r))*.05+gras*halm*.07+wa*wel*.006;`)
        .replace("#include <roughnessmap_fragment>", "float roughnessFactor=mix(mix(.93,.55,regennass),.07,wa);")
        .replace("#include <normal_fragment_maps>", "normal=beule(normal,-vViewPosition,hoch);")
        .replace("#include <emissivemap_fragment>", "totalEmissiveRadiance+=wa*mix(vec3(.0,.045,.07),vec3(.02,.17,.2),wel);");
    };
    return m;
  }

  /* ---------- Bilder der Figuren für die Karten ---------- */
  const fotos = {}, reisebilder = {}, muster = []; let kamelFlaeche;
  function fotografieren() {
    const s = new T.Scene(), k = new T.PerspectiveCamera(26, 236 / 266, .1, 40), l = new T.DirectionalLight("#FFD3A0", 3.4), r = new T.DirectionalLight("#86A2FF", 2.4); l.position.set(-3, 5, 5); r.position.set(4, 3, -4);
    s.environment = szene.environment; s.environmentIntensity = .8; s.add(l, r, new T.HemisphereLight("#B9C6FF", "#6B4526", .8));
    renderer.setPixelRatio(1); renderer.setSize(354, 399, false); renderer.setClearColor(0, 0);
    const sicht = { duerre: [.95, 4.4], brunnen: [1.02, 5.3], sandsturm: [.95, 4.4], sternkundiger: [.93, 4.0] }, kiste = new T.Box3();
    for (const art of Object.keys(KARTEN)) {
      const f = figur(art, 0); f.userData.bewegen?.(1.4); s.add(f);
      // Unbekannte Gegenstände so weit wegrücken, dass sie gerade ins Bild passen
      if (!sicht[art]) { kiste.setFromObject(f); const h = kiste.max.y, b = Math.max(kiste.max.x - kiste.min.x, kiste.max.z - kiste.min.z); sicht[art] = [h * .5, Math.max(h * 1.3, b * 1.45) / .4617 * .97]; }
      const [y, d] = sicht[art], seite = GESCHNITZT.includes(art) ? .22 : .34;
      k.position.set(d * seite, y + d * (GESCHNITZT.includes(art) ? .2 : .32), d); k.lookAt(.03, y, 0); renderer.render(s, k);
      const c = document.createElement("canvas"); c.width = 354; c.height = 399; c.getContext("2d").drawImage(renderer.domElement, 0, 0); fotos[art] = c; s.remove(f); if (GESCHNITZT.includes(art) || art === "oase" || art === "chwarizmi") muster.push(f);
    }
    // Städte und Karawane für die Reisekarte, ohne Sockel und mit durchsichtigem Grund
    renderer.setSize(600, 440, false); k.aspect = 600 / 440; k.updateProjectionMatrix();
    for (const art of ["stadtDamaskus", "stadtKairo", "stadtBagdad", "stadtSamarkand", "stadtTimbuktu", "kamel"]) {
      const f = ding(art, 0, false), tier = art === "kamel"; s.add(f); k.position.set(tier ? .3 : .42, tier ? 1.1 : 1.4, tier ? 4.6 : 3.05); k.lookAt(0, tier ? .55 : .34, 0); renderer.render(s, k);
      const c = document.createElement("canvas"); c.width = 600; c.height = 440; c.getContext("2d").drawImage(renderer.domElement, 0, 0); if (tier) kamelFlaeche = c; reisebilder[art] = c.toDataURL("image/png"); s.remove(f);
    }
    renderer.setPixelRatio(dichte);

  }
  melde("Karten werden gemalt", .75); await new Promise(f => setTimeout(f, 16)); fotografieren();
  const bilder = {}, bildVon = art => bilder[art] ||= Object.assign(new T.CanvasTexture(kartenFlaeche(art === "rueck" ? null : art, fotos[art])), { colorSpace: T.SRGBColorSpace, anisotropy: 8 });
  const kartenGeo = new T.BoxGeometry(1.78, .045, 2.46), raender = {}, randVon = a => raender[a = rangVon(a)] ||= new T.MeshStandardMaterial({ color: RANDFARBE[a], metalness: .6, roughness: .3 }), rueckrand = new T.MeshStandardMaterial({ color: "#D9A23C", metalness: 1, roughness: .3 });
  const kartenStoff = {}, stoffVon = a => kartenStoff[a] ||= new T.MeshStandardMaterial({ map: bildVon(a), roughness: .45 });
  const karteBauen = art => { const goldrand = randVon(art), m = new T.Mesh(kartenGeo, [goldrand, goldrand, stoffVon(art), stoffVon("rueck"), goldrand, goldrand]); m.castShadow = m.receiveShadow = true; return m; };

  /* ---------- Ein Lager ---------- */
  function lagerBauen(wer) {
    const g = new T.Group(); if (wer) g.rotation.y = Math.PI; szene.add(g);
    const z = { riss: 0, wasser: 0, bach: 0, gruen: 0, braun: 0, sturm: 0, sonne: 0 };
    const boden = sandStoff(), geo = new T.PlaneGeometry(12.6, 4.71, 90, 34); geo.rotateX(-Math.PI / 2); geo.translate(0, 0, 2.355);
    const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, huegel(wer ? -p.getX(i) : p.getX(i), wer ? -p.getZ(i) : p.getZ(i))); geo.computeVertexNormals();
    // An der Mittellinie müssen beide Hälften nahtlos zusammenpassen
    for (let i = 0; i < p.count; i++) if (p.getZ(i) < .001) geo.attributes.normal.setXYZ(i, 0, 1, 0);
    const bm = new T.Mesh(geo, boden); bm.receiveShadow = true; g.add(bm);

    const zelt = zeltBauen(wer); zelt.position.set(-4.55, 0, 2.35); zelt.rotation.y = wer ? Math.PI - .35 : .35; zelt.scale.setScalar(1.12); g.add(zelt);
    const innen = schein("#FF9A3C", 1.5); innen.position.set(-4.55 + (wer ? -.2 : .2), .5, 2.35 + (wer ? -1 : 1)); g.add(innen);
    const kamel = kamelBauen(wer); kamel.position.set(-2.35, 0, 1.15); kamel.rotation.y = wer ? .3 : -.25; kamel.scale.setScalar(.98); g.add(kamel);
    const laub = schnitzStoff({ side: T.DoubleSide, uniforms: { welk: { value: 0 }, wind: { value: 0 } }, koernung: .001,
      bewegung: "transformed.y-=welk*wedel.x*wedel.x*1.15; float wi=sin(zeit*(1.3+wind*7.)+wedel.y*1.7)*(.025+wind*.09)*wedel.x; transformed.y+=wi; transformed.x+=wi*.7+wind*wedel.x*.3;" });
    const alt = laub.onBeforeCompile; laub.onBeforeCompile = s => { alt(s); s.vertexShader = s.vertexShader.replace("attribute vec2 stoff;", "attribute vec2 stoff; attribute vec2 wedel;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float welk;").replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.24,.08)*(.6+diffuseColor.g*1.6),welk);"); };
    const palmen = palmenBauen(laub, [[-5.85, .75, 1.85, .22], [5.75, 3.95, 1.7, -.25], [5.85, .85, 2.05, -.3], [-1.75, 4.4, 1.15, .18], [-5.95, 4.1, 1.5, .2]]); g.add(palmen);

    const waren = [], wareNeu = i => { const w = wareBauen(i, wer); w.position.set(-1.1 + (i % 5) * .74, 0, 1.75 + Math.floor(i / 5) * .72); w.scale.setScalar(1.12); w.userData.gross = 1.12; if (wer) w.children[0].rotation.y += Math.PI; g.add(w); return w; };

    // Sandsturm
    const n = 3600, samen = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) samen[i] = Math.random();
    const sg = new T.BufferGeometry(); sg.setAttribute("position", new T.BufferAttribute(samen, 3));
    const sand = new T.Points(sg, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { zeit: { value: 0 }, kraft: { value: 0 }, mass: { value: 1 }, licht: { value: new T.Color() } },
      vertexShader: `uniform float zeit,kraft,mass; varying float vA,vF; void main(){ float w=position.x*6.283+zeit*(1.8+position.z*2.4), r=.3+position.y*4.9; float h=pow(position.z,1.6)*3.6*kraft+.05;
        vec3 p=vec3(cos(w)*r*1.18-.8,h+sin(zeit*3.+position.x*20.)*.14*kraft,sin(w)*r*.46+2.35); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=mass*(.05+.13*position.x*position.x)*(.5+.5*kraft)/-m.z; vA=smoothstep(0.,.35,kraft)*.8; vF=position.y; }`,
      fragmentShader: `uniform vec3 licht; varying float vA,vF; void main(){ vec2 q=gl_PointCoord-.5; float d=length(vec2(q.x,(q.y+q.x*.12)*6.)); gl_FragColor=vec4(mix(vec3(.36,.18,.055),vec3(.72,.44,.17),vF)*licht,vA*smoothstep(.5,.2,d));
        #include <colorspace_fragment>
      }` }));
    sand.frustumCulled = false; sand.renderOrder = 6; sand.visible = false; g.add(sand);
    const schwaden = Array.from({ length: 10 }, (_, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: gluehen(), color: i % 2 ? "#B9803F" : "#8F5D2A", transparent: true, depthWrite: false, fog: false })); s.scale.set(7 + i % 3, 3.6 + i % 2, 1); s.renderOrder = 5; s.visible = false; g.add(s); return s; });

    // Glühende Sonne der Dürre
    const sonne = new T.Group(); sonne.position.set(LAGER.x, 3.1, LAGER.z); sonne.visible = false; g.add(sonne);
    const kern = new T.Mesh(new T.SphereGeometry(.36, 32, 24), new T.ShaderMaterial({ uniforms: { zeit: { value: 0 } }, vertexShader: "varying vec3 o; void main(){o=position*7.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `uniform float zeit; varying vec3 o; ${RAUSCH.split("vec3 beule")[0]} void main(){ float a=rau(o+vec3(0.,zeit*.8,0.))*.6+rau(o*2.3-vec3(zeit,0.,0.))*.4; gl_FragColor=vec4(mix(vec3(1.,.38,.05),vec3(1.,.95,.62),smoothstep(.25,.7,a)),1.); }` }));
    const korona = [schein("#FF7A1E", 4.2), schein("#FFC25A", 2)]; sonne.add(kern, ...korona);

    // Wassertropfen des Brunnens
    const tropfen = new T.InstancedMesh(new T.SphereGeometry(.05, 8, 6), new T.MeshStandardMaterial({ color: "#9FE3F2", emissive: "#1C7C96", emissiveIntensity: .7, roughness: .05, metalness: .1 }), 70); tropfen.visible = false; tropfen.frustumCulled = false; g.add(tropfen);
    const tr = Array.from({ length: 70 }, () => ({ w: Math.random() * 6.3, v: Math.random(), r: .45 + Math.random() * 1.1, s: .5 + Math.random() }));
    return { wer, g, z, boden, palmen, zelt, innen, kamel, laub, waren, wareNeu, sand, schwaden, sonne, kern, korona, tropfen, tr, spritzt: 0, karte: null, figur: null, ort: null, serai: null };
  }
  melde("Die Lager werden aufgebaut", .85); await new Promise(f => setTimeout(f, 16));
  const lager = [lagerBauen(0), lagerBauen(1)]; for (const l of lager) l.schmuck = lagerSchmuck(l, huegel);

  /* ---------- Sternbild am Himmel: Großer Wagen und Polarstern, Abstände wie in echt ---------- */
  const bild = new T.Group(); bild.visible = false; bild.position.set(0, 12.4, -22); szene.add(bild);
  const WAGEN = [[-3, .9], [-2, 1.1], [-1.35, .85], [-.55, .6], [-.35, -.15], [.75, -.2], [.85, .65]], POL = [1.35, 4.9], MASS = 1.75;
  const oben = [...WAGEN, POL].map(([x, y]) => new T.Vector3((y - 2.3) * MASS, -x * MASS - 1, 0));
  const sterne = oben.map((p, i) => { const g = new T.Group(); g.add(schein(i === 7 ? "#FFD98A" : "#CFDCFF", 1), schein("#FFFFFF", .35)); g.position.copy(p); bild.add(g); return g; });
  const striche = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3], [6, 7]].map(([a, b], i) => { const m = new T.Mesh(new T.PlaneGeometry(1, i === 7 ? .06 : .045), new T.MeshBasicMaterial({ color: i === 7 ? "#F4B557" : "#8FA8FF", transparent: true, opacity: .75, depthWrite: false, fog: false })); const d = oben[b].clone().sub(oben[a]); m.userData = { a: oben[a], d, l: d.length() }; m.rotation.z = Math.atan2(d.y, d.x); bild.add(m); return m; });
  const sternbild = t => {
    sterne.forEach((s, i) => s.scale.setScalar(Math.max(.001, (i === 7 ? 3.4 : 1.7) * stufe(i * .1, i * .1 + .15, t))));
    striche.forEach((m, i) => { const l = Math.max(.001, stufe(.08 + i * .1, .24 + i * .1, t)); m.scale.x = l * m.userData.l; m.position.copy(m.userData.a).addScaledVector(m.userData.d, l / 2); });
  };

  /* ---------- Kleine Effekte ---------- */
  const wolken = Array.from({ length: 12 }, () => { const s = schein("#C08A4C", 1, false); s.visible = false; szene.add(s); return s; });
  const spot = new T.PointLight("#FFD9A0", 0, 9, 1.6); szene.add(spot);
  const aufwirbeln = ort => lauf(1, t => wolken.forEach((s, i) => { const w = i * Math.PI / 6; s.visible = t < 1; s.position.set(ort.x + Math.cos(w) * (.7 + t * 1.3), ort.y + .1 + t * .35, ort.z + Math.sin(w) * (.9 + t * 1.2)); s.scale.setScalar(.6 + t * 1.3); s.material.opacity = .55 * (1 - t); }), t => 1 - (1 - t) ** 3);

  /* ---------- Kamera ---------- */
  const auge = new T.Vector3(), blick = new T.Vector3(); let pose = "ganz", posenNr = 0, frei = null;
  function posen(name) {
    const w = Math.max(1, 1.34 / kamera.aspect), v = (...a) => new T.Vector3(...a);
    if (name === "ganz") return [v(0, 10.6 * w, 1.1 + 14.4 * w), v(0, -.35, .75)];
    if (name === "himmel") return [v(0, 4.2, 12.5 * w), v(0, 8.6, -22)];
    if (name === "frei") return frei(w);
    const wer = +name.slice(-1), s = wer ? -1 : 1;
    if (name.startsWith("karte")) return [v(s * (SLOT.x - 1.5), 2.9, s * SLOT.z + 5.6 * w), v(s * (SLOT.x - .1), 1.0, s * SLOT.z)];
    return [v(wer ? .8 : -.8, 6.6 * w, s * 2 + 9.6 * w), v(wer ? .5 : -.4, .4, s * 2)];
  }
  function fahre(name, dauer = 1) {
    pose = name; const nr = ++posenNr, a = auge.clone(), b = blick.clone(), [c, d] = posen(name);
    return lauf(dauer, t => { if (nr !== posenNr) return; auge.lerpVectors(a, c, t); blick.lerpVectors(b, d, t); });
  }
  function groesse() {
    const b = leinwand.clientWidth || innerWidth, h = leinwand.clientHeight || innerHeight;
    renderer.setPixelRatio(dichte); renderer.setSize(b, h, false); kamera.aspect = b / h; kamera.updateProjectionMatrix();
    for (const l of lager) l.sand.material.uniforms.mass.value = h * dichte * 1.6; hof.funken.material.uniforms.mass.value = h * dichte * 1.6;
    posenNr++; const [a, c] = posen(pose); auge.copy(a); blick.copy(c);
  }

  const mass = () => leinwand.clientHeight * dichte * 3.2;
  const pack = packBuehne({ szene, kamera, lager, lauf, warte, fahre, freiePose: f => { frei = f; }, karteBauen, spot, aufwirbeln, mass, lose, huegel, rueckrand, dunkel: (wert, dauer) => zu(welt, { nacht: wert }, dauer) });

  const ereignisBilder = {}, welle = ereignisse({ szene, lauf, zu, warte, fahre, freiePose: f => { frei = f; }, welt, sand, huegel, reisebilder, aufwirbeln });

  /* ---------- Bild für Bild ---------- */
  const unruhe = { k: 0 }; let halt = false;   // unruhe: Laternen flackern. halt: Jemand liest, das Spiel wartet
  let zeit = 0, vorher = 0, zahl = 0, seit = 0, langsam = 0, nr = 0; const hilf = new T.Object3D();
  // Licht, Wetter und alles, was sich im Lager bewegt
  function stimmung() {
    szene.background.copy(mischF("grund")); szene.fog.color.copy(farbe); himmel.color.copy(mischF("oben")); himmel.groundColor.copy(mischF("unten")); haupt.color.copy(mischF("licht"));
    himmel.intensity = mischZ("h"); haupt.intensity = mischZ("l") * mix(.62, 1, sonne.kraft); kante.intensity = mischZ("k"); szene.environmentIntensity = mischZ("um"); renderer.toneMappingExposure = mischZ("bel");
    hof.fern.zeigen(mischT("fo"), mischT("fu"), mischT("fd"), tagZ("fs"), welt, zeit);
    const lampe = mischZ("lampe"); hof.sterne.material.opacity = Math.min(1, mischZ("stern"));
    hof.lichter.forEach((l, i) => { l.intensity = lampen[i] * lampe * (1 - unruhe.k * (.45 + .45 * Math.sin(zeit * 31 + i * 2.6) * Math.sin(zeit * 17 + i))) * (1 + .09 * Math.sin(zeit * 7.3 + i * 2) + .06 * Math.sin(zeit * 12.7 + i)); });
    hof.laternen.forEach((s, i) => { s.material.opacity = (s.isMesh ? .36 * lampe : .35 + .4 * lampe) * (1 + .1 * Math.sin(zeit * 8 + i * 1.7)); });
    hof.funken.material.uniforms.zeit.value = zeit; wasserStoff.uniforms.zeit.value = zeit;
    for (const k in stoffe) stoffe[k].userData.uniforms.zeit.value = zeit;
    for (const l of lager) {
      const z = l.z, u = l.boden.userData.uniforms;
      u.riss.value = z.riss; u.wasser.value = z.wasser; u.bach.value = z.bach; u.gruen.value = z.gruen; u.zeit.value = zeit;
      const lu = l.laub.userData.uniforms; lu.zeit.value = zeit; lu.welk.value = z.braun; lu.wind.value = z.sturm;
      l.zelt.rotation.z = Math.sin(zeit * 13) * .014 * z.sturm; l.innen.material.opacity = .8 * lampe;
      l.sand.visible = z.sturm > .01; l.sand.material.uniforms.zeit.value = zeit; l.sand.material.uniforms.kraft.value = z.sturm; l.sand.material.uniforms.licht.value.setScalar(mix(1, .35, welt.nacht));
      l.schwaden.forEach((s, i) => { s.visible = z.sturm > .02; const w = zeit * .8 + i * .63; s.position.set(Math.cos(w) * 4 - .7, .5 + (i % 4) * .5 * z.sturm, 2.35 + Math.sin(w) * 1.4); s.material.opacity = .8 * z.sturm * mix(1, .4, welt.nacht); });
      l.sonne.visible = z.sonne > .01; l.sonne.scale.setScalar(Math.max(.001, z.sonne)); l.kern.material.uniforms.zeit.value = zeit; l.korona[0].scale.setScalar(4.2 + Math.sin(zeit * 4) * .3);
      l.waren.forEach((w, i) => { w.rotation.z = z.sturm * Math.sin(zeit * 12 + i * 2) * .06; });
      l.tropfen.visible = l.spritzt > .02;
      if (l.tropfen.visible) { l.tr.forEach((t, i) => { const p = (zeit * .95 + t.v) % 1; hilf.position.set(SLOT.x + Math.cos(t.w) * t.r * p * 1.2, .75 + (5.2 * p - 5.9 * p * p) * l.spritzt, SLOT.z + Math.sin(t.w) * t.r * p * 1.2); hilf.scale.set(t.s * .8, t.s * (1 + Math.abs(.44 - p) * 1.8), t.s * .8); hilf.updateMatrix(); l.tropfen.setMatrixAt(i, hilf.matrix); }); l.tropfen.instanceMatrix.needsUpdate = true; }
      const tier = l.kamel.userData.tier, geduckt = Math.max(z.sturm * .8, z.sonne * .45); if (!pack.aktiv()) { tier.nick = mix(tier.nick, -geduckt, .06); tier.kaut = geduckt > .2 ? 0 : 1; } tier.bild(zeit);
      l.figur?.userData.bewegen?.(zeit); l.ort?.userData.bewegen?.(zeit);
    }
    for (const l of lager) l.schmuck.bild(zeit, lampe, l.z.sturm);
    welle.bild(zeit); pack.bild(zeit);
  }
  function zeichnen(jetzt) {
    requestAnimationFrame(zeichnen);
    if (document.hidden) { vorher = 0; return; }
    const echt = vorher ? (jetzt - vorher) / 1000 : 0, dt = Math.max(0, Math.min(echt, .1)); vorher = jetzt; zeit += dt; nr++;
    if (tz.t < 1) tz.t = Math.min(1, tz.t + dt / tz.dauer); sonnenstand(dt);
    if (!halt) for (const l of [...laufend]) { l.t += dt * tempo; const t = Math.min(1, l.t / l.dauer); l.tun(l.kurve(t)); if (t >= 1) { laufend.delete(l); l.fertig(); } }

    stimmung();
    kamera.position.set(auge.x + Math.sin(zeit * .21) * .12, auge.y + Math.sin(zeit * .17) * .08, auge.z); kamera.lookAt(blick);
    if (!haupt.shadow.map || (tz.t < 1 && !tz.wechsel && spar < 2) || (tz.t < 1 && nr % 2 === 0) || (spar < 2 ? nr % 2 === 0 : nr % 6 === 0)) renderer.shadowMap.needsUpdate = true;
    renderer.render(szene, kamera);

    zahl++; seit += echt;
    if (seit >= 1) {
      const fps = zahl / seit; zahl = seit = 0; zeigeLeistung(fps, dichte, renderer.info.render.triangles, spar);
      langsam = fps < 27 && zeit > 2 ? langsam + 1 : 0;
      if (langsam >= 3 && spar < 3) { spar++; langsam = 0; dichte = Math.min(dichte, [2, 1.35, 1, .8][spar]); if (spar === 2) { haupt.shadow.mapSize.set(1024, 1024); haupt.shadow.map?.dispose(); haupt.shadow.map = null; } if (spar === 3) { hof.funken.visible = false; hof.lichter.forEach(l => szene.remove(l)); himmel.intensity *= 1.2; } groesse(); }
    }
  }
  addEventListener("resize", groesse); groesse(); szene.add(...muster); welle.vorstellen(); renderer.compile(szene, kamera); szene.remove(...muster); welle.weg(); requestAnimationFrame(zeichnen);
  leinwand.addEventListener("webglcontextlost", e => { e.preventDefault(); beiVerlust(); });

  /* ---------- Was das Spiel aufruft ---------- */
  // Reiter als Schatten im Staub: das Kamel von der Seite, darauf eine Gestalt im Umhang ohne Gesicht
  const reiterBild = (() => { const b = {}; return links => b[links] ||= (() => {
    const f = document.createElement("canvas"); f.width = 600; f.height = 560; const c = f.getContext("2d"); if (links) { c.translate(600, 0); c.scale(-1, 1); }
    c.drawImage(kamelFlaeche, 0, 120); c.beginPath();
    c.moveTo(232, 262); c.bezierCurveTo(222, 228, 232, 196, 252, 176); c.bezierCurveTo(262, 166, 268, 160, 270, 152); c.bezierCurveTo(262, 128, 274, 104, 298, 102); c.bezierCurveTo(320, 102, 330, 118, 328, 134); c.bezierCurveTo(327, 146, 322, 154, 314, 160); c.bezierCurveTo(334, 170, 350, 190, 368, 212);
    c.lineTo(392, 214); c.lineTo(390, 224); c.lineTo(356, 226); c.bezierCurveTo(346, 220, 338, 214, 332, 208); c.bezierCurveTo(334, 228, 340, 246, 352, 262); c.lineTo(352, 316); c.lineTo(336, 320); c.lineTo(322, 276); c.bezierCurveTo(292, 286, 256, 282, 232, 262); c.fill();
    c.beginPath(); c.moveTo(262, 168); c.bezierCurveTo(226, 168, 196, 192, 158, 186); c.bezierCurveTo(134, 182, 116, 190, 98, 204); c.bezierCurveTo(122, 206, 132, 216, 124, 230); c.bezierCurveTo(156, 222, 172, 240, 206, 250); c.bezierCurveTo(226, 256, 240, 262, 256, 262); c.fill();
    // Die Beine verlieren sich im Staub
    const g = c.createLinearGradient(0, 340, 0, 455); g.addColorStop(0, "#26130F"); g.addColorStop(1, "rgba(80,48,28,.25)"); c.globalCompositeOperation = "source-in"; c.fillStyle = g; c.fillRect(0, 0, 600, 560);
    const t = new T.CanvasTexture(f); t.colorSpace = T.SRGBColorSpace; return t; })(); })();
  const hufGeo = new T.CircleGeometry(.07, 8); hufGeo.rotateX(-Math.PI / 2); hufGeo.scale(1.35, 1, .8);
  // Sie jagen am Lager vorbei und reißen die Beute mit. Bei Schutz drehen sie vorher um.
  async function ueberfall(ziel, beute, abwehr) {
    const l = lager[ziel], g = new T.Group(), m = l.g.localToWorld(LAGER.clone()), z0 = m.z + 1.55; szene.add(g); lose.add(g);
    const sprite = (map, farbe, ord) => { const s = new T.Sprite(new T.SpriteMaterial({ map, color: farbe, transparent: true, depthWrite: false, fog: false, opacity: 0 })); s.renderOrder = ord; g.add(s); return s; };
    const reiter = [[0, 0], [-1.7, -.28], [-2.6, .5]].map(([dx, dz], i) => ({ dx, dz, i, s: sprite(reiterBild(false), "#FFFFFF", 7) }));
    const staub = Array.from({ length: 44 }, (_, i) => ({ s: sprite(gluehen(), i % 3 ? "#B98A55" : "#8B5F34", i % 4 ? 6 : 8), a: i / 44, z: ((i * 7) % 11) / 11 - .5, w: i * 2.4 }));
    const n = 66, huf = new T.InstancedMesh(hufGeo, new T.MeshBasicMaterial({ color: "#4A2A14", transparent: true, opacity: .5, depthWrite: false }), n), h = new T.Object3D(); huf.count = 0; huf.frustumCulled = false; g.add(huf);
    const weit = abwehr ? (ziel ? -.4 : .4) - 4.1 : 10.5, spur = []; for (let i = 0; i < n; i++) { const x = mix(-8, abwehr ? weit + .8 : 8, i / n), r = reiter[i % 3]; spur.push(x); h.position.set(x, 0, z0 + r.dz + (i % 2 ? .12 : -.12)); h.position.y = huegel(h.position.x, h.position.z) + .025; h.updateMatrix(); huf.setMatrixAt(i, h.matrix); }
    const von = beute.map(w => l.g.localToWorld(w.position.clone())), p = new T.Vector3(), q = new T.Vector3();
    zu(unruhe, { k: 1 }, .5); await Promise.all([zu(welt, { nacht: .55 }, .7), fahre("lager" + ziel, .8)]);
    await lauf(abwehr ? 2.7 : 3, t => {
      const zurueck = abwehr && t > .52, x = !abwehr ? mix(-10.5, weit + 2.5, t) : zurueck ? mix(weit, -13, Math.pow((t - .52) / .48, 1.5)) : mix(-10.5, weit, 1 - Math.pow(1 - t / .52, 1.6));
      for (const r of reiter) { const rx = x + (zurueck ? -r.dx * .4 : r.dx), takt = zeit * 15 + r.i * 2; r.s.material.map = reiterBild(zurueck); r.s.position.set(rx, .86 + Math.abs(Math.sin(takt)) * .16, z0 + r.dz); r.s.scale.set(2.75, 2.57, 1); r.s.material.rotation = Math.sin(takt) * .05; r.s.material.opacity = .95 * stufe(-9.5, -7.4, rx) * (1 - stufe(7.6, 9.6, rx)); }
      for (const d of staub) { const hin = zurueck ? 1 : -1, sx = x + hin * (d.a * 5.6 - .7), auf = d.a; d.s.position.set(sx, .3 + auf * .9 + Math.sin(zeit * 3 + d.w) * .12, z0 + d.z * 2.2); d.s.scale.setScalar(2.1 + auf * 2.6); d.s.material.opacity = .85 * (1 - auf * .75) * stufe(-10.5, -8, sx) * (1 - stufe(8, 10.5, sx)); }
      if (!zurueck) huf.count = spur.filter(s => s < x - .6).length;
      for (const w of l.waren) { p.copy(w.position); l.g.localToWorld(p); w.position.y = Math.max(0, 1 - Math.abs(p.x - x) / 1.3) * (abwehr ? .06 : .3) * Math.abs(Math.sin(zeit * 19 + p.x * 3)); }
      beute.forEach((w, i) => { const s = stufe(von[i].x - .5, von[i].x + 1.1, x); q.set(x - .95 - i * .55, 1.3, z0 + .1); p.copy(von[i]).lerp(q, s); p.y += Math.sin(s * Math.PI) * .7; w.position.copy(l.g.worldToLocal(p)); w.rotation.y = s * 5; w.scale.setScalar(w.userData.gross * (1 - .35 * s) * Math.max(.001, 1 - stufe(8.2, 9.6, x))); });
    }, gleich);
    for (const w of l.waren) w.position.y = 0;
    zu(welt, { nacht: 0 }, .9); zu(unruhe, { k: 0 }, .9);
    lauf(4.5, t => { huf.material.opacity = .5 * (1 - stufe(.35, 1, t)); }, gleich).then(() => { szene.remove(g); lose.delete(g); for (const o of g.children) o.material.dispose(); huf.dispose(); });
  }
  const strahl = new T.Raycaster(), stelle = new T.Vector2(), umriss = new T.Box3(), punkt = new T.Vector3();
  const wegraeumen = async l => {
    const { karte, figur: f } = l; l.karte = l.figur = null; if (!karte) return;
    const y = f.position.y, G = f.userData.gross;
    await Promise.all([lauf(.4, t => { f.position.y = y - t * .4; f.scale.setScalar(Math.max(.001, G * (1 - t))); }), lauf(.5, t => { karte.position.y = SLOT.y + t * .5; karte.scale.setScalar(Math.max(.001, 1 - t)); })]); l.g.remove(karte, f);
  };
  async function hinueber(ziel, f) {
    const von = lager[1 - ziel].g.localToWorld(new T.Vector3(SLOT.x, 1.8, SLOT.z)), nach = lager[ziel].g.localToWorld(new T.Vector3(LAGER.x, 3.1, LAGER.z)), k = schein(f, 1.6), schweif = Array.from({ length: 7 }, (_, i) => schein(f, 1 - i * .12)); szene.add(k, ...schweif); [k, ...schweif].forEach(s => lose.add(s));
    const ort = (t, s) => { t = Math.max(0, t); s.position.lerpVectors(von, nach, t); s.position.y += Math.sin(t * Math.PI) * 1.8; };
    await lauf(.9, t => { ort(t, k); k.scale.setScalar(1.4 + t * 1.6); schweif.forEach((s, i) => { ort(t - (i + 1) * .035, s); s.material.opacity = 1 - t * .6; }); });
    szene.remove(k, ...schweif); [k, ...schweif].forEach(s => { lose.delete(s); s.material.dispose(); });
  }

  return {
    pack, anhalten(an) { halt = an; }, schnell() { tempo = 7; }, eilig: () => tempo > TEMPO, normal() { tempo = TEMPO; },
    reisebilder,
    // Welche Karte liegt unter dem Finger? Figur, Ort und Karawanserei zählen mit
    unter(x, y) {
      strahl.setFromCamera(stelle.set(x * 2 - 1, 1 - y * 2), kamera); let beste = null, nah = 1e9;
      for (const l of lager) for (const [o, art] of [[l.karte, l.karte?.userData.art], [l.figur, l.karte?.userData.art], [l.ort, l.ort?.userData.art], [l.serai, "karawanserei"]]) {
        if (!o || !art || !strahl.ray.intersectBox(umriss.setFromObject(o), punkt)) continue; const d = punkt.distanceTo(kamera.position); if (d < nah) { nah = d; beste = { wer: l.wer, art }; }
      } return beste;
    },
    kartenBild: art => kartenFlaeche(art === "rueck" ? null : art, fotos[art]).toDataURL("image/jpeg", .86),
    neu(anzahlen) {
      // Bewegungen einer abgebrochenen Partie enden hier, ihre Lichter verschwinden
      pack.weg(); welle.weg(); laufend.clear(); halt = false; unruhe.k = 0; Object.assign(tz, { a: "abend", b: "abend", t: 1, wechsel: false }); sonne.von.copy(TAG.abend.richtung); sonne.nach.copy(TAG.abend.richtung); sonne.kraft = 1; lose.forEach(o => o.parent?.remove(o)); lose.clear(); wolken.forEach(s => { s.visible = false; });
      for (const l of lager) {
        if (l.karte) l.g.remove(l.karte, l.figur); l.g.remove(...[l.ort, l.serai].filter(Boolean)); l.karte = l.figur = l.ort = l.serai = null; for (const k in l.z) l.z[k] = 0; l.spritzt = 0;
        while (l.waren.length) l.g.remove(l.waren.pop()); for (let i = 0; i < Math.min(PLATZ, anzahlen[l.wer]); i++) l.waren.push(l.wareNeu(i));
      }
      Object.assign(welt, { nacht: 0, glut: 0, staub: 0, regen: 0 }); bild.visible = false; spot.intensity = 0; pose = "ganz"; groesse();
    },

    // Die Sonne wandert weiter, das Spiel wartet nicht darauf
    // Auch mitten im Wechsel geht es genau von dort weiter, wo Licht und Schatten gerade stehen.
    tageszeit(name) {
      if (tz.b === name) return; const jetzt = {}, a = TAG[tz.a], b = TAG[tz.b], t = sanft(tz.t);
      for (const k in b) jetzt[k] = b[k].isColor ? a[k].clone().lerp(b[k], t) : typeof b[k] === "number" ? mix(a[k], b[k], t) : b[k];
      sonne.von.copy(sonne.jetzt).normalize(); sonne.nach.copy(TAG[name].richtung); const ganz = tz.t >= 1 && tz.b === "morgen" && name === "abendrot";
      TAG.jetzt = jetzt; Object.assign(tz, { a: "jetzt", b: name, t: 0, wechsel: !ganz, dauer: ganz ? 6.5 : 4.5 });
    },
    // Etwas trifft beide Karawanen. Beim Regen endet dabei jede Dürre.
    ereignis: (art, befreit = []) => welle.los(art, () => Promise.all(befreit.map(w => { const { z } = lager[w]; return Promise.all([zu(z, { sonne: 0, riss: 0, braun: 0 }, 1.6), zu(welt, { glut: 0 }, 1.2)]); }))),
    ebbe: () => welle.ebbe(),
    // Standbild eines Ereignisses für die Anleitung
    ereignisBild(art) {
      if (ereignisBilder[art]) return ereignisBilder[art]; const [a, b] = welle.stellen(art), merk = { ...welt }, tzm = { ...tz }; Object.assign(tz, { a: "morgen", b: "morgen", t: 1 }); haupt.position.copy(TAG.morgen.richtung).multiplyScalar(13); haupt.shadow.intensity = 1; if (art === "regen") welt.regen = .35; if (art === "sternschnuppen") welt.nacht = 1; if (art === "fatamorgana") welt.glut = .5;
      stimmung(); kamera.aspect = 440 / 300; kamera.updateProjectionMatrix(); kamera.position.copy(a); kamera.lookAt(b); renderer.setPixelRatio(1); renderer.setSize(440, 300, false); renderer.shadowMap.needsUpdate = true; renderer.render(szene, kamera); ereignisBilder[art] = renderer.domElement.toDataURL("image/jpeg", .86);
      welle.weg(); Object.assign(welt, merk); Object.assign(tz, tzm); groesse(); return ereignisBilder[art];
    },


    // Karte fliegt auf den Tisch, die Kamera fährt heran, die Figur steigt aus der Karte
    async karte(wer, art, lesen) {
      const l = lager[wer]; await wegraeumen(l);
      const k = karteBauen(art); k.userData.art = art; l.g.add(k); l.karte = k; const fahrt = fahre("karte" + wer, 1.25);
      await lauf(.75, t => { k.position.set(mix(0, SLOT.x, t), mix(3.4, SLOT.y, t) + Math.sin(t * Math.PI) * 1.3, mix(7, SLOT.z, t)); k.rotation.set(0, (1 - t) * .8 + (wer ? Math.PI : 0), wer ? Math.PI * (1 - stufe(.25, .85, t)) : (1 - t) * .5); });
      const mitte = l.g.localToWorld(SLOT.clone()); aufwirbeln(mitte);
      const f = stehend(art, wer), G = f.userData.gross; f.position.copy(SLOT); f.position.z -= f.userData.zurueck; if (wer) f.rotation.y = Math.PI; l.g.add(f); l.figur = f;
      aufstieg({ eltern: szene, ort: mitte, farbe: lichtVon(art), stark: Math.max(1.2, wucht(art)), lauf, mass, lose }); spot.position.set(mitte.x - 1, 2.6, mitte.z + 2.4);
      const dreh = f.rotation.y;
      await Promise.all([zu(spot, { intensity: 4 }, .8), lauf(1.05, t => { const b = G * Math.max(.001, mix(.35, 1, t)); f.scale.set(b, G * Math.max(.001, t), b); f.rotation.y = dreh + (1 - t) * 3.6; }, federn), fahrt]);
      await warte(.75); if (lesen) await lesen();
      zu(spot, { intensity: 0 }, 1); fahre("ganz", .9); await warte(.35);
    },

    async wetter(ziel, art) {
      const z = lager[ziel].z; await hinueber(ziel, art === "duerre" ? "#FFA03A" : "#D99A4E"); fahre("lager" + ziel, 1);
      if (art === "duerre") await Promise.all([zu(z, { sonne: 1 }, .8, federn), zu(welt, { glut: 1 }, 1.2), zu(z, { riss: 1, braun: 1 }, 2.1)]);
      else await Promise.all([zu(z, { sturm: 1 }, 1.8), zu(welt, { staub: 1 }, 1.6)]);
      await warte(.6); await fahre("ganz", .9);
    },

    async konter(wer, art) {
      const l = lager[wer], z = l.z;
      if (art === "sternkundiger") return this.nacht(z);
      if (art === "zelt") { fahre("lager" + wer, .9); await Promise.all([zu(z, { sturm: 0 }, 1.8), zu(welt, { staub: 0 }, 1.8)]); await warte(.3); return fahre("ganz", .8); }
      fahre("lager" + wer, 1); await zu(l, { spritzt: 1 }, .5); z.bach = 1;
      await Promise.all([zu(z, { wasser: 12 }, 2.5, gleich), zu(z, { gruen: 1 }, 1.7), warte(.9).then(() => Promise.all([zu(z, { braun: 0, sonne: 0 }, 1.5), zu(welt, { glut: 0 }, 1.5)]))]);
      z.riss = 0; await warte(.6); await Promise.all([zu(l, { spritzt: 0 }, .6), fahre("ganz", .9)]);
      zu(z, { bach: 0, gruen: 0 }, 2.3).then(() => { z.wasser = 0; });
    },

    // Die Nacht kommt, der Sand sinkt, am Himmel zeigt der Große Wagen zum Polarstern
    async nacht(z) {
      sternbild(0); bild.visible = true;
      await Promise.all([zu(welt, { nacht: 1, staub: 0 }, 1.2), z ? zu(z, { sturm: 0 }, 1.5) : null, warte(z ? .5 : .1).then(() => fahre("himmel", 1.4))]);
      await lauf(1.9, sternbild, gleich); await warte(.9);
      await Promise.all([fahre("ganz", 1.2), warte(.5).then(() => zu(welt, { nacht: 0 }, 1.1))]); bild.visible = false;
    },

    // Brunnen ohne Dürre: Das Lager wird grün
    async quelle(wer) {
      const l = lager[wer], z = l.z; fahre("lager" + wer, .9); await zu(l, { spritzt: 1 }, .4); z.bach = 1;
      await Promise.all([zu(z, { wasser: 6.5 }, 1.2), zu(z, { gruen: 1 }, 1)]);
      zu(l, { spritzt: 0 }, .5); zu(z, { bach: 0, gruen: 0 }, 2.4).then(() => { z.wasser = 0; });
    },
    // Waren kommen dazu oder verschwinden, bis so viele zu sehen sind wie im Spielstand
    async waren(wer, stand) {
      const l = lager[wer], ziel = Math.min(PLATZ, stand); if (l.waren.length === ziel) return;
      fahre("lager" + wer, .7); await warte(.25);
      if (l.waren.length > ziel) { const weg = l.waren.splice(ziel); await Promise.all(weg.map(w => lauf(.6, t => { w.position.y = t * 1.6; w.scale.setScalar(Math.max(.001, (1 - t) * w.userData.gross)); }))); weg.forEach(w => l.g.remove(w)); }
      else { const neu = []; while (l.waren.length < ziel) { const w = l.wareNeu(l.waren.length); w.scale.setScalar(.001); l.waren.push(w); neu.push(w); } await Promise.all(neu.map((w, i) => warte(i * .18 + .01).then(() => { aufwirbeln(l.g.localToWorld(w.position.clone())); return lauf(.65, t => { w.scale.setScalar(Math.max(.001, t * w.userData.gross)); w.position.y = (1 - t) * .8; }, federn); }))); }
      await warte(.3); await fahre("ganz", .7);
    },
    // Räuber jagen durch das Lager und nehmen Waren mit, danach liegt die Beute im anderen Lager
    async raub(wer, stand) {
      const d = lager[1 - wer], weg = d.waren.splice(Math.min(PLATZ, stand[1 - wer])); await ueberfall(1 - wer, weg, false);
      weg.forEach(w => d.g.remove(w)); await this.waren(wer, stand[wer]); await fahre("ganz", .6);
    },
    raubAbwehren(wer) { return Promise.all([ueberfall(wer, [], true), warte(1.6).then(() => this.schutz(wer, true))]); },
    // Ein Ort oder eine Karawanserei wächst neben dem Lager und bleibt stehen
    async bauen(wer, art) {
      const l = lager[wer], platz = art === "karawanserei" ? "serai" : "ort", o = art === "karawanserei" ? SERAI : ORT, alt = l[platz]; fahre("lager" + wer, .8);
      if (alt) await lauf(.5, t => alt.scale.setScalar(Math.max(.001, (1 - t) * alt.userData.gross))), l.g.remove(alt);
      const d = l[platz] = ding(art, wer, false); d.userData.art = art; d.userData.gross = art === "karawanserei" ? 1.05 : 1.3; d.position.copy(o); if (wer) d.rotation.y = Math.PI; d.scale.setScalar(.001); l.g.add(d); aufwirbeln(l.g.localToWorld(o.clone()));
      await lauf(1, t => { const g = d.userData.gross; d.scale.set(g * Math.max(.001, mix(.7, 1, t)), g * Math.max(.001, t), g * Math.max(.001, mix(.7, 1, t))); }, federn); await warte(.5); await fahre("ganz", .8);
    },
    async abreissen(wer, platz = "serai") { const l = lager[wer], d = l[platz]; if (!d) return; l[platz] = null; await lauf(.7, t => d.scale.setScalar(Math.max(.001, (1 - t) * d.userData.gross))); l.g.remove(d); },
    // Goldener Ring um ein Lager: Schutz bekommen oder Angriff abgewehrt
    async schutz(wer, klein) {
      const l = lager[wer], m = new T.Mesh(new T.RingGeometry(.94, 1, 72), new T.MeshBasicMaterial({ color: "#FFD07A", transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.set(klein ? .4 : LAGER.x - .6, .16, klein ? 2.45 : LAGER.z); const rx = klein ? 2.75 : 4.6, rz = klein ? 1.5 : 2.1; l.g.add(m); lose.add(m);
      fahre("lager" + wer, .7); await lauf(1.4, t => { m.scale.set(rx * (.3 + .7 * stufe(0, .5, t)), rz * (.3 + .7 * stufe(0, .5, t)), 1); m.position.y = .16 + Math.sin(t * Math.PI) * .8; m.material.opacity = Math.sin(t * Math.PI); }, gleich); l.g.remove(m); lose.delete(m); m.geometry.dispose(); m.material.dispose(); await fahre("ganz", .7);
    },

    async treffer(wer, art, stand) {
      const l = lager[wer], z = l.z; await fahre("lager" + wer, .8); const weg = l.waren.splice(Math.min(PLATZ, stand));
      if (art === "duerre") {
        await Promise.all(weg.map((w, i) => { aufwirbeln(l.g.localToWorld(w.position.clone())); return lauf(1 + i * .25, t => { const b = (1 + t * .25) * w.userData.gross; w.scale.set(b, Math.max(.001, 1 - t) * w.userData.gross, b); }); }));
        await Promise.all([zu(z, { sonne: 0, riss: 0, braun: 0 }, 1.3), zu(welt, { glut: 0 }, 1.3), fahre("ganz", 1.1)]);
      } else {
        await Promise.all(weg.map(w => { const p = w.position.clone(); return lauf(1.3, t => { w.position.set(p.x + Math.sin(t * 9) * 1.5 * t + t * 5, p.y + t * 4.5, p.z + Math.cos(t * 9) * t); w.rotation.y = t * 12; w.scale.setScalar(w.userData.gross * (1 - t * .6)); }, t => t * t); }));
        await Promise.all([zu(z, { sturm: 0 }, 1.3), zu(welt, { staub: 0 }, 1.3), fahre("ganz", 1.1)]);
      }
      weg.forEach(w => l.g.remove(w));
    },
    zustand: () => ({ sonne: [...haupt.position.toArray(), sonne.kraft], tz: tz.t, waren: lager.map(l => l.waren.length), welt: { ...welt }, z: lager.map(l => ({ ...l.z })), laufend: laufend.size, geometrien: renderer.info.memory.geometries, bilder: renderer.info.memory.textures, spar })
  };
}

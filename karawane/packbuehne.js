// Booster Packs: Das Kamel bringt ein verschnürtes Bündel. Knoten für Knoten geht es auf, fünf Karten fliegen heraus,
// landen flach im Sand, und beim Aufdecken steigt aus jeder Karte ihre Figur.
import * as T from "../vendor/three/three.module.min.js";
import { aufstieg, lichtVon, stehend, sternScheibe, wucht } from "./effekte.js";
import { mix, stufe, klemm } from "./formen.js";
import { rangVon } from "./karten.js";
import { schein } from "./hof.js";

const PI = Math.PI, federn = t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2, gleich = t => t, auslaufen = t => 1 - (1 - t) ** 3;
const PLAETZE = [[-2.35, 2.35], [0, 2.75], [2.35, 2.35], [-1.3, -.55], [1.3, -.55]].map(([x, z]) => new T.Vector3(x, .1, z));
const TUECHER = [["#7A1F2B", "#F0B541", "#F7E6C4", "#1F5D66"], ["#145A63", "#F4B557", "#FBF0DA", "#A33A24"], ["#2A3470", "#F0B541", "#E9DDF2", "#A8482A"], ["#B4561E", "#FFE1A0", "#5A1720", "#1C5E5A"]];
const HOCH = [[0, 0, 0], [.22, .62, .02], [.42, .98, .28], [.6, 1.02, .7], [.76, .74, 1.08], [.9, .21, 1.3], [.97, .16, 1.42], [1.1, .36, 1.6], [1.28, .6, 1.8], [1.4143, .7, 1.98]];
const N = 56, WEIT = 1.95;

function tuchBild([grund, gold, hell, zweit]) {
  const f = document.createElement("canvas"); f.width = f.height = 1024; const c = f.getContext("2d"); c.fillStyle = grund; c.fillRect(0, 0, 1024, 1024); c.translate(512, 512);
  const stern = (x, y, r, farbe) => { c.fillStyle = farbe; c.beginPath(); for (let i = 0; i < 16; i++) { const w = i * PI / 8, q = i % 2 ? r * .7 : r; c.lineTo(x + Math.sin(w) * q, y + Math.cos(w) * q); } c.fill(); };
  // Ringe werden am Bündel zu waagerechten Bändern, ausgebreitet zu einem Medaillon
  const ring = (r, b, farbe) => { c.strokeStyle = farbe; c.lineWidth = b; c.beginPath(); c.arc(0, 0, r * 512, 0, 7); c.stroke(); };
  stern(0, 0, 100, gold); stern(0, 0, 78, zweit); stern(0, 0, 44, hell); ring(.33, 8, gold); ring(.5, 66, zweit); ring(.43, 5, gold); ring(.57, 5, gold); ring(.62, 5, hell); ring(.74, 8, gold);
  for (let i = 0; i < 20; i++) { const w = i * PI / 10; stern(Math.cos(w) * 256, Math.sin(w) * 256, 25, i % 2 ? gold : hell); const x = Math.cos(w + .157) * 348, y = Math.sin(w + .157) * 348; c.save(); c.translate(x, y); c.rotate(w + .157); c.fillStyle = i % 2 ? hell : gold; c.beginPath(); c.moveTo(-22, 0); c.lineTo(0, -13); c.lineTo(22, 0); c.lineTo(0, 13); c.fill(); c.restore(); }
  c.strokeStyle = gold; c.lineWidth = 12; c.strokeRect(-496, -496, 992, 992); c.lineWidth = 5; c.strokeRect(-440, -440, 880, 880); for (let i = 0; i < 17; i++) for (const v of [-468, 468]) { stern(-468 + i * 58.5, v, 17, i % 2 ? gold : hell); stern(v, -468 + i * 58.5, 17, i % 2 ? gold : hell); }
  // Fäden im Gewebe
  c.globalAlpha = .035; for (let i = -512; i < 512; i += 4) { c.fillStyle = i % 8 ? "#000" : "#fff"; c.fillRect(i, -512, 2, 1024); c.fillRect(-512, i, 1024, 2); }
  const t = new T.CanvasTexture(f); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function packBuehne({ szene, kamera, lager, lauf, warte, fahre, freiePose, karteBauen, spot, aufwirbeln, mass, lose, huegel, rueckrand, dunkel }) {
  const g = new T.Group(); g.visible = false; szene.add(g);
  const bilder = [], ballen = new T.Group(), kamel = lager[0].kamel, daheim = { p: kamel.position.clone(), r: kamel.rotation.y };
  const verdeckt = [lager[0].zelt, lager[0].innen, lager[0].palmen, lager[1].kamel]; let phase = "zu", karten = [], geloest = 0, bebt = 0;

  /* ---------- Das Bündel: ein einziges Tuch, das zugebunden oder ausgebreitet sein kann ---------- */
  const geo = new T.PlaneGeometry(2, 2, N, N), pos = geo.attributes.position, punkte = [];
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i), v = -pos.getY(i), r = Math.hypot(u, v), w = Math.atan2(v, u); let k = 1; while (k < HOCH.length - 1 && HOCH[k][0] < r) k++;
    const [a, ar, ay] = HOCH[k - 1], [b, br, by] = HOCH[k], t = stufe(0, 1, klemm((r - a) / (b - a))) * .45 + klemm((r - a) / (b - a)) * .55, falte = 1 + Math.sin(w * 13) * (.045 * stufe(.4, .75, r) + .2 * stufe(.74, .92, r)) + Math.sin(w * 5 + 1) * .035 * stufe(.3, .6, r);
    const R = mix(ar, br, t) * falte, W = w + .25 * stufe(.6, 1, r); punkte.push({ r, w, zu: [Math.cos(W) * R, mix(ay, by, t), Math.sin(W) * R], auf: [u * WEIT, .035 + huegel(u * WEIT, v * WEIT) + .018 * Math.sin(u * 9 + v * 4) * r, v * WEIT] });
  }
  function falten(t) {
    punkte.forEach((p, i) => { const s = stufe(0, 1, klemm(t * 1.55 - (1.4143 - p.r) * .39)), h = Math.sin(s * PI) * .55 * p.r; pos.setXYZ(i, mix(p.zu[0], p.auf[0], s) + Math.cos(p.w) * h * .7, mix(p.zu[1], p.auf[1], s) + h * .25, mix(p.zu[2], p.auf[2], s) + Math.sin(p.w) * h * .7); });
    pos.needsUpdate = true; geo.computeVertexNormals();
  }
  const tuch = new T.Mesh(geo, new T.MeshStandardMaterial({ roughness: .82, side: T.DoubleSide })); tuch.castShadow = tuch.receiveShadow = true; tuch.frustumCulled = false; ballen.add(tuch); g.add(ballen);
  const seilStoff = new T.MeshStandardMaterial({ color: "#D9B064", roughness: .75 }), goldStoff = new T.MeshStandardMaterial({ color: "#F0B541", metalness: .45, roughness: .3, emissive: "#5A3200", emissiveIntensity: .6 });
  const seil = (y, r, kipp, w) => { const s = new T.Group(), ende = v => new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[0, 0, r], [v * .1, .02, r + .14], [v * .22, -.16, r + .3], [v * .27, -.42, r + .52]].map(p => new T.Vector3(...p))), 14, .032, 7), seilStoff); s.add(new T.Mesh(new T.TorusGeometry(r, .042, 9, 36).rotateX(PI / 2), seilStoff), new T.Mesh(new T.SphereGeometry(.085, 12, 9).translate(0, 0, r + .03), seilStoff), ende(1), ende(-1)); s.position.y = y; s.rotation.set(kipp, w, 0); s.traverse(o => { o.castShadow = o.isMesh; }); return s; };
  const siegelForm = new T.Shape(); for (let i = 0; i < 16; i++) { const w = i * PI / 8, q = i % 2 ? .17 : .24; siegelForm[i ? "lineTo" : "moveTo"](Math.sin(w) * q, Math.cos(w) * q); }
  const siegel = new T.Group(); { const s = new T.Mesh(new T.ExtrudeGeometry(siegelForm, { depth: .05, bevelSize: .012, bevelThickness: .012, bevelSegments: 2 }), goldStoff); s.castShadow = true; siegel.add(s); siegel.position.set(0, .98, .93); siegel.rotation.x = -.42; }
  const knoten = [seil(1.31, .235, .06, -.5), seil(1.42, .215, -.07, .45), siegel]; ballen.add(...knoten); const lage = knoten.map(k => ({ p: k.position.clone(), r: k.rotation.clone() }));
  const glut = schein("#FFC45E", 1); glut.position.y = 1.5; ballen.add(glut);

  const nah = w => [new T.Vector3(0, 3.1, 1 + 7.4 * w), new T.Vector3(0, 1.05, 0)], weit = w => [new T.Vector3(0, 7.6 * w, 1.6 + 8.6 * w), new T.Vector3(0, .35, 1.35)];
  const zurKarte = p => w => [new T.Vector3(p.x * .75, 3.7 * w, p.z + 6.4 * w), new T.Vector3(p.x * .92, .95, p.z)];
  const fahren = (f, d) => { freiePose(f); return fahre("frei", d); };
  const neuBild = (() => { let t; return () => { if (t) return t; const f = document.createElement("canvas"); f.width = 256; f.height = 112; const c = f.getContext("2d"); c.fillStyle = "#9C3B22"; c.fillRect(6, 6, 244, 100); c.strokeStyle = "#F4B557"; c.lineWidth = 8; c.strokeRect(8, 8, 240, 96); c.fillStyle = "#FFF3DC"; c.font = "700 68px Philosopher, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Neu!", 128, 60); t = new T.CanvasTexture(f); t.colorSpace = T.SRGBColorSpace; return t; }; })();
  const raeumen = () => { karten.forEach(k => g.remove(k.m, k.schimmer, ...(k.f ? [k.f] : []), ...(k.neuS ? [k.neuS] : []), ...(k.scheibe ? [k.scheibe] : []))); karten = []; };

  const b = {
    get phase() { return phase; }, knoten: () => geloest,
    // Das Kamel kommt ins Bild und wirft das Bündel ab
    async bringen(nr) {
      raeumen(); g.visible = true; verdeckt.forEach(o => { o.visible = false; }); phase = "kommt"; geloest = 0; bebt = 0; const i = nr % TUECHER.length; tuch.material.map = bilder[i] ||= tuchBild(TUECHER[i]); tuch.material.needsUpdate = true; tuch.visible = true; falten(0);
      knoten.forEach((k, j) => { k.visible = true; k.position.copy(lage[j].p); k.rotation.copy(lage[j].r); k.scale.setScalar(1); }); ballen.rotation.set(0, 0, 0);
      fahren(nah, .9); spot.position.set(-1.6, 4.4, 4.2); lauf(1, t => { spot.intensity = 2.4 * t; });
      const ruecken = new T.Vector3(), ziel = new T.Vector3(0, .02, 0);
      await lauf(2.1, t => { kamel.position.set(mix(-8.6, -3.5, t), Math.abs(Math.sin(t * 17)) * .07, -.7); kamel.rotation.set(Math.sin(t * 17) * .025, -.12, Math.sin(t * 34) * .015); ruecken.set(kamel.position.x - .05, 1.46 + kamel.position.y, kamel.position.z); ballen.position.copy(ruecken); ballen.scale.setScalar(.42); ballen.rotation.z = Math.sin(t * 17) * .05; }, auslaufen);
      await lauf(.75, t => { ballen.position.lerpVectors(ruecken, ziel, t); ballen.position.y += Math.sin(t * PI) * 1.5; ballen.scale.setScalar(mix(.42, 1, t)); ballen.rotation.y = (1 - t) * -4; }, gleich);
      aufwirbeln(ziel); await lauf(.6, t => { const q = Math.sin(t * PI * 3) * (1 - t) * .16; ballen.scale.set(1 + q, 1 - q, 1 + q); }, gleich); phase = "zu";
    },
    // Dreimal antippen: zwei Seile, dann das Siegel. Liefert true, wenn das Bündel aufgehen kann.
    async loesen() {
      if (phase !== "zu") return false; phase = "loest"; const k = knoten[geloest++], p = k.position.clone(), s = geloest === 2 ? -1 : 1; bebt = geloest / 3;
      lauf(.8, t => { k.position.set(p.x + s * t * 2.6, p.y + Math.sin(t * PI * .8) * 1.5 - t * 1.6, p.z + t * 1.6); k.rotation.x += .16; k.rotation.z += .13 * s; k.scale.setScalar(Math.max(.001, 1 + t * .6 - stufe(.6, 1, t) * 1.6)); }, gleich).then(() => { k.visible = false; });
      await lauf(.45, t => { const q = Math.sin(t * PI * 4) * (1 - t); ballen.rotation.z = q * .13; ballen.scale.set(1 - q * .08, 1 + q * .1, 1 - q * .08); spot.intensity = 2.4 + bebt * 3 * Math.sin(t * PI); }, gleich); phase = geloest === 3 ? "auf" : "zu"; return geloest === 3;
    },
    // Das Tuch fällt auf, Licht bricht heraus, die Karten fliegen auf ihre Plätze
    async oeffnen(neue) {
      phase = "oeffnet"; await lauf(.7, t => { const q = Math.sin(t * 60) * .05 * t; ballen.rotation.z = q; ballen.scale.set(1 - t * .1 + q, 1 - t * .18, 1 - t * .1 - q); bebt = 1 + t * 1.4; }, gleich);
      ballen.rotation.z = 0; ballen.scale.setScalar(1); aufwirbeln(new T.Vector3(0, .1, 0)); fahren(weit, 1.5); const mitte = new T.Vector3(0, .1, 0);
      aufstieg({ eltern: g, ort: mitte, farbe: "#FFC45E", stark: 3, lauf, mass, lose }); lauf(1.5, t => { spot.intensity = mix(14, 3.4, t); bebt = 2.4 * (1 - t); }, auslaufen); lauf(1.25, falten, auslaufen);
      karten = neue.map((k, i) => { const m = karteBauen(k.art), vorn = m.material.slice(); m.material = [0, 1, 2, 3, 4, 5].map(j => j === 2 || j === 3 ? vorn[3] : rueckrand); const rang = rangVon(k.art), edel = rang === "episch" || rang === "legendaer"; m.scale.setScalar(.001); const s = schein(edel || rang === "selten" ? lichtVon(k.art) : "#8FA6C8", 1); s.material.opacity = 0; s.position.copy(PLAETZE[i]).setY(.28); s.scale.set(edel ? 4.4 : 3.3, edel ? 2.6 : 1.7, 1); g.add(m, s); s.material.depthTest = false; return { ...k, m, vorn, rang, edel, schimmer: s, ort: PLAETZE[i], auf: false, steht: false }; });
      await Promise.all(karten.map(async (k, i) => { await warte(.12 + i * .13); await lauf(1.15, t => { const hoch = Math.sin(Math.min(1, t * 1.02) * PI) * 3.3; k.m.position.set(mix(0, k.ort.x, stufe(.15, 1, t)), mix(.6, k.ort.y, t) + hoch, mix(0, k.ort.z, stufe(.15, 1, t))); k.m.scale.setScalar(Math.max(.001, Math.min(1, t * 2.4))); k.m.rotation.set((1 - t) * 5, (1 - t) * (i % 2 ? 6 : -6), PI); }, t => t * (1.6 - .6 * t)); aufwirbeln(k.ort); k.liegt = true; }));
      phase = "offen";
    },
    // Karte dreht sich in der Luft, landet flach, und die Figur steigt auf
    async aufdecken(i, gezeigt = () => {}) {
      const k = karten[i]; if (!k || k.auf || !k.liegt) return false; k.auf = true; const p = k.ort, gross = k.edel || k.neu, legende = k.rang === "legendaer", kraft = wucht(k.art), farbe = lichtVon(k.art);
      if (gross) fahren(zurKarte(p), .8);
      // Episches und Legendäres kündigt sich an: Es wird dunkel, die Karte bebt und leuchtet
      if (k.edel) { dunkel(legende ? 1 : .6, .6); const s = k.schimmer; k.bebt = true; await lauf(legende ? 1.7 : 1, t => { k.m.position.y = p.y + .1 + t * .5; k.m.rotation.set(Math.sin(t * 70) * .05 * t, 0, PI + Math.sin(t * 83) * .06 * t); s.material.opacity = .2 + t * .8; s.scale.set(4.4 + t * 2.4, 2.6 + t * 1.8, 1); }, gleich); k.bebt = false; }
      const y0 = k.m.position.y, runden = legende ? 2 : gross ? 1 : 0, hoch = legende ? 2.4 : gross ? 1.7 : 1.1; let getauscht = false;
      await lauf(legende ? 1.25 : gross ? .85 : .55, t => { if (!getauscht && t > .3) { k.m.material = k.vorn; getauscht = true; } k.m.position.y = mix(y0, p.y, t) + Math.sin(t * PI) * hoch; k.m.rotation.set(Math.sin(t * PI) * .35, 0, PI * (1 - stufe(.1, .85, t)) + runden * 2 * PI * (1 - stufe(0, .8, t))); });
      gezeigt(); k.m.material = k.vorn; k.m.rotation.set(0, 0, 0); k.m.position.copy(p); aufwirbeln(p); aufstieg({ eltern: g, ort: p, farbe, stark: kraft, lauf, mass, lose });
      if (legende) for (const w of [.28, .56]) warte(w).then(() => { if (g.visible) aufstieg({ eltern: g, ort: p, farbe: w > .4 ? "#FFF3C4" : farbe, stark: 1.2, lauf, mass, lose }); });
      if (k.edel) { const s = k.scheibe = sternScheibe(farbe, legende ? 4.3 : 3.5); s.position.copy(p).setY(p.y - .028); g.add(s); lauf(.9, t => s.scale.setScalar(Math.max(.001, t)), federn); }
      const f = k.f = stehend(k.art, 0), G = f.userData.gross; f.position.copy(p); f.position.z -= f.userData.zurueck; f.scale.setScalar(.001); g.add(f); if (gross) { spot.position.set(p.x - 1, 3, p.z + 2.6); lauf(1.4, t => { spot.intensity = mix(legende ? 14 : 8, 3.4, t); }, auslaufen); }
      await lauf(legende ? 1.9 : gross ? 1.3 : .8, t => { const s = G * Math.max(.001, mix(.35, 1, t)); f.scale.set(s, G * Math.max(.001, t), s); f.rotation.y = (1 - t) * (legende ? 9 : gross ? 5.5 : 2.5); }, federn); k.steht = zeit;
      if (k.neu) { const n = k.neuS = new T.Sprite(new T.SpriteMaterial({ map: neuBild(), transparent: true, depthTest: false, fog: false })); n.position.set(p.x + .6, .12, p.z + 1.42); n.renderOrder = 9; g.add(n); lauf(.4, t => { n.scale.set(Math.max(.001, .82 * t), Math.max(.001, .36 * t), 1); }, federn); }
      if (gross) { await warte(legende ? 1.5 : k.edel ? .9 : .55); if (k.edel) dunkel(0, .8); fahren(weit, .8); await warte(.3); spot.position.set(-1.5, 4.2, 4.6); } return true;
    },
    // Worauf der Finger zeigt: das Bündel, eine Karte mit ihrer Figur oder nichts
    unter(x, y) {
      strahl.setFromCamera(new T.Vector2(x * 2 - 1, 1 - y * 2), kamera);
      if (phase === "zu") return strahl.ray.intersectsSphere(new T.Sphere(new T.Vector3(0, .9, 0), 1.5)) ? { ballen: true } : null;
      let best = null, nahe = 1e9; karten.forEach((k, i) => { const box = new T.Box3(new T.Vector3(k.ort.x - .95, 0, k.ort.z - 1.28), new T.Vector3(k.ort.x + .95, k.auf ? 1.7 : .3, k.ort.z + 1.28)), h = strahl.ray.intersectBox(box, new T.Vector3()); if (h) { const d = h.distanceTo(strahl.ray.origin); if (d < nahe) { nahe = d; best = { karte: i }; } } }); return best;
    },
    weg() { raeumen(); g.visible = false; phase = "aus"; verdeckt.forEach(o => { o.visible = true; }); kamel.position.copy(daheim.p); kamel.rotation.set(0, daheim.r, 0); },
    bild(z) {
      zeit = z; if (!g.visible) return;
      glut.material.opacity = klemm(bebt * .5) * (.85 + .15 * Math.sin(z * 9)); glut.scale.setScalar(.6 + bebt * 1.7); glut.visible = bebt > .01;
      if (phase === "zu") { const w = Math.max(0, Math.sin(z * 1.6) - .72) * 3.5; ballen.rotation.z = Math.sin(z * 34) * .022 * w * (1 + geloest); }
      karten.forEach((k, i) => { if (k.scheibe) k.scheibe.rotation.z = z * .35; if (k.liegt && !k.auf) { k.m.position.y = k.ort.y + .05 + Math.sin(z * 2 + i) * .035; k.schimmer.material.opacity = (k.edel ? .34 : k.rang === "selten" ? .24 : .1) + (k.edel ? .16 : .06) * Math.sin(z * (k.edel ? 4.5 : 2.6) + i); } else if (!k.bebt) k.schimmer.material.opacity = Math.max(0, k.schimmer.material.opacity - .03); k.f?.userData.bewegen?.(z); if (k.steht) k.f.rotation.y = Math.sin((z - k.steht) * .6) * .3; });
    }
  };
  let zeit = 0; const strahl = new T.Raycaster(); return b;
}

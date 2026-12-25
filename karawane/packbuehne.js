// Booster Packs: Das Kamel zieht ein verschnürtes Bündel am Seil durch den Sand. Knoten für Knoten geht es auf, fünf Karten fliegen heraus,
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
  const bilder = [], ballen = new T.Group(), kamel = lager[0].kamel, daheim = { p: kamel.position.clone(), r: kamel.rotation.y, s: kamel.scale.x }, tier = kamel.userData.tier;
  const verdeckt = [lager[0].zelt, lager[0].innen, lager[0].palmen, lager[1].kamel, lager[1].zelt, lager[1].innen, lager[0].schmuck.g, lager[1].schmuck.g]; let phase = "zu", karten = [], geloest = 0, bebt = 0;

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

  /* ---------- Unterwegs: Zugseil, Schleifspur und Staub ---------- */
  const GROSS = 1.35, KNAUF = new T.Vector3(-.35, 1.52, 0), hals = new T.Vector3(0, 1.36, 0), knauf = new T.Vector3(), seilEnde = new T.Vector3();
  const zugForm = (p, r) => new T.TubeGeometry(new T.CatmullRomCurve3(p), 26, r, 7), zug = new T.Mesh(zugForm([new T.Vector3(), new T.Vector3(1, 0, 0)], .024), seilStoff); zug.castShadow = true; zug.frustumCulled = false; g.add(zug);
  let seilDa = false, straff = 1;
  function seilZeichnen() {
    zug.visible = seilDa; if (!seilDa) return; kamel.updateWorldMatrix(true, false); knauf.copy(KNAUF).applyMatrix4(kamel.matrixWorld); const punkte = [];
    for (let i = 0; i <= 8; i++) { const t = i / 8, p = seilEnde.clone().lerp(knauf, t); p.y -= Math.sin(t * PI) * mix(1.25, .1, straff); p.y = Math.max(.07, p.y); p.z += Math.sin(t * PI) * (1 - straff) * .5; punkte.push(p); }
    const neu = zugForm(punkte, .024); zug.geometry.attributes.position.array.set(neu.attributes.position.array); zug.geometry.attributes.normal.array.set(neu.attributes.normal.array); zug.geometry.attributes.position.needsUpdate = zug.geometry.attributes.normal.needsUpdate = true; neu.dispose();
  }
  // Schleifspur: dunkle Furche mit aufgeworfenen Rändern, daneben die Tritte des Kamels
  const spurBild = (() => { const f = document.createElement("canvas"); f.width = 1024; f.height = 256; const c = f.getContext("2d"), v = c.createLinearGradient(0, 28, 0, 228); for (const [o, a] of [[0, "rgba(255,226,170,0)"], [.08, "rgba(255,222,160,.42)"], [.17, "rgba(70,32,8,.5)"], [.3, "rgba(90,45,14,.24)"], [.5, "rgba(80,38,12,.32)"], [.7, "rgba(90,45,14,.24)"], [.84, "rgba(70,32,8,.42)"], [.92, "rgba(255,222,160,.42)"], [1, "rgba(255,226,170,0)"]]) v.addColorStop(o, a);
    c.fillStyle = v; c.fillRect(0, 0, 1024, 256); for (let i = 0; i < 70; i++) { c.strokeStyle = i % 2 ? "rgba(60,28,6,.16)" : "rgba(255,220,160,.14)"; c.lineWidth = 1 + i % 3; const y = 62 + (i * 37) % 132; c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= 1024; x += 64) c.lineTo(x, y + Math.sin(x * .02 + i) * 4); c.stroke(); }
    for (let i = 0; i < 13; i++) for (const s of [0, 1]) { const x = 30 + i * 79 + s * 40, y = s ? 158 : 98; for (const q of [-9, 9]) { c.fillStyle = "rgba(48,20,4,.5)"; c.beginPath(); c.ellipse(x, y + q, 19, 9, 0, 0, 7); c.fill(); c.strokeStyle = "rgba(255,224,170,.3)"; c.lineWidth = 2; c.beginPath(); c.ellipse(x - 2, y + q, 21, 10, 0, 1.6, 4.7); c.stroke(); } }
    c.globalCompositeOperation = "destination-in"; const h = c.createLinearGradient(0, 0, 1024, 0); h.addColorStop(0, "rgba(0,0,0,1)"); h.addColorStop(1, "rgba(0,0,0,1)"); c.fillStyle = h; c.fillRect(0, 0, 1024, 256); const t = new T.CanvasTexture(f); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; })();
  const spurGeo = new T.PlaneGeometry(9.6, 2.3, 60, 8).rotateX(-PI / 2); { const p = spurGeo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) - 1.5, z = p.getZ(i); p.setXYZ(i, x, huegel(x, z) + .012, z); } }
  const spurStoff = new T.MeshLambertMaterial({ map: spurBild, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), spur = new T.Mesh(spurGeo, spurStoff); spur.receiveShadow = true; spur.renderOrder = 1; g.add(spur); const spurZahl = spurGeo.index.count;
  // Dreiecke spaltenweise ordnen, damit die Spur mit dem Bündel wächst
  { const alt = Array.from(spurGeo.index.array), n = []; for (let i = 0; i < 60; i++) for (let j = 0; j < 8; j++) n.push(...alt.slice((j * 60 + i) * 6, (j * 60 + i) * 6 + 6)); spurGeo.setIndex(n); }
  const staub = Array.from({ length: 22 }, (_, i) => { const s = schein(i % 3 ? "#E9BE82" : "#FFE2B0", 1, false); s.visible = false; s.userData = { alt: 9, v: new T.Vector3() }; g.add(s); return s; }); let staubNr = 0;
  const stauben = (x, z, kraft) => { const s = staub[staubNr++ % staub.length]; s.userData.alt = 0; s.userData.kraft = kraft; s.userData.v.set(-.35 - Math.random() * .5, .35 + Math.random() * .45, (Math.random() - .5) * 1.1); s.position.set(x, .12, z); };
  const stehen = (x, z, dreh) => { kamel.position.set(x, 0, z); kamel.rotation.set(0, dreh, 0); };
  // Das Kamel geht im Bogen an einen neuen Platz und dreht sich dabei
  const umstellen = (x, z, dreh, dauer) => { const a = kamel.position.clone(), r = kamel.rotation.y, weg0 = tier.weg, l = Math.max(.9, Math.hypot(x - a.x, z - a.z) / GROSS + Math.abs(dreh - r) * .5); return lauf(dauer, t => { stehen(mix(a.x, x, t), mix(a.z, z, t), mix(r, dreh, t)); tier.weg = weg0 + l * t; tier.gang = Math.min(1, Math.sin(t * PI) * 2.2); }).then(() => { tier.gang = 0; }); };
  const ziehend = w => [new T.Vector3(.9, 2.5, 10.2 * w), new T.Vector3(.95, 1.0, 0)];

  const nah = w => [new T.Vector3(0, 3.1, 1 + 7.4 * w), new T.Vector3(0, 1.05, 0)], weit = w => [new T.Vector3(0, 7.6 * w, 1.6 + 8.6 * w), new T.Vector3(0, .35, 1.35)];
  const zurKarte = p => w => [new T.Vector3(p.x * .75, 3.7 * w, p.z + 6.4 * w), new T.Vector3(p.x * .92, .95, p.z)];
  const fahren = (f, d) => { freiePose(f); return fahre("frei", d); };
  const neuBild = (() => { let t; return () => { if (t) return t; const f = document.createElement("canvas"); f.width = 256; f.height = 112; const c = f.getContext("2d"); c.fillStyle = "#9C3B22"; c.fillRect(6, 6, 244, 100); c.strokeStyle = "#F4B557"; c.lineWidth = 8; c.strokeRect(8, 8, 240, 96); c.fillStyle = "#FFF3DC"; c.font = "700 68px Philosopher, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Neu!", 128, 60); t = new T.CanvasTexture(f); t.colorSpace = T.SRGBColorSpace; return t; }; })();
  const raeumen = () => { karten.forEach(k => g.remove(k.m, k.schimmer, ...(k.f ? [k.f] : []), ...(k.neuS ? [k.neuS] : []), ...(k.scheibe ? [k.scheibe] : []))); karten = []; };

  // Der erste Knoten hält auch das Zugseil: Es fällt herunter und rutscht zum Kamel
  let los = false; const seilLos = () => { los = true; const von = seilEnde.clone(); lauf(1.1, t => { seilEnde.set(mix(von.x, 1.9, t), Math.max(.08, von.y * (1 - t * 1.6)), mix(von.z, .7, t)); straff = mix(.2, 0, t); }).then(() => lauf(.5, t => { seilEnde.lerp(knauf, t * .5); straff = t; })).then(() => { seilDa = los = false; }); };
  const nicken = () => { const n = tier.nick; lauf(.9, t => { tier.nick = n - .28 * Math.sin(t * PI * 2) * (1 - t * .4); }, gleich); };
  const b = {
    get phase() { return phase; }, aktiv: () => g.visible, knoten: () => geloest,
    // Das Kamel stapft ins Bild und zieht das Bündel am Seil hinter sich her
    async bringen(nr) {
      raeumen(); g.visible = true; verdeckt.forEach(o => { o.visible = false; }); phase = "kommt"; geloest = 0; bebt = 0; const i = nr % TUECHER.length; tuch.material.map = bilder[i] ||= tuchBild(TUECHER[i]); tuch.material.needsUpdate = true; tuch.visible = true; falten(0);
      knoten.forEach((k, j) => { k.visible = true; k.position.copy(lage[j].p); k.rotation.copy(lage[j].r); k.scale.setScalar(1); }); ballen.rotation.set(0, 0, 0); ballen.scale.setScalar(1); staub.forEach(s => { s.userData.alt = 9; });
      kamel.scale.setScalar(GROSS); Object.assign(tier, { dreh: 0, nick: 0, kaut: 0, gang: 1, weg: 0 }); seilDa = true; straff = 1; spurStoff.opacity = 1; spur.visible = true;
      freiePose(ziehend); fahre("frei", .02); spot.position.set(.4, 5, 4.6); lauf(1, t => { spot.intensity = 3.2 * t; });
      const VON = -5.3, BIS = 3, LANG = 3.05; let alt = VON, seit = 0;
      await lauf(5.6, t => {
        const x = mix(VON, BIS, t), v = Math.min(1, (x - alt) * 26); alt = x; tier.weg = (x - VON) / GROSS; tier.gang = mix(tier.gang, t > .94 ? .25 : 1, .2); stehen(x, 0, 0);
        // Bei jedem Schritt ruckt das Seil, das Bündel neigt sich und rutscht nach
        const p = tier.weg / 1.18 * PI * 2, ruck = Math.abs(Math.sin(p)), bx = x - LANG + .09 * (ruck - .5) * tier.gang;
        ballen.position.set(t >= 1 ? 0 : bx, .02 + huegel(bx, 0) + .035 * ruck * tier.gang, .03 * Math.sin(p)); ballen.rotation.set(Math.sin(p) * .035 * tier.gang, Math.sin(p * .5) * .05 * tier.gang, -.085 * tier.gang - .05 * ruck * tier.gang); ballen.scale.set(1 + .03 * ruck, 1 - .035 * ruck, 1 + .02 * ruck); straff = mix(.86, 1, ruck);
        spurGeo.setDrawRange(0, Math.max(0, Math.min(60, Math.floor((bx + 6.3) / 9.6 * 60))) * 48);
        if (++seit % 3 === 0 && v > .05) { const w = Math.random() * PI * 2; stauben(bx + Math.cos(w) * 1.0, Math.sin(w) * .95, 1.25); if (seit % 9 === 0) stauben(x + (Math.random() - .5) * 1.4, .25, .7); }
      }, t => t < .82 ? t * 1.099 : 1 - (1 - t) ** 2 * 3.05);
      ballen.scale.setScalar(1); ballen.rotation.set(0, 0, 0); ballen.position.set(0, .02 + huegel(0, 0), 0);
      // Es bleibt stehen, das Seil wird locker, das Bündel sackt in den Sand
      lauf(.7, t => { const q = Math.sin(t * PI * 3) * (1 - t) * .09; ballen.scale.set(1 + q, 1 - q, 1 + q); }, gleich); lauf(1.1, t => { straff = 1 - t * .8; }); tier.kaut = 1;
      await umstellen(3.05, -.25, -.85, 1.5); phase = "zu"; lauf(1, t => { tier.dreh = -1.05 * t; tier.nick = -.16 * t; });
    },
    // Dreimal antippen: zwei Seile, dann das Siegel. Liefert true, wenn das Bündel aufgehen kann.
    async loesen() {
      if (phase !== "zu") return false; phase = "loest"; const k = knoten[geloest++], p = k.position.clone(), s = geloest === 2 ? -1 : 1; bebt = geloest / 3; if (geloest === 1) seilLos(); nicken(); fahren(geloest === 3 ? nah : ziehend, .8);
      lauf(.8, t => { k.position.set(p.x + s * t * 2.6, p.y + Math.sin(t * PI * .8) * 1.5 - t * 1.6, p.z + t * 1.6); k.rotation.x += .16; k.rotation.z += .13 * s; k.scale.setScalar(Math.max(.001, 1 + t * .6 - stufe(.6, 1, t) * 1.6)); }, gleich).then(() => { k.visible = false; });
      await lauf(.45, t => { const q = Math.sin(t * PI * 4) * (1 - t); ballen.rotation.z = q * .13; ballen.scale.set(1 - q * .08, 1 + q * .1, 1 - q * .08); spot.intensity = 2.4 + bebt * 3 * Math.sin(t * PI); }, gleich); phase = geloest === 3 ? "auf" : "zu"; return geloest === 3;
    },
    // Das Tuch fällt auf, Licht bricht heraus, die Karten fliegen auf ihre Plätze
    async oeffnen(neue) {
      phase = "oeffnet"; await lauf(.7, t => { const q = Math.sin(t * 60) * .05 * t; ballen.rotation.z = q; ballen.scale.set(1 - t * .1 + q, 1 - t * .18, 1 - t * .1 - q); bebt = 1 + t * 1.4; }, gleich); lauf(.5, t => { tier.nick = mix(-.16, .5, Math.sin(t * PI * .5)); }).then(() => umstellen(4.2, -1.0, -1.95, 2.2)).then(() => lauf(1, t => { tier.dreh = mix(-1.05, -.35, t); tier.nick = mix(.5, -.12, t); })); lauf(1.4, t => { spurStoff.opacity = 1 - t; }).then(() => { spur.visible = false; });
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
    weg() { raeumen(); g.visible = false; phase = "aus"; verdeckt.forEach(o => { o.visible = true; }); kamel.position.copy(daheim.p); kamel.rotation.set(0, daheim.r, 0); kamel.scale.setScalar(daheim.s); Object.assign(tier, { gang: 0, dreh: 0, nick: 0, kaut: 1 }); seilDa = false; },
    bild(z) {
      const dt = Math.min(.1, Math.max(0, z - zeit)); zeit = z; if (!g.visible) return;
      if (seilDa && phase !== "loest" && !los) seilEnde.copy(hals).applyEuler(ballen.rotation).multiply(ballen.scale).add(ballen.position); seilZeichnen();
      for (const s of staub) { const u = s.userData; u.alt += dt * 1.1; s.visible = u.alt < 1; if (!s.visible) continue; s.position.addScaledVector(u.v, dt * (1 - u.alt * .6)); s.scale.setScalar((.35 + u.alt * 1.25) * u.kraft); s.material.opacity = .75 * (1 - u.alt) * Math.min(1, u.alt * 8); }
      glut.material.opacity = klemm(bebt * .5) * (.85 + .15 * Math.sin(z * 9)); glut.scale.setScalar(.6 + bebt * 1.7); glut.visible = bebt > .01;
      if (phase === "zu") { const w = Math.max(0, Math.sin(z * 1.6) - .72) * 3.5; ballen.rotation.z = Math.sin(z * 34) * .022 * w * (1 + geloest); }
      karten.forEach((k, i) => { if (k.scheibe) k.scheibe.rotation.z = z * .35; if (k.liegt && !k.auf) { k.m.position.y = k.ort.y + .05 + Math.sin(z * 2 + i) * .035; k.schimmer.material.opacity = (k.edel ? .34 : k.rang === "selten" ? .24 : .1) + (k.edel ? .16 : .06) * Math.sin(z * (k.edel ? 4.5 : 2.6) + i); } else if (!k.bebt) k.schimmer.material.opacity = Math.max(0, k.schimmer.material.opacity - .03); k.f?.userData.bewegen?.(z); if (k.steht) k.f.rotation.y = Math.sin((z - k.steht) * .6) * .3; });
    }
  };
  let zeit = 0; const strahl = new T.Raycaster(); return b;
}

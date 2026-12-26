/* Die Schlussszene: Der Stern setzt sich zusammen und wirft sein Licht auf den Teppich,
   danach fährt die Kamera langsam durch die Moschee und durch die Kirche.
   Wege und Zeiten stehen gleich hier oben und lassen sich leicht ändern. */
import * as T from "./vendor/three/three.module.min.js";
import { relief } from "./feinformen.js";
import { sternForm, zackenForm } from "./bauteile.js";

const W = Math.PI / 2, HOCH = 2.3, MITTE = [0, HOCH, -3.35], R = .78, UNTEN = 2.1;   // MITTE: hier schwebt der Stern
const GLAS = ["#ffcf5a", "#ff8a4a", "#ff5f6d", "#d76bff", "#6f8bff", "#3fc6f0", "#3fd6a4", "#b5dd55"];
/* Fahrten: orte und blicke werden zu einer weichen Linie verbunden, dauer in Sekunden */
const MOSCHEE = [
  { dauer: 13, orte: [[-2.6, 3.2, 12], [-1.7, 2.7, 9.8], [-.6, 2.1, 7.2], [0, 1.75, 4.2]], blicke: [[1.6, 1.6, 3], [.8, 1.9, 1], [0, 2.1, 0], [0, 1.8, -4]] },
  { dauer: 24, orte: [[0, 1.8, -1.2], [1.6, 1.85, -3.6], [3.1, 1.9, -6], [2, 1.75, -8.4], [-.5, 1.7, -9.6], [-1.1, 1.9, -9.2]], blicke: [[0, 2.2, -13], [-2.5, 3.4, -8.5], [-4.6, 2.6, -8.4], [-2.6, 1.8, -13], [.6, 1.9, -14], [1.4, 2.1, -14]] },
  { dauer: 11, orte: [[-3.6, 1.2, -10.4], [-2.2, 1.15, -8.6], [0, 1.1, -6.6]], blicke: [[1.2, 4.4, -6.2], [.4, 5.2, -6.8], [0, 6.2, -7.1]] }
];
const KIRCHE = [
  { dauer: 23, orte: [[0, 1.7, -1.4], [.1, 1.8, -4.6], [0, 2.1, -8], [-.3, 2.2, -10.8], [-.8, 1.95, -12.6]], blicke: [[0, 2.4, -17], [-3.4, 3, -9.4], [-1.6, 2.8, -16], [0, 2.4, -17], [.3, 2.3, -17.5]] },
  { dauer: 13, orte: [[1.5, 1.8, -12.6], [.8, 2, -10.4], [0, 2.3, -8.6]], blicke: [[0, 4.4, -1], [0, 5.2, -1], [0, 5.6, -1]] },
  { dauer: 10, orte: [[0, 1.5, -11.6], [0, 1.9, -11], [0, 2.7, -9.6]], blicke: [[0, 1.6, -15.6], [0, 3, -17.6], [0, 3.7, -18]] }
];

const HELL = { transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false };
const stufe = (a, b, t) => { const x = Math.max(0, Math.min(1, (t - a) / (b - a))); return x * x * (3 - 2 * x); };

export function abspannBauen({ welt, app, ruhig }) {
  const { bau, $ } = app, F = app.T.film, { hof, innen, kirche } = welt;
  let aus = null, laeuft = false;                       // aus: beendet die Szene vorzeitig

  /* ---------------- Rahmen: dunkle Blende, ein Satz, ein Knopf. app.knopf wartet, solange die Welt gesperrt ist, darum hier ein einfacher Knopf. ---------------- */
  const blende = bau("div", { class: "film-blende" }), satz = bau("p", { class: "film-satz", role: "status" });
  const flaeche = bau("div", { id: "film", hidden: true }, blende, satz, bau("button", { class: "knopf leise", klick: () => aus && aus() }, F.ueberspringen));
  $("raum").append(flaeche);
  const dunkel = an => { blende.classList.toggle("zu", an); return pause(ruhig.matches ? 350 : 1100); };
  /* Ein Satz steht sechs Sekunden lang da, dann gehört das Bild wieder sich selbst */
  let uhren = [];
  const still = () => { uhren.forEach(clearTimeout); uhren = []; satz.classList.remove("da"); };
  const sagen = (text, ab = 700) => { still(); uhren = [setTimeout(() => { satz.textContent = text; satz.classList.add("da"); }, ab), setTimeout(still, ab + 6000)]; };

  /* Nach dem Überspringen ist jede Pause und jede Fahrt sofort vorbei */
  let schluss = null, vorbei = false;
  const oder = v => vorbei ? Promise.resolve() : Promise.race([v, schluss]);
  const pause = ms => oder(new Promise(r => setTimeout(r, ms)));
  const zeit = (s, tun) => oder(welt.ablauf(s * 1000, (_, t) => { if (!vorbei) tun(t); }, true));

  async function fahrt({ dauer, orte, blicke }) {
    const a = new T.CatmullRomCurve3(orte.map(p => new T.Vector3(...p))), b = new T.CatmullRomCurve3(blicke.map(p => new T.Vector3(...p)));
    const an = t => welt.stellen(a.getPoint(t).toArray(), b.getPoint(t).toArray());
    /* Bei "Bewegung reduzieren" gibt es ruhige Standbilder statt einer Fahrt */
    if (ruhig.matches) { for (const t of [.05, .95]) { an(t); await dunkel(false); await pause(3500); await dunkel(true); } return; }
    an(0); dunkel(false); let zu = null;
    await zeit(dauer, t => { if (t * dauer > dauer - 1.1) zu ||= dunkel(true); an(t < .12 ? t * t / .2112 : t > .88 ? 1 - (1 - t) * (1 - t) / .2112 : (t - .06) / .88); });
    await zu;
  }

  /* ---------------- Der Stern ---------------- */
  /* Lichtbahn: oben hell, nach unten durchsichtig, mit leisen Schlieren */
  const strahlStoff = (farbe, kraft) => new T.ShaderMaterial({ ...HELL, side: T.DoubleSide, uniforms: { farbe: { value: new T.Color(farbe) }, kraft: { value: 0 }, voll: { value: kraft }, zeit: { value: 0 } },
    vertexShader: "attribute float h; varying float vh; varying vec3 vp; void main(){ vh=h; vp=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "uniform vec3 farbe; uniform float kraft,voll,zeit; varying float vh; varying vec3 vp; void main(){ float s=.78+.22*sin(vp.x*7.+vp.y*5.+zeit)*sin(vp.y*4.-zeit*.7); gl_FragColor=vec4(farbe,kraft*voll*s*mix(1.,.16,pow(vh,.7))); }" });
  function prisma(oben, unten) {                        // Mantel zwischen zwei Vielecken
    const p = [], h = [];
    for (let i = 0; i < oben.length; i++) { const j = (i + 1) % oben.length; for (const [v, w] of [[oben[i], 0], [unten[i], 1], [oben[j], 0], [oben[j], 0], [unten[i], 1], [unten[j], 1]]) { p.push(...v); h.push(w); } }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("h", new T.Float32BufferAttribute(h, 1)); return g;
  }
  function sternBauen() {
    const g = new T.Group(), alles = [], gold = new T.MeshStandardMaterial({ color: "#f2b13c", metalness: .85, roughness: .24, emissive: "#a85f08", emissiveIntensity: .55, envMapIntensity: 1.6 });
    const fest = new T.Group(); fest.position.set(...MITTE); innen.szene.add(fest); fest.add(g); g.rotation.y = -1.12;   // so zeigt der fertige Stern zur Kamera
    const kipp = new T.Group(), dreh = new T.Group(), strahlen = []; g.add(kipp); kipp.add(dreh);
    const zacken = GLAS.map((f, i) => {
      const z = new T.Group(), k = new T.Mesh(relief(zackenForm(i, R), .07, .016), gold); k.position.z = -.035; z.add(k);
      const glas = new T.MeshBasicMaterial({ color: f, toneMapped: false }), w = (90 - i * 45) * Math.PI / 180;
      for (const s of [-1, 1]) { const e = new T.Mesh(relief(zackenForm(i, R), .006, .004), glas); e.scale.setScalar(.66); e.position.set(Math.cos(w) * R * .21, Math.sin(w) * R * .21, s * .056 - .003); z.add(e); }
      dreh.add(z);
      /* Farbiges Licht am Boden und die Bahn dorthin, im selben Drehsinn */
      const fleck = new T.Mesh(new T.ShapeGeometry(zackenForm(i, UNTEN)), new T.MeshBasicMaterial({ ...HELL, color: f, opacity: 0, side: T.DoubleSide }));
      fleck.position.z = -HOCH + .034; fleck.renderOrder = 3;
      const eck = (r, t) => [[.7654, -22.5], [1, 0], [.7654, 22.5]].map(([l, d]) => { const q = w + d * Math.PI / 180; return [Math.cos(q) * l * r, Math.sin(q) * l * r, t]; });
      const bahn = new T.Mesh(prisma([[0, 0, 0], ...eck(R * .8, 0)], [[0, 0, -HOCH + .04], ...eck(UNTEN, -HOCH + .04)]), strahlStoff(f, .24)); bahn.renderOrder = 5; bahn.frustumCulled = false;
      strahlen.push({ fleck, bahn });
      return z;
    });
    const licht = new T.Group(), kreis = new T.Group(); licht.rotation.x = -W; licht.add(kreis); g.add(licht); strahlen.forEach(s => kreis.add(s.fleck, s.bahn));
    const kern = new T.Mesh(relief(sternForm(R * .27), .1, .02), new T.MeshBasicMaterial({ color: "#fff3cf", toneMapped: false })); kern.position.z = -.05; dreh.add(kern);
    const schein = new T.Sprite(new T.SpriteMaterial({ map: welt.muster.schein, color: "#ffd27a", ...HELL, opacity: 0 })); schein.scale.setScalar(3.4); schein.renderOrder = 6; g.add(schein);
    /* Sonnenstrahl vom rechten Fenster zum Stern */
    const ziel = [[0, .36, -.36], [0, .36, .36], [0, -.36, .36], [0, -.36, -.36]], her = [[7, 1.4, -.25], [7, 1.4, .95], [7, -.45, .95], [7, -.45, -.25]];
    const sonne = new T.Mesh(prisma(her, ziel), strahlStoff("#ffd993", .3)); sonne.renderOrder = 4; sonne.frustumCulled = false; fest.add(sonne);
    /* Staub, der im Licht schwebt */
    const n = 260, orte = new Float32Array(n * 3), heim = []; for (let i = 0; i < n; i++) { const q = Math.random() * 6.283, h = Math.random(), r = Math.sqrt(Math.random()) * (R + (UNTEN - R) * h); heim.push([Math.cos(q) * r, -h * HOCH, Math.sin(q) * r, Math.random() * 6.283]); }
    const sg = new T.BufferGeometry(); sg.setAttribute("position", new T.BufferAttribute(orte, 3));
    const staub = new T.Points(sg, new T.PointsMaterial({ map: welt.muster.schein, color: "#ffe9bb", size: .045, ...HELL, opacity: 0 })); staub.frustumCulled = false; staub.renderOrder = 6; g.add(staub);
    /* t: Sekunden seit Beginn */
    const stellen = t => {
      zacken.forEach((z, i) => {
        const k = stufe(i * .55, i * .55 + 3.4, t), w = (90 - i * 45) * Math.PI / 180, weit = (1 - k) * 2.1, q = w + (1 - k) * 1.5;
        z.position.set(Math.cos(q) * weit, (1 - k) * -1.75 + Math.sin(q) * weit * .25 * (1 - k), Math.sin(q) * weit * .8); z.rotation.set((1 - k) * -1.5, (1 - k) * 4, 0); z.scale.setScalar(.35 + .65 * k); z.visible = k > .002;
      });
      const da = stufe(7, 8, t), blitz = Math.exp(-Math.pow((t - 7.5) / .5, 2)), fall = stufe(9.5, 13, t), bunt = stufe(11.5, 14.5, t);
      kern.scale.setScalar(Math.max(.001, da * (1 + blitz * .5))); schein.material.opacity = .28 * da + .7 * blitz; schein.scale.setScalar(3 + blitz * 2.2);
      dreh.rotation.z = kreis.rotation.z = Math.max(0, t - 7.5) * .16 * stufe(7.5, 11, t);
      kipp.rotation.x = -(W - .3) * stufe(8.5, 13, t); kipp.rotation.y = Math.sin(t * .5) * .05 * da; kipp.position.y = Math.sin(t * .8) * .03 * da;
      sonne.material.uniforms.kraft.value = stufe(8.6, 11, t); sonne.material.uniforms.zeit.value = t;
      strahlen.forEach((s, i) => { const b = bunt * (.86 + .14 * Math.sin(t * .9 + i * 1.7)); s.bahn.material.uniforms.kraft.value = b; s.bahn.material.uniforms.zeit.value = t + i; s.fleck.material.opacity = .62 * b; });
      staub.material.opacity = .8 * fall; for (let i = 0; i < n; i++) { const [x, y, z, q] = heim[i]; orte[i * 3] = x + Math.sin(t * .3 + q) * .12; orte[i * 3 + 1] = -((-y + t * .035) % HOCH); orte[i * 3 + 2] = z + Math.cos(t * .25 + q) * .12; } sg.attributes.position.needsUpdate = true;
      welt.neu();
    };
    return { stellen, weg() { fest.removeFromParent(); fest.traverse(o => { if (o.geometry && !o.isSprite) o.geometry.dispose(); if (o.material) o.material.dispose(); }); } };
  }

  /* Die Kamera zieht einen weiten Bogen um den Stern und steigt dabei auf. t: Sekunden seit Beginn */
  const sternKamera = t => {
    const u = stufe(0, 1, Math.min(1, t / 24)) * .55 + t / 24 * .45, w = -2.15 + u * 1.55, r = 4.1 - .5 * Math.sin(u * Math.PI), hoch = 1.25 + 2.1 * stufe(.3, 1, u);
    welt.stellen([Math.sin(w) * r * .92, hoch, Math.min(-.75, MITTE[2] - Math.cos(w) * r)], [0, 1.95 - .95 * stufe(.35, .95, u), MITTE[2]]);
  };
  /* Solange der Stern leuchtet, ist es im Raum dämmrig */
  const lichter = [], hell = innen.szene.environmentIntensity; innen.szene.traverse(o => { if (o.isLight) lichter.push([o, o.intensity]); });
  const daempfen = m => { for (const [l, i] of lichter) l.intensity = i * (1 - .74 * m); innen.szene.environmentIntensity = hell * (1 - .6 * m); };
  async function sternSzene() {
    const stern = sternBauen();
    try {
      daempfen(1); stern.stellen(0); sternKamera(0); sagen(F.stern, ruhig.matches ? 700 : 7800);
      if (ruhig.matches) { stern.stellen(16); sternKamera(20); await dunkel(false); await pause(6000); }
      else { dunkel(false); await zeit(24, t => { stern.stellen(t * 24); sternKamera(t * 24); }); }
      still(); await dunkel(true);
    } finally { stern.weg(); daempfen(0); welt.neu(); }
  }

  /* ---------------- Ablauf ---------------- */
  async function zeigen() {
    if (laeuft) return; laeuft = true; vorbei = false;
    schluss = new Promise(r => { aus = () => { vorbei = true; r(); }; });
    const vorher = { wo: welt.wo, ort: welt.k.ort.toArray(), gier: welt.k.gier, nick: welt.k.nick, tuch: kirche.tuch.visible, tuer: welt.tuerOffen };
    welt.sperren(true); document.body.classList.add("film"); blende.classList.add("sofort", "zu"); flaeche.hidden = false; flaeche.getBoundingClientRect(); blende.classList.remove("sofort");
    welt.karteHoch(0, true); welt.tuer(1);
    try {
      welt.wo = "moschee"; await sternSzene();
      if (!vorbei) { sagen(F.moschee); for (const f of MOSCHEE) if (!vorbei) await fahrt(f); }
      if (!vorbei) { welt.wo = "kirche"; sagen(F.kirche); for (const f of KIRCHE) if (!vorbei) await fahrt(f); }
    } finally {
      vorbei = true; aus = null; still();
      Object.assign(welt.k, { gier: vorher.gier, nick: vorher.nick }); welt.k.ort.set(...vorher.ort); welt.wo = vorher.wo; welt.tuer(vorher.tuer);
      welt.sperren(false); laeuft = false;
    }
  }
  /* Die dunkle Blende bleibt, bis die nächste Seite steht */
  const fertig = () => { flaeche.hidden = true; document.body.classList.remove("film"); };
  return { zeigen, fertig, sternBauen, sternKamera, daempfen, MOSCHEE, KIRCHE };
}

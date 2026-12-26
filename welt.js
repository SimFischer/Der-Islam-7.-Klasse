/* Kamera, Bewegung, Antippen und Zeichnen. Die Spielregeln stehen in spiel3d.js. */
import * as T from "./vendor/three/three.module.min.js";
import { musterBauen } from "./muster.js";
import { materialien } from "./bauteile.js";
import { hofBauen } from "./moschee.js";
import { gebetsraumBauen } from "./gebetsraum.js";
import { kircheBauen } from "./kirche3d.js";
import { himmelBauen, sonnenGrad } from "./himmel.js";

const NACHMITTAG = 15.7, SICHT = 62, FINGER = 52, STERN = [104, 72];     // Trefferflächen in Punkten: mindestens so groß wie ein Finger, Sterne größer
const ZIEHEN = 14, KURZ = 300, WACKELN = 34, DANEBEN = 32;     // ab wann ein Finger zieht, wie weit ein kurzer Tipp verrutschen und danebenliegen darf
const sanft = t => (1 - Math.cos(Math.PI * t)) / 2;             // weich anfangen und aufhören, dazwischen nie viel schneller als im Durchschnitt
/* RUHE: So viel länger dauert jede Bewegung. BELEBT: Tempo von Wasser, Lampen und Funkeln. Gehen in Metern und Drehen in Bogenmaß je Sekunde. */
const RUHE = 1.35, BELEBT = .65, GEHEN = 2.5, LAUFEN = 2.2, DREHEN = 1.1;
/* Anlaufen, gleichmäßig gehen, auslaufen. a ist der Anteil von Anlauf und Auslauf. */
const gang = (t, a) => { const v = 1 / (1 - a); return t < a ? v * t * t / 2 / a : t > 1 - a ? 1 - v * (1 - t) * (1 - t) / 2 / a : v * (t - a / 2); };
const kurz = w => Math.atan2(Math.sin(w), Math.cos(w));

export function weltBauen(flaeche, { ruhig, leistung, beiVerlust, beiZurueck, beiLangsam }) {
  const renderer = new T.WebGLRenderer({ canvas: flaeche, antialias: true, powerPreference: "high-performance" });
  renderer.autoClear = false; renderer.info.autoReset = false;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  const HOECHSTENS = Math.min(window.devicePixelRatio || 1, 1.5), MINDESTENS = Math.min(.8, HOECHSTENS);
  let dichte = HOECHSTENS;                             // so fein wird gezeichnet, solange sich das Bild bewegt
  renderer.setPixelRatio(dichte);

  const muster = musterBauen(), mat = materialien(muster);
  const hof = hofBauen(mat, renderer), innen = gebetsraumBauen(mat, renderer), kirche = kircheBauen(renderer), himmel = himmelBauen(hof.szene);
  const kamera = new T.PerspectiveCamera(SICHT, 1, .08, 200);
  kamera.rotation.order = "YXZ";

  const k = { ort: new T.Vector3(0, 1.55, 11.6), gier: 0, nick: 0, unten: 0 };   // unten: so viele Punkte verdeckt die Karte
  let breite = 1, hoehe = 1, schmutzig = true, laeuft = false, wo = "moschee", zeit = NACHMITTAG, tuerOffen = 0, untenZiel = 0;
  const neu = () => { schmutzig = true; };

  function groesse() {
    breite = flaeche.clientWidth || 1; hoehe = flaeche.clientHeight || 1;
    renderer.setSize(breite, hoehe, false);
    kamera.aspect = breite / hoehe; neu();
    if (laeuft) zeichnen();                            // sofort, damit Bild, Schilder und Trefferflächen immer zusammenpassen
  }
  /* Ohne Vollbild ändert Safari die Höhe, manchmal ohne Bescheid zu geben. */
  const massePruefen = () => { if (flaeche.clientWidth && (flaeche.clientWidth !== breite || flaeche.clientHeight !== hoehe)) groesse(); };

  /* ---------------- Bewegungen ---------------- */
  const ablaeufe = new Set(), leben = new Set();
  let lebenszeit = 0, zuletztBelebt = 0;
  function ablauf(ms, tun, genau) {
    if (!laeuft) { tun(1, 1); neu(); return Promise.resolve(); }      // steht die Ansicht still, gilt sofort das Ende
    return new Promise(fertig => { ablaeufe.add({ ms: genau ? ms : ms * RUHE, tun, t: 0, fertig }); neu(); });
  }
  function ablaeufeWeiter(dt) {
    for (const a of [...ablaeufe]) {
      a.t += dt;
      const t = Math.min(1, a.t / a.ms);
      a.tun(sanft(t), t); neu();
      if (t >= 1) { ablaeufe.delete(a); a.fertig(); }
    }
  }
  const blickAuf = (von, ziel) => { const x = ziel[0] - von[0], y = ziel[1] - von[1], z = ziel[2] - von[2]; return { gier: Math.atan2(-x, -z), nick: Math.atan2(y, Math.hypot(x, z)) }; };

  /* Gleichmäßig an den Punkten entlang, die Ecken leicht abgerundet */
  function strecke(von, nach, weg) {
    let p = (weg || []).slice(1, -1).map(([x, z]) => new T.Vector3(x, 0, z));
    p = [von.clone(), ...p, nach.clone()];
    for (let i = p.length - 2; i > 0; i--) {
      const a = p[i], r = Math.min(.35, a.distanceTo(p[i - 1]) / 3, a.distanceTo(p[i + 1]) / 3), zu = q => a.clone().add(q.clone().sub(a).setY(0).setLength(r));
      p.splice(i, 1, zu(p[i - 1]), zu(p[i + 1]));
    }
    const l = [0]; for (let i = 1; i < p.length; i++) l.push(l[i - 1] + Math.hypot(p[i].x - p[i - 1].x, p[i].z - p[i - 1].z, p.length > 2 ? 0 : p[i].y - p[i - 1].y));
    const lang = l[l.length - 1];
    return { lang, an(t, o) {
      const s = t * lang; let i = 1; while (i < p.length - 1 && l[i] < s) i++;
      const u = l[i] > l[i - 1] ? (s - l[i - 1]) / (l[i] - l[i - 1]) : 1;
      o.lerpVectors(p[i - 1], p[i], t >= 1 ? 1 : u); o.y = von.y + (nach.y - von.y) * t;
    } };
  }

  let gesperrt = 0;
  /* weg: Punkte [x, z] am Boden, wenn es nicht geradeaus geht */
  async function fahren(ort, blick, weg) {
    const ziel = blick ? blickAuf(ort, blick) : { gier: k.gier, nick: k.nick * .35 };
    const von = { o: k.ort.clone(), g: k.gier, n: k.nick }, nach = new T.Vector3(...ort), dg = kurz(ziel.gier - k.gier);
    gesperrt++; wischen = null;
    if (ruhig.matches) {
      flaeche.style.opacity = 0; await new Promise(r => setTimeout(r, 420));
      k.ort.copy(nach); k.gier = ziel.gier; k.nick = ziel.nick; neu(); flaeche.style.opacity = 1;
      await new Promise(r => setTimeout(r, 420));
    } else {
      const bahn = strecke(von.o, nach, weg), ms = Math.max(900, 500 + bahn.lang / GEHEN * 1000, 500 + Math.abs(dg) / DREHEN * 1000), rampe = Math.min(.5, 700 / ms);
      await ablauf(ms, (_, z) => { const t = gang(z, rampe); bahn.an(t, k.ort); k.gier = von.g + dg * t; k.nick = von.n + (ziel.nick - von.n) * t; }, true);
    }
    gesperrt--;
  }
  /* ---------------- Frei gehen mit dem Laufkreis ----------------
     regel: { an(): darf man gerade gehen?, darf(x, z): ist dort Platz?, weiter(angehalten) } */
  let regel = null, stabDa = false, beiStab = () => {}, meldung = 0, unterwegs = false;
  const stab = [0, 0], tempo = [0, 0];                 // Kreis: rechts und vorwärts von -1 bis 1, Tempo in Metern je Sekunde
  function laufen(dt) {
    const da = !!regel && regel.an(); if (da !== stabDa) { stabDa = da; beiStab(da); }
    const geht = da && !gesperrt, s = Math.sin(k.gier), c = Math.cos(k.gier), z = 1 - Math.exp(-dt / 160);
    const soll = geht ? [(stab[0] * c - stab[1] * s) * LAUFEN, (-stab[0] * s - stab[1] * c) * LAUFEN] : [0, 0];
    if (!geht) tempo[0] = tempo[1] = 0;
    for (const i of [0, 1]) tempo[i] += (soll[i] - tempo[i]) * z;
    const v = Math.hypot(...tempo);
    if (v < .03) { if (unterwegs) { unterwegs = false; tempo[0] = tempo[1] = 0; if (geht) regel.weiter(true); } return; }
    unterwegs = true;
    /* Ist der Weg versperrt, geht es schräg daran entlang. In der Tür rückt man zur Mitte. */
    const [a, b] = tempo.map(x => x * dt / 1000), { x, z: y } = k.ort, versuche = [[a, b]];
    for (const w of [.35, -.35, .7, -.7]) versuche.push([(a * Math.cos(w) - b * Math.sin(w)) * Math.cos(w), (a * Math.sin(w) + b * Math.cos(w)) * Math.cos(w)]);
    versuche.push([a, 0], [0, b]);
    if (wo === "moschee" && Math.abs(b) > Math.abs(a) && Math.abs(x) < 1.35 && y > -1.7 && y < 2.2) versuche.splice(1, 0, [-Math.sign(x) * Math.min(Math.abs(x), Math.abs(b)), 0]);
    const weg = versuche.find(([p, q]) => Math.hypot(p, q) > 1e-4 && regel.darf(x + p, y + q));
    if (weg) { k.ort.x += weg[0]; k.ort.z += weg[1]; neu(); } else tempo[0] = tempo[1] = 0;
    if ((meldung += dt) > 200) { meldung = 0; regel.weiter(false); }
  }
  function stellen(ort, blick) { const b = blickAuf(ort, blick); k.ort.set(...ort); k.gier = b.gier; k.nick = b.nick; neu(); }

  /* ---------------- Antippen ----------------
     ziele: { id, art, box | punkt, aktiv(), tun(), teil }  */
  let ziele = [];
  const v = new T.Vector3();
  function aufSchirm(x, y, z) {
    v.set(x, y, z).project(kamera);
    return v.z > 1 || v.z < -1 ? null : [(v.x + 1) / 2 * breite, (1 - v.y) / 2 * hoehe];
  }
  function rahmen(z) {
    let e;
    if (z.box) { const [a, b] = z.box; e = []; for (const x of [a[0], b[0]]) for (const y of [a[1], b[1]]) for (const w of [a[2], b[2]]) e.push(aufSchirm(x, y, w)); }
    else { const p = z.punkt(), r = z.radius || .2; e = [aufSchirm(p.x, p.y, p.z)]; if (e[0]) for (const [i, j] of [[-r, 0], [r, 0], [0, -r], [0, r]]) e.push(aufSchirm(p.x + i * Math.cos(k.gier), p.y + (z.liegt ? 0 : j), p.z - i * Math.sin(k.gier) + (z.liegt ? j : 0))); }
    e = e.filter(Boolean);
    if (!e.length) return null;
    let x1 = Math.min(...e.map(p => p[0])), x2 = Math.max(...e.map(p => p[0])), y1 = Math.min(...e.map(p => p[1])), y2 = Math.max(...e.map(p => p[1]));
    return { x1, x2, y1, y2 };
  }
  /* Wie weit liegt eine Stelle neben der Fläche? 0 heißt: mitten drin */
  const daneben = (r, x, y) => Math.hypot(Math.max(r.x1 - x, 0, x - r.x2), Math.max(r.y1 - y, 0, y - r.y2));
  /* Steht das Schild eines Dings unter dem Finger, ist das Ding gemeint. */
  function amSchild(x, y, liste) {
    const o = flaeche.getBoundingClientRect();
    for (const s of schilder) {
      if (s.el.hidden || s.el.style.visibility === "hidden") continue;
      const e = s.el.getBoundingClientRect(), p = s.punkt(), q = p && aufSchirm(p.x, p.y, p.z);
      if (!q || !e.width || daneben({ x1: e.left - o.left, x2: e.right - o.left, y1: e.top - o.top, y2: e.bottom - o.top }, x, y) > 8) continue;
      let best = null, weit = 110;
      for (const { z, r } of liste) { const d = daneben(r, ...q); if (z.art !== "weg" && d < weit) { weit = d; best = z; } }
      if (best) return best;
    }
    return null;
  }
  /* Zeigt der Finger wirklich auf die Station? Weiter weg darf man mehr danebenliegen. Sonst ist der Boden daneben gemeint. */
  const kiste = new T.Box3(), linie = new T.Ray();
  function gemeint(z, s) {
    if (z.art !== "station") return true;
    const [a, b] = z.box; kiste.makeEmpty().expandByPoint(v.set(...a)).expandByPoint(v.set(...b));
    const mehr = .12 + .035 * kiste.distanceToPoint(s.auge), flach = kiste.max.y <= .3;     // ein Teppich liegt flach am Boden
    kiste.expandByScalar(mehr); if (flach) kiste.max.y = .05;
    return kiste.containsPoint(s.auge) || !!linie.set(s.auge, s.richtung).intersectBox(kiste, v);
  }
  function treffer(x, y, passt = () => true) {
    const liste = [], s = strahl(x, y);
    for (const z of ziele) { if (!z.aktiv() || !passt(z) || !gemeint(z, s)) continue; const r = rahmen(z); if (r) liste.push({ z, r, d: daneben(r, x, y) }); }
    /* Kleines gewinnt vor Großem, Genaues vor Ungefährem. */
    let best = null, klein = Infinity, nah = null, weit = DANEBEN;
    for (const { z, r, d } of liste) {
      const weg = z.art === "weg", [fb, fh] = weg ? STERN : [FINGER, FINGER], b = Math.max(fb, r.x2 - r.x1), h = Math.max(fh, r.y2 - r.y1);
      if (Math.abs(x - (r.x1 + r.x2) / 2) <= b / 2 && Math.abs(y - (r.y1 + r.y2) / 2) <= h / 2) { const wert = Math.sqrt(b * h) + d * (weg ? 1.5 : 4); if (wert < klein) { klein = wert; best = { z, d }; } }
      else if (d < weit) { weit = d; nah = z; }
    }
    if (best && best.d === 0) return best.z;
    return amSchild(x, y, liste) || (best ? best.z : nah);
  }
  /* Ein Tipp ins Leere: Das Spiel zeigt dann, wie man geht. */
  let beiBoden = () => {};
  const strahl = (x, y) => ({ auge: kamera.position.clone(), richtung: new T.Vector3(x / breite * 2 - 1, 1 - y / hoehe * 2, .5).unproject(kamera).sub(kamera.position).normalize() });
  /* Kleiner Ring unter dem Finger: Der Tipp ist angekommen. */
  function ring(x, y) {
    const r = document.createElement("i"); r.className = "tipp-ring"; r.style.left = x + "px"; r.style.top = y + "px";
    flaeche.after(r); setTimeout(() => r.remove(), 450);
  }

  /* ---------------- Tragen: immer nur ein Teil ---------------- */
  let hand = null, beiHand = () => {};
  function nehmen(teil) {
    if (hand) zuruecklegen();
    hand = { teil, ort: teil.netz.position.clone(), dreh: teil.netz.quaternion.clone(), finger: null };
    beiHand(teil); neu();
  }
  function loslassen() { hand = null; beiHand(null); }
  function ablegenBei(ort, dreh = [0, 0, 0]) {
    const h = hand; if (!h) return Promise.resolve();
    hand = null; beiHand(null);
    return gleiten(h.teil.netz, new T.Vector3(...ort), new T.Quaternion().setFromEuler(new T.Euler(...dreh)));
  }
  function zuruecklegen() { const h = hand; if (!h) return Promise.resolve(); hand = null; beiHand(null); return gleiten(h.teil.netz, h.ort, h.dreh); }
  function gleiten(netz, ort, dreh, ms = 600) {
    const a = netz.position.clone(), b = netz.quaternion.clone(), g = netz.scale.x;
    return ablauf(ms, t => { netz.position.lerpVectors(a, ort, t); netz.quaternion.slerpQuaternions(b, dreh, t); netz.scale.setScalar(g + (1 - g) * t); });
  }
  const hq = new T.Quaternion(), handHoehe = () => hoehe - k.unten - (k.unten > 40 ? 78 : 165), handSeite = () => breite * ((hand && hand.teil.seite) || .5);
  /* Punkt am Boden (Höhe h) unter einer Stelle auf dem Bildschirm */
  function amBoden(x, y, h = 0) {
    v.set(x / breite * 2 - 1, 1 - y / hoehe * 2, .5).unproject(kamera).sub(kamera.position);
    if (v.y > -.001) return null;
    const t = (h - kamera.position.y) / v.y; return kamera.position.clone().addScaledVector(v, t);
  }
  function handHalten(dt) {
    if (!hand) return;
    const [x, y] = hand.finger || [handSeite(), handHoehe()], d = 1.25;
    v.set(x / breite * 2 - 1, 1 - y / hoehe * 2, .5).unproject(kamera).sub(kamera.position).normalize().multiplyScalar(d).add(kamera.position);
    const n = hand.teil.netz, z = 1 - Math.exp(-dt / 90), g = hand.teil.gross || .5;
    if (n.position.distanceToSquared(v) > 1e-5 || Math.abs(n.scale.x - g) > .002) neu();
    n.position.lerp(v, z); n.scale.setScalar(n.scale.x + (g - n.scale.x) * z);
    hq.setFromEuler(new T.Euler(k.nick, k.gier + (hand.teil.schraeg || 0), 0, "YXZ")); n.quaternion.slerp(hq, z);
  }

  /* ---------------- Finger ---------------- */
  let wischen = null, beiWischen = () => {};
  const anHand = p => !!hand && Math.abs(p[0] - handSeite()) < 100 && Math.abs(p[1] - handHoehe()) < 70;
  /* Es zählt immer der zuletzt aufgesetzte Finger. So stört eine Hand nicht, die am Rand aufliegt. */
  flaeche.addEventListener("pointerdown", e => {
    if (!laeuft || (e.button || 0) > 0 || (wischen && wischen.traegt)) return;
    massePruefen();
    try { flaeche.setPointerCapture(e.pointerId); } catch (f) { /* geht auch ohne */ }
    const p = stelle(e);
    wischen = { id: e.pointerId, seit: performance.now(), x: p[0], y: p[1], sx: p[0], sy: p[1], gezogen: false, anHand: anHand(p), teil: gesperrt ? null : treffer(...p, z => z.art === "teil"), griff: gesperrt ? null : treffer(...p, z => z.art === "griff") };
  });
  flaeche.addEventListener("pointermove", e => {
    const w = wischen; if (!w || e.pointerId !== w.id) return;
    const p = stelle(e);
    if (!w.gezogen) {
      if (Math.hypot(p[0] - w.sx, p[1] - w.sy) < ZIEHEN) return;
      w.gezogen = true;
      if (w.teil && w.teil.teil && (!hand || hand.teil !== w.teil.teil)) nehmen(w.teil.teil);
      w.traegt = (!!w.teil || w.anHand) && !!hand;
      if (w.griff && !w.traegt) w.griff.start(w.sx, w.sy);
    }
    if (w.traegt) { if (hand) hand.finger = [p[0], p[1] - 24]; neu(); return; }
    if (w.griff) { w.griff.ziehen(...p); neu(); return; }
    if (!gesperrt) {
      const proPunkt = SICHT * Math.PI / 180 / hoehe;
      if (wo === "beide") {
        const h = haelften[w.sx < breite / 2 ? 0 : 1], halt = (x, m, r) => Math.max(m - r, Math.min(m + r, x));
        h.gier = halt(h.gier + (p[0] - w.x) * proPunkt, h.mitte.gier, .8); h.nick = halt(h.nick + (p[1] - w.y) * proPunkt, h.mitte.nick, .35);
        neu(); w.x = p[0]; w.y = p[1]; return;
      }
      k.gier += (p[0] - w.x) * proPunkt; k.nick = Math.max(-.75, Math.min(.85, k.nick + (p[1] - w.y) * proPunkt));
      w.weit = (w.weit || 0) + Math.abs(p[0] - w.x); if (w.weit > 60) beiWischen();
      neu();
    }
    w.x = p[0]; w.y = p[1];
  });
  flaeche.addEventListener("pointerup", e => {
    const w = wischen; if (!w || e.pointerId !== w.id) return;
    wischen = null;
    const p = stelle(e), weg = Math.hypot(p[0] - w.sx, p[1] - w.sy);
    if (w.traegt) {
      if (!hand) return;
      hand.finger = null; neu();
      const z = weg < WACKELN && !w.anHand ? null : treffer(...p, q => q.art === "ziel") || treffer(p[0], p[1] - 30, q => q.art === "ziel");
      if (z) z.tun(); else if (weg >= WACKELN && !w.anHand) zuruecklegen();     // nur gewackelt: Das Teil bleibt in der Hand.
      return;
    }
    /* Ein kurzer Tipp darf etwas verrutschen. */
    if (gesperrt || (w.gezogen && (weg >= WACKELN || performance.now() - w.seit > KURZ))) return;
    const o = [w.sx, w.sy], z = treffer(...o);
    if (!(z && z.art === "ziel") && anHand(o)) return void zuruecklegen();
    if (z) { ring(...o); z.tun(); } else if (!hand && wo !== "beide") beiBoden();
  });
  flaeche.addEventListener("pointercancel", e => { if (wischen && wischen.id !== e.pointerId) return; if (wischen && wischen.traegt) zuruecklegen(); wischen = null; });
  const stelle = e => { const r = flaeche.getBoundingClientRect(); return [(e.clientX - r.left) * breite / (r.width || 1), (e.clientY - r.top) * hoehe / (r.height || 1)]; };

  /* ---------------- Schilder aus HTML, die an Dingen haften ---------------- */
  const schilder = new Set();
  function haften(el, punkt, { mitte = true } = {}) {
    const s = { el, punkt: typeof punkt === "function" ? punkt : () => punkt, mitte }; schilder.add(s); neu();
    return () => { schilder.delete(s); el.remove(); };
  }
  function schilderStellen() {
    for (const s of schilder) {
      const p = wo === "beide" ? null : s.punkt(), q = p && aufSchirm(p.x, p.y, p.z), da = !!q && laeuft;
      s.el.style.visibility = da ? "" : "hidden";
      if (da) s.el.style.transform = `translate(${q[0].toFixed(1)}px, ${q[1].toFixed(1)}px) translate(-50%, -50%)`;
    }
  }

  /* ---------------- Sterne am Boden und Leuchten der Stationen ---------------- */
  const wegMat = new T.MeshBasicMaterial({ map: muster.wegstern, transparent: true, depthWrite: false, toneMapped: false });
  const wege = {};
  for (const [name, w] of Object.entries(WEGPUNKTE)) {
    const n = new T.Mesh(new T.PlaneGeometry(.78, .78), wegMat);
    n.rotation.x = -Math.PI / 2; n.position.set(w.ort[0], w.raum === "tuer" ? .09 : .035, w.ort[1]); n.renderOrder = 3; n.visible = false;
    (w.raum === "gebetsraum" ? innen : hof).szene.add(n); wege[name] = n;
  }
  const scheine = {};
  for (const [nr, o] of Object.entries(ORTE)) {
    const sp = new T.Sprite(new T.SpriteMaterial({ map: muster.schein, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: .3 }));
    sp.position.set(...o.leuchten.slice(0, 3)); sp.scale.setScalar(o.leuchten[3]); sp.renderOrder = 4;
    (o.raum === "hof" ? hof : innen).szene.add(sp); scheine[nr] = sp;
  }

  /* ---------------- Zeichnen ---------------- */
  const kegel = new T.Frustum(), pm = new T.Matrix4(), tuerKasten = new T.Box3(new T.Vector3(-1, 0, -.4), new T.Vector3(1, 3.2, .1));
  /* Jeder Raum hat eigenes Licht. Seine Schatten werden nur neu berechnet, wenn sich dort etwas ändert. */
  const alt = { hof: true, innen: true, kirche: true };
  renderer.toneMapping = T.NeutralToneMapping;
  function malen(name) {
    renderer.shadowMap.needsUpdate = alt[name]; alt[name] = false;
    renderer.render({ hof, innen, kirche }[name].szene, kamera);
  }
  /* Moschee und Kirche nebeneinander: jede Hälfte hat ihren eigenen Blick */
  let haelften = [];
  function nebeneinander(liste) { haelften = liste.map(h => { const b = blickAuf(h.kamera, h.blick); return { ...h, ...b, mitte: { ...b } }; }); wo = "beide"; neu(); }
  function beideZeichnen() {
    const b = Math.floor(breite / 2), ort = new T.Vector3();
    renderer.info.reset(); renderer.clear(); renderer.setScissorTest(true);
    haelften.forEach((h, i) => {
      renderer.setViewport(i * b, 0, b, hoehe); renderer.setScissor(i * b, 0, b, hoehe);
      kamera.position.copy(ort.set(...h.kamera)); kamera.rotation.set(h.nick, h.gier, 0);
      kamera.setViewOffset(b, hoehe, 0, k.unten / 2, b, hoehe); kamera.updateMatrixWorld();
      if (h.raum === "kirche") return malen("kirche");
      if (h.raum === "hof") { himmel.mitnehmen(ort); malen("hof"); if (!tuerOffen) return; }
      malen("innen");
    });
    renderer.setScissorTest(false); renderer.setViewport(0, 0, breite, hoehe);
  }
  function zeichnen() {
    if (wo === "beide") { beideZeichnen(); schilderStellen(); if (beiBild) beiBild(); return; }
    kamera.position.copy(k.ort); kamera.rotation.set(k.nick, k.gier, 0);
    kamera.setViewOffset(breite, hoehe, 0, k.unten / 2, breite, hoehe);
    kamera.updateMatrixWorld();
    renderer.info.reset(); renderer.clear();
    if (wo === "kirche") malen("kirche");
    else {
      const z = k.ort.z, schwelle = z < 1 && z > -1.4;
      const durchTuer = (tuerOffen > 0 || z <= -.36) && (schwelle || kegel.setFromProjectionMatrix(pm.multiplyMatrices(kamera.projectionMatrix, kamera.matrixWorldInverse)).intersectsBox(tuerKasten));
      if (z > -.36 || durchTuer) { himmel.mitnehmen(k.ort); malen("hof"); }
      if (z <= -.36 || durchTuer) malen("innen");
    }
    schilderStellen(); if (beiBild) beiBild();
  }
  let beiBild = null;

  /* ---------------- Uhrwerk und Leistung ---------------- */
  let letzte = 0, puls = 0, gezeichnet = 0, bilder = [], langsam = 0, gesenkt = 0, angeboten = false, ruckler = 0;
  const verlauf = [];
  /* Bewegt sich das Bild, wird so fein gezeichnet, wie das Gerät es flüssig schafft. Im Stehen ist es wieder ganz scharf. */
  let jetzt = dichte, ruheSeit = 0, deckel = HOECHSTENS, schnell = 0;
  function schaerfe(bewegt, t) {
    if (bewegt || (leben.size && !ruhig.matches)) ruheSeit = t;
    const soll = t - ruheSeit < 160 ? dichte : HOECHSTENS;
    if (soll === jetzt) return;
    jetzt = soll; renderer.setPixelRatio(jetzt); renderer.setSize(breite, hoehe, false); schmutzig = true;
  }
  function takt(t) {
    if (!laeuft) return;
    requestAnimationFrame(takt);
    const vorher = letzte, dt = letzte ? t - letzte : 16; letzte = t;
    if (dt > 400) { bilder = []; }                    // App war im Hintergrund
    const schritt = Math.min(dt, 60);
    ablaeufeWeiter(schritt); laufen(schritt);
    if (Math.abs(untenZiel - k.unten) > .5) { k.unten += (untenZiel - k.unten) * (ruhig.matches ? 1 : 1 - Math.exp(-schritt / 130)); neu(); } else k.unten = untenZiel;
    handHalten(schritt);
    const bewegt = schmutzig; let belebt = false;
    schaerfe(bewegt, t);
    if (leben.size && !ruhig.matches && t - zuletztBelebt > 28) { belebt = true; lebenszeit += Math.min(.1, (t - zuletztBelebt) / 1000) * BELEBT; zuletztBelebt = t; for (const f of leben) f(lebenszeit); neu(); }
    if (t - puls > 110) {                             // leises Leuchten mit wenigen Bildern
      puls = t;
      const a = ruhig.matches ? .5 : .5 + .5 * Math.sin(t / 900);
      wegMat.opacity = .72 + .28 * a;
      for (const s of Object.values(scheine)) s.material.opacity = .1 + .26 * a;
      if (wo !== "beide") neu();
    }
    if (schmutzig || leistung) { schmutzig = false; zeichnen(); if ((bewegt || belebt || leistung) && gezeichnet === vorher) messen(dt, t); gezeichnet = t; }
  }
  function messen(dt, t) {
    if (dt > 400) return;
    if (dt > 180 && ++ruckler < 4) { bilder = []; return; }      // einzelne Ruckler beim Aufbauen zählen nicht
    if (dt <= 180) ruckler = 0;
    bilder.push(dt);
    let summe = bilder.reduce((a, b) => a + b, 0);
    if (summe < 1000) return;
    const fps = bilder.length * 1000 / summe; bilder = [];
    verlauf.push([t, fps]); while (verlauf.length && verlauf[0][0] < t - 60000) verlauf.shift();
    /* Ziel sind mindestens 35 Bilder in der Sekunde: zu langsam wird stufenweise gröber, sehr flüssig wieder feiner. */
    if (fps < 34 && dichte > MINDESTENS) { schnell = 0; if (++langsam >= 2) { dichte = Math.max(MINDESTENS, dichte * (fps < 24 ? .75 : .88)); deckel = dichte; langsam = 0; gesenkt = t; } }
    else if (fps < 20 && dichte <= MINDESTENS) { if (t - gesenkt > 2000 && ++langsam >= 5 && !angeboten) { angeboten = true; beiLangsam(); } }
    else { langsam = 0; if (fps > 52 && dichte < HOECHSTENS) { if (++schnell >= 4) { schnell = 0; if (dichte < deckel || t - gesenkt > 25000) { dichte = Math.min(HOECHSTENS, dichte * 1.12); deckel = Math.max(deckel, dichte); gesenkt = t; } } } else schnell = 0; }
    if (leistung) leistung({ fps, tief: Math.min(...verlauf.map(x => x[1])), aufrufe: renderer.info.render.calls, dreiecke: renderer.info.render.triangles, dichte: Math.round(jetzt * 100) / 100 });
  }

  flaeche.addEventListener("webglcontextlost", e => { e.preventDefault(); beiVerlust(); });
  flaeche.addEventListener("webglcontextrestored", () => { alt.hof = alt.innen = alt.kirche = true; for (const r of [hof, innen, kirche]) r.neuSpiegeln(); neu(); beiZurueck(); });
  document.addEventListener("visibilitychange", () => { letzte = 0; bilder = []; stab[0] = stab[1] = 0; if (wischen && wischen.traegt) zuruecklegen(); wischen = null; neu(); });

  const welt = {
    T, k, hof, innen, kirche, renderer, nebeneinander, fahren, stellen, ablauf, haften, nehmen, loslassen, ablegenBei, zuruecklegen, wege, scheine, neu, groesse, aufSchirm,
    set ziele(z) { ziele = z; }, get ziele() { return ziele; },
    get hand() { return hand && hand.teil; }, set beiHand(f) { beiHand = f; }, set beiWischen(f) { beiWischen = f; }, set beiBoden(f) { beiBoden = f; }, set laufRegel(r) { regel = r; }, set beiStab(f) { beiStab = f; },
    stab(x, y) { stab[0] = x; stab[1] = y; neu(); },
    get gesperrt() { return gesperrt > 0; }, sperren(an) { gesperrt += an ? 1 : -1; },
    get wo() { return wo; }, set wo(w) { wo = w; neu(); },
    karteHoch(px, sofort) { untenZiel = px; if (sofort) k.unten = px; neu(); },
    get zeit() { return zeit; },
    sonnenbahn(an) { himmel.bahn(an); himmel.stellen(zeit, hof); alt.hof = true; neu(); },
    zeitStellen(h) { zeit = h; himmel.stellen(h, hof); alt.hof = true; neu(); },
    sonnenBlick(h) { const w = (sonnenGrad(h) - 134) * Math.PI / 180; return -w; },
    tuer(t) {
      tuerOffen = t; hof.fluegel[0].rotation.y = t * 1.75; hof.fluegel[1].rotation.y = -t * 1.75; hof.tuerlicht(t);
      alt.hof = true; neu();
    },
    mat, muster, gleiten, amBoden, set beiBild(f) { beiBild = f; }, get masse() { return [breite, hoehe]; }, kamera,
    get tuerOffen() { return tuerOffen; },
    an() { if (laeuft) return; laeuft = true; letzte = 0; bilder = []; groesse(); requestAnimationFrame(takt); },
    aus() { laeuft = false; stab[0] = stab[1] = 0; for (const a of [...ablaeufe]) { ablaeufe.delete(a); a.tun(1, 1); a.fertig(); } if (wischen && wischen.traegt) zuruecklegen(); wischen = null; },
    /* Kleine Bewegungen, solange etwas zu sehen ist. Gibt eine Funktion zurück, die sie beendet. */
    lebe(tun) { leben.add(tun); tun(lebenszeit); neu(); return () => leben.delete(tun); },
    get pixelhoehe() { return hoehe * renderer.getPixelRatio(); },
    get laeuft() { return laeuft; }
  };
  groesse(); welt.zeitStellen(NACHMITTAG);
  /* Einmal alles zeichnen, damit später nichts ruckelt */
  for (const s of [hof.szene, innen.szene, kirche.szene]) renderer.compile(s, kamera);
  for (const t of Object.values(muster)) renderer.initTexture(t);
  welt.NACHMITTAG = NACHMITTAG;
  return welt;
}

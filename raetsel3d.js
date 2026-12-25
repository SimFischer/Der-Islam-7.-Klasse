/* Die Rätsel im Raum, eine Funktion für jeden Teil einer Station.
   Texte und Lösungen stehen in inhalte.js, Blickpunkte in stationen.js.
   Was ein Rätsel aufbaut, meldet es mit k3.weg() ab. Danach ist die Moschee wieder leer. */
import * as T from "./vendor/three/three.module.min.js";
import { F, Sammler, sternForm, flach } from "./bauteile.js";
import { TAFEL_Y } from "./moschee.js";
import { tafel, tafelBild, brettMit, kachelBild } from "./muster.js";
import { richtung } from "./himmel.js";

const W = Math.PI / 2, V = (...a) => new T.Vector3(...a);
/* Erst neigen, dann drehen */
const lage = (neig = 0, gier = 0, roll = 0) => new T.Quaternion().setFromEuler(new T.Euler(neig, gier, roll, "YXZ"));

export function raetselBauen(k3) {
  const { welt, app, hof, innen, kirche, D, weg, ziel } = k3, I = app.T, warte = app.warte, bau = app.bau;
  const langsam = ms => app.ruhig.matches ? 200 : ms;
  const kurz = ms => k3.warte(ms);              // false, wenn das Rätsel inzwischen verlassen wurde

  /* ================= Werkzeug ================= */
  function entsorgen(n) {
    n.removeFromParent();
    n.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.userData && o.material.userData.eigen) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } });
  }
  function stelle(netz, szene, ort = [0, 0, 0], q) {
    netz.position.set(...ort); if (q) netz.quaternion.copy(q);
    szene.add(netz); weg(() => entsorgen(netz)); welt.neu(); return netz;
  }
  function moebel(szene, ort, winkel, bauen) {
    const g = new T.Group(), s = new Sammler(welt.mat); bauen(s); s.bauen(g);
    return stelle(g, szene, ort, lage(0, winkel));
  }
  const farbig = (farbe, mehr = {}) => { const m = new T.MeshBasicMaterial({ color: farbe, ...mehr }); m.userData.eigen = true; return m; };
  const kasten = netz => { const b = new T.Box3().setFromObject(netz); return [b.min.toArray(), b.max.toArray()]; };
  const schild = (text, punkt, klasse = "ding-name") => { const el = app.schild(text, klasse); weg(welt.haften(el, typeof punkt === "function" ? punkt : () => punkt)); return el; };
  const ueber = (netz, h) => { const p = V(); return () => p.copy(netz.position).setY(netz.position.y + h); };
  const fahre = name => welt.fahren(BLICKE[name].kamera, BLICKE[name].blick);
  const vorAugen = m => V(0, .15, .5).unproject(welt.kamera).sub(welt.kamera.position).normalize().multiplyScalar(m).add(welt.kamera.position);
  const heimMerken = t => { t.heim = { ort: t.netz.position.clone(), q: t.netz.quaternion.clone() }; return t; };
  const heim = t => welt.gleiten(t.netz, t.heim.ort, t.heim.q);

  /* Karte am unteren Rand mit Frage, Hinweis und Knopf */
  function aufgabe(daten, weiter, { frage = daten.frage3d || daten.frage, feld, hinweis = daten.anleitung3d } = {}) {
    k3.aufraeumen();
    const { hinweis: h, fuss, spiel } = app.rahmen(() => { k3.aufraeumen(); weiter(); });
    k3.karte([bau("h2", { class: "frage" }, frage), feld, h, fuss].filter(Boolean));
    if (hinweis) spiel.hinweis([["", hinweis]]);
    return spiel;
  }

  /* Teile an ihren Platz tragen. Falsches kommt zurück, Richtiges bleibt. */
  function ablegen({ teile, plaetze, passt, falsch, fertig, beiPassend, noetig = teile.length }) {
    let drin = 0;
    for (const t of teile) {
      heimMerken(t); t.fest = false;
      ziel({ art: "teil", teil: t, get box() { return kasten(t.netz); }, aktiv: () => !t.fest && !welt.hand, tun: () => welt.nehmen(t) });
    }
    for (const p of plaetze) ziel({ art: "ziel", box: p.box, aktiv: () => !p.zu && teile.includes(welt.hand), tun: async () => {
      const t = welt.hand, l = p.wo(t);
      welt.sperren(true); welt.loslassen();
      await welt.gleiten(t.netz, l.ort, l.q);
      if (passt(t, p)) {
        t.fest = true; drin++; p.menge = (p.menge || 0) + 1; if (p.einzeln) p.zu = true;
        if (t.marke) t.marke.remove();
        if (beiPassend) await beiPassend(t, p, drin);
        welt.sperren(false);
        if (drin === noetig) fertig();
      } else {
        falsch(t, t.hilfe); await warte(langsam(650)); await heim(t);
        welt.sperren(false);
      }
    } });
  }
  /* Teile auf nummerierte Plätze legen und beliebig tauschen, geprüft wird erst auf Knopfdruck. */
  function ordnen({ teile, plaetze }) {
    const ordnung = {
      fertig: false,
      voll: () => teile.every(t => t.platz >= 0),
      folge: () => plaetze.map((_, i) => teile.findIndex(t => t.platz === i)),
      /* Verrät nur das erste Teil, das falsch liegt, und legt es zurück. Alles andere bleibt. */
      verraten(marke) {
        const t = teile.filter(a => a.platz !== a.nr).sort((a, b) => a.nr - b.nr).sort((a, b) => !!a.marke - !!b.marke)[0];
        if (t) { t.platz = -1; heim(t); if (!t.marke) t.marke = marke(t); }
        return true;
      }
    };
    for (const t of teile) {
      heimMerken(t); t.platz = -1;
      ziel({ art: "teil", teil: t, get box() { return kasten(t.netz); }, aktiv: () => !ordnung.fertig && !welt.hand, tun: () => welt.nehmen(t) });
    }
    plaetze.forEach((p, i) => ziel({ art: "ziel", box: p.box, aktiv: () => !ordnung.fertig && teile.includes(welt.hand), tun: () => {
      const t = welt.hand, alt = t.platz, da = teile.find(a => a !== t && a.platz === i);
      welt.loslassen(); t.platz = i; welt.gleiten(t.netz, p.ort, p.q);
      if (da) { da.platz = alt; if (alt >= 0) welt.gleiten(da.netz, plaetze[alt].ort, plaetze[alt].q); else heim(da); }
    } }));
    return ordnung;
  }

  /* Gestell mit Überschriften, darunter liegen die Tafeln oder Bücher bereit. */
  function sortierwand(daten, blick, weiter) {
    const spiel = aufgabe(daten, weiter, { hinweis: D.sortHinweis }), { ort, winkel } = BLICKE[blick], n = daten.spalten.length, buch = daten.stil === "buch", szene = innen.szene;
    const jede = daten.spalten.map((_, i) => daten.karten.filter(k => k.spalte === i).length), reihen = Math.max(...jede), eng = n > 3;
    const b = eng ? 1 : 1.24, h = .255, takt = h + .03, breit = n * (b + .08), jeReihe = eng ? 4 : 3, vorne = Math.ceil(daten.karten.length / jeReihe);
    const yVorne = r => .3 + r * takt, yPlatz = r => .3 + vorne * takt + .1 + (reihen - 1 - r) * takt, yKopf = .3 + (vorne + reihen) * takt + .13 + (eng ? .03 : 0), kopfH = eng ? .34 : .28;
    const xS = i => (i - (n - 1) / 2) * (b + .08), xV = i => (i % jeReihe - (jeReihe - 1) / 2) * (b + .06), c = Math.cos(winkel), s0 = Math.sin(winkel);
    const punkt = (x, y, z) => V(ort[0] + x * c + z * s0, y, ort[2] - x * s0 + z * c), q = lage(0, winkel), tief = buch ? .24 : .035;
    moebel(szene, ort, winkel, s => {
      const oben = yKopf + kopfH / 2 + .05, unten = yPlatz(reihen - 1) - h / 2 - .03;
      for (let i = 0; i <= n; i++) s.brett(.05, oben, buch ? .34 : .1, [(i - n / 2) * (b + .08), oben / 2, buch ? 0 : -.06], { farbe: F.brettDunkel });
      s.kasten(breit, oben - unten, .02, "farbe", [0, (oben + unten) / 2, buch ? -.16 : -.05], { farbe: "#3b2a20" });
      for (let r = 0; r < reihen; r++) s.brett(breit, .025, buch ? .32 : .09, [0, yPlatz(r) - h / 2 - .014, 0]);
      const vb = jeReihe * (b + .06);
      for (let r = 0; r < vorne; r++) s.brett(vb, .025, buch ? .32 : .1, [0, yVorne(r) - h / 2 - .014, buch ? .3 : .2], { farbe: "#a2622f" });
      for (const w of [-1, 1]) s.brett(.05, .3 + vorne * takt - .15, buch ? .34 : .14, [w * (vb / 2 + .02), (.3 + vorne * takt - .15) / 2, buch ? .3 : .2], { farbe: F.brettDunkel });
      s.matte(Math.max(breit, vb) + .6, 1.3, "fleck", [0, .02, .1]);
    });
    daten.spalten.forEach((t, i) => stelle(tafel(t.replace(": ", ": | "), b, kopfH, { grund: "#1f5d66", tinte: "#fbf0da", rand: "#f4b557", holz: false, schrift: eng ? .1 : .14 }), szene, punkt(xS(i), yKopf, .04).toArray(), q));
    const farben = ["#94342a", "#1f5d66", "#7a4526", "#35577d", "#5c6b38", "#8a4a5c"];
    const teile = daten.karten.map((k, i) => {
      const netz = buch ? brettMit(tafelBild(k.text, b - .04, h, { grund: farben[i % 6], tinte: "#fff3d8", rand: "#f4b557", holz: false, schrift: .11 }), b - .04, h, tief) : tafel(k.text, b, h, { schrift: eng ? .15 : .115 });
      stelle(netz, szene, punkt(xV(i), yVorne(vorne - 1 - Math.floor(i / jeReihe)), buch ? .3 : .22).toArray(), q);
      return { netz, spalte: k.spalte, hoch: h * .5, hilfe: { name: k.text, tipp: k.tipp }, gross: .34, seite: .5 };
    });
    const falsch = app.hilfeEinzeln(daten, spiel, t => { if (!t.marke) t.marke = schild(daten.spalten[t.spalte].split(":")[0], ueber(t.netz, t.hoch), "ding-name zeigen"); });
    const plaetze = daten.spalten.map((_, i) => {
      const e = [punkt(xS(i) - b / 2, yPlatz(reihen - 1) - h / 2, -.1), punkt(xS(i) + b / 2, yKopf + kopfH / 2, .2)], box = new T.Box3().setFromPoints(e);
      return { spalte: i, box: [box.min.toArray(), box.max.toArray()], wo() { return { ort: punkt(xS(i), yPlatz(Math.min(reihen - 1, this.menge || 0)), buch ? .03 : 0), q }; } };
    });
    ablegen({ teile, plaetze, passt: (t, p) => t.spalte === p.spalte, falsch, fertig: () => spiel.geloest(daten.erklaerung) });
    fahre(blick);
  }

  /* ================= 1 Tür und Schuhregal ================= */
  function gruss(weiter) {
    const daten = I.stationen[1].raetsel[0], spiel = aufgabe(daten, weiter, { hinweis: D.tafelHinweis });
    welt.tuer(0);
    hof.staender.visible = true; weg(() => { hof.staender.visible = false; hof.tafeln.forEach(t => { t.visible = false; }); });
    schild(daten.schild, V(0, 3.62, .16), "schild");
    const teile = hof.tafeln.map((netz, i) => {
      netz.visible = true; netz.position.set(-.35, TAFEL_Y[i], 1.97); netz.quaternion.identity(); netz.scale.setScalar(1);
      return { netz, nr: i, gross: .26, seite: .18 };
    });
    const falsch = app.hilfe(daten, spiel, () => daten.antworten.forEach((a, i) => { if (a.richtig) teile[i].marke = schild(I.hilfe.loesung, ueber(teile[i].netz, .25), "ding-name zeigen"); }));
    ablegen({ teile, noetig: 1, passt: t => daten.antworten[t.nr].richtig, falsch,
      plaetze: [{ box: [[-1.1, .9, -.2], [1.1, 3.3, .1]], wo: () => ({ ort: V(0, 1.85, -.08), q: lage() }) }],
      fertig: () => { teile.forEach(t => { if (!t.fest) t.netz.visible = false; }); hof.staender.visible = false; spiel.geloest(daten.erklaerung); } });
    welt.fahren(ORTE[1].kamera, ORTE[1].blick);
  }
  function wegraeumen(weiter) {
    const daten = I.stationen[1].raetsel[1], spiel = aufgabe(daten, weiter);
    k3.sortiertGerade(true); weg(() => k3.sortiertGerade(false));
    const mehr = { ball: { gross: .8 }, kette: { gross: 1 }, rolle: { gross: .55 } };
    const teile = daten.antworten.map(a => {
      const t = { netz: k3.DINGE[a.ding].netz, ding: k3.DINGE[a.ding], richtig: !!a.richtig, hilfe: { name: a.text, tipp: a.tipp }, gross: .75, schraeg: .5, ...mehr[a.ding] };
      t.netz.position.copy(t.ding.anfang.ort); t.netz.quaternion.copy(t.ding.anfang.q);
      t.schrift = schild(a.text, ueber(t.netz, a.ding === "kette" ? -.12 : a.ding === "rolle" ? .17 : a.ding === "ball" ? -.3 : -.22));
      return t;
    });
    schild(daten.ziele[0], V(-2.5, 1.55, .6), "schild platz"); schild(daten.ziele[1], V(1.74, .74, .5), "schild platz");
    const falsch = app.hilfeEinzeln(daten, spiel, t => { t.schrift.textContent = daten.ziele[t.richtig ? 0 : 1]; t.schrift.classList.add("zeigen"); });
    ablegen({ teile, falsch, passt: (t, p) => t.richtig === p.draussen, beiPassend: t => { t.schrift.hidden = true; },
      plaetze: [
        { draussen: true, box: [[-3.3, 0, .3], [-1.7, 1.45, 1]], wo: t => t.richtig ? t.ding.ende : { ort: V(-2.5, 1.2, .8), q: lage() } },
        { draussen: false, box: [[1.25, 0, .15], [2.05, 1, .9]], wo: t => t.richtig ? { ort: V(1.62, .62, .55), q: lage() } : t.ding.ende }
      ],
      fertig: () => spiel.geloest(daten.erklaerung) });
    fahre("sortieren");
  }

  /* ================= 2 Waschplatz ================= */
  const hahnZ = i => 7.99 - i * .66;
  const waschKachel = i => { const t = I.stationen[2].raetsel[0].teile[i]; return brettMit(kachelBild(BILDCHEN[t.bild], t.text, welt.neu), .58, .58, .04); };
  function kachelnSuchen(weiter) {
    const daten = I.stationen[2].raetsel[0], spiel = aufgabe(daten, weiter, { frage: daten.suchen3d, hinweis: `${D.gefundenZahl} 0 / 4` });
    k3.suchen(true);
    const da = VERSTECKE.map((v, i) => ({ netz: stelle(waschKachel(i), hof.szene, v.ort, lage(v.dreh[0], v.dreh[1])), offen: true }));
    const hilfe = k3.suchhilfe(() => da.filter(t => t.offen).map(t => t.netz.position));
    k3.warte(2400).then(noch => { if (noch) k3.zumSuchen(); });      // erst die leeren Plätze zeigen, dann losgehen
    da.forEach(t => ziel({ art: "knopf", get box() { return kasten(t.netz); }, aktiv: () => t.offen && k3.suchtGerade(), tun: async () => {
      t.offen = false; hilfe.gefunden();
      const menge = da.filter(x => !x.offen).length;
      spiel.hinweis([["", `${D.gefundenZahl} ${menge} / 4`]]);
      await welt.gleiten(t.netz, vorAugen(1.1), welt.kamera.quaternion.clone(), 500);
      if (!await kurz(700)) return;
      t.netz.visible = false; welt.neu();
      if (menge === 4) { k3.suchen(false); k3.aufraeumen(); weiter(); }
    } }));
  }
  function wasser(weiter) {
    const daten = I.stationen[2].raetsel[0], spiel = aufgabe(daten, weiter, { hinweis: D.sortHinweis });
    const teile = daten.anfang.map((nr, i) => ({ nr, netz: stelle(waschKachel(nr), hof.szene, [-6.62, .68, hahnZ(i)], lage(-.45, W)), gross: .4, seite: .5 }));
    const plaetze = [0, 1, 2, 3].map(i => ({ ort: V(-7.73, 1.52, hahnZ(i)), q: lage(0, W), box: [[-7.9, 1.2, hahnZ(i) - .32], [-7.2, 1.85, hahnZ(i) + .32]] }));
    const ordnung = ordnen({ teile, plaetze }), mat = () => farbig("#a9dbe6", { transparent: true, opacity: .85 });
    const strahl = [0, 1, 2, 3].map(i => { const g = new T.CylinderGeometry(.018, .026, .26, 8); g.translate(0, -.13, 0); const n = stelle(new T.Mesh(g, mat()), hof.szene, [-7.5, .93, hahnZ(i)]); n.visible = false; return n; });
    const kreis = [0, 1, 2, 3].map(i => { const n = stelle(new T.Mesh(new T.CircleGeometry(.14, 18), mat()), hof.szene, [-7.46, .682, hahnZ(i)], lage(-W, 0)); n.visible = false; return n; });
    const falsch = app.hilfe(daten, spiel, () => ordnung.verraten(t => schild(`${daten.platz} ${t.nr + 1}`, ueber(t.netz, -.33), "ding-name zeigen")));
    spiel.knopf(daten.pruefen3d, async () => {
      if (welt.gesperrt || ordnung.fertig) return;
      if (!ordnung.voll()) return spiel.hinweis([["", D.fehltNoch]]);
      welt.sperren(true);
      const folge = ordnung.folge().map(i => teile[i].nr);
      let gut = 0;
      for (; gut < 4 && folge[gut] === gut; gut++) {
        const s = strahl[gut], k = kreis[gut]; s.visible = k.visible = true;
        await welt.ablauf(langsam(650), t => { s.scale.y = Math.max(.02, Math.min(1, t * 2)); k.scale.setScalar(Math.max(.02, t)); });
      }
      if (gut === 4) { ordnung.fertig = true; teile.forEach(t => { if (t.marke) t.marke.hidden = true; }); spiel.geloest(daten.erklaerung); }
      else { await warte(langsam(700)); [...strahl, ...kreis].forEach(n => { n.visible = false; }); welt.neu(); falsch(); }
      welt.sperren(false);
    });
    fahre("waschen");
  }

  /* ================= 3 Spendenkasse und fünf Säulen ================= */
  const MUENZE = [3.24 + 9 * .113, .778, .47 + 3 * .118];
  function kasse(weiter) {
    const daten = I.stationen[3].raetsel[0], spiel = aufgabe(daten, weiter), m = hof.muenze;
    m.visible = true; m.position.set(...MUENZE); hof.deckel.rotation.x = 0;
    schild(daten.schild3d, V(3.78, 1.12, .55), "schild platz");
    const feld = bau("div", { class: "an-kasse" }); document.getElementById("an-dingen").append(feld); weg(welt.haften(feld, () => V(2.5, .82, .82)));
    RAETSEL.schloss(daten, feld, { ...spiel, async geloest() {
      welt.sperren(true);
      await welt.ablauf(langsam(700), t => { hof.deckel.rotation.x = -1.15 * t; });
      const a = V(...MUENZE), b = V(2.5, .95, .6);
      await welt.ablauf(langsam(1500), t => { m.position.lerpVectors(a, b, t); m.position.y += Math.sin(t * Math.PI) * .75; m.rotation.x = t * 9; });
      m.visible = false; m.rotation.x = 0;
      await welt.ablauf(langsam(600), t => { hof.deckel.rotation.x = -1.15 * (1 - t); });
      welt.sperren(false); spiel.geloest(daten.erklaerung3d);
    } });
    fahre("kasse");
  }
  function saeulen(weiter) {
    const daten = I.stationen[3].raetsel[1], spiel = aufgabe(daten, weiter), { ort } = BLICKE.saeulen, X = i => ort[0] + (i - 2) * .88, z = ort[2], szene = hof.szene;
    moebel(szene, ort, 0, s => {
      s.kasten(4.7, .12, .7, "farbe", [0, .06, -.05], { farbe: F.stein, kante: true }); s.kasten(4.5, .08, .55, "farbe", [0, .16, -.05], { farbe: F.sand, kante: true });
      s.matte(5.2, 1.5, "fleck", [0, .016, 0]);
      for (const y of [.3, .57]) s.brett(3.7, .025, .1, [0, y - .13, .5], { farbe: "#a2622f" });
      for (const w of [-1.87, 1.87]) s.brett(.05, .62, .14, [w, .31, .5], { farbe: F.brettDunkel });
    });
    const dach = moebel(szene, [ort[0], 1.84, z - .05], 0, s => {
      s.kasten(4.6, .16, .6, "farbe", [0, 0, 0], { farbe: F.sand, kante: true }); s.kasten(4.4, .2, .5, "kachel", [0, .18, 0]); s.kasten(4.6, .07, .6, "farbe", [0, .31, 0], { farbe: F.sand, kante: true });
      s.dazu(new T.SphereGeometry(.42, 20, 8, 0, Math.PI * 2, 0, W), "farbe", { farbe: F.petrolHell, ort: [0, .34, 0] });
      s.dazu(flach(sternForm(.12)), "farbe", { farbe: F.gold, ort: [0, .18, .26] });
    });
    dach.rotation.z = .07; dach.position.y -= .1;
    const saeule = [0, 1, 2, 3, 4].map(i => {
      const m = new T.MeshLambertMaterial({ color: "#b9ab94" }); m.userData.eigen = true;
      const n = stelle(new T.Mesh(new T.CylinderGeometry(.13, .15, 1.44, 14), m), szene, [X(i), .92, z - .05]); n.scale.set(.75, .93, .75); return n;
    });
    const teile = daten.antworten.map((a, i) => { const oben = i < 4, k = oben ? i - 1.5 : i - 5; return { netz: stelle(tafel(a.text.replace(": ", ": | "), .9, .24, { schrift: .105 }), szene, [ort[0] + k * .92, oben ? .57 : .3, z + .53]), richtig: !!a.richtig, hilfe: { name: a.text, tipp: a.tipp }, gross: .4, seite: .5 }; });
    const falsch = app.hilfeEinzeln(daten, spiel, t => { if (!t.marke) t.marke = schild(daten.urteilFalsch, ueber(t.netz, .13), "ding-name zeigen"); });
    ablegen({ teile, noetig: 5, passt: t => t.richtig, falsch,
      plaetze: saeule.map((n, i) => ({ einzeln: true, i, box: [[X(i) - .42, .7, z - .2], [X(i) + .42, 1.85, z + .2]], wo: () => ({ ort: V(X(i), 1.25, z + .14), q: lage() }) })),
      beiPassend: async (t, p, menge) => {
        const n = saeule[p.i], neu = new T.Color("#2c8a94"), alt = n.material.color.clone(), von = dach.rotation.z, nach = .07 * (1 - menge / 5), y = dach.position.y;
        await welt.ablauf(langsam(700), q => { n.scale.set(.75 + .25 * q, .93 + .07 * q, .75 + .25 * q); n.material.color.lerpColors(alt, neu, q); dach.rotation.z = von + (nach - von) * q; dach.position.y = y + .02 * q; });
      },
      fertig: () => spiel.geloest(daten.erklaerung) });
    fahre("saeulen");
  }

  /* ================= 4 Himmel und Tisch ================= */
  let uhrLauf = 0;
  function uhr(nachZeit, mitBlick = true, ms = 420) {
    const lauf = ++uhrLauf, von = welt.zeit, k = welt.k, g = k.gier, mitte = welt.sonnenBlick(12);
    const abstand = Math.max(-1.5, Math.min(1.5, (nachZeit - 12) / 6 * W)), nach = mitte - abstand * .5;
    return welt.ablauf(ms, t => {
      if (lauf !== uhrLauf) return;
      welt.zeitStellen(von + (nachZeit - von) * t);
      if (mitBlick && !app.ruhig.matches && !welt.gesperrt) k.gier = g + Math.atan2(Math.sin(nach - g), Math.cos(nach - g)) * t;
    });
  }
  function himmel(weiter) {
    const daten = I.stationen[4].raetsel[0], griff = bau("div", { class: "sonne" }), name = bau("p", { class: "tageszeit", "aria-live": "polite" });
    const fahnen = daten.marken.map(m => bau("span", { class: "fahne", hidden: true }, m.name)), gesetzt = [null, null];
    const bahn = bau("div", { class: "bahn", role: "slider", tabindex: "0", "aria-label": D.sonneZiehen, "aria-valuemin": "0", "aria-valuemax": "24" }, ...fahnen, griff);
    let stunde = welt.zeit, zieht = false, fertig = false;
    const setzen = (h, still) => {
      stunde = Math.max(0, Math.min(24, h));
      griff.style.left = stunde / 24 * 100 + "%"; griff.classList.toggle("mond", stunde < 5.6 || stunde > 18.6);
      name.textContent = app.phase(stunde, D.tageszeiten); bahn.setAttribute("aria-valuenow", stunde.toFixed(1)); bahn.setAttribute("aria-valuetext", name.textContent);
      if (!still) uhr(stunde);
    };
    const aus = e => { const r = bahn.getBoundingClientRect(); setzen((e.clientX - r.left) / r.width * 24); };
    bahn.addEventListener("pointerdown", e => { if (!e.isPrimary) return; zieht = true; try { bahn.setPointerCapture(e.pointerId); } catch (f) { /* geht auch ohne */ } aus(e); });
    bahn.addEventListener("pointermove", e => { if (zieht) aus(e); });
    for (const n of ["pointerup", "pointercancel"]) bahn.addEventListener(n, () => { zieht = false; });
    bahn.addEventListener("keydown", e => { const d = { ArrowRight: .5, ArrowLeft: -.5 }[e.key]; if (d) setzen(stunde + d); });
    const marken = daten.marken.map((m, i) => {
      const wo = bau("span", {});
      const k = bau("button", { class: "marke-knopf", klick: () => {
        if (fertig) return;
        gesetzt[i] = app.phase(stunde, D.tageszeiten); fahnen[i].hidden = false; fahnen[i].style.left = stunde / 24 * 100 + "%"; wo.textContent = gesetzt[i];
      } }, bau("b", {}, D.setzen[i]), wo);
      return { k, wo };
    });
    const feld = bau("div", { class: "sonnenweg" }, name, bau("div", { class: "marken" }, ...marken.map(m => m.k)), bahn), spiel = aufgabe(daten, weiter, { feld });
    const falsch = app.hilfe(daten, spiel, () => {
      const i = daten.marken.findIndex((m, j) => gesetzt[j] !== daten.zeiten[m.richtig]);
      if (i >= 0) { gesetzt[i] = null; fahnen[i].hidden = true; marken[i].wo.textContent = "→ " + daten.zeiten[daten.marken[i].richtig]; }
      return true;
    });
    spiel.knopf(I.hilfe.pruefen, () => {
      if (gesetzt.includes(null)) return spiel.hinweis([["", I.hilfe.unvollstaendig]]);
      if (gesetzt.every((g, i) => g === daten.zeiten[daten.marken[i].richtig])) { fertig = true; spiel.geloest(daten.erklaerung); } else falsch();
    });
    setzen(welt.zeit, true);
    welt.fahren(ORTE[4].kamera, ORTE[4].blick);
  }
  function tisch(weiter) {
    const daten = I.stationen[4].raetsel[1], spiel = aufgabe(daten, weiter), { ort } = BLICKE.tisch, szene = hof.szene;
    uhr(12, false, 1200);
    moebel(szene, ort, 0, s => {
      s.brett(3.1, .06, 1.96, [0, .72, 0], { farbe: "#b9784a" }); for (const x of [-1.4, 1.4]) for (const z of [-.84, .84]) s.brett(.09, .7, .09, [x, .35, z], { farbe: F.brettDunkel });
      s.kasten(.7, .006, 1.98, "farbe", [0, .754, 0], { farbe: "#c08a4e" });
      s.matte(3.7, 2.6, "fleck", [0, .016, 0]);
      s.brett(.5, .04, .5, [2, .55, .3]); for (const x of [-.2, .2]) for (const z of [-.2, .2]) s.brett(.05, .53, .05, [2 + x, .27, .3 + z], { farbe: F.brettDunkel });
    });
    const an = daten.antworten.map(() => false); let fertig = false;
    const gegen = daten.antworten.map((a, i) => {
      const x = ort[0] + (i % 3 - 1) * 1.02, z = ort[2] + (i < 3 ? -.82 : .16), karte = stelle(tafel(a.text, .92, .24, { schrift: .1 }), szene, [x, .87, z], lage(-.35, 0));
      const teller = new T.Group(), s = new Sammler(welt.mat); s.saeule(.17, .11, .025, "farbe", [0, 0, 0], { farbe: "#fdf6e6" }, 20); s.saeule(.115, .115, .004, "farbe", [0, .013, 0], { farbe: "#dfeaea" }, 18); s.kugel(.028, "farbe", [.02, .03, 0], { farbe: "#6a3a1e" }); s.kugel(.028, "farbe", [-.03, .03, .02], { farbe: "#7a4526" }); s.bauen(teller);
      const heimat = V(ort[0] + 2, .59 + i * .022, ort[2] + .3); stelle(teller, szene, heimat.toArray());
      const platz = V(x, .775, z + .3);
      ziel({ art: "knopf", box: [[x - .47, .75, z - .06], [x + .47, 1, z + .46]], aktiv: () => !fertig, tun: () => { an[i] = !an[i]; welt.gleiten(teller, an[i] ? platz : heimat, lage()); } });
      return { karte, teller, heimat, i };
    });
    const falsch = app.hilfe(daten, spiel, () => {
      const g = gegen.filter(x => an[x.i] !== !!daten.antworten[x.i].richtig).sort((a, b) => !!a.el - !!b.el)[0], r = !!daten.antworten[g.i].richtig;
      if (!g.el) g.el = schild(r ? daten.urteilRichtig : daten.urteilFalsch, ueber(g.karte, .16), "ding-name zeigen");
      return true;
    });
    spiel.knopf(I.hilfe.pruefen, () => { if (an.every((w, i) => w === !!daten.antworten[i].richtig)) { fertig = true; spiel.geloest(daten.erklaerung); } else falsch(); });
    fahre("tisch");
  }

  /* ================= 5 Gebetsteppich und Wörter für Gott ================= */
  function teppich(weiter) {
    const daten = I.stationen[5].raetsel[0], t = innen.gebetsteppich, mitte = V(0, .03, -6), spiel = aufgabe(daten, weiter);
    const grad = () => ((134 - t.rotation.y * 180 / Math.PI) % 360 + 360) % 360, winkelBei = (x, y) => { const p = welt.amBoden(x, y, .03); return p ? Math.atan2(-(p.x - mitte.x), -(p.z - mitte.z)) : null; };
    t.rotation.set(0, 2.2, 0); let fertig = false, start = null, amTeppich = true;
    D.himmelsrichtungen.forEach((b, i) => { const [x, z] = richtung(i * 90); schild(b, V(1 + x * .4, .07, -5.6 + z * .4), "himmelsbuchstabe"); });
    const ortsnamen = [[daten.hier, KARTE.hier, .14], [daten.dort, KARTE.mekka, -.15]].map(([text, [x, y], h]) => { const el = schild(text, V(2.75 - (x / 250 - .5) * 1.56, 2.5 - (y / 250 - .5) * 1.56 + h, -.45)); el.hidden = true; return el; });
    ziel({ art: "griff", box: [[-.95, 0, -6.95], [.8, .1, -5.05]], aktiv: () => !fertig && amTeppich, tun() {},
      start(x, y) { const w = winkelBei(x, y); start = w === null ? null : { w, r: t.rotation.y }; },
      ziehen(x, y) { const w = winkelBei(x, y); if (start && w !== null && !fertig) { t.rotation.y = start.r + w - start.w; welt.neu(); } } });
    const drehen = d => () => { if (fertig || !amTeppich) return; const a = t.rotation.y; welt.ablauf(200, q => { t.rotation.y = a - d * q; }); };
    const pfeil = p => `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="${p}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const karteKnopf = bau("button", { class: "knopf", klick: async () => {
      if (welt.gesperrt || fertig) return; amTeppich = !amTeppich; karteKnopf.textContent = amTeppich ? daten.zurKarte : daten.zumTeppich;
      ortsnamen.forEach(el => { el.hidden = true; });
      await fahre(amTeppich ? "teppich" : "landkarte");
      ortsnamen.forEach(el => { el.hidden = amTeppich; });
    } }, daten.zurKarte);
    const zeile = bau("div", { class: "dreh-knoepfe" }, bau("button", { class: "dreh", "aria-label": "nach links drehen", html: pfeil("M10 12A14 14 0 1 1 6 22M10 4V13H19"), klick: drehen(-.175) }), bau("button", { class: "dreh", "aria-label": "nach rechts drehen", html: pfeil("M30 12A14 14 0 1 0 34 22M30 4V13H21"), klick: drehen(.175) }), karteKnopf);
    k3.vorFuss(zeile);
    const linie = laenge => { const g = new T.PlaneGeometry(.1, laenge); g.rotateX(-W); g.translate(0, 0, -laenge / 2); return stelle(new T.Mesh(g, farbig("#ffd977", { transparent: true, opacity: .9, depthWrite: false })), innen.szene, [0, .034, -6.85]); };
    let gezeigt = false;
    const falsch = app.hilfe(daten, spiel, () => { if (gezeigt) return; gezeigt = true; const p = stelle(new T.Mesh(flach(sternForm(.14)), farbig("#ffd977")), innen.szene, [0, .036, -7.15], lage(-W, 0)); p.renderOrder = 2; schild(I.hilfe.loesung, V(0, .3, -7.2), "ding-name zeigen"); });
    spiel.knopf(I.hilfe.pruefen, async () => {
      if (fertig || welt.gesperrt) return;
      if (!amTeppich) { amTeppich = true; karteKnopf.textContent = daten.zurKarte; ortsnamen.forEach(el => { el.hidden = true; }); await fahre("teppich"); return; }
      const g = grad(); if (g < daten.von || g > daten.bis) return falsch();
      fertig = true; zeile.remove(); welt.sperren(true);
      const a = Math.atan2(Math.sin(t.rotation.y), Math.cos(t.rotation.y)); await welt.ablauf(langsam(500), q => { t.rotation.y = a * (1 - q); });
      welt.sperren(false);
      const l = linie(6.3); welt.fahren([0, 2.1, -3.2], [0, .9, -14]); await welt.ablauf(langsam(1800), q => { l.scale.z = Math.max(.01, q); });
      spiel.geloest(daten.erklaerung3d);
    });
    fahre("teppich");
  }

  /* ================= 6 Gebetskette und Kacheln ================= */
  function perlen(weiter) {
    const daten = I.stationen[6].raetsel[0], feld = bau("div", {}), szene = innen.szene, spiel = aufgabe(daten, weiter, { feld });
    let nr = 0, fehler = 0, wartet = false;
    const satz = bau("p", { class: "aussage" }), z = i => -7 - (i - 2.5) * .74, H = I.hilfe;
    feld.append(satz);
    moebel(szene, [0, 0, 0], 0, s => {
      s.brett(.05, .09, 4.2, [-6.62, 2.34, -7]);
      for (let i = 0; i < 6; i++) s.saeule(.006, .006, .3, "farbe", [-6.6, 2.18, z(i)], { farbe: "#5a4030" }, 5);
      for (let i = 0; i <= 40; i++) { const t = i / 40; if (i % 10 !== 5) s.kugel(.021, "farbe", [-6.55, 1.74 - Math.sin(t * Math.PI) * .26, -5.6 - t * 2.8], { farbe: "#7a4526" }); }
    });
    const farben = ["#2c727a", "#b4573a", "#94342a", "#6b854d", "#35577d", "#8a4a5c"];
    const kugeln = daten.antworten.map((a, i) => { const m = new T.MeshLambertMaterial({ color: farben[i] }); m.userData.eigen = true; const n = stelle(new T.Mesh(new T.SphereGeometry(.115, 18, 12), m), szene, [-6.58, 2.04, z(i)]); return { netz: n, el: schild(a, ueber(n, -.2)) }; });
    const frage = () => { satz.textContent = `„${daten.fragen[nr].text}“`; };
    frage();
    kugeln.forEach((p, i) => ziel({ art: "knopf", radius: .24, punkt: () => p.netz.position, aktiv: () => !wartet && !p.fest, tun: async () => {
      const f = daten.fragen[nr];
      if (i !== f.richtig) {
        fehler++; const z0 = z(i); welt.ablauf(500, (q, t) => { p.netz.position.z = z0 + Math.sin((t === undefined ? q : t) * Math.PI * 4) * .05 * (1 - q); });
        if (fehler > 1) kugeln[f.richtig].el.classList.add("zeigen");
        return spiel.hinweis([["", H.falsch], [H.tipp, f.tipp]]);
      }
      wartet = true; p.fest = true; p.el.classList.remove("zeigen"); fehler = 0;
      const t = (nr * 10 + 5) / 40;
      await welt.gleiten(p.netz, V(-6.53, 1.74 - Math.sin(t * Math.PI) * .26, -5.6 - t * 2.8), lage(), 800);
      nr++;
      if (nr === daten.fragen.length) { satz.remove(); return spiel.geloest(daten.erklaerung); }
      spiel.hinweis([["", H.richtig]]); frage(); wartet = false;
    } }));
    fahre("perlen");
  }
  function kachelAbnehmen(weiter) {
    const daten = I.stationen[6].raetsel[2], spiel = aufgabe(daten, weiter, { frage: daten.suchen3d, hinweis: "" });
    k3.suchen(true);
    let fertig = false;
    const da = innen.KACHELN.map(([x, z], i) => {
      const n = stelle(tafel(daten.antworten[i].text, 1.06, 1.06, { grund: "#fbf0da", rand: "#1f5d66", tinte: "#1f5d66", holz: false, schrift: .2 }), innen.szene, [x * .985, 2.35, z], lage(0, x < 0 ? W : -W));
      return { n, a: daten.antworten[i], fest: n.quaternion.clone() };
    });
    const falsch = app.hilfe(daten, spiel, () => da.forEach(d => { if (d.a.richtig && !d.el) d.el = schild(I.hilfe.loesung, ueber(d.n, .62), "ding-name zeigen"); }));
    const hilfe = k3.suchhilfe(() => fertig ? [] : da.filter(d => d.a.richtig).map(d => d.n.position));
    da.forEach(d => ziel({ art: "knopf", get box() { return kasten(d.n); }, aktiv: () => !fertig && k3.suchtGerade(), tun: async () => {
      if (welt.k.ort.distanceTo(d.n.position) > 6.6) return spiel.hinweis([["", D.naeher]]);
      if (!d.a.richtig) { const r = new T.Quaternion(), achse = V(0, 0, 1); welt.ablauf(600, q => { d.n.quaternion.copy(d.fest).multiply(r.setFromAxisAngle(achse, Math.sin(q * Math.PI * 4) * .06 * (1 - q))); }); return falsch(); }
      fertig = true; hilfe.gefunden(); k3.suchen(false); if (d.el) d.el.hidden = true;
      await welt.gleiten(d.n, vorAugen(1.6), welt.kamera.quaternion.clone(), 1000);
      spiel.geloest(daten.erklaerung);
    } }));
    k3.zumSuchen();
  }
  /* In der Kirche: Die Kachel „Der Vater“ kommt in das freie Feld. */
  function kachelInKirche(weiter) {
    const daten = I.stationen[6].raetsel[2], leeres = kirche.felder.children[3];
    k3.karte([bau("h2", { class: "frage" }, daten.kirche3d)]);
    const n = stelle(tafel(daten.antworten.find(a => a.richtig).text, .8, .8, { grund: "#fbf0da", rand: "#1f5d66", tinte: "#1f5d66", holz: false, schrift: .16 }), kirche.szene, [-4.2, 1.75, -10.15], lage(0, W * .8));
    const t = { netz: n, gross: .6, seite: .5 }; let fertig = false;
    const setzen = async () => { if (fertig) return; fertig = true; if (welt.hand) welt.loslassen(); await welt.gleiten(n, leeres.position.clone().add(V(.05, 0, 0)), leeres.quaternion.clone(), 1000); if (await kurz(500)) weiter(); };
    ziel({ art: "teil", teil: t, kirche: true, get box() { return kasten(n); }, aktiv: () => !fertig && !welt.hand, tun: () => welt.nehmen(t) });
    ziel({ art: "ziel", kirche: true, box: kasten(leeres), aktiv: () => !fertig, tun: setzen });
  }

  /* Der Weg der Pilger als Modell auf einem Tisch. Unter jedem Ort ist Platz für eine Holztafel. */
  function pilgerweg(weiter) {
    const daten = I.stationen[5].raetsel[1], spiel = aufgabe(daten, weiter), { ort, winkel } = BLICKE.pilgerweg, szene = innen.szene, n = daten.paare.length, takt = .94, b = .9, h = .24, oben = 1.04;
    const X = i => (i - (n - 1) / 2) * takt, breit = n * takt + .06, q = lage(0, winkel), c = Math.cos(winkel), s0 = Math.sin(winkel);
    const punkt = (x, y, z) => V(ort[0] + x * c + z * s0, y, ort[2] - x * s0 + z * c), Y = { name: .9, platz: .62, vorrat: .3 };
    const sand = "#d9b67e", fels = "#b98f5c", huegel = (r, y) => { const g = new T.SphereGeometry(r, 14, 7, 0, Math.PI * 2, 0, W); g.scale(1, y, 1); return g; };
    moebel(szene, ort, winkel, s => {
      s.brett(breit, .05, .8, [0, oben - .025, -.3]); s.kasten(breit - .08, .02, .7, "farbe", [0, oben + .01, -.3], { farbe: sand });
      s.brett(breit, .62, .03, [0, .74, .06], { farbe: F.brettDunkel });
      for (const w of [-1, 1]) for (const z of [-.62, .05]) s.brett(.07, oben - .05, .07, [w * (breit / 2 - .04), (oben - .05) / 2, z], { farbe: F.brettDunkel });
      s.brett(breit, .025, .14, [0, Y.platz - h / 2 - .014, .12]); s.brett(breit, .025, .14, [0, Y.vorrat - h / 2 - .014, .2], { farbe: "#a2622f" });
      s.matte(breit + .5, 1.5, "fleck", [0, .02, -.1]);
      const y = oben + .02, z = -.32;
      for (let i = 0; i < (n - 1) * 5; i++) if (i % 5) s.dazu(new T.CylinderGeometry(.018, .018, .008, 8), "farbe", { farbe: F.gold, ort: [X(i / 5), y + .004, z + .28] });
      for (const w of [-.17, .17]) s.kasten(.09, .3, .1, "farbe", [X(0) + w, y + .15, z], { farbe: F.stein, kante: true });
      s.kasten(.46, .07, .12, "farbe", [X(0), y + .33, z], { farbe: F.petrolHell, kante: true });
      s.dazu(new T.CylinderGeometry(.3, .3, .014, 28), "farbe", { farbe: "#f3ead8", ort: [X(1), y + .007, z] });
      s.kasten(.25, .3, .25, "farbe", [X(1), y + .16, z], { farbe: "#1d1a1a", kante: true }); s.kasten(.256, .035, .256, "farbe", [X(1), y + .245, z], { farbe: F.gold });
      for (const w of [-.24, .24]) s.dazu(huegel(.17, 1.1), "farbe", { farbe: fels, ort: [X(2) + w, y, z - .02], kante: true });
      s.dazu(huegel(.32, .85), "farbe", { farbe: fels, ort: [X(3), y, z - .02], kante: true }); s.kasten(.035, .11, .035, "farbe", [X(3), y + .31, z - .02], { farbe: "#f3ead8" });
      for (const w of [-.24, 0, .24]) s.kasten(.1, .3, .07, "farbe", [X(4) + w, y + .15, z], { farbe: F.stein, kante: true });
    });
    daten.paare.forEach((p, i) => stelle(tafel(`${i + 1}. ${p[0]}`, b, .21, { grund: "#1f5d66", tinte: "#fbf0da", rand: "#f4b557", holz: false, schrift: .1 }), szene, punkt(X(i), Y.name, .1).toArray(), q));
    const teile = daten.rechtsAnfang.map((nr, j) => ({ nr, netz: stelle(tafel(daten.paare[nr][1], b, h, { schrift: .1 }), szene, punkt(X(j), Y.vorrat, .22).toArray(), q), hilfe: { name: daten.paare[nr][1], tipp: daten.tippsEinzeln[nr] }, gross: .4, seite: .5 }));
    const falsch = app.hilfeEinzeln(daten, spiel, t => { if (!t.marke) t.marke = schild(`${t.nr + 1}. ${daten.paare[t.nr][0]}`, ueber(t.netz, h * .5), "ding-name zeigen"); });
    const plaetze = daten.paare.map((_, i) => {
      const box = new T.Box3().setFromPoints([punkt(X(i) - b / 2, Y.platz - h / 2, -.6), punkt(X(i) + b / 2, oben + .4, .2)]);
      return { i, einzeln: true, box: [box.min.toArray(), box.max.toArray()], wo: () => ({ ort: punkt(X(i), Y.platz, .13), q }) };
    });
    ablegen({ teile, plaetze, passt: (t, p) => t.nr === p.i, falsch,
      beiPassend: async (t, p) => {
        const stern = stelle(new T.Mesh(flach(sternForm(.09)), farbig("#f7bd52", { side: T.DoubleSide })), szene, punkt(X(p.i), oben + .52, -.32).toArray(), q);
        await welt.ablauf(langsam(500), a => stern.scale.setScalar(Math.max(.01, a)));
      },
      fertig: () => spiel.geloest(daten.erklaerung) });
    fahre("pilgerweg");
  }

  /* ================= 7 Kanzel ================= */
  function lebenslauf(weiter) {
    const daten = I.stationen[7].raetsel[0], spiel = aufgabe(daten, weiter, { hinweis: D.sortHinweis }), szene = innen.szene, X = 1.88, q = lage(0, -W), h = .222;
    moebel(szene, [X + .08, 0, -9.85], -W, s => { for (let j = 0; j < 6; j++) s.brett(1.02, .025, .12, [0, .3 + j * .27 - h / 2 - .014, 0], { farbe: "#a2622f" }); for (const w of [-.52, .52]) s.brett(.05, 1.85, .14, [w, .925, -.03], { farbe: F.brettDunkel }); s.matte(1.5, .8, "fleck", [0, .02, 0]); });
    const teile = daten.anfang.map((nr, j) => ({ nr, netz: stelle(tafel(daten.teile[nr].text, .98, h, { schrift: .105 }), szene, [X, .3 + j * .27, -9.85], q), gross: .4, seite: .66 }));
    const plaetze = daten.teile.map((_, i) => { const y = .2 + i * .237, z = -11.13 - i * .36; return { ort: V(X, y, z), q, box: [[X - .05, y - .11, z - .49], [X + .1, y + .11, z + .49]] }; });
    moebel(szene, [0, 0, 0], 0, s => plaetze.forEach(p => s.dazu(new T.BoxGeometry(.02, h - .01, .98), "farbe", { farbe: "#e9c48a", kante: true, ort: [X + .035, p.ort.y, p.ort.z] })));
    const ordnung = ordnen({ teile, plaetze });
    const falsch = app.hilfe(daten, spiel, () => ordnung.verraten(t => schild(`${daten.platz} ${t.nr + 1}`, () => V(t.netz.position.x, t.netz.position.y, t.netz.position.z + .5), "ding-name zeigen")));
    spiel.knopf(I.hilfe.pruefen, async () => {
      if (welt.gesperrt || ordnung.fertig) return;
      if (!ordnung.voll()) return spiel.hinweis([["", D.fehltNoch]]);
      if (ordnung.folge().some((t, i) => teile[t].nr !== i)) return falsch();
      ordnung.fertig = true; welt.sperren(true); teile.forEach(t => { if (t.marke) t.marke.hidden = true; });
      for (let i = 0; i < 6; i++) {
        stelle(new T.Mesh(new T.BoxGeometry(.9, .012, .37), farbig("#ffd36e")), szene, [2.5, .235 * (i + 1) + .033, -10.95 - (i + .5) * .36 + .02]);
        schild(daten.teile[i].danach, V(X, plaetze[i].ort.y, plaetze[i].ort.z + .68), "ding-name zeigen");
        await warte(langsam(320));
      }
      welt.sperren(false); spiel.geloest(daten.erklaerung);
    });
    fahre("kanzel");
  }

  /* ================= 8 Buchständer ================= */
  function lesebaender(weiter) {
    const daten = I.stationen[8].raetsel[0], spiel = aufgabe(daten, weiter), szene = innen.szene, farben = ["#b4573a", "#c98a24", "#2c727a", "#7a4526", "#5c6b38", "#94342a"];
    const xu = i => -4 + (i - 2.5) * .5, xo = i => -4 + (i - 2.5) * .66, stellen = daten.rechtsAnfang;
    const strich = (s, a, b, dicke, farbe) => { const v = V(...a), w = V(...b), d = w.clone().sub(v), g = new T.BoxGeometry(dicke, d.length(), .008); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())); s.dazu(g, "farbe", { farbe, ort: v.add(w).multiplyScalar(.5).toArray() }); };
    moebel(szene, [0, 0, 0], 0, s => {
      s.brett(3.9, .06, .06, [-4, 2.2, -12.6]); for (const w of [-1, 1]) s.brett(.07, 2.24, .07, [-4 + w * 1.95, 1.12, -12.6], { farbe: F.brettDunkel });
      for (let i = 0; i < 6; i++) { strich(s, [-4 + (i - 2.5) * .06, .7, -10.82], [xu(i), .42, -10.42], .055, farben[i]); strich(s, [xo(i), 2.18, -12.56], [xo(i), 1.72, -12.56], .16, "#e9c48a"); }
    });
    const links = daten.paare.map((p, i) => ({ seite: 0, nr: i, p: V(xu(i), .36, -10.4) })), rechts = stellen.map((nr, i) => ({ seite: 1, nr, p: V(xo(i), 1.72, -12.54) })), alle = [...links, ...rechts];
    alle.forEach(a => { a.el = schild(daten.paare[a.nr][a.seite], a.p, "ding-name band" + (a.seite ? "" : " unten-band")); });
    let gewaehlt = null, offen = 6;
    const waehle = a => { gewaehlt = a; alle.forEach(x => x.el.classList.toggle("gewaehlt", x === a)); };
    const falsch = app.hilfeEinzeln(daten, spiel, nr => alle.forEach(a => { if (a.nr === nr && !a.fest) a.el.textContent = `${nr + 1} ${daten.paare[nr][a.seite]}`; }));
    alle.forEach(a => ziel({ art: "knopf", radius: .16, punkt: () => a.p, aktiv: () => !a.fest, tun: async () => {
      if (!gewaehlt || gewaehlt.seite === a.seite) return waehle(gewaehlt === a ? null : a);
      const g = gewaehlt; waehle(null);
      if (g.nr !== a.nr) { const nr = (g.seite ? a : g).nr; return falsch(nr, { name: daten.paare[nr][0], tipp: daten.tippsEinzeln[nr] }); }
      for (const x of [g, a]) { x.fest = true; x.el.textContent = daten.paare[x.nr][x.seite]; x.el.classList.add("fest"); }
      const u = g.seite ? a : g, o = g.seite ? g : a, d = o.p.clone().sub(u.p), geo = new T.CylinderGeometry(.009, .009, d.length(), 5); geo.translate(0, d.length() / 2, 0);
      const f = stelle(new T.Mesh(geo, farbig("#f7bd52")), szene, u.p.toArray(), new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()));
      welt.ablauf(langsam(700), t => { f.scale.y = Math.max(.01, t); });
      if (--offen === 0) spiel.geloest(daten.erklaerung);
    } }));
    fahre("namen");
  }

  /* ================= Finale ================= */
  const FI = I.finale, NUMMERN = Object.keys(I.stationen).map(Number);
  const LIEGT = [[-1.2, -3.3, .3], [-.4, -3.95, -.25], [.55, -3.3, .15], [1.3, -3.9, -.4], [-1.25, -4.55, -.15], [.15, -4.75, .35], [1.1, -4.8, .2], [-.35, -3.2, -.1]];
  const buchstabe = i => stelle(tafel(I.stationen[NUMMERN[i]].buchstabe, .46, .46, { grund: "#f4b557", rand: "#7a4526", tinte: "#2e211b", holz: false, schrift: .34 }), innen.szene, [LIEGT[i][0], .05, LIEGT[i][1]], lage(-W + .12, LIEGT[i][2]));
  function ersterBlick(weiter) {
    const daten = FI.raetsel[1], feld = bau("div", {}), spiel = aufgabe(daten, weiter, { feld });
    RAETSEL.fragen(daten, feld, spiel, "", i => { const n = buchstabe(i), y = n.position.y; welt.ablauf(langsam(900), t => { n.position.y = y + (1 - t) * 1.3; n.scale.setScalar(.3 + .7 * t); }); });
    fahre("lichtfleck");
  }
  function wort(weiter) {
    const daten = { ...FI }, spiel = aufgabe(daten, weiter, { frage: FI.frage }), loesung = [...FI.loesungswort];
    const platz = f => V((f - 3.5) * .52, .98, -5.55), q = lage(-.12, 0);
    moebel(innen.szene, [0, 0, -5.63], 0, s => { s.brett(4.4, .05, .16, [0, .7, 0]); s.brett(4.4, .56, .03, [0, .98, -.06], { farbe: F.brettDunkel }); for (const w of [-2.1, 2.1]) s.brett(.09, .7, .16, [w, .35, 0], { farbe: F.brettDunkel }); s.matte(4.9, .8, "fleck", [0, .02, 0]); });
    const teile = NUMMERN.map((n, i) => heimMerken({ netz: buchstabe(i), text: I.stationen[n].buchstabe, feld: -1 }));
    let fertig = false; const soll = [];
    const falsch = app.hilfe(daten, spiel, () => { const f = soll.length; if (f < loesung.length) soll.push(schild(loesung[f], platz(f).add(V(0, .42, 0)), "ding-name zeigen")); return true; });
    teile.forEach(t => ziel({ art: "knopf", get box() { return kasten(t.netz); }, aktiv: () => !fertig, tun: async () => {
      if (t.feld >= 0) { t.feld = -1; return heim(t); }
      const frei = loesung.findIndex((_, f) => !teile.some(x => x.feld === f)); if (frei < 0) return;
      t.feld = frei; const letzter = teile.every(x => x.feld >= 0);
      await welt.gleiten(t.netz, platz(frei), q, 500);
      if (!letzter || !teile.every(x => x.feld >= 0)) return;
      if (teile.every(x => x.text === loesung[x.feld])) { fertig = true; soll.forEach(e => { e.hidden = true; }); if (await kurz(500)) spiel.geloest(FI.erklaerung); return; }
      falsch(); await warte(langsam(600)); teile.forEach(x => { if (x.text !== loesung[x.feld]) { x.feld = -1; heim(x); } });
    } }));
    fahre("lichtfleck");
  }
  /* Der Stern über der Tür scheint auf den Teppich, sobald alle Zacken da sind. */
  const schein = new T.Mesh(flach(sternForm(2.1)), new T.MeshBasicMaterial({ color: "#ffcf6a", transparent: true, opacity: .34, depthWrite: false, blending: T.AdditiveBlending }));
  schein.rotation.x = -W; schein.position.set(0, .026, -3.35); schein.renderOrder = 2; schein.visible = false; innen.szene.add(schein);

  return {
    uhr, schein, kachelInKirche,
    spiele: {
      1: [gruss, wegraeumen], 2: [kachelnSuchen, wasser], 3: [kasse, saeulen], 4: [himmel, tisch],
      5: [teppich, pilgerweg, w => sortierwand(I.stationen[5].raetsel[2], "sprachen", w)],
      6: [perlen, w => sortierwand(I.stationen[6].raetsel[1], "gruppen", w), kachelAbnehmen],
      7: [lebenslauf, w => sortierwand(I.stationen[7].raetsel[1], "rollen", w)], 8: [lesebaender, w => sortierwand(I.stationen[8].raetsel[1], "buecher", w)],
      9: [w => sortierwand(FI.raetsel[0], "gott", w), ersterBlick, wort]
    }
  };
}

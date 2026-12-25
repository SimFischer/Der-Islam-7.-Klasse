/* Die Rätsel im Raum, eine Funktion für jeden Teil einer Station.
   Texte und Lösungen stehen in inhalte.js, Blickpunkte in stationen.js.
   Was ein Rätsel aufbaut, meldet es mit k3.weg() ab. Danach ist die Moschee wieder leer. */
import * as T from "./vendor/three/three.module.min.js";
import { F, Sammler, sternForm, flach } from "./bauteile.js";
import { TAFEL_Y } from "./moschee.js";
import { tafel, tafelBild, brettMit, kachelBild } from "./muster.js";
import { richtung } from "./himmel.js";
import { drechsel, relief, rohr } from "./feinformen.js";
import { SPRACHEN, ENTSTEHUNG, PILGERWEG } from "./modelle.js";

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
  const farbig = (farbe, mehr = {}) => { const m = new T.MeshBasicMaterial({ color: farbe, toneMapped: false, ...mehr }); m.userData.eigen = true; return m; };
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
        if (beiPassend) await beiPassend(t, p, drin); else funken(t.netz.parent, t.netz.position);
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
      s.dazu(drechsel([[.4, 0], [.43, .1], [.38, .27], [.2, .43], [.05, .52], [0, .53]], 40, 2), "lack", { farbe: F.petrolHell, ort: [0, .34, 0] }); s.dazu(drechsel([[0, 0], [.03, 0], [.05, .05], [.015, .1], [0, .16]], 16), "messing", { farbe: F.gold, ort: [0, .85, 0] });
      s.dazu(flach(sternForm(.12)), "farbe", { farbe: F.gold, ort: [0, .18, .26] });
    });
    dach.rotation.z = .07; dach.position.y -= .1;
    const saeule = [0, 1, 2, 3, 4].map(i => {
      const m = new T.MeshLambertMaterial({ color: "#b9ab94" }); m.userData.eigen = true;
      const n = stelle(new T.Mesh(drechsel([[0, -.72], [.2, -.72], [.2, -.67], [.165, -.65], [.185, -.61], [.15, -.57], [.135, -.52], [.12, .48], [.14, .5], [.125, .53], [.16, .6], [.21, .67], [.21, .72], [0, .72]], 32), m), szene, [X(i), .92, z - .05]); n.scale.set(.75, .93, .75); return n;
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
      funken(szene, p.netz.position.clone().add(V(.15, 0, 0)), 12);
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

  /* Goldene Funken, wenn etwas richtig liegt */
  function funken(szene, ort, menge = 16) {
    if (app.ruhig.matches) return;
    const n = new T.InstancedMesh(flach(sternForm(.035)), farbig("#ffd36e", { side: T.DoubleSide, transparent: true, depthWrite: false }), menge), m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), p = V(), g = V();
    const flug = [...Array(menge)].map((_, i) => { const w = i / menge * Math.PI * 2, k = .5 + Math.random() * .6; return [Math.cos(w) * k * .55, .35 + Math.random() * .7, Math.sin(w) * k * .4, Math.random() * 6]; });
    n.frustumCulled = false; szene.add(n);
    welt.ablauf(850, (_, t) => { flug.forEach(([x, y, z, d], i) => { p.set(ort.x + x * t, ort.y + y * t - 1.1 * t * t, ort.z + z * t); q.setFromEuler(e.set(d + t * 5, d * 2 + t * 4, 0)); m.compose(p, q, g.setScalar(1 - t * .7)); n.setMatrixAt(i, m); }); n.instanceMatrix.needsUpdate = true; n.material.opacity = 1 - t * t; }).then(() => { n.dispose(); entsorgen(n); welt.neu(); });
  }

  /* Tisch mit Modellen auf Drehscheiben. Man dreht sie mit dem Finger, darunter ist Platz für je eine Holztafel. */
  function modelltisch(daten, blick, modelle, weiter, { paare, anfang, tipps, zahlen = true, weg: mitWeg = true }) {
    const spiel = aufgabe(daten, weiter), { ort, winkel } = BLICKE[blick], szene = innen.szene, n = paare.length, takt = n > 4 ? .94 : 1.08, b = takt - .04, h = .24, oben = 1.06, kopfH = zahlen ? .21 : .3;
    const X = i => (i - (n - 1) / 2) * takt, breit = n * takt + .06, q = lage(0, winkel), c = Math.cos(winkel), s0 = Math.sin(winkel);
    const punkt = (x, y, z) => V(ort[0] + x * c + z * s0, y, ort[2] - x * s0 + z * c), Y = { name: zahlen ? .92 : .885, platz: .6, vorrat: .3 };
    moebel(szene, ort, winkel, s => {
      s.brett(breit, .05, 1.0, [0, oben - .025, -.38]); s.kasten(breit - .06, .012, .92, "farbe", [0, oben + .004, -.38], { farbe: "#f0d9ad" });
      s.brett(breit, .7, .03, [0, .7, .06], { farbe: F.brettDunkel });
      for (const w of [-1, 1]) for (const z of [-.8, .05]) s.brett(.07, oben - .05, .07, [w * (breit / 2 - .04), (oben - .05) / 2, z], { farbe: F.brettDunkel });
      s.brett(breit, .025, .14, [0, Y.platz - h / 2 - .014, .12]); s.brett(breit, .025, .14, [0, Y.vorrat - h / 2 - .014, .2], { farbe: "#a2622f" });
      s.matte(breit + .5, 1.6, "fleck", [0, .02, -.1]);
      if (mitWeg) for (let i = 0; i < (n - 1) * 6; i++) if (i % 6) s.dazu(new T.CylinderGeometry(.016, .016, .008, 10), "messing", { farbe: F.gold, ort: [X(i / 6), oben + .013, .04] });
    });
    const scheiben = paare.map((p, i) => {
      const g = new T.Group(), s = new Sammler(welt.mat);
      s.dazu(drechsel([[0, -.022], [.35, -.022], [.375, -.012], [.375, 0], [.36, .008], [0, .008]], 48), "holz", { farbe: "#8a5230" }); s.dazu(new T.TorusGeometry(.363, .005, 6, 56), "messing", { farbe: F.gold, ort: [0, .008, 0], dreh: [W, 0, 0] });
      modelle[i](s); s.bauen(g); stelle(g, szene, punkt(X(i), oben + .038, -.41).toArray()); g.rotation.y = winkel; g.scale.setScalar(n > 4 ? 1.22 : 1.36);
      const e = new T.Box3().setFromPoints([punkt(X(i) - .45, oben, -.85), punkt(X(i) + .45, oben + .55, .05)]); let x0 = 0, r0 = 0;
      ziel({ art: "griff", box: [e.min.toArray(), e.max.toArray()], aktiv: () => true, tun() {}, start(x) { x0 = x; r0 = g.rotation.y; }, ziehen(x) { g.rotation.y = r0 + (x - x0) * .014; } });
      return g;
    });
    /* Zu Beginn drehen sich alle kurz und zeigen so, dass man sie drehen kann. */
    if (!app.ruhig.matches) warte(1500).then(() => { if (scheiben[0].parent) welt.ablauf(1500, (_, t) => scheiben.forEach((g, i) => { g.rotation.y = winkel + Math.sin(t * Math.PI * 2) * .45 * (1 - t) * (i % 2 ? -1 : 1); })); });
    paare.forEach((p, i) => stelle(tafel(zahlen ? `${i + 1}. ${p[0]}` : p[0].replace(": ", ": | "), b, kopfH, { grund: "#1f5d66", tinte: "#fbf0da", rand: "#f4b557", holz: false, schrift: .1 }), szene, punkt(X(i), Y.name, .1).toArray(), q));
    const teile = anfang.map((nr, j) => ({ nr, netz: stelle(tafel(paare[nr][1], b, h, { schrift: paare[nr][1].length < 9 ? .15 : .1 }), szene, punkt(X(j), Y.vorrat, .22).toArray(), q), hilfe: { name: paare[nr][1], tipp: tipps[nr] }, gross: .4, seite: .5 }));
    const falsch = app.hilfeEinzeln(daten, spiel, t => { if (!t.marke) t.marke = schild((zahlen ? `${t.nr + 1}. ` : "") + paare[t.nr][0].split(":")[0], ueber(t.netz, h * .5), "ding-name zeigen"); });
    const plaetze = paare.map((_, i) => {
      const box = new T.Box3().setFromPoints([punkt(X(i) - b / 2, Y.platz - h / 2, -.66), punkt(X(i) + b / 2, oben + .45, .2)]);
      return { i, einzeln: true, box: [box.min.toArray(), box.max.toArray()], wo: () => ({ ort: punkt(X(i), Y.platz, .13), q }) };
    });
    ablegen({ teile, plaetze, passt: (t, p) => t.nr === p.i, falsch,
      beiPassend: async (t, p) => { const g = scheiben[p.i], a = g.rotation.y, ziel = winkel + Math.PI * 2 * Math.ceil((a - winkel) / Math.PI / 2 + .3); funken(szene, punkt(X(p.i), oben + .4, -.2)); await welt.ablauf(langsam(900), x => { g.rotation.y = a + (ziel - a) * x; }); },
      fertig: () => spiel.geloest(daten.erklaerung) });
    fahre(blick);
  }
  const vonPaaren = d => ({ paare: d.paare, anfang: d.rechtsAnfang, tipps: d.tippsEinzeln });
  const pilgerweg = w => { const d = I.stationen[5].raetsel[1]; modelltisch(d, "pilgerweg", PILGERWEG, w, vonPaaren(d)); };
  const entstehung = w => { const d = I.stationen[8].raetsel[0]; modelltisch(d, "entstehung", ENTSTEHUNG, w, vonPaaren(d)); };
  const sprachen = w => { const d = I.stationen[5].raetsel[2], je = d.spalten.map((_, i) => d.karten.find(k => k.spalte === i)); modelltisch(d, "sprachen", SPRACHEN, w, { paare: d.spalten.map((t, i) => [t, je[i].text]), anfang: d.karten.map(k => k.spalte), tipps: je.map(k => k.tipp), zahlen: false, weg: false }); };

  /* Zwei Reihen Tafeln, die vorn bereitliegen */
  function vorratsbank(s, breit, reihen, h, takt) {
    for (let r = 0; r < reihen; r++) s.brett(breit, .025, .1, [0, .3 + r * takt - h / 2 - .014, .4], { farbe: "#a2622f" });
    for (const w of [-1, 1]) s.brett(.05, .3 + reihen * takt - .15, .14, [w * (breit / 2 + .02), (.3 + reihen * takt - .15) / 2, .4], { farbe: F.brettDunkel });
  }
  /* Die Waage kippt zu der Seite, auf der mehr liegt. Am Ende steht sie gerade. */
  function waage(weiter) {
    const daten = I.stationen[7].raetsel[1], spiel = aufgabe(daten, weiter), { ort } = BLICKE.rollen, szene = innen.szene, L = .98, hoch = 2.3, tiefe = 1.27, b = 1.2, h = .25, takt = .28;
    moebel(szene, ort, 0, s => {
      vorratsbank(s, 3.84, 2, h, takt); s.matte(4.4, 1.6, "fleck", [0, .02, .1]);
      s.dazu(drechsel([[0, 0], [.42, 0], [.43, .04], [.36, .07], [.34, .12], [.12, .17], [.06, .3], [.075, .36], [.045, .42], [.04, 1.1], [.06, 1.14], [.04, 1.2], [.035, 2.1], [.055, 2.14], [.03, 2.2], [0, 2.2]], 36), "messing", { farbe: F.messing, ort: [0, 0, -.12] });
    });
    const balken = moebel(szene, [ort[0], hoch, ort[2] - .12], 0, s => {
      for (const w of [-1, 1]) s.dazu(rohr([[0, 0, 0], [w * .35, .07, 0], [w * .75, .015, 0], [w * L, 0, 0]], .024, 24, 10), "messing", { farbe: F.messing });
      s.dazu(relief(sternForm(.16), .03, .014), "messing", { farbe: F.gold, ort: [0, .02, .01] }); s.dazu(drechsel([[0, 0], [.03, 0], [.05, .05], [.02, .1], [0, .16]], 18), "messing", { farbe: F.gold, ort: [0, .16, 0] });
      for (const w of [-1, 1]) s.kugel(.035, "messing", [w * L, 0, 0], { farbe: F.gold });
    });
    const schalen = daten.spalten.map((t, i) => {
      const g = moebel(szene, [0, 0, 0], 0, s => {
        for (const [x, z] of [[-.58, 0], [.58, 0], [0, -.2]]) s.dazu(rohr([[0, 0, 0], [x * .5, -tiefe * .5, z * .5], [x, -tiefe, z]], .006, 6, 5), "messing", { farbe: F.messing });
        const schale = drechsel([[0, -.09], [.3, -.075], [.55, -.02], [.62, .012], [.625, .02], [.55, 0], [.3, -.055], [0, -.07]], 48); schale.scale(1, 1, .42); s.dazu(schale, "messing", { farbe: F.messing, ort: [0, -tiefe, 0] });
      });
      const k = tafel(t, 1.02, .22, { grund: "#1f5d66", tinte: "#fbf0da", rand: "#f4b557", holz: false, schrift: .13 }); k.position.set(0, -tiefe - .09, .24); g.add(k); return g;
    });
    const liegt = [[], []]; let kipp = 0;
    const seite = i => V(ort[0] + (i ? 1 : -1) * L * Math.cos(kipp), hoch - (i ? 1 : -1) * L * Math.sin(kipp), ort[2] - .12), stand = (i, r) => seite(i).add(V(0, -tiefe + .15 + r * takt, .02));
    const stellen = w => { kipp = w; balken.rotation.z = -w; schalen.forEach((g, i) => { g.position.copy(seite(i)); liegt[i].forEach((t, r) => t.netz.position.copy(stand(i, r))); }); welt.neu(); };
    stellen(0);
    const teile = daten.karten.map((k, i) => ({ netz: stelle(tafel(k.text, b, h, { schrift: .1 }), szene, [ort[0] + (i % 3 - 1) * 1.27, .3 + (1 - Math.floor(i / 3)) * takt, ort[2] + .42]), spalte: k.spalte, hilfe: { name: k.text, tipp: k.tipp }, gross: .34, seite: .5 }));
    const falsch = app.hilfeEinzeln(daten, spiel, t => { if (!t.marke) t.marke = schild(daten.spalten[t.spalte], ueber(t.netz, h * .5), "ding-name zeigen"); });
    ablegen({ teile, falsch, passt: (t, p) => t.spalte === p.i,
      plaetze: [0, 1].map(i => { const x = ort[0] + (i ? L : -L); return { i, box: [[x - .7, .8, ort[2] - .4], [x + .7, 2.2, ort[2] + .2]], wo: () => ({ ort: stand(i, liegt[i].length), q: lage() }) }; }),
      beiPassend: async (t, p) => { liegt[p.i].push(t); const a = kipp, z = (liegt[1].length - liegt[0].length) * .055; await welt.ablauf(langsam(1100), (_, x) => stellen(a + (z - a) * (1 - Math.cos(x * 11) * Math.exp(-x * 4.2)) + (x === 1 ? (z - a) * Math.cos(11) * Math.exp(-4.2) : 0))); },
      fertig: () => { funken(szene, V(ort[0], hoch + .2, ort[2]), 30); spiel.geloest(daten.erklaerung3d); } });
    fahre("rollen");
  }

  /* Drei Lampen aus farbigem Glas. Mit jedem passenden Namen wird eine heller. */
  function namenslampen(weiter) {
    const daten = I.stationen[6].raetsel[1], spiel = aufgabe(daten, weiter), { ort } = BLICKE.gruppen, szene = innen.szene, b = 1.16, h = .22, takt = .245, X = i => (i - 1) * 1.36, yKette = r => 1.62 - r * takt, farben = ["#d8582f", "#e8a52c", "#2f8f9c"];
    moebel(szene, ort, 0, s => {
      vorratsbank(s, 3.75, 3, h, takt); s.matte(4.6, 1.5, "fleck", [0, .02, .1]);
      s.brett(4.3, .09, .09, [0, 2.78, 0], { farbe: F.brettDunkel }); for (const w of [-1, 1]) { s.brett(.08, 2.76, .08, [w * 2.1, 1.38, 0], { farbe: F.brettDunkel }); s.brett(.1, .06, .6, [w * 2.1, .03, 0], { farbe: F.brettDunkel }); }
      for (let i = 0; i < 3; i++) {
        s.dazu(new T.CylinderGeometry(.006, .006, .2, 6), "messing", { farbe: F.messing, ort: [X(i), 2.65, 0] });
        s.dazu(drechsel([[.0, .56], [.03, .55], [.05, .5], [.1, .47], [.105, .45]], 24), "messing", { farbe: F.gold, ort: [X(i), 2, 0] }); s.dazu(drechsel([[.09, .06], [.1, .04], [.06, .015], [.03, -.03], [0, -.05]], 24), "messing", { farbe: F.gold, ort: [X(i), 2, 0] });
        for (let j = 0; j < 8; j++) { const w = j * Math.PI / 4, p = (r, y) => [X(i) + r * Math.cos(w), 2 + y, r * Math.sin(w)]; s.dazu(rohr([p(.1, .46), p(.175, .32), p(.182, .22), p(.09, .05)], .006, 14, 5), "messing", { farbe: F.gold }); }
        for (const w of [-1, 1]) s.dazu(new T.CylinderGeometry(.004, .004, .98, 5), "messing", { farbe: F.messing, ort: [X(i) + w * .5, 1.42, -.03] });
      }
    });
    const lampen = daten.spalten.map((t, i) => {
      const dunkel = new T.Color(farben[i]).multiplyScalar(.3), hell = new T.Color(farben[i]).lerp(new T.Color("#fff0c0"), .5), glas = stelle(new T.Mesh(drechsel([[.1, .455], [.165, .33], [.176, .22], [.08, .055]], 32, 2), farbig(dunkel, { transparent: true, opacity: .93 })), szene, [ort[0] + X(i), 2, ort[2]]);
      const g = new T.Sprite(new T.SpriteMaterial({ map: welt.muster.schein, color: farben[i], transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 })); g.scale.setScalar(1.7); stelle(g, szene, [ort[0] + X(i), 2.24, ort[2] + .05]);
      stelle(tafel(t, b, .23, { grund: "#1f5d66", tinte: "#fbf0da", rand: "#f4b557", holz: false, schrift: .13 }), szene, [ort[0] + X(i), 1.875, ort[2] + .03]);
      return { hell: x => { glas.material.color.lerpColors(dunkel, hell, x); g.material.opacity = x * .75; g.scale.setScalar(1 + x); } };
    });
    const teile = daten.karten.map((k, i) => ({ netz: stelle(tafel(k.text, b, h, { schrift: .115 }), szene, [ort[0] + (i % 3 - 1) * 1.24, .3 + (2 - Math.floor(i / 3)) * takt, ort[2] + .42]), spalte: k.spalte, hilfe: { name: k.text, tipp: k.tipp }, gross: .34, seite: .5 }));
    const falsch = app.hilfeEinzeln(daten, spiel, t => { if (!t.marke) t.marke = schild(daten.spalten[t.spalte], ueber(t.netz, h * .5), "ding-name zeigen"); });
    ablegen({ teile, falsch, passt: (t, p) => t.spalte === p.i,
      plaetze: daten.spalten.map((_, i) => ({ i, box: [[ort[0] + X(i) - .62, 1, ort[2] - .15], [ort[0] + X(i) + .62, 2.6, ort[2] + .15]], wo() { return { ort: V(ort[0] + X(i), yKette(this.menge || 0), ort[2]), q: lage() }; } })),
      beiPassend: async (t, p) => { const a = (p.menge - 1) / 3; funken(szene, V(ort[0] + X(p.i), 2.2, ort[2] + .2), 10); await welt.ablauf(langsam(700), x => lampen[p.i].hell(a + x / 3)); },
      fertig: () => spiel.geloest(daten.erklaerung) });
    fahre("gruppen");
  }

  /* Finale: Das Licht aus dem Kirchenfenster und das Licht des Sterns treffen sich auf dem Teppich. */
  function lichtkreise(weiter) {
    const daten = FI.raetsel[0], spiel = aufgabe(daten, weiter), szene = innen.szene, Z = -3.75, R = 1.55, M = .95, q = lage(-W + .3, 0), b = 1.06, h = .27, XS = [-1.63, 0, 1.63];
    const vorher = schein.visible, uebrig = [innen.gebetsteppich, ...hof.fluegel]; schein.visible = false; uebrig.forEach(n => { n.visible = false; }); weg(() => { schein.visible = vorher; uebrig.forEach(n => { n.visible = true; }); });
    [lichtBild(["#3f5fae", "#6c4a9c", "#2f7fa8", "#8a5aa8"], "#e6e9ff", false), lichtBild(["#e0a23a", "#f0bf55", "#cf8a2c", "#f3cd74"], "#fff3cf", true)].forEach((bild, i) => {
      const n = stelle(new T.Mesh(new T.CircleGeometry(R, 72), farbig("#fff", { map: bild, transparent: true, opacity: 0, depthWrite: false })), szene, [i ? M : -M, .04 + i * .004, Z], lage(-W, 0)); n.renderOrder = 2 + i;
      warte(500 + i * 700).then(() => { if (n.parent) welt.ablauf(langsam(1200), t => { n.material.opacity = .74 * t; n.scale.setScalar(.6 + .4 * t); }); });
    });
    daten.spalten.forEach((t, i) => stelle(tafel(t, 1.12, .27, { grund: "#1f5d66", tinte: "#fbf0da", rand: "#f4b557", holz: false, schrift: .16 }), szene, [XS[i] * 1.02, .16, Z - (i === 1 ? 1.62 : 1.42)], lage(-.75, 0)));
    const reihen = daten.spalten.map((_, i) => daten.karten.filter(k => k.spalte === i).length);
    const teile = daten.karten.map((k, i) => ({ netz: stelle(tafel(k.text, b, h, { schrift: .1 }), szene, [(i % 4 - 1.5) * 1.12, .1, i < 4 ? -1.98 : -1.62], q), spalte: k.spalte, hilfe: { name: k.text, tipp: k.tipp }, gross: .34, seite: .5 }));
    const falsch = app.hilfeEinzeln(daten, spiel, t => { if (!t.marke) t.marke = schild(daten.spalten[t.spalte], ueber(t.netz, .16), "ding-name zeigen"); });
    ablegen({ teile, falsch, passt: (t, p) => t.spalte === p.i,
      plaetze: XS.map((x, i) => ({ i, box: [[x - (i === 1 ? .56 : .9), 0, Z - 1.2], [x + (i === 1 ? .56 : .9), .1, Z + 1.2]], wo() { return { ort: V(x, .1, Z + ((this.menge || 0) - (reihen[i] - 1) / 2) * .36), q }; } })),
      beiPassend: async (t, p) => funken(szene, V(t.netz.position.x, .2, t.netz.position.z), 12),
      fertig: () => spiel.geloest(daten.erklaerung) });
    fahre("gott");
  }
  function lichtBild(farben, linie, stern) {
    const c = document.createElement("canvas"), g = 512, x = c.getContext("2d"), m = g / 2; c.width = c.height = g; x.translate(m, m); x.lineJoin = "round";
    const ring = (n, r1, r2, v) => { for (let i = 0; i < n; i++) { const a = (i + v) * Math.PI * 2 / n, e = a + Math.PI * 2 / n; x.beginPath(); x.arc(0, 0, r2, a, e); x.arc(0, 0, r1, e, a, true); x.closePath(); x.fillStyle = farben[(i + (r1 | 0)) % 4]; x.fill(); x.strokeStyle = linie; x.lineWidth = 5; x.stroke(); } };
    ring(24, 205, 250, 0); ring(12, 130, 205, .5); ring(12, 0, 130, 0);
    for (let i = 0; i < (stern ? 8 : 12); i++) { const w = i * Math.PI * 2 / (stern ? 8 : 12); x.save(); x.rotate(w); x.beginPath(); if (stern) x.rect(-62, -62, 124, 124); else x.arc(0, -166, 30, 0, 7); x.fillStyle = farben[(i + 1) % 4]; if (!stern) x.fill(); x.stroke(); x.restore(); }
    const f = x.createRadialGradient(0, 0, 60, 0, 0, m); f.addColorStop(0, "rgba(255,255,255,.35)"); f.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = f; x.beginPath(); x.arc(0, 0, 252, 0, 7); x.fill();
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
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
    const daten = I.stationen[8].raetsel[1], spiel = aufgabe(daten, weiter), szene = innen.szene, farben = ["#b4573a", "#c98a24", "#2c727a", "#7a4526", "#5c6b38", "#94342a"];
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
      funken(szene, o.p, 10);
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
      5: [teppich, pilgerweg, sprachen],
      6: [perlen, namenslampen, kachelAbnehmen],
      7: [lebenslauf, waage], 8: [entstehung, lesebaender, w => sortierwand(I.stationen[8].raetsel[2], "buecher", w)],
      9: [lichtkreise, ersterBlick, wort]
    }
  };
}

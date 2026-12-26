/* Die Rätsel im Raum, eine Funktion für jeden Teil einer Station.
   Texte und Lösungen stehen in inhalte.js, Blickpunkte in stationen.js.
   Was ein Rätsel aufbaut, meldet es mit k3.weg() ab. Danach ist die Moschee wieder leer. */
import * as T from "./vendor/three/three.module.min.js";
import { F, Sammler, sternForm, flach } from "./bauteile.js";
import { TAFEL_Y } from "./moschee.js";
import { tafel, tafelBild, brettMit, kachelBild, buchRuecken, bildMedaille } from "./muster.js";
import { richtung, sonnenGrad } from "./himmel.js";
import { deckenrand, drechsel, relief, rohr } from "./feinformen.js";
import { SPRACHEN, ENTSTEHUNG, PILGERWEG } from "./modelle.js";
import { ART, Kleinwelt, kleineZeit } from "./kleinwelt.js";
import { GABEN, LEBENSBILDER } from "./lebensbilder.js";
import { SINNBILD, abendtafel, dattelteller, glaslampe, kuppeldach, perle, prachtsaeule, rohsaeule, tischlaterne } from "./kleinode.js";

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

  /* Eine kleine Welt aufstellen, ihre Lichter und Bewegungen laufen, bis das Rätsel verlassen wird. */
  const beleben = (w, szene, ort, q) => { stelle(w.g, szene, ort, q); kleineZeit(6, welt.pixelhoehe); w.bild(6); weg(welt.lebe(t => { kleineZeit(6 + t, welt.pixelhoehe); w.bild(6 + t); })); return w; };
  const kraft = (w, k) => { w.kraft = k; if (app.ruhig.matches) w.bild(6); welt.neu(); };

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
      const netz = buch ? buchRuecken(k.text, b - .04, h, tief, farben[i % 6]) : tafel(k.text, b, h, { schrift: eng ? .15 : .115 });
      stelle(netz, szene, punkt(xV(i), yVorne(vorne - 1 - Math.floor(i / jeReihe)), buch ? .3 : .22).toArray(), q);
      return { netz, bild: buch && k.bild, spalte: k.spalte, hoch: h * .5, hilfe: { name: k.text, tipp: k.tipp }, gross: .34, seite: .5 };
    });
    const falsch = app.hilfeEinzeln(daten, spiel, t => { if (!t.marke) t.marke = schild(daten.spalten[t.spalte].split(":")[0], ueber(t.netz, t.hoch), "ding-name zeigen"); });
    const plaetze = daten.spalten.map((_, i) => {
      const e = [punkt(xS(i) - b / 2, yPlatz(reihen - 1) - h / 2, -.1), punkt(xS(i) + b / 2, yKopf + kopfH / 2, .2)], box = new T.Box3().setFromPoints(e);
      return { spalte: i, box: [box.min.toArray(), box.max.toArray()], wo() { return { ort: punkt(xS(i), yPlatz(Math.min(reihen - 1, this.menge || 0)), buch ? .03 : 0), q }; } };
    });
    ablegen({ teile, plaetze, passt: (t, p) => t.spalte === p.spalte, falsch, beiPassend: async t => {
      if (!t.bild) return funken(szene, t.netz.position);
      /* Das Bild erscheint groß vor dem Regal und sinkt dann in den Buchrücken. */
      const [kx, kr] = t.netz.userData.kreis, ziel = t.netz.position.clone().add(V(kx, 0, tief / 2 + .035).applyQuaternion(q)), vorn = t.netz.position.clone().add(V(0, .06, .62).applyQuaternion(q)), m = stelle(bildMedaille(t.bild), szene, vorn.toArray(), q);
      m.renderOrder = 6; funken(szene, vorn, 14); if (t.marke) t.marke.remove();
      await welt.ablauf(langsam(520), (_, a) => { const r = 1 - a; m.scale.setScalar(Math.max(.001, .27 * (1 - 2.2 * r ** 3 + 1.2 * r * r))); }); await warte(langsam(520));
      await welt.ablauf(langsam(520), a => { m.position.lerpVectors(vorn, ziel, a); m.scale.setScalar(.27 + (kr - .27) * a); }); t.netz.userData.zeigen(t.bild); entsorgen(m); welt.neu();
    }, fertig: () => spiel.geloest(daten.erklaerung) });
    fahre(blick);
  }

  /* ================= 1 Tür und Schuhregal ================= */
  function gruss(weiter) {
    const daten = I.stationen[1].raetsel[0], spiel = aufgabe(daten, weiter, { hinweis: D.tafelHinweis });
    welt.tuer(0); hof.sternlicht(0, 0);
    hof.staender.visible = true; weg(() => { hof.staender.visible = false; hof.sternlicht(0, 0); hof.tafeln.forEach(t => { t.visible = false; }); });
    schild(daten.schild, V(0, 3.62, .16), "schild");
    const teile = hof.tafeln.map((netz, i) => {
      netz.visible = true; netz.position.set(-.35, TAFEL_Y[i], 1.97); netz.quaternion.identity(); netz.scale.setScalar(1);
      return { netz, nr: i, gross: .26, seite: .18 };
    });
    const falsch = app.hilfe(daten, spiel, () => daten.antworten.forEach((a, i) => { if (a.richtig) teile[i].marke = schild(I.hilfe.loesung, ueber(teile[i].netz, .25), "ding-name zeigen"); }));
    ablegen({ teile, noetig: 1, passt: t => daten.antworten[t.nr].richtig, falsch,
      plaetze: [{ box: [[-1.1, .9, -.2], [1.1, 3.3, .1]], wo: () => ({ ort: V(0, 1.85, -.08), q: lage() }) }],
      fertig: async () => {
        /* Friede sei mit euch: Das Muster leuchtet auf, die Tür geht einen Spalt auf, Licht fällt in den Hof. */
        welt.sperren(true); const t = teile.find(a => a.fest); teile.forEach(a => { if (!a.fest) a.netz.visible = false; }); hof.staender.visible = false;
        const staub = new Kleinwelt(); let hell = 0; staub.lichter(46, (i, z) => { const a = (z * .07 + i * .618) % 1, u = Math.sin(i * 12.9) * .5; return [u * (.5 + 3 * a), .25 + 1.9 * ((i * .37) % 1) + .15 * Math.sin(z + i), -.1 + a * 3.6, .05 + .03 * Math.sin(i), hell * Math.sin(a * Math.PI) * .7]; }, ["#ffd27a", "#fff0c4", "#ffb648"]); beleben(staub, hof.szene, [0, 0, 0]);
        await welt.ablauf(langsam(1500), (_, a) => hof.sternlicht(a * 1.05)); await warte(langsam(500));
        await welt.ablauf(langsam(600), a => { t.netz.scale.setScalar(Math.max(.001, 1 - a)); t.netz.position.z = -.08 + .5 * a; }); t.netz.visible = false; funken(hof.szene, V(0, 1.85, .45), 26);
        await welt.ablauf(langsam(2300), a => { hell = a; hof.tuerlicht(a, 1); welt.tuer(.4 * a); });
        welt.sperren(false); spiel.geloest(daten.erklaerung);
      } });

    welt.fahren(ORTE[1].kamera, ORTE[1].blick);
  }
  function wegraeumen(weiter) {
    const daten = I.stationen[1].raetsel[1], spiel = aufgabe(daten, weiter);
    k3.sortiertGerade(true); weg(() => k3.sortiertGerade(false));
    const mehr = { ball: { gross: .8 }, kette: { gross: 1 }, rolle: { gross: .55 } };
    const teile = daten.antworten.map(a => {
      const t = { netz: k3.DINGE[a.ding].netz, ding: k3.DINGE[a.ding], richtig: !!a.richtig, hilfe: { name: a.text, tipp: a.tipp }, gross: .75, schraeg: .5, ...mehr[a.ding] };
      t.netz.position.copy(t.ding.anfang.ort); t.netz.quaternion.copy(t.ding.anfang.q);
      t.schrift = schild(a.text, ueber(t.netz, a.ding === "kette" ? -.12 : a.ding === "rolle" ? .17 : a.ding === "ball" ? .24 : -.22));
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
    const ordnung = ordnen({ teile, plaetze });
    /* Bewegtes Wasser im Becken, Ringe und Tropfen unter jedem Hahn */
    const becken = new Kleinwelt({ sonne: [.6, .7, .1], sonneF: "#ffe6bd", stark: 1.7, himmel: "#d6e6ea", boden: "#8fb0b0", hell: 1 }), flaechen = new T.PlaneGeometry(.5 / 6, 2.72 / 6); flaechen.rotateX(-W);
    const spiegel = new Kleinwelt({ sonne: [.6, .7, .1], sonneF: "#ffe6bd", stark: 1.5, himmel: "#d6e6ea", boden: "#8fb0b0", hell: .9 }); spiegel.dazu(flaechen, "#1b8296", { art: ART.wasser, ph: .8 }); spiegel.g.scale.setScalar(6); beleben(spiegel.fertig(), hof.szene, [-7.42, .663, 7]);
    const strom = [0, 0, 0, 0]; becken.lichter(4 * 15, (i, t) => { const h = i % 4, nr = Math.floor(i / 4), z = hahnZ(h) - 7; if (nr === 0) { const a = (t * .55 + h * .31) % 1, f = Math.max(0, (a - .55) / .3); return [-.08, .27 - .27 * f * f, z, .035, a < .85 && strom[h] < .1 ? .8 : 0]; } const a = (t * 1.7 + nr / 14 + h * .2) % 1, w = nr * 2.4; return [-.08 + Math.cos(w) * .16 * a, .01 + .2 * a - .26 * a * a, z + Math.sin(w) * .16 * a, .03, strom[h] * (1 - a) * .9]; }, "#bfeef8");
    beleben(becken, hof.szene, [-7.42, .662, 7]);
    const ringe = [0, 1, 2, 3].flatMap(i => [0, 1].map(j => { const n = stelle(new T.Mesh(new T.RingGeometry(.86, 1, 40), farbig("#e6fbff", { transparent: true, opacity: 0, depthWrite: false })), hof.szene, [-7.5, .668, hahnZ(i)], lage(-W, 0)); n.scale.setScalar(.001); return { n, i, j }; }));
    weg(welt.lebe(t => ringe.forEach(({ n, i, j }) => { const an = strom[i] > .1, a = an ? (t * 1.3 + j * .5) % 1 : Math.max(0, ((t * .55 + i * .31 + .15) % 1) - j * .12); n.scale.setScalar(.02 + a * (an ? .17 : .13)); n.material.opacity = (an ? .55 : a < .7 ? .35 : 0) * (1 - a); })));
    const wasserstoff = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { zeit: { value: 0 } }, vertexShader: "varying vec2 u; varying vec3 n; void main(){ u=uv; n=normalMatrix*normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: "varying vec2 u; varying vec3 n; uniform float zeit; void main(){ float s=.5+.5*sin(u.x*38.+sin(u.y*9.+zeit*15.)*1.4), l=.5+.5*sin(u.y*16.+zeit*21.+u.x*12.); float rand=1.-abs(normalize(n).z); gl_FragColor=vec4(mix(vec3(.45,.8,.88),vec3(.96,1.,1.),clamp(s*l+rand*.7,0.,1.)),.55+.35*rand); }" }); wasserstoff.userData.eigen = true;
    weg(welt.lebe(t => { wasserstoff.uniforms.zeit.value = t; }));
    const strahl = [0, 1, 2, 3].map(i => { const g = drechsel([[.03, -.262], [.021, -.22], [.0165, -.12], [.019, 0]], 18); const n = stelle(new T.Mesh(g, wasserstoff), hof.szene, [-7.5, .93, hahnZ(i)]); n.visible = false; return n; });
    const falsch = app.hilfe(daten, spiel, () => ordnung.verraten(t => schild(`${daten.platz} ${t.nr + 1}`, ueber(t.netz, -.33), "ding-name zeigen")));
    spiel.knopf(daten.pruefen3d, async () => {
      if (welt.gesperrt || ordnung.fertig) return;
      if (!ordnung.voll()) return spiel.hinweis([["", D.fehltNoch]]);
      welt.sperren(true);
      const folge = ordnung.folge().map(i => teile[i].nr);
      let gut = 0;
      for (; gut < 4 && folge[gut] === gut; gut++) {
        const s = strahl[gut], nr = gut; s.visible = true;
        await welt.ablauf(langsam(650), t => { s.scale.y = Math.max(.02, Math.min(1, t * 2)); strom[nr] = t; }); funken(hof.szene, plaetze[nr].ort.clone().add(V(.15, 0, 0)), 10);
      }
      if (gut === 4) { ordnung.fertig = true; teile.forEach(t => { if (t.marke) t.marke.hidden = true; }); spiel.geloest(daten.erklaerung); }
      else { await warte(langsam(700)); strahl.forEach(n => { n.visible = false; }); strom.fill(0); welt.neu(); falsch(); }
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
      /* Genau eine von vierzig Münzen fliegt, mit einem Schweif aus Licht. Danach steht auf der Kasse, wofür sie da ist. */
      const a = V(...MUENZE), b = V(2.5, .95, .6), auf = a.clone().add(V(0, .42, .25)), ort = (t, z) => z.copy(a).lerp(b, t).setY(a.y + (b.y - a.y) * t + Math.sin(t * Math.PI) * .75).addScaledVector(V(0, .42, .25), (1 - t) ** 2), p = V();
      let lauf = 0, an = 0; const schweif = new Kleinwelt(); schweif.lichter(34, (i, z) => { if (i > 32) return [m.position.x, m.position.y, m.position.z, .55, an * .55]; ort(Math.max(0, lauf - i * .011), p); return [p.x + .012 * Math.sin(i * 7 + z * 9), p.y + .012 * Math.cos(i * 5 + z * 8), p.z, .085 * (1 - i / 36), lauf - i * .011 > 0 ? an * (1 - i / 33) : 0]; }, ["#ffd36e", "#fff0c4", "#ffb648"]); beleben(schweif, hof.szene, [0, 0, 0]);
      await welt.ablauf(langsam(900), t => { an = t; m.position.lerpVectors(a, auf, t); m.rotation.x = 1.35 * t; m.rotation.y = t * 6.28; m.scale.setScalar(1 + .7 * t); });
      await welt.ablauf(langsam(1700), t => { lauf = t; ort(t, m.position); m.rotation.x = 1.35 + t * 11; m.scale.setScalar(1.7 - .7 * t); });
      m.visible = false; m.rotation.set(0, 0, 0); m.scale.setScalar(1); an = 0; funken(hof.szene, V(2.5, 1.12, .7), 24);
      await welt.ablauf(langsam(600), t => { hof.deckel.rotation.x = -1.15 * (1 - t); });
      const g = beleben(GABEN(), hof.szene, [2.5, 1.156, .6]); funken(hof.szene, V(2.5, 1.3, .7), 14); await welt.ablauf(langsam(700), (_, t) => { const r = 1 - t; g.g.scale.setScalar(Math.max(.001, 1.05 * (1 - 2.2 * r ** 3 + 1.2 * r * r))); kraft(g, t); });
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
    const dachwelt = beleben(kuppeldach(4.7), szene, [ort[0], 1.68, z]), dach = dachwelt.g; dach.rotation.z = .07;
    const SAEULEN = { 0: ["gebet", "#28548f"], 2: ["pilgerfahrt", "#9c3f2c"], 3: ["abgabe", "#2d7c52"], 4: ["bekenntnis", "#1c7f8c"], 6: ["fasten", "#5b4393"] };
    const saeule = [0, 1, 2, 3, 4].map(i => {
      const roh = rohsaeule(1.55, .115), u = roh.stoff.uniforms; u.schnitt.value = -1; u.seite.value = -1; stelle(roh.g, szene, [X(i), .2, z]); roh.bild(6); return roh;
    });
    const lampen = ["#e0a02c", "#c8502c", "#2c8f9c", "#7a5ab0"].map((f, i) => { const l = glaslampe(f, .15, 1.05); const klein = 1 / dach.scale.x; l.g.position.set((i - 1.5) * .88, .01, .14).multiplyScalar(klein); l.g.scale.multiplyScalar(klein); dach.add(l.g); weg(welt.lebe(t => { l.bild(6 + t); l.g.rotation.z = .05 * Math.sin(t * 1.3 + i * 1.7) - dach.rotation.z; l.g.rotation.x = .035 * Math.sin(t * 1.1 + i); })); return l; });
    const teile = daten.antworten.map((a, i) => { const oben = i < 4, k = oben ? i - 1.5 : i - 5; return { netz: stelle(tafel(a.text.replace(": ", ": | "), .9, .24, { schrift: .105 }), szene, [ort[0] + k * .92, oben ? .57 : .3, z + .53]), nr: i, richtig: !!a.richtig, hilfe: { name: a.text, tipp: a.tipp }, gross: .4, seite: .5 }; });
    const falsch = app.hilfeEinzeln(daten, spiel, t => { if (!t.marke) t.marke = schild(daten.urteilFalsch, ueber(t.netz, .13), "ding-name zeigen"); });
    ablegen({ teile, noetig: 5, passt: t => t.richtig, falsch,
      plaetze: saeule.map((n, i) => ({ einzeln: true, i, box: [[X(i) - .42, .7, z - .2], [X(i) + .42, 1.85, z + .2]], wo: () => ({ ort: V(X(i), 1.0, z + .19), q: lage() }) })),
      beiPassend: async (t, p, menge) => {
        /* Von unten nach oben wird aus rohem Stein eine Säule mit eigenem Muster, dann wächst ihr Sinnbild heraus. */
        const roh = saeule[p.i], [bild, farbe] = SAEULEN[t.nr], neu = beleben(prachtsaeule(1.55, .125, farbe), szene, [X(p.i), .2, z]), a = neu.stoff.uniforms, b = roh.stoff.uniforms, von = dach.rotation.z, nach = .07 * (1 - menge / 5), y = dach.position.y, hoch = 1.55 / 2.6;
        a.seite.value = 1; a.schnitt.value = -1;
        await welt.ablauf(langsam(1500), q => { a.schnitt.value = b.schnitt.value = -.03 + (hoch + .06) * q; dach.rotation.z = von + (nach - von) * q; dach.position.y = y + .016 * q; });
        a.schnitt.value = 99; roh.g.visible = false;
        const s = beleben(SINNBILD[bild](), szene, [X(p.i), 1.13, z + .24]); funken(szene, V(X(p.i), 1.35, z + .3), 18);
        welt.ablauf(langsam(700), (_, q) => { const r = 1 - q; s.g.scale.setScalar(Math.max(.001, .92 * (1 - 2.2 * r ** 3 + 1.2 * r * r))); s.g.rotation.y = r * 3; });
        if (menge < 5) await welt.ablauf(langsam(600), q => kraft(lampen[menge - 1], q));
      },
      fertig: async () => { const w = dachwelt; funken(szene, V(ort[0], 2.6, z + .3), 34); const { kamera: [a, b, c], blick } = BLICKE.saeulen; welt.fahren([a, b + .25, c + 1.5], [blick[0], blick[1] + .3, blick[2]]); welt.ablauf(langsam(1800), q => kraft(w, q)); spiel.geloest(daten.erklaerung); } });
    fahre("saeulen");
  }

  /* ================= 4 Himmel und Tisch ================= */
  let uhrLauf = 0;
  function uhr(nachZeit, mitBlick = true, ms = 420) {
    const lauf = ++uhrLauf, von = welt.zeit, k = welt.k, g = k.gier, n = k.nick;
    /* Der Blick folgt am Tag der Sonne und nachts dem Mond. */
    const tags = Math.max(6, Math.min(18, nachZeit)), nacht = nachZeit > 12 ? Math.max(0, Math.min(1, (nachZeit - 18.4) / 1.2)) : Math.max(0, Math.min(1, (5.4 - nachZeit) / 1.2)), s = welt.sonnenBlick(tags), mo = welt.sonnenBlick(13.67);
    const nach = s + Math.atan2(Math.sin(mo - s), Math.cos(mo - s)) * nacht, hoch = (.12 + .38 * Math.sin((tags - 6) / 12 * Math.PI)) * (1 - nacht) + .3 * nacht;
    return welt.ablauf(ms, t => {
      if (lauf !== uhrLauf) return;
      welt.zeitStellen(von + (nachZeit - von) * t);
      if (mitBlick && !app.ruhig.matches && !welt.gesperrt) k.gier = g + Math.atan2(Math.sin(nach - g), Math.cos(nach - g)) * t, k.nick = n + (hoch - n) * t;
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
    welt.sonnenbahn(true); weg(() => welt.sonnenbahn(false)); setzen(welt.zeit, true);
    const [bx, bz] = richtung(sonnenGrad(Math.max(6, Math.min(18, welt.zeit)))); welt.fahren([-2, 1.6, 10], [-2 + bx * 5, 3, 10 + bz * 5]);
  }
  function tisch(weiter) {
    const daten = I.stationen[4].raetsel[1], spiel = aufgabe(daten, weiter), { ort } = BLICKE.tisch, szene = hof.szene;
    uhr(12, false, 1200);
    moebel(szene, ort, 0, s => {
      s.brett(3.1, .06, 1.96, [0, .72, 0], { farbe: "#b9784a" }); for (const x of [-1.4, 1.4]) for (const z of [-.84, .84]) s.brett(.09, .7, .09, [x, .35, z], { farbe: F.brettDunkel });
      /* Leinendecke mit Falten, darauf ein Läufer mit goldenen Sternen */
      s.kasten(3.18, .012, 2.04, "farbe", [0, .757, 0], { farbe: "#fbf1da" }); s.dazu(deckenrand(3.18, 2.04, .3, { falten: 11, tiefe: .03 }), "farbe", { farbe: "#f6e8c8", ort: [0, .762, 0] });
      s.kasten(3.2, .006, .5, "farbe", [0, .764, -.13], { farbe: "#8c2f2a" }); for (const v of [-1, 1]) { s.kasten(3.2, .007, .022, "farbe", [0, .764, -.13 + v * .222], { farbe: "#d9a441" }); s.kasten(3.2, .007, .01, "farbe", [0, .764, -.13 + v * .19], { farbe: "#1f6a72" }); }
      for (let i = 0; i < 9; i++) s.dazu(flach(sternForm(.085)), "farbe", { farbe: i % 2 ? "#1f6a72" : "#d9a441", ort: [(i - 4) * .36, .7685, -.13], dreh: [-W, 0, 0] });
      s.matte(3.7, 2.6, "fleck", [0, .016, 0]);
      s.brett(.5, .04, .5, [2, .55, .3]); for (const x of [-.2, .2]) for (const z of [-.2, .2]) s.brett(.05, .53, .05, [2 + x, .27, .3 + z], { farbe: F.brettDunkel });
    });
    const lichter = [-1, 1].map(w => beleben(tischlaterne(.46), szene, [ort[0] + w * 1.43, .764, ort[2] - .16]));
    const an = daten.antworten.map(() => false); let fertig = false;
    /* Nach der Lösung geht die Sonne unter, die Laternen gehen an, und für alle ist gedeckt. */
    const fastenbrechen = async () => {
      const essen = beleben(abendtafel(), szene, [ort[0], .766, ort[2]]), f = essen.g.scale.x; essen.g.visible = false;
      gegen.forEach(g => { if (g.el) g.el.hidden = true; welt.ablauf(langsam(500), t => g.karte.scale.setScalar(Math.max(.001, 1 - t))); if (!an[g.i]) welt.gleiten(g.teller, g.platz, lage(), 900); });
      uhr(18.9, false, langsam(3200)); await welt.ablauf(langsam(1500), () => {});
      if (!essen.g.parent) return;
      essen.g.visible = true; welt.ablauf(langsam(900), (_, t) => { const r = 1 - t; essen.g.scale.set(f, f * Math.max(.001, 1 - 2.2 * r ** 3 + 1.2 * r * r), f); });
      lichter.forEach((l, i) => welt.ablauf(langsam(1400 + i * 500), t => kraft(l, t))); welt.ablauf(langsam(2200), t => kraft(essen, t));
      const schein = new Kleinwelt(); schein.lichter(4, (i, t, k) => [[-1.35, -.45, .45, 1.35][i], .22, [-.05, .2, .2, -.05][i], 1.7 + .05 * Math.sin(t * 5 + i * 2), .34 * k], "#ff9a3c"); schein.g.traverse(n => { if (n.material) { const u = n.material.uniforms; n.material = n.material.clone(); Object.assign(n.material, { uniforms: u, depthTest: false }); n.material.userData.eigen = true; } }); beleben(schein, szene, [ort[0], .77, ort[2]]); welt.ablauf(langsam(2200), t => kraft(schein, t)); funken(szene, V(ort[0], .95, ort[2] - .1), 26);
    };
    const gegen = daten.antworten.map((a, i) => {
      const x = ort[0] + (i % 3 - 1) * 1.02, z = ort[2] + (i < 3 ? -.82 : .16), karte = stelle(tafel(a.text, .92, .24, { schrift: .1 }), szene, [x, .87, z], lage(-.35, 0));
      const teller = dattelteller().g;
      const heimat = V(ort[0] + 2, .59 + i * .022, ort[2] + .3); stelle(teller, szene, heimat.toArray()); teller.scale.setScalar(.92);
      const platz = V(x, .764, z + .3);
      ziel({ art: "knopf", box: [[x - .47, .75, z - .06], [x + .47, 1, z + .46]], aktiv: () => !fertig, tun: () => { an[i] = !an[i]; welt.gleiten(teller, an[i] ? platz : heimat, lage()); } });
      return { karte, teller, heimat, platz, i };
    });
    const falsch = app.hilfe(daten, spiel, () => {
      const g = gegen.filter(x => an[x.i] !== !!daten.antworten[x.i].richtig).sort((a, b) => !!a.el - !!b.el)[0], r = !!daten.antworten[g.i].richtig;
      if (!g.el) g.el = schild(r ? daten.urteilRichtig : daten.urteilFalsch, ueber(g.karte, .16), "ding-name zeigen");
      return true;
    });
    spiel.knopf(I.hilfe.pruefen, () => { if (an.every((w, i) => w === !!daten.antworten[i].richtig)) { fertig = true; fastenbrechen(); spiel.geloest(daten.erklaerung3d); } else falsch(); });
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
      const l = linie(6.3), w = new Kleinwelt(); w.lichter(40, (i, t, k) => { const a = (t * .16 + i / 40) % 1; return [.09 * Math.sin(i * 2.4 + a * 5), .05 + .1 * Math.abs(Math.sin(i * 1.7)), -6.9 - a * 6.2, .07 + .05 * Math.sin(i), Math.sin(a * Math.PI) * k]; }, ["#ffd36e", "#fff0c8"]); beleben(w, innen.szene, [0, 0, 0]); welt.ablauf(langsam(2500), q => kraft(w, q)); welt.fahren([0, 2.1, -3.2], [0, .9, -14]); await welt.ablauf(langsam(1800), q => { l.scale.z = Math.max(.01, q); });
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
      for (let i = 0; i <= 40; i++) { const t = i / 40; if (i % 10 !== 5) { const ort = [-6.55, 1.74 - Math.sin(t * Math.PI) * .26, -5.6 - t * 2.8]; s.kugel(i % 5 ? .024 : .017, i % 5 ? "lack" : "messing", ort, { farbe: i % 5 ? "#8a4a26" : F.gold }); } }
      s.dazu(rohr([...Array(13)].map((_, i) => [-6.55, 1.74 - Math.sin(i / 12 * Math.PI) * .26, -5.6 - i / 12 * 2.8]), .005, 60, 6), "farbe", { farbe: "#d9a441" });
      for (const w of [0, 1]) { s.dazu(drechsel([[0, .05], [.02, .045], [.028, .02], [.018, 0], [.03, -.012], [.034, -.12], [.026, -.13], [0, -.13]], 18), "farbe", { farbe: "#1f6a72", ort: [-6.55, 1.7, -5.6 - w * 2.8] }); s.kugel(.022, "messing", [-6.55, 1.76, -5.6 - w * 2.8], { farbe: F.gold }); }
    });
    const farben = ["#1d8a96", "#e07a34", "#c03426", "#6f9a3a", "#2f62b0", "#a24a86"];
    const kugeln = daten.antworten.map((a, i) => { const w = beleben(perle(farben[i]), szene, [-6.58, 2.04, z(i)]), n = w.g; weg(welt.lebe(t => { n.rotation.set(.07 * Math.sin(t * 1.2 + i * 1.3), t * .35 + i, 0); })); return { netz: n, el: schild(a, ueber(n, -.2)) }; });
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

  /* Goldene Funken, wenn etwas richtig liegt: kleine Sterne und ein Schwarm leuchtender Punkte */
  function funken(szene, ort, menge = 16) {
    if (app.ruhig.matches) return;
    const n = new T.InstancedMesh(flach(sternForm(.035)), farbig("#ffd36e", { side: T.DoubleSide, transparent: true, depthWrite: false }), menge), m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), p = V(), g = V();
    const wurf = i => { const w = i * 2.4, k = .5 + Math.random() * .6; return [Math.cos(w) * k * .55, .35 + Math.random() * .7, Math.sin(w) * k * .4, Math.random() * 6]; }, flug = [...Array(menge)].map((_, i) => wurf(i)), glut = [...Array(menge * 2)].map((_, i) => wurf(i).map(x => x * (.5 + Math.random() * .8)));
    n.frustumCulled = false; szene.add(n);
    let z = 0; const w = new Kleinwelt(); kleineZeit(6, welt.pixelhoehe);
    w.lichter(menge * 2 + 1, i => i === menge * 2 ? [0, 0, .04, .5 + 1.1 * z, .7 * (1 - z) ** 2] : [glut[i][0] * z * 1.2, glut[i][1] * z - .75 * z * z, glut[i][2] * z * 1.2, .055 * (1.2 - z), (1 - z) * (.6 + .4 * Math.sin(glut[i][3] * 9 + z * 30))], ["#ffc65c", "#fff0c8", "#ffb040"]);
    w.g.position.copy(ort); szene.add(w.g);
    welt.ablauf(1150, (_, t) => { z = t; w.bild(6); flug.forEach(([x, y, z, d], i) => { p.set(ort.x + x * t, ort.y + y * t - 1.1 * t * t, ort.z + z * t); q.setFromEuler(e.set(d + t * 5, d * 2 + t * 4, 0)); m.compose(p, q, g.setScalar(1 - t * .7)); n.setMatrixAt(i, m); }); n.instanceMatrix.needsUpdate = true; n.material.opacity = 1 - t * t; }).then(() => { n.dispose(); entsorgen(n); entsorgen(w.g); welt.neu(); });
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
      s.kasten(breit + .03, .014, .02, "messing", [0, oben - .02, .125], { farbe: F.gold });
      for (let i = 0; i < n; i++) {                      // Plätze für die Tafeln mit goldenem Rahmen und Stern
        s.kasten(b - .02, h - .02, .012, "farbe", [X(i), Y.platz, .078], { farbe: "#4a2c1a" }); for (const v of [-1, 1]) { s.kasten(b, .009, .012, "messing", [X(i), Y.platz + v * h / 2, .084], { farbe: F.gold }); s.kasten(.009, h, .012, "messing", [X(i) + v * b / 2, Y.platz, .084], { farbe: F.gold }); }
        s.dazu(relief(sternForm(.062), .004, .004, 1), "messing", { farbe: F.gold, ort: [X(i), Y.platz, .082] });
      }
      s.brett(breit, .025, .14, [0, Y.platz - h / 2 - .014, .12]); s.brett(breit, .025, .14, [0, Y.vorrat - h / 2 - .014, .2], { farbe: "#a2622f" });
      s.matte(breit + .5, 1.6, "fleck", [0, .02, -.1]);
      if (mitWeg) for (let i = 0; i < (n - 1) * 6; i++) if (i % 6) s.dazu(new T.CylinderGeometry(.016, .016, .008, 10), "messing", { farbe: F.gold, ort: [X(i / 6), oben + .013, .04] });
    });
    /* Ein Tipp auf ein Modell bringt es nah heran, ein zweiter führt zurück. */
    let nah = -1;
    const naeher = i => {
      if (welt.gesperrt || welt.hand) return;
      nah = nah === i ? -1 : i; tischKnopf.hidden = nah < 0;
      if (nah < 0) fahre(blick); else welt.fahren(punkt(X(i), 1.68, .66).toArray(), punkt(X(i), 1.25, -.41).toArray());
    }, tischKnopf = bau("button", { class: "knopf", hidden: true, klick: () => { if (nah >= 0) naeher(nah); } }, D.zumTisch);
    k3.vorFuss(tischKnopf);
    const scheiben = paare.map((p, i) => {
      const g = new T.Group(), s = new Sammler(welt.mat);
      s.dazu(drechsel([[0, -.022], [.35, -.022], [.375, -.012], [.375, 0], [.36, .008], [0, .008]], 48), "holz", { farbe: "#8a5230" }); s.dazu(new T.TorusGeometry(.363, .005, 6, 56), "messing", { farbe: F.gold, ort: [0, .008, 0], dreh: [W, 0, 0] });
      s.bauen(g); stelle(g, szene, punkt(X(i), oben + .038, -.41).toArray()); g.rotation.y = winkel; g.scale.setScalar(n > 4 ? 1.22 : 1.36);
      const e = new T.Box3().setFromPoints([punkt(X(i) - .45, oben, -.85), punkt(X(i) + .45, oben + .55, .05)]); let x0 = 0, r0 = 0;
      ziel({ art: "griff", box: [e.min.toArray(), e.max.toArray()], aktiv: () => true, tun: () => naeher(i), start(x) { x0 = x; r0 = g.rotation.y; }, ziehen(x) { g.rotation.y = r0 + (x - x0) * .014; } });
      return g;
    });
    /* Die kleinen Welten wachsen nacheinander aus den Scheiben. */
    const welten = [];
    weg(welt.lebe(t => { kleineZeit(6 + t, welt.pixelhoehe); for (const w of welten) if (w) w.bild(6 + t); }));
    (async () => {
      for (let i = 0; i < n; i++) {
        if (!await kurz(i ? 90 : 350) || !scheiben[i].parent) return;
        const w = modelle[i](), g = w.g; w.bild(6); g.scale.setScalar(.001); scheiben[i].add(g); welten[i] = w; if (paare[i].fertig) w.kraft = 1;
        welt.ablauf(langsam(750), (_, t) => { const q = 1 - t; g.scale.setScalar(Math.max(.001, 1 + 2.2 * -(q ** 3) + 1.2 * q * q)); });
      }
    })();
    /* Zu Beginn drehen sich alle kurz und zeigen so, dass man sie drehen kann. */
    if (!app.ruhig.matches) warte(2600).then(() => { if (scheiben[0].parent) welt.ablauf(1500, (_, t) => scheiben.forEach((g, i) => { g.rotation.y = winkel + Math.sin(t * Math.PI * 2) * .45 * (1 - t) * (i % 2 ? -1 : 1); })); });
    paare.forEach((p, i) => stelle(tafel(zahlen ? `${i + 1}. ${p[0]}` : p[0].replace(": ", ": | "), b, kopfH, { grund: "#1f5d66", tinte: "#fbf0da", rand: "#f4b557", holz: false, schrift: .1 }), szene, punkt(X(i), Y.name, .1).toArray(), q));
    const teile = anfang.map((nr, j) => ({ nr, netz: stelle(tafel(paare[nr][1], b, h, { schrift: paare[nr][1].length < 9 ? .15 : .1 }), szene, punkt(X(j), Y.vorrat, .22).toArray(), q), hilfe: { name: paare[nr][1], tipp: tipps[nr] }, gross: .4, seite: .5 }));
    const falsch = app.hilfeEinzeln(daten, spiel, t => { if (!t.marke) t.marke = schild((zahlen ? `${t.nr + 1}. ` : "") + paare[t.nr][0].split(":")[0], ueber(t.netz, h * .5), "ding-name zeigen"); });
    const plaetze = paare.map((_, i) => {
      const box = new T.Box3().setFromPoints([punkt(X(i) - b / 2, Y.platz - h / 2, -.66), punkt(X(i) + b / 2, oben + .45, .2)]);
      return { i, einzeln: true, box: [box.min.toArray(), box.max.toArray()], wo: () => ({ ort: punkt(X(i), Y.platz, .13), q }) };
    });
    ablegen({ teile, plaetze, passt: (t, p) => t.nr === p.i, falsch,
      beiPassend: async (t, p) => { const g = scheiben[p.i], a = g.rotation.y, ziel = winkel + Math.PI * 2 * Math.ceil((a - winkel) / Math.PI / 2 + .3); funken(szene, punkt(X(p.i), oben + .4, -.2)); if (!welten[p.i]) paare[p.i].fertig = true; await welt.ablauf(langsam(1300), x => { g.rotation.y = a + (ziel - a) * x; if (welten[p.i]) kraft(welten[p.i], x); }); },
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
    stellen(0); let ruhig = true, soll = 0; weg(welt.lebe(t => { if (ruhig) stellen(soll + .007 * Math.sin(t * 1.1)); }));
    const teile = daten.karten.map((k, i) => ({ netz: stelle(tafel(k.text, b, h, { schrift: .1 }), szene, [ort[0] + (i % 3 - 1) * 1.27, .3 + (1 - Math.floor(i / 3)) * takt, ort[2] + .42]), spalte: k.spalte, hilfe: { name: k.text, tipp: k.tipp }, gross: .34, seite: .5 }));
    const falsch = app.hilfeEinzeln(daten, spiel, t => { if (!t.marke) t.marke = schild(daten.spalten[t.spalte], ueber(t.netz, h * .5), "ding-name zeigen"); });
    ablegen({ teile, falsch, passt: (t, p) => t.spalte === p.i,
      plaetze: [0, 1].map(i => { const x = ort[0] + (i ? L : -L); return { i, box: [[x - .7, .8, ort[2] - .4], [x + .7, 2.2, ort[2] + .2]], wo: () => ({ ort: stand(i, liegt[i].length), q: lage() }) }; }),
      beiPassend: async (t, p) => { liegt[p.i].push(t); ruhig = false; const a = kipp, z = (liegt[1].length - liegt[0].length) * .055; funken(szene, t.netz.position, 10); await welt.ablauf(langsam(1100), (_, x) => stellen(a + (z - a) * (1 - Math.cos(x * 11) * Math.exp(-x * 4.2)) + (x === 1 ? (z - a) * Math.cos(11) * Math.exp(-4.2) : 0))); soll = z; ruhig = true; },
      fertig: () => { funken(szene, V(ort[0], hoch + .2, ort[2]), 30); spiel.geloest(daten.erklaerung3d); } });
    fahre("rollen");
  }

  /* Drei Lampen aus farbigem Glas. Mit jedem passenden Namen wird eine heller. */
  function namenslampen(weiter) {
    const daten = I.stationen[6].raetsel[1], spiel = aufgabe(daten, weiter), { ort } = BLICKE.gruppen, szene = innen.szene, b = 1.16, h = .22, takt = .245, X = i => (i - 1) * 1.36, yKette = r => 1.62 - r * takt, farben = ["#ff5a2a", "#ffb02a", "#28b4c8"];
    moebel(szene, ort, 0, s => {
      vorratsbank(s, 3.75, 3, h, takt); s.matte(4.6, 1.5, "fleck", [0, .02, .1]);
      s.brett(4.3, .09, .09, [0, 2.78, 0], { farbe: F.brettDunkel }); for (const w of [-1, 1]) { s.brett(.08, 2.76, .08, [w * 2.1, 1.38, 0], { farbe: F.brettDunkel }); s.brett(.1, .06, .6, [w * 2.1, .03, 0], { farbe: F.brettDunkel }); }
      for (let i = 0; i < 3; i++) for (const w of [-1, 1]) s.dazu(new T.CylinderGeometry(.004, .004, .98, 5), "messing", { farbe: F.messing, ort: [X(i) + w * .5, 1.42, -.03] });
      for (let i = 0; i < 13; i++) s.dazu(relief(sternForm(.03), .004, .004, 1), "messing", { farbe: F.gold, ort: [(i - 6) * .33, 2.78, .046] });
    });
    const lampen = daten.spalten.map((t, i) => {
      const w = beleben(glaslampe(farben[i], .19, 2.15), szene, [ort[0] + X(i), 2.735, ort[2]]); weg(welt.lebe(t => { w.g.rotation.set(.02 * Math.sin(t * .9 + i), t * .12 + i, .03 * Math.sin(t * 1.15 + i * 2)); }));
      stelle(tafel(t, b, .23, { grund: "#1f5d66", tinte: "#fbf0da", rand: "#f4b557", holz: false, schrift: .13 }), szene, [ort[0] + X(i), 1.875, ort[2] + .06]);
      return { hell: x => kraft(w, x) };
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
    moebel(szene, [0, 0, 0], 0, s => plaetze.forEach(({ ort: { y, z } }) => {
      s.kasten(.02, h - .01, .98, "farbe", [X + .035, y, z], { farbe: "#4a2c1a" }); for (const v of [-1, 1]) { s.kasten(.014, .009, .99, "messing", [X + .024, y + v * (h / 2 - .005), z], { farbe: F.gold }); s.kasten(.014, h - .01, .009, "messing", [X + .024, y, z + v * .49], { farbe: F.gold }); }
      s.dazu(relief(sternForm(.06), .004, .004, 1), "messing", { farbe: F.gold, ort: [X + .025, y, z], dreh: [0, -W, 0] });
    }));
    const ordnung = ordnen({ teile, plaetze });
    const falsch = app.hilfe(daten, spiel, () => ordnung.verraten(t => schild(`${daten.platz} ${t.nr + 1}`, () => V(t.netz.position.x, t.netz.position.y, t.netz.position.z + .5), "ding-name zeigen")));
    spiel.knopf(I.hilfe.pruefen, async () => {
      if (welt.gesperrt || ordnung.fertig) return;
      if (!ordnung.voll()) return spiel.hinweis([["", D.fehltNoch]]);
      if (ordnung.folge().some((t, i) => teile[t].nr !== i)) return falsch();
      ordnung.fertig = true; welt.sperren(true); teile.forEach(t => { if (t.marke) t.marke.hidden = true; });
      /* Stufe für Stufe erscheint ein kleines Bild. Ein Lichtband wandert mit nach oben. */
      const orte = plaetze.map(p => V(X - .12, p.ort.y - h / 2 + .012, p.ort.z + .655)), band = new Kleinwelt(), kurve = new T.CatmullRomCurve3(orte.map(o => o.clone().add(V(-.19, -.01, 0)))); let weit = 0, nah = -1;
      band.lichter(46, (i, t) => { const a = (i / 46 + t * .035) % 1, o = kurve.getPoint(a); return [o.x, o.y + .012 * Math.sin(t * 2 + i), o.z, .05 + .02 * Math.sin(i * 3 + t), a < weit ? .75 : 0]; }, ["#ffd36e", "#fff0c4"]); beleben(band, szene, [0, 0, 0]);
      for (let i = 0; i < 6; i++) {
        const { x, y, z } = orte[i];
        if (!app.ruhig.matches) await welt.fahren([x - .82, y + .34, z + .02], [x, y + .07, z - .1]);
        if (!band.g.parent) return welt.sperren(false);
        moebel(szene, [x, y, z], -W, s => { s.dazu(drechsel([[0, -.012], [.166, -.012], [.177, -.006], [.177, 0], [0, 0]], 40), "holz", { farbe: "#7a4526" }); s.dazu(new T.TorusGeometry(.175, .0035, 6, 44), "messing", { farbe: F.gold, dreh: [W, 0, 0] }); for (const v of [-1, 1]) s.dazu(rohr([[v * .07, -.012, .06], [v * .07, -.05, .03], [v * .07, -.1, -.085]], .006, 12, 6), "messing", { farbe: F.gold }); });
        const w = beleben(LEBENSBILDER[i](), szene, [x, y + .001, z], lage(0, -W)); w.g.scale.setScalar(.001);
        schild(daten.teile[i].danach, V(x - .16, y - .055, z), "ding-name zeigen"); funken(szene, V(x - .05, y + .1, z), 12);
        await welt.ablauf(langsam(750), (_, t) => { const r = 1 - t; w.g.scale.setScalar(Math.max(.001, .5 * (1 - 2.2 * r ** 3 + 1.2 * r * r))); weit = (i + t) / 6; kraft(w, t); });
        await warte(langsam(500));
        ziel({ art: "knopf", radius: .16, punkt: () => V(x, y + .07, z), aktiv: () => ordnung.fertig && !welt.gesperrt, tun: () => { nah = nah === i ? -1 : i; if (nah < 0) fahre("kanzel"); else welt.fahren([x - .72, y + .3, z + .02], [x, y + .04, z]); } });
      }
      weit = 1; await fahre("kanzel"); funken(szene, orte[5].clone(), 26);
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
      /* Das Leseband fliegt in einem Bogen zu seinem zweiten Namen. */
      const u = g.seite ? a : g, o = g.seite ? g : a, mitte = u.p.clone().lerp(o.p, .5).add(V(0, .3, .32)), kurve = new T.QuadraticBezierCurve3(u.p.clone().add(V(0, .03, .01)), mitte, o.p.clone().add(V(0, .09, .02))), p = [], uv = [], fa = [], idx = [], n = 60, rand = new T.Color("#ffc44e"), innenF = new T.Color(farben[u.nr]);
      for (let i = 0; i <= n; i++) { const t = i / n, k = kurve.getPoint(t); [-1, -.72, -.72, .72, .72, 1].forEach((v, j) => { p.push(k.x + v * .026, k.y, k.z + .012 * Math.sin(t * 14) * v); uv.push(v, 1 - .8 * Math.sin(t * Math.PI)); const f = j < 2 || j > 3 ? rand : innenF; fa.push(f.r, f.g, f.b); }); if (i < n) for (const j of [0, 2, 4]) { const b = i * 6 + j; idx.push(b, b + 1, b + 6, b + 1, b + 7, b + 6); } }
      const geo = new T.BufferGeometry(); geo.setAttribute("position", new T.Float32BufferAttribute(p, 3)); geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); geo.setAttribute("farbe", new T.Float32BufferAttribute(fa, 3)); geo.setIndex(idx); geo.computeVertexNormals();
      const band = new Kleinwelt({ sonne: [-.3, .6, .8], sonneF: "#ffe2b0", stark: .9, himmel: "#f0e0c8", boden: "#a07050", hell: .75 }); band.dazu(geo, "#fff", { art: ART.stoff }); const netz = band.netz(); let kopf = 0;
      band.lichter(1, () => { const k = kurve.getPoint(kopf); return [k.x, k.y, k.z + .02, .3, kopf < 1 ? .9 : 0]; }, "#ffd27a"); beleben(band, szene, [0, 0, 0]);
      welt.ablauf(langsam(1100), t => { kopf = t; netz.geometry.setDrawRange(0, Math.round(t * n) * 18); if (t === 1) funken(szene, o.p, 14); });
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

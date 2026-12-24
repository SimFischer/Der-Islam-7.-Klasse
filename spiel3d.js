/* Was in der 3D-Moschee passiert: gehen, tragen, Schuhe, Stationen. */
import { weltBauen } from "./welt.js";
export { phase } from "./himmel.js";

export function spielBauen(app) {
  const { T, stand, warte, ruhig, knopf, unten, zeile, $ } = app, D = T.raum3d;
  const welt = weltBauen($("leinwand"), {
    ruhig, leistung: app.leistung, beiVerlust: app.beiVerlust, beiZurueck: app.beiZurueck, beiLangsam: app.beiLangsam
  });
  const { hof, innen, k } = welt, V = (x, y, z) => new welt.T.Vector3(x, y, z);

  let modus = "gehen", nr = 0, schritt = "";
  const geloest = n => stand().geloest.includes(n);
  const augen = p => [WEGPUNKTE[p].ort[0], AUGENHOEHE, WEGPUNKTE[p].ort[1]];
  const punkt = () => WEGPUNKTE[stand().punkt] ? stand().punkt : ANFANG.punkt;
  const raumDa = r => { const h = WEGPUNKTE[punkt()].raum; return h === "tuer" || h === r; };
  const schuheDrin = i => stand().schuhe.includes(i);
  const alleSchuhe = () => schuheDrin(0) && schuheDrin(1);

  /* ---------------- Hinweise zu Beginn ---------------- */
  const gelernt = { schauen: false, gehen: false };
  function gelerntHaben(was) {
    if (gelernt[was]) return;
    gelernt[was] = true;
    if (gelernt.schauen && gelernt.gehen && $("zeile").dataset.art === "anfang") zeile("");
  }
  welt.beiWischen = () => gelerntHaben("schauen");

  /* ---------------- Gehen ---------------- */
  const erreichbar = p => WEGPUNKTE[punkt()].zu.includes(p) && (WEGPUNKTE[p].raum === "hof" || geloest(1));
  async function gehen(p) {
    if (p === "tuer" && WEGPUNKTE[punkt()].raum === "hof" && !alleSchuhe()) { zeile(D.schuhe, "schuhe", true); return; }
    gelerntHaben("gehen");
    if ($("zeile").dataset.art === "schuhe" && alleSchuhe()) zeile("");
    sterneAus();
    await welt.fahren(augen(p));
    stand().punkt = p; app.speichern();
    zeigen();
  }
  const sterneAus = () => { for (const n of Object.values(welt.wege)) n.visible = false; for (const s of Object.values(welt.scheine)) s.visible = false; welt.neu(); };

  /* Stellt alles so hin, wie es zum Spielstand passt. */
  function zeigen() {
    const frei = modus === "gehen";
    for (const [p, n] of Object.entries(welt.wege)) n.visible = frei && erreichbar(p);
    for (const [n, s] of Object.entries(welt.scheine)) s.visible = frei && !geloest(Number(n)) && raumDa(ORTE[n].raum);
    hof.schuhe.forEach((g, i) => { if (welt.hand !== schuhTeile[i] && schuheDrin(i)) { g.position.set(...PLAETZE[i]); g.rotation.set(0, 0, 0); } else if (welt.hand !== schuhTeile[i]) { g.position.copy(schuhAnfang[i].ort); g.quaternion.copy(schuhAnfang[i].dreh); } });
    hof.staender.visible = schritt === "gruss";
    hof.tafeln.forEach((t, i) => { t.visible = schritt === "gruss" || (schritt === "gruss-fertig" && T.stationen[1].raetsel[0].antworten[i].richtig); });
    lichterStellen();
    welt.neu(); app.leiste();
  }
  function lichterStellen() {
    const menge = stand().geloest.length;
    hof.zacken.forEach((z, i) => z.material.color.set(geloest(i + 1) ? "#ffc65c" : "#4c5a5c"));
    for (let i = 0; i < 8; i++) innen.lampen.setColorAt(i, new welt.T.Color(i < menge ? "#ffe39a" : "#7d7566"));
    innen.lampen.instanceColor.needsUpdate = true;
    innen.grundlicht.intensity = 2.3 + menge * .08;
  }

  /* ---------------- Bewegliche Dinge ---------------- */
  const PLAETZE = [[-2.75, .125, .6], [-2.25, .125, .6]];
  const schuhAnfang = hof.schuhe.map(g => ({ ort: g.position.clone(), dreh: g.quaternion.clone() }));
  const schuhTeile = hof.schuhe.map((netz, i) => ({ netz, schuh: i, gross: .75, schraeg: .5, name: D.schuhpaar }));
  const tafelTeile = hof.tafeln.map((netz, i) => ({ netz, tafel: i, gross: .3, seite: .16, name: T.stationen[1].raetsel[0].antworten[i].text }));
  welt.beiHand = teil => { $("hand").hidden = !teil; };
  $("hand").textContent = D.zuruecklegen;
  $("hand").addEventListener("click", () => { if (!welt.gesperrt) welt.zuruecklegen(); });

  async function schuheAbstellen() {
    const i = welt.hand.schuh;
    stand().schuhe.push(i); app.speichern();
    await welt.ablegenBei(PLAETZE[i]);
    if (alleSchuhe()) zeile(D.schuheFertig, "schuhe");
    zeigen();
  }

  /* ---------------- Was man antippen kann ---------------- */
  const kastenUm = (netz, x, y, z) => [[netz.position.x - x, netz.position.y - y, netz.position.z - z], [netz.position.x + x, netz.position.y + y, netz.position.z + z]];
  const ziele = [];
  for (const p of Object.keys(WEGPUNKTE)) ziele.push({ art: "weg", liegt: true, radius: .36, punkt: () => welt.wege[p].position, aktiv: () => modus === "gehen" && !welt.hand && erreichbar(p), tun: () => gehen(p) });
  for (const n of Object.keys(ORTE).map(Number)) for (const box of [ORTE[n].treffer, ORTE[n].treffer2]) if (box)
    ziele.push({ art: "station", box, aktiv: () => modus === "gehen" && !welt.hand && raumDa(ORTE[n].raum) && !(n === 1 && box === ORTE[1].treffer2 && geloest(1)), tun: () => station(n) });
  schuhTeile.forEach((teil, i) => ziele.push({ art: "teil", teil, get box() { return kastenUm(teil.netz, .2, .16, .2); }, aktiv: () => modus === "gehen" && geloest(1) && !schuheDrin(i) && !welt.hand && raumDa("hof"), tun: () => { welt.nehmen(teil); zeile(D.schuheZiel, "schuhe"); } }));
  ziele.push({ art: "ziel", box: [[-3.3, 0, .3], [-1.7, 1.3, 1]], aktiv: () => !!welt.hand && welt.hand.schuh !== undefined, tun: schuheAbstellen });
  tafelTeile.forEach(teil => ziele.push({ art: "teil", teil, get box() { return kastenUm(teil.netz, .8, .17, .03); }, aktiv: () => schritt === "gruss" && !welt.hand, tun: () => welt.nehmen(teil) }));
  ziele.push({ art: "ziel", box: [[-1.1, 1, -.2], [1.1, 3.3, .1]], aktiv: () => schritt === "gruss" && !!welt.hand, tun: () => tafelAnhaengen() });
  welt.ziele = ziele;

  /* ---------------- Stationen ---------------- */
  let vorher = null, abbau = [];
  const aufraeumen = () => { abbau.forEach(f => f()); abbau = []; };
  const blickNach = () => { const c = Math.cos(k.nick); return [k.ort.x - Math.sin(k.gier) * c, k.ort.y + Math.sin(k.nick), k.ort.z - Math.cos(k.gier) * c]; };

  async function station(n) {
    modus = "station"; nr = n; schritt = "";
    vorher = { ort: k.ort.toArray(), blick: blickNach() };
    zeile(""); sterneAus(); app.leiste();
    const s = T.stationen[n];
    const inhalt = [app.bau("h2", {}, s.name), app.bau("p", { class: "wissen" }, s.wissen)];
    if (n === 1 && !geloest(1)) inhalt.push(app.bau("div", { class: "fuss" }, knopf(T.hilfe.zumRaetsel, () => gruss())));
    else if (n === 1) inhalt.push(app.bau("div", { class: "fuss" }, knopf(D.nochmal, nochmal), knopf(D.verlassen, verlassen)));
    else {
      if (n === 4) inhalt.push(sonnenweg());
      else inhalt.push(app.bau("p", { class: "baustelle" }, D.baustelle));
      inhalt.push(app.bau("div", { class: "fuss" }, knopf(D.verlassen, verlassen)));
    }
    unten(inhalt);
    await welt.fahren(ORTE[n].kamera, ORTE[n].blick);
  }

  async function verlassen() {
    const n = nr;
    aufraeumen(); if (welt.hand) welt.zuruecklegen();
    schritt = ""; unten(null);
    if (geloest(1)) welt.tuer(1); else welt.tuer(0);
    if (n === 4) uhr(welt.NACHMITTAG, false);
    modus = "zurueck"; zeigen();
    await welt.fahren(vorher.ort, vorher.blick);
    modus = "gehen"; nr = 0; zeigen();
    if (geloest(1) && !alleSchuhe() && raumDa("hof")) zeile(D.schuhe, "schuhe");
  }

  /* Station 1 noch einmal ansehen: Die Tür geht dafür wieder zu. */
  async function nochmal() { await tuerBewegen(1, 0, 1600); gruss(); }

  /* ---- Station 1, Teil 1: die richtige Antwort an die Tür hängen ---- */
  let falschGruss = null, spielGruss = null, tafelSchilder = [];
  function gruss() {
    aufraeumen();
    const daten = T.stationen[1].raetsel[0], { hinweis, fuss, spiel } = app.rahmen(() => buchstaben());
    schritt = "gruss"; zeigen();
    hof.tafeln.forEach((t, i) => { t.position.set(-.35, [1.215, .795, .375][i], 1.97); t.rotation.set(0, 0, 0); t.scale.setScalar(1); });
    const schild = app.schild(daten.schild, "schild");
    abbau.push(welt.haften(schild, V(0, 3.62, .16)));
    tafelSchilder = tafelTeile.map((teil, i) => {
      const el = app.schild(daten.antworten[i].text, "tafel-schrift");
      const oben = V(0, 0, 0);
      abbau.push(welt.haften(el, () => oben.copy(teil.netz.position)));
      return el;
    });
    falschGruss = app.hilfe(daten, spiel, () => daten.antworten.forEach((a, i) => tafelSchilder[i].classList.toggle("zeigen", !!a.richtig)));
    spielGruss = spiel;
    spiel.hinweis([["", D.tafelHinweis]]);
    return unten([app.bau("h2", { class: "frage" }, daten.frage), hinweis, fuss]);
  }
  async function tafelAnhaengen() {
    const teil = welt.hand, daten = T.stationen[1].raetsel[0], a = daten.antworten[teil.tafel];
    const platz = teil.netz && [1.215, .795, .375][teil.tafel];
    welt.sperren(true);
    await welt.ablegenBei([0, 2.05, -.1]);
    if (a.richtig) {
      schritt = "gruss-fertig"; zeigen();
      tafelSchilder.forEach((el, i) => { el.hidden = i !== teil.tafel; el.classList.remove("zeigen"); });
      spielGruss.geloest(daten.erklaerung);
    } else {
      falschGruss();
      await warte(700);
      const von = teil.netz.position.clone(), nach = V(-.35, platz, 1.97);
      await welt.ablauf(ruhig.matches ? 120 : 700, t => teil.netz.position.lerpVectors(von, nach, t));
    }
    welt.sperren(false);
  }

  /* ---- Station 1, Teil 2: die gemeinsamen Mitlaute auf den Türflügeln ---- */
  async function buchstaben() {
    aufraeumen();
    schritt = "buchstaben"; zeigen();
    const daten = T.stationen[1].raetsel[1], { hinweis, fuss, spiel } = app.rahmen(() => tuerAuf());
    const feld = app.bau("div", { class: "an-tuer" });
    $("an-dingen").append(feld);
    RAETSEL.buchstaben(daten, feld, spiel);
    spiel.hinweis([["", D.buchstabenHinweis]]);
    unten([app.bau("h2", { class: "frage" }, daten.frage), hinweis, fuss]);
    feld.style.opacity = 0;
    abbau.push(welt.haften(feld, V(0, 1.98, -.14)));
    await welt.fahren(TUER_NAH.kamera, TUER_NAH.blick);
    feld.style.opacity = 1;
  }
  const tuerBewegen = (von, nach, ms) => welt.ablauf(ruhig.matches ? 300 : ms, t => welt.tuer(von + (nach - von) * t));
  async function tuerAuf() {
    aufraeumen(); schritt = "tuer"; zeigen(); unten(null);
    welt.sperren(true);
    await welt.fahren([0, 1.55, 4.8], [0, 1.75, -8]);
    await tuerBewegen(0, 1, 3200);
    await warte(1100);
    welt.sperren(false);
    await zurKirche();
  }

  /* ---- Blick in die Kirche ---- */
  let drueben = null;
  async function wechseln(wohin) {
    await app.laeden(true);
    const jetzt = { ort: k.ort.toArray(), blick: blickNach() };
    welt.wo = wohin;
    const o = drueben || { ort: ORTE[nr].kirche.kamera, blick: ORTE[nr].kirche.blick };
    drueben = jetzt; welt.stellen(o.ort, o.blick);
    app.leiste();
    await warte(120);
    await app.laeden(false);
  }
  async function zurKirche() {
    schritt = "kirche"; drueben = null;
    const { fragen } = app.kirchenFrage(nr, () => zacke());
    await wechseln("kirche");
    await unten(fragen, "breit");
  }

  /* ---- Die Zacke fliegt zum Stern ---- */
  async function zacke() {
    const n = nr, neu = !geloest(n);
    schritt = "zacke"; unten(null);
    if (welt.wo === "kirche") await wechseln("moschee");
    app.leiste();
    welt.sperren(true);
    await welt.fahren([0, 1.55, 5.2], [0, 3.1, 0]);
    app.loesen(n);
    const z = hof.zacken[n - 1], c = Math.cos(k.nick), start = V(k.ort.x - Math.sin(k.gier) * c * 1.6, k.ort.y + Math.sin(k.nick) * 1.6 - .25, k.ort.z - Math.cos(k.gier) * c * 1.6).sub(hof.stern.position);
    z.material.color.set("#ffd98a");
    if (!ruhig.matches) await welt.ablauf(1900, t => { z.position.copy(start).multiplyScalar(1 - t); z.position.y += Math.sin(t * Math.PI) * .25; z.rotation.y = (1 - t) * Math.PI * 2; z.scale.setScalar(.7 + .3 * t); });
    z.position.set(0, 0, 0); z.rotation.set(0, 0, 0); z.scale.setScalar(1);
    lichterStellen(); app.leiste(true);
    welt.sperren(false);
    unten([app.bau("div", { class: "zacke-zeile" },
      app.bau("p", { class: "zacke-buchstabe" }, T.stationen[n].buchstabe),
      app.bau("div", {}, app.bau("h2", {}, T.zacke.titel), app.bau("p", {}, `${T.zacke.text} ${T.stationen[n].buchstabe}. ${neu ? D.wechsel : ""}`)),
      knopf(T.hilfe.weiter, nachDerTuer))]);
  }
  async function nachDerTuer() {
    unten(null); schritt = "";
    stand().punkt = "vorDerTuer"; app.speichern();
    modus = "zurueck"; zeigen();
    await welt.fahren(augen("vorDerTuer"), alleSchuhe() ? [0, 1.5, -4] : [-.7, .8, 0]);
    modus = "gehen"; nr = 0; zeigen();
    if (!alleSchuhe()) zeile(D.schuhe, "schuhe");
  }

  /* ---- Station 4: der bewegliche Himmel, noch ohne Rätsel ---- */
  let uhrLauf = 0;
  function uhr(ziel, mitBlick = true) {
    const lauf = ++uhrLauf, von = welt.zeit, g = k.gier, mitte = welt.sonnenBlick(12);
    const abstand = Math.max(-1.5, Math.min(1.5, (ziel - 12) / 6 * Math.PI / 2)), nach = mitte - abstand * .5;
    return welt.ablauf(mitBlick ? 420 : 1400, t => {
      if (lauf !== uhrLauf) return;
      welt.zeitStellen(von + (ziel - von) * t);
      if (mitBlick && !ruhig.matches && !welt.gesperrt) k.gier = g + Math.atan2(Math.sin(nach - g), Math.cos(nach - g)) * t;
    });
  }
  function sonnenweg() {
    const griff = app.bau("div", { class: "sonne" }), name = app.bau("p", { class: "tageszeit", "aria-live": "polite" });
    const bahn = app.bau("div", { class: "bahn", role: "slider", tabindex: "0", "aria-label": D.sonneZiehen, "aria-valuemin": "0", "aria-valuemax": "24" }, griff);
    const setzen = (h, sofort) => {
      h = Math.max(0, Math.min(24, h));
      griff.style.left = h / 24 * 100 + "%"; griff.classList.toggle("mond", h < 5.6 || h > 18.6);
      name.textContent = app.phase(h, D.tageszeiten); bahn.setAttribute("aria-valuenow", h.toFixed(1)); bahn.setAttribute("aria-valuetext", name.textContent);
      if (!sofort) uhr(h);
    };
    let zieht = false, stand4 = welt.zeit;
    const aus = e => { const r = bahn.getBoundingClientRect(); stand4 = (e.clientX - r.left) / r.width * 24; setzen(stand4); };
    bahn.addEventListener("pointerdown", e => { if (!e.isPrimary) return; zieht = true; try { bahn.setPointerCapture(e.pointerId); } catch (f) { /* geht auch ohne */ } aus(e); });
    bahn.addEventListener("pointermove", e => { if (zieht) aus(e); });
    for (const n of ["pointerup", "pointercancel"]) bahn.addEventListener(n, () => { zieht = false; });
    bahn.addEventListener("keydown", e => { const d = { ArrowRight: .5, ArrowLeft: -.5 }[e.key]; if (d) { stand4 = Math.max(0, Math.min(24, stand4 + d)); setzen(stand4); } });
    setzen(welt.zeit, true);
    return app.bau("div", { class: "sonnenweg" }, app.bau("p", {}, D.sonneZiehen), name, bahn);
  }

  /* ---------------- Für die Seite ---------------- */
  return {
    welt,
    get station() { return nr; },
    get imWechsel() { return ["kirche", "zacke", "tuer"].includes(schritt) || welt.gesperrt; },
    get kirche() { return schritt === "kirche" ? welt.wo : null; },
    wechseln: () => wechseln(welt.wo === "kirche" ? "moschee" : "kirche"),
    verlassen,
    /* Neu hineingehen oder nach Pause und einfacher Ansicht weitermachen */
    oeffnen() {
      if (welt.hand) welt.zuruecklegen();
      aufraeumen(); unten(null, "", true); app.laedenSofort(false);
      modus = "gehen"; nr = 0; schritt = ""; welt.wo = "moschee";
      welt.tuer(geloest(1) ? 1 : 0); welt.zeitStellen(welt.NACHMITTAG);
      const p = punkt(), r = WEGPUNKTE[p].raum;
      stand().punkt = p;
      welt.stellen(augen(p), r !== "hof" ? [0, 1.6, -13] : p === "vorDerTuer" && geloest(1) && !alleSchuhe() ? [-.7, .8, 0] : ANFANG.blick);
      zeigen();
      if (geloest(1) && !alleSchuhe() && r === "hof") zeile(D.schuhe, "schuhe");
      else if (!(gelernt.schauen && gelernt.gehen)) zeile(D.anfang, "anfang"); else zeile("");
      welt.an();
    },
    /* Kurz angehalten, zum Beispiel bei Pause: Es geht genau hier weiter. */
    anhalten: () => welt.aus(), weiter: () => welt.an()
  };
}

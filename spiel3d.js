/* Was in der 3D-Moschee passiert: gehen, Stationen betreten, Zacken finden.
   Die einzelnen Rätsel stehen in raetsel3d.js. */
import { weltBauen } from "./welt.js";
import { raetselBauen } from "./raetsel3d.js";
import { kirchgangBauen } from "./kirchgang.js";
import { abspannBauen } from "./abspann.js";
import { frei, pfad, vorbereiten } from "./gehwege.js";
export { phase } from "./himmel.js";

export function spielBauen(app) {
  const { T, stand, warte, ruhig, knopf, unten, zeile, bau, $ } = app, D = T.raum3d, FINALE = 9;
  const welt = weltBauen($("leinwand"), {
    ruhig, leistung: app.leistung, beiVerlust: app.beiVerlust, beiZurueck: app.beiZurueck, beiLangsam: app.beiLangsam
  });
  const { hof, innen, kirche, k } = welt, V = (x, y, z) => new welt.T.Vector3(x, y, z);

  let modus = "gehen", nr = 0, schritt = "", sucht = false, sortiert = false;
  const geloest = n => stand().geloest.includes(n), alleDa = () => stand().geloest.length === 8;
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
  /* Mit Tür, Wänden und Möbeln: Es geht außen herum. */
  const fahrt = (ort, blick) => welt.fahren(ort, blick, pfad(welt.wo, [k.ort.x, k.ort.z], [ort[0], ort[2]]));
  const fern = p => Math.hypot(WEGPUNKTE[p].ort[0] - k.ort.x, WEGPUNKTE[p].ort[1] - k.ort.z);
  const erreichbar = p => (p === punkt() ? fern(p) > 1.1 : WEGPUNKTE[punkt()].zu.includes(p)) && (WEGPUNKTE[p].raum === "hof" || geloest(1)) && (!sucht || WEGPUNKTE[p].raum === WEGPUNKTE[punkt()].raum);
  async function gehen(p) {
    if (p === "tuer" && WEGPUNKTE[punkt()].raum === "hof" && !alleSchuhe()) { zeile(D.schuhe, "schuhe", true); return; }
    gelerntHaben("gehen");
    if ($("zeile").dataset.art === "schuhe" && alleSchuhe()) zeile("");
    sterneAus();
    await fahrt(augen(p));
    stand().punkt = p; app.speichern();
    zeigen();
  }
  const naechsterStern = () => {
    const z = k.ort.z, raum = sucht ? ORTE[nr].raum : z > .45 ? "hof" : z < -.95 ? "gebetsraum" : "tuer";
    return Object.keys(WEGPUNKTE).filter(p => WEGPUNKTE[p].raum === raum).sort((a, b) => fern(a) - fern(b))[0];
  };
  /* Laufkreis: frei umhergehen, der Finger gibt Richtung und Tempo vor. Gemerkt wird der nächste Stern. */
  let gemahnt = 0;
  welt.laufRegel = {
    an: () => !welt.hand && (welt.wo === "kirche" ? !!kirchgang.laeuft : welt.wo === "moschee" && (modus === "gehen" || sucht)),
    darf(x, z) {
      if (welt.wo === "kirche") return frei("kirche", x, z, false, .38);
      if (geloest(1) && !sucht && !alleSchuhe() && k.ort.z > .4 && z < .75 && Math.abs(x) < .9) {
        if (performance.now() - gemahnt > 2500) { gemahnt = performance.now(); zeile(D.schuhe, "schuhe", true); }
        return false;
      }
      return frei("moschee", x, z, !geloest(1) || sucht, .38);
    },
    weiter(angehalten) {
      if (welt.wo === "kirche") return kirchgang.laeuft();
      gelerntHaben("gehen");
      if ($("zeile").dataset.art === "schuhe" && alleSchuhe()) zeile("");
      const p = naechsterStern();
      if (p !== stand().punkt || angehalten) { stand().punkt = p; zeigen(); } else sterneStellen();
      if (angehalten) app.speichern();
    }
  };
  const laufkreis = $("laufkreis"), knubbel = laufkreis.firstElementChild;
  let finger = null;
  const lenken = e => {
    const r = laufkreis.getBoundingClientRect(), weit = r.width * .36; let x = (e.clientX - r.left - r.width / 2) / weit, y = (e.clientY - r.top - r.height / 2) / weit;
    const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
    knubbel.style.transform = `translate(${x * weit}px, ${y * weit}px)`;
    if (l < .18) welt.stab(0, 0); else welt.stab(x, -y);
  };
  const halten = () => { finger = null; knubbel.style.transform = ""; welt.stab(0, 0); };
  laufkreis.addEventListener("pointerdown", e => { e.preventDefault(); finger = e.pointerId; try { laufkreis.setPointerCapture(finger); } catch (f) { /* geht auch ohne */ } lenken(e); });
  laufkreis.addEventListener("pointermove", e => { if (e.pointerId === finger) lenken(e); });
  for (const n of ["pointerup", "pointercancel", "lostpointercapture"]) laufkreis.addEventListener(n, e => { if (e.pointerId === finger) halten(); });
  welt.beiStab = da => { laufkreis.hidden = !da; if (!da) halten(); };
  /* Wer auf den leeren Boden tippt, sieht, womit man geht. */
  welt.beiBoden = () => { if (laufkreis.hidden) return; laufkreis.classList.remove("winkt"); laufkreis.getBoundingClientRect(); laufkreis.classList.add("winkt"); };
  vorbereiten();
  const sterneAus = () => { for (const n of Object.values(welt.wege)) n.visible = false; for (const s of Object.values(welt.scheine)) s.visible = false; welt.neu(); };

  const sterneStellen = () => { for (const [p, n] of Object.entries(welt.wege)) n.visible = (modus === "gehen" || sucht) && erreichbar(p); };
  /* Stellt alles so hin, wie es zum Spielstand passt. */
  function zeigen() {
    const geht = modus === "gehen";
    sterneStellen();
    for (const [n, s] of Object.entries(welt.scheine)) s.visible = geht && !geloest(Number(n)) && raumDa(ORTE[n].raum);
    if (!sortiert) for (const [name, d] of Object.entries(DINGE)) {
      if (welt.hand && welt.hand.netz === d.netz) continue;
      const weg = d.schuh === undefined ? geloest(1) || alleSchuhe() : schuheDrin(d.schuh), l = weg ? d.ende : d.anfang;
      d.netz.position.copy(l.ort); d.netz.quaternion.copy(l.q); d.netz.scale.setScalar(1);
    }
    if (schritt !== "raetsel") {
      hof.staender.visible = false; hof.tafeln.forEach(t => { t.visible = false; });
      hof.muenze.visible = !geloest(3); hof.deckel.rotation.x = 0;
      innen.gebetsteppich.rotation.set(0, geloest(5) ? 0 : 2.2, 0);
    }
    kirche.tuch.visible = nr === 4; kirche.felder.visible = nr === 6;
    r3.schein.visible = alleDa();
    lichterStellen();
    welt.neu(); app.leiste();
  }
  function lichterStellen() {
    const menge = stand().geloest.length;
    hof.zacken.forEach((z, i) => z.material.color.set(geloest(i + 1) ? "#ffc65c" : "#4c5a5c"));
    for (let i = 0; i < 8; i++) innen.lampen.setColorAt(i, new welt.T.Color(i < menge ? "#ffe39a" : "#7d7566"));
    innen.lampen.instanceColor.needsUpdate = true;
    innen.licht(menge);
  }

  /* ---------------- Bewegliche Dinge an der Tür ---------------- */
  const lage = (ort, dreh = [0, 0, 0]) => ({ ort: V(...ort), q: new welt.T.Quaternion().setFromEuler(new welt.T.Euler(...dreh)) });
  const anfang = g => ({ ort: g.position.clone(), q: g.quaternion.clone() });
  const DINGE = {
    schuh0: { netz: hof.schuhe[0], schuh: 0, anfang: anfang(hof.schuhe[0]), ende: lage([-2.75, .125, .6]) },
    schuh1: { netz: hof.schuhe[1], schuh: 1, anfang: anfang(hof.schuhe[1]), ende: lage([-2.25, .125, .6]) },
    ball: { netz: hof.dinge.ball, anfang: anfang(hof.dinge.ball), ende: lage([-2.5, 1.205, .6]) },
    rolle: { netz: hof.dinge.rolle, anfang: anfang(hof.dinge.rolle), ende: lage([1.58, .42, .46], [.12, 0, .16]) },
    kette: { netz: hof.dinge.kette, anfang: anfang(hof.dinge.kette), ende: lage([1.67, .385, .62], [.35, 0, -.1]) }
  };
  const schuhTeile = [0, 1].map(i => ({ netz: hof.schuhe[i], schuh: i, gross: .75, schraeg: .5 }));
  welt.beiHand = teil => { $("hand").hidden = !teil; };
  $("hand").textContent = D.zuruecklegen;
  $("hand").addEventListener("click", () => { if (!welt.gesperrt) welt.zuruecklegen(); });

  /* Nach dem Einstieg mit Code stehen die Schuhe wieder vor der Tür. */
  async function schuheAbstellen() {
    const i = welt.hand.schuh;
    stand().schuhe.push(i); app.speichern();
    await welt.ablegenBei(DINGE["schuh" + i].ende.ort.toArray());
    if (alleSchuhe()) zeile(D.schuheFertig, "schuhe");
    zeigen();
  }

  /* ---------------- Was man antippen kann ---------------- */
  const kastenUm = (netz, x, y, z) => [[netz.position.x - x, netz.position.y - y, netz.position.z - z], [netz.position.x + x, netz.position.y + y, netz.position.z + z]];
  const ziele = [];
  for (const p of Object.keys(WEGPUNKTE)) ziele.push({ art: "weg", liegt: true, radius: .36, punkt: () => welt.wege[p].position, aktiv: () => (modus === "gehen" || sucht) && welt.wo === "moschee" && !welt.hand && erreichbar(p), tun: () => gehen(p) });
  for (const n of Object.keys(ORTE).map(Number)) for (const box of [ORTE[n].treffer, ORTE[n].treffer2]) if (box)
    ziele.push({ art: "station", box, aktiv: () => modus === "gehen" && !welt.hand && raumDa(ORTE[n].raum) && !(n === 1 && box === ORTE[1].treffer2 && geloest(1)), tun: () => station(n) });
  schuhTeile.forEach((teil, i) => ziele.push({ art: "teil", teil, get box() { return kastenUm(teil.netz, .2, .16, .2); }, aktiv: () => modus === "gehen" && geloest(1) && !schuheDrin(i) && !welt.hand && raumDa("hof"), tun: () => { welt.nehmen(teil); zeile(D.schuheZiel, "schuhe"); } }));
  ziele.push({ art: "ziel", box: [[-3.3, 0, .3], [-1.7, 1.3, 1]], aktiv: () => schuhTeile.includes(welt.hand), tun: schuheAbstellen });
  welt.ziele = ziele;

  /* ---------------- Was die Rätsel brauchen ---------------- */
  let vorher = null, abbau = [], lauf = 0, letzteKarte = [];
  const aufraeumen = () => { lauf++; abbau.reverse().forEach(f => f()); abbau = []; sucht = false; if (welt.hand) welt.zuruecklegen(); };
  const weg = f => abbau.push(f);
  /* Sternchen am Bildrand: hilft, wenn beim Suchen lange nichts gefunden wird */
  function suchhilfe(orte) {
    let zeit = 0;
    const licht = [], pfeil = bau("div", { class: "suchpfeil", hidden: true, html: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M14 6L28 20L14 34" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>` }, bau("span", {}, D.schaut));
    $("raum").append(pfeil);
    const an = () => { orte().forEach((o, i) => { if (!licht[i]) { const s = new welt.T.Sprite(new welt.T.SpriteMaterial({ map: welt.muster.schein, transparent: true, depthWrite: false, depthTest: false, blending: welt.T.AdditiveBlending, opacity: .55 })); s.scale.setScalar(1.7); s.renderOrder = 5; licht.push(s); (o.z > 0 ? hof : innen).szene.add(s); } licht[i].position.copy(o); licht[i].visible = true; }); };
    const aus = () => { licht.forEach(s => { s.visible = false; }); pfeil.hidden = true; welt.neu(); };
    const uhr = setInterval(() => {
      if (!welt.laeuft || !sucht) return;
      zeit++;
      if (zeit === 45) { an(); welt.neu(); }
      if (zeit < 90 || !orte().length) { pfeil.hidden = true; return; }
      const o = orte().slice().sort((a, b) => a.distanceTo(k.ort) - b.distanceTo(k.ort))[0], dx = o.x - k.ort.x, dz = o.z - k.ort.z;
      const w = Math.atan2(-dx, -dz) - k.gier, d = Math.atan2(Math.sin(w), Math.cos(w));
      pfeil.hidden = Math.abs(d) < .6; pfeil.classList.toggle("nach-links", d > 0);
    }, 1000);
    weg(() => { clearInterval(uhr); licht.forEach(s => { s.removeFromParent(); s.material.dispose(); }); pfeil.remove(); welt.neu(); });
    return { gefunden() { zeit = 0; aus(); } };
  }
  const k3 = {
    welt, app, hof, innen, kirche, D, DINGE, weg, aufraeumen, suchhilfe, fahrt,
    ziel(z) {
      const war = z.aktiv, da = lauf; z.aktiv = () => da === lauf && welt.wo === (z.kirche ? "kirche" : "moschee") && war();
      ziele.push(z); weg(() => ziele.splice(ziele.indexOf(z), 1));
    },
    karte(kinder) { letzteKarte = kinder; unten(kinder); },
    vorFuss(el) { letzteKarte[letzteKarte.length - 1].prepend(el); },
    async warte(ms) { const da = lauf; await warte(ms); return da === lauf; },
    sortiertGerade(an) { sortiert = an; },
    suchtGerade: () => sucht,
    suchen(an) {
      sucht = an;
      if (an && WEGPUNKTE[punkt()].raum !== ORTE[nr].raum) stand().punkt = ORTE[nr].raum === "hof" ? "vorDerTuer" : "vorne";
      zeigen();
    },
    zumSuchen() {
      const [x, , z] = augen(punkt());
      return fahrt(augen(punkt()), ORTE[nr].raum === "hof" ? (z < 5 ? [0, 1, 13] : [0, 1, 0]) : [x < 0 ? 6.9 : -6.9, 1.9, -7]);
    }
  };
  const r3 = raetselBauen(k3), kirchgang = kirchgangBauen(k3);

  /* ---------------- Stationen ---------------- */
  const blickNach = () => { const c = Math.cos(k.nick); return [k.ort.x - Math.sin(k.gier) * c, k.ort.y + Math.sin(k.nick), k.ort.z - Math.cos(k.gier) * c]; };
  const fuss = (...kinder) => bau("div", { class: "fuss" }, ...kinder);
  function betreten(n) {
    modus = "station"; nr = n; schritt = ""; vorher = { punkt: punkt(), ort: k.ort.toArray(), blick: blickNach() };
    zeile(""); zeigen(); sterneAus();
  }
  async function station(n) {
    betreten(n);
    const s = T.stationen[n];
    unten([bau("h2", {}, s.name), bau("p", { class: "wissen" }, s.wissen), fuss(knopf(geloest(n) ? D.nochmal : T.hilfe.zumRaetsel, () => starten(0)), knopf(D.verlassen, verlassen, "leise"))]);
    await fahrt(ORTE[n].kamera, ORTE[n].blick);
  }
  let raetselNr = 0;
  async function starten(i) {
    if (nr === 1 && i === 0 && welt.tuerOffen) { const von = welt.tuerOffen; await welt.ablauf(1600, t => welt.tuer(von * (1 - t))); }
    schritt = "raetsel"; raetselNr = i;
    const liste = r3.spiele[nr];
    liste[i](() => {
      if (nr === FINALE) return finaleWeiter(i);
      return i + 1 < liste.length ? starten(i + 1) : raetselFertig();
    });
    app.leiste();
  }
  async function raetselFertig() {
    if (nr === 1) return tuerAuf();
    await zurKirche();
  }

  async function verlassen() {
    const n = nr;
    schritt = ""; aufraeumen(); sortiert = false; unten(null);
    welt.tuer(geloest(1) ? 1 : 0);
    if (n === 4) r3.uhr(welt.NACHMITTAG, false, 1400);
    modus = "zurueck"; nr = 0; zeigen(); sterneAus();
    if (vorher.punkt === punkt()) await fahrt(vorher.ort, vorher.blick); else await fahrt(augen(punkt()), blickNach());
    modus = "gehen"; zeigen();
    if (geloest(1) && !alleSchuhe() && raumDa("hof")) zeile(D.schuhe, "schuhe");
  }

  /* ---- Station 1: Die Tür geht auf ---- */
  async function tuerAuf() {
    schritt = "tuer"; stand().schuhe = [0, 1]; app.speichern(); sortiert = false; zeigen(); unten(null);
    welt.sperren(true);
    await welt.fahren([0, 1.55, 4.8], [0, 1.75, -8]);
    const von = welt.tuerOffen; hof.tuerlicht(von, Math.max(.35, von > 0 ? 1 : 0));
    await welt.ablauf(3000, t => { hof.tuerlicht(t, .35 + .75 * Math.sin(Math.min(1, t * 1.25) * Math.PI / 2)); welt.tuer(von + (1 - von) * t); });
    await warte(700);
    await welt.ablauf(900, t => { hof.tuerlicht(1, 1.1 - .75 * t); welt.neu(); });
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
    schritt = "kirche"; drueben = null; zeigen(); unten(null);
    await wechseln("kirche");
    const suchen = () => kirchgang.suchen(nr, vergleich);
    if (nr === 6) r3.kachelInKirche(suchen); else suchen();
  }
  /* Beide Räume nebeneinander, dazu eine Frage */
  async function vergleich() {
    schritt = "vergleich"; unten(null); app.leiste();
    await app.laeden(true);
    if (welt.wo === "moschee") drueben = { ort: k.ort.toArray(), blick: blickNach() };
    if (nr === 4) r3.uhr(18, false, 300);           // am Ende eines Fastentages
    const frage = kirchgang.vergleichen(nr, () => zacke());
    await warte(120);
    await app.laeden(false);
    await frage();
  }

  /* ---- Die Zacke fliegt zum Stern ---- */
  const drinnen = n => ORTE[n] && ORTE[n].raum === "gebetsraum", AN_DER_TUER = [0, 1.55, -1.6];
  async function zacke() {
    const n = nr, neu = !geloest(n);
    schritt = "zacke"; unten(null);
    await app.laeden(true);
    welt.wo = "moschee"; if (drueben) welt.stellen(drueben.ort, drueben.blick);
    aufraeumen(); app.leiste();
    await warte(120);
    await app.laeden(false);
    welt.sperren(true);
    if (drinnen(n)) await welt.fahren(AN_DER_TUER, [0, 1.55, 6]);
    await welt.fahren([0, 1.55, 5.2], [0, 3.1, 0]);
    app.loesen(n);
    const z = hof.zacken[n - 1], c = Math.cos(k.nick), start = V(k.ort.x - Math.sin(k.gier) * c * 1.6, k.ort.y + Math.sin(k.nick) * 1.6 - .25, k.ort.z - Math.cos(k.gier) * c * 1.6).sub(hof.stern.position);
    z.material.color.set("#ffd98a");
    if (!ruhig.matches) await welt.ablauf(1900, t => { z.position.copy(start).multiplyScalar(1 - t); z.position.y += Math.sin(t * Math.PI) * .25; z.rotation.y = (1 - t) * Math.PI * 2; z.scale.setScalar(.7 + .3 * t); });
    z.position.set(0, 0, 0); z.rotation.set(0, 0, 0); z.scale.setScalar(1);
    lichterStellen(); app.leiste(true);
    welt.sperren(false);
    const fertig = alleDa() && neu;
    unten([bau("div", { class: "zacke-zeile" },
      bau("p", { class: "zacke-buchstabe" }, T.stationen[n].buchstabe),
      bau("div", {}, bau("h2", {}, T.zacke.titel), bau("p", {}, `${T.zacke.text} ${T.stationen[n].buchstabe}.`)),
      fertig ? knopf(T.finale.knopf, finale) : knopf(T.hilfe.weiter, nachDerZacke))]);
  }
  async function nachDerZacke() {
    const n = nr;
    unten(null); schritt = ""; modus = "zurueck"; nr = 0;
    if (n === 4) r3.uhr(welt.NACHMITTAG, false, 1400);
    if (n === 1) stand().punkt = "vorDerTuer";
    else if (drinnen(n) !== (WEGPUNKTE[punkt()].raum !== "hof")) stand().punkt = drinnen(n) ? "vorne" : "vorDerTuer";
    app.speichern(); zeigen(); sterneAus();
    const da = drinnen(n) && WEGPUNKTE[punkt()].raum === "gebetsraum";
    if (da) await welt.fahren(AN_DER_TUER, [0, 1.5, -6]);
    await welt.fahren(augen(punkt()), da || (n === 1 && alleSchuhe()) ? [0, 1.5, -13] : [0, 1.7, 0]);
    modus = "gehen"; zeigen();
    if (!alleSchuhe()) zeile(D.schuhe, "schuhe");
  }

  /* ---------------- Finale ---------------- */
  async function finale() {
    if (modus === "gehen") betreten(FINALE); else { nr = FINALE; schritt = ""; app.leiste(); }
    if (!alleSchuhe()) { stand().schuhe = [0, 1]; app.speichern(); }
    zeigen(); sterneAus(); unten(null);
    r3.uhr(welt.NACHMITTAG, false, 600);
    if (k.ort.z > -.4) await welt.fahren([0, 1.55, 4.4], [0, 1.2, -4]);
    await welt.fahren(BLICKE.lichtfleck.kamera, BLICKE.lichtfleck.blick);
    stand().punkt = "vorne"; app.speichern(); vorher = { punkt: "vorne", ort: augen("vorne"), blick: [0, 1.6, -13] };
    unten([bau("h2", {}, T.finale.knopf.replace("Zum ", "")), bau("p", { class: "wissen" }, T.finale.licht), fuss(knopf(T.finale.los, () => starten(stand().finale % 3)), stand().finale === 3 ? knopf(T.film.nochmal, schlussszene, "leise") : null, knopf(D.verlassen, verlassen, "leise"))]);
  }
  /* Film, Vorschau auf das Bonusspiel, Blick aus dem Fenster. Dahinter steht die Moschee schon wieder bereit. */
  async function schlussszene() {
    unten(null); zeile(""); r3.schein.visible = false; sterneAus();
    await abspann.zeigen();
    await app.finaleFenster(); abspann.fertig();
    return verlassen();
  }
  function finaleWeiter(i) {
    aufraeumen(); schritt = ""; stand().finale = i + 1; app.speichern(); app.leiste();
    if (i === 2) return schlussszene();
    return starten(i + 1);
  }

  const abspann = abspannBauen({ welt, app, ruhig });

  /* ---------------- Für die Seite ---------------- */
  const NAHE = { 1: "vorDerTuer", 2: "wasser", 3: "vorDerTuer", 4: "fenster", 5: "vorne", 6: "links", 7: "kanzel", 8: "buch" };
  return {
    welt, finale, NAHE, abspann, schlussszene,
    get station() { return nr; },
    /* wozu man gerade nachlesen kann: Nummer des Rätsels, "kirche" oder nichts */
    get bei() { return schritt === "raetsel" ? raetselNr : schritt === "kirche" || schritt === "vergleich" ? "kirche" : null; },
    get unterwegs() { return modus === "gehen" && !welt.gesperrt; },
    get imWechsel() { return ["kirche", "vergleich", "zacke", "tuer"].includes(schritt) || modus === "zurueck"; },
    get kirche() { return schritt === "kirche" ? welt.wo : null; },
    wechseln: () => wechseln(welt.wo === "kirche" ? "moschee" : "kirche"),
    verlassen,
    /* Zum Ausprobieren mit ?leistung&alles: moschee3d.probe(3) springt in die Kirche, moschee3d.probe(3, 1) zum zweiten Rätsel */
    probe(n, i) { aufraeumen(); welt.wo = "moschee"; betreten(n); return i === undefined ? zurKirche() : starten(i); },
    /* Vom Plan aus zu einer Station springen */
    springen(n) {
      const p = NAHE[n];
      if (WEGPUNKTE[p].raum !== "hof" && !alleSchuhe()) { zeile(D.schuhe, "schuhe", true); return; }
      stand().punkt = p; app.speichern(); zeile("");
      welt.stellen(augen(p), ORTE[n].leuchten.slice(0, 3)); zeigen();
    },
    offen: n => ORTE[n].raum === "hof" || geloest(1),
    /* Neu hineingehen oder nach Pause und einfacher Ansicht weitermachen */
    oeffnen() {
      modus = "gehen"; nr = 0; schritt = ""; sortiert = false; welt.wo = "moschee";
      aufraeumen(); unten(null, "", true); app.laedenSofort(false);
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

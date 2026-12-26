"use strict";
/* Laden, Start, Spielstand, Leiste, Pause und die einfache Ansicht.
   Die 3D-Moschee wird erst nach dieser Datei geladen. Klappt das nicht,
   läuft die einfache Ansicht trotzdem. */
(function () {
  const $ = id => document.getElementById(id);
  const T = INHALTE, D = T.raum3d;
  const NUMMERN = Object.keys(STATIONEN).map(Number);
  const ruhig = window.matchMedia("(prefers-reduced-motion: reduce)");
  const ADRESSE = new URLSearchParams(location.search);
  const ALLES = ADRESSE.has("alles");             // alle Stationen gelöst, zum Ausprobieren
  const warte = ms => new Promise(r => setTimeout(r, ms));

  /* ---------------- Spielstand ---------------- */
  const SCHLUESSEL = "stern-spielstand-3d";
  const leer = () => ({ geloest: [], raum: "hof", punkt: ANFANG.punkt, schuhe: [], finale: 0, einfach: false });
  const alleDa = () => stand.geloest.length === NUMMERN.length;
  let stand = leer();

  function gespeichert() {
    if (ALLES) return { ...leer(), geloest: NUMMERN.slice(), schuhe: [0, 1] };
    try {
      const s = JSON.parse(localStorage.getItem(SCHLUESSEL));
      if (!s || !Array.isArray(s.geloest)) return null;
      const geloest = NUMMERN.filter(n => s.geloest.includes(n));
      const schuhe = [0, 1].filter(i => Array.isArray(s.schuhe) && s.schuhe.includes(i));
      let punkt = WEGPUNKTE[s.punkt] ? s.punkt : ANFANG.punkt;
      if (WEGPUNKTE[punkt].raum !== "hof" && !(geloest.includes(1) && schuhe.length === 2)) punkt = ANFANG.punkt;
      return { geloest, schuhe, punkt, finale: geloest.length === 8 && [1, 2, 3].includes(s.finale) ? s.finale : 0, raum: T.raeume[s.raum] ? s.raum : "hof", einfach: !!s.einfach };
    } catch (e) { return null; }
  }
  function speichern() {
    if (ALLES) return;            // beim Ausprobieren bleibt der echte Spielstand, wie er ist
    try { localStorage.setItem(SCHLUESSEL, JSON.stringify(stand)); } catch (e) { /* dann hilft der Code */ }
  }

  /* ---------------- Code aus vier Zeichen, wie in der bisherigen App ---------------- */
  const ZEICHEN = "CDFHJKMNPRTWXY347";
  const q = ZEICHEN.length;
  const VERSATZ = [5, 11, 2, 14];
  function codeAus(geloest) {
    const m = geloest.reduce((s, n) => s | 1 << (n - 1), 0);
    const a = Math.floor(m / q), b = m % q;
    return [a, b, (a + b) % q, (a + 2 * b) % q].map((z, i) => ZEICHEN[(z + VERSATZ[i]) % q]).join("");
  }
  function codeLesen(code) {
    const [a, b] = [...code].map((z, i) => (ZEICHEN.indexOf(z) - VERSATZ[i] + q) % q);
    const m = a * q + b;
    if (m > 255) return null;
    const geloest = NUMMERN.filter(n => m & 1 << (n - 1));
    return codeAus(geloest) === code ? geloest : null;
  }

  /* Der Code für Lehrkräfte steht hier nur als Prüfzahl. */
  const pruefzahl = c => [...c].reduce((s, z) => (s * 131 + z.charCodeAt(0)) % 1000003, 7);
  const LEHRKRAFT = 301458;
  const TASTEN = "CDFHJKMNPRTUWXY2347";      // U und 2 kommen in Spielcodes nie vor
  let lehrkraft = false;

  /* ---------------- Bonusspiel: offen, sobald das Finale geschafft ist ---------------- */
  const bonusOffen = () => { const g = gespeichert(); return !!g && (ALLES || g.finale === 3); };
  const zumBonus = () => { location.href = "karawane/index.html" + (ALLES ? "?alles" : ""); return warte(3000); };

  /* ---------------- Sterne ---------------- */
  const pkt = (r, grad) => [r * Math.cos(grad * Math.PI / 180), r * Math.sin(grad * Math.PI / 180)];
  const pfad = p => "M" + p.map(([x, y]) => x.toFixed(2) + " " + y.toFixed(2)).join("L") + "Z";
  const INNEN = .7654;
  const sternform = (x, y, r) => pfad([...Array(16)].map((_, k) => { const [px, py] = pkt(k % 2 ? r * INNEN : r, -90 + k * 22.5); return [x + px, y + py]; }));

  function sternSvg(geloest, { buchstaben = false } = {}) {
    let s = "";
    for (const n of NUMMERN) {
      const w = -90 + (n - 1) * 45;
      const form = pfad([pkt(27, w), pkt(98 * INNEN, w - 22.5), pkt(98, w), pkt(98 * INNEN, w + 22.5)]);
      const [tx, ty] = pkt(66, w);
      s += `<path class="fehlt" d="${form}"/>`;
      if (geloest.includes(n)) s += `<path class="da" d="${form}"/>${buchstaben ? `<text x="${tx}" y="${ty + 6}">${T.stationen[n].buchstabe}</text>` : ""}`;
    }
    return `<svg class="stern" viewBox="-100 -100 200 200" aria-hidden="true">${s}</svg>`;
  }

  /* Muster auf der Wand. Wo Text oder ein Knopf ist, bleibt der Stern weg. */
  function muster(wand) {
    const svg = wand.querySelector(".muster");
    if (!svg || wand.hidden) return;
    const B = wand.clientWidth, H = wand.clientHeight, schritt = B / 11, R = schritt * .35;
    const frei = [...wand.querySelectorAll("[data-frei]")].map(e => e.getBoundingClientRect()).filter(r => r.width);
    let s = "";
    for (let z = 0; z * schritt < H + R; z++) for (let i = 0; i <= 11; i++) {
      const x = (i + (z % 2 ? .5 : 0)) * schritt, y = z * schritt + schritt * .1, a = R + 14;
      if (frei.some(r => x + a > r.left && x - a < r.right && y + a > r.top && y - a < r.bottom)) continue;
      s += `<path d="${sternform(x, y, R)}"/>`;
    }
    svg.innerHTML = s;
  }

  /* ---------------- Laden ---------------- */
  const bildUrl = {};
  let spiel3d = null, warum3dFehlt = null;
  async function holen(name) {
    const datei = BILDER[name];
    const holenNetz = async () => { const a = await fetch(datei); if (!a.ok) throw new Error(datei); return a.blob(); };
    const url = URL.createObjectURL(window.PAKET ? PAKET.bild(datei) : await holenNetz());   // als Kopie im Speicher, damit später kein Netz nötig ist
    const img = new Image();
    await new Promise((gut, schlecht) => { img.onload = gut; img.onerror = () => schlecht(new Error(datei)); img.src = url; });
    bildUrl[name] = url;
  }
  let modul = null;
  async function raumLaden() { if (!modul) modul = window.PAKET ? PAKET.modul("spiel3d.js") : await import("./spiel3d.js"); }

  async function laden() {
    $("laden-text").textContent = T.laden.text;
    $("laden-nochmal").hidden = true; $("balken").hidden = false;
    let fertig = 0;
    const aufgaben = [
      ...Object.keys(BILDER).map(n => () => bildUrl[n] || holen(n)),
      ...["400", "700"].map(g => async () => { if (!(await document.fonts.load(g + " 24px Philosopher")).length) throw new Error("Schrift"); })
    ];
    const zeigen = () => { const von = window.PAKET ? 80 : 0, p = Math.round(von + fertig / (aufgaben.length + 3) * (100 - von)); $("balken-voll").style.width = p + "%"; $("balken").setAttribute("aria-valuenow", p); };
    zeigen();
    const raum = raumLaden().catch(async () => { await warte(1200); return raumLaden(); }).then(() => { fertig += 2; zeigen(); }, e => { warum3dFehlt = e; });
    const ergebnis = await Promise.allSettled(aufgaben.map(async a => {
      try { await a(); } catch (e) { await warte(1200); await a(); }
      fertig++; zeigen();
    }));
    await raum;
    const fehler = ergebnis.find(e => e.status === "rejected");
    if (fehler) {
      console.warn("Nicht geladen:", fehler.reason);
      $("laden-text").textContent = T.laden.fehler;
      $("balken").hidden = true; $("laden-nochmal").hidden = false;
      return;
    }
    $("laden-text").textContent = D.bauen;
    $("spiel").hidden = false;                    // die Leinwand braucht eine Größe
    await warte(60);
    raumBauen();
    fertig++; zeigen();
    aufbauen();
    if (ALLES) { stand = gespeichert(); ansicht(); }
    else { $("spiel").hidden = true; $("start").hidden = false; startSeite(); }
    $("laden").classList.add("weg");
    await warte(500);
    $("laden").hidden = true;
  }
  function raumBauen() {
    if (!modul) return;
    try { spiel3d = modul.spielBauen(bruecke); if (ADRESSE.has("leistung")) window.moschee3d = spiel3d; } catch (e) { warum3dFehlt = e; spiel3d = null; console.warn("Keine 3D-Ansicht:", e); }
  }

  const bild = name => bau("img", { src: bildUrl[name], alt: "", draggable: "false" });
  function aufbauen() {
    document.querySelector("#start .aussicht").append(bild("einstieg"));
    document.querySelector("#finale .aussicht").append(bild("finale"));
    document.querySelectorAll(".laden").forEach(l => l.style.backgroundImage = `url("${bildUrl.fensterZu}")`);
    document.querySelectorAll(".rahmen").forEach(r => r.style.backgroundImage = `url("${bildUrl.fensterOffen}")`);
    $("kirchen-bild").append(bild("kirche"));
    $("pause-knopf").textContent = T.pause.knopf;
    document.querySelectorAll("#kirchen-laeden .fluegel").forEach(f => {
      const sterne = [];
      for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) sterne.push(`<path d="${sternform(50 + x * 100, 50 + y * 100, 50)}"/><path d="${sternform(50 + x * 100, 50 + y * 100, 22)}"/>`);
      f.innerHTML = `<svg viewBox="0 0 300 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="#97562e" stroke="#5a2d14" stroke-width="7">${sterne.join("")}</g><g fill="none" stroke="#c98b50" stroke-width="2.500">${sterne.join("")}</g></svg>`;
    });
  }

  /* ---------------- Start ---------------- */
  let gesperrt = false;           // solange sich etwas bewegt, zählt kein Tippen
  const einmal = f => async (...a) => { if (gesperrt) return; gesperrt = true; try { await f(...a); } finally { gesperrt = false; } };
  /* Wer zu früh tippt, wird nicht vergessen: Der Knopf wartet, bis die Bewegung fertig ist. */
  let laeuft = null;
  const geduldig = klick => async e => {
    const k = e.currentTarget;
    if (k === laeuft || k.dataset.wartet) return;
    k.dataset.wartet = "1";
    while (beschaeftigt()) await warte(40);
    delete k.dataset.wartet;
    if (!k.isConnected || !k.offsetParent) return;
    laeuft = k;
    try { await einmal(klick)(); } finally { laeuft = null; }
  };
  const knopf = (text, klick, klasse = "") => bau("button", { class: "knopf " + klasse, klick: geduldig(klick) }, text);

  const startText = (kinder, eng) => textWechsel($("start-text"), kinder, eng ? "eng" : "");
  async function textWechsel(feld, kinder, klasse = "") {
    if (feld.childElementCount) { feld.classList.add("aus"); await warte(350); }
    feld.replaceChildren(...kinder);
    feld.classList.remove("eng", "legeseite");
    if (klasse) feld.classList.add(klasse);
    for (const k of kinder) k.setAttribute("data-frei", "");
    muster(feld.closest(".wand"));
    feld.classList.remove("aus");
  }
  const startSeite = () => startText([
    bau("h1", {}, T.titel),
    bau("div", { class: "knoepfe" },
      knopf(T.start.neu, () => { const g = gespeichert(); return g && g.geloest.length ? nachfragen() : einstieg(); }),
      knopf(T.start.weiter, () => { const g = gespeichert(); return g && g.geloest.length ? los(g) : weiterSeite(); }, "leise"),
      knopf(T.weiterspielen.knopf, weiterSeite, "leise"),
      bonusOffen() ? knopf(T.bonus.knopf, zumBonus, "leise") : null)
  ]);
  /* Nur auf dem iPad: So füllt das Spiel den ganzen Bildschirm. */
  const vollbildSeite = () => startText([
    bau("h2", { class: "vollbild-hilfe" }, T.vollbild.titel),
    bau("ol", { class: "gross" }, ...T.vollbild.schritte.map(s => bau("li", {}, s))),
    bau("p", {}, T.vollbild.stand),
    knopf(T.start.zurueck, startSeite, "leise")
  ]);
  const nachfragen = () => startText([
    bau("p", { class: "gross" }, T.start.nachfrage),
    bau("div", { class: "knoepfe" }, knopf(T.start.nachfrageJa, einstieg), knopf(T.start.zurueck, startSeite, "leise"))
  ]);
  async function laedenAuf() { $("fenster").classList.add("offen"); await warte(ruhig.matches ? 600 : 1900); }
  async function einstieg() {
    stand = leer(); speichern();
    await Promise.all([laedenAuf(), startText([bau("p", { class: "gross" }, T.einstieg.text), knopf(T.einstieg.knopf, hinein)])]);
  }
  async function hinein() {
    ansicht();
    $("start").classList.add("hinein");
    await warte(ruhig.matches ? 50 : 1300);
    $("start").classList.add("weg");
    await warte(700);
    $("start").hidden = true;
    $("start").classList.remove("weg", "hinein");
    $("fenster").classList.remove("offen");
    $("start-text").replaceChildren();
  }
  const los = async neu => { stand = neu; speichern(); await startText([]); await laedenAuf(); await hinein(); };
  function lehrkraftSeite() {
    const da = gespeichert() || leer(), an = new Set(da.geloest);
    const felder = NUMMERN.map(n => bau("button", { class: "station-wahl", klick: () => { if (!an.delete(n)) an.add(n); zeigen(); } }, T.stationen[n].name));
    const zeigen = () => felder.forEach((f, i) => f.setAttribute("aria-pressed", String(an.has(NUMMERN[i]))));
    const setzen = liste => { an.clear(); liste.forEach(n => an.add(n)); zeigen(); };
    const neu = () => {
      const geloest = NUMMERN.filter(n => an.has(n));
      return String(geloest) === String(da.geloest) ? da : { ...leer(), geloest, schuhe: an.has(1) ? [0, 1] : [], einfach: da.einfach };
    };
    zeigen();
    return startText([
      bau("h2", {}, T.lehrkraft.titel),
      bau("p", {}, T.lehrkraft.text),
      bau("div", { class: "stationen-wahl" }, ...felder),
      bau("div", { class: "knoepfe" }, bau("button", { class: "knopf leise", klick: () => setzen(NUMMERN) }, T.lehrkraft.alle), bau("button", { class: "knopf leise", klick: () => setzen([]) }, T.lehrkraft.keine)),
      bau("div", { class: "knoepfe" },
        knopf(T.lehrkraft.moschee, () => los(neu())),
        knopf(T.bonus.knopf, () => { stand = { ...da, geloest: NUMMERN.slice(), schuhe: [0, 1], finale: 3 }; speichern(); return zumBonus(); })),
      knopf(T.start.zurueck, startSeite, "leise")
    ], true);
  }
  async function weiterSeite() {
    const da = gespeichert();
    let code = "";
    const felder = [0, 1, 2, 3].map(() => bau("span", { class: "code-feld" }));
    const meldung = bau("p", { class: "meldung-zeile", role: "status" });
    const zeigen = () => felder.forEach((f, i) => { f.textContent = code[i] || ""; f.classList.toggle("dran", i === code.length); });
    const tippen = async z => {
      if (gesperrt || code.length === 4) return;
      code += z; meldung.textContent = ""; zeigen();
      if (code.length < 4) return;
      if (pruefzahl(code) === LEHRKRAFT) { lehrkraft = true; return einmal(lehrkraftSeite)(); }
      const geloest = codeLesen(code);
      if (geloest) return einmal(los)({ ...leer(), geloest });
      meldung.textContent = T.weiterspielen.falsch;
      code = "";
      await warte(700);
      if (!code) zeigen();
    };
    zeigen();
    await startText([
      bau("h2", {}, T.weiterspielen.titel),
      da && da.geloest.length ? bau("div", { class: "teil hier" },
        bau("div", { html: sternSvg(da.geloest) }), bau("div", { class: "hier-text" }, bau("p", {}, T.weiterspielen.hier), knopf(T.weiterspielen.hierKnopf, () => los(da)))) : null,
      bau("div", { class: "teil" },
        bau("p", {}, T.weiterspielen.code),
        bau("div", { class: "code-felder", "aria-live": "polite" }, ...felder,
          bau("button", { class: "knopf leise", klick: () => { code = code.slice(0, -1); zeigen(); } }, T.weiterspielen.loeschen)),
        bau("div", { class: "tasten" }, ...[...TASTEN].map(z => bau("button", { class: "taste", klick: () => tippen(z) }, z))),
        meldung),
      knopf(T.start.zurueck, startSeite, "leise")
    ].filter(Boolean), true);
  }

  /* ---------------- 3D oder einfach ---------------- */
  const in3d = () => !!spiel3d && !stand.einfach;
  function ansicht() {
    $("spiel").hidden = false;
    const drei = in3d();
    $("spiel").classList.toggle("in3d", drei);
    $("raum").hidden = !drei; $("einfach").hidden = drei;
    if (drei) { muster($("spiel")); spiel3d.oeffnen(); }
    else { if (spiel3d) spiel3d.anhalten(); raumZeigen(); }
  }
  function umschalten(einfach) {
    stand.einfach = einfach;
    if (einfach) stand.raum = WEGPUNKTE[stand.punkt].raum === "gebetsraum" ? "gebetsraum" : "hof";
    speichern(); ansicht();
  }

  /* ---------------- Leiste ---------------- */
  function leiste(blinken) {
    const links = $("leiste-links"), mitte = $("leiste-mitte");
    links.replaceChildren(); mitte.textContent = "";
    if (in3d()) {
      if (spiel3d.kirche) links.append(knopf(spiel3d.kirche === "kirche" ? D.zurMoschee : D.zurKirche, () => spiel3d.wechseln(), "leise"));
      else if (spiel3d.station && !spiel3d.imWechsel) links.append(knopf(D.verlassen, () => spiel3d.verlassen(), "leise"));
      else if (!spiel3d.station) links.append(...[knopf(D.plan, plan, "leise"), alleDa() ? knopf(T.finale.knopf, () => spiel3d.finale()) : null].filter(Boolean));
    } else if (nah) links.append(bau("button", { class: "knopf leise", "data-frei": true, klick: einmal(stationVerlassen) }, T.raeume[stand.raum].zurueck));
    else {
      links.append(...Object.keys(T.raeume).map(r => bau("button", { class: "raum-wahl", "data-frei": true, "aria-current": String(r === stand.raum), klick: einmal(() => raumWechseln(r)) }, T.raeume[r].name)));
      if (alleDa()) mitte.replaceChildren(knopf(T.finale.knopf, () => finaleEinfach())); else mitte.textContent = D.einfachHinweis;
    }
    if (wissenZu()) links.append(bau("button", { class: "knopf leise nachlesen-knopf", "data-frei": true, klick: nachlesen }, T.nachlesen.knopf));
    mitte.toggleAttribute("data-frei", !!mitte.textContent);
    const st = $("stern-knopf");
    st.innerHTML = sternSvg(stand.geloest);
    st.setAttribute("aria-label", `${T.stern.titel}: ${stand.geloest.length} von 8 Zacken`);
    st.classList.toggle("blinkt", !!blinken);
  }

  /* ---------------- Nachlesen: das Wissen zum Rätsel, ohne das Rätsel zu verlassen ---------------- */
  let einfachBei = null;           // einfache Ansicht: Nummer des Rätsels oder "kirche"
  function wissenZu() {
    const n = in3d() ? spiel3d.station : nah, bei = in3d() ? spiel3d.bei : einfachBei, w = T.nachlesen[n];
    return !w || bei === null ? null : bei === "kirche" ? w.kirche : w.raetsel[bei];
  }
  const gelesen = new Map();
  function nachlesen() {
    const w = wissenZu(), feld = $("nachlesen"), knopf = document.activeElement;
    if (!w || !feld.hidden) return;
    const zu = () => { feld.hidden = true; if (knopf && knopf.isConnected) knopf.focus({ preventScroll: true }); };
    const zurueck = bau("button", { class: "knopf", klick: zu }, T.nachlesen.zurueck);
    const text = bau("div", { class: "nachlesen-text", tabindex: "0" }, ...w.text.map(t => bau("p", {}, ...t.split("**").map((s, i) => i % 2 ? bau("b", {}, s) : s))),
      w.woerter ? bau("div", { class: "nachlesen-woerter" }, bau("h3", {}, T.nachlesen.woerter), ...w.woerter.map(([wort, sinn]) => bau("p", {}, bau("b", {}, wort + ": "), sinn))) : null);
    const rand = () => $("nachlesen-blatt").classList.toggle("mehr", text.scrollTop + text.clientHeight < text.scrollHeight - 12);
    text.addEventListener("scroll", () => { gelesen.set(w, text.scrollTop); rand(); }, { passive: true });
    $("nachlesen-blatt").replaceChildren(bau("h2", { id: "nachlesen-titel" }, w.titel),
      text,
      zurueck);
    feld.onclick = e => { if (e.target === feld) zu(); };
    feld.onkeydown = e => { if (e.key === "Escape") zu(); };
    feld.hidden = false; text.scrollTop = gelesen.get(w) || 0; rand();   // beim zweiten Mal geht es an derselben Stelle weiter
    document.querySelectorAll(".nachlesen-knopf").forEach(k => k.classList.remove("winkt"));
    zurueck.focus({ preventScroll: true });
  }
  /* Nach einem Fehler macht der Knopf auf sich aufmerksam. */
  const anNachlesenErinnern = () => document.querySelectorAll(".nachlesen-knopf").forEach(k => { k.classList.remove("winkt"); k.getBoundingClientRect(); k.classList.add("winkt"); });

  /* ---------------- Gemeinsame Bausteine für Rätsel ---------------- */
  function rahmen(weiter) {
    const hinweis = bau("div", { class: "hinweis", role: "status" });
    const fuss = bau("div", { class: "fuss" });
    const zeilen = (liste, klasse = "") => { hinweis.replaceChildren(...liste.map(([kopf, text]) =>
      bau("p", { class: klasse }, kopf ? bau("b", {}, kopf + (klasse ? " " : ": ")) : null, text))); hoeheMelden(); };
    let k = null;
    const spiel = {
      hinweis: liste => { zeilen(liste); if (liste.some(z => z[1] === T.hilfe.falsch)) anNachlesenErinnern(); },
      knopf(text, klick) { if (k) k.remove(); k = bau("button", { class: "knopf", klick }, text); fuss.append(k); hoeheMelden(); },
      keinKnopf() { if (k) k.remove(); k = null; },
      geloest(erklaerung) { zeilen([[T.hilfe.richtig, erklaerung]], "stimmt"); spiel.knopf(T.hilfe.weiter, geduldig(weiter)); $("tafel").scrollTop = $("tafel").scrollHeight; },
      schild(text, antwort) { $("schilder").append(bau("p", { class: "schild" + (antwort ? " antwort" : "") }, text)); }
    };
    return { hinweis, fuss, spiel };
  }
  function kirchenFrage(n, weiter) {
    const k = T.stationen[n].kirche, { hinweis, fuss, spiel } = rahmen(weiter), feld = bau("div", {});
    RAETSEL.auswahl({ tipps: k.tipps, erklaerung: k.erklaerung, antworten: k.antworten }, feld, spiel, "zeilen");
    return [bau("h2", {}, T.kirche.titel), bau("p", { class: "wissen" }, k.gefunden), bau("p", { class: "aussage" }, k.frage), feld, hinweis, fuss];
  }
  /* 3D: Die Frage steht groß unter den beiden Räumen, die Antworten nebeneinander. */
  function vergleichsFrage(n, weiter) {
    const k = T.stationen[n].kirche, { hinweis, fuss, spiel } = rahmen(weiter), feld = bau("div", {});
    RAETSEL.auswahl({ tipps: k.tipps, erklaerung: k.erklaerung, antworten: k.antworten }, feld, spiel, "spalten");
    return [bau("h2", { class: "frage" }, k.frage), feld, hinweis, fuss];
  }
  function loesen(n) {
    if (!stand.geloest.includes(n)) { stand.geloest.push(n); stand.geloest.sort(); }
    speichern();
  }

  /* ---------------- Text am unteren Rand der 3D-Ansicht ---------------- */
  let untenNr = 0;
  async function unten(kinder, klasse = "", sofort = false) {
    const u = $("unten"), nr = ++untenNr;
    if (!kinder) {
      u.classList.toggle("sofort", sofort); u.classList.remove("da"); hoeheMelden(0, sofort);
      if (!sofort) await warte(500);
      if (nr === untenNr) u.hidden = true;
      return;
    }
    if (u.classList.contains("da")) { u.classList.add("wechsel"); await warte(220); if (nr !== untenNr) return; }
    u.classList.remove("sofort", "vergleich", "suche"); if (klasse) u.classList.add(klasse);
    u.replaceChildren(...kinder); u.hidden = false; u.scrollTop = 0;
    u.getBoundingClientRect();
    u.classList.add("da"); u.classList.remove("wechsel");
    hoeheMelden();
  }
  function hoeheMelden(px, sofort) {
    if (!spiel3d) return;
    const u = $("unten");
    if (px === undefined) px = u.classList.contains("da") ? u.offsetHeight : 0;
    $("raum").style.setProperty("--karte", px + "px");
    spiel3d.welt.karteHoch(px, sofort);
  }
  function zeile(text, art = "", winken = false) {
    const z = $("zeile");
    z.hidden = !text; z.textContent = text; z.dataset.art = art;
    z.classList.remove("winkt");
    if (winken) { z.getBoundingClientRect(); z.classList.add("winkt"); }
  }
  async function laeden(zu) {
    const l = $("kirchen-laeden");
    l.hidden = false; l.getBoundingClientRect();
    l.classList.toggle("zu", zu);
    await warte(ruhig.matches ? 380 : 1250);
    if (!zu) l.hidden = true;
  }

  /* ---------------- Verbindung zur 3D-Moschee ---------------- */
  const NAMEN = { fps: "Bilder/s", tief: "tiefster Wert (60 s)", aufrufe: "Zeichenaufrufe", dreiecke: "Dreiecke", dichte: "Pixeldichte" };
  const bruecke = {
    T, $, warte, ruhig, bau, knopf, unten, zeile, speichern, leiste, rahmen, vergleichsFrage, loesen, laeden,
    hilfe, hilfeEinzeln,
    stand: () => stand,
    finaleFenster: () => finaleSeite(false),
    laedenSofort(zu) { $("kirchen-laeden").classList.toggle("zu", zu); $("kirchen-laeden").hidden = !zu; },
    schild(text, klasse) { const el = bau("p", { class: klasse }, text); $("an-dingen").append(el); return el; },
    phase(h, namen) { return modul.phase(h, namen); },
    leistung: ADRESSE.has("leistung") || ADRESSE.has("bearbeiten") ? w => {
      $("leistung").hidden = false;
      const k = spiel3d && spiel3d.welt.k, z = v => v.toFixed(2);
      $("leistung").textContent = (ADRESSE.has("bearbeiten") && k ? `kamera: [${z(k.ort.x)}, ${z(k.ort.y)}, ${z(k.ort.z)}]\nblick:  [${z(k.ort.x - Math.sin(k.gier) * 4)}, ${z(k.ort.y + Math.tan(k.nick) * 4)}, ${z(k.ort.z - Math.cos(k.gier) * 4)}]\n` : "") + Object.keys(NAMEN).map(n => NAMEN[n].padEnd(21) + (n === "fps" || n === "tief" ? w[n].toFixed(0) : n === "dreiecke" ? w[n].toLocaleString("de-DE") : w[n])).join("\n");
    } : null,
    beiLangsam: async () => { while (beschaeftigt()) await warte(200); if (in3d() && !$("spiel").hidden && $("darueber").hidden) anbieten(D.langsam, true); },
    beiVerlust: () => { if (in3d() && !$("spiel").hidden) anbieten(D.verloren, false); },
    beiZurueck: () => { const k = $("wieder-3d"); if (k) k.hidden = false; }
  };
  function anbieten(text, geht) {
    const zurueck = knopf(D.in3dBleiben, async () => { await darueberZu(); spiel3d.weiter(); }, "leise");
    zurueck.id = "wieder-3d"; zurueck.hidden = !geht;
    darueber([bau("div", { class: "worte", "data-frei": true }, bau("h2", {}, D.einfach), bau("p", {}, text),
      bau("div", { class: "knoepfe" }, knopf(D.einfach, async () => { umschalten(true); await darueberZu(); }), zurueck))]);
  }

  /* ================================================================
     EINFACHE ANSICHT
     ================================================================ */
  let nah = 0;                    // Nummer der offenen Station, 0 = Übersicht
  const TAFEL = .55;              // Anteil der Texttafel, siehe stil.css
  function kamera(ebene, ziel, fahren) {
    const B = $("buehne").clientWidth, H = $("buehne").clientHeight, rand = 16;
    const b = Math.min(B, (H - rand) * 1.5), h = b / 1.5, L = B * (1 - TAFEL) + 2;
    let m = Math.min(L / (ziel.breite / 100 * b * 1.12), H / (ziel.hoehe / 100 * h * 1.12));
    m = Math.max(Math.min(m, 2.3), L / b, H / h);     // näher heran würden die Bilder unscharf
    const halt = (wert, min) => Math.min(0, Math.max(min, wert));
    const x = halt(L / 2 - ziel.x / 100 * b * m, L - b * m), y = halt(H / 2 - ziel.y / 100 * h * m, H - h * m);
    ebene.classList.toggle("faehrt", !!fahren);
    ebene.style.width = b + "px"; ebene.style.height = h + "px";
    ebene.style.transform = `translate(${x}px, ${y}px) scale(${m})`;
  }
  function raumZeigen() {
    nah = 0; einfachBei = null;
    $("buehne").hidden = true; $("wahl").hidden = false;
    $("tafel").classList.remove("da"); $("schilder").replaceChildren(); $("kirchen-bild").classList.remove("faehrt", "da");
    $("wahl").replaceChildren(...NUMMERN.filter(n => STATIONEN[n].raum === stand.raum).map(n => {
      const da = stand.geloest.includes(n), i = bau("i", {});
      const k = bau("button", { class: "nische", "data-frei": true, "data-nr": n, klick: geduldig(() => stationOeffnen(n)) },
        bau("div", { class: "bogenbild" }, i), bau("span", {}, T.stationen[n].name, da ? bau("span", { class: "fertig-wort" }, D.gefunden) : null));
      k.ausschnitt = () => {                        // zeigt den Gegenstand aus dem großen Bild
        const s = STATIONEN[n], B = i.clientWidth, H = i.clientHeight, b = Math.max(B / (s.breite / 100) * .92, H / (s.hoehe / 100) * .92 * 1.5, B, H * 1.5), h = b / 1.5;
        const halt = (w, min) => Math.min(0, Math.max(min, w));
        i.style.backgroundImage = `url("${bildUrl[stand.raum]}")`; i.style.backgroundSize = `${b}px ${h}px`;
        i.style.backgroundPosition = `${halt(B / 2 - s.x / 100 * b, B - b)}px ${halt(H / 2 - s.y / 100 * h, H - h)}px`;
      };
      return k;
    }));
    $("wahl").childNodes.forEach(k => k.ausschnitt());
    leiste(); muster($("spiel"));
  }
  async function raumWechseln(r) {
    if (r === stand.raum) return;
    stand.raum = r; speichern();
    $("wahl").style.opacity = 0; await warte(200);
    raumZeigen(); $("wahl").style.opacity = 1;
  }
  async function stationOeffnen(n) {
    nah = n; einfachBei = null;
    $("wahl").hidden = true; $("buehne").hidden = false;
    $("moschee-bild").replaceChildren(bild(stand.raum));
    leiste(); muster($("spiel"));
    kamera($("moschee-bild"), stelle(n), false);
    kamera($("kirchen-bild"), stelle(n).kirche, false);
    if (n === 9) raetsel(9, stand.finale % 3); else schauen(n);
    $("tafel").getBoundingClientRect(); $("tafel").classList.add("da");
    await warte(ruhig.matches ? 400 : 1050);
  }
  const stelle = n => STATIONEN[n] || STATIONEN[5];      // das Finale (9) spielt auf dem Teppich
  const finaleEinfach = () => { stand.raum = "gebetsraum"; return stationOeffnen(9); };
  async function stationVerlassen() {
    $("tafel").classList.remove("da");
    await warte(ruhig.matches ? 300 : 700);
    raumZeigen();
  }
  async function tafel(kinder) {
    const t = $("tafel");
    if (t.classList.contains("da")) { t.classList.add("wechsel"); await warte(250); }
    t.replaceChildren(...kinder); t.scrollTop = 0; t.classList.remove("wechsel");
  }
  function schauen(n) {
    const s = T.stationen[n];
    return tafel([bau("h2", {}, s.name), bau("p", { class: "wissen" }, s.wissen),
      bau("div", { class: "fuss" }, knopf(stand.geloest.includes(n) ? D.nochmal : T.hilfe.zumRaetsel, () => raetsel(n, 0)))]);
  }
  async function raetsel(n, i) {
    einfachBei = i; leiste();
    if (n === 9 && i > 1) { einfachBei = null; leiste(); await finaleSeite(true); raumZeigen(); return; }
    const liste = n === 9 ? T.finale.raetsel : T.stationen[n].raetsel, daten = liste[i];
    const { hinweis, fuss, spiel } = rahmen(() => {
      if (n === 9) { stand.finale = i + 1; speichern(); return raetsel(9, i + 1); }
      return i + 1 < liste.length ? raetsel(n, i + 1) : kirche(n);
    });
    const feld = bau("div", {});
    $("schilder").replaceChildren();
    if (daten.schild) spiel.schild(daten.schild);
    RAETSEL[daten.art](daten, feld, spiel, daten.form);
    if (daten.anleitung) spiel.hinweis([["", daten.anleitung]]);
    await tafel([bau("h2", { class: "frage" }, daten.frage), feld, hinweis, fuss]);
  }
  async function kirche(n) {
    einfachBei = "kirche"; leiste();
    $("schilder").replaceChildren();
    $("kirchen-bild").classList.add("faehrt", "da");
    await tafel(kirchenFrage(n, () => zacke(n)));
  }
  async function zacke(n) {
    loesen(n);
    await darueber([
      bau("div", { "data-frei": true, html: sternSvg(stand.geloest, { buchstaben: true }) }),
      bau("div", { class: "worte", "data-frei": true },
        bau("h2", {}, T.zacke.titel), bau("p", {}, T.zacke.text),
        bau("p", { class: "zacke-buchstabe" }, T.stationen[n].buchstabe),
        bau("div", { class: "knoepfe" },
          alleDa() ? knopf(T.finale.knopf, async () => { finaleEinfach(); await darueberZu(); }) : null,
          knopf(T.raeume[stand.raum].zurueck, async () => { raumZeigen(); await darueberZu(); }, alleDa() ? "leise" : "")))
    ]);
  }

  /* ---------------- Finale: das Wort und der Blick aus dem Fenster ---------------- */
  async function finaleSeite(mitWort) {
    const F = T.finale, stern = $("finale-stern"), fenster = $("finale-fenster");
    stern.innerHTML = sternSvg(stand.geloest, { buchstaben: true });
    stern.firstChild.insertAdjacentHTML("beforeend", `<path class="ganz" d="${sternform(0, 0, 98)}"/>`);
    stern.className = ""; fenster.classList.remove("da", "offen"); fenster.removeAttribute("data-frei");
    $("finale-text").replaceChildren(); $("finale-text").classList.remove("legeseite");
    $("finale").classList.add("weg"); $("finale").hidden = false; muster($("finale"));
    if (mitWort) {
      const { hinweis, fuss, spiel } = rahmen(sternSchliessen), feld = bau("div", { style: "width:100%" });
      fuss.append(knopf(F.zurueck, finaleZu, "leise"));
      RAETSEL.wort({ ...F, buchstaben: NUMMERN.map(n => T.stationen[n].buchstabe) }, feld, spiel);
      spiel.hinweis([["", F.anleitung]]);
      await textWechsel($("finale-text"), [bau("h2", {}, F.frage), feld, hinweis, fuss], "legeseite");
    }
    $("finale").getBoundingClientRect(); $("finale").classList.remove("weg");
    await warte(700);
    if (!mitWort) vorschau();
  }
  /* In der einfachen Ansicht schließt sich der Stern als Zeichnung, in 3D war vorher der Film zu sehen. */
  async function sternSchliessen() {
    stand.finale = 3; speichern();
    $("finale-text").classList.add("aus");
    $("finale-stern").classList.add("zu");
    await warte(ruhig.matches ? 900 : 1900);
    $("finale-stern").classList.add("fort");
    await warte(700);
    return vorschau();
  }
  /* Erst das Bonusspiel, dann als Schlussbild der Blick aus dem Fenster */
  async function vorschau() {
    const B = T.bonus, bildchen = bild("bonus"); bildchen.alt = B.bild;
    $("finale-stern").classList.add("fort"); $("finale-text").replaceChildren();
    const seite = bau("div", { id: "bonus-vorschau", "data-frei": true }, bildchen,
      bau("div", { class: "vorschau-text" }, bau("p", { class: "frei" }, B.frei), bau("h2", {}, B.titel), bau("p", {}, B.kurz),
        knopf(T.hilfe.weiter, async () => { seite.classList.remove("da"); await warte(700); seite.remove(); return fensterBlick(); })));
    document.getElementById("bonus-vorschau")?.remove(); $("finale").append(seite); seite.getBoundingClientRect(); seite.classList.add("da");
  }
  async function fensterBlick() {
    const F = T.finale, fenster = $("finale-fenster");
    fenster.classList.add("da"); fenster.setAttribute("data-frei", "");
    await warte(ruhig.matches ? 700 : 1100);
    fenster.classList.add("offen");
    await warte(ruhig.matches ? 500 : 1500);
    await textWechsel($("finale-text"), [bau("p", { class: "gross" }, F.fenster), bau("p", {}, F.papier),
      bau("div", { class: "knoepfe" }, knopf(T.bonus.knopf, zumBonus), knopf(F.zurueck, finaleZu, "leise"))]);
  }
  async function finaleZu() {
    $("finale").classList.add("weg");
    await warte(500);
    $("finale").hidden = true;
  }

  /* ---------------- Plan: links der Hof, rechts der Gebetsraum, dazwischen die Tür. Jede Station hat ihr eigenes Feld, der Weg läuft in der Mitte. ---------------- */
  const PLAN_BILDER = {
    1: `<path d="M-17 24V-6Q-17 -17 0 -28Q17 -17 17 -6V24Z"/><path d="M0 -28V24M-5 2V8M5 2V8"/>`,
    2: `<path d="M0 -28Q20 -3 20 7A20 20 0 0 1 -20 7Q-20 -3 0 -28Z"/><path d="M-10 9Q-9 16 -2 18"/>`,
    3: `<circle cx="0" cy="-17" r="9"/><path d="M-22 -2H22V24H-22Z"/><path d="M-10 6H10"/>`,
    4: `<path d="M6 -25A25 25 0 1 0 25 9A20 20 0 0 1 6 -25Z"/>`,
    5: `<path d="M-16 -23H16V23H-16Z"/><path d="M-8 16V-5Q-8 -10 0 -16Q8 -10 8 -5V16Z"/><path d="M-12 23V29M-4 23V29M4 23V29M12 23V29M-12 -23V-29M-4 -23V-29M4 -23V-29M12 -23V-29"/>`,
    6: `<path d="M-23 -23H23V23H-23Z"/><path d="M0 -17L17 0L0 17L-17 0Z"/><path d="M-12 -12H12V12H-12Z"/>`,
    7: `<path d="M-24 24V13H-12V2H0V-9H22V24Z"/><path d="M3 -9V-20L12.500 -30L22 -20V-9"/>`,
    8: `<path d="M-15 27L11 7M15 27L-11 7"/><path d="M0 -13Q-12 -21 -27 -15V7Q-12 1 0 9Q12 1 27 7V-15Q12 -21 0 -13Z"/><path d="M0 -13V9"/>`
  };
  /* Reihenfolge der Felder: oben links, oben rechts, unten links, unten rechts */
  const PLAN_FELDER = { hof: [2, 1, 4, 3], gebetsraum: [6, 8, 5, 7] };
  function plan() {
    const zu = async n => { await darueberZu(); spiel3d.springen(n); };
    const stern = n => {
      const da = stand.geloest.includes(n), k = knopf("", () => zu(n), "plan-stern" + (da ? " da" : ""));
      k.disabled = !spiel3d.offen(n);
      k.replaceChildren(bau("i", { html: `<svg viewBox="-52 -52 104 104" aria-hidden="true"><path class="form" d="${sternform(0, 0, 48)}"/><g class="bild">${PLAN_BILDER[n]}</g>${da ? `<g class="haken"><circle cx="35" cy="-35" r="15"/><path d="M28 -35L33 -29L42 -41"/></g>` : ""}</svg>` }), bau("span", {}, T.stationen[n].name));
      if (da) k.setAttribute("aria-label", `${T.stationen[n].name}, ${D.planGeloest}`);
      return k;
    };
    const raum = r => {
      const zuNoch = !spiel3d.offen(PLAN_FELDER[r][0]);
      return bau("div", { class: `plan-raum ${r}` + (zuNoch ? " zu" : "") }, bau("h2", {}, D.planRaeume[r]),
        bau("div", { class: "plan-felder" }, ...PLAN_FELDER[r].map(stern)), zuNoch ? bau("p", { class: "plan-zu" }, D.planZu) : null);
    };
    const weg = (14.4 - WEGPUNKTE[stand.punkt].ort[1]) / 28.8 * 100, ort = bau("p", { class: "plan-ort" + (weg > 25 && weg < 50 || weg > 75 ? " links" : "") }, bau("span", {}, D.planOrt));
    ort.style.left = Math.max(3, Math.min(97, weg)) + "%";
    return darueber([bau("div", { class: "plan-seite", "data-frei": true },
      bau("div", { class: "plan-kopf" }, bau("p", {}, D.planText), knopf(T.stern.schliessen, darueberZu, "leise")),
      bau("div", { class: "plan" }, raum("hof"), raum("gebetsraum"), bau("i", { class: "plan-tuer" }), ort))]);
  }

  /* ---------------- Pause, großer Stern ---------------- */
  async function darueber(kinder) {
    const d = $("darueber");
    $("darueber-inhalt").replaceChildren(...kinder);
    d.classList.add("weg"); d.hidden = false;
    muster(d); d.getBoundingClientRect(); d.classList.remove("weg");
    await warte(450);
    stillstehen();
  }
  /* Verdeckt eine Seite den Raum, steht die 3D-Ansicht still. Eine laufende
     Bewegung darf aber zu Ende gehen, sonst wartet das Spiel für immer. */
  const beschaeftigt = () => gesperrt || (spiel3d && spiel3d.welt.laeuft && spiel3d.welt.gesperrt);
  let verdeckt = 0;
  async function stillstehen() {
    const nr = ++verdeckt;
    while (beschaeftigt()) { await warte(60); if (nr !== verdeckt) return; }
    if (in3d() && nr === verdeckt) spiel3d.anhalten();
  }
  async function darueberZu() {
    verdeckt++;
    if (in3d() && !$("spiel").hidden) spiel3d.weiter();
    $("darueber").classList.add("weg");
    await warte(500);
    $("darueber").hidden = true;
  }
  const pause = () => darueber([
    bau("div", { "data-frei": true, html: sternSvg(stand.geloest, { buchstaben: true }) }),
    bau("div", { class: "worte", "data-frei": true },
      bau("h2", {}, T.pause.titel), bau("p", {}, T.pause.text),
      bau("p", { class: "code-gross" }, codeAus(stand.geloest)),
      bau("div", { class: "knoepfe" },
        knopf(T.pause.weiter, darueberZu),
        spiel3d ? knopf(stand.einfach ? D.nach3d : D.einfach, async () => { umschalten(!stand.einfach); await darueberZu(); }, "leise") : null,
        bonusOffen() ? knopf(T.bonus.knopf, zumBonus, "leise") : null,
        lehrkraft ? knopf(T.lehrkraft.titel, () => zumStart(lehrkraftSeite), "leise") : knopf(T.pause.code, () => zumStart(weiterSeite), "leise"),
        knopf(T.pause.start, () => zumStart(startSeite), "leise")))
  ]);
  async function zumStart(seite) {
    if (spiel3d) spiel3d.anhalten();
    $("spiel").hidden = true; $("start").hidden = false; seite(); await darueberZu();
  }
  const grosserStern = () => darueber([
    bau("div", { "data-frei": true, html: sternSvg(stand.geloest, { buchstaben: true }) }),
    bau("div", { class: "worte", "data-frei": true },
      bau("h2", {}, T.stern.titel), stand.geloest.length ? null : bau("p", {}, T.stern.leer),
      knopf(T.stern.schliessen, darueberZu))
  ]);

  /* ---------------- iPad: kein Zoomen, kein Verrutschen, kein Menü ---------------- */
  document.addEventListener("touchstart", () => {}, { passive: true });
  document.addEventListener("touchmove", e => {
    const t = e.target.closest && e.target.closest(".tafel, .nachlesen-text");
    if (e.touches.length > 1 || !t || t.scrollHeight <= t.clientHeight) e.preventDefault();
  }, { passive: false });
  for (const n of ["gesturestart", "gesturechange", "contextmenu", "dragstart", "dblclick"]) document.addEventListener(n, e => e.preventDefault(), { passive: false });

  const angepasst = () => {
    if (spiel3d && !$("spiel").hidden && in3d()) { spiel3d.welt.groesse(); hoeheMelden(); }
    if (!$("einfach").hidden) {
      if (nah) for (const [e, z] of [["moschee-bild", stelle(nah)], ["kirchen-bild", stelle(nah).kirche]]) kamera($(e), z, false);
      else $("wahl").childNodes.forEach(k => k.ausschnitt && k.ausschnitt());
    }
    document.querySelectorAll(".wand").forEach(muster);
  };
  window.addEventListener("resize", angepasst);
  if (window.ResizeObserver) new ResizeObserver(() => { if (spiel3d && in3d() && !$("spiel").hidden) { spiel3d.welt.groesse(); hoeheMelden(); } }).observe($("raum"));

  document.title = T.titel;
  document.querySelector("#drehen p").textContent = T.drehen;
  $("laden-nochmal").textContent = T.laden.nochmal;
  $("laden-nochmal").addEventListener("click", laden);
  $("pause-knopf").addEventListener("click", einmal(pause));
  $("stern-knopf").addEventListener("click", einmal(grosserStern));
  const vollStart = vollbildKnopf("ecke", () => { if (!$("start-text").querySelector(".vollbild-hilfe")) vollbildSeite(); }), vollSpiel = vollbildKnopf();
  if (vollStart) $("start").append(vollStart);
  if (vollSpiel) $("pause-knopf").before(vollSpiel);
  muster($("laden"));
  laden();
})();

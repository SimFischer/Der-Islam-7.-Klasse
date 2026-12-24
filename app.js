"use strict";
(function () {
  const $ = id => document.getElementById(id);
  const T = INHALTE;
  const NUMMERN = Object.keys(STATIONEN).map(Number);
  const ruhig = window.matchMedia("(prefers-reduced-motion: reduce)");
  const ADRESSE = new URLSearchParams(location.search);
  const ALLES = ADRESSE.has("alles");             // alle Stationen gelöst, zum Ausprobieren
  const warte = ms => new Promise(r => setTimeout(r, ms));

  /* ---------------- Spielstand ---------------- */
  const SCHLUESSEL = "stern-spielstand";
  let stand = { geloest: [], raum: "hof", finale: 0 };      // finale: so viele Rätsel im Finale sind geschafft

  function gespeichert() {
    if (ALLES) return { geloest: NUMMERN.slice(), raum: "hof", finale: 0 };
    try {
      const s = JSON.parse(localStorage.getItem(SCHLUESSEL));
      if (!s || !Array.isArray(s.geloest)) return null;
      return { geloest: NUMMERN.filter(n => s.geloest.includes(n)), raum: T.raeume[s.raum] ? s.raum : "hof", finale: Number(s.finale) || 0 };
    } catch (e) { return null; }
  }
  function speichern() {
    if (ALLES) return;            // beim Ausprobieren bleibt der echte Spielstand, wie er ist
    try { localStorage.setItem(SCHLUESSEL, JSON.stringify(stand)); } catch (e) { /* dann hilft der Code */ }
  }

  /* ---------------- Code aus vier Zeichen ----------------
     17 Zeichen, die man nicht verwechselt. Die ersten beiden enthalten,
     welche Stationen gelöst sind, die letzten beiden sind Prüfzeichen:
     Bis zu zwei falsch abgeschriebene Zeichen fallen immer auf. */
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

  /* ---------------- Sterne ---------------- */
  const pkt = (r, grad) => [r * Math.cos(grad * Math.PI / 180), r * Math.sin(grad * Math.PI / 180)];
  const pfad = p => "M" + p.map(([x, y]) => x.toFixed(2) + " " + y.toFixed(2)).join("L") + "Z";
  const INNEN = .7654;

  function sternSvg(geloest, { buchstaben = false, neu = 0 } = {}) {
    let s = "";
    for (const n of NUMMERN) {
      const w = -90 + (n - 1) * 45, da = geloest.includes(n);
      const form = pfad([pkt(27, w), pkt(98 * INNEN, w - 22.5), pkt(98, w), pkt(98 * INNEN, w + 22.5)]);
      const [tx, ty] = pkt(66, w), [dx, dy] = pkt(45, w);
      s += `<path class="fehlt" d="${form}"/>`;
      if (da) s += `<g class="${n === neu ? "neu" : ""}" style="--dx:${dx}px;--dy:${dy}px"><path class="da" d="${form}"/>${buchstaben ? `<text x="${tx}" y="${ty + 6}">${T.stationen[n].buchstabe}</text>` : ""}</g>`;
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
      s += `<path d="${pfad([...Array(16)].map((_, k) => { const [px, py] = pkt(k % 2 ? R * INNEN : R, -90 + k * 22.5); return [x + px, y + py]; }))}"/>`;
    }
    svg.innerHTML = s;
  }

  /* ---------------- Laden ---------------- */
  const bildUrl = {};
  async function holen(name) {
    const pfadZurDatei = BILDER[name];
    // Als Kopie im Speicher, damit später kein Netz mehr nötig ist.
    if (location.protocol.startsWith("http")) {
      const a = await fetch(pfadZurDatei);
      if (!a.ok) throw new Error(pfadZurDatei);
      bildUrl[name] = URL.createObjectURL(await a.blob());
    } else bildUrl[name] = pfadZurDatei;
    const img = new Image();
    await new Promise((gut, schlecht) => { img.onload = gut; img.onerror = () => schlecht(new Error(pfadZurDatei)); img.src = bildUrl[name]; });
  }
  async function laden() {
    $("laden-text").textContent = T.laden.text;
    $("laden-nochmal").hidden = true;
    $("balken").hidden = false;
    const aufgaben = [
      ...Object.keys(BILDER).map(n => () => bildUrl[n] || holen(n)),
      ...["400", "700"].map(g => async () => { if (!(await document.fonts.load(g + " 24px Philosopher")).length) throw new Error("Schrift"); })
    ];
    let fertig = 0;
    const zeigen = () => { const p = Math.round(fertig / aufgaben.length * 100); $("balken-voll").style.width = p + "%"; $("balken").setAttribute("aria-valuenow", p); };
    zeigen();
    const ergebnis = await Promise.allSettled(aufgaben.map(async a => {
      try { await a(); } catch (e) { await warte(1200); await a(); }
      fertig++; zeigen();
    }));
    const fehler = ergebnis.find(e => e.status === "rejected");
    if (fehler) {
      console.warn("Nicht geladen:", fehler.reason);
      $("laden-text").textContent = T.laden.fehler;
      $("balken").hidden = true;
      $("laden-nochmal").hidden = false;
      return;
    }
    aufbauen();
    if (ADRESSE.has("bearbeiten")) bearbeiten(bildUrl);
    else if (ALLES) { stand = gespeichert(); $("spiel").hidden = false; raumZeigen(); }
    else { $("start").hidden = false; startSeite(); }
    $("laden").classList.add("weg");
    await warte(500);
    $("laden").hidden = true;
  }

  const bild = name => bau("img", { src: bildUrl[name], alt: "", draggable: "false" });

  function aufbauen() {
    document.querySelector("#start .aussicht").append(bild("einstieg"));
    document.querySelector("#finale .aussicht").append(bild("finale"));
    document.querySelectorAll(".laden").forEach(l => l.style.backgroundImage = `url("${bildUrl.fensterZu}")`);
    document.querySelectorAll(".rahmen").forEach(r => r.style.backgroundImage = `url("${bildUrl.fensterOffen}")`);
    $("kirchen-bild").append(bild("kirche"));
    $("pause-knopf").textContent = T.pause.knopf;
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
    while (gesperrt) await warte(40);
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

  function startSeite() {
    return startText([
      bau("h1", {}, T.titel),
      bau("div", { class: "knoepfe" },
        knopf(T.start.neu, () => gespeichert()?.geloest.length ? nachfragen() : einstieg()),
        knopf(T.start.weiter, weiterSeite, "leise"))
    ]);
  }
  const nachfragen = () => startText([
    bau("p", { class: "gross" }, T.start.nachfrage),
    bau("div", { class: "knoepfe" }, knopf(T.start.nachfrageJa, einstieg), knopf(T.start.zurueck, startSeite, "leise"))
  ]);

  async function laedenAuf() {
    $("fenster").classList.add("offen");
    await warte(ruhig.matches ? 600 : 1500);
  }
  async function einstieg() {
    stand = { geloest: [], raum: "hof", finale: 0 };
    speichern();
    await Promise.all([laedenAuf(), startText([bau("p", { class: "gross" }, T.einstieg.text), knopf(T.einstieg.knopf, hinein)])]);
  }
  async function hinein() {
    $("spiel").hidden = false;
    raumZeigen();
    $("start").classList.add("hinein");
    await warte(ruhig.matches ? 50 : 1000);
    $("start").classList.add("weg");
    await warte(700);
    $("start").hidden = true;
    $("start").classList.remove("weg", "hinein");
    $("fenster").classList.remove("offen");
    $("start-text").replaceChildren();
  }

  async function weiterSeite() {
    const da = gespeichert();
    let code = "";
    const felder = [0, 1, 2, 3].map(() => bau("span", { class: "code-feld" }));
    const meldung = bau("p", { class: "meldung-zeile", role: "status" });
    const zeigen = () => felder.forEach((f, i) => { f.textContent = code[i] || ""; f.classList.toggle("dran", i === code.length); });
    const los = async neu => { stand = neu; speichern(); await startText([]); await laedenAuf(); await hinein(); };
    const tippen = async z => {
      if (gesperrt || code.length === 4) return;
      code += z; meldung.textContent = ""; zeigen();
      if (code.length < 4) return;
      const geloest = codeLesen(code);
      if (geloest) return einmal(los)({ geloest, raum: "hof", finale: 0 });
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
        bau("div", { class: "tasten" }, ...[...ZEICHEN].map(z => bau("button", { class: "taste", klick: () => tippen(z) }, z))),
        meldung),
      knopf(T.start.zurueck, startSeite, "leise")
    ].filter(Boolean), true);
  }

  /* ---------------- Kamera ---------------- */
  let nah = 0;                    // Nummer der offenen Station, 0 = Raum, 9 = Finale
  const stelle = n => STATIONEN[n] || STATIONEN[5];      // das Finale spielt auf dem Teppich
  const TAFEL = .55;              // Anteil der Texttafel, siehe stil.css

  function kamera(ebene, ziel, fahren) {
    const B = $("buehne").clientWidth, H = $("buehne").clientHeight, rand = 16;
    const b = Math.min(B, (H - rand) * 1.5), h = b / 1.5;
    let x = (B - b) / 2, y = (H - rand - h) / 2, m = 1;
    if (ziel) {
      const L = B * (1 - TAFEL) + 2;
      m = Math.min(L / (ziel.breite / 100 * b * 1.12), H / (ziel.hoehe / 100 * h * 1.12));
      m = Math.max(Math.min(m, 2.3), L / b, H / h);   // näher heran würden die Bilder unscharf
      const halt = (wert, min) => Math.min(0, Math.max(min, wert));
      x = halt(L / 2 - ziel.x / 100 * b * m, L - b * m);
      y = halt(H / 2 - ziel.y / 100 * h * m, H - h * m);
    }
    ebene.classList.toggle("faehrt", !!fahren);
    ebene.style.width = b + "px"; ebene.style.height = h + "px";
    ebene.style.transform = `translate(${x}px, ${y}px) scale(${m})`;
  }

  /* ---------------- Räume ---------------- */
  const alleDa = () => stand.geloest.length === NUMMERN.length;
  function leiste() {
    const links = $("leiste-links");
    if (nah) {
      links.replaceChildren(bau("button", { class: "knopf leise", "data-frei": true, klick: einmal(stationVerlassen) }, T.raeume[stand.raum].zurueck));
      $("leiste-mitte").textContent = "";
    } else {
      links.replaceChildren(...Object.keys(T.raeume).map(r => bau("button", { class: "raum-wahl", "data-frei": true, "aria-current": String(r === stand.raum), klick: einmal(() => raumWechseln(r)) }, T.raeume[r].name)));
      if (alleDa()) $("leiste-mitte").replaceChildren(bau("button", { class: "knopf", klick: einmal(finale) }, T.finale.knopf));
      else $("leiste-mitte").textContent = stand.geloest.length ? "" : T.raumHinweis;
    }
    $("leiste-mitte").toggleAttribute("data-frei", !!$("leiste-mitte").textContent);
    $("stern-knopf").innerHTML = sternSvg(stand.geloest);
    $("stern-knopf").setAttribute("aria-label", `${T.stern.titel}: ${stand.geloest.length} von 8 Zacken`);
  }

  function raumZeigen() {
    nah = 0;
    const m = $("moschee-bild");
    m.classList.remove("nah");
    m.replaceChildren(bild(stand.raum), ...NUMMERN.filter(n => STATIONEN[n].raum === stand.raum).map(n => {
      const s = STATIONEN[n], da = stand.geloest.includes(n);
      return bau("button", {
        class: "fundort" + (da ? " geloest" : ""), "data-nr": n,
        "aria-label": T.stationen[n].name + (da ? ", gelöst" : ""),
        style: `left:${s.x}%;top:${s.y}%;width:${s.breite * .8}%;height:${s.hoehe * .8}%`,
        klick: geduldig(() => stationOeffnen(n))
      }, da ? bau("span", { class: "marke", html: `<svg viewBox="-100 -100 200 200"><path d="${pfad([...Array(16)].map((_, k) => pkt(k % 2 ? 92 * INNEN : 92, k * 22.5)))}" fill="#F4B557" stroke="#7A4526" stroke-width="10"/><path d="M-34 4L-8 30L36 -26" fill="none" stroke="#2E211B" stroke-width="16"/></svg>` }) : null);
    }));
    kamera(m, null, false);
    leiste();
    muster($("spiel"));
  }
  async function raumWechseln(r) {
    if (r === stand.raum) return;
    stand.raum = r; speichern();
    $("buehne").style.opacity = 0;
    await warte(300);
    raumZeigen();
    $("buehne").style.opacity = 1;
    await warte(200);
  }

  /* ---------------- Station ---------------- */
  async function stationOeffnen(n) {
    nah = n;
    leiste(); muster($("spiel"));
    if (n === 9) finaleAnfang(); else schauen(n);
    $("tafel").classList.add("da");
    $("moschee-bild").classList.add("nah");
    kamera($("moschee-bild"), stelle(n), true);
    kamera($("kirchen-bild"), stelle(n).kirche, false);
    await warte(ruhig.matches ? 400 : 1050);
  }
  async function stationVerlassen() {
    $("tafel").classList.remove("da");
    $("schilder").replaceChildren();
    $("kirchen-bild").classList.add("faehrt");
    $("kirchen-bild").classList.remove("da");
    $("moschee-bild").classList.remove("nah");
    kamera($("moschee-bild"), null, true);
    await warte(ruhig.matches ? 400 : 1100);
    raumZeigen();
  }

  async function tafel(kinder) {
    const t = $("tafel");
    if (t.classList.contains("da")) { t.classList.add("wechsel"); await warte(250); }
    t.replaceChildren(...kinder);
    t.scrollTop = 0;
    t.classList.remove("wechsel");
  }

  function schauen(n) {
    const s = T.stationen[n];
    return tafel([
      bau("h2", {}, s.name),
      bau("p", { class: "wissen" }, s.wissen),
      bau("div", { class: "fuss" }, knopf(T.hilfe.zumRaetsel, () => raetsel(n, 0)))
    ]);
  }

  /* Rahmen für jedes Rätsel: Rückmeldung unter der Aufgabe, Knopf unten rechts. */
  function rahmen(weiter) {
    const hinweis = bau("div", { class: "hinweis", role: "status" });
    const fuss = bau("div", { class: "fuss" });
    const zeilen = (liste, klasse = "") => hinweis.replaceChildren(...liste.map(([kopf, text]) =>
      bau("p", { class: klasse }, kopf ? bau("b", {}, kopf + (klasse ? " " : ": ")) : null, text)));
    let k = null;
    const spiel = {
      hinweis: liste => zeilen(liste),
      knopf(text, klick) { k?.remove(); k = bau("button", { class: "knopf", klick }, text); fuss.append(k); },
      keinKnopf() { k?.remove(); k = null; },
      geloest(erklaerung) { zeilen([[T.hilfe.richtig, erklaerung]], "stimmt"); spiel.knopf(T.hilfe.weiter, geduldig(weiter)); $("tafel").scrollTop = $("tafel").scrollHeight; },
      schild(text, antwort) { $("schilder").append(bau("p", { class: "schild" + (antwort ? " antwort" : "") }, text)); }
    };
    return { hinweis, fuss, spiel };
  }

  async function raetsel(n, i) {
    const liste = n === 9 ? T.finale.raetsel : T.stationen[n].raetsel, daten = liste[i];
    const { hinweis, fuss, spiel } = rahmen(() => {
      if (n === 9) { stand.finale = i + 1; speichern(); }
      return i + 1 < liste.length ? raetsel(n, i + 1) : n === 9 ? finaleWort() : kirche(n);
    });
    const feld = bau("div", {});
    $("schilder").replaceChildren();
    if (daten.schild) spiel.schild(daten.schild);
    RAETSEL[daten.art](daten, feld, spiel, daten.form);
    if (daten.anleitung) spiel.hinweis([["", daten.anleitung]]);
    await tafel([bau("h2", { class: "frage" }, daten.frage), feld, hinweis, fuss]);
  }

  async function kirche(n) {
    const k = T.stationen[n].kirche, W = T.kirche;
    const { hinweis, fuss, spiel } = rahmen(() => zacke(n));
    const feld = bau("div", {});
    RAETSEL.auswahl({
      tipps: k.tipps, erklaerung: k.erklaerung,
      antworten: [
        { text: W.beide, bilder: MOSCHEE + KIRCHE, richtig: k.loesung === "beide" },
        { text: W.moschee, bilder: MOSCHEE, richtig: k.loesung === "moschee" },
        { text: W.kirche, bilder: KIRCHE, richtig: k.loesung === "kirche" }
      ]
    }, feld, spiel, "spalten");
    $("schilder").replaceChildren();
    $("kirchen-bild").classList.add("faehrt", "da");
    await tafel([bau("h2", {}, W.titel), bau("p", {}, k.text), bau("p", { class: "aussage" }, `„${k.aussage}“`), bau("p", { class: "wo" }, W.frage), feld, hinweis, fuss]);
  }

  async function zacke(n) {
    if (!stand.geloest.includes(n)) { stand.geloest.push(n); stand.geloest.sort(); }
    speichern();
    await darueber([
      bau("div", { "data-frei": true, html: sternSvg(stand.geloest, { buchstaben: true, neu: n }) }),
      bau("div", { class: "worte", "data-frei": true },
        bau("h2", {}, T.zacke.titel),
        bau("p", {}, T.zacke.text),
        bau("p", { class: "zacke-buchstabe" }, T.stationen[n].buchstabe),
        bau("div", { class: "knoepfe" },
          alleDa() ? knopf(T.finale.knopf, async () => { stationVerlassenSofort(); await finale(); await darueberZu(); }) : null,
          knopf(T.raeume[stand.raum].zurueck, async () => { stationVerlassenSofort(); await darueberZu(); }, alleDa() ? "leise" : "")))
    ]);
  }
  function stationVerlassenSofort() {
    $("tafel").classList.remove("da");
    $("schilder").replaceChildren();
    $("kirchen-bild").classList.remove("faehrt", "da");
    raumZeigen();
  }

  /* ---------------- Finale ---------------- */
  /* Erst zwei Rätsel zur ganzen Einheit, dann das Lösungswort. */
  async function finale() {
    if (stand.finale === 2) return finaleWort();         // die Rätsel sind schon geschafft
    await raumWechseln("gebetsraum");
    await stationOeffnen(9);
  }
  function finaleAnfang() {
    const F = T.finale, offen = stand.finale % 3;
    return tafel([bau("h2", {}, T.stern.titel), bau("p", { class: "wissen" }, F.anfang),
      bau("div", { class: "fuss" }, knopf(F.los, () => raetsel(9, offen)))]);
  }
  async function finaleWort() {
    const F = T.finale, stern = $("finale-stern"), fenster = $("finale-fenster");
    stern.innerHTML = sternSvg(stand.geloest, { buchstaben: true });
    const rand = pfad([...Array(16)].map((_, k) => pkt(k % 2 ? 98 * INNEN : 98, -90 + k * 22.5)));
    stern.firstChild.insertAdjacentHTML("beforeend", `<path class="ganz" d="${rand}"/>`);
    stern.className = ""; fenster.classList.remove("da", "offen"); fenster.removeAttribute("data-frei");
    $("finale-text").replaceChildren();
    const { hinweis, fuss, spiel } = rahmen(sternSchliessen);
    const feld = bau("div", { style: "width:100%" });
    fuss.append(knopf(F.zurueck, finaleZu, "leise"));
    RAETSEL.wort({ ...F, buchstaben: NUMMERN.map(n => T.stationen[n].buchstabe) }, feld, spiel);
    spiel.hinweis([["", F.anleitung]]);
    $("finale").classList.add("weg"); $("finale").hidden = false;
    await textWechsel($("finale-text"), [bau("h2", {}, F.frage), feld, hinweis, fuss], "legeseite");
    $("finale").classList.remove("weg");
    await warte(700);
    stationVerlassenSofort();
  }
  async function sternSchliessen() {
    const F = T.finale, fenster = $("finale-fenster");
    stand.finale = 3; speichern();
    $("finale-text").classList.add("aus");
    $("finale-stern").classList.add("zu");
    await warte(ruhig.matches ? 900 : 1900);
    $("finale-stern").classList.add("fort");
    fenster.classList.add("da"); fenster.setAttribute("data-frei", "");
    await warte(ruhig.matches ? 700 : 1100);
    fenster.classList.add("offen");
    await warte(ruhig.matches ? 500 : 1500);
    await textWechsel($("finale-text"), [bau("p", { class: "gross" }, F.fenster), knopf(T.hilfe.weiter, () => textWechsel($("finale-text"), [
      bau("h2", {}, F.papierTitel), bau("p", { class: "gross" }, F.papier), knopf(F.zurueck, finaleZu, "leise")]))]);
  }
  async function finaleZu() {
    $("finale").classList.add("weg");
    await warte(500);
    $("finale").hidden = true;
  }

  /* ---------------- Pause, großer Stern ---------------- */
  async function darueber(kinder) {
    const d = $("darueber");
    $("darueber-inhalt").replaceChildren(...kinder);
    d.classList.add("weg"); d.hidden = false;
    muster(d);
    d.getBoundingClientRect();
    d.classList.remove("weg");
    await warte(450);
  }
  async function darueberZu() {
    $("darueber").classList.add("weg");
    await warte(500);
    $("darueber").hidden = true;
  }
  const pause = () => darueber([
    bau("div", { "data-frei": true, html: sternSvg(stand.geloest, { buchstaben: true }) }),
    bau("div", { class: "worte", "data-frei": true },
      bau("h2", {}, T.pause.titel),
      bau("p", {}, T.pause.text),
      bau("p", { class: "code-gross" }, codeAus(stand.geloest)),
      bau("div", { class: "knoepfe" },
        knopf(T.pause.weiter, darueberZu),
        knopf(T.pause.start, async () => { stationVerlassenSofort(); $("spiel").hidden = true; $("start").hidden = false; startSeite(); await darueberZu(); }, "leise")))
  ]);
  const grosserStern = () => darueber([
    bau("div", { "data-frei": true, html: sternSvg(stand.geloest, { buchstaben: true }) }),
    bau("div", { class: "worte", "data-frei": true },
      bau("h2", {}, T.stern.titel),
      stand.geloest.length ? null : bau("p", {}, T.stern.leer),
      knopf(T.stern.schliessen, darueberZu))
  ]);

  /* ---------------- iPad: kein Zoomen, kein Verrutschen, kein Menü ---------------- */
  document.addEventListener("touchstart", () => {}, { passive: true });
  document.addEventListener("touchmove", e => {
    const t = e.target.closest?.(".tafel");
    if (e.touches.length > 1 || !t || t.scrollHeight <= t.clientHeight) e.preventDefault();
  }, { passive: false });
  for (const n of ["gesturestart", "gesturechange", "contextmenu", "dragstart", "dblclick"]) document.addEventListener(n, e => { if (e.target.tagName !== "TEXTAREA") e.preventDefault(); }, { passive: false });

  window.addEventListener("resize", () => {
    if (!$("spiel").hidden) {
      kamera($("moschee-bild"), nah ? stelle(nah) : null, false);
      if (nah) { const da = $("kirchen-bild").classList.contains("da"); kamera($("kirchen-bild"), stelle(nah).kirche, false); $("kirchen-bild").classList.toggle("da", da); }
    }
    document.querySelectorAll(".wand").forEach(muster);
  });

  document.title = T.titel;
  document.querySelector("#drehen p").textContent = T.drehen;
  $("laden-nochmal").textContent = T.laden.nochmal;
  $("laden-nochmal").addEventListener("click", laden);
  $("pause-knopf").addEventListener("click", einmal(pause));
  $("stern-knopf").addEventListener("click", einmal(grosserStern));
  muster($("laden"));
  laden();
})();

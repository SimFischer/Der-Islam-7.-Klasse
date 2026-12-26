/* Die Rätselarten. Jede Funktion bekommt ihre Daten aus inhalte.js, ein
   Element zum Füllen und "spiel" mit den Rückmeldungen an die Seite. */
"use strict";

function bau(art, eigenschaften, ...kinder) {
  const e = document.createElement(art);
  for (const [k, w] of Object.entries(eigenschaften || {})) {
    if (w === undefined || w === false) continue;
    if (k === "klick") e.addEventListener("click", w);
    else if (k === "html") e.innerHTML = w;
    else e.setAttribute(k, w === true ? "" : w);
  }
  e.append(...kinder.filter(k => k !== null && k !== undefined));
  return e;
}

const BOGEN = `<svg class="bogen" viewBox="0 0 34 45" aria-hidden="true">
  <path class="form" d="M3 43V16C3 11 11 8 17 2C23 8 31 11 31 16V43Z"/>
  <path class="zeichen haken" d="M10 26l5 6 9-12"/><path class="zeichen kreuz" d="M11 20l12 12M23 20l-12 12"/></svg>`;

/* Ziehen mit dem Finger. Kommt der Finger über einem Element "ziel" hoch,
   wird ablegen(ziel) gerufen. Kurzes Antippen bleibt ein normaler Klick. */
function ziehbar(el, ziel, ablegen, waehrend) {
  let s = null;
  el.classList.add("ziehbar");
  const unter = e => { const z = document.elementFromPoint(e.clientX, e.clientY)?.closest(ziel); return z && z !== el ? z : null; };
  const ende = () => { s?.geist?.remove(); s?.ueber?.classList.remove("ueber"); el.classList.remove("gezogen"); s = null; };
  el.addEventListener("pointerdown", e => { 
    if (!e.isPrimary || el.disabled) return;
    s = { x: e.clientX, y: e.clientY };
    try { el.setPointerCapture(e.pointerId); } catch (f) { /* geht auch ohne */ }
  });
  el.addEventListener("pointermove", e => {
    if (!s || !e.isPrimary) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (!s.zieht) {
      if (Math.hypot(dx, dy) < 10) return;
      s.zieht = true;
      if (!waehrend) {
        const r = el.getBoundingClientRect();
        s.geist = el.cloneNode(true);
        s.geist.classList.add("geist");
        Object.assign(s.geist.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", margin: 0 });
        (el.closest(".tafel")?.parentNode || el.closest(".wand")).append(s.geist);
        const v = s.geist.getBoundingClientRect();           // die Bühne ist verschoben
        s.geist.style.left = 2 * r.left - v.left + "px"; s.geist.style.top = 2 * r.top - v.top + "px";
        el.classList.add("gezogen");
      }
    }
    if (s.geist) s.geist.style.transform = `translate(${dx}px, ${dy}px)`;
    waehrend?.(e);
    const z = unter(e);
    if (z !== s.ueber) { s.ueber?.classList.remove("ueber"); z?.classList.add("ueber"); s.ueber = z; }
  });
  el.addEventListener("pointerup", e => {
    if (!s) return;
    // Auch werten, wenn das iPad beim schnellen Wischen keine Zwischenschritte meldet
    const gezogen = s.zieht || Math.hypot(e.clientX - s.x, e.clientY - s.y) >= 10, z = gezogen && unter(e);
    ende();
    if (!gezogen) return;
    // Der Klick, der zum Loslassen gehört, zählt nicht. Die nächste Berührung zählt wieder.
    const stopp = k => { k.stopPropagation(); k.preventDefault(); frei(); };
    const frei = () => { window.removeEventListener("click", stopp, true); window.removeEventListener("pointerdown", frei, true); };
    window.addEventListener("click", stopp, true);
    window.addEventListener("pointerdown", frei, true);
    setTimeout(frei, 300);
    ablegen(z || null);
  });
  el.addEventListener("pointercancel", () => { const g = s?.zieht; ende(); if (g) ablegen(null); });
}

const strich = p => `<svg viewBox="0 0 80 70" aria-hidden="true"><g fill="none" stroke="#1F5D66" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round">${p}</g></svg>`;
const tropfen = (x, y) => `<path d="M${x} ${y}c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" fill="#2C727A" stroke="none"/>`;
const BILDCHEN = {
  gesicht: strich(`<path d="M40 8c13 0 19 9 19 22 0 15-9 27-19 27s-19-12-19-27C21 17 27 8 40 8z" fill="#FBE6BE"/><path d="M33 56v10M47 56v10"/>` + tropfen(11, 12) + tropfen(69, 12) + tropfen(11, 34) + tropfen(69, 34)),
  kopf: strich(`<path d="M40 22c13 0 19 7 19 17 0 12-9 22-19 22s-19-10-19-22c0-10 6-17 19-17z"/><path d="M21 37c1-10 8-15 19-15s18 5 19 15c-12-6-26-6-38 0z" fill="#7A4526" stroke="#7A4526"/>` + tropfen(40, 1) + tropfen(24, 5) + tropfen(56, 5)),
  arm: strich(`<path d="M4 62V45l34-16c4-6 9-9 15-9l18-3c4 0 4 6 0 6l-12 3 14 1c4 0 4 6 0 6l-14 1 11 3c4 1 3 6-1 6l-13-1c-5 5-11 5-17 4L20 62z" fill="#FBE6BE"/>` + tropfen(22, 12) + tropfen(38, 4)),
  fuss: strich(`<path d="M24 6v28c0 8-6 10-6 18 0 7 5 9 12 9h36c8 0 9-9 2-12-12-4-22-9-22-19V6" fill="#FBE6BE"/><path d="M58 61v-5M66 60v-4"/>` + tropfen(60, 12) + tropfen(70, 24))
};

/* Zählt Fehler: Tipp 1, Tipp 2, dann die Lösung zum Nachstellen.
   "fall" sind Sätze, die genau zu dem Fehler passen, der gerade gemacht wurde. Ohne sie gelten die allgemeinen Tipps.
   Gibt loesungZeigen true zurück, wurde nur ein einzelnes Teil verraten. */
function hilfe(daten, spiel, loesungZeigen) {
  let fehler = 0;
  const T = INHALTE.hilfe;
  return function falsch(fall) {
    fehler++;
    if (fehler < 3) {
      const genau = [].concat(fall || []).filter(Boolean), tipps = genau.length ? [...genau, ...daten.tipps.slice(genau.length === 1 ? 1 : 2)] : daten.tipps;
      spiel.hinweis([["", T.falsch], ...tipps.slice(0, fehler).map((t, i) => [`${T.tipp} ${i + 1}`, t])]);
    } else {
      if (loesungZeigen() === true) return spiel.hinweis([["", T.falsch], ["", T.einzeln]]);
      spiel.hinweis([[T.loesung, daten.loesung && daten.art !== "schloss" ? daten.loesung : daten.erklaerung], ["", T.selbst]]);
    }
  };
}

/* Was genau ist falsch? Daraus wird der passende Tipp. */
const FEHLER = {
  /* folge: Nummer des Teils auf jedem Platz. Es geht immer um die erste Stelle, die nicht stimmt. */
  reihenfolge(daten, folge) {
    const i = folge.findIndex((t, j) => t !== j), p = daten.platz;
    const gut = i < 1 ? "" : (i === 1 ? `${p} 1 stimmt schon. ` : `${p} 1 ${i === 2 ? "und" : "bis"} ${i} stimmen schon. `);
    return [gut + daten.zuFrueh[folge[i]], daten.gesucht[i]];
  },
  /* an: welche Antworten gewählt sind. Erst geht es um das, was zu viel ist, dann um das, was fehlt. */
  mehrfach(daten, an) {
    const zuviel = daten.antworten.find((a, i) => an[i] && !a.richtig), fehlt = daten.antworten.find((a, i) => !an[i] && a.richtig);
    return zuviel ? [`„${zuviel.text}“: ${zuviel.tipp}`, daten.tipps[0]] : [fehlt.fehlt || fehlt.tipp, daten.tipps[1]];
  },
  /* gesetzt: Name der Tageszeit für Beginn und Ende */
  himmel(daten, gesetzt) {
    const i = daten.marken.findIndex((m, j) => gesetzt[j] !== daten.zeiten[m.richtig]), m = daten.marken[i];
    return [`${m.name}: ${m.tipps[gesetzt[i]] || m.tipps.sonst}`, daten.tipps[1]];
  },
  kompass(daten, grad) {
    const K = daten.genau, fehlt = ((daten.grad - grad) % 360 + 540) % 360 - 180, name = daten.richtungen[Math.round(grad / 45) % 8];
    if (Math.abs(fehlt) < 45) return [fehlt > 0 ? K.rechts : K.links, daten.tipps[1]];
    return [`${K.jetzt} ${name}. ${K[name] || K.sonst}`, daten.tipps[0]];
  },
  schloss(daten, zahl) {
    const Z = daten.genau;
    return [Z[zahl] || (zahl < Number(daten.loesung) ? Z.wenig : Z.viel), daten.tipps[1]];
  },
  wort(daten, buchstaben) {
    const i = [...daten.loesungswort].findIndex((b, j) => buchstaben[j] !== b);
    return [i < 1 ? daten.genau.anfang : i === 1 ? daten.genau.einer : daten.genau.mehrere.replace("#", i), daten.tipps[0]];
  }
};

/* Für Rätsel mit vielen Teilen: Jedes Teil hat seine eigenen Tipps. Nach drei
   Fehlern mit demselben Teil wird nur dieses eine Teil verraten. */
function hilfeEinzeln(daten, spiel, zeigen) {
  const fehler = new Map(), T = INHALTE.hilfe;
  return function falsch(teil, { name, tipp, platz } = {}) {
    const n = (fehler.get(teil) || 0) + 1, kopf = [name ? `„${name}“` : "", T.falsch];
    fehler.set(teil, n);
    if (n > 2) { zeigen(teil); return spiel.hinweis([kopf, ["", T.einzeln]]); }
    /* platz: der falsche Platz, auf den das Teil gelegt wurde */
    const tipps = tipp ? [tipp, (daten.platzTipps && daten.platzTipps[platz]) || daten.tipps[0]] : daten.tipps;
    spiel.hinweis([kopf, ...tipps.slice(0, n).map((t, i) => [`${T.tipp} ${i + 1}`, t])]);
  };
}

const RAETSEL = {

  /* Eine Antwort antippen. form: "zeilen", "spalten" oder "kacheln" */
  auswahl(daten, feld, spiel, form = "zeilen") {
    let fertig = false;
    const urteil = (k, klasse, wort) => { k.classList.remove("falsch", "zeigen"); k.classList.add(klasse); k.querySelector(".wort-urteil .wort-text").textContent = wort; };
    const falsch = hilfe(daten, spiel, () => {
      knoepfe.forEach((k, i) => daten.antworten[i].richtig && urteil(k, "zeigen", INHALTE.hilfe.loesung));
    });
    const knoepfe = daten.antworten.map(a => {
      const k = bau("button", { class: { zeilen: "zeile", spalten: "spalte", kacheln: "kachel" }[form] });
      k.innerHTML = form === "zeilen"
        ? `${BOGEN}<span class="text"></span><span class="wort-urteil"><span class="wort-text"></span></span>`
        : `<span class="bilder">${a.bilder || ""}</span><span class="text"></span><span class="wort-urteil">${BOGEN}<span class="wort-text"></span></span>`;
      k.querySelector(".text").textContent = a.text;
      k.addEventListener("click", () => {
        if (fertig) return;
        if (a.richtig) {
          fertig = true;
          urteil(k, "richtig", daten.urteilRichtig || "stimmt");
          if (daten.schild) spiel.schild(a.text, true);
          spiel.geloest(daten.erklaerung);
        } else {
          urteil(k, "falsch", daten.urteilFalsch || "passt nicht");
          falsch(a.tipp);
        }
      });
      return k;
    });
    feld.append(bau("div", { class: form }, ...knoepfe));
  },

  /* In mehreren Wörtern Buchstaben markieren, dann prüfen. */
  buchstaben(daten, feld, spiel) {
    let fertig = false;
    const alle = [];
    const woerter = daten.woerter.map(roh => {
      const zeile = bau("div", { class: "wort", role: "group", "aria-label": roh.replace(/[\[\]]/g, "") });
      const buchstaben = [...roh.matchAll(/\[(.)\]|(.)/g)].map((t, i) => {
        const b = { zeichen: t[1] || t[2], richtig: !!t[1], an: false, erster: i === 0 };
        b.knopf = bau("button", { class: "buchstabe", "aria-pressed": "false", klick: () => { if (!fertig) setze(b, !b.an); } }, b.zeichen);
        alle.push(b);
        zeile.append(b.knopf);
        return b;
      });
      // Derselbe Buchstabe steht am Anfang noch einmal, zählt dort aber nicht (Muslim).
      const erster = buchstaben[0];
      erster.doppelt = !erster.richtig && buchstaben.find(b => b.richtig && b.zeichen.toLowerCase() === erster.zeichen.toLowerCase());
      return zeile;
    });
    function setze(b, an) { b.an = an; b.knopf.setAttribute("aria-pressed", an); }
    const falsch = hilfe(daten, spiel, () => alle.forEach(b => { setze(b, false); b.knopf.classList.toggle("zeigen", b.richtig); }));

    feld.append(bau("div", { class: "woerter" }, ...woerter));
    spiel.knopf(INHALTE.hilfe.pruefen, () => {
      if (fertig) return;
      if (alle.every(b => b.an === b.richtig)) {
        fertig = true;
        alle.forEach(b => b.knopf.classList.remove("zeigen"));
        spiel.geloest(daten.erklaerung);
        return;
      }
      const nurDoppelt = alle.every(b => b.an === b.richtig || b.doppelt || alle.some(e => e.doppelt === b && e.an));
      if (nurDoppelt && alle.some(b => b.doppelt && b.an)) spiel.hinweis([["", daten.fast]]);
      else falsch();
    });
  },

  /* Teile durch Tauschen ordnen. form: "reihe" (nebeneinander) oder "stufen" (von unten nach oben) */
  reihenfolge(daten, feld, spiel, form) {
    let folge = daten.anfang.slice(), gewaehlt = -1, fertig = false;
    const zeigen = new Set();
    const plaetze = folge.map((_, i) => {
      const k = bau("button", { class: "teil-platz", "data-platz": i, klick: () => {
        if (fertig) return;
        if (gewaehlt < 0) gewaehlt = i;
        else { tauschen(gewaehlt, i); gewaehlt = -1; }
        malen();
      } });
      ziehbar(k, ".teil-platz", z => { if (!fertig && z) tauschen(i, Number(z.dataset.platz)); gewaehlt = -1; malen(); });
      return k;
    });
    function tauschen(a, b) { [folge[a], folge[b]] = [folge[b], folge[a]]; }
    function malen() {
      plaetze.forEach((k, i) => {
        const teil = daten.teile[folge[i]];
        k.classList.toggle("gewaehlt", i === gewaehlt);
        k.setAttribute("aria-pressed", i === gewaehlt);
        k.disabled = fertig;
        k.style.setProperty("--i", i);
        k.replaceChildren(
          bau("span", { class: "nummer", "aria-label": daten.platz + " " + (i + 1) }, String(i + 1)),
          ...(teil.bild ? [bau("span", { class: "bildchen", html: BILDCHEN[teil.bild] })] : []),
          bau("span", { class: "text" }, teil.text),
          ...(fertig && teil.danach ? [bau("span", { class: "danach" }, teil.danach)] : []),
          ...(zeigen.has(folge[i]) && !fertig ? [bau("span", { class: "danach" }, daten.platz + " " + (folge[i] + 1))] : []));
      });
    }
    const falsch = hilfe(daten, spiel, () => { const f = folge.findIndex((t, i) => t !== i && !zeigen.has(i)); if (f >= 0) zeigen.add(f); return true; });
    malen();
    feld.append(bau("div", { class: form }, ...plaetze));
    spiel.knopf(INHALTE.hilfe.pruefen, () => {
      gewaehlt = -1;
      if (folge.every((t, i) => t === i)) { fertig = true; spiel.geloest(daten.erklaerung); }
      else falsch(FEHLER.reihenfolge(daten, folge));
      malen();
    });
  },

  /* Zahlenschloss: Pfeile antippen oder am Rad ziehen */
  schloss(daten, feld, spiel) {
    let fertig = false;
    const ziffern = [...daten.loesung].map(() => 0), klein = feld.classList.contains("an-kasse");   // ohne Nachbarzahlen zählt der obere Pfeil hoch
    const pfeil = auf => `<svg viewBox="0 0 40 24" aria-hidden="true"><path d="${auf ? "M6 20L20 5L34 20" : "M6 4L20 19L34 4"}" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const raeder = ziffern.map((_, i) => {
      const zahl = bau("div", { class: "ziffer" }), soll = bau("div", { class: "soll" });
      const setze = z => { if (fertig) return; ziffern[i] = (z + 10) % 10; malen(); };
      const malen = () => {
        zahl.replaceChildren(...[-1, 0, 1].map(d => bau("span", { class: d ? "nachbar" : "jetzt", "aria-hidden": d ? "true" : false }, String((ziffern[i] + d + 10) % 10))));
      };
      let y = null;
      zahl.addEventListener("pointerdown", e => { y = e.clientY; try { zahl.setPointerCapture(e.pointerId); } catch (f) { /* egal */ } });
      zahl.addEventListener("pointermove", e => { if (y === null) return; const n = Math.trunc((y - e.clientY) / 34); if (n) { setze(ziffern[i] + n); y -= n * 34; } });
      for (const n of ["pointerup", "pointercancel"]) zahl.addEventListener(n, () => { y = null; });
      malen();
      return { setze, soll, el: bau("div", { class: "rad", role: "group", "aria-label": "Rad " + (i + 1) },
        bau("button", { class: "dreh", "aria-label": klein ? "größer" : "kleiner", html: pfeil(true), klick: () => setze(ziffern[i] + (klein ? 1 : -1)) }), zahl,
        bau("button", { class: "dreh", "aria-label": klein ? "kleiner" : "größer", html: pfeil(false), klick: () => setze(ziffern[i] + (klein ? -1 : 1)) }), soll) };
    });
    const falsch = hilfe(daten, spiel, () => raeder.forEach((r, i) => { r.setze(0); r.soll.textContent = daten.loesung[i]; }));
    const kasten = bau("div", { class: "schloss" }, ...raeder.map(r => r.el), bau("span", { class: "einheit" }, daten.einheit));
    feld.append(kasten);
    spiel.knopf(INHALTE.hilfe.pruefen, () => {
      if (ziffern.join("") === daten.loesung) { fertig = true; kasten.classList.add("offen"); spiel.geloest(daten.erklaerung); }
      else falsch(FEHLER.schloss(daten, Number(ziffern.join(""))));
    });
  },

  /* Zwei Marken an den Tageshimmel setzen */
  himmel(daten, feld, spiel) {
    let fertig = false, gewaehlt = 0;
    const n = daten.zeiten.length, B = 70, H = 170, boden = 140;
    const hoehe = [null, null, boden, 34, 74, boden, null];
    const farbe = ["#1F5D66", "#2C727A", "#F4B557", "#FBE6BE", "#FBE6BE", "#E9C48A", "#1F5D66"];
    const ort = daten.marken.map(() => -1);
    let bild = farbe.map((f, i) => `<rect x="${i * B}" y="0" width="${B + .5}" height="${boden}" fill="${f}"/>`).join("");
    bild += `<path d="M${B} ${boden}Q${B * 1.5} ${boden - 34} ${B * 2} ${boden}Z" fill="#E9C48A"/>`;
    bild += hoehe.map((y, i) => y === null ? "" : `<circle cx="${(i + .5) * B}" cy="${y}" r="20" fill="${i === 2 || i === 5 ? "#B4573A" : "#F4B557"}" stroke="#7A4526" stroke-width="2"/>`).join("");
    for (const i of [0, 6]) bild += `<path transform="translate(${(i + .5) * B - 17} 62)" d="M20 0a18 18 0 1 0 14 28a15 15 0 1 1-14-28z" fill="#FBE6BE"/><circle cx="${i * B + 16}" cy="112" r="2.500" fill="#FBE6BE"/><circle cx="${i * B + 54}" cy="98" r="2" fill="#FBE6BE"/>`;
    bild += `<rect x="0" y="${boden}" width="${n * B}" height="${H - boden}" fill="#7A4526"/>`;
    const spalten = daten.zeiten.map((z, i) => bau("button", { class: "zeit", "data-zeit": i, "aria-label": z, klick: () => { if (!fertig && gewaehlt >= 0) setze(gewaehlt, i); } }));
    const fahnen = daten.marken.map((m, i) => { const f = bau("div", { class: "fahne", hidden: true }, m.name); return f; });
    const marken = daten.marken.map((m, i) => {
      const wo = bau("span", { class: "wo-text" }), k = bau("button", { class: "marke-knopf", klick: () => { if (!fertig) { gewaehlt = i; malen(); } } }, bau("b", {}, m.name), wo);
      ziehbar(k, ".zeit", z => { if (!fertig && z) setze(i, Number(z.dataset.zeit)); });
      return { k, wo };
    });
    const zeigen = daten.marken.map(() => false);
    function setze(m, i) { ort[m] = i; const frei = ort.indexOf(-1); gewaehlt = frei >= 0 ? frei : m; malen(); }
    function malen() {
      marken.forEach((m, i) => {
        m.k.classList.toggle("gewaehlt", !fertig && i === gewaehlt);
        m.k.setAttribute("aria-pressed", i === gewaehlt);
        m.wo.textContent = ort[i] >= 0 ? daten.zeiten[ort[i]] : zeigen[i] ? "→ " + daten.zeiten[daten.marken[i].richtig] : "noch nicht gesetzt";
        fahnen[i].hidden = ort[i] < 0;
        fahnen[i].style.left = (ort[i] + .5) / n * 100 + "%";
        fahnen[i].style.top = i && ort[0] === ort[1] ? "40px" : "6px";
      });
      spalten.forEach((s, i) => s.classList.toggle("soll-hier", !fertig && daten.marken.some((m, j) => zeigen[j] && m.richtig === i)));
    }
    const falsch = hilfe(daten, spiel, () => { const j = ort.findIndex((o, m) => o !== daten.marken[m].richtig); if (j >= 0) { zeigen[j] = true; ort[j] = -1; gewaehlt = j; } return true; });
    malen();
    feld.append(bau("div", { class: "himmel" }, bau("div", { class: "himmel-bild", html: `<svg viewBox="0 0 ${n * B} ${H}" preserveAspectRatio="none" aria-hidden="true">${bild}</svg>` }), bau("div", { class: "zeiten" }, ...spalten), ...fahnen),
      bau("div", { class: "marken" }, ...marken.map(m => m.k)));
    spiel.knopf(INHALTE.hilfe.pruefen, () => {
      if (ort.includes(-1)) return spiel.hinweis([["", INHALTE.hilfe.unvollstaendig]]);
      if (ort.every((o, i) => o === daten.marken[i].richtig)) { fertig = true; spiel.geloest(daten.erklaerung); }
      else falsch(FEHLER.himmel(daten, ort.map(o => daten.zeiten[o])));
      malen();
    });
  },

  /* Mehrere Antworten ankreuzen */
  mehrfach(daten, feld, spiel) {
    let fertig = false;
    const an = daten.antworten.map(() => false);
    const knoepfe = daten.antworten.map((a, i) => bau("button", { class: "wahl", html: BOGEN, klick: () => { if (!fertig) { an[i] = !an[i]; malen(); } } }));
    knoepfe.forEach((k, i) => k.append(bau("span", { class: "text" }, daten.antworten[i].text)));
    const malen = () => knoepfe.forEach((k, i) => { k.setAttribute("aria-pressed", an[i]); k.classList.toggle("richtig", an[i]); });
    const falsch = hilfe(daten, spiel, () => {
      const i = an.findIndex((w, j) => w !== !!daten.antworten[j].richtig), k = knoepfe[i];
      an[i] = false; if (daten.antworten[i].richtig) k.classList.add("zeigen"); else k.style.opacity = .5;
      return true;
    });
    malen();
    feld.append(bau("div", { class: "wahlen" }, ...knoepfe));
    spiel.knopf(INHALTE.hilfe.pruefen, () => {
      if (an.every((w, i) => w === !!daten.antworten[i].richtig)) { fertig = true; knoepfe.forEach(k => k.classList.remove("zeigen")); spiel.geloest(daten.erklaerung); }
      else falsch(FEHLER.mehrfach(daten, an));
      malen();
    });
  },

  /* Teppich auf dem Kompass drehen */
  kompass(daten, feld, spiel) {
    let fertig = false, grad = 290, griff = null;
    const [hx, hy] = KARTE.hier, [mx, my] = KARTE.mekka;
    const karte = bau("div", { class: "karte", html: `<svg viewBox="0 0 250 250" role="img" aria-label="Karte mit ${daten.hier} und ${daten.dort}">
      <rect width="250" height="250" fill="#2C727A"/><path d="${KARTE.land}" fill="#FBE6BE" stroke="#7A4526" stroke-width=".8"/><path d="${KARTE.see}" fill="#2C727A"/>
      <path class="weg" d="M${hx} ${hy}L${mx} ${my}" stroke="#B4573A" stroke-width="4" stroke-dasharray="9 6" fill="none"/>
      <circle cx="${hx}" cy="${hy}" r="7" fill="#B4573A" stroke="#FBF0DA" stroke-width="2"/><rect x="${mx - 7}" y="${my - 7}" width="14" height="14" fill="#2E211B" stroke="#FBF0DA" stroke-width="2"/>
      <g class="ortsname"><text x="${hx + 11}" y="${hy - 6}">${daten.hier}</text><text x="${mx}" y="${my + 29}" text-anchor="middle">${daten.dort}</text></g></svg>` });
    const buch = ["N", "O", "S", "W"].map((b, i) => `<text x="${[125, 233, 125, 17][i]}" y="${[24, 132, 240, 132][i]}">${b}</text>`).join("");
    const striche = [...Array(24)].map((_, i) => `<path d="M125 ${i % 6 ? 33 : 30}V40" transform="rotate(${i * 15} 125 125)"/>`).join("");
    const rose = bau("div", { class: "rose", role: "slider", tabindex: "0", "aria-valuemin": "0", "aria-valuemax": "359", "aria-label": "Teppich drehen", html: `<svg viewBox="0 0 250 250" aria-hidden="true">
      <circle cx="125" cy="125" r="94" fill="#FBE6BE" stroke="#7A4526" stroke-width="3"/><g stroke="#7A4526" stroke-width="2.500">${striche}</g><g class="himmelsrichtung">${buch}</g>
      <g class="zielstrich"><path d="M125 30L112 54H138Z" fill="#B4573A" transform="rotate(${daten.grad} 125 125)"/></g>
      <g class="teppich"><rect x="92" y="62" width="66" height="126" fill="#1F5D66"/><rect x="98" y="68" width="54" height="114" fill="none" stroke="#F4B557" stroke-width="2.500"/>
      <path d="M104 176V112C104 98 116 92 125 76C134 92 146 98 146 112V176Z" fill="#B4573A"/><path d="M96 188v7M104 188v7M112 188v7M120 188v7M128 188v7M136 188v7M144 188v7M152 188v7" stroke="#7A4526" stroke-width="2.500"/></g></svg>` });
    const teppich = rose.querySelector(".teppich"), wohin = bau("p", { class: "wohin", "aria-live": "polite" });
    const norm = g => ((g % 360) + 360) % 360;
    const kurz = d => norm(d + 180) - 180;
    const drehe = neu => {
      if (fertig) return;
      grad += kurz(neu - grad);
      teppich.style.transform = `rotate(${grad}deg)`;
      wohin.textContent = daten.richtungen[Math.round(norm(grad) / 45) % 8];
      rose.setAttribute("aria-valuenow", Math.round(norm(grad)));
      rose.setAttribute("aria-valuetext", wohin.textContent);
    };
    const winkel = e => { const r = rose.getBoundingClientRect(); return norm(Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) * 180 / Math.PI); };
    rose.addEventListener("pointerdown", e => { if (!e.isPrimary) return; griff = { start: winkel(e), grad, x: e.clientX, y: e.clientY, zieht: false }; try { rose.setPointerCapture(e.pointerId); } catch (f) { /* egal */ } });
    rose.addEventListener("pointermove", e => {
      if (!griff) return;
      if (!griff.zieht && Math.hypot(e.clientX - griff.x, e.clientY - griff.y) < 8) return;
      griff.zieht = true; rose.classList.add("dreht");
      drehe(griff.grad + winkel(e) - griff.start);
    });
    rose.addEventListener("pointerup", e => { if (griff && !griff.zieht) drehe(winkel(e)); griff = null; rose.classList.remove("dreht"); });
    rose.addEventListener("pointercancel", () => { griff = null; rose.classList.remove("dreht"); });
    const um = (text, d, pfad) => bau("button", { class: "dreh", "aria-label": text, html: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="${pfad}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`, klick: () => drehe(grad + d) });
    const kasten = bau("div", { class: "kompass" }, karte, bau("div", { class: "drehen" }, rose, bau("div", { class: "dreh-zeile" },
      um("nach links drehen", -10, "M10 12A14 14 0 1 1 6 22M10 4V13H19"), wohin, um("nach rechts drehen", 10, "M30 12A14 14 0 1 0 34 22M30 4V13H21"))));
    drehe(grad);
    const falsch = hilfe(daten, spiel, () => { kasten.classList.add("zeigt"); drehe(290); });
    feld.append(kasten);
    spiel.knopf(INHALTE.hilfe.pruefen, () => {
      const g = norm(grad);
      if (g >= daten.von && g <= daten.bis) { drehe(daten.grad); fertig = true; kasten.classList.add("zeigt"); spiel.geloest(daten.erklaerung); }
      else falsch(FEHLER.kompass(daten, g));
    });
  },

  /* Links und rechts verbinden. Ein richtiges Paar bleibt liegen. */
  paare(daten, feld, spiel) {
    let gewaehlt = null, offen = daten.paare.length; const verbunden = [];
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "faeden"); svg.setAttribute("aria-hidden", "true");
    const neu = (seite, nr) => {
      const p = { seite, nr, fest: false };
      p.k = bau("button", { class: "name " + (seite ? "rechts" : "links"), "data-nr": nr, "data-seite": seite, klick: () => tippen(p) }, bau("span", { class: "zahl" }), bau("span", { class: "text" }, daten.paare[nr][seite]));
      ziehbar(p.k, ".name", z => { faden.setAttribute("d", ""); if (z && !p.fest) { waehle(p); tippen(alle.find(a => a.k === z)); } }, e => {
        if (p.fest) return;
        const r = svg.getBoundingClientRect(), [x, y] = rand(p);
        faden.setAttribute("d", `M${x} ${y}L${e.clientX - r.left} ${e.clientY - r.top}`);
      });
      return p;
    };
    const links = daten.paare.map((_, i) => neu(0, i)), rechts = daten.rechtsAnfang.map(i => neu(1, i)), alle = [...links, ...rechts];
    const linie = () => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); svg.append(p); return p; };
    const faden = linie();
    const rand = p => { const k = p.k, kasten = svg.parentNode.getBoundingClientRect(), r = k.getBoundingClientRect(); return [(p.seite ? r.left : r.right) - kasten.left, r.top + r.height / 2 - kasten.top]; };
    function waehle(p) { gewaehlt = p; alle.forEach(a => { a.k.classList.toggle("gewaehlt", a === p); a.k.setAttribute("aria-pressed", a === p); }); }
    const falsch = hilfeEinzeln(daten, spiel, nr => { alle.forEach(a => { if (a.nr === nr) a.k.querySelector(".zahl").textContent = nr + 1; }); });
    function tippen(p) {
      if (p.fest) return;
      if (!gewaehlt || gewaehlt.seite === p.seite) return waehle(p === gewaehlt ? null : p);
      const g = gewaehlt;
      waehle(null);
      if (g.nr !== p.nr) { const [platz, nr] = g.seite ? [p.nr, g.nr] : [g.nr, p.nr]; return falsch(nr, { name: daten.paare[nr][1], tipp: daten.tippsEinzeln && daten.tippsEinzeln[nr], platz }); }
      verbunden.push([linie(), g, p]);

      for (const x of [g, p]) { x.fest = true; x.k.classList.add("fest"); x.k.querySelector(".zahl").innerHTML = '<svg viewBox="0 0 24 24" aria-label="verbunden"><path d="M4 13l5 6L20 5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
      nachziehen();
      if (--offen === 0) spiel.geloest(daten.erklaerung);
    }
    /* Mit dem Haken wird mancher Kasten höher. Dann wandern die Linien mit. */
    const nachziehen = () => verbunden.forEach(([l, a, b]) => l.setAttribute("d", `M${rand(a)}L${rand(b)}`));
    new ResizeObserver(nachziehen).observe(svg);
    feld.append(bau("div", { class: "paare" + (daten.paare.flat().some(t => t.length > 16) ? " lang" : "") }, svg,
      bau("div", { class: "seite" }, bau("p", {}, daten.links), ...links.map(p => p.k)),
      bau("div", { class: "seite" }, bau("p", {}, daten.rechts), ...rechts.map(p => p.k))));
  },

  /* Karten auf zwei bis vier Felder verteilen: Karte antippen, dann das Feld. Richtige bleiben liegen. */
  sortieren(daten, feld, spiel) {
    let gewaehlt = -1, offen = daten.karten.length;
    const karten = daten.karten.map((k, i) => {
      const el = bau("button", { class: "karte-wort", klick: e => { if (el.disabled) return; e.stopPropagation(); gewaehlt = gewaehlt === i ? -1 : i; malen(); } }, k.text);
      ziehbar(el, ".fach", z => { if (z) legen(i, Number(z.dataset.fach)); });
      return el;
    });
    const faecher = daten.spalten.map((s, i) => bau("div", { class: "fach", "data-fach": i, role: "button", tabindex: "0", klick: () => { if (gewaehlt >= 0) legen(gewaehlt, i); } }, bau("b", {}, s)));
    const falsch = hilfeEinzeln(daten, spiel, i => { karten[i].textContent = `${daten.karten[i].text} (${daten.spalten[daten.karten[i].spalte].split(":")[0]})`; });
    function legen(i, f) {
      gewaehlt = -1; malen();
      if (karten[i].disabled) return;
      if (daten.karten[i].spalte !== f) return falsch(i, { name: daten.karten[i].text, tipp: daten.karten[i].tipp, platz: f });
      karten[i].disabled = true; karten[i].textContent = daten.karten[i].text; faecher[f].append(karten[i]);
      if (--offen === 0) spiel.geloest(daten.erklaerung);
    }
    const malen = () => karten.forEach((k, i) => { k.classList.toggle("gewaehlt", i === gewaehlt); k.setAttribute("aria-pressed", i === gewaehlt); });
    malen();
    feld.append(bau("div", { class: "faecher", style: `grid-template-columns: repeat(${daten.spalten.length}, 1fr)` }, ...faecher), bau("div", { class: "vorrat" }, ...karten));
  },

  /* Mehrere kurze Fragen nacheinander mit denselben Antworten. beiRichtig(nummer) meldet jeden Treffer. */
  fragen(daten, feld, spiel, form, beiRichtig) {
    let nr = 0, fehler = 0, wartet = false;
    const H = INHALTE.hilfe, satz = bau("p", { class: "aussage" }), zaehler = bau("p", { class: "zaehler" });
    const knoepfe = daten.antworten.map((a, i) => bau("button", { class: "antwort", klick: () => {
      if (wartet) return;
      const f = daten.fragen[nr];
      if (i !== f.richtig) {
        fehler++; knoepfe[i].classList.add("falsch");
        if (fehler > 1 || daten.antworten.length === 2) knoepfe[f.richtig].classList.add("zeigen");
        return spiel.hinweis([["", H.falsch], ...(daten.antwortTipps ? [[`„${a}“`, daten.antwortTipps[i]]] : []), [H.tipp, f.tipp || f.erklaerung]]);
      }
      wartet = true; knoepfe.forEach(k => k.classList.remove("falsch", "zeigen")); knoepfe[i].classList.add("richtig");
      if (beiRichtig) beiRichtig(nr);
      if (nr + 1 === daten.fragen.length) return spiel.geloest([f.erklaerung, daten.erklaerung].filter(Boolean).join(" "));
      spiel.hinweis([["", H.richtig + " " + (f.erklaerung || "")]]);
      spiel.knopf(H.weiter, () => { nr++; fehler = 0; wartet = false; spiel.keinKnopf(); spiel.hinweis([]); malen(); });
    } }, a));
    function malen() { satz.textContent = `„${daten.fragen[nr].text}“`; zaehler.textContent = `${nr + 1} / ${daten.fragen.length}`; knoepfe.forEach(k => k.classList.remove("falsch", "zeigen", "richtig")); }
    malen();
    feld.append(bau("div", { class: "satz-zeile" }, satz, zaehler), bau("div", { class: "antworten" + (knoepfe.length === 2 ? " zwei" : "") }, ...knoepfe));
  },

  /* Lösungswort legen: Antippen legt auf das nächste freie Feld, Ziehen auf ein bestimmtes */
  wort(daten, feld, spiel) {
    const ziel = [...daten.loesungswort], liegt = ziel.map(() => -1);
    let fertig = false, zeigen = 0;                 // so viele Buchstaben sind schon verraten
    const steine = daten.buchstaben.map((b, i) => {
      const k = bau("button", { class: "letter", klick: () => { const f = liegt.indexOf(-1); if (f >= 0) legen(i, f); } }, b);
      ziehbar(k, ".feld", z => { if (z) legen(i, Number(z.dataset.feld)); });
      return k;
    });
    const felder = ziel.map((_, f) => {
      const k = bau("button", { class: "feld", "data-feld": f, klick: () => { if (!fertig) { liegt[f] = -1; malen(); } } });
      ziehbar(k, ".feld", z => {
        if (fertig || liegt[f] < 0) return;
        const n = z ? Number(z.dataset.feld) : -1, stein = liegt[f];
        liegt[f] = n >= 0 ? liegt[n] : -1;
        if (n >= 0) liegt[n] = stein;
        malen();
      });
      return k;
    });
    function legen(i, f) { if (!fertig) { liegt[f] = i; malen(); } }
    function malen() {
      steine.forEach((k, i) => { k.disabled = fertig || liegt.includes(i); });
      felder.forEach((k, f) => {
        const voll = liegt[f] >= 0;
        k.textContent = voll ? daten.buchstaben[liegt[f]] : f < zeigen ? ziel[f] : "";
        k.classList.toggle("voll", voll);
        k.classList.toggle("soll", !voll && f < zeigen);
        k.setAttribute("aria-label", "Feld " + (f + 1) + (voll ? ": " + k.textContent : ", leer"));
      });
    }
    const falsch = hilfe(daten, spiel, () => { zeigen++; liegt.fill(-1); return true; });
    const reihe = bau("div", { class: "legen" }, ...felder), vorrat = bau("div", { class: "legen", style: "margin-top:16px" }, ...steine);
    malen();
    feld.append(reihe, vorrat);
    spiel.knopf(INHALTE.hilfe.pruefen, () => {
      if (liegt.includes(-1)) return spiel.hinweis([["", daten.unvollstaendig]]);
      if (liegt.every((i, f) => daten.buchstaben[i] === ziel[f])) { fertig = true; reihe.classList.add("fertig"); spiel.geloest(daten.erklaerung); }
      else falsch(FEHLER.wort(daten, liegt.map(i => daten.buchstaben[i])));
      malen();
    });
  }
};

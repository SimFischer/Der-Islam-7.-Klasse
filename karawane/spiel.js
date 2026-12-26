// Ablauf und Bedienung: Reise, Deck, Album, Booster Packs und die Partie am Tisch.
import { KARTEN, GRUPPEN, STAEDTE, SAMMLUNGEN, DECK_GROSS, FRAGEN_MIN, START_WAREN, DOPPELT, RAENGE, rangVon, wirkungBei } from "./karten.js";
import { neuesSpiel, beginnen, handeln, HANDEL, legen, verzichten, computerZug, verboten, auswahl, hatFrage, ruht, frieden, flutet, WETTER, TAGE, EREIGNISTAGE } from "./regeln.js";
import { ZEICHEN } from "./kartenbild.js";
import * as S from "./sammlung.js";

const $ = id => document.getElementById(id), ALLE = Object.keys(KARTEN), bilder = {};
// Solange jemand liest, stehen Uhr und Tisch still
let liest = false;
const halten = () => { liest = !!st && (!$("dialog").hidden || (gesperrt && gewaehlt !== null)); tisch?.anhalten(liest); };
const pause = async ms => { while (ms > 0) { const seit = performance.now(); await new Promise(f => setTimeout(f, Math.min(ms, 80))); if (!liest) ms -= Math.min(400, performance.now() - seit); } };
let tisch, st = null, stadt = null, gewaehlt = null, gesperrt = true, lauf = 0;

function el(art, eig = {}, ...kinder) {
  const e = document.createElement(art);
  for (const [k, w] of Object.entries(eig)) { if (w === undefined || w === false) continue; if (k === "klick") e.addEventListener("click", w); else if (k === "bild") e.style.backgroundImage = `url(${bilder[w]})`; else e.setAttribute(k, w === true ? "" : w); }
  e.append(...kinder.flat().filter(k => k !== null && k !== undefined && k !== false)); return e;
}
const knopf = (text, klick, art = "") => el("button", { class: "knopf " + art, klick }, text);
const siegelBild = l => el("span", { class: "siegel", role: "img", "aria-label": `${l.filter(Boolean).length} von 3 Siegeln` }, l.map(an => el("i", { class: an ? "an" : "" })));

const stufe = art => RAENGE[rangVon(art)].name;
const schild = art => el("span", { class: "rang r-" + rangVon(art) }, stufe(art));

/* ---------- Seiten ---------- */
function seite(gross, ...inhalt) { $("partie").hidden = $("packen").hidden = true; $("seite").hidden = false; $("blatt").className = "inhalt" + (gross ? " gross" : ""); $("blatt").replaceChildren(...inhalt); }
function fenster(...inhalt) { const f = $("dialog-inhalt"); f.replaceChildren(...inhalt); f.scrollTop = 0; $("dialog").hidden = false; halten(); }
const zu = () => { $("dialog").hidden = true; $("dialog").onclick = null; halten(); };

/* Offen ist das Bonusspiel erst nach dem Finale in der Moschee. */
const zurMoschee = () => { location.href = "../"; };
function frei() {
  if (new URLSearchParams(location.search).has("alles")) return true;
  try { const s = JSON.parse(localStorage.getItem("stern-spielstand-3d")); return s.finale === 3 && s.geloest.length === 8; } catch (e) { return false; }
}
/* ---------- Reise: eine Landschaft in der Dämmerung, der Weg führt durch fünf Städte ---------- */
const ORTE = [[12, 55], [31, 81], [50, 53], [69, 81], [88, 54]];   // Fuß der Stadt in Prozent der Landschaft
const WEGE = ORTE.slice(1).map(([x, y], i) => { const [a, b] = ORTE[i]; return `M${a * 10} ${b * 5 - 14} C${a * 10 + 95} ${b * 5 + (b < y ? 40 : -20)} ${x * 10 - 95} ${y * 5 + (b < y ? -30 : 50)} ${x * 10} ${y * 5 - 14}`; });
const LANDSCHAFT = `<svg viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="himmel" x2="0" y2="1"><stop offset="0" stop-color="#17214F"/><stop offset=".2" stop-color="#4B3A78"/><stop offset=".36" stop-color="#C0605A"/><stop offset=".47" stop-color="#F6B765"/></linearGradient><linearGradient id="d1" x2="0" y2="1"><stop offset="0" stop-color="#D98B4E"/><stop offset="1" stop-color="#B5633A"/></linearGradient><linearGradient id="d2" x2="0" y2="1"><stop offset="0" stop-color="#E0A05C"/><stop offset="1" stop-color="#B2653B"/></linearGradient><linearGradient id="d3" x2="0" y2="1"><stop offset="0" stop-color="#C97F48"/><stop offset="1" stop-color="#7C3B2C"/></linearGradient></defs>
<rect width="1000" height="500" fill="url(#himmel)"/><path fill="#9A4C56" d="M0 205 Q90 165 180 196 T370 188 T560 200 T760 178 T1000 200 V500 H0Z"/><path fill="url(#d1)" d="M0 238 Q120 188 260 232 T520 222 T780 236 T1000 214 V500 H0Z"/><path fill="url(#d2)" d="M0 318 Q160 262 330 318 T640 306 T1000 300 V500 H0Z"/><path fill="none" stroke="#F3BE78" stroke-opacity=".5" stroke-width="2" d="M0 318 Q160 262 330 318 T640 306 T1000 300"/><path fill="url(#d3)" d="M0 446 Q210 396 420 444 T800 434 T1000 446 V500 H0Z"/>WEG</svg>`;
let gewaehlteStadt = null, lagerplatz = null;
function reise() {
  lauf++; st = null; gegnerWeg(); halten(); tisch.normal(); tisch.neu([6, 6]);
  const s = S.stand, offen = STAEDTE.findIndex(x => !S.siegelZahl(x.id)), bis = offen < 0 ? STAEDTE.length : offen, ziel = Math.min(bis, STAEDTE.length - 1);
  const weg = WEGE.map((d, i) => `<path class="weg${i < bis ? " offen" : ""}" d="${d}"/>`).join("");
  const land = el("div", { class: "landschaft" }), sterne = el("div", { class: "himmelssterne", "aria-hidden": "true" }, Array.from({ length: 26 }, (_, i) => el("i", { style: `left:${(i * 37.7 + 4) % 100}%;top:${(i * 17.3) % 24 + 2}%;--g:${2 + i % 3}px;animation-delay:${-i * .7}s` })));
  land.innerHTML = LANDSCHAFT.replace("WEG", weg); land.append(sterne, el("span", { class: "mond", "aria-hidden": "true" }));
  const tafel = el("div", { class: "stadttafel" }), knoepfe = STAEDTE.map((x, i) => {
    const b = el("button", { class: "stadt" + (i > bis ? " zu" : "") + (i === offen ? " naechste" : ""), style: `left:${ORTE[i][0]}%;top:${ORTE[i][1]}%`, "aria-label": `${x.name}${i > bis ? ", noch verschlossen" : `, ${S.siegelZahl(x.id)} von 3 Siegeln`}`, klick: () => waehle(i) },
      el("img", { src: tisch.reisebilder["stadt" + x.name], alt: "", draggable: "false" }), el("span", { class: "schildchen" }, el("b", {}, x.name), siegelBild(s.siegel[x.id] || [0, 0, 0])));
    if (i > bis) b.querySelector(".schildchen").insertAdjacentHTML("afterbegin", `<svg class="schloss" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" d="M7 11V8a5 5 0 0 1 10 0v3"/><path fill="currentColor" d="M4 11h16v11H4z"/></svg>`);
    return b;
  });
  const waehle = i => {
    gewaehlteStadt = i; const x = STAEDTE[i], zuerst = i > bis; knoepfe.forEach((k, j) => k.setAttribute("aria-pressed", String(i === j)));
    tafel.replaceChildren(el("div", {}, el("h2", {}, x.name), zuerst ? "" : knopf("Losziehen", () => losziehen(x))), el("p", {}, zuerst ? `Der Weg ist noch versperrt. Gewinnt zuerst in ${STAEDTE[i - 1].name}.` : x.text));
  };
  // Das Kamel steht vor der nächsten Stadt. Ist eine neue Stadt offen, läuft es dorthin.
  const platz = i => [Math.max(4.8, ORTE[i][0] - 9.5), ORTE[i][1] + 5], kamel = el("img", { class: "karawane", src: tisch.reisebilder.kamel, alt: "", draggable: "false", style: `left:${platz(ziel)[0]}%;top:${platz(ziel)[1]}%` });
  land.append(...knoepfe, kamel);
  if (lagerplatz !== null && lagerplatz !== ziel) { const [a, b] = platz(lagerplatz), [c, d] = platz(ziel); kamel.animate([{ left: a + "%", top: b + "%" }, { left: c + "%", top: d + "%" }], { duration: 2600, easing: "ease-in-out" }); gewaehlteStadt = null; } lagerplatz = ziel;
  const kachel = (text, zahl, arten, klick, aus) => el("button", { class: "kachel", klick, disabled: aus }, el("span", { class: "stapel", "aria-hidden": "true" }, arten.map(a => el("i", { bild: a }))), el("span", {}, el("b", {}, text), zahl));
  const letzte = ALLE.filter(a => S.hat(a)), schoen = [...letzte].sort((a, b) => RAENGE[rangVon(b)].sterne - RAENGE[rangVon(a)].sterne).slice(0, 3).reverse();
  seite(true,
    el("div", { class: "kopf" }, el("h1", {}, "Karawane & Basar"), el("span", { class: "sternzahl", role: "img", "aria-label": `Wissenssterne: ${s.sterne} von ${S.STERNE_PRO_PACK}` }, "Wissenssterne", siegelBild(Array.from({ length: S.STERNE_PRO_PACK }, (_, i) => i < s.sterne))), knopf("So geht’s", () => regeln(), "leise"), knopf("Zur Moschee", zurMoschee, "leise"), vollbildKnopf()),
    land,
    el("div", { class: "reisefuss" }, tafel,
      kachel("Booster Packs", s.packs ? el("small", { class: "marke" }, s.packs === 1 ? "1 Pack" : `${s.packs} Packs`) : el("small", {}, "gibt es nach jeder Partie"), ["rueck", "rueck", "rueck"], packSeite, !s.packs),
      kachel("Deck", el("small", {}, `${s.deck.length} von ${DECK_GROSS} Karten`), s.deck.slice(0, 3), deckSeite),
      kachel("Album", el("small", {}, `${S.gesammelt()} von ${ALLE.length} Karten`), schoen, albumSeite)));
  waehle(gewaehlteStadt ?? ziel);
}

/* ---------- Anleitung: acht Seiten mit Bildern, eine Sache pro Seite ---------- */
const bildKarte = (art, unter, klasse = "") => el("figure", { class: klasse }, el("span", { class: "karte", bild: art, role: "img", "aria-label": art === "rueck" ? "verdeckte Karte" : KARTEN[art].name }), unter ? el("figcaption", {}, unter) : null);
const pfeil = () => el("span", { class: "pfeil", "aria-hidden": "true" });
const nummer = n => el("b", { class: "nummer" }, n);
const sternchen = n => el("span", { class: "siegel", "aria-hidden": "true" }, Array.from({ length: n }, () => el("i", { class: "an" })));
const ANLEITUNG = [
  { titel: "Darum geht es", bild: () => [bildKarte("seide", ["Eure Karawane", el("b", {}, "11 Waren")], "sieg"), el("span", { class: "gegen" }, "gegen"), bildKarte("salz", ["Damaskus", el("b", {}, "8 Waren")])],
    text: [`Zwei Karawanen reisen ${TAGE} Tage lang.`, "Wer am Ende mehr Waren hat, gewinnt."] },
  { titel: "So läuft euer Zug", bild: () => [bildKarte("rueck", [nummer(1), "Ihr bekommt eine Karte."]), pfeil(), bildKarte("gewuerze", [nummer(2), "Tippt eine Karte an und lest, was sie kann."], "hoch"), pfeil(), bildKarte("gewuerze", [nummer(3), "Tippt auf „Karte legen“."])],
    text: ["Danach ist die andere Karawane dran. Auch dann könnt ihr eure Karten antippen und lesen, das Spiel wartet so lange."] },
  { titel: "Das Zeichen oben links", bild: () => [["schahada", "Frage", "erst antworten"], ["seide", "Ware", "bringt Waren"], ["brunnen", "Hilfe", "schützt oder hilft"], ["duerre", "Angriff", "schadet der anderen Karawane"], ["mekka", "Ort", "bleibt liegen und hilft weiter"]].map(([a, b, c]) => bildKarte(a, [el("b", {}, b), c])),
    text: ["Daran seht ihr, was für eine Karte es ist."] },
  { titel: "Fragen beantworten", bild: () => [bildKarte("abraham"), pfeil(), el("div", { class: "muster" }, el("span", {}, "Antwort"), el("span", { class: "richtig" }, "Richtige Antwort"), el("span", {}, "Antwort")), pfeil(), el("figure", {}, sternchen(1), el("figcaption", {}, el("b", {}, "Wissensstern")))],
    text: ["Nur mit der richtigen Antwort wirkt die Karte.", "Wissenskarten bringen dazu einen Stern, eine neue Karte und ihr dürft gleich noch eine legen. Jeder zweite Stern bringt 1 Ware."] },
  { titel: "Angriffe abwehren", bild: () => [["duerre", "brunnen"], ["sandsturm", "zelt"], ["raeuber", "karawanserei"]].map(([a, b]) => el("div", { class: "paar" }, bildKarte(a, KARTEN[a].name), pfeil(), bildKarte(b, KARTEN[b].name, "sieg"))),
    text: ["Bei Dürre und Sandsturm habt ihr einen Zug Zeit für die passende Hilfe.", "Gegen Räuber muss die Karawanserei schon vorher liegen."] },
  { titel: "Unterwegs passiert etwas", bild: () => [["regen", "Regen", "Zwei Tage lang kein Angriff"], ["sternschnuppen", "Sternschnuppen", "Beide ziehen 1 Karte"], ["fatamorgana", "Fata Morgana", "Beide verlieren 1 Ware"], ["karawane", "Fremde Karawane", `Eine Frage entscheidet, wer ${HANDEL} Waren bekommt`]].map(([a, b, c]) => el("figure", {}, el("span", { class: "ereignis", style: `background-image:url(${tisch.ereignisBild(a)})` }), el("figcaption", {}, el("b", {}, b), c))),
    text: [`Am ${EREIGNISTAGE[0]}. und am ${EREIGNISTAGE[1]}. Tag geschieht etwas, das beide Karawanen angeht.`] },
  { titel: "Booster Packs bekommen", bild: () => [el("figure", {}, el("div", { class: "faecher" }, ["salz", "maria", "seide", "indonesien", "musa"].map(a => el("span", { class: "karte", bild: a }))), el("figcaption", {}, el("b", {}, "5 Karten in jedem Pack"))), el("div", { class: "lohnweg" }, el("p", {}, el("b", {}, "1 Partie"), " = 1 Pack, auch wenn ihr verliert"), el("p", {}, sternchen(S.STERNE_PRO_PACK), " = 1 Pack dazu"), el("div", { class: "stufen" }, ["salz", "seide", "indonesien", "musa"].map(schild)))],
    text: ["Je seltener eine Karte ist, desto stärker ist sie. Karten über den Glauben sind Glaubensschätze und stehen für sich."] },
  { titel: "Euer Deck bauen", bild: () => [el("figure", {}, el("div", { class: "decklein" }, ["schahada", "salat", "zakat", "hadsch", "abraham", "chadidscha", "mekka", "seide", "salz", "kamel", "brunnen", "zelt", "oase", "duerre", "raeuber"].map((a, i) => el("span", { class: "karte" + (i < FRAGEN_MIN ? " drin" : ""), bild: a }))))],
    text: [`Ihr zieht in der Partie nur Karten aus eurem Deck. Es hat ${DECK_GROSS} Karten, mindestens ${FRAGEN_MIN} davon mit einem Fragezeichen.`, "Tippt auf der Reise auf „Deck“. Dort könnt ihr jede Karte antippen, lesen und ins Deck legen. Mit „Vorschlag“ baut das Spiel eines für euch."] }
];
function regeln(danach) {
  const fertig = () => { zu(); if (typeof danach === "function") danach(); };
  const zeigen = i => {
    const s = ANLEITUNG[i], letzte = i === ANLEITUNG.length - 1;
    fenster(el("div", { class: "anleitung" }, el("h1", {}, s.titel), el("div", { class: "bilder b" + (i + 1) }, s.bild()), el("div", { class: "saetze" }, s.text.map(t => el("p", {}, t)))),
      el("div", { class: "reihe blaettern" }, i ? knopf("Zurück", () => zeigen(i - 1), "leise") : knopf("Überspringen", fertig, "leise"),
        el("span", { class: "punkte", role: "img", "aria-label": `Seite ${i + 1} von ${ANLEITUNG.length}` }, ANLEITUNG.map((_, j) => el("i", { class: j === i ? "an" : "" }))),
        knopf(letzte ? (typeof danach === "function" ? "Losziehen" : "Fertig") : "Weiter", letzte ? fertig : () => zeigen(i + 1))));
  };
  zeigen(0);
}

/* ---------- Karten lesen: überall gleich, zuerst die Wirkung, dann auf Wunsch der Hintergrund ---------- */
const nachGruppe = (f) => Object.entries(GRUPPEN).map(([g, name]) => { const l = ALLE.filter(a => KARTEN[a].gruppe === g && f(a)); return l.length ? [el("h2", { class: "gruppe" }, name), el("div", { class: "karten" }, l.map(fachFuer))] : []; }).flat();
let fachFuer = () => null;
const wirkungVon = (art, wer = 0) => wer ? wirkungBei(art, stadt.name) : KARTEN[art].wirkung;

// Knopf „Mehr dazu“ und der Text darunter
function mehrDazu(art, offen = false) {
  const text = el("div", { class: "hintergrund" }, KARTEN[art].album.map(t => el("p", {}, t))), k = el("button", { class: "mehr" });
  const zeigen = an => { text.hidden = !an; k.setAttribute("aria-expanded", String(an)); k.textContent = an ? "Weniger" : "Mehr dazu"; };
  k.onclick = () => { zeigen(text.hidden); if (!text.hidden) text.scrollIntoView({ block: "nearest" }); }; zeigen(offen); return [k, text];
}
const karteInfo = (art, wer = 0, offen = false) => [el("h1", {}, KARTEN[art].name), schild(art), el("p", { class: "wirkung" }, wirkungVon(art, wer)), ...mehrDazu(art, offen)];
function karteLesen(art, { wer = 0, offen = false, dazu = null, knoepfe = [] } = {}) {
  fenster(el("div", { class: "karteiblatt" }, el("div", {}, el("span", { class: "karte", bild: art })), el("div", {}, karteInfo(art, wer, offen), dazu)), el("div", { class: "reihe" }, knoepfe, knopf("Schließen", zu, knoepfe.length ? "leise" : "")));
}
// Mehrere Karten nebeneinander: antippen und lesen. Mit einem Knopftext darf man eine davon wählen.
const schau = (karten, titel, { text, waehlt, abbruch, schluss = "Weiterspielen", wer = 0 } = {}) => new Promise(fertig => {
  let id = null; const unten = el("div", { class: "schautext", "aria-live": "polite" }, el("p", {}, text || "Tippt auf eine Karte und lest, was sie kann."));
  const ja = waehlt && knopf(waehlt, () => { zu(); fertig(id); }); if (ja) ja.disabled = true;
  const reihe = el("div", { class: "wahl" + (karten.length > 8 ? " viele" : "") }, karten.map(k => el("button", { class: "karte", bild: k.art, "aria-pressed": "false", "aria-label": `${KARTEN[k.art].name}. ${wirkungVon(k.art, wer)}`, klick: e => {
    id = k.id; for (const b of reihe.children) b.setAttribute("aria-pressed", String(b === e.currentTarget)); unten.replaceChildren(el("div", { class: "schaukopf" }, el("h2", {}, KARTEN[k.art].name), schild(k.art)), el("p", { class: "wirkung" }, wirkungVon(k.art, wer)), ...mehrDazu(k.art)); if (ja) ja.disabled = false;
  } })));
  fenster(el("h1", {}, titel), reihe, unten, el("div", { class: "reihe" }, ja, waehlt ? abbruch && knopf(abbruch, () => { zu(); fertig(null); }, "leise") : knopf(schluss, () => { zu(); fertig(null); })));
});

function karteiblatt(art, danach) {
  const k = KARTEN[art], da = S.hat(art); S.stand.neu = S.stand.neu.filter(x => x !== art); S.sichern();
  const kann = !da && S.ueberzaehlig() >= S.tauschPreis(art), sammlung = SAMMLUNGEN.filter(s => s.karten.includes(art)).map(s => s.name);
  fenster(el("div", { class: "karteiblatt" }, el("div", {}, el("span", { class: "karte", bild: da ? art : "rueck" })),
    el("div", {}, el("h1", {}, k.name), schild(art), el("p", { class: "wirkung" }, k.wirkung),
      da ? k.album.map(t => el("p", {}, t)) : el("p", {}, "Diese Karte habt ihr noch nicht. Ihr findet sie in einem Booster Pack."),
      sammlung.length ? el("p", {}, `Sammlung: ${sammlung.join(", ")}`) : null)),
  el("div", { class: "reihe" }, kann ? knopf(`Für ${S.tauschPreis(art)} doppelte eintauschen`, () => { S.tauschen(art); karteiblatt(art, danach); }) : null, knopf("Schließen", () => { zu(); danach(); }, kann ? "leise" : "")));
}

function albumSeite() {
  const oben = $("blatt").querySelector(".rollt")?.dataset.art === "album" ? $("blatt").querySelector(".rollt").scrollTop : 0, doppelt = S.ueberzaehlig();
  fachFuer = a => { const n = S.hat(a); return el("button", { class: "fach" + (n ? "" : " fehlt"), "aria-label": KARTEN[a].name + (n ? "" : ", fehlt noch"), klick: () => karteiblatt(a, albumSeite) }, el("span", { class: "karte", bild: n ? a : "rueck" }), n > 1 ? el("span", { class: "zahl" }, `${n}×`) : null, S.stand.neu.includes(a) ? el("span", { class: "neu" }, "neu") : null, n ? null : el("small", {}, KARTEN[a].name, schild(a))); };
  const rollt = el("div", { class: "rollt", "data-art": "album" },
    el("p", { class: "reise-text" }, S.gesammelt() === ALLE.length ? "Alle 99 Karten gefunden! So viele, wie Gott nach islamischer Überlieferung schöne Namen hat." : "99 Karten gibt es. So viele schöne Namen hat Gott nach islamischer Überlieferung."),
    el("p", { class: "reise-text" }, `Tippt auf eine Karte und lest nach, was dahintersteckt. Überzählige Karten zum Tauschen: ${doppelt}. Eine fehlende Karte kostet 4 davon, eine epische 6 und eine legendäre 10.`),
    el("details", { class: "sammelliste" }, el("summary", {}, `Sammlungen: ${SAMMLUNGEN.filter(s => s.karten.every(S.hat)).length} von ${SAMMLUNGEN.length} vollständig`), el("div", { class: "sammlungen" }, SAMMLUNGEN.map(s => { const n = s.karten.filter(S.hat).length; return el("div", { class: n === s.karten.length ? "voll" : "" }, el("b", {}, s.name), n === s.karten.length ? "vollständig" : `${n} von ${s.karten.length} Karten`); }))), el("div", { class: "stufen" }, Object.entries(RAENGE).map(([r, x]) => { const l = ALLE.filter(a => rangVon(a) === r); return el("span", { class: "rang r-" + r }, `${x.name} ${l.filter(S.hat).length} von ${l.length}`); })), nachGruppe(() => true));
  seite(true, el("div", { class: "kopf" }, el("h1", {}, "Album"), knopf("Zurück", reise)), rollt); rollt.scrollTop = oben;
}

/* ---------- Deckbau: oben das Deck, unten die Sammlung. Antippen liest, Knopf oder Ziehen verschiebt. ---------- */
const FILTER = { alle: "Alle", frage: "Fragen", ware: "Waren", hilfe: "Hilfe", angriff: "Angriff", ort: "Orte", frei: "Nicht im Deck" };
let filter = "alle", frueher = [];
const deckText = () => {
  const n = DECK_GROSS - S.stand.deck.length, f = FRAGEN_MIN - S.fragenImDeck();
  if (n > 0) return `Es ${n === 1 ? "fehlt noch 1 Karte" : `fehlen noch ${n} Karten`}${f > 0 ? `, davon mindestens ${f} mit Fragezeichen` : ""}.`;
  return f > 0 ? `Tauscht noch ${f === 1 ? "1 Karte" : `${f} Karten`} gegen welche mit Fragezeichen.` : "Euer Deck ist fertig.";
};
function deckAendern(tu) { const d = S.stand.deck; frueher.push([...d]); tu(d); S.sichern(); deckSeite(); }
const passtNoch = art => S.imDeck(art) < S.imDeckErlaubt(art);
// gegen: die Karte, die dafür das Deck verlässt
async function insDeck(art, gegen) {
  if (!passtNoch(art)) return; const d = S.stand.deck;
  if (d.length < DECK_GROSS) return deckAendern(d => d.push(art));
  if (!gegen || !d.includes(gegen)) {
    const i = await schau(sortiert(d).map((a, i) => ({ id: i, art: a })), "Das Deck ist voll. Welche Karte soll raus?", { text: `Dafür kommt „${KARTEN[art].name}“ ins Deck. Tippt auf eine Karte und lest, was sie kann.`, waehlt: "Diese Karte tauschen", abbruch: "Abbrechen" });
    if (i === null) return; gegen = sortiert(d)[i];
  }
  deckAendern(d => { d[d.indexOf(gegen)] = art; });
}
const ausDeck = art => { if (S.imDeck(art)) deckAendern(d => d.splice(d.indexOf(art), 1)); };
const sortiert = d => [...d].sort((a, b) => ALLE.indexOf(a) - ALLE.indexOf(b));
function deckKarte(art, vomDeck) {
  const drin = S.imDeck(art), darf = S.imDeckErlaubt(art);
  const rein = passtNoch(art) && knopf(drin ? "Noch einmal ins Deck legen" : "Ins Deck legen", () => { zu(); insDeck(art); }, vomDeck ? "leise" : ""), raus = drin > 0 && knopf("Aus dem Deck nehmen", () => { zu(); ausDeck(art); }, rein && !vomDeck ? "leise" : "");
  karteLesen(art, { dazu: el("p", { class: "imdeck" }, darf > 1 ? `Im Deck: ${drin} von ${darf}` : drin ? "Diese Karte ist im Deck." : "Diese Karte ist nicht im Deck."), knoepfe: (vomDeck ? [raus, rein] : [rein, raus]).filter(Boolean) });
}

// Karte mit Maus oder Finger ziehen. In der Sammlung hält man den Finger kurz auf der Karte, sonst würde die Liste nicht mehr scrollen.
function zupfbar(b, art, vomDeck) {
  let von = null, geist = null, uhr = 0, still = false;
  const heben = () => { geist = el("span", { class: "karte geist", bild: art }); geist.style.width = `${Math.max(84, b.offsetWidth)}px`; document.body.append(geist); b.classList.add("gehoben"); $("blatt").classList.add("zieht"); schieben(von); };
  const schieben = ([x, y]) => { geist.style.translate = `${x}px ${y}px`; const u = document.elementFromPoint(x, y); $("blatt").querySelector(".deckreihe").classList.toggle("ziel", !vomDeck && !!u?.closest(".deckreihe")); for (const k of $("blatt").querySelectorAll(".deckreihe .unter")) k.classList.remove("unter"); if (!vomDeck && S.stand.deck.length === DECK_GROSS) u?.closest(".deckreihe button")?.classList.add("unter"); };
  const ende = (e, gilt) => {
    clearTimeout(uhr); if (!von) return; const da = geist; von = null; if (!da) return; still = true; setTimeout(() => { still = false; }, 60); geist = null; da.remove(); b.classList.remove("gehoben"); $("blatt").classList.remove("zieht"); $("blatt").querySelector(".deckreihe").classList.remove("ziel"); if (!gilt) return;
    const u = document.elementFromPoint(e.clientX, e.clientY), oben = u?.closest(".deckreihe");
    if (vomDeck && !oben) ausDeck(art); else if (!vomDeck && oben) { if (passtNoch(art)) insDeck(art, u.closest("[data-art]")?.dataset.art); else $("decksatz").textContent = `„${KARTEN[art].name}“ ist schon ${S.imDeckErlaubt(art) > 1 ? "zweimal " : ""}im Deck.`; }
  };
  b.addEventListener("pointerdown", e => { if (e.button || von) return; von = [e.clientX, e.clientY]; if (e.pointerType === "mouse" || vomDeck) b.setPointerCapture(e.pointerId); else uhr = setTimeout(() => { if (von) { heben(); try { b.setPointerCapture(e.pointerId); } catch { /* Finger schon weg */ } } }, 260); });
  b.addEventListener("pointermove", e => {
    if (!von) return; const weit = Math.hypot(e.clientX - von[0], e.clientY - von[1]);
    if (!geist) { if (weit < 9) return; if (e.pointerType !== "mouse" && !vomDeck) { clearTimeout(uhr); von = null; return; } heben(); }
    schieben([e.clientX, e.clientY]);
  });
  b.addEventListener("pointerup", e => ende(e, true)); b.addEventListener("pointercancel", e => ende(e, false));
  b.addEventListener("touchmove", e => { if (geist) e.preventDefault(); }, { passive: false }); b.addEventListener("contextmenu", e => e.preventDefault());
  b.addEventListener("click", () => { if (!still) deckKarte(art, vomDeck); }); return b;
}
function deckSeite() {
  const alt = $("blatt").querySelector(".rollt"), oben = alt?.dataset.art === "deck" ? alt.scrollTop : 0, d = S.stand.deck, gut = S.deckGueltig();
  const karten = ALLE.filter(a => S.hat(a) && (filter === "alle" || (filter === "frei" ? !S.imDeck(a) : ZEICHEN(a) === filter)));
  const reihe = el("div", { class: "deckreihe", role: "group", "aria-label": "Euer Deck" }, sortiert(d).map(a => zupfbar(el("button", { class: "karte", bild: a, "data-art": a, "aria-label": `${KARTEN[a].name}, im Deck. Antippen zum Lesen` }), a, true)), Array.from({ length: DECK_GROSS - d.length }, () => el("span", { class: "leer", "aria-hidden": "true" })));
  const rollt = el("div", { class: "rollt", "data-art": "deck" }, karten.length ? el("div", { class: "karten" }, karten.map(a => { const n = S.imDeck(a), darf = S.imDeckErlaubt(a); return zupfbar(el("button", { class: "fach" + (n ? " drin" : ""), "aria-label": `${KARTEN[a].name}, ${n ? `${n} von ${darf} im Deck` : "nicht im Deck"}. Antippen zum Lesen` }, el("span", { class: "karte", bild: a }), n || darf > 1 ? el("span", { class: "zahl" }, darf > 1 ? `${n} von ${darf}` : "im Deck") : null), a, false); })) : el("p", {}, "Hier ist gerade keine Karte."));
  const f = S.fragenImDeck();
  seite(true, el("div", { class: "kopf" }, el("h1", {}, "Euer Deck"), frueher.length ? knopf("Rückgängig", () => { S.stand.deck = frueher.pop(); S.sichern(); deckSeite(); }, "leise") : null, knopf("Vorschlag", () => { frueher.push([...d]); S.deckVorschlag(); deckSeite(); }, "leise"), knopf("Fertig", () => { frueher = []; reise(); })),
    el("div", { class: "deckoben" }, reihe, el("div", { class: "deckstand" }, el("b", { class: d.length < DECK_GROSS ? "fehlt" : "" }, `${d.length} von ${DECK_GROSS} Karten`), el("b", { class: f < FRAGEN_MIN ? "fehlt" : "" }, `${f} mit Fragezeichen, nötig sind ${FRAGEN_MIN}`), el("span", { id: "decksatz", class: gut ? "gut" : "", role: "status" }, deckText()))),
    el("div", { class: "filter", role: "group", "aria-label": "Sammlung filtern" }, Object.entries(FILTER).map(([k, t]) => el("button", { "aria-pressed": String(filter === k), klick: () => { filter = k; $("blatt").querySelector(".rollt").scrollTop = 0; deckSeite(); } }, t)), el("span", {}, "Antippen zum Lesen, ziehen zum Verschieben")), rollt);
  rollt.scrollTop = oben;
}

/* ---------- Booster Packs ---------- */
let packLauf = 0, auf = null;
// „Später öffnen“ steht klein am Rand, damit man es beim Tippen nicht trifft
const spaeter = an => { $("pack-spaeter").hidden = !an; };
const packKnoepfe = (...k) => { spaeter(false); $("pack-knoepfe").replaceChildren(...k.filter(Boolean)); }, sage = t => { $("pack-text").textContent = t; };
const verlassen = tu => () => { packLauf++; auf = null; $("packen").hidden = true; tisch.normal(); tu(); };

async function packSeite() {
  const nr = ++packLauf; st = null; auf = null; $("pack-text").className = ""; tisch.normal(); $("seite").hidden = $("partie").hidden = true; $("packen").hidden = false; tisch.neu([0, 0]);
  sage("Eine Karawane bringt euch ein Bündel."); packKnoepfe(); spaeter(true); await tisch.pack.bringen(S.stand.packs); if (nr !== packLauf) return; tisch.normal();
  sage("Tippt auf das Bündel und löst den ersten Knoten."); packKnoepfe(knopf("Knoten lösen", knotenLoesen)); spaeter(true);
}
async function knotenLoesen() {
  const nr = packLauf; if (tisch.pack.phase !== "zu" || auf) return; const offen = await tisch.pack.loesen(); if (nr !== packLauf) return;
  if (!offen) return sage(tisch.pack.knoten() === 1 ? "Noch ein Knoten!" : "Jetzt noch das goldene Siegel!");
  const p = S.packOeffnen(); auf = { ...p, offen: new Set(), warten: [], laeuft: false }; sage(""); packKnoepfe(); await tisch.pack.oeffnen(p.karten); if (nr !== packLauf) return; tisch.normal();
  sage("Tippt auf eine Karte und deckt sie auf."); packKnoepfe(knopf("Alle aufdecken", () => { packKnoepfe(); p.karten.forEach((_, i) => aufdecken(i)); }, "leise"));
}
// Schnelles Tippen geht nicht verloren: Die Karten kommen der Reihe nach dran
async function aufdecken(i) {
  if (!auf || auf.offen.has(i)) return; auf.offen.add(i); auf.warten.push(i); if (auf.laeuft) return; const nr = packLauf; auf.laeuft = true;
  while (auf?.warten.length) {
    const j = auf.warten.shift(), { art, neu } = auf.karten[j]; tisch.normal(); const edel = ["episch", "legendaer"].includes(rangVon(art)); sage(edel ? "Was ist das?" : ""); $("pack-text").className = "";
    const zeigen = () => { sage(`${stufe(art)}${edel ? "!" : ":"} ${KARTEN[art].name}${neu ? "" : S.hat(art) <= DOPPELT(art) ? ", jetzt zweimal" : ", doppelt"}`); $("pack-text").className = "r-" + rangVon(art); };
    await tisch.pack.aufdecken(j, zeigen); if (nr !== packLauf) return;
  }
  auf.laeuft = false; tisch.normal(); $("pack-text").className = ""; if (auf.offen.size < auf.karten.length) return;
  auf.fertig.length ? sage(`Sammlung vollständig: ${auf.fertig.map(f => f.name).join(", ")}. Dafür bekommt ihr ein weiteres Pack.`) : sage(`Ihr habt jetzt ${S.gesammelt()} von ${ALLE.length} Figuren. Tippt auf eine und lest nach.`);
  auf.alle = true; packKnoepfe(S.stand.packs ? knopf(`Nächstes Pack (${S.stand.packs})`, packSeite) : null, knopf("Ins Album", verlassen(() => { tisch.neu([6, 6]); albumSeite(); }), "leise"), knopf("Weiterreisen", verlassen(reise), S.stand.packs ? "leise" : ""));
}
function packTippen(e) {
  const r = $("leinwand").getBoundingClientRect(), z = tisch.pack.unter((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  if (z?.ballen) return knotenLoesen(); if (auf?.alle) { if (z) karteiblatt(auf.karten[z.karte].art, () => {}); return; }
  if (z && tisch.pack.phase === "offen" && !auf.offen.has(z.karte)) return aufdecken(z.karte); tisch.schnell();
}

/* ---------- Partie: Anzeige ---------- */
const melde = t => { $("meldung").textContent = t; };
const wn = n => n === 1 ? "1 Ware" : `${n} Waren`, kn = n => n === 1 ? "1 Karte" : `${n} Karten`;
const DURCH = { karawanserei: "Die Karawanserei hält die Räuber ab.", schutz: "Der Schutz wirkt. Nichts passiert.", medina: "Medina schützt die Karawane. Nichts passiert." };
const SATZ = {
  karte: (e, G) => e.wer ? `${G} legt: ${KARTEN[e.art].name}` : `Ihr legt: ${KARTEN[e.art].name}`,
  verfehlt: () => "Diesmal wirkt die Karte nicht.",
  ziehen: (e, G) => e.wer ? `${G} zieht ${kn(e.zahl)}.` : `Ihr zieht ${kn(e.zahl)}.`,
  waren: (e, G) => e.wer ? `${G} ${e.zahl > 0 ? "bekommt" : "gibt"} ${wn(Math.abs(e.zahl))}${e.zahl > 0 ? " dazu" : " ab"}.` : `Ihr ${e.zahl > 0 ? "bekommt" : "gebt"} ${wn(Math.abs(e.zahl))}${e.zahl > 0 ? " dazu" : " ab"}.`,
  wetter: (e, G) => e.art === "duerre" ? (e.wer ? `Dürre über ${G}! Der Boden reißt auf.` : "Dürre über eurem Lager! Brunnen, Oase, Josef oder Noah helfen.") : (e.wer ? `Sandsturm über ${G}!` : "Sandsturm über eurem Lager! Sternkundiger, Zelt, Kompass oder Noah helfen."),
  konter: (e, G) => (e.wer ? `${G} weiß sich zu helfen. ` : "Gerettet! ") + (e.gegen === "duerre" ? "Die Dürre ist vorbei." : "Der Sturm legt sich."),
  quelle: (e, G) => e.wer ? `Bei ${G} wird es grün.` : "Um euren Brunnen wird es grün.",
  sicht: (e, G) => e.wer ? `${G} kennt jetzt eure Karten.` : `Klare Sicht: Ihr seht die Karten von ${G}.`,
  treffer: (e, G) => e.wer ? `${G} verliert ${wn(e.waren)}${e.karte ? " und 1 Karte" : ""}.` : `Ihr verliert ${wn(e.waren)}${e.karte ? ` und die Karte ${KARTEN[e.karte.art].name}` : ""}.`,
  raub: (e, G) => e.wer ? `Räuber! ${G} nimmt euch ${wn(e.zahl)} weg.` : `Eure Räuber nehmen ${G} ${wn(e.zahl)} weg.`,
  abgewehrt: e => DURCH[e.durch], schutz: (e, G) => e.wer ? `${G} ist vor dem nächsten Angriff geschützt.` : "Ihr seid vor dem nächsten Angriff geschützt.",
  serai: (e, G) => e.wer ? `${G} zieht in eine Karawanserei.` : "Ihr zieht in eine Karawanserei.",
  ort: (e, G) => e.wer ? `${G} macht Halt in ${KARTEN[e.art].name}.` : `Ihr macht Halt in ${KARTEN[e.art].name}.`,
  stern: () => "Richtig! Ihr bekommt einen Wissensstern.", neuanfang: (e, G) => e.wer ? `${G} beginnt mit neuen Karten.` : "Neuanfang: Ihr habt neue Karten.",
  gesucht: (e, G) => e.wer ? `${G} nimmt sich eine Karte.` : `Ihr nehmt: ${KARTEN[e.karte.art].name}`,
  ruhe: () => "Freitagsgebet: Der Markt ruht. Niemand bekommt oder verliert Waren.", ruht: () => "Der Markt ruht. Es bleibt bei den Waren.",
  friede: e => e.kurz ? "Vergebung statt Rache: Niemand darf angreifen." : "Der Vertrag von Medina gilt: Niemand darf angreifen.",
  ortweg: (e, G) => e.wer ? `${KARTEN[e.art].name} wird abgelegt. ${G} hat keinen Ort mehr.` : `${KARTEN[e.art].name} wird abgelegt. Ihr habt keinen Ort mehr.`,
  ereignis: e => ({ regen: "Es regnet in der Wüste! Das trockene Flusstal füllt sich. Zwei Tage lang kommt kein Angriff hinüber.", sternschnuppen: "Eine Nacht voller Sternschnuppen! Beide Karawanen ziehen 1 Karte.", fatamorgana: "Eine Fata Morgana! Die Stadt ist nur eine Spiegelung. Beide machen einen Umweg und verlieren 1 Ware.", karawane: "Eine fremde Karawane zieht vorbei. Sie handelt nur mit einer Seite." })[e.art],
  ebbe: () => "Der Fluss versickert. Das Tal ist wieder trocken.",
  nichts: (e, G) => e.wer ? `${G} kann nichts legen.` : "Ihr könnt gerade nichts legen."
};
function anzeigen() {
  if (!st) return;
  const h = $("hand"), ich = st.seiten[0], du = st.seiten[1]; h.replaceChildren();
  ich.hand.forEach((k, i, alle) => {
    const b = el("button", { class: "karte", bild: k.art, "data-id": k.id, "aria-label": `${KARTEN[k.art].name}. ${KARTEN[k.art].wirkung}`, "aria-pressed": String(k.id === gewaehlt) }); b.style.setProperty("--w", `${(i - (alle.length - 1) / 2) * 2.2}deg`);
    if (ich.wetter && WETTER[ich.wetter].hilft.includes(k.art)) b.classList.add("hilft"); if (!gesperrt && verboten(st, k.art)) b.classList.add("gesperrt");
    ziehbar(b, k.id); h.append(b);
  });
  // Viele Karten rücken zusammen, damit sie neben die Anzeigen passen
  const breit = Math.min(innerHeight * .205, 166) * .7222, platz = innerWidth - (innerHeight <= 640 ? 500 : 390), n = ich.hand.length; h.style.setProperty("--eng", `${n > 1 ? Math.min(0, (platz - n * breit) / (n - 1)) : 0}px`);
  h.classList.toggle("zu", gesperrt);
  const g = $("gegner-hand"); g.disabled = !du.offen; g.classList.toggle("offen", du.offen); g.replaceChildren(...du.hand.map(k => el("span", { bild: du.offen ? k.art : "rueck" }))); g.setAttribute("aria-label", du.offen ? `Karten von ${stadt.name} lesen: ${du.hand.map(k => KARTEN[k.art].name).join(", ")}` : `${stadt.name} hat ${kn(du.hand.length)}`);
  for (const w of [0, 1]) { const s = st.seiten[w]; $("stapel-" + w).textContent = s.stapel.length ? `${kn(s.stapel.length)} im Stapel` : "Stapel leer"; $("zeichen-" + w).textContent = [s.ort && KARTEN[s.ort].name, s.serai && "Karawanserei", s.schutz && "geschützt", !w && ruht(st) && "Markt ruht", !w && frieden(st) && "Frieden", !w && flutet(st) && "Fluss", !w && s.sterne && (s.sterne === 1 ? "1 Wissensstern" : `${s.sterne} Wissenssterne`)].filter(Boolean).join(", "); }
  $("tag").replaceChildren(el("i", { class: "sonne z" + (st.zug + 3) % 4, "aria-hidden": "true" }), `Tag ${st.tag} von ${TAGE}, ${["morgens", "abends", "mittags", "nachts"][(st.zug + 3) % 4]}`); erklaeren();
}
const punkte = (w, n) => { $("waren-" + w).textContent = n; };
function erklaeren() {
  const k = st.seiten[0].hand.find(k => k.id === gewaehlt), frei = !gesperrt; if (!k) gewaehlt = null; $("erklaerung").hidden = !k; $("aufhoeren").hidden = !frei || !st.nochmal;
  if (k) { const v = frei && verboten(st, k.art); $("karten-name").textContent = KARTEN[k.art].name; $("karten-text").textContent = KARTEN[k.art].wirkung; $("karten-sperre").textContent = v || ""; $("legen").textContent = frei ? "Karte legen" : "Weiterspielen"; $("legen").disabled = !!v; }
  halten();
}
// Lesen geht immer, auch wenn die andere Karawane dran ist. Das Spiel wartet so lange.
function waehlen(id) { if (!st || !$("dialog").hidden) return; gewaehlt = gewaehlt === id ? null : id; for (const b of $("hand").children) b.setAttribute("aria-pressed", +b.dataset.id === gewaehlt); erklaeren(); }

// Was die andere Karawane gelegt hat, steht zum Lesen neben der Figur
let gegnerFertig = null, gegnerArt = null;
const gegnerWeg = () => { $("gegnerkarte").hidden = true; gegnerFertig?.(); gegnerFertig = null; };
function gegnerZeigen(art) {
  gegnerArt = art; const t = wirkungVon(art, 1); $("gegner-legt").textContent = `${stadt.name} legt`; $("gegner-karte").textContent = KARTEN[art].name; $("gegner-text").textContent = t; $("gegnerkarte").hidden = false;
  return Promise.race([pause(3000 + t.length * 55), new Promise(f => { gegnerFertig = f; })]);
}

// Antippen wählt aus, nach oben ziehen legt direkt
function ziehbar(b, id) {
  let start = null, gezogen = false;
  b.addEventListener("pointerdown", e => { if (gesperrt) return; start = [e.clientX, e.clientY]; gezogen = false; b.setPointerCapture(e.pointerId); });
  b.addEventListener("pointermove", e => { if (!start) return; const x = e.clientX - start[0], y = e.clientY - start[1]; if (Math.hypot(x, y) > 12) gezogen = true; if (gezogen) { b.classList.add("zieht"); b.style.translate = `${x}px ${y}px`; b.classList.toggle("bereit", y < -110); } });
  const ende = (e, gilt) => { if (!start) return; const y = e.clientY - start[1]; start = null; b.classList.remove("zieht", "bereit"); b.style.translate = ""; if (gilt && gezogen && y < -110) zug(id); };
  b.addEventListener("pointerup", e => ende(e, true)); b.addEventListener("pointercancel", e => ende(e, false));
  b.addEventListener("click", () => { if (gezogen) { gezogen = false; return; } waehlen(id); });
}

/* ---------- Partie: Fragen und Auswahl ---------- */
const mischen = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const frageStellen = (art, nochmal = false, handel = false) => new Promise(fertig => {
  const [frage, richtig, ...falsch] = S.naechsteFrage(art), a = el("div", { class: "antworten" }), nach = el("div", { "aria-live": "polite" });
  const antworten = (b, ja) => {
    if (!ja && nochmal) { nochmal = false; b.disabled = true; b.classList.add("falsch"); nach.replaceChildren(el("p", {}, "Das stimmt nicht. In Kairo dürft ihr noch einmal nachdenken.")); return; }
    nach.replaceChildren();
    for (const x of a.children) { x.disabled = true; x.classList.add(x.textContent === richtig ? "richtig" : x === b ? "falsch" : "blass"); }
    nach.append(el("p", {}, ja ? "Richtig!" : "Das stimmt nicht. Die richtige Antwort ist grün."), ...mehrDazu(art), el("div", { class: "reihe" }, knopf("Weiter", () => { zu(); fertig(ja); }))); nach.querySelector(".knopf").focus({ preventScroll: true }); $("dialog-inhalt").scrollTop = 9999;
  };
  a.append(...mischen([richtig, ...falsch]).map(t => { const b = el("button", {}, t); b.onclick = () => antworten(b, t === richtig); return b; }));
  fenster(el("div", { class: "frage" }, el("span", { class: "karte", bild: art }), el("div", {}, handel ? el("p", { class: "handel" }, `Die Händler stellen euch eine Frage. Ist eure Antwort richtig, bekommt ihr ${HANDEL} Waren. Sonst bekommt sie ${stadt.name}.`) : null, el("h2", {}, frage), a, nach)));
});
const gegnerHand = () => schau(st.seiten[1].hand, `Das hat ${stadt.name} auf der Hand`, { wer: 1, text: "Tippt auf eine Karte und lest, was sie kann. Später könnt ihr oben rechts noch einmal nachsehen." });

/* ---------- Partie: Ablauf ---------- */
async function abspielen(folge, nr) {
  for (const e of folge) {
    if (nr !== lauf) return; if (SATZ[e.typ]) melde(SATZ[e.typ](e, stadt.name));
    if (e.typ === "zug") tisch.tageszeit(["morgen", "abendrot", "mittag", "nachts"][(e.zug - 1) % 4]);
    if (e.typ === "zug" || e.typ === "nochmal" || e.typ === "ende") { anzeigen(); continue; }
    if (e.typ === "karte") { anzeigen(); if (e.wer) { const gelesen = gegnerZeigen(e.art); await tisch.karte(1, e.art, () => gelesen.then(gegnerWeg)); } else await tisch.karte(0, e.art); }
    else if (e.typ === "waren") { punkte(e.wer, e.stand); await tisch.waren(e.wer, e.stand); }
    else if (e.typ === "ereignis") { anzeigen(); await tisch.ereignis(e.art, e.befreit); }
    else if (e.typ === "ebbe") await Promise.all([tisch.ebbe(), pause(1200)]);
    else if (e.typ === "wetter") await tisch.wetter(e.wer, e.art);
    else if (e.typ === "konter") await tisch.konter(e.wer, e.art === "noah" ? (e.gegen === "sandsturm" ? "zelt" : "brunnen") : { josef: "brunnen", kompass: "sternkundiger" }[e.art] || e.art);
    else if (e.typ === "quelle") await tisch.quelle(e.wer);
    else if (e.typ === "treffer") { punkte(e.wer, e.stand); await tisch.treffer(e.wer, e.art, e.stand); anzeigen(); await pause(500); }
    else if (e.typ === "raub") { punkte(0, e.stand[0]); punkte(1, e.stand[1]); await tisch.raub(e.wer, e.stand); }
    else if (e.typ === "abgewehrt") { if (e.art === "raeuber") await tisch.raubAbwehren(e.wer); else await tisch.schutz(e.wer); if (e.durch === "karawanserei") await tisch.abreissen(e.wer); }
    else if (e.typ === "schutz") await tisch.schutz(e.wer);
    else if (e.typ === "ort") await tisch.bauen(e.wer, e.art);
    else if (e.typ === "ortweg") { anzeigen(); await tisch.abreissen(e.wer, "ort"); }
    else if (e.typ === "serai") await tisch.bauen(e.wer, "karawanserei");
    else if (e.typ === "sicht") { await tisch.nacht(null); if (nr !== lauf) return; if (!e.wer && st.seiten[1].hand.length) { anzeigen(); await gegnerHand(); } }
    else { anzeigen(); await pause(e.typ === "ziehen" ? 800 : 1300); }
    if (nr === lauf) anzeigen();
  }
}
async function zug(id) {
  if (gesperrt || !st || st.ende || st.dran !== 0) return;
  const k = st.seiten[0].hand.find(k => k.id === id); if (!k) return; const v = verboten(st, k.art); if (v) { gewaehlt = id; anzeigen(); return; }
  const nr = lauf; gesperrt = true; gewaehlt = null; anzeigen(); let richtig = true, wahl;
  if (hatFrage(k.art)) richtig = await frageStellen(k.art, st.seiten[0].ort === "kairo"); if (nr !== lauf) return;
  if (richtig) { const w = auswahl(st, k.art); if (w?.length) wahl = await schau(w, k.art === "battuta" ? "Wohin reist ihr?" : k.art === "speiseregeln" ? "Welche Handelsware nehmt ihr auf die Hand?" : k.art === "imam" ? "Welche Wissenskarte nehmt ihr auf die Hand?" : k.art === "hadsch" ? "Welchen Ort nehmt ihr auf die Hand?" : "Welche Karte nehmt ihr auf die Hand?", { waehlt: k.art === "battuta" ? "Dorthin reisen" : "Diese Karte nehmen" }); } if (nr !== lauf) return;
  await abspielen(legen(st, id, { richtig, wahl }), nr); await weiter(nr);
}
async function weiter(nr) {
  // läuft, bis das Team wieder selbst legen darf oder die Partie vorbei ist
  while (nr === lauf && !st.ende) {
    if (!st.nochmal) {
      let f = beginnen(st); await abspielen(f, nr); if (nr !== lauf) return;
      if (st.handel) {
        const bekannt = ALLE.filter(a => S.hat(a) && KARTEN[a].fragen), ja = await frageStellen(bekannt[Math.floor(Math.random() * bekannt.length)], false, true); if (nr !== lauf) return;
        f = handeln(st, ja); await abspielen(f, nr); if (nr !== lauf) return;
      }
      if (f.some(e => e.typ === "nichts")) continue;
    }
    if (st.dran === 0) break;
    await pause(300); if (nr !== lauf) return; const z = computerZug(st, stadt.koennen); await abspielen(legen(st, z.id, z), nr);
  }
  if (nr !== lauf) return; tisch.normal(); if (st.ende) return schluss();
  gesperrt = false; anzeigen(); const w = st.seiten[0].wetter;
  melde(st.nochmal === "ware" ? "Legt noch eine Handelsware." : st.nochmal ? "Ihr dürft noch eine Karte legen." : w ? (w === "duerre" ? "Dürre! Habt ihr Brunnen, Oase, Josef oder Noah?" : "Sandsturm! Habt ihr Sternkundigen, Zelt, Kompass oder Noah?") : st.tag === TAGE ? "Der letzte Tag. Legt eine Karte." : "Ihr seid dran. Legt eine Karte.");
}
async function losziehen(x) {
  if (!S.deckGueltig()) return fenster(el("h1", {}, S.deckVoll() ? "Eurem Deck fehlen Fragen." : "Euer Deck ist noch nicht voll."), el("p", {}, `Ihr braucht ${DECK_GROSS} Karten, darunter mindestens ${FRAGEN_MIN} mit einem Fragezeichen.`), el("div", { class: "reihe" }, knopf("Zum Deck", () => { zu(); deckSeite(); })));
  if (!S.stand.erklaert) { S.stand.erklaert = true; S.sichern(); regeln(() => losziehen(x)); return; }
  const nr = ++lauf; stadt = x; gewaehlt = null; gesperrt = true; gegnerWeg(); st = neuesSpiel(S.stand.deck, x.deck, { waren: [START_WAREN, x.waren] });
  $("seite").hidden = true; $("partie").hidden = false; $("gegner-name").textContent = x.name; punkte(0, START_WAREN); punkte(1, x.waren); tisch.normal(); tisch.neu([START_WAREN, x.waren]); anzeigen();
  melde(st.dran ? `${x.name} fängt an.` : "Ihr fangt an."); await pause(900); if (nr === lauf) await weiter(nr);
}
function schluss() {
  const [a, b] = st.seiten, l = S.belohnen(stadt.id, st), i = STAEDTE.indexOf(stadt), neue = l.gewonnen && STAEDTE[i + 1];
  melde(""); anzeigen();
  const ziele = ["gewonnen", "mit mindestens 3 Waren Vorsprung", "mindestens zwei Fragen beantwortet und keine falsch"];
  seite(false, el("h1", {}, st.sieger === 0 ? "Eure Karawane gewinnt!" : st.sieger === 1 ? `${stadt.name} gewinnt.` : "Unentschieden!"), el("p", {}, `Ihr habt ${wn(a.waren)}, ${stadt.name} hat ${wn(b.waren)}.`),
    el("ul", { class: "lohn" }, ziele.map((t, j) => el("li", { class: l.siegel[j] ? "an" : "" }, siegelBild([l.siegel[j]]), t))),
    el("p", {}, l.extra ? `Ihr bekommt ${1 + l.extra} Booster Packs, davon ${l.extra} für eure Wissenssterne.` : `Ihr bekommt 1 Booster Pack. Wissenssterne: ${S.stand.sterne} von ${S.STERNE_PRO_PACK}.`), neue ? el("p", {}, `Der Weg nach ${neue.name} ist offen.`) : null,
    el("div", { class: "reihe" , style: "justify-content:center;margin-top:18px" }, knopf("Pack öffnen", packSeite), knopf("Zur Reise", reise, "leise")));
}

/* ---------- Start ---------- */
async function start() {
  if (!frei()) return $("blatt").replaceChildren(el("h1", {}, "Karawane & Basar"), el("p", {}, "Dieses Bonusspiel ist noch zu. Löst zuerst in der Moschee das Geheimnis des achtzackigen Sterns."), el("div", { class: "reihe" }, knopf("Zur Moschee", zurMoschee)));
  const voll = vollbildKnopf(); if (voll) $("spielknoepfe").append(voll);
  await Promise.all([document.fonts.load("400 20px Philosopher"), document.fonts.load("700 20px Philosopher")]).catch(() => {});
  try {
    const { tischBauen } = window.PAKET ? PAKET.modul("karawane/spieltisch.js") : await import("./spieltisch.js"), messen = new URLSearchParams(location.search).has("leistung"); $("leistung").hidden = !messen;
    tisch = await tischBauen($("leinwand"), {
      melde(t, wie) { $("lade-text").textContent = t; $("lade-balken").style.width = `${wie * 100}%`; },
      beiVerlust() { $("fehler").hidden = false; },
      zeigeLeistung(fps, dichte, dreiecke, spar) { if (messen) $("leistung").textContent = `${Math.round(fps)} Bilder pro Sekunde, Schärfe ${dichte}, ${Math.round(dreiecke / 1000)} Tsd. Dreiecke, Sparstufe ${spar}`; }
    });
    for (const a of [...ALLE, "rueck"]) bilder[a] = tisch.kartenBild(a);
  } catch (e) { console.error(e); $("fehler").hidden = false; return; }
  S.laden(); $("legen").onclick = () => { if (gewaehlt === null) return; if (gesperrt) waehlen(gewaehlt); else zug(gewaehlt); };
  $("karten-mehr").onclick = () => { const k = st?.seiten[0].hand.find(k => k.id === gewaehlt); if (k) karteLesen(k.art, { offen: true }); };
  $("gegner-weiter").onclick = gegnerWeg; $("pack-spaeter").onclick = verlassen(reise); $("gegner-mehr").onclick = () => karteLesen(gegnerArt, { wer: 1, offen: true });
  $("gegner-hand").onclick = () => { if (st?.seiten[1].offen && st.seiten[1].hand.length) gegnerHand(); };
  $("aufhoeren").onclick = async () => { if (gesperrt || !st?.nochmal) return; const nr = lauf; gesperrt = true; gewaehlt = null; await abspielen(verzichten(st), nr); await weiter(nr); };
  $("aufgeben").onclick = () => { fenster(el("h1", {}, "Partie verlassen?"), el("p", {}, "Für eine abgebrochene Partie gibt es kein Booster Pack."), el("div", { class: "reihe" }, knopf("Weiterspielen", zu), knopf("Verlassen", () => { zu(); reise(); }, "leise"))); };
  $("leinwand").addEventListener("pointerdown", e => { if (!$("packen").hidden) return packTippen(e); if (!st) return; if (gewaehlt !== null) return waehlen(gewaehlt);
    const r = $("leinwand").getBoundingClientRect(), k = tisch.unter((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); if (k) karteLesen(k.art, { wer: k.wer }); });
  addEventListener("resize", () => { if (st && !$("partie").hidden) anzeigen(); });
  window.karawane = { aufdecken, knotenLoesen, stand: () => st, S, tisch, bereit: () => !gesperrt, legen: zug, waehlen, deckSeite, karteLesen, reise, losziehen, STAEDTE, KARTEN };
  reise();
}
$("neu-laden").onclick = () => location.reload();
start();

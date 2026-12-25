// Regeln ohne Bild. Seite 0 = das Team, Seite 1 = die andere Karawane (Computer).
// Jede Funktion ändert den Stand und gibt zurück, was der Reihe nach passiert ist.
import { KARTEN } from "./karten.js";

const HAND = 5, HAND_MAX = 8, TAGE = 10;
export { HAND, HAND_MAX, TAGE };
export const WETTER = { duerre: { waren: 2, hilft: ["brunnen", "oase", "noah"] }, sandsturm: { waren: 1, karte: true, hilft: ["sternkundiger", "zelt", "noah"] } };

const mischen = (a, z) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(z() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export function neuesSpiel(deck0, deck1, { waren = [8, 8], zufall = Math.random } = {}) {
  let nr = 0;
  const seite = (deck, w) => { const stapel = mischen(deck.map(art => ({ id: ++nr, art })), zufall); return { waren: w, stapel, hand: stapel.splice(0, HAND), ort: null, serai: false, schutz: false, medina: false, wetter: null, offen: false, sterne: 0, richtig: 0, falsch: 0, gehandelt: [] }; };
  return { seiten: [seite(deck0, waren[0]), seite(deck1, waren[1])], dran: zufall() < .5 ? 0 : 1, nochmal: null, zug: 0, tag: 1, ende: false, sieger: null, zufall };
}

/* ---------- Bausteine ---------- */
function nehmen(st, wer, zahl, folge, durchKarte = true) {
  const s = st.seiten[wer]; let n = 0;
  while (n < zahl && s.stapel.length && s.hand.length < HAND_MAX) { s.hand.push(s.stapel.shift()); n++; }
  if (n) folge.push({ typ: "ziehen", wer, zahl: n });
  return n && durchKarte;
}
// Jerusalem: Wer durch eine Karte zieht, lässt auch die anderen ziehen
function ziehen(st, wer, zahl, folge) {
  if (nehmen(st, wer, zahl, folge) && st.seiten.some(s => s.ort === "jerusalem") && !st.beide) nehmen(st, 1 - wer, 1, folge);
}
function waren(st, wer, zahl, folge) {
  const s = st.seiten[wer], n = Math.max(-s.waren, zahl); if (!n) return 0;
  s.waren += n; folge.push({ typ: "waren", wer, zahl: n, stand: s.waren }); return n;
}
function abgewehrt(st, ziel, art, folge) {
  const s = st.seiten[ziel]; let durch = null;
  if (art === "raeuber" && s.serai) { s.serai = false; durch = "karawanserei"; }
  else if (s.schutz) { s.schutz = false; durch = "schutz"; }
  else if (s.ort === "medina" && !s.medina) { s.medina = true; durch = "medina"; }
  if (durch) folge.push({ typ: "abgewehrt", wer: ziel, art, durch });
  return !!durch;
}
function treffer(st, wer, folge) {
  const s = st.seiten[wer], art = s.wetter, w = WETTER[art]; s.wetter = null;
  const weg = Math.min(s.waren, w.waren); s.waren -= weg;
  const karte = w.karte && s.hand.length ? s.hand.splice(Math.floor(st.zufall() * s.hand.length), 1)[0] : null;
  folge.push({ typ: "treffer", wer, art, waren: weg, karte, stand: s.waren });
}

/* ---------- Was darf man legen? ---------- */
export const hatFrage = art => !!(KARTEN[art].wissen || KARTEN[art].frage);
export function verboten(st, art) {
  if (st.nochmal === "ware" && !KARTEN[art].ware) return "Nach dem Kamel dürft ihr nur eine Handelsware legen.";
  if (KARTEN[art].wetter && st.seiten[1 - st.dran].wetter) return "Über der anderen Karawane tobt schon ein Wetter.";
  return null;
}
export const legbar = st => st.seiten[st.dran].hand.filter(k => !verboten(st, k.art));
// Karten, unter denen man beim Legen wählen darf
export function auswahl(st, art) {
  const s = st.seiten[st.dran];
  if (art === "hadsch" || art === "battuta") return s.stapel.filter(k => KARTEN[k.art].ort);
  if (art === "chwarizmi") return s.stapel.slice(0, 3);
  return null;
}

/* ---------- Wirkungen ---------- */
const TUN = {
  zakat(st, wer, f) { if (st.seiten[1 - wer].waren < st.seiten[wer].waren) { waren(st, wer, -1, f); waren(st, 1 - wer, 1, f); } stern(st, wer, f); },
  hadsch(st, wer, f, wahl) { suchen(st, wer, f, wahl); stern(st, wer, f); },
  moschee(st, wer, f) { st.beide = true; ziehen(st, wer, 1, f); ziehen(st, 1 - wer, 1, f); st.beide = false; },
  iftar(st, wer, f) { waren(st, wer, 1, f); waren(st, 1 - wer, 1, f); },
  zuckerfest(st, wer, f) { st.beide = true; ziehen(st, wer, 2, f); ziehen(st, 1 - wer, 1, f); st.beide = false; },
  chadidscha(st, wer, f) { waren(st, wer, 1, f); },
  abessinien(st, wer, f) { schuetzen(st, wer, f); },
  hidschra(st, wer, f) { const s = st.seiten[wer], n = s.hand.length; s.stapel.push(...s.hand.splice(0)); mischen(s.stapel, st.zufall); s.hand.push(...s.stapel.splice(0, n)); f.push({ typ: "neuanfang", wer }); st.nochmal = "alles"; },
  kalif(st, wer, f) { ziehen(st, wer, 1, f); st.nochmal = "alles"; },
  indonesien(st, wer, f) { waren(st, wer, 2, f); ziehen(st, wer, 1, f); },
  opferfest(st, wer, f) { waren(st, wer, 2, f); waren(st, 1 - wer, 1, f); },
  noah(st, wer, f) { if (!helfen(st, wer, "noah", f)) schuetzen(st, wer, f); },
  mose(st, wer, f) { ziehen(st, wer, 2, f); },
  kirche(st, wer, f) { waren(st, wer, 1, f); waren(st, 1 - wer, 1, f); ziehen(st, wer, 1, f); },
  sternkundiger(st, wer, f) { if (!helfen(st, wer, "sternkundiger", f)) { st.seiten[1 - wer].offen = true; f.push({ typ: "sicht", wer }); } },
  zelt(st, wer, f) { if (!helfen(st, wer, "zelt", f)) schuetzen(st, wer, f); },
  brunnen(st, wer, f) { if (!helfen(st, wer, "brunnen", f)) { f.push({ typ: "quelle", wer }); waren(st, wer, 1, f); } },
  oase(st, wer, f) { if (!helfen(st, wer, "oase", f)) ziehen(st, wer, 1, f); },
  chwarizmi(st, wer, f, wahl) { suchen(st, wer, f, wahl, 3); waren(st, wer, 2, f); st.nochmal = "alles"; },
  battuta(st, wer, f, wahl) {
    const s = st.seiten[wer], i = Math.max(s.stapel.findIndex(k => k.id === wahl), s.stapel.findIndex(k => KARTEN[k.art].ort));
    if (i < 0) { ziehen(st, wer, 1, f); waren(st, wer, 2, f); return; }
    const k = s.stapel.splice(s.stapel.findIndex(k => k.id === wahl) >= 0 ? s.stapel.findIndex(k => k.id === wahl) : i, 1)[0]; mischen(s.stapel, st.zufall); ansiedeln(st, wer, k.art, f); waren(st, wer, 2, f);
  },
  musa(st, wer, f) { waren(st, wer, 4, f); waren(st, 1 - wer, 1, f); },
  raeuber(st, wer, f) { if (abgewehrt(st, 1 - wer, "raeuber", f)) return; const d = st.seiten[1 - wer], s = st.seiten[wer]; if (d.waren) { d.waren--; s.waren++; f.push({ typ: "raub", wer, stand: st.seiten.map(x => x.waren) }); } },
  kamel(st, wer, f) { if (st.seiten[wer].hand.some(k => KARTEN[k.art].ware)) st.nochmal = "ware"; else ziehen(st, wer, 1, f); },
  karawanserei(st, wer, f) { st.seiten[wer].serai = true; f.push({ typ: "serai", wer }); waren(st, wer, 1, f); ziehen(st, wer, 1, f); },
  gewuerze(st, wer, f) { waren(st, wer, st.seiten[wer].ort ? 2 : 1, f); },
  seide(st, wer, f) { waren(st, wer, 2, f); },
  papier(st, wer, f) { waren(st, wer, 1, f); st.nochmal = "alles"; },
  salz(st, wer, f) { waren(st, wer, st.seiten[wer].waren < st.seiten[1 - wer].waren ? 2 : 1, f); }
};
// Wissen spricht sich herum: Jeder zweite Stern bringt 1 Ware
function stern(st, wer, f) { const n = ++st.seiten[wer].sterne; f.push({ typ: "stern", wer }); if (n % 2 === 0) waren(st, wer, 1, f); }
function schuetzen(st, wer, f) { st.seiten[wer].schutz = true; f.push({ typ: "schutz", wer }); }
function ansiedeln(st, wer, art, f) { const s = st.seiten[wer], alt = s.ort; s.ort = art; f.push({ typ: "ort", wer, art, alt }); }
function helfen(st, wer, art, f) {
  const s = st.seiten[wer]; if (!s.wetter || !WETTER[s.wetter].hilft.includes(art)) return false;
  f.push({ typ: "konter", wer, art, gegen: s.wetter }); s.wetter = null; return true;
}
function suchen(st, wer, f, wahl, oben) {
  const s = st.seiten[wer], darf = oben ? s.stapel.slice(0, oben) : s.stapel.filter(k => KARTEN[k.art].ort), k = darf.find(k => k.id === wahl) || darf[0];
  if (!k || s.hand.length >= HAND_MAX) return ziehen(st, wer, 1, f);
  s.stapel.splice(s.stapel.indexOf(k), 1); mischen(s.stapel, st.zufall); s.hand.push(k); f.push({ typ: "gesucht", wer, karte: k });
}

/* ---------- Ein Zug ---------- */
export function beginnen(st) {
  const folge = [{ typ: "zug", wer: st.dran }]; st.nochmal = null; st.zug++; st.tag = Math.ceil(st.zug / 2);
  nehmen(st, st.dran, 1, folge, false);
  if (!legbar(st).length) { folge.push({ typ: "nichts", wer: st.dran }); beenden(st, folge); }
  return folge;
}
// richtig: Antwort auf die Frage der Karte (der Computer bekommt keine)
export function legen(st, id, { richtig = true, wahl } = {}) {
  const wer = st.dran, ich = st.seiten[wer], folge = [], platz = ich.hand.findIndex(k => k.id === id);
  if (st.ende || platz < 0 || verboten(st, ich.hand[platz].art)) return folge;
  const { art } = ich.hand.splice(platz, 1)[0], k = KARTEN[art]; st.nochmal = null;
  folge.push({ typ: "karte", wer, art });
  if (wer === 0 && hatFrage(art)) {
    ich[richtig ? "richtig" : "falsch"]++;
    if (!richtig) { folge.push({ typ: "verfehlt", wer, art }); return beenden(st, folge); }
    if (ich.ort === "mekka") nehmen(st, wer, 1, folge, false);
  }
  // Bagdad, Stadt der Gelehrten: Wissen zahlt sich aus
  if (ich.ort === "bagdad" && hatFrage(art)) waren(st, wer, 1, folge);
  if (k.wissen) { stern(st, wer, folge); ziehen(st, wer, 1, folge); st.nochmal = "alles"; }
  else if (k.ort) { ansiedeln(st, wer, art, folge); st.nochmal = "alles"; }
  else if (k.wetter) { if (!abgewehrt(st, 1 - wer, art, folge)) { st.seiten[1 - wer].wetter = art; folge.push({ typ: "wetter", wer: 1 - wer, art }); } }
  else TUN[art](st, wer, folge, wahl);
  if (k.ware) ich.gehandelt.push(art);
  if (st.seiten.some(s => !s.waren)) return beenden(st, folge);
  if (st.nochmal && legbar(st).length) { folge.push({ typ: "nochmal", wer, art: st.nochmal }); return folge; }
  return beenden(st, folge);
}
// Nach einer Karte, die „noch eine Karte“ erlaubt, darf man auch aufhören
export function verzichten(st) { return st.nochmal ? beenden(st, []) : []; }

function beenden(st, folge) {
  const wer = st.dran; st.nochmal = null;
  if (st.seiten[wer].wetter) treffer(st, wer, folge);
  const [a, b] = st.seiten, leer = s => !s.hand.length && !s.stapel.length, vorbei = st.zug >= TAGE * 2;
  // Wer am letzten Abend noch ein Wetter über dem Lager hat, bekommt es noch zu spüren
  if (vorbei) for (const w of [0, 1]) if (st.seiten[w].wetter) treffer(st, w, folge);
  if (vorbei || !a.waren || !b.waren || (leer(a) && leer(b) && !a.wetter && !b.wetter)) {
    st.ende = true; st.sieger = a.waren === b.waren ? null : a.waren > b.waren ? 0 : 1; folge.push({ typ: "ende" });
  } else st.dran = 1 - wer;
  return folge;
}

/* ---------- Der Computer ---------- */
function wert(st, wer) {
  const s = st.seiten[wer], d = st.seiten[1 - wer], e = x => x.waren + .5 * x.hand.length + .06 * x.stapel.length + (x.schutz ? .8 : 0) + (x.serai ? .5 : 0) + (x.ort ? 1 : 0) - (x.wetter ? (x.wetter === "duerre" ? 1.25 : .95) : 0) + (x.offen ? -.3 : 0);
  return e(s) - e(d) + (st.nochmal && st.dran === wer ? .6 : 0) + (st.ende ? (st.sieger === wer ? 50 : st.sieger === null ? 0 : -50) : 0);
}
const kopie = st => ({ ...st, zufall: st.zufall, seiten: st.seiten.map(s => ({ ...s, hand: [...s.hand], stapel: [...s.stapel], gehandelt: [...s.gehandelt] })) });
export function computerZug(st, koennen = 1) {
  const wer = st.dran; let beste = null, hoch = -1e9;
  for (const k of legbar(st)) {
    const wahl = auswahl(st, k.art)?.[0]?.id, t = kopie(st); legen(t, k.id, { wahl });
    // Hilfskarten nicht verschwenden, solange kein Wetter da ist
    const spar = KARTEN[k.art].gegen && !st.seiten[wer].wetter ? .7 : 0, w = wert(t, wer) - spar + st.zufall() * (.3 + 5 * (1 - koennen));
    if (w > hoch) { hoch = w; beste = { id: k.id, wahl }; }
  }
  return beste;
}

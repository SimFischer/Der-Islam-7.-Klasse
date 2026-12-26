// Regeln ohne Bild. Seite 0 = das Team, Seite 1 = die andere Karawane (Computer).
// Jede Funktion ändert den Stand und gibt zurück, was der Reihe nach passiert ist.
import { KARTEN } from "./karten.js";

const HAND = 5, HAND_MAX = 8, TAGE = 10;
export { HAND, HAND_MAX, TAGE };
// An diesen Tagen geschieht unterwegs etwas, das beide Karawanen gleich trifft
export const EREIGNISTAGE = [4, 7];
export const WETTER = { duerre: { waren: 2, hilft: ["brunnen", "oase", "josef", "noah"] }, sandsturm: { waren: 1, karte: true, hilft: ["sternkundiger", "zelt", "kompass", "noah"] } };

const mischen = (a, z) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(z() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export function neuesSpiel(deck0, deck1, { waren = [8, 8], zufall = Math.random } = {}) {
  let nr = 0;
  const seite = (deck, w) => { const stapel = mischen(deck.map(art => ({ id: ++nr, art })), zufall); return { waren: w, stapel, hand: stapel.splice(0, HAND), ort: null, anfang: w, bonus: 0, gold: false, serai: false, schutz: false, medina: false, wetter: null, offen: false, wach: false, sterne: 0, richtig: 0, falsch: 0, gehandelt: [] }; };
  return { seiten: [seite(deck0, waren[0]), seite(deck1, waren[1])], dran: zufall() < .5 ? 0 : 1, nochmal: null, ruhe: 0, friede: 0, fluss: 0, ereignisse: mischen(["regen", "sternschnuppen", "fatamorgana", "karawane"], zufall), zug: 0, tag: 1, ende: false, sieger: null, zufall };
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
// Freitagsgebet: Bis zum nächsten eigenen Zug bekommt und verliert niemand Waren
export const ruht = st => st.zug < st.ruhe;
export const frieden = st => st.zug < st.friede;
// Nach dem Regen steht das Flusstal unter Wasser: Kein Angriff kommt hinüber
export const flutet = st => st.zug < st.fluss;
function waren(st, wer, zahl, folge) {
  const s = st.seiten[wer], n = Math.max(-s.waren, zahl); if (!n) return 0;
  if (ruht(st)) { if (folge[folge.length - 1]?.typ !== "ruht") folge.push({ typ: "ruht", wer }); return 0; }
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
  const weg = ruht(st) ? 0 : Math.min(s.waren, w.waren); s.waren -= weg;
  const karte = w.karte && s.hand.length ? s.hand.splice(Math.floor(st.zufall() * s.hand.length), 1)[0] : null;
  folge.push({ typ: "treffer", wer, art, waren: weg, karte, stand: s.waren });
}

/* ---------- Was darf man legen? ---------- */
export const hatFrage = art => !!(KARTEN[art].wissen || KARTEN[art].frage);
export function verboten(st, art) {
  if (st.nochmal === "ware" && !KARTEN[art].ware) return "Jetzt dürft ihr nur eine Handelsware legen.";
  if (KARTEN[art].angriff && frieden(st)) return "Es gilt Frieden. Niemand darf angreifen.";
  if (KARTEN[art].angriff && flutet(st)) return "Der Fluss ist zu tief. Kein Angriff kommt hinüber.";
  if (KARTEN[art].wetter && st.seiten[1 - st.dran].wetter) return "Über der anderen Karawane tobt schon ein Wetter.";
  return null;
}
export const legbar = st => st.seiten[st.dran].hand.filter(k => !verboten(st, k.art));
// Karten, unter denen man beim Legen wählen darf
export function auswahl(st, art) {
  const s = st.seiten[st.dran];
  if (art === "hadsch" || art === "battuta") return s.stapel.filter(k => KARTEN[k.art].ort);
  if (art === "imam") return s.stapel.filter(k => KARTEN[k.art].wissen);
  if (art === "gebetsruf") return s.stapel.filter(k => KARTEN[k.art].gruppe === "glaube");
  if (art === "speiseregeln") return s.stapel.filter(k => KARTEN[k.art].ware);
  if (art === "ruschd") return s.stapel.filter(k => KARTEN[k.art].fragen);
  if (art === "kompass" && s.wetter === "sandsturm") return null;
  if (["chwarizmi", "mihrab", "kalligrafie", "kompass"].includes(art)) return s.stapel.slice(0, 3);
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
  mihrab(st, wer, f, wahl) { suchen(st, wer, f, wahl, 3); st.nochmal = "alles"; },
  freitag(st, wer, f) { st.ruhe = st.zug + 2; f.push({ typ: "ruhe", wer }); ziehen(st, wer, 2, f); },
  imam(st, wer, f, wahl) { suchen(st, wer, f, wahl, 0, k => KARTEN[k.art].wissen); st.nochmal = "alles"; },
  vertrag(st, wer, f) { st.friede = st.zug + 4; f.push({ typ: "friede", wer }); ziehen(st, wer, 1, f); },
  eroberungen(st, wer, f) { waren(st, wer, -1, f); waren(st, 1 - wer, -1, f); stern(st, wer, f); },
  kopfsteuer(st, wer, f) { if (st.seiten[wer].waren > 1) waren(st, wer, -1, f); schuetzen(st, wer, f); ziehen(st, wer, 1, f); },
  mongolen(st, wer, f) { for (const w of [0, 1]) ortWeg(st, w, f); ziehen(st, wer, 2, f); },
  ibnsina(st, wer, f) { const s = st.seiten[wer]; waren(st, wer, s.waren < s.anfang ? 2 : 1, f); },
  haitham(st, wer, f) { st.seiten[1 - wer].offen = true; f.push({ typ: "sicht", wer }); waren(st, wer, 1, f); st.nochmal = "alles"; },
  idschliyya(st, wer, f) { const k = st.seiten[wer].stapel.find(k => k.art === "sternkundiger"); if (k) suchen(st, wer, f, k.id, 0, x => x === k); else ziehen(st, wer, 1, f); waren(st, wer, 1, f); },
  fihriyya(st, wer, f) { ziehen(st, wer, 3, f); st.nochmal = "alles"; },
  zoll(st, wer, f) { if (abgewehrt(st, 1 - wer, "zoll", f)) return; waren(st, 1 - wer, st.seiten[1 - wer].waren > st.seiten[wer].waren ? -2 : -1, f); },
  basar(st, wer, f) { waren(st, wer, 1, f); st.beide = true; ziehen(st, wer, 1, f); ziehen(st, 1 - wer, 1, f); st.beide = false; },
  weihrauch(st, wer, f) { waren(st, wer, 1, f); ziehen(st, wer, 1, f); },
  gold(st, wer, f) { waren(st, wer, 3, f); st.seiten[wer].gold = true; },
  raeuber(st, wer, f) { if (abgewehrt(st, 1 - wer, "raeuber", f)) return; const d = st.seiten[1 - wer], s = st.seiten[wer]; if (ruht(st)) { f.push({ typ: "ruht", wer }); return; } if (d.waren) { const n = Math.min(d.waren, d.gold ? 2 : 1); d.gold = false; d.waren -= n; s.waren += n; f.push({ typ: "raub", wer, zahl: n, stand: st.seiten.map(x => x.waren) }); } },
  kamel(st, wer, f) { if (st.seiten[wer].hand.some(k => KARTEN[k.art].ware)) st.nochmal = "ware"; else ziehen(st, wer, 1, f); },
  karawanserei(st, wer, f) { st.seiten[wer].serai = true; f.push({ typ: "serai", wer }); waren(st, wer, 1, f); ziehen(st, wer, 1, f); },
  gewuerze(st, wer, f) { waren(st, wer, st.seiten[wer].ort ? 2 : 1, f); },
  seide(st, wer, f) { waren(st, wer, 2, f); },
  papier(st, wer, f) { waren(st, wer, 1, f); st.nochmal = "alles"; },
  salz(st, wer, f) { waren(st, wer, st.seiten[wer].waren < st.seiten[1 - wer].waren ? 2 : 1, f); },
  gebetsruf(st, wer, f, wahl) { suchen(st, wer, f, wahl, 0, k => KARTEN[k.art].gruppe === "glaube"); st.nochmal = "alles"; },
  speiseregeln(st, wer, f, wahl) { waren(st, wer, 1, f); suchen(st, wer, f, wahl, 0, k => KARTEN[k.art].ware); },
  kalligrafie(st, wer, f, wahl) { suchen(st, wer, f, wahl, 3); waren(st, wer, 1, f); },
  achtstern(st, wer, f) { stern(st, wer, f); waren(st, wer, 1, f); },
  spende(st, wer, f) { if (st.seiten[wer].waren > 1) { waren(st, wer, -1, f); waren(st, 1 - wer, 1, f); } stern(st, wer, f); ziehen(st, wer, 2, f); },
  einzug(st, wer, f) { st.friede = Math.max(st.friede, st.zug + 2); f.push({ typ: "friede", wer, kurz: true }); ziehen(st, wer, 2, f); },
  bilal(st, wer, f) { schuetzen(st, wer, f); ziehen(st, wer, 2, f); },
  alhambra(st, wer, f) { ziehen(st, wer, 2, f); if (st.seiten[wer].ort) waren(st, wer, 1, f); },
  osmanen(st, wer, f) { waren(st, wer, st.seiten[wer].ort ? 3 : 1, f); },
  anwerbung(st, wer, f) { waren(st, wer, 1, f); waren(st, 1 - wer, 1, f); st.nochmal = "alles"; },
  david(st, wer, f) { const klein = st.seiten[wer].waren < st.seiten[1 - wer].waren; waren(st, wer, klein ? 2 : 1, f); if (klein) ziehen(st, wer, 1, f); },
  josef(st, wer, f) { if (!helfen(st, wer, "josef", f)) waren(st, wer, 2, f); },
  offenetuer(st, wer, f) { st.seiten[1 - wer].offen = true; f.push({ typ: "sicht", wer }); st.beide = true; ziehen(st, wer, 1, f); ziehen(st, 1 - wer, 1, f); st.beide = false; st.nochmal = "alles"; },
  dschazari(st, wer, f) { waren(st, wer, 1, f); ziehen(st, wer, 2, f); },
  ruschd(st, wer, f, wahl) { suchen(st, wer, f, wahl, 0, k => KARTEN[k.art].fragen); waren(st, wer, 1, f); },
  biruni(st, wer, f) { waren(st, wer, 1, f); st.seiten[1 - wer].offen = true; f.push({ typ: "sicht", wer }); const n = st.seiten[1 - wer].hand.length - st.seiten[wer].hand.length; if (n > 0) ziehen(st, wer, n, f); },
  datteln(st, wer, f) { waren(st, wer, st.seiten[wer].hand.length <= 3 ? 2 : 1, f); },
  kaffee(st, wer, f) { waren(st, wer, 1, f); st.seiten[wer].wach = true; },
  dhau(st, wer, f) { waren(st, wer, 1, f); if (st.seiten[wer].hand.some(k => KARTEN[k.art].ware)) st.nochmal = "ware"; else ziehen(st, wer, 1, f); },
  kompass(st, wer, f, wahl) { if (!helfen(st, wer, "kompass", f)) suchen(st, wer, f, wahl, 3); }
};
// Wissen spricht sich herum: Jeder zweite Stern bringt 1 Ware
function stern(st, wer, f) { const n = ++st.seiten[wer].sterne; f.push({ typ: "stern", wer }); if (n % 2 === 0) waren(st, wer, 1, f); }
function schuetzen(st, wer, f) { st.seiten[wer].schutz = true; f.push({ typ: "schutz", wer }); }
function ansiedeln(st, wer, art, f) { const s = st.seiten[wer], alt = s.ort; s.ort = art; s.bonus = 0; f.push({ typ: "ort", wer, art, alt }); if (art === "istanbul") ortWeg(st, 1 - wer, f); }
function ortWeg(st, wer, f) { const s = st.seiten[wer], art = s.ort; if (!art) return; s.ort = null; f.push({ typ: "ortweg", wer, art }); }
// Was ein Ort auf jede Handelsware drauflegt
function markt(st, wer, art, f) {
  const s = st.seiten[wer]; let n = 0;
  if (s.ort === "timbuktu") n = 1;
  else if (s.ort === "damaskus" && s.bonus < 2) { n = 1; s.bonus++; }
  else if (s.ort === "samarkand" && (art === "seide" || art === "papier")) n = 2;
  else if (s.ort === "sansibar" && (art === "gewuerze" || art === "datteln")) n = 2;
  if (n) waren(st, wer, n, f);
  if (s.ort === "isfahan") nehmen(st, wer, 1, f, false);
}
function helfen(st, wer, art, f) {
  const s = st.seiten[wer]; if (!s.wetter || !WETTER[s.wetter].hilft.includes(art)) return false;
  f.push({ typ: "konter", wer, art, gegen: s.wetter }); s.wetter = null; return true;
}
function suchen(st, wer, f, wahl, oben, passt = k => KARTEN[k.art].ort) {
  const s = st.seiten[wer], darf = oben ? s.stapel.slice(0, oben) : s.stapel.filter(passt), k = darf.find(k => k.id === wahl) || darf[0];
  if (!k || s.hand.length >= HAND_MAX) return ziehen(st, wer, 1, f);
  s.stapel.splice(s.stapel.indexOf(k), 1); mischen(s.stapel, st.zufall); s.hand.push(k); f.push({ typ: "gesucht", wer, karte: k });
}

/* ---------- Unterwegs: trifft beide Karawanen gleich ---------- */
function unterwegs(st, f) {
  const art = st.ereignisse.shift(), e = { typ: "ereignis", art, befreit: [] }; f.push(e);
  if (art === "regen") { for (const w of [0, 1]) if (st.seiten[w].wetter === "duerre") { st.seiten[w].wetter = null; e.befreit.push(w); } st.fluss = st.zug + 4; }
  else if (art === "sternschnuppen") for (const w of [st.dran, 1 - st.dran]) nehmen(st, w, 1, f, false);
  else if (art === "karawane") st.handel = true;
  else for (const w of [st.dran, 1 - st.dran]) if (st.seiten[w].waren > 1) waren(st, w, -1, f);
}

/* ---------- Ein Zug ---------- */
export function beginnen(st) {
  st.nochmal = null; st.zug++; st.tag = Math.ceil(st.zug / 2); const folge = [{ typ: "zug", wer: st.dran, zug: st.zug }];
  if (st.fluss === st.zug) folge.push({ typ: "ebbe" });
  if (st.zug % 2 && EREIGNISTAGE.includes(st.tag)) unterwegs(st, folge);
  return st.handel ? folge : zugbeginn(st, folge);
}
// Die fremde Karawane handelt nur mit einer Seite: Wer die Frage richtig beantwortet, bekommt 2 Waren, sonst bekommt sie die andere Karawane
export const HANDEL = 2;
export function handeln(st, richtig) { st.handel = false; const folge = []; waren(st, richtig ? 0 : 1, HANDEL, folge); return zugbeginn(st, folge); }
function zugbeginn(st, folge) {
  const ich = st.seiten[st.dran], du = st.seiten[1 - st.dran];
  nehmen(st, st.dran, (ich.ort === "cordoba" && ich.hand.length < 5 ? 2 : 1) + (ich.wach ? 1 : 0), folge, false); ich.wach = false;
  if (ich.ort === "istanbul" && ich.waren < du.waren && ich.bonus < 3 && !ruht(st)) ich.bonus++, waren(st, st.dran, 1, folge);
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
  // Agra: Hier sprachen Menschen verschiedener Religionen miteinander
  if (ich.ort === "agra" && k.gruppe === "gemeinsam") waren(st, wer, 1, folge);
  if (k.wissen) { stern(st, wer, folge); ziehen(st, wer, 1, folge); st.nochmal = "alles"; }
  else if (k.ort) { ansiedeln(st, wer, art, folge); if (art === "isfahan") waren(st, wer, 1, folge); st.nochmal = "alles"; }
  else if (k.wetter) { if (!abgewehrt(st, 1 - wer, art, folge)) { st.seiten[1 - wer].wetter = art; folge.push({ typ: "wetter", wer: 1 - wer, art }); } }
  else TUN[art](st, wer, folge, wahl);
  if (k.ware) { ich.gehandelt.push(art); markt(st, wer, art, folge); }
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
  const s = st.seiten[wer], d = st.seiten[1 - wer], e = x => x.waren + .5 * x.hand.length + .06 * x.stapel.length + (x.schutz ? .8 : 0) + (x.serai ? .5 : 0) + (x.wach ? .5 : 0) + (x.ort ? 1 : 0) - (x.wetter ? (x.wetter === "duerre" ? 1.25 : .95) : 0) + (x.offen ? -.3 : 0);
  return e(s) - e(d) + (st.nochmal && st.dran === wer ? .6 : 0) + (st.ende ? (st.sieger === wer ? 50 : st.sieger === null ? 0 : -50) : 0);
}
const kopie = st => ({ ...st, zufall: st.zufall, seiten: st.seiten.map(s => ({ ...s, hand: [...s.hand], stapel: [...s.stapel], gehandelt: [...s.gehandelt] })), ereignisse: [...st.ereignisse] });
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

// Was ein iPad sich merkt: Karten, Deck, Packs, Siegel. Keine Namen, nichts verlässt das Gerät.
import { KARTEN, DOPPELT, DECK_GROSS, FRAGEN_MIN, START_DECK, SAMMLUNGEN, RAENGE, rangVon } from "./karten.js";

const FACH = "karawane-basar-1", ALLE = Object.keys(KARTEN), START = ALLE.filter(a => KARTEN[a].start);
const PACK_GROSS = 5, SPAETESTENS = 10, STERNE_PRO_PACK = 3;
export { PACK_GROSS, SPAETESTENS, STERNE_PRO_PACK };
const frisch = () => ({ karten: Object.fromEntries(START.map(a => [a, 1])), deck: [...START_DECK], packs: 0, sterne: 0, ohneLegende: 0, siegel: {}, sammlungen: [], neu: [], fragen: {}, erklaert: false });

export let stand = frisch();
export function laden() {
  try {
    const s = JSON.parse(localStorage.getItem(FACH)); if (s && s.karten) stand = { ...frisch(), ...s };
    // Karten, die es nicht mehr gibt, still weglassen
    for (const a in stand.karten) if (!KARTEN[a]) delete stand.karten[a];
    for (const a of START) stand.karten[a] ||= 1;      // später dazugekommene Startkarten
    stand.deck = stand.deck.filter((a, i, d) => KARTEN[a] && d.slice(0, i + 1).filter(x => x === a).length <= imDeckErlaubt(a));
  } catch { stand = frisch(); }
}
export function sichern() { try { localStorage.setItem(FACH, JSON.stringify(stand)); } catch { /* ohne Speicher geht es für diese Sitzung trotzdem */ } }
export function vonVorn() { stand = frisch(); sichern(); }

export const hat = a => stand.karten[a] || 0;
export const imDeckErlaubt = a => Math.min(DOPPELT(a), hat(a));
export const imDeck = a => stand.deck.filter(x => x === a).length;
export const deckVoll = () => stand.deck.length === DECK_GROSS;
export const fragenImDeck = () => stand.deck.filter(a => KARTEN[a].fragen).length;
export const deckGueltig = () => deckVoll() && fragenImDeck() >= FRAGEN_MIN;
export const gesammelt = () => ALLE.filter(hat).length;
// Überzählig ist, was man auch im Deck nicht mehr brauchen kann
export const ueberzaehlig = () => ALLE.reduce((n, a) => n + Math.max(0, hat(a) - DOPPELT(a)), 0);

function bekommen(a) { const neu = !hat(a); stand.karten[a] = hat(a) + 1; if (neu) stand.neu.push(a); return neu; }

// Fünf verschiedene Karten. Zuerst entscheidet die Seltenheit, dann das Los innerhalb der Stufe, fehlende Karten bevorzugt.
// Fest versprochen sind: mindestens eine seltene oder bessere Karte, eine neue, solange von den ersten drei Stufen etwas fehlt,
// und spätestens im zehnten Pack eine legendäre.
const WERTVOLL = ["selten", "episch", "legendaer"];
export function packOeffnen(zufall = Math.random) {
  if (!stand.packs) return null; stand.packs--;
  const pack = [], los = (liste, gewicht) => { let z = zufall() * liste.reduce((s, x) => s + gewicht(x), 0); for (const x of liste) if ((z -= gewicht(x)) < 0) return x; return liste[liste.length - 1]; };
  const ziehe = (stufen, darf = () => true) => {
    const topf = ALLE.filter(a => !pack.includes(a) && stufen.includes(rangVon(a)) && darf(a)), da = stufen.filter(s => topf.some(a => rangVon(a) === s)); if (!da.length) return;
    const stufe = los(da, s => RAENGE[s].chance); pack.push(los(topf.filter(a => rangVon(a) === stufe), a => hat(a) === 0 ? 2.5 : hat(a) < DOPPELT(a) ? 1.5 : 1));
  };
  if (stand.ohneLegende >= SPAETESTENS - 1) ziehe(["legendaer"]); else ziehe(WERTVOLL);
  if (hat(pack[0])) ziehe(["gewoehnlich", "schatz", "selten"], a => !hat(a));
  while (pack.length < PACK_GROSS) ziehe(Object.keys(RAENGE));
  stand.ohneLegende = pack.some(a => rangVon(a) === "legendaer") ? 0 : stand.ohneLegende + 1;
  // Die wertvollste Karte liegt vorn in der Mitte
  pack.sort(() => zufall() - .5).sort((a, b) => RAENGE[rangVon(b)].sterne - RAENGE[rangVon(a)].sterne); [pack[0], pack[1]] = [pack[1], pack[0]];
  const l = pack.map(art => ({ art, neu: bekommen(art) })), fertig = sammlungenPruefen(); sichern(); return { karten: l, fertig };
}
export const tauschPreis = a => RAENGE[rangVon(a)].tausch;
export function tauschen(a) {
  if (hat(a) || ueberzaehlig() < tauschPreis(a)) return null; let n = tauschPreis(a);
  while (n--) { const v = ALLE.filter(x => hat(x) > DOPPELT(x)).sort((x, y) => (hat(y) - DOPPELT(y)) - (hat(x) - DOPPELT(x)))[0]; stand.karten[v]--; }
  bekommen(a); const fertig = sammlungenPruefen(); sichern(); return fertig;
}
function sammlungenPruefen() {
  const neu = SAMMLUNGEN.filter(s => !stand.sammlungen.includes(s.name) && s.karten.every(hat));
  for (const s of neu) { stand.sammlungen.push(s.name); stand.packs++; } return neu;
}

// Nach einer Partie: ein Pack fürs Mitspielen, weitere für Wissenssterne
export function belohnen(stadt, spiel) {
  const [a, b] = spiel.seiten, gewonnen = spiel.sieger === 0;
  const siegel = gewonnen ? [true, a.waren - b.waren >= 3, a.richtig >= 2 && !a.falsch] : [false, false, false], alt = stand.siegel[stadt] || [false, false, false];
  stand.siegel[stadt] = alt.map((x, i) => x || siegel[i]); stand.sterne += a.sterne; const extra = Math.floor(stand.sterne / STERNE_PRO_PACK); stand.sterne %= STERNE_PRO_PACK; stand.packs += 1 + extra; sichern();
  return { siegel, extra, gewonnen };
}
export const siegelZahl = id => (stand.siegel[id] || []).filter(Boolean).length;
// Die Fragen einer Karte wechseln sich ab
export function naechsteFrage(art) { const n = stand.fragen[art] || 0; stand.fragen[art] = n + 1; sichern(); return KARTEN[art].fragen[n % KARTEN[art].fragen.length]; }

// Füllt ein Deck sinnvoll auf: erst Hilfen, Waren und Fragen gemischt
// Reihenfolge aus vielen durchgerechneten Partien. Drei Wissenskarten, insgesamt sechs Karten mit Fragen und höchstens ein Ort sind dabei.
export function deckVorschlag() {
  const gut = ["musa","bagdad","istanbul","gold","battuta","chwarizmi","seide","medina","timbuktu","raeuber","zoll","karawanserei","agra","sansibar","josef","papier","haitham","indonesien","samarkand","damaskus","salz","isfahan","datteln","david","ruschd","gewuerze","basar","brunnen","duerre","ibnsina","weihrauch","osmanen","achtstern","bilal","biruni","dhau","dschazari","kaffee","idschliyya","chadidscha","opferfest","speiseregeln","kalligrafie","oase","noah","zelt","sandsturm","kairo","cordoba","jesus","sunniten","waschung","rabia","koranbuch","abraham","schahada","maria","gott","namen","koran","offenbarung","salat","saum","nacht","schoepfung","gabriel","felsendom","minarett","gebetskette","fastenzeit","fihriyya","freitag","mose","kirche","abessinien","sternkundiger","hadsch","imam","mihrab","vertrag","einzug","alhambra","anwerbung","gebetsruf","kompass","eroberungen","mongolen","moschee","zakat","kalif","zuckerfest","kamel","hidschra","iftar","kopfsteuer","spende","offenetuer","jerusalem","mekka"].filter(hat);
  const d = gut.filter(a => KARTEN[a].wissen).slice(0, 3), zweimal = ["raeuber", "gewuerze", "seide", "salz", "papier", "weihrauch", "gold", "zoll", "datteln", "kaffee"];
  for (const a of gut) if (KARTEN[a].fragen && d.length < FRAGEN_MIN && !d.includes(a)) d.push(a);
  for (const a of gut) {
    if (d.includes(a) || (KARTEN[a].ort && d.some(b => KARTEN[b].ort))) continue;
    d.push(a); if (zweimal.includes(a) && imDeckErlaubt(a) > 1) d.push(a);
  }
  for (const a of gut) if (d.length < DECK_GROSS && !d.includes(a)) d.push(a);
  stand.deck = d.slice(0, DECK_GROSS); sichern();
}

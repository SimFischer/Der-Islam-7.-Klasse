// Regeln der Probe, ohne Bild. Seite 0 = das Team, Seite 1 = die andere Karawane.
export const START_WAREN = 6, HAND = 6;

export const ARTEN = {
  duerre: { name: "Dürre", angriff: true, kosten: 2,
    text: "Trifft die andere Karawane. Ohne Brunnen verliert sie 2 Waren." },
  sandsturm: { name: "Sandsturm", angriff: true, kosten: 1,
    text: "Trifft die andere Karawane. Ohne Sternkundigen verliert sie 1 Ware und 1 Karte." },
  brunnen: { name: "Brunnen", gegen: "duerre",
    text: "Beendet eine Dürre. Ohne Dürre bekommt ihr 1 Ware dazu." },
  sternkundiger: { name: "Sternkundiger", gegen: "sandsturm",
    text: "Beendet einen Sandsturm. Ohne Sturm seht ihr die Karten der anderen." }
};
const NAMEN = Object.keys(ARTEN);

export function neuesSpiel(zufall = Math.random) {
  let nummer = 0;
  const hand = () => {
    const h = [...NAMEN];
    while (h.length < HAND) h.push(NAMEN[Math.floor(zufall() * NAMEN.length)]);
    return h.sort((a, b) => NAMEN.indexOf(a) - NAMEN.indexOf(b)).map(art => ({ id: ++nummer, art }));
  };
  const seite = () => ({ waren: START_WAREN, hand: hand(), wetter: null, offen: false });
  return { seiten: [seite(), seite()], dran: zufall() < .5 ? 0 : 1, ende: false, sieger: null, zufall };
}

function treffer(st, wer, folge) {
  const s = st.seiten[wer], art = s.wetter;
  s.wetter = null;
  const waren = Math.min(s.waren, ARTEN[art].kosten);
  s.waren -= waren;
  let karte = null;
  if (art === "sandsturm" && s.hand.length) karte = s.hand.splice(Math.floor(st.zufall() * s.hand.length), 1)[0];
  folge.push({ typ: "treffer", wer, art, waren, karte });
}

// Legt eine Karte und gibt zurück, was der Reihe nach passiert.
export function legen(st, id) {
  const wer = st.dran, ich = st.seiten[wer], du = st.seiten[1 - wer], folge = [];
  const platz = ich.hand.findIndex(k => k.id === id);
  if (st.ende || platz < 0) return folge;
  const { art } = ich.hand.splice(platz, 1)[0], k = ARTEN[art];
  folge.push({ typ: "karte", wer, art });
  if (k.angriff) { du.wetter = art; folge.push({ typ: "wetter", wer: 1 - wer, art }); }
  else if (ich.wetter === k.gegen) { ich.wetter = null; folge.push({ typ: "konter", wer, art }); }
  else {
    if (art === "brunnen") ich.waren++; else du.offen = true;
    folge.push({ typ: "hilfe", wer, art });
  }
  if (ich.wetter) treffer(st, wer, folge);
  // Wer keine Karten mehr hat, kann sich nicht mehr wehren.
  if (!du.hand.length && du.wetter) treffer(st, 1 - wer, folge);
  if (!ich.waren || !du.waren || (!ich.hand.length && !du.hand.length)) {
    st.ende = true;
    const [a, b] = st.seiten;
    st.sieger = a.waren === b.waren ? null : a.waren > b.waren ? 0 : 1;
    folge.push({ typ: "ende" });
  } else if (du.hand.length) st.dran = 1 - wer;
  return folge;
}

// Der Computer schaut nur dann in fremde Karten, wenn sie aufgedeckt sind.
export function computerZug(st) {
  const ich = st.seiten[st.dran], du = st.seiten[1 - st.dran];
  const hat = art => du.hand.some(k => k.art === art);
  let beste = null, wert = -99;
  for (const k of ich.hand) {
    const a = ARTEN[k.art];
    let w = st.zufall() * 1.2;
    if (a.angriff) {
      w += k.art === "duerre" ? 2 : 1.8;
      if (du.offen) w += hat(k.art === "duerre" ? "brunnen" : "sternkundiger") ? -1.2 : 1.5;
    } else if (ich.wetter === a.gegen) w += 4;
    else w += k.art === "brunnen" ? .9 : du.offen ? 0 : 1.1;
    if (w > wert) { wert = w; beste = k; }
  }
  return beste.id;
}

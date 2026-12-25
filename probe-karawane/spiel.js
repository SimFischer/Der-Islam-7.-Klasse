// Ablauf und Bedienung der Probe.
import { ARTEN, START_WAREN, neuesSpiel, legen, computerZug } from "./regeln.js";

const $ = id => document.getElementById(id);
const GEGNER = "Damaskus", bilder = {};
let st, tisch, gewaehlt = null, gesperrt = true;
const pause = ms => new Promise(f => setTimeout(f, ms));

const SATZ = {
  karte: e => e.wer ? `${GEGNER} legt: ${ARTEN[e.art].name}` : `Ihr legt: ${ARTEN[e.art].name}`,
  wetter: e => e.art === "duerre"
    ? (e.wer ? `Dürre über ${GEGNER}! Der Boden reißt auf.` : "Dürre über eurem Lager! Ein Brunnen hilft.")
    : (e.wer ? `Sandsturm über ${GEGNER}!` : "Sandsturm über eurem Lager! Ein Sternkundiger hilft."),
  konter: e => e.art === "brunnen"
    ? (e.wer ? `${GEGNER} hat einen Brunnen. Die Dürre ist vorbei.` : "Wasser! Eure Dürre ist vorbei.")
    : (e.wer ? `${GEGNER} folgt dem Polarstern. Der Sturm legt sich.` : "Der Große Wagen zeigt zum Polarstern. Ihr findet den Weg!"),
  hilfe: e => e.art === "brunnen"
    ? (e.wer ? `${GEGNER} bekommt 1 Ware dazu.` : "Ihr bekommt 1 Ware dazu.")
    : (e.wer ? `${GEGNER} kennt jetzt eure Karten.` : `Klare Sicht: Ihr seht die Karten von ${GEGNER}.`),
  treffer: e => {
    const w = e.waren === 1 ? "1 Ware" : `${e.waren} Waren`, k = e.karte ? ` und die Karte ${ARTEN[e.karte.art].name}` : "";
    return e.wer ? `${GEGNER} verliert ${w}${e.karte ? " und 1 Karte" : ""}.` : `Ihr verliert ${w}${k}.`;
  }
};
const melde = t => { $("meldung").textContent = t; };

/* ---------- Hand ---------- */
function handZeigen() {
  const h = $("hand"); h.replaceChildren();
  st.seiten[0].hand.forEach((k, i, alle) => {
    const b = document.createElement("button");
    b.className = "karte"; b.dataset.id = k.id; b.style.setProperty("--w", `${(i - (alle.length - 1) / 2) * 2.5}deg`);
    b.style.backgroundImage = `url(${bilder[k.art]})`;
    b.setAttribute("aria-label", `${ARTEN[k.art].name}. ${ARTEN[k.art].text}`); b.setAttribute("aria-pressed", k.id === gewaehlt);
    if (st.seiten[0].wetter && ARTEN[k.art].gegen === st.seiten[0].wetter) b.classList.add("hilft");
    ziehbar(b, k.id); h.append(b);
  });
  h.classList.toggle("zu", gesperrt);
  const g = $("gegner-hand"); g.replaceChildren(); g.classList.toggle("offen", st.seiten[1].offen);
  for (const k of st.seiten[1].hand) {
    const d = document.createElement("span"); d.style.backgroundImage = `url(${bilder[st.seiten[1].offen ? k.art : "rueck"]})`; g.append(d);
  }
  g.setAttribute("aria-label", st.seiten[1].offen ? `${GEGNER} hat: ${st.seiten[1].hand.map(k => ARTEN[k.art].name).join(", ")}` : `${GEGNER} hat ${st.seiten[1].hand.length} Karten`);
  erklaeren();
}
function punkte() { $("waren-0").textContent = st.seiten[0].waren; $("waren-1").textContent = st.seiten[1].waren; }

function erklaeren() {
  const k = st.seiten[0].hand.find(k => k.id === gewaehlt);
  $("erklaerung").hidden = !k || gesperrt;
  if (k) { $("karten-name").textContent = ARTEN[k.art].name; $("karten-text").textContent = ARTEN[k.art].text; }
}
function waehlen(id) {
  if (gesperrt) return;
  gewaehlt = gewaehlt === id ? null : id;
  for (const b of $("hand").children) b.setAttribute("aria-pressed", +b.dataset.id === gewaehlt);
  erklaeren();
}

// Antippen wählt aus, nach oben ziehen legt direkt
function ziehbar(b, id) {
  let start = null, gezogen = false;
  b.addEventListener("pointerdown", e => { if (gesperrt) return; start = [e.clientX, e.clientY]; gezogen = false; b.setPointerCapture(e.pointerId); });
  b.addEventListener("pointermove", e => {
    if (!start) return; const x = e.clientX - start[0], y = e.clientY - start[1];
    if (Math.hypot(x, y) > 12) gezogen = true;
    if (gezogen) { b.classList.add("zieht"); b.style.translate = `${x}px ${y}px`; b.classList.toggle("bereit", y < -110); }
  });
  const ende = (e, gilt) => {
    if (!start) return; const y = e.clientY - start[1]; start = null; b.classList.remove("zieht", "bereit"); b.style.translate = "";
    if (gilt && gezogen && y < -110) zug(id);
  };
  b.addEventListener("pointerup", e => ende(e, true)); b.addEventListener("pointercancel", e => ende(e, false));
  b.addEventListener("click", () => { if (gezogen) { gezogen = false; return; } waehlen(id); });
}

/* ---------- Ablauf ---------- */
async function abspielen(folge) {
  for (const e of folge) {
    if (e.typ === "ende") continue;
    melde(SATZ[e.typ](e));
    if (e.typ === "karte") { handZeigen(); await tisch.karte(e.wer, e.art); }
    else if (e.typ === "wetter") await tisch.wetter(e.wer, e.art);
    else if (e.typ === "treffer") { await tisch.treffer(e.wer, e.art, e.waren); punkte(); handZeigen(); await pause(500); }
    else { await tisch[e.typ](e.wer, e.art); punkte(); handZeigen(); }
  }
}

async function zug(id) {
  if (gesperrt || st.ende || st.dran !== 0) return;
  gesperrt = true; gewaehlt = null; $("tippen").hidden = false;
  await abspielen(legen(st, id)); await weiter();
}
async function weiter() {
  while (!st.ende && st.dran === 1) { $("tippen").hidden = false; await pause(350); await abspielen(legen(st, computerZug(st))); }
  tisch.normal(); $("tippen").hidden = true;
  if (st.ende) return schluss();
  gesperrt = false; handZeigen();
  const w = st.seiten[0].wetter;
  melde(w ? (w === "duerre" ? "Dürre! Habt ihr einen Brunnen?" : "Sandsturm! Habt ihr einen Sternkundigen?") : "Ihr seid dran. Legt eine Karte.");
}
function schluss() {
  const [a, b] = st.seiten;
  $("ende-titel").textContent = st.sieger === 0 ? "Eure Karawane gewinnt!" : st.sieger === 1 ? `${GEGNER} gewinnt.` : "Unentschieden!";
  $("ende-text").textContent = `Eure Waren: ${a.waren}. Waren von ${GEGNER}: ${b.waren}.`;
  melde(""); $("ende").hidden = false; $("nochmal").focus({ preventScroll: true });
}
async function neu() {
  $("start").hidden = $("ende").hidden = true;
  st = neuesSpiel(); gewaehlt = null; gesperrt = true; tisch.normal(); tisch.neu(START_WAREN); punkte(); handZeigen();
  if (st.dran) melde(`${GEGNER} fängt an.`);
  await weiter();
}

/* ---------- Start ---------- */
async function start() {
  await Promise.all([document.fonts.load("400 20px Philosopher"), document.fonts.load("700 20px Philosopher")]).catch(() => {});

  try {
    const { tischBauen } = await import("./spieltisch.js");
    const messen = new URLSearchParams(location.search).has("leistung"); $("leistung").hidden = !messen;
    tisch = await tischBauen($("leinwand"), {
      melde(t, wie) { $("los").textContent = t; $("los").style.setProperty("--wie", wie); },
      beiVerlust() { $("fehler").hidden = false; },
      zeigeLeistung(fps, dichte, dreiecke, spar) { if (messen) $("leistung").textContent = `${Math.round(fps)} Bilder pro Sekunde, Schärfe ${dichte}, ${Math.round(dreiecke / 1000)} Tsd. Dreiecke, Sparstufe ${spar}`; }
    });
  } catch (e) { console.error(e); $("fehler").hidden = false; return; }
  tisch.neu(START_WAREN);
  for (const a of [...Object.keys(ARTEN), "rueck"]) bilder[a] = tisch.kartenBild(a);
  for (const d of document.querySelectorAll("[data-karte]")) d.style.backgroundImage = `url(${bilder[d.dataset.karte]})`;
  $("los").textContent = "Losziehen"; $("los").disabled = false; $("los").onclick = $("nochmal").onclick = neu;
  $("legen").onclick = () => { if (gewaehlt) zug(gewaehlt); };
  $("leinwand").addEventListener("pointerdown", () => { if (gesperrt) tisch.schnell(); else if (gewaehlt) waehlen(gewaehlt); });
  $("neu-laden").onclick = () => location.reload();
  window.probe = { stand: () => st, tisch, bereit: () => !gesperrt, legen: zug };
}
$("neu-laden").onclick = () => location.reload();
start();

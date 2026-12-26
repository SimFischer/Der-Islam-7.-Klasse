/* Der Besuch in der Kirche, einmal an jeder Station:
   1. umhergehen und etwas suchen
   2. Moschee und Kirche nebeneinander sehen und eine Frage dazu beantworten
   Texte und Lösungen stehen in inhalte.js, Blickpunkte in stationen.js. */
import * as T from "./vendor/three/three.module.min.js";

import { tafel } from "./muster.js";

const FENSTER = [-4.5, -8.5, -12.5];
/* Was man in der Kirche antippen kann: zwei gegenüberliegende Ecken je Fläche */
const DINGE = {
  garderobe:  [[[-4.65, 1.4, -.45], [-1.8, 2.3, 0]]],
  bank:       [[[-4.65, 0, -.6], [-1.8, .55, -.05]]],
  korb:       [[[2, 0, -.8], [2.8, 1, -.2]]],
  tuer:       [[[-1.2, 0, -.1], [1.2, 3.4, .1]]],
  baenke:     [5, 4, 3, 2, 1, 0].flatMap(i => [-4.35, 1.15].map(x => [[x, 0, -4.7 - i * 1.25], [x + 3.2, 1.05, -4.1 - i * 1.25]])),   // jede Bank einzeln
  taufbecken: [[[-3.55, .16, -15.15], [-2.45, 1.25, -14.05]]],
  kanzel:     [[[2.6, .16, -15.1], [4, 2.35, -13.7]]],
  altar:      [[[-1.22, .16, -16.15], [1.22, 1.16, -15.05]]],
  kreuz:      [[[-.26, 1.3, -15.86], [.26, 2.05, -15.74]]],
  bibel:      [[[-.24, 1.13, -15.56], [.24, 1.27, -15.2]]],
  orgel:      [[[-2.6, 4.1, -1.9], [2.6, 7.7, -.2]]],
  kerzen:     [[[-.95, 1.17, -15.68], [-.75, 1.65, -15.5]], [[.75, 1.17, -15.68], [.95, 1.65, -15.5]]],
  ostfenster: [[[-1.2, 1.9, -18.1], [1.2, 5.9, -18]]],
  fenster:    FENSTER.flatMap(z => [[[-5.1, 1.9, z - .95], [-5, 4.9, z + .95]], [[5, 1.9, z - .95], [5.1, 4.9, z + .95]]])
};
/* Nur an einzelnen Stationen zu sehen */
const EXTRA = {
  4: { tuch: [[[-.46, .33, -15.06], [.46, 1.17, -14.98]]] },
  6: { stab: [[[-4.95, 2.44, -8.47], [-4.8, 3.3, -7.61]]], burg: [[[-4.95, 2.44, -9.39], [-4.8, 3.3, -8.53]]], licht: [[[-4.95, 1.52, -8.47], [-4.8, 2.38, -7.61]]] }
};
/* Sterne am Boden */
const WEGE = { eingang: [0, -2], mitte: [0, -7.3], vorne: [0, -12] };
const NAHE_GENUG = 9.5;

export function kirchgangBauen(k3) {
  const { welt, app, innen, kirche, weg, ziel, fahrt } = k3, I = app.T, W = I.kirche, bau = app.bau;
  const mitteVon = b => new T.Vector3((b[0][0] + b[1][0]) / 2, (b[0][1] + b[1][1]) / 2, (b[0][2] + b[1][2]) / 2);
  const schild = (text, box) => { const p = mitteVon(box); p.y = box[1][1] + .14; weg(welt.haften(app.schild(text, "ding-name zeigen"), () => welt.wo === "kirche" ? p : null)); };

  /* ---------------- 1. Umhergehen und suchen ---------------- */
  function suchen(nr, weiter) {
    const daten = I.stationen[nr].kirche, menge = daten.menge || 1, dinge = { ...DINGE, ...EXTRA[nr] }, gefunden = new Set();
    const { hinweis, fuss, spiel } = app.rahmen(weiter);
    let fertig = false, tipps = 0;

    /* Sterne zum Gehen */
    const sterne = Object.entries(WEGE).map(([name, [x, z]]) => {
      const n = new T.Mesh(new T.PlaneGeometry(.78, .78), welt.wege.eingang.material);
      n.rotation.x = -Math.PI / 2; n.position.set(x, .035, z); n.renderOrder = 3; kirche.szene.add(n);
      weg(() => { n.removeFromParent(); n.geometry.dispose(); });
      ziel({ art: "weg", kirche: true, liegt: true, radius: .36, punkt: () => n.position, aktiv: () => !fertig && n.visible, tun: async () => { await fahrt([x, AUGENHOEHE, z]); stellen(); } });
      return n;
    });
    const stellen = () => { sterne.forEach(n => { n.visible = !fertig && Math.hypot(n.position.x - welt.k.ort.x, n.position.z - welt.k.ort.z) > 1.3; }); welt.neu(); };

    spielfeld.boden = p => { if (fertig || !p || Math.hypot(p[0] - welt.k.ort.x, p[1] - welt.k.ort.z) < .3) return false; k3.hingehen(p).then(stellen); return true; };
    weg(() => { spielfeld.boden = null; });

    const stand = () => menge > 1 ? [["", `${I.raum3d.gefundenZahl} ${gefunden.size} / ${menge}`]] : [];
    const zeigen = name => schild(W.namen[name], dinge[name][0]);
    for (const [name, boxen] of Object.entries(dinge)) for (const box of boxen) ziel({ art: "knopf", kirche: true, box, aktiv: () => !fertig, tun: async () => {
      if (gefunden.has(name)) return;
      if (!daten.finden.includes(name)) return spiel.hinweis([["", (daten.anders && daten.anders[name]) || W.dinge[name]], ...stand()]);
      if (welt.k.ort.distanceTo(mitteVon(box)) > NAHE_GENUG) {       // zu weit weg: erst zum nächsten Stern gehen
        const m = mitteVon(box), [x, z] = Object.values(WEGE).sort((a, b) => Math.hypot(a[0] - m.x, a[1] - m.z) - Math.hypot(b[0] - m.x, b[1] - m.z))[0];
        await fahrt([x, AUGENHOEHE, z], m.toArray()); stellen();
        if (fertig || gefunden.has(name)) return;
      }
      gefunden.add(name); schild(W.namen[name], box);
      if (gefunden.size < menge) return spiel.hinweis([["", W.dinge[name]], ...stand()]);
      fertig = true; stellen(); spiel.geloest(daten.gefunden);
      if (menge === 1) { const v = ORTE[nr].vergleich.kirche; await fahrt(v.kamera, v.blick); }
    } });

    app.unten([bau("h2", { class: "frage" }, daten.suche), hinweis, fuss], "suche");
    spiel.hinweis([["", W.umsehen], ...stand()]);
    /* Tipps gibt es auf Wunsch, zuletzt wird der Ort angezeigt. */
    spiel.knopf(I.hilfe.tipp, () => {
      if (tipps < daten.wo.length) return spiel.hinweis([[I.hilfe.tipp, daten.wo[tipps++]], ...stand()]);
      const name = daten.finden.find(n => !gefunden.has(n)); if (name) zeigen(name);
      spiel.hinweis([["", W.markiert], ...stand()]);
    });
    stellen();
  }

  /* ---------------- 2. Beide Räume nebeneinander ---------------- */
  function vergleichen(nr, weiter) {
    const daten = I.stationen[nr].kirche, v = ORTE[nr].vergleich;
    welt.nebeneinander([{ raum: ORTE[nr].raum, ...v.moschee }, { raum: "kirche", ...v.kirche }]);
    /* Station 6: vier der 99 Namen an der Wand, passend zu den vier Bildern gegenüber */
    if (daten.namen) daten.namen.forEach((text, i) => {
      const n = tafel(text, .86, .86, { grund: "#fbf0da", rand: "#1f5d66", tinte: "#1f5d66", holz: false, schrift: .16 });
      n.position.set(-6.8, 1.95 + (i < 2 ? .92 : 0), -4.4 + (i % 2 ? -.46 : .46)); n.rotation.y = Math.PI / 2;
      innen.szene.add(n); weg(() => { n.removeFromParent(); n.traverse(o => { if (o.geometry) o.geometry.dispose(); }); });
    });
    const bild = bau("div", { class: "nebeneinander" },
      bau("p", { class: "seite-links" }, bau("b", {}, W.hier), bau("span", {}, daten.links)),
      bau("p", { class: "seite-rechts" }, bau("b", {}, W.dort), bau("span", {}, daten.rechts)));
    document.getElementById("an-dingen").after(bild); weg(() => bild.remove());
    return () => app.unten(app.vergleichsFrage(nr, weiter), "vergleich");
  }
  const spielfeld = { suchen, vergleichen, boden: null };
  return spielfeld;
}

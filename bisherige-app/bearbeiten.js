/* Bearbeitungsmodus für die Lehrkraft: Seite mit ?bearbeiten öffnen.
   Hier wird nichts gespeichert. Der Text rechts gehört in stationen.js. */
"use strict";
function bearbeiten(bildUrl) {
  const S = JSON.parse(JSON.stringify(STATIONEN));
  const ANSICHTEN = { hof: "Hof", gebetsraum: "Gebetsraum", kirche: "Kirche" };
  let ansicht = "hof";
  const rund = z => Math.round(z * 10) / 10;
  const blatt = bau("div", { class: "blatt" }), flaeche = bau("div", { class: "flaeche" }, blatt);
  const ausgabe = bau("textarea", { readonly: true, spellcheck: "false", "aria-label": "Text für stationen.js" });
  const kopieren = bau("button", { class: "knopf", klick: async () => {
    ausgabe.select();
    let ok = false;
    try { await navigator.clipboard.writeText(ausgabe.value); ok = true; } catch (e) { ok = document.execCommand("copy"); }
    kopieren.textContent = ok ? "Kopiert" : "Bitte mit Strg+C kopieren";
    setTimeout(() => { kopieren.textContent = "Text kopieren"; }, 2000);
  } }, "Text kopieren");
  const reiter = Object.entries(ANSICHTEN).map(([k, name]) => bau("button", { class: "raum-wahl", "data-k": k, klick: () => { ansicht = k; malen(); } }, name));
  const wand = bau("section", { id: "bearbeiten", class: "wand" }, bau("header", {}, ...reiter), flaeche,
    bau("aside", {},
      bau("p", {}, "Rahmen verschieben, an der Ecke die Größe ändern. Was im Rahmen liegt, wird in der Station herangeholt."),
      ausgabe, kopieren,
      bau("p", {}, "Ersetze damit in stationen.js alles ab „const STATIONEN“. Hier selbst wird nichts gespeichert.")));

  function text() {
    const w = o => `x: ${o.x}, y: ${o.y}, breite: ${o.breite}, hoehe: ${o.hoehe}`;
    ausgabe.value = "const STATIONEN = {\n" + Object.entries(S).map(([n, s]) => `  ${n}: { raum: "${s.raum}", ${w(s)}, kirche: { ${w(s.kirche)} } }`).join(",\n") + "\n};\n";
  }
  function groesse() {
    const b = Math.min(flaeche.clientWidth, flaeche.clientHeight * 1.5);
    blatt.style.width = b + "px"; blatt.style.height = b / 1.5 + "px";
  }
  function malen() {
    reiter.forEach(r => r.setAttribute("aria-current", String(r.dataset.k === ansicht)));
    blatt.replaceChildren(bau("img", { src: bildUrl[ansicht], alt: "", draggable: "false" }));
    for (const [n, s] of Object.entries(S)) {
      if (ansicht !== "kirche" && s.raum !== ansicht) continue;
      const o = ansicht === "kirche" ? s.kirche : s;
      const ecke = bau("i", {}), k = bau("div", { class: "kasten", "data-nr": n }, bau("span", {}, n + " " + INHALTE.stationen[n].name), ecke);
      const setze = () => Object.assign(k.style, { left: o.x - o.breite / 2 + "%", top: o.y - o.hoehe / 2 + "%", width: o.breite + "%", height: o.hoehe + "%" });
      setze();
      let g = null;
      k.addEventListener("pointerdown", e => {
        g = { x: e.clientX, y: e.clientY, o: { ...o }, ecke: e.target === ecke };
        k.setPointerCapture(e.pointerId);
        blatt.querySelectorAll(".dran").forEach(d => d.classList.remove("dran"));
        k.classList.add("dran");
      });
      k.addEventListener("pointermove", e => {
        if (!g) return;
        const dx = (e.clientX - g.x) / blatt.clientWidth * 100, dy = (e.clientY - g.y) / blatt.clientHeight * 100;
        const halt = (w, min, max) => rund(Math.min(max, Math.max(min, w)));
        if (g.ecke) {                                   // linke obere Ecke bleibt liegen
          const l = g.o.x - g.o.breite / 2, t = g.o.y - g.o.hoehe / 2;
          o.breite = halt(g.o.breite + dx, 6, 100 - l); o.hoehe = halt(g.o.hoehe + dy, 8, 100 - t);
          o.x = rund(l + o.breite / 2); o.y = rund(t + o.hoehe / 2);
        } else {
          o.x = halt(g.o.x + dx, o.breite / 2, 100 - o.breite / 2); o.y = halt(g.o.y + dy, o.hoehe / 2, 100 - o.hoehe / 2);
        }
        setze(); text();
      });
      for (const w of ["pointerup", "pointercancel"]) k.addEventListener(w, () => { g = null; });
      blatt.append(k);
    }
  }
  document.body.append(wand);
  groesse(); malen(); text();
  window.addEventListener("resize", groesse);
}

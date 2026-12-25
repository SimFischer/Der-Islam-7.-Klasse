"use strict";
/* Knopf für das Vollbild, für die Moschee und das Bonusspiel.
   Kann der Browser kein Vollbild oder läuft das Spiel schon vom Home-Bildschirm, gibt es keinen Knopf. */
window.vollbildKnopf = function (klasse) {
  const d = document, w = d.documentElement;
  const an = w.requestFullscreen || w.webkitRequestFullscreen, aus = d.exitFullscreen || d.webkitExitFullscreen;
  const ist = () => !!(d.fullscreenElement || d.webkitFullscreenElement);
  if (!an || !(d.fullscreenEnabled || d.webkitFullscreenEnabled) || navigator.standalone || (!ist() && matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches)) return null;
  const k = d.createElement("button");
  k.type = "button"; k.className = "vollbild " + (klasse || ""); k.setAttribute("data-frei", "");
  const zeigen = () => {
    k.setAttribute("aria-label", ist() ? "Vollbild beenden" : "Vollbild");
    k.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ist() ? "M9 3V9H3M15 3V9H21M9 21V15H3M15 21V15H21" : "M3 9V3H9M21 9V3H15M3 15V21H9M21 15V21H15"}" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`;
  };
  k.addEventListener("click", () => { const p = ist() ? aus.call(d) : an.call(w); if (p && p.catch) p.catch(e => console.warn("Vollbild:", e.message)); });
  for (const n of ["fullscreenchange", "webkitfullscreenchange"]) d.addEventListener(n, zeigen);
  zeigen();
  return k;
};

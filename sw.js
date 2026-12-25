"use strict";
/* Hält das Spiel auf dem iPad bereit. Gespeichert wird es von index.html, hier wird es nur herausgegeben.
   Die Seite selbst wird immer zuerst im Netz gesucht, damit neue Fassungen ankommen.
   Antwortet das Netz nicht oder lehnt es ab, startet die gespeicherte Fassung. */
const START = self.registration.scope;
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const a = e.request;
  if (a.method !== "GET" || !a.url.startsWith(START)) return;
  const rest = a.url.slice(START.length).split(/[?#]/)[0];
  const bonus = rest.startsWith("karawane/"), lager = bonus ? "der-islam-karawane" : "der-islam-moschee", name = bonus ? rest.slice(9) : rest;
  if (a.mode === "navigate" && (name === "" || name === "index.html")) e.respondWith(seite(a, lager, bonus ? START + "karawane/index.html" : START));
  else if (name === "paket.json") e.respondWith(caches.open(lager).then(l => l.match(a.url)).then(da => da || fetch(a)));
});
async function seite(a, lager, start) {
  const da = await (await caches.open(lager)).match(start);
  if (!da) return fetch(a);
  const netz = fetch(a).then(r => r.ok ? r : da, () => da);
  return Promise.race([netz, new Promise(f => setTimeout(f, 4000, da))]);
}

"use strict";
/* Hält das Spiel auf dem iPad bereit. Gespeichert wird es von index.html, hier wird es nur herausgegeben.
   Die Seite selbst wird immer zuerst im Netz gesucht, damit neue Fassungen ankommen.
   Antwortet das Netz nicht oder lehnt es ab, startet die gespeicherte Fassung. */
const LAGER = "der-islam-moschee", START = self.registration.scope;
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const a = e.request;
  if (a.method !== "GET" || !a.url.startsWith(START)) return;
  const rest = a.url.slice(START.length).split(/[?#]/)[0];
  if (a.mode === "navigate" && (rest === "" || rest === "index.html")) e.respondWith(seite(a));
  else if (rest === "paket.json") e.respondWith(caches.open(LAGER).then(l => l.match(a.url)).then(da => da || fetch(a)));
});
async function seite(a) {
  const da = await (await caches.open(LAGER)).match(START);
  if (!da) return fetch(a);
  const netz = fetch(a).then(r => r.ok ? r : da, () => da);
  return Promise.race([netz, new Promise(f => setTimeout(f, 4000, da))]);
}

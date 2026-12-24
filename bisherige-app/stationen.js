/* ------------------------------------------------------------------
   BILDER UND POSITIONEN

   Bild austauschen: Datei in den Ordner "assets" legen und hier den
   Namen ändern, zum Beispiel  hof: "assets/hof-neu.jpg"
   Hof, Gebetsraum und Kirche brauchen das Querformat 3:2.
   ------------------------------------------------------------------ */
const BILDER = {
  fensterZu:    "assets/fenster-zu.webp",
  fensterOffen: "assets/fenster-offen.webp",
  einstieg:     "assets/ausblick-2.jpg",
  finale:       "assets/ausblick-20.jpg",
  hof:          "assets/hof.webp",
  gebetsraum:   "assets/gebetsraum.webp",
  kirche:       "assets/kirche.webp"
};

/* ------------------------------------------------------------------
   Am einfachsten verschiebst du die Stationen mit der Maus:
   Seite mit  ?bearbeiten  am Ende der Adresse öffnen.

   Alle Zahlen sind Prozent des Bildes.
   x, y           Mitte des Gegenstands (0, 0 ist oben links)
   breite, hoehe  so groß ist der Gegenstand, so groß wird er herangeholt
   kirche         dieselben Angaben für die passende Stelle im Kirchenbild
   ------------------------------------------------------------------ */
const STATIONEN = {
  1: { raum: "hof",        x: 19.2, y: 52.6, breite: 30.6, hoehe: 56.4, kirche: { x: 50, y: 68, breite: 46, hoehe: 62 } },
  2: { raum: "hof",        x: 50, y: 53.2, breite: 29.8, hoehe: 55.3, kirche: { x: 20, y: 56.9, breite: 11.3, hoehe: 17.5 } },
  3: { raum: "hof",        x: 71.7, y: 69.2, breite: 8.7, hoehe: 23.2, kirche: { x: 91.3, y: 88.8, breite: 16, hoehe: 22.4 } },
  4: { raum: "hof",        x: 86.5, y: 42.9, breite: 19.4, hoehe: 39.7, kirche: { x: 50, y: 34, breite: 26, hoehe: 64 } },
  5: { raum: "gebetsraum", x: 50.2, y: 84.4, breite: 26.6, hoehe: 24.6, kirche: { x: 11.4, y: 83.4, breite: 22.8, hoehe: 33 } },
  6: { raum: "gebetsraum", x: 21, y: 41.7, breite: 37.6, hoehe: 14, kirche: { x: 25, y: 25, breite: 10, hoehe: 34.4 } },
  7: { raum: "gebetsraum", x: 72.1, y: 53.4, breite: 18, hoehe: 46.7, kirche: { x: 84.3, y: 48, breite: 22.8, hoehe: 33.4 } },
  8: { raum: "gebetsraum", x: 91.1, y: 66.7, breite: 13.4, hoehe: 16.3, kirche: { x: 49.8, y: 49, breite: 12, hoehe: 12 } }
};

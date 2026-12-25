/* ------------------------------------------------------------------
   BILDER, POSITIONEN, BLICKPUNKTE UND WEGE

   Alle Maße im Raum sind Meter: [x, y, z]
     x   links ist minus, rechts ist plus (von der Hoftür zur Gebetsnische gesehen)
     y   Höhe über dem Boden
     z   der Hof liegt bei 0 bis 14, der Gebetsraum bei 0 bis -14
   ------------------------------------------------------------------ */
const BILDER = {
  fensterZu:    "assets/fenster-zu.webp",
  fensterOffen: "assets/fenster-offen.webp",
  einstieg:     "assets/ausblick-2.jpg",
  finale:       "assets/ausblick-20.jpg",
  bonus:        "assets/bonus-vorschau.jpg",
  hof:          "assets/hof.webp",
  gebetsraum:   "assets/gebetsraum.webp",
  kirche:       "assets/kirche.webp"
};

const AUGENHOEHE = 1.55;

/* Die leuchtenden Sterne am Boden.
   zu: von hier aus sind diese Sterne zu sehen */
const WEGPUNKTE = {
  eingang:   { ort: [0, 11.6],     raum: "hof",        zu: ["hofmitte", "wasser", "fenster"] },
  hofmitte:  { ort: [0, 7],        raum: "hof",        zu: ["eingang", "wasser", "fenster", "vorDerTuer"] },
  wasser:    { ort: [-3.6, 6.4],    raum: "hof",        zu: ["eingang", "hofmitte", "vorDerTuer"] },
  fenster:   { ort: [3.6, 6.4],     raum: "hof",        zu: ["eingang", "hofmitte", "vorDerTuer"] },
  vorDerTuer:{ ort: [0, 3.6],      raum: "hof",        zu: ["hofmitte", "wasser", "fenster", "tuer"] },
  tuer:      { ort: [0, -0.2],     raum: "tuer",       zu: ["vorDerTuer", "vorne"] },
  vorne:     { ort: [0, -3.2],     raum: "gebetsraum", zu: ["tuer", "links", "rechts"] },
  links:     { ort: [-3.4, -5.6],  raum: "gebetsraum", zu: ["vorne", "rechts", "buch"] },
  rechts:    { ort: [3.6, -5.6],   raum: "gebetsraum", zu: ["vorne", "links", "kanzel"] },
  buch:      { ort: [-2.4, -8.8],  raum: "gebetsraum", zu: ["links", "kanzel", "vorne"] },
  kanzel:    { ort: [1.4, -8.8],   raum: "gebetsraum", zu: ["rechts", "buch", "vorne"] }
};
const ANFANG = { punkt: "eingang", blick: [0, 1.9, 0] };

/* Die acht Stationen im Raum
   treffer  zwei gegenüberliegende Ecken der Fläche, die man antippen kann
   kamera   dort steht man am Rätsel
   blick    dorthin schaut man
   leuchten hier sitzt das leise Leuchten: [x, y, z, Größe]
   kirche   hier steht man zuerst in der Kirche: kamera und blick
   vergleich  so sieht man beide Räume nebeneinander */
const ORTE = {
  1: { raum: "hof",        treffer: [[-3.2, 0, 0.3], [-1.8, 1.2, 0.9]], treffer2: [[-1, 0, -0.3], [1, 3.4, 0.2]],
       kamera: [-0.35, 1.55, 6], blick: [-0.35, 2.32, 0], leuchten: [-2.5, 0.65, 0.95, 1.9],
       kirche: { kamera: [0, 1.55, -7.3], blick: [0, 1.6, -17] },
       vergleich: { moschee: { kamera: [-1.5, 1.6, 3.6], blick: [-2.4, 0.75, 0.5] }, kirche: { kamera: [-2.9, 1.6, -3], blick: [-3.2, 1.6, 0] } } },
  2: { raum: "hof",        treffer: [[-7.9, 0, 5.3], [-6.2, 2.4, 8.7]],
       kamera: [-3.6, 1.55, 7], blick: [-7.6, 1.2, 7], leuchten: [-6.9, 1.1, 7, 2.6],
       kirche: { kamera: [0, 1.55, -2], blick: [0, 1.6, -17] },
       vergleich: { moschee: { kamera: [-4.1, 1.6, 7], blick: [-7.6, 1.05, 7] }, kirche: { kamera: [-1.7, 1.6, -12.2], blick: [-3, 0.9, -14.6] } } },
  3: { raum: "hof",        treffer: [[2.1, 0, 0.3], [4.4, 1.5, 1.1]],
       kamera: [3.1, 1.6, 3], blick: [3.1, 0.95, 0.5], leuchten: [2.5, 1.2, 1, 1.5],
       kirche: { kamera: [0, 1.55, -12], blick: [0, 1.4, -17] },
       vergleich: { moschee: { kamera: [2.7, 1.55, 2.3], blick: [2.7, 0.85, 0.5] }, kirche: { kamera: [2.1, 1.55, -2.2], blick: [2.4, 0.9, -0.5] } } },
  4: { raum: "hof",        treffer: [[7.2, 0.9, 6.1], [8, 3, 7.9]],
       kamera: [-2.5, 1.55, 11], blick: [4.7, 3.6, 4.1], leuchten: [7.2, 1.9, 7, 2.4],
       kirche: { kamera: [0, 1.55, -2], blick: [0, 1.6, -17] },
       vergleich: { moschee: { kamera: [-2.5, 1.55, 11], blick: [4.7, 3.6, 4.1] }, kirche: { kamera: [0, 1.6, -12.8], blick: [0, 1, -15.6] } } },
  5: { raum: "gebetsraum", treffer: [[-0.8, 0, -7], [1.3, 0.3, -5]],
       kamera: [0, 1.8, -3.4], blick: [0, 0, -5.9], leuchten: [0, 0.3, -6, 1.8],
       kirche: { kamera: [0, 1.55, -7.3], blick: [0, 1.4, -17] },
       vergleich: { moschee: { kamera: [0, 1.9, -2.2], blick: [0, 1.1, -14] }, kirche: { kamera: [0, 1.9, -2.2], blick: [0, 1.4, -17] } } },
  6: { raum: "gebetsraum", treffer: [[-7, 1.6, -5.1], [-6.7, 3, -3.7]],
       kamera: [-3.4, 1.55, -6.6], blick: [-7, 1.9, -6.6], leuchten: [-6.75, 2.3, -4.4, 1.7],
       kirche: { kamera: [-1.4, 1.7, -8.5], blick: [-5, 2.2, -8.5] },
       vergleich: { moschee: { kamera: [-3.5, 1.7, -4.4], blick: [-7, 2.65, -4.4] }, kirche: { kamera: [-1.7, 1.8, -8.5], blick: [-5, 2.85, -8.5] } } },
  7: { raum: "gebetsraum", treffer: [[2, 0, -13.4], [3, 2.9, -10.8]],
       kamera: [0.7, 1.55, -8.6], blick: [2.5, 1.2, -12], leuchten: [2.5, 1.3, -10.8, 2],
       kirche: { kamera: [0, 1.55, -2], blick: [0, 1.6, -17] },
       vergleich: { moschee: { kamera: [0.9, 1.55, -8.4], blick: [2.5, 1.8, -12] }, kirche: { kamera: [1.4, 1.6, -10.9], blick: [3.3, 2.1, -14.4] } } },
  8: { raum: "gebetsraum", treffer: [[-4.7, 0, -11.6], [-3.3, 1.1, -10.4]],
       kamera: [-3.4, 1.55, -8.6], blick: [-4, 0.65, -11], leuchten: [-4, 0.75, -10.6, 1.5],
       kirche: { kamera: [0, 1.55, -2], blick: [0, 1.6, -17] },
       vergleich: { moschee: { kamera: [-3.8, 1.55, -9.2], blick: [-4, 0.6, -11] }, kirche: { kamera: [0, 1.95, -13.7], blick: [0, 1.1, -15.5] } } }
};

/* Von hier aus löst man die einzelnen Rätsel.
   ort und winkel: dort steht das Gestell, das nur für dieses Rätsel aufgebaut wird */
const BLICKE = {
  sortieren:   { kamera: [-0.55, 1.75, 5.1],  blick: [-0.55, 0.75, 0.6] },
  waschen:     { kamera: [-4.82, 1.78, 7],    blick: [-7.8, 0.9, 7] },
  kasse:       { kamera: [3.15, 1.65, 2.75],  blick: [3.15, 0.95, 0.5] },
  saeulen:     { kamera: [1.2, 1.5, 7.75],    blick: [1.2, 1.12, 4.5], ort: [1.2, 0, 4.5], winkel: 0 },
  tisch:       { kamera: [0, 2.75, 10.9],     blick: [0, 0.7, 8],      ort: [0, 0, 8], winkel: 0 },
  teppich:     { kamera: [0.15, 2.4, -3.7],   blick: [0.15, 0, -6.1] },
  landkarte:   { kamera: [2.75, 2.2, -3.1],   blick: [2.75, 2.35, -0.4] },
  sprachen:    { kamera: [4.5, 1.85, -4.75],    blick: [4.5, 1.02, -1.6],  ort: [4.45, 0, -1.6], winkel: Math.PI },
  pilgerweg:   { kamera: [4.5, 1.85, -4.75],    blick: [4.5, 1.02, -1.6],  ort: [4.45, 0, -1.6], winkel: Math.PI },
  entstehung:  { kamera: [-3.6, 1.85, -5.45], blick: [-3.6, 1.02, -8.6], ort: [-3.6, 0, -8.6], winkel: 0 },
  gruppen:     { kamera: [-3.6, 1.6, -4.9],   blick: [-3.6, 1.4, -8.6], ort: [-3.6, 0, -8.6], winkel: 0 },
  perlen:      { kamera: [-3.6, 1.6, -7],     blick: [-7, 1.72, -7] },
  kanzel:      { kamera: [-0.75, 1.45, -11.3], blick: [2, 1.05, -11.3] },
  rollen:      { kamera: [4.4, 1.55, -6],     blick: [4.4, 1.3, -9.6], ort: [4.4, 0, -9.6], winkel: 0 },
  namen:       { kamera: [-4, 1.7, -8.2],     blick: [-4, 0.42, -13] },
  buecher:     { kamera: [-3.6, 1.5, -5.4],   blick: [-3.6, 1.3, -8.6], ort: [-3.6, 0, -8.6], winkel: 0 },
  gott:        { kamera: [0, 3.5, -0.55],     blick: [0, 0, -3.35] },
  lichtfleck:  { kamera: [0, 2.1, -0.75],     blick: [0, 0.35, -4.4] }
};
/* Hier liegen die vier fehlenden Kacheln vom Waschplatz: Ort und Drehung */
const VERSTECKE = [
  { ort: [-4.25, 0.3, 10.75], dreh: [-0.35, 2.3, 0] },   // am Baum
  { ort: [4.85, 0.78, 11.98], dreh: [-0.2, 3.3, 0] },    // auf der Bank
  { ort: [7.15, 0.3, 4.05],   dreh: [-0.25, -1.4, 0] },  // unter dem Bogen
  { ort: [-1.3, 0.3, 0.2],    dreh: [-0.25, 0.15, 0] }   // neben der Tür
];

/* ------------------------------------------------------------------
   Einfache Ansicht: Ausschnitte aus den Bildern, in Prozent des Bildes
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

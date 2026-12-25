# Das Geheimnis des achtzackigen Sterns – begehbare Moschee

Ein Lernspiel für den Religionsunterricht in Klasse 7. Immer zwei Jugendliche gehen auf einem iPad durch Hof und Gebetsraum einer Moschee und lösen Rätsel.

**Stand:** Alle acht Stationen und das Finale sind spielbar. Auf einem echten iPad ist das Spiel noch nicht getestet, dafür gibt es eine Liste: [TEST-IPAD.md](TEST-IPAD.md).

Das Spiel braucht ein iPad mit iPadOS 15 oder neuer. Läuft die 3D-Ansicht nicht, startet die einfache Ansicht mit Bildern.

## Auf dem eigenen Computer ansehen

Ein Doppelklick auf `index.html` reicht nicht, weil der Browser die 3D-Dateien dann nicht lädt. Es braucht einen kleinen Webserver:

- **Windows:** Doppelklick auf `start.cmd`. Der Browser öffnet sich von selbst. Das schwarze Fenster offen lassen, zum Beenden schließen.
- **Mac oder Linux mit Python:** im Ordner `python3 -m http.server 8123` eingeben und `http://localhost:8123/` öffnen.

Der Server ist nur auf diesem Computer erreichbar. Für das iPad braucht es GitHub Pages.

## Mit GitHub Pages veröffentlichen

1. Im Repository **Settings → Pages** öffnen.
2. Bei **Source** „Deploy from a branch“ wählen, darunter **main** und **/(root)**, dann **Save**.
3. Nach ein bis zwei Minuten steht oben auf derselben Seite die Adresse.

## Zusätze zur Adresse

| Zusatz | Wirkung |
|---|---|
| `?leistung` | zeigt oben links Bilder pro Sekunde, Zeichenaufrufe und Dreiecke |
| `?alles` | alle Stationen gelten als gelöst, der Spielstand bleibt unberührt |
| `?leistung&alles` | beides zusammen |
| `?bearbeiten` | zeigt Standort und Blickrichtung der Kamera, passend zu `stationen.js` |

## Etwas ändern

| Was | Datei |
|---|---|
| Texte, Fragen, Antworten, Tipps | `inhalte.js` |
| Positionen, Blickpunkte, Wege, Bilder | `stationen.js`, alle Maße in Metern |
| Gebäude und Gegenstände | `moschee.js` (Hof), `gebetsraum.js`, `kirche3d.js`, `bauteile.js`, `feinformen.js` |
| Kleine Modelle auf den Drehscheiben | `modelle.js` |
| Oberflächen und Fensterlicht der Moschee | `moscheestoffe.js` |
| Oberflächen und Fensterlicht der Kirche | `kirchenstoffe.js` |
| Besuch in der Kirche und Vergleich | `kirchgang.js` |
| Möbel und Alltagsgegenstände | `einrichtung.js` |
| Kacheln, Teppich, Holz | `muster.js` |
| Himmel und Tageszeit | `himmel.js` |
| Kamera, Tippen, Tragen, Bildrate | `welt.js` |
| Spielablauf in 3D | `spiel3d.js` |
| Rätsel in 3D | `raetsel3d.js` |
| Rätsel in der einfachen Ansicht | `raetsel.js` |
| Start, Pause, Code, einfache Ansicht | `app.js` |

Der Spielstand liegt nur im Browser des iPads. Es werden keine Daten verschickt und keine fremden Server aufgerufen.

## Lizenzen

- three.js r182, MIT-Lizenz: `vendor/three/LICENSE`
- Schrift Philosopher, SIL Open Font License: `assets/lizenz-philosopher.txt`

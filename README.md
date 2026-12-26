# Das Geheimnis des achtzackigen Sterns – begehbare Moschee

Ein Lernspiel für den Religionsunterricht in Klasse 7. Die Jugendlichen gehen allein oder zu zweit auf einem iPad durch Hof und Gebetsraum einer Moschee und lösen Rätsel.

**Stand:** Alle acht Stationen und das Finale sind spielbar. Auf einem echten iPad ist das Spiel noch nicht getestet, dafür gibt es eine Liste: [TEST-IPAD.md](TEST-IPAD.md).

Nach dem Finale öffnet sich das Bonusspiel „Karawane & Basar“, ein Kartenspiel mit Booster Packs. Es liegt im Ordner `karawane` und ist erst offen, wenn das Finale auf diesem Gerät geschafft ist.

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
| `?paket` | lädt auch auf dem eigenen Computer das Paket, zum Prüfen vor dem Hochladen |
| `?einzeln` | lädt auch im Netz die einzelnen Dateien |
| `?bearbeiten` | zeigt Standort und Blickrichtung der Kamera, passend zu `stationen.js` |

## Etwas ändern

**Wichtig:** Im Netz lädt das Spiel nur `index.html`, `paket.json` und `sw.js`, das Bonusspiel genauso seine eigenen in `karawane`. Nach jeder Änderung deshalb:

1. Die Änderung mit `start.cmd` auf dem eigenen Computer ansehen.
2. Doppelklick auf `packen.cmd`. Das baut beide `paket.json` neu und trägt die neuen Nummern in beide `index.html` ein.
3. Die geänderten Dateien und immer auch beide `paket.json` und beide `index.html` zusammen hochladen, die einen im Hauptordner, die anderen in `karawane`.

So braucht ein iPad beim ersten Start nur wenige Abrufe statt über 30. Danach liegt das Spiel auf dem iPad und startet auch dann, wenn der Server gerade ablehnt. Safari löscht den Speicher, wenn die Seite länger nicht benutzt wird.


| Was | Datei |
|---|---|
| Texte, Fragen, Antworten, Tipps, Nachlesen | `inhalte.js` |
| Positionen, Blickpunkte, Wege, Bilder | `stationen.js`, alle Maße in Metern |
| Gebäude und Gegenstände | `moschee.js` (Hof), `gebetsraum.js`, `kirche3d.js`, `bauteile.js`, `feinformen.js` |
| Kleine Welten auf den Drehscheiben (Kaaba, Hira, Mekka und andere) | `modelle.js`, Baukasten dazu `kleinwelt.js` |
| Fünf Säulen mit Sinnbildern, Glaslampen, Perlen, gedeckter Tisch | `kleinode.js` |
| Sechs kleine Bilder zu Mohammeds Leben, Gaben auf der Spendenkasse | `lebensbilder.js` |
| Oberflächen und Fensterlicht der Moschee | `moscheestoffe.js` |
| Oberflächen und Fensterlicht der Kirche | `kirchenstoffe.js` |
| Besuch in der Kirche und Vergleich | `kirchgang.js` |
| Schlussszene mit Stern und Kamerafahrten | `abspann.js` |
| Möbel und Alltagsgegenstände | `einrichtung.js` |
| Kacheln, Teppich, Holz | `muster.js` |
| Himmel und Tageszeit | `himmel.js` |
| Kamera, Tippen, Tragen, Bildrate | `welt.js` |
| Spielablauf in 3D | `spiel3d.js` |
| Rätsel in 3D | `raetsel3d.js` |
| Rätsel in der einfachen Ansicht | `raetsel.js` |
| Start, Pause, Code, Nachlesen, einfache Ansicht | `app.js` |
| Knopf für das Vollbild, für beide Spiele | `vollbild.js` |
| Bonusspiel: Karten, Fragen, Städte | `karawane/karten.js` |
| Bonusspiel: Regeln, Sammlung und Packs, Ablauf | `karawane/regeln.js`, `karawane/sammlung.js`, `karawane/spiel.js` |
| Bonusspiel: Spielbrett, Kamel, Figuren | `karawane/brett.js`, `karawane/kamel.js`, `karawane/figuren.js` |
| Laden und Speichern auf dem iPad | `index.html`, `sw.js`, `packen.ps1` |

Der Spielstand liegt nur im Browser des iPads. Es werden keine Daten verschickt und keine fremden Server aufgerufen.

## Lizenzen

- three.js r182, MIT-Lizenz: `vendor/three/LICENSE`
- Schrift Philosopher, SIL Open Font License: `assets/lizenz-philosopher.txt`

## Bibeltext

Die wörtlichen Bibelzitate folgen der Lutherbibel, revidiert 2017, © 2016 Deutsche Bibelgesellschaft, Stuttgart.

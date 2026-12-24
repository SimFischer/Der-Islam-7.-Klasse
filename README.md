# Das Geheimnis des achtzackigen Sterns

Eine Web-App für den Religionsunterricht in Klasse 7. Zwei Kinder spielen an einem iPad im Querformat, erkunden eine Moschee und lösen an acht Stationen Rätsel zur ganzen Einheit. An jeder Station gibt es auch einen Blick in die Kirche. Vor dem Lösungswort kommen zwei Rätsel zur Wiederholung.

Die Seite besteht nur aus HTML, CSS und JavaScript. Es gibt keine Anmeldung, keine Cookies und kein Tracking. Sie lädt nichts von fremden Servern. Der Spielstand bleibt auf dem iPad.

## Ansehen

`index.html` doppelt anklicken. Das Fenster muss breiter als hoch sein.

| Am Ende der Adresse | Was passiert |
| --- | --- |
| `?alles` | Alle Stationen sind gelöst, das Finale lässt sich sofort testen. Der echte Spielstand bleibt erhalten. |
| `?bearbeiten` | Stationen auf den Bildern verschieben |

Beispiel: `index.html?alles`

## Texte ändern

Alle Texte, Fragen, Tipps und Lösungen stehen in `inhalte.js`.

1. Die Datei mit einem Texteditor öffnen, zum Beispiel mit dem Windows-Editor.
2. Nur den Text zwischen den Zeichen \` und \` ändern. Diese Zeichen und die Kommas müssen stehen bleiben.
3. Speichern und die Seite neu laden.

Bleibt die Seite danach leer oder petrolfarben, fehlt meistens eines dieser Zeichen oder ein Komma.

Das Lösungswort im Finale und die Buchstaben der Stationen müssen zusammenpassen.

## Bilder austauschen

1. Das neue Bild in den Ordner `assets` legen. Dateinamen am besten klein und ohne Leerzeichen und Umlaute schreiben.
2. Oben in `stationen.js` den Dateinamen ändern.
3. Hof, Gebetsraum und Kirche brauchen das Querformat 3:2, am besten mindestens 2400 Pixel breit. Die Ausblicke im Fenster brauchen das Hochformat 2:3.

## Stationen verschieben

1. Die Seite mit `?bearbeiten` öffnen, am besten am Computer.
2. Die Rahmen verschieben. An der Ecke unten rechts ändert man die Größe.
3. „Text kopieren“ antippen.
4. In `stationen.js` alles ab `const STATIONEN` durch den kopierten Text ersetzen und speichern.

## Veröffentlichen mit GitHub Pages

1. Alle Dateien in das Repository hochladen. `index.html` muss ganz oben liegen, nicht in einem Unterordner.
2. Im Repository auf **Settings** und dann auf **Pages** gehen.
3. Unter **Source** „Deploy from a branch“ wählen, darunter den Branch `main` und den Ordner `/ (root)`. Mit **Save** speichern.
4. Nach ein paar Minuten steht die Adresse der Seite oben auf derselben Seite.

Nach jeder Änderung die Dateien neu hochladen und etwas warten. Zeigt ein iPad noch die alte Fassung, hilft es, die Seite neu zu laden.

**Wichtig:** Wer das Repository oder die Dateien der Seite öffnet, kann in `inhalte.js` die Lösungen lesen. Namen von Schule oder Kindern gehören nicht hinein.

## Im Unterricht

- Die Seite braucht WLAN nur beim Laden. Solange sie offen bleibt, läuft sie ohne Netz weiter.
- Unter „Pause“ steht ein Code aus vier Zeichen. Damit kann ein Team am nächsten Tag auf einem anderen iPad weiterspielen.

## Schrift

Philosopher, Lizenz in `assets/lizenz-philosopher.txt`.

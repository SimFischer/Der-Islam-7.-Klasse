/* ------------------------------------------------------------------
   ALLE TEXTE, FRAGEN UND LÖSUNGEN

   Zum Ändern nur den Text zwischen den ` Zeichen anfassen.
   Danach die Seite neu laden.
   ------------------------------------------------------------------ */
const INHALTE = {

  titel: `Das Geheimnis des achtzackigen Sterns`,

  start: {
    neu: `Neu anfangen`,
    weiter: `Weiterspielen`,
    zurueck: `Zurück`,
    nachfrage: `Auf diesem iPad ist schon ein Spielstand. Wenn ihr neu anfangt, ist er weg.`,
    nachfrageJa: `Trotzdem neu anfangen`
  },

  laden: {
    text: `Die Bilder werden geladen.`,
    fehler: `Das WLAN macht gerade Pause. Wartet kurz und versucht es noch einmal.`,
    nochmal: `Noch einmal versuchen`
  },

  einstieg: {
    text: `Die Tür der Moschee ist noch zu. Darüber hängt ein Stern, aber seine acht Zacken fehlen. Findet sie. Jede Zacke bringt euch einen Buchstaben.`,
    knopf: `Hineingehen`
  },

  weiterspielen: {
    titel: `Weiterspielen`,
    hier: `Auf diesem iPad ist ein Spielstand gespeichert.`,
    hierKnopf: `Hier weiterspielen`,
    code: `Habt ihr auf einem anderen iPad gespielt? Dann gebt euren Code ein.`,
    loeschen: `Löschen`,
    falsch: `Diesen Code gibt es nicht. Vergleicht noch einmal jedes Zeichen.`
  },

  raeume: {
    hof:        { name: `Im Hof`,        zurueck: `Zurück in den Hof` },
    gebetsraum: { name: `Im Gebetsraum`, zurueck: `Zurück in den Gebetsraum` }
  },
  raumHinweis: `Tippt an, was leuchtet.`,

  pause: {
    knopf: `Pause`,
    titel: `Pause`,
    text: `Schreibt euch diesen Code auf. Damit könnt ihr auch auf einem anderen iPad weiterspielen.`,
    weiter: `Weiterspielen`,
    start: `Zum Anfang`
  },

  stern: {
    titel: `Euer Stern`,
    leer: `Noch fehlen alle acht Zacken.`,
    schliessen: `Zurück`
  },

  drehen: `Bitte dreht das iPad`,

  hilfe: {
    falsch: `Das passt noch nicht.`,
    tipp: `Tipp`,
    loesung: `Lösung`,
    selbst: `Stellt die Lösung jetzt selbst ein.`,
    richtig: `Stimmt.`,
    pruefen: `Prüfen`,
    unvollstaendig: `Setzt erst beide Marken.`,
    weiter: `Weiter`,
    zumRaetsel: `Zum Rätsel`
  },

  kirche: {
    titel: `Und in der Kirche?`,
    frage: `Wo trifft das zu?`,
    beide: `beide`,
    moschee: `nur Moschee`,
    kirche: `nur Kirche`
  },

  zacke: {
    titel: `Ihr habt eine Zacke gefunden.`,
    text: `Ihr Buchstabe ist`
  },

  finale: {
    knopf: `Zum Lösungswort`,
    frage: `Welches Wort steckt in den acht Zacken?`,
    anleitung: `Tippt die Buchstaben nacheinander an oder zieht sie auf ihren Platz.`,
    unvollstaendig: `Legt erst alle acht Buchstaben.`,
    loesungswort: `NACHBARN`,
    tipps: [
      `So kann man Menschen nennen, die nebeneinander wohnen.`,
      `Es beginnt mit N und endet mit N.`
    ],
    erklaerung: `Das Wort heißt NACHBARN.`,
    fenster: `Moschee und Kirche stehen in derselben Stadt. Ihr habt heute in beide hineingeschaut.`,
    papierTitel: `Zum Schluss auf Papier`,
    papier: `Was hat euch in der Moschee an die Kirche erinnert, und was war ganz anders? Schreibt es auf.`,
    zurueck: `Zurück in die Moschee`
  },

  /* ----------------------------------------------------------------
     NUR IN DER 3D-FASSUNG
     ---------------------------------------------------------------- */
  raum3d: {
    bauen: `Die Moschee wird gebaut.`,
    anfang: `Wischt, um euch umzusehen. Tippt auf einen Stern am Boden, um dorthin zu gehen.`,
    schuhe: `Stellt eure Schuhe ins Regal.`,
    schuheZiel: `Tippt auf das Regal.`,
    schuheFertig: `Jetzt könnt ihr hineingehen.`,
    schuhpaar: `ein Paar Schuhe`,
    zuruecklegen: `Zurücklegen`,
    verlassen: `Zurück`,
    nochmal: `Rätsel noch einmal`,
    baustelle: `Diese Station wird noch gebaut.`,
    wechsel: `Jetzt ist die andere Person am iPad.`,
    tafelHinweis: `Tippt eine Holztafel an und dann die Tür.`,
    buchstabenHinweis: `Tippt die Buchstaben auf der Tür an.`,
    zurKirche: `In die Kirche schauen`,
    zurMoschee: `In die Moschee schauen`,
    sonneZiehen: `Zieht die Sonne über den Himmel.`,
    tageszeiten: [`Nacht`, `Morgendämmerung`, `Sonnenaufgang`, `Vormittag`, `Mittag`, `Nachmittag`, `Sonnenuntergang`, `Abenddämmerung`],
    einfach: `Einfache Ansicht`,
    nach3d: `In die 3D-Moschee`,
    einfachHinweis: `Tippt eine Station an.`,
    gefunden: `Zacke gefunden`,
    langsam: `Die 3D-Moschee läuft auf diesem iPad langsam. In der einfachen Ansicht geht es genauso weiter.`,
    verloren: `Die 3D-Moschee kann gerade nicht gezeigt werden. In der einfachen Ansicht geht es genauso weiter.`,
    in3dBleiben: `In 3D bleiben`
  },
  /* ----------------------------------------------------------------
     DIE STATIONEN
     ---------------------------------------------------------------- */
  stationen: {

    1: {
      name: `Tür und Schuhregal`,
      buchstabe: `B`,
      wissen: `Bevor man den Gebetsraum betritt, zieht man die Schuhe aus. Der Teppich soll sauber bleiben, denn hier berühren Muslime beim Beten mit der Stirn den Boden.`,
      raetsel: [
        {
          art: "auswahl",
          schild: `Salam aleikum`,
          frage: `Ein Schild an der Tür sagt: „Salam aleikum“. Was antwortet ihr?`,
          antworten: [
            { text: `Id mubarak` },
            { text: `Wa aleikum as-salam`, richtig: true },
            { text: `Ramadan mubarak` }
          ],
          tipps: [
            `Der Gruß bedeutet: Friede sei mit euch.`,
            `In der Antwort steckt dasselbe Wort noch einmal.`
          ],
          erklaerung: `„Wa aleikum as-salam“ heißt: Und mit euch sei Friede.`
        },
        {
          // Die richtigen Buchstaben stehen in eckigen Klammern.
          art: "buchstaben",
          frage: `Markiert in jedem Wort die drei gemeinsamen Mitlaute.`,
          woerter: [`[S]a[l]a[m]`, `I[s][l]a[m]`, `Mu[s][l]i[m]`],
          tipps: [
            `Mitlaute sind alle Buchstaben außer a, e, i, o und u.`,
            `Sprecht die Wörter langsam. Welche drei Laute kommen immer in derselben Reihenfolge?`
          ],
          fast: `Fast. Das M am Anfang von „Muslim“ zählt nicht, nur das am Ende.`,
          erklaerung: `S, L und M. Wörter mit denselben drei Mitlauten gehören zu einer Familie. In dieser Familie geht es darum, heil und in Frieden zu sein.`
        }
      ],
      kirche: {
        text: `In der Kirche behält man die Schuhe an. Männer nehmen aber oft Mütze oder Hut ab.`,
        aussage: `Am Eingang zeigt man Respekt vor dem Ort.`,
        loesung: "beide",               // "beide", "moschee" oder "kirche"
        tipps: [
          `Überlegt, warum man die Schuhe auszieht oder die Mütze abnimmt.`,
          `An beiden Orten tut man am Eingang etwas Besonderes.`
        ],
        erklaerung: `In der Moschee zieht man die Schuhe aus, in der Kirche nimmt man oft die Mütze ab. Beides zeigt Respekt.`
      }
    },

    2: {
      name: `Waschplatz`,
      buchstabe: `N`,
      wissen: `Vor dem Gebet waschen sich Muslime. Das macht nicht nur den Körper sauber. Man lässt den Alltag hinter sich und bereitet sich auf Gott vor.`,
      raetsel: [
        {
          // "teile" steht in der richtigen Reihenfolge.
          // "anfang" sagt, wie die Teile am Anfang liegen (0 ist das erste Teil).
          art: "reihenfolge", form: "reihe",
          frage: `Bringt die vier Bilder in die richtige Reihenfolge.`,
          anleitung: `Zieht ein Bild auf ein anderes, dann tauschen sie den Platz. Ihr könnt sie auch nacheinander antippen.`,
          teile: [
            { text: `Gesicht`, bild: "gesicht" },
            { text: `Hände und Arme bis zum Ellbogen`, bild: "arm" },
            { text: `Kopf`, bild: "kopf" },
            { text: `Füße`, bild: "fuss" }
          ],
          anfang: [2, 3, 0, 1],
          platz: `Platz`,
          tipps: [
            `Der Kopf kommt später, als man denkt.`,
            `Das Gesicht kommt zuerst, die Füße zuletzt.`
          ],
          loesung: `Die Zahlen zeigen, auf welchen Platz jedes Bild gehört.`,
          erklaerung: `Gesicht, Hände und Arme, Kopf, Füße. So steht es im Koran in Sure 5,6.`
        }
      ],
      kirche: {
        text: `In der Kirche steht ein Taufbecken. Getauft wird man nur einmal im Leben, gewaschen wird vor jedem Gebet.`,
        aussage: `Wasser hat eine religiöse Bedeutung.`,
        loesung: "beide",
        tipps: [
          `Denkt an den Waschplatz und an das Taufbecken.`,
          `Geht es dort nur um Sauberkeit?`
        ],
        erklaerung: `In der Moschee bereitet das Waschen auf das Gebet vor, in der Kirche gehört Wasser zur Taufe.`
      }
    },

    3: {
      name: `Spendenkasse`,
      buchstabe: `C`,
      wissen: `Zakat ist eine der fünf Säulen. Wer genug besitzt, gibt jedes Jahr einen festen Teil ab, meist 2,5 Prozent vom Ersparten. Das Geld ist zum Beispiel für Arme bestimmt.`,
      raetsel: [
        {
          art: "schloss",
          frage: `Frau Yıldız hat 4000 Euro gespart. Wie viel Zakat gibt sie?`,
          loesung: "100",
          einheit: `Euro`,
          tipps: [
            `Rechnet erst ein Prozent aus.`,
            `Ein Prozent sind 40 Euro. Ihr braucht zweieinhalb davon.`
          ],
          erklaerung: `Ein Prozent sind 40 Euro. Zweieinhalb mal 40 Euro sind 100 Euro.`
        }
      ],
      kirche: {
        text: `Im Gottesdienst wird Geld gesammelt, die Kollekte. Wie viel man gibt, entscheidet jeder selbst.`,
        aussage: `Der Anteil ist genau festgelegt.`,
        loesung: "moschee",
        tipps: [
          `Lest noch einmal, wie viel man bei der Kollekte gibt.`,
          `Wo habt ihr gerade mit Prozent gerechnet?`
        ],
        erklaerung: `Zakat ist ein fester Teil, meist 2,5 Prozent. Bei der Kollekte entscheidet jeder selbst.`
      }
    },

    4: {
      name: `Fenster mit Mond`,
      buchstabe: `A`,
      wissen: `Im Monat Ramadan fasten viele Muslime. Der islamische Kalender richtet sich nach dem Mond. Deshalb beginnt der Ramadan jedes Jahr etwa elf Tage früher.`,
      raetsel: [
        {
          art: "himmel",
          frage: `Wann beginnt das Fasten am Tag, wann endet es?`,
          anleitung: `Setzt beide Marken an den Himmel.`,
          zeiten: [`Mitternacht`, `Morgendämmerung`, `Sonnenaufgang`, `Mittag`, `Nachmittag`, `Sonnenuntergang`, `Nacht`],
          marken: [
            { name: `Beginn`, richtig: 1 },   // Morgendämmerung (gezählt ab 0)
            { name: `Ende`, richtig: 5 }      // Sonnenuntergang
          ],
          tipps: [
            `Gegessen wird im Ramadan jeden Tag, aber nicht zu jeder Zeit.`,
            `Es beginnt, bevor man die Sonne sieht, und endet, wenn sie verschwindet.`
          ],
          erklaerung: `Gefastet wird von der Morgendämmerung bis zum Sonnenuntergang.`
        },
        {
          art: "mehrfach",
          frage: `Wer muss nicht fasten?`,
          anleitung: `Tippt alle an, die passen.`,
          antworten: [
            { text: `ein kleines Kind`, richtig: true },
            { text: `ein gesunder Erwachsener` },
            { text: `eine Schwangere`, richtig: true },
            { text: `eine Reisende`, richtig: true },
            { text: `eine gesunde Studentin` },
            { text: `ein Kranker`, richtig: true }
          ],
          tipps: [
            `Fasten soll niemanden krank machen.`,
            `Es sind vier. Auch wer unterwegs ist, gehört dazu.`
          ],
          erklaerung: `Kleine Kinder, Schwangere, Kranke und Reisende müssen nicht fasten.`
        }
      ],
      kirche: {
        text: `Auch Christen kennen eine Fastenzeit, die Wochen vor Ostern. Viele verzichten dann auf etwas Bestimmtes, zum Beispiel Süßes.`,
        aussage: `Man isst und trinkt tagsüber gar nichts.`,
        loesung: "moschee",
        tipps: [
          `Worauf verzichten viele Christen vor Ostern?`,
          `Wer nur Süßes weglässt, isst trotzdem.`
        ],
        erklaerung: `Wer im Ramadan fastet, isst und trinkt tagsüber nichts. Christen verzichten oft nur auf etwas Bestimmtes.`
      }
    },

    5: {
      name: `Gebetsteppich`,
      buchstabe: `A`,
      wissen: `Fünfmal am Tag ist Gebetszeit. Muslime beten in Richtung der Kaaba in Mekka. Beten kann man überall, wo es sauber ist.`,
      raetsel: [
        {
          art: "kompass",
          frage: `Dreht den Teppich, bis er nach Mekka zeigt.`,
          anleitung: `Die Spitze auf dem Teppich zeigt die Richtung.`,
          richtungen: [`Norden`, `Nordosten`, `Osten`, `Südosten`, `Süden`, `Südwesten`, `Westen`, `Nordwesten`],
          hier: `Schleswig-Holstein`,
          dort: `Mekka`,
          grad: 134, von: 115, bis: 155,
          tipps: [
            `Sucht auf der Karte erst uns und dann Mekka.`,
            `Mekka liegt südlich und östlich von hier.`
          ],
          erklaerung: `Von Schleswig-Holstein aus liegt Mekka im Südosten.`
        }
      ],
      kirche: {
        text: `Viele alte Kirchen sind nach Osten gebaut, dort geht die Sonne auf. Die Gemeinde sitzt auf Bänken.`,
        aussage: `Es gibt feste Sitzbänke.`,
        loesung: "kirche",
        tipps: [
          `Worauf betet man in der Moschee?`,
          `Für den Teppich braucht man freien Boden.`
        ],
        erklaerung: `In der Kirche sitzt die Gemeinde auf Bänken. In der Moschee betet man auf dem Teppich.`
      }
    },

    6: {
      name: `Wandkacheln mit Namen`,
      buchstabe: `R`,
      wissen: `Im Islam hat Gott 99 schöne Namen. Jeder zeigt eine andere Seite. Trotzdem kann kein Mensch Gott ganz beschreiben.`,
      raetsel: [
        {
          art: "auswahl", form: "kacheln",
          frage: `Eine gehört nicht zu den 99 Namen. Welche?`,
          antworten: [
            { text: `Der Barmherzige` },
            { text: `Der Vergebende` },
            { text: `Der Vater`, richtig: true },
            { text: `Der Schöpfer` }
          ],
          urteilFalsch: `gehört dazu`,
          urteilRichtig: `gehört nicht dazu`,
          tipps: [
            `Denkt an das wichtigste Gebet der Christen.`,
            `Es beginnt mit: Unser …`
          ],
          erklaerung: `Christen nennen Gott oft Vater. Für Muslime ist Gott einzig und hat keine Kinder, deshalb gehört dieser Name nicht dazu.`
        }
      ],
      kirche: {
        text: `Auch die Bibel hat viele Bilder für Gott: Hirte, Burg, Licht, Vater.`,
        aussage: `Für Gott gibt es viele Bilder und Namen.`,
        loesung: "beide",
        tipps: [
          `Denkt an die Kacheln und an die Bibel.`,
          `99 Namen im Islam. Und in der Bibel?`
        ],
        erklaerung: `Im Islam gibt es 99 schöne Namen, in der Bibel viele Bilder wie Hirte, Burg und Licht.`
      }
    },

    7: {
      name: `Kanzel`,
      buchstabe: `H`,
      wissen: `Freitags mittags treffen sich viele Muslime zum gemeinsamen Gebet. Der Imam hält auf der Kanzel eine Predigt. Die Kanzel heißt Minbar.`,
      raetsel: [
        {
          // Das erste Teil gehört auf die unterste Stufe.
          // "danach" erscheint erst, wenn das Rätsel gelöst ist.
          art: "reihenfolge", form: "stufen",
          frage: `Ordnet Mohammeds Leben, das Älteste nach unten.`,
          anleitung: `Zieht ein Ereignis auf ein anderes, dann tauschen sie. Oder tippt beide an.`,
          teile: [
            { text: `Geburt in Mekka`, danach: `um 570` },
            { text: `Heirat mit Chadidscha`, danach: `um 595` },
            { text: `erste Offenbarung`, danach: `610` },
            { text: `Auswanderung nach Medina`, danach: `622` },
            { text: `Rückkehr nach Mekka`, danach: `630` },
            { text: `Tod in Medina`, danach: `632` }
          ],
          anfang: [2, 4, 0, 5, 1, 3],
          platz: `Stufe`,
          tipps: [
            `Als er heiratet, ist er noch kein Prophet.`,
            `Medina kommt nach der ersten Offenbarung und vor der Rückkehr.`
          ],
          loesung: `Die Zahlen zeigen, auf welche Stufe jedes Ereignis gehört. Stufe 1 ist unten.`,
          erklaerung: `Auf den Stufen seht ihr jetzt die Jahreszahlen.`
        }
      ],
      kirche: {
        text: `Auch in der Kirche wird von einer Kanzel gepredigt, meistens am Sonntag.`,
        aussage: `Der wichtigste gemeinsame Gebetstag ist der Freitag.`,
        loesung: "moschee",
        tipps: [
          `An welchem Tag wird in der Kirche meistens gepredigt?`,
          `Für die Kirche ist es der Sonntag.`
        ],
        erklaerung: `Muslime treffen sich freitags zum gemeinsamen Gebet, Christen meistens am Sonntag.`
      }
    },

    8: {
      name: `Buchständer mit Koran`,
      buchstabe: `N`,
      wissen: `Der Koran hat 114 Suren. Muslime glauben, dass er Gottes Wort ist. Man behandelt ihn mit Respekt und legt ihn nicht auf den Boden.`,
      raetsel: [
        {
          art: "paare",
          frage: `Welche Namen gehören zusammen? Verbindet sie.`,
          links: `Im Koran`,
          rechts: `In der Bibel`,
          paare: [
            [`Ibrahim`, `Abraham`],
            [`Musa`, `Mose`],
            [`Isa`, `Jesus`],
            [`Maryam`, `Maria`],
            [`Nuh`, `Noah`],
            [`Dschibril`, `Gabriel`]
          ],
          rechtsAnfang: [2, 5, 1, 4, 0, 3],     // so liegt die rechte Seite gemischt
          tipps: [
            `Sprecht die Namen laut aus.`,
            `Dschibril ist ein Engel, Isa ist der Sohn von Maryam.`
          ],
          loesung: `Gleiche Zahlen gehören zusammen.`,
          erklaerung: `Viele Personen kommen in Koran und Bibel vor.`
        }
      ],
      kirche: {
        text: `Auf dem Altar liegt die Bibel. Jesus kommt in beiden Büchern vor. Für Christen ist er Gottes Sohn, für Muslime ein wichtiger Prophet.`,
        aussage: `Maria kommt im heiligen Buch vor.`,
        loesung: "beide",
        tipps: [
          `Schaut noch einmal auf die Namenspaare.`,
          `Im Koran heißt sie Maryam.`
        ],
        erklaerung: `In der Bibel heißt sie Maria, im Koran Maryam.`
      }
    }
  }
};

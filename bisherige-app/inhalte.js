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
    text: `Die Tür der Moschee steht offen. An der Wand hängt ein Stern, aber seine acht Zacken fehlen. Findet sie. Jede Zacke bringt euch einen Buchstaben.`,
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
    knopf: `Zum Finale`,
    anfang: `Ihr habt alle acht Zacken gefunden. Bevor ihr das Wort legt, zeigt, was ihr über den Islam gelernt habt.`,
    los: `Los`,
    raetsel: [
      {
        art: "sortieren",
        frage: `Was sagen Christen und Muslime über Gott?`,
        anleitung: `Tippt eine Karte an und dann ihr Feld.`,
        spalten: [`nur Christen`, `beide`, `nur Muslime`],
        karten: [
          { text: `Er wird in Jesus Mensch.`, spalte: 0 },
          { text: `Es gibt nur einen Gott.`, spalte: 1 },
          { text: `Er offenbart den Koran.`, spalte: 2 },
          { text: `Er hat die Welt erschaffen.`, spalte: 1 },
          { text: `Er hat keinen Sohn.`, spalte: 2 },
          { text: `Er ist der Gott Abrahams.`, spalte: 1 },
          { text: `Er ist Vater, Sohn und Heiliger Geist.`, spalte: 0 },
          { text: `Er ist barmherzig und gerecht.`, spalte: 1 }
        ],
        tipps: [
          `Fragt euch bei jeder Tafel: Was denken Christen über Jesus, was denken Muslime über ihn?`,
          `Vier Tafeln passen zu beiden, zwei nur zu Christen und zwei nur zu Muslimen.`
        ],
        erklaerung: `Vieles teilen sie, manches nicht. Ob es derselbe Gott ist, darüber wird bis heute gestritten. Was sagt ihr?`
      },
      {
        // Die acht Sätze aus der ersten Stunde (M1, „Dein erster Blick“)
        art: "fragen",
        frage: `Diese Sätze kennt ihr aus der ersten Stunde. Stimmt das?`,
        antworten: [`stimmt`, `stimmt nicht`],
        fragen: [
          { text: `Jesus kommt im Koran vor.`, richtig: 0, erklaerung: `Er heißt dort Isa und ist ein wichtiger Prophet.` },
          { text: `Muslime glauben, dass Mohammed sich den Koran ausgedacht hat.`, richtig: 1, erklaerung: `Für Muslime ist der Koran Gottes Wort. Mohammed hat ihn nur weitergegeben.` },
          { text: `Im Ramadan essen Muslime einen Monat lang nichts.`, richtig: 1, erklaerung: `Gefastet wird nur von der Morgendämmerung bis zum Sonnenuntergang.` },
          { text: `Abraham ist auch für Muslime wichtig.`, richtig: 0, erklaerung: `Im Koran heißt er Ibrahim.` },
          { text: `Die meisten Muslime sind Araber.`, richtig: 1, erklaerung: `Die meisten leben in Asien, zum Beispiel in Indonesien und Pakistan.` },
          { text: `Alle Musliminnen tragen ein Kopftuch.`, richtig: 1, erklaerung: `Manche tragen eines, andere nicht.` },
          { text: `Islam und Islamismus sind dasselbe.`, richtig: 1, erklaerung: `Der Islam ist eine Religion. Islamismus ist eine politische Richtung, die sich auf ihn beruft.` },
          { text: `Jede Moschee hat einen Turm.`, richtig: 1, erklaerung: `Viele haben keinen, auch in Deutschland.` }
        ],
        erklaerung: `Zu jedem Satz gehört ein Buchstabe. Jetzt fehlt nur noch das Wort.`
      }
    ],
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
     DIE STATIONEN
     ---------------------------------------------------------------- */
  stationen: {

    1: {
      name: `Tür und Schuhregal`,
      buchstabe: `B`,
      wissen: `Auf Arabisch heißt die Moschee Masdschid, das bedeutet Ort der Niederwerfung. Beim Beten berühren Muslime mit der Stirn den Boden. Darum zieht man vor dem Teppich die Schuhe aus.`,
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
          erklaerung: `Das heißt: Und mit euch sei Friede. „Islam“ ist mit „Salam“ verwandt. Man übersetzt es oft mit Hingabe an Gott.`
        },
        {
          art: "mehrfach",
          frage: `Der Teppich drinnen soll sauber bleiben. Was bleibt draußen?`,
          anleitung: `Tippt alles an, was draußen bleibt.`,
          antworten: [
            { text: `blaue Schuhe`, richtig: true },
            { text: `Gebetskette` },
            { text: `rote Schuhe`, richtig: true },
            { text: `Fußball`, richtig: true },
            { text: `Gebetsteppich` }
          ],
          tipps: [
            `Woran klebt Schmutz von der Straße?`,
            `Drei Dinge bleiben draußen, zwei braucht man zum Beten.`
          ],
          erklaerung: `An Schuhen und Ball klebt Schmutz. Drinnen berühren Muslime beim Beten mit der Stirn den Boden, deshalb bleibt beides draußen.`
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
      wissen: `Zakat ist eine der fünf Säulen. Wer genug besitzt, gibt einmal im Jahr einen festen Teil ab, meist 2,5 Prozent vom Ersparten. Das hilft zum Beispiel Armen. Andere Spenden kommen freiwillig dazu.`,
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
          erklaerung: `Ein Prozent sind 40 Euro. Zweieinhalb mal 40 Euro sind 100 Euro.`,
        },
        {
          art: "mehrfach",
          frage: `Zakat ist eine der fünf Säulen. Welche fünf tragen den Islam?`,
          anleitung: `Tippt die fünf Säulen an.`,
          antworten: [
            { text: `Salat: Gebet`, richtig: true },
            { text: `Hidschab: Kopftuch` },
            { text: `Hadsch: Pilgerfahrt`, richtig: true },
            { text: `Zakat: Abgabe`, richtig: true },
            { text: `Schahada: Bekenntnis`, richtig: true },
            { text: `Minarett: Turm` },
            { text: `Saum: Fasten`, richtig: true }
          ],
          tipps: [
            `Die Säulen sind Dinge, die Muslime tun, keine Kleidung und kein Bauwerk.`,
            `Bekennen, beten, geben, fasten und reisen gehören dazu.`
          ],
          erklaerung: `Die erste Säule ist die Schahada: Es gibt keinen Gott außer Gott, und Mohammed ist sein Gesandter. Dann folgen Salat, Zakat, Saum und Hadsch.`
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
      wissen: `Im Monat Ramadan fasten viele Muslime. Sie glauben, dass Mohammed in diesem Monat die erste Offenbarung empfing. Der Kalender richtet sich nach dem Mond, darum beginnt der Ramadan jedes Jahr etwa elf Tage früher.`,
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
          erklaerung: `Kleine Kinder, Schwangere, Kranke und Reisende müssen nicht fasten. Am Ende des Ramadan wird das Zuckerfest gefeiert.`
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
      wissen: `Fünfmal am Tag ist Gebetszeit: vor Sonnenaufgang, mittags, nachmittags, nach Sonnenuntergang und in der Nacht. Muslime beten in Richtung der Kaaba in Mekka.`,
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
        },
        {
          // Links stehen die Orte in der Reihenfolge des Weges, rechts das, was die Pilger dort tun.
          art: "paare",
          frage: `Einmal im Leben nach Mekka: Was tun die Pilger wo?`,
          anleitung: `Tippt einen Ort an und dann, was die Pilger dort tun.`,
          links: `Der Weg der Pilger`,
          rechts: `Das tun sie dort`,
          paare: [
            [`Vor Mekka`, `weißes Gewand anziehen`],
            [`Kaaba`, `siebenmal herumgehen`],
            [`Safa und Marwa`, `siebenmal hin und her laufen`],
            [`Ebene Arafat`, `beten bis zum Abend`],
            [`Mina`, `Steine auf Säulen werfen`]
          ],
          rechtsAnfang: [3, 1, 4, 0, 2],
          tipps: [
            `Am Anfang ziehen sich alle gleich an. Die Kaaba ist ein großer Würfel, um den man herumgehen kann.`,
            `Safa und Marwa sind zwei Hügel. In Mina stehen drei Säulen, in Arafat bleibt man lange an einem Ort.`
          ],
          loesung: `Gleiche Zahlen gehören zusammen.`,
          erklaerung: `Das Gewand zeigt: Vor Gott sind alle gleich. Beim Laufen denken die Pilger an Hagar, die Wasser für ihren Sohn suchte. Die Steine gelten dem Teufel. Danach ist Opferfest.`
        },
        {
          // "spalte" sagt, wohin die Karte gehört (gezählt ab 0)
          art: "sortieren",
          frage: `Vier Wörter für Gott. Welches gehört zu welcher Sprache?`,
          anleitung: `Tippt eine Karte an und dann ihr Feld.`,
          spalten: [`Arabisch: Christen und Muslime`, `Maltesisch: Katholiken auf Malta`, `Hebräisch: Altes Testament`, `Aramäisch: Sprache Jesu`],
          karten: [
            { text: `Elohim`, spalte: 2 },
            { text: `Alla`, spalte: 1 },
            { text: `Elaha`, spalte: 3 },
            { text: `Allah`, spalte: 0 }
          ],
          tipps: [
            `Maltesisch stammt vom Arabischen ab. Die beiden Wörter klingen fast gleich.`,
            `Elohim steht im Alten Testament, Elaha gehört zur Sprache Jesu.`
          ],
          erklaerung: `Die Sprachen sind verwandt, darum klingen die Wörter ähnlich. „Allah“ ist einfach das arabische Wort für Gott. Auch arabische Christen sagen es.`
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
      wissen: `Im Islam hat Gott 99 schöne Namen. Manche klingen sanft, zum Beispiel „der Freund“, andere streng, zum Beispiel „der Richter“. Trotzdem kann kein Mensch Gott ganz beschreiben.`,
      raetsel: [
        {
          // "richtig" ist die Nummer der Antwort (gezählt ab 0)
          art: "fragen",
          frage: `Welcher der 99 Namen passt zu diesem Moment?`,
          antworten: [`Der König`, `Der Allhörende`, `Der Schöpfer`, `Der Ewige`, `Der Vergebende`, `Der Gerechte`],
          fragen: [
            { text: `Samira hat ihre Schwester angelogen. Jetzt tut es ihr leid.`, richtig: 4, tipp: `Sie wünscht sich, dass Gott ihr nicht mehr böse ist.` },
            { text: `Yusuf liegt nachts im Gras und staunt, wie viele Sterne es gibt.`, richtig: 2, tipp: `Er fragt sich, wer das alles gemacht hat.` },
            { text: `Eine alte Frau betet so leise, dass niemand es mitbekommt.`, richtig: 1, tipp: `Sie vertraut darauf, dass Gott sie trotzdem bemerkt.` },
            { text: `Ein Mann wurde betrogen und niemand glaubt ihm.`, richtig: 5, tipp: `Er hofft, dass am Ende jeder bekommt, was ihm zusteht.` }
          ],
          erklaerung: `Jeder Name zeigt eine andere Seite. Mit einer Gebetskette zählen Muslime kurze Gebete, manche sprechen dabei die 99 Namen.`
        },
        {
          art: "sortieren",
          frage: `Welche Namen passen zusammen?`,
          anleitung: `Tippt eine Karte an und dann ihr Feld.`,
          spalten: [`Gott ist mächtig`, `Gott ist gut`, `Gott weiß alles`],
          karten: [
            { text: `Der Allsehende`, spalte: 2 },
            { text: `Der Starke`, spalte: 0 },
            { text: `Der Freund`, spalte: 1 },
            { text: `Der Barmherzige`, spalte: 1 },
            { text: `Der Allwissende`, spalte: 2 },
            { text: `Der König`, spalte: 0 },
            { text: `Der Mächtige`, spalte: 0 },
            { text: `Der Gütige`, spalte: 1 },
            { text: `Der Allhörende`, spalte: 2 }
          ],
          tipps: [
            `Fragt euch: Geht es um Kraft, um Güte oder darum, dass Gott alles mitbekommt?`,
            `Zu jeder Gruppe gehören drei Namen.`
          ],
          erklaerung: `Ein Name allein reicht nicht. Vielleicht habt ihr im Unterricht andere Gruppen gefunden. Auch das kann stimmen.`
        },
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
          erklaerung: `Auf den Stufen seht ihr jetzt die Jahreszahlen. Die Auswanderung 622 heißt Hidschra. Mit ihr beginnt die islamische Zeitrechnung.`
        },
        {
          art: "sortieren",
          frage: `In Medina ist Mohammed Prophet und Politiker. Was gehört wohin?`,
          anleitung: `Tippt eine Karte an und dann ihr Feld.`,
          spalten: [`als Prophet`, `als Politiker`],
          karten: [
            { text: `schließt einen Vertrag`, spalte: 1 },
            { text: `leitet das Gebet`, spalte: 0 },
            { text: `führt Kriege`, spalte: 1 },
            { text: `gibt weiter, was er als Gottes Wort versteht`, spalte: 0 },
            { text: `schlichtet Streit zwischen Stämmen`, spalte: 1 },
            { text: `entfernt die Götterfiguren aus der Kaaba`, spalte: 0 }
          ],
          tipps: [
            `Beim Propheten geht es um Gott, beim Politiker um die Stadt und ihre Menschen.`,
            `Zu jeder Seite gehören drei Tafeln.`
          ],
          erklaerung: `In Medina leitet Mohammed das Gebet und regiert zugleich die Stadt. Nicht alles lässt sich so sauber trennen.`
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
      wissen: `„Koran“ bedeutet Lesung oder Vortrag. Muslime glauben, dass er Gottes Wort ist. Mohammed trug ihn mündlich vor, nach seinem Tod wurde er als Buch gesammelt. Man legt ihn nicht auf den Boden.`,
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
          erklaerung: `Viele Personen kommen in Koran und Bibel vor. Auf Abraham berufen sich Juden, Christen und Muslime.`
        },
        {
          art: "sortieren",
          frage: `Bibel, Koran oder beide? Räumt das Regal ein.`,
          anleitung: `Tippt eine Karte an und dann ihr Feld.`,
          spalten: [`Bibel`, `beide`, `Koran`],
          karten: [
            { text: `Noah baut ein Schiff`, spalte: 1 },
            { text: `114 Suren auf Arabisch`, spalte: 2 },
            { text: `Jesus stirbt am Kreuz`, spalte: 0 },
            { text: `Josef wird in den Brunnen geworfen`, spalte: 1 },
            { text: `Maria bringt ihr Kind unter einer Palme zur Welt`, spalte: 2 },
            { text: `66 Bücher von vielen Menschen`, spalte: 0 },
            { text: `Gott erschafft Adam`, spalte: 1 },
            { text: `Paulus schreibt Briefe`, spalte: 0 },
            { text: `Lange Suren stehen vorn, kurze hinten`, spalte: 2 }
          ],
          tipps: [
            `Noah heißt im anderen Buch Nuh, Josef heißt dort Yusuf.`,
            `In jedes Fach gehören drei Bücher.`
          ],
          erklaerung: `Manche Geschichten stehen in beiden Büchern. Dass Jesus am Kreuz stirbt, steht nur in der Bibel. Die Palme kommt nur im Koran vor.`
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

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
    einzeln: `Ein Teil ist jetzt markiert. Probiert es damit noch einmal.`,
    richtig: `Stimmt.`,
    pruefen: `Prüfen`,
    unvollstaendig: `Setzt erst beide Marken.`,
    weiter: `Weiter`,
    zumRaetsel: `Zum Rätsel`
  },

  kirche: {
    titel: `Und in der Kirche?`,
    umsehen: `Seht euch in der Kirche um. Über die Sterne am Boden könnt ihr gehen. Tippt an, was ihr gefunden habt.`,
    markiert: `Dort ist es. Geht hin und tippt es an.`,
    hier: `In der Moschee`,
    dort: `In der Kirche`,
    // So heißen die Dinge in der Kirche
    namen: {
      garderobe: `Haken für Hüte`, bank: `Bank`, korb: `Korb für die Kollekte`, tuer: `Kirchentür`, baenke: `Bänke`, taufbecken: `Taufbecken`,
      orgel: `Orgel`, kanzel: `Kanzel`, altar: `Altar`, kreuz: `Kreuz`, bibel: `Bibel`, kerzen: `Kerzen`, ostfenster: `Fenster im Osten`, fenster: `buntes Fenster`,
      tuch: `violettes Tuch`, stab: `Hirtenstab`, burg: `Burg`, licht: `Licht`
    },
    // Das steht da, wenn man etwas antippt, das gerade nicht gesucht ist
    dinge: {
      garderobe: `Das sind Haken für Hüte und Mützen.`,
      bank: `Das ist eine kleine Bank am Eingang.`,
      korb: `Das ist der Korb für die Kollekte. Hier wird Geld gesammelt.`,
      tuer: `Das ist die Kirchentür.`,
      baenke: `Das sind die Bänke für die Gemeinde.`,
      taufbecken: `Das ist das Taufbecken.`,
      kanzel: `Das ist die Kanzel. Von hier wird gepredigt.`,
      orgel: `Das ist die Orgel. Sie begleitet den Gesang.`,
      altar: `Das ist der Altar.`,
      kreuz: `Das ist das Kreuz. Es erinnert an Jesus.`,
      bibel: `Das ist die Bibel.`,
      kerzen: `Das sind die Kerzen auf dem Altar.`,
      ostfenster: `Das ist das Fenster über dem Altar.`,
      fenster: `Das ist ein buntes Fenster.`,
      tuch: `Das ist ein violettes Tuch.`,
      stab: `Das ist ein Hirtenstab.`,
      burg: `Das ist eine Burg.`,
      licht: `Das ist ein Licht.`
    }
  },

  /* So ist "kirche" bei jeder Station aufgebaut:
     suche      Aufgabe in der 3D-Kirche
     finden     diese Dinge sind richtig (Namen wie oben), "menge" sagt, wie viele man braucht
     wo         Tipps zum Suchen
     anders     eigener Satz für ein falsches Ding (kann fehlen)
     gefunden   das erfährt man danach
     links, rechts  Beschriftung, wenn Moschee und Kirche nebeneinander stehen
     frage, antworten, tipps, erklaerung  die Frage zum Vergleich */

  zacke: {
    titel: `Ihr habt eine Zacke gefunden.`,
    text: `Ihr Buchstabe ist`
  },

  finale: {
    knopf: `Zum Finale`,
    licht: `Alle acht Zacken leuchten, und der Stern scheint durch die Tür. Auf dem Teppich liegt noch ein Geheimnis. Zeigt, was ihr über den Islam gelernt habt.`,
    los: `Los`,
    raetsel: [
      {
        art: "sortieren",
        frage: `Was sagen Christen und Muslime über Gott?`,
        anleitung3d: `Das Licht aus der Kirche und das Licht des Sterns treffen sich. Legt jede Tafel in das richtige Licht.`,
        spalten: [`nur Christen`, `beide`, `nur Muslime`],
        karten: [
          { text: `Er wird in Jesus Mensch.`, spalte: 0, tipp: `Denkt an Weihnachten. Was feiern Christen da?` },
          { text: `Es gibt nur einen Gott.`, spalte: 1, tipp: `Das steht in der Schahada. Und im Glaubensbekenntnis der Kirche?` },
          { text: `Er offenbart den Koran.`, spalte: 2, tipp: `Für wen ist der Koran Gottes Wort?` },
          { text: `Er hat die Welt erschaffen.`, spalte: 1, tipp: `So beginnt die Bibel. Und einer der 99 Namen heißt: Der Schöpfer.` },
          { text: `Er hat keinen Sohn.`, spalte: 2, tipp: `Wer nennt Jesus Gottes Sohn und wer nicht?` },
          { text: `Er ist der Gott Abrahams.`, spalte: 1, tipp: `Abraham heißt in dem einen Buch Abraham. Und in dem anderen?` },
          { text: `Er ist Vater, Sohn und Heiliger Geist.`, spalte: 0, tipp: `Welcher Name gehörte nicht zu den 99 Namen?` },
          { text: `Er ist barmherzig und gerecht.`, spalte: 1, tipp: `Beides sind Namen aus dem Islam. Was erzählt die Bibel über Gott?` }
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
          { text: `Jede Moschee hat einen Turm.`, richtig: 1, erklaerung: `Diese hier hat keinen.` }
        ],
        erklaerung: `Zu jedem Satz gehört ein Buchstabe. Jetzt fehlt nur noch das Wort.`
      }
    ],
    anleitung3d: `Tippt die Buchstaben auf dem Teppich nacheinander an.`,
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
    wechsel: `Jetzt ist die andere Person am iPad.`,
    tafelHinweis: `Tippt eine Holztafel an und dann die Tür.`,
    sortHinweis: `Tippt ein Teil an und dann seinen Platz.`,
    naeher: `Geht näher heran.`,
    fehltNoch: `Es fehlt noch etwas.`,
    gefundenZahl: `Gefunden:`,
    setzen: [`Hier beginnt das Fasten`, `Hier endet das Fasten`],
    himmelsrichtungen: [`N`, `O`, `S`, `W`],
    schaut: `Dort entlang`,
    plan: `Plan`,
    planText: `Tippt auf einen Stern, um dorthin zu gehen.`,
    planOrt: `Ihr seid hier`,
    planRaeume: { hof: `Hof`, gebetsraum: `Gebetsraum` },
    planZu: `Öffnet zuerst die Tür.`,
    planGeloest: `geschafft`,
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
     NACHLESEN: das Wissen zu jedem Rätsel, erreichbar über den Knopf „Nachlesen“
     raetsel  ein Eintrag für jedes Rätsel der Station, in derselben Reihenfolge
     kirche   für die Suche und die Frage in der Kirche
     Jeder Absatz ist entweder ein Text oder ein Paar aus Stichwort und Text.
     ---------------------------------------------------------------- */
  nachlesen: {
    knopf: `Nachlesen`,
    zurueck: `Zurück zum Rätsel`,
    1: {
      raetsel: [
        { titel: `Der Friedensgruß`, text: [
          [`Salam`, `Das heißt Friede.`],
          [`Salam aleikum`, `So grüßt man. Es heißt: Friede sei mit euch.`],
          [`Die Antwort`, `Man gibt den Frieden zurück: Und mit euch sei Friede. „Wa aleikum“ heißt „und mit euch“.`],
          [`Mubarak`, `Das heißt gesegnet. Man sagt es an besonderen Tagen, zum Beispiel an einem Fest.`]
        ] },
        { titel: `Warum der Teppich sauber bleibt`, text: [
          `Muslime berühren beim Beten mit der Stirn den Boden. Darum darf kein Schmutz von der Straße auf den Teppich kommen.`,
          [`Gebetsteppich`, `Auf ihm betet man.`],
          [`Gebetskette`, `Mit ihr zählt man kurze Gebete.`]
        ] }
      ],
      kirche: { titel: `Moschee und Kirche betreten`, text: [
        `Moschee und Kirche sind besondere Orte. Hier beten Menschen zu Gott. Mit kleinen Zeichen zeigen sie, dass ihnen der Ort wichtig ist.`,
        [`In der Moschee`, `Man zieht die Schuhe aus.`],
        [`In der Kirche`, `Die Schuhe bleiben an. Viele Männer nehmen Hut oder Mütze ab.`]
      ] }
    },
    2: {
      raetsel: [
        { titel: `Waschen vor dem Gebet`, text: [
          `Die Reihenfolge steht im Koran in Sure 5,6. Zuerst wäscht man das Gesicht. Dann kommen die Hände und die Arme bis zum Ellbogen. Danach streicht man mit den nassen Händen über den Kopf. Zum Schluss sind die Füße dran.`,
          `Das Waschen macht nicht nur sauber. Man lässt den Alltag hinter sich und bereitet sich auf Gott vor.`
        ] }
      ],
      kirche: { titel: `Wasser in der Kirche`, text: [
        [`Taufe`, `Mit der Taufe gehört ein Mensch zur christlichen Gemeinschaft. Sie gilt für das ganze Leben und wird nicht wiederholt.`],
        [`Taufbecken`, `So heißt das Becken mit dem Wasser für die Taufe.`],
        [`In der Moschee`, `Muslime waschen sich immer wieder, nämlich vor dem Gebet.`]
      ] }
    },
    3: {
      raetsel: [
        { titel: `Zakat, die Abgabe`, text: [
          `Zakat ist eine der fünf Säulen. Wer genug besitzt, gibt einmal im Jahr einen festen Teil ab, meist 2,5 Prozent vom Ersparten.`,
          [`So rechnet ihr`, `Teilt das Ersparte durch 100. Das ist ein Prozent. Nehmt das Ergebnis dann mal 2,5.`],
          [`Beispiel`, `Von 1000 Euro sind 10 Euro ein Prozent. 2,5 Prozent sind dann 25 Euro.`]
        ] },
        { titel: `Die fünf Säulen`, text: [
          `Fünf Pflichten tragen das Leben der Muslime wie Säulen ein Dach.`,
          [`Schahada`, `Man bekennt: Es gibt keinen Gott außer Gott, und Mohammed ist sein Gesandter.`],
          [`Salat`, `Man betet fünfmal am Tag.`],
          [`Zakat`, `Man gibt einen Teil vom Ersparten ab.`],
          [`Saum`, `Man fastet im Monat Ramadan.`],
          [`Hadsch`, `Man pilgert einmal im Leben nach Mekka, wenn man es kann.`]
        ] }
      ],
      kirche: { titel: `Geben in Moschee und Kirche`, text: [
        [`Zakat`, `Das ist eine Pflicht. Der Anteil ist festgelegt, meist 2,5 Prozent vom Ersparten im Jahr.`],
        [`Kollekte`, `So heißt das Geld, das im Gottesdienst gesammelt wird, oft in einem Korb am Ausgang. Sie ist freiwillig, und niemand schreibt einen Betrag vor.`]
      ] }
    },
    4: {
      raetsel: [
        { titel: `Ein Fastentag im Ramadan`, text: [
          `Wer fastet, isst und trinkt tagsüber nichts.`,
          [`Beginn`, `Das Fasten beginnt mit der Morgendämmerung. Dann wird der Himmel langsam hell, aber die Sonne ist noch nicht zu sehen.`],
          [`Ende`, `Das Fasten endet mit dem Sonnenuntergang. Danach essen viele gemeinsam.`]
        ] },
        { titel: `Wer fastet und wer nicht`, text: [
          `Gesunde Erwachsene sollen im Ramadan fasten. Das Fasten soll aber niemandem schaden. Darum gibt es Ausnahmen.`,
          [`Ausnahmen`, `Kleine Kinder, Kranke, Schwangere und Menschen auf Reisen müssen nicht fasten.`]
        ] }
      ],
      kirche: { titel: `Fasten bei Christen und Muslimen`, text: [
        [`Fastenzeit vor Ostern`, `Viele Christen verzichten in diesen Wochen auf etwas Bestimmtes, zum Beispiel auf Süßes. Alles andere essen sie weiter. Die Farbe dieser Zeit ist Violett.`],
        [`Ramadan`, `Wer fastet, isst und trinkt von der Morgendämmerung bis zum Sonnenuntergang nichts.`]
      ] }
    },
    5: {
      raetsel: [
        { titel: `Die Gebetsrichtung`, text: [
          `Muslime beten in Richtung der Kaaba. Sie steht in der Stadt Mekka in Saudi-Arabien.`,
          [`Himmelsrichtungen auf der Karte`, `Oben ist Norden, rechts Osten, unten Süden und links Westen. Was rechts unten liegt, liegt im Südosten.`],
          [`So findet ihr die Richtung`, `Sucht auf der Karte Schleswig-Holstein und dann Mekka. Überlegt, wohin ihr von uns aus gehen müsstet.`]
        ] },
        { titel: `Die Pilgerfahrt nach Mekka`, text: [
          [`Vor Mekka`, `Die Pilger ziehen weiße Gewänder an. So sehen alle gleich aus.`],
          [`Kaaba`, `Sie gehen siebenmal um das würfelförmige Gebäude herum.`],
          [`Safa und Marwa`, `Zwischen diesen zwei Hügeln laufen sie siebenmal hin und her. Sie denken an Hagar, die Wasser für ihren Sohn suchte.`],
          [`Ebene Arafat`, `Dort bleiben sie bis zum Abend und beten.`],
          [`Mina`, `Sie werfen kleine Steine auf Säulen. Die Steine gelten dem Teufel.`]
        ] },
        { titel: `Das Wort für Gott`, text: [
          [`Arabisch`, `In dieser Sprache ist der Koran geschrieben. Muslime und arabische Christen sagen Allah.`],
          [`Maltesisch`, `Die Sprache stammt vom Arabischen ab. Katholiken auf Malta sagen Alla, ohne h am Ende.`],
          [`Hebräisch`, `In dieser Sprache ist fast das ganze Alte Testament geschrieben. Dort steht Elohim.`],
          [`Aramäisch`, `Das war die Sprache Jesu. Gott heißt dort Elaha.`]
        ] }
      ],
      kirche: { titel: `Zwei Räume, zwei Richtungen`, text: [
        [`Gebetsraum der Moschee`, `Der Boden ist frei zum Beten. Eine Nische zeigt nach Mekka. Auch eine Kanzel, Lampen und den Koran gibt es hier.`],
        [`Kirche`, `Die Gemeinde sitzt auf Bänken. Vorn steht der Altar mit dem Kreuz. Dazu kommen Taufbecken und Orgel.`],
        [`Osten`, `Im Osten geht die Sonne auf. Das Licht am Morgen erinnert Christen an die Auferstehung Jesu. Viele alte Kirchen zeigen darum nach Osten.`]
      ] }
    },
    6: {
      raetsel: [
        { titel: `Was die Namen bedeuten`, text: [
          [`Der König`, `Gott herrscht über alles.`],
          [`Der Allhörende`, `Gott hört alles, auch das Leiseste.`],
          [`Der Schöpfer`, `Gott hat die ganze Welt gemacht.`],
          [`Der Ewige`, `Gott war schon immer da und wird immer da sein.`],
          [`Der Vergebende`, `Gott verzeiht Menschen, die etwas bereuen.`],
          [`Der Gerechte`, `Gott sorgt dafür, dass jeder bekommt, was ihm zusteht.`]
        ] },
        { titel: `Drei Gruppen von Namen`, text: [
          [`Gott ist mächtig`, `Diese Namen erzählen von Kraft und Herrschaft.`],
          [`Gott ist gut`, `Diese Namen erzählen, dass Gott hilft, verzeiht und den Menschen nah ist.`],
          [`Gott weiß alles`, `Diese Namen erzählen, dass Gott nichts entgeht. Er sieht, hört und kennt alles.`],
          [`Barmherzig`, `Barmherzig ist, wer Mitleid hat, hilft und verzeiht.`],
          [`Gütig`, `Gütig ist, wer freundlich ist und es gut mit anderen meint.`]
        ] },
        { titel: `Die 99 Namen und der Name der Christen`, text: [
          [`Im Islam`, `Die 99 Namen erzählen, wie Gott ist und was er tut. Er erschafft, er vergibt, er ist barmherzig. Gott ist einzig. Er hat keine Kinder und keine Familie.`],
          [`Im Christentum`, `Christen nennen Jesus Gottes Sohn. Ihr wichtigstes Gebet ist das Vaterunser.`]
        ] }
      ],
      kirche: { titel: `Bilder für Gott`, text: [
        [`Hirte`, `Er führt seine Schafe zu Gras und Wasser und passt auf sie auf. Dabei trägt er einen Stab.`],
        [`Burg`, `Sie schützt vor Gefahr.`],
        [`Licht`, `Es zeigt im Dunkeln den Weg.`],
        [`Namen und Bilder`, `Der Islam kennt 99 schöne Namen, die Bibel viele Bilder. Jeder Name und jedes Bild zeigt nur eine Seite von Gott. Vater nennen ihn nur Christen.`]
      ] }
    },
    7: {
      raetsel: [
        { titel: `Mohammeds Leben`, text: [
          `Mohammed wird um 570 in Mekka geboren. Um 595 heiratet er Chadidscha. Im Jahr 610 empfängt er nach dem Glauben der Muslime die erste Offenbarung. In Mekka bekommt er viele Gegner. Darum wandert er 622 nach Medina aus. Acht Jahre später, 630, kehrt er nach Mekka zurück. 632 stirbt er in Medina.`,
          [`Hidschra`, `So heißt die Auswanderung nach Medina. Mit ihr beginnt die islamische Zeitrechnung.`]
        ] },
        { titel: `Prophet und Politiker`, text: [
          [`Ein Prophet`, `Er gibt weiter, was er als Gottes Wort versteht. Er ruft Menschen zum Glauben und zum Gebet. Mohammed lehrt: Es gibt nur einen Gott. Figuren von anderen Göttern lehnt er ab.`],
          [`Ein Politiker`, `Er regelt das Zusammenleben in der Stadt. Er schließt Verträge, schlichtet Streit und entscheidet über Krieg und Frieden.`]
        ] }
      ],
      kirche: { titel: `Predigt in Moschee und Kirche`, text: [
        [`Minbar`, `So heißt die Kanzel in der Moschee. Hier predigt der Imam beim gemeinsamen Gebet am Freitag.`],
        [`Kanzel`, `Das ist der erhöhte Platz für die Predigt in der Kirche. Die meisten Gottesdienste sind am Sonntag.`],
        [`Altar`, `Hier wird gebetet und Abendmahl gefeiert.`]
      ] }
    },
    8: {
      raetsel: [
        { titel: `Wie der Koran entstand`, text: [
          `Muslime erzählen: Mohammed zieht sich zum Nachdenken in eine Höhle am Berg Hira zurück. Dort erscheint ihm der Engel Gabriel und befiehlt: „Lies!“ Zitternd kommt Mohammed nach Hause. Seine Frau Chadidscha glaubt ihm als Erste.`,
          `Dann trägt er die Worte in Mekka vor, und viele lernen sie auswendig. Papier ist selten. Darum halten Schreiber die Worte auf Knochen und Leder fest. Nach Mohammeds Tod werden sie zu einem Buch gesammelt.`
        ] },
        { titel: `Personen in Koran und Bibel`, text: [
          `Viele Personen kommen in beiden Büchern vor. Ihre Namen klingen oft ähnlich.`,
          [`Ibrahim`, `der Stammvater, auf den sich Juden, Christen und Muslime berufen`],
          [`Musa`, `Er führte sein Volk aus Ägypten.`],
          [`Maryam und Isa`, `Sie ist die Mutter, er ist ihr Sohn. Im Islam ist er ein Prophet.`],
          [`Nuh`, `Er baute ein großes Schiff.`],
          [`Dschibril`, `der Engel, der Mohammed die Offenbarung brachte`]
        ] },
        { titel: `Bibel und Koran`, text: [
          [`Die Bibel`, `Sie besteht aus 66 Büchern, geschrieben von vielen Menschen. Dazu gehören die Briefe von Paulus. Sie erzählt, wie Jesus am Kreuz stirbt.`],
          [`Der Koran`, `Er hat 114 Suren auf Arabisch. Die langen stehen vorn, die kurzen hinten. Er erzählt, wie Maria ihr Kind unter einer Palme bekommt.`],
          [`In beiden Büchern`, `Von Adam, Noah und Josef erzählen Bibel und Koran.`]
        ] }
      ],
      kirche: { titel: `Heilige Bücher und Jesus`, text: [
        [`Die Bibel`, `In der Kirche liegt sie meist vorn auf dem Altar, wo alle sie sehen.`],
        [`Der Koran`, `Er liegt auf einem Buchständer, nicht auf dem Boden.`],
        [`Jesus`, `Er kommt in beiden Büchern vor. Für Christen ist er Gottes Sohn. Im Koran heißt er Isa. Muslime verehren ihn als Propheten, wie Ibrahim und Musa.`]
      ] }
    },
    9: {
      raetsel: [
        { titel: `Was Christen und Muslime glauben`, text: [
          [`Beide`, `Es gibt nur einen Gott. Er hat die Welt erschaffen, ist barmherzig und gerecht. Beide berufen sich auf Abraham.`],
          [`Christen`, `Gott wird in Jesus Mensch. Sie sprechen von Vater, Sohn und Heiligem Geist.`],
          [`Muslime`, `Gott hat keinen Sohn. Der Koran ist sein Wort.`]
        ] },
        { titel: `Der Islam auf einen Blick`, text: [
          [`Personen`, `Jesus heißt im Koran Isa, Abraham heißt Ibrahim. Beide sind auch für Muslime wichtig.`],
          [`Koran`, `Muslime glauben, dass er Gottes Wort ist. Mohammed hat es weitergegeben.`],
          [`Ramadan`, `Gefastet wird am Tag, von der Morgendämmerung bis zum Sonnenuntergang.`],
          [`Muslime weltweit`, `Die meisten leben in Asien, zum Beispiel in Indonesien und Pakistan. Araber sind nur ein kleiner Teil.`],
          [`Kopftuch`, `Manche Musliminnen tragen eines, andere nicht.`],
          [`Islam und Islamismus`, `Der Islam ist eine Religion. Islamismus ist eine politische Richtung, die sich auf ihn beruft.`],
          [`Moschee`, `Viele Moscheen haben einen Turm, das Minarett. Nötig ist er nicht.`]
        ] },
        { titel: `Das Wort in den Zacken`, text: [
          `Jede Station hat euch einen Buchstaben gebracht: B, N, C, A, A, R, H und N.`,
          `Jeder Buchstabe wird genau einmal gebraucht. A und N gibt es zweimal.`,
          `Denkt an die Moschee und die Kirche. Beide stehen in derselben Stadt.`
        ] }
      ]
    }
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
          // "ding" ist der Gegenstand in der 3D-Moschee
          art: "mehrfach",
          frage: `Der Teppich drinnen soll sauber bleiben. Was bleibt draußen?`,
          anleitung: `Tippt alles an, was draußen bleibt.`,
          anleitung3d: `Tippt ein Ding an und dann das Regal oder den Korb.`,
          antworten: [
            { text: `blaue Schuhe`, ding: "schuh0", richtig: true, tipp: `Womit seid ihr gerade über die Straße gelaufen?` },
            { text: `Gebetskette`, ding: "kette", tipp: `Wozu benutzt man sie? Der Name verrät es.` },
            { text: `rote Schuhe`, ding: "schuh1", richtig: true, tipp: `Womit läuft man über die Straße?` },
            { text: `Fußball`, ding: "ball", richtig: true, tipp: `Wo hat er wohl zuletzt gelegen?` },
            { text: `Gebetsteppich`, ding: "rolle", tipp: `Wozu benutzt man ihn? Der Name verrät es.` }
          ],
          ziele: [`bleibt draußen`, `darf hinein`],
          tipps: [
            `Woran klebt Schmutz von der Straße?`,
            `Drei Dinge bleiben draußen, zwei braucht man zum Beten.`
          ],
          erklaerung: `An Schuhen und Ball klebt Schmutz. Drinnen berühren Muslime beim Beten mit der Stirn den Boden, deshalb bleibt beides draußen.`
        }
      ],
      kirche: {
        suche: `Was legen viele Männer ab, wenn sie in die Kirche kommen? Findet den Platz dafür.`,
        finden: ["garderobe"],
        wo: [`Man legt es gleich am Eingang ab. Dreht euch um.`, `Es sitzt auf dem Kopf.`],
        gefunden: `In der Kirche behält man die Schuhe an. Männer nehmen aber oft Mütze oder Hut ab.`,
        links: `Schuhe ausziehen`, rechts: `Hut oder Mütze abnehmen`,
        frage: `Schuhe aus, Hut ab. Was ist an beiden Orten gleich?`,
        antworten: [
          { text: `Man macht es sich bequem.` },
          { text: `Man zeigt Respekt vor dem Ort.`, richtig: true },
          { text: `Man schützt sich vor Regen.` }
        ],
        tipps: [
          `Überlegt, warum man die Schuhe auszieht oder den Hut abnimmt.`,
          `An beiden Orten geht es um Gott.`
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
          suchen3d: `Vier Kacheln fehlen am Waschplatz. Sie liegen hier im Hof. Findet sie.`,
          frage3d: `Womit fängt man an? Hängt die Kacheln von links nach rechts über die Wasserhähne.`,
          pruefen3d: `Wasser aufdrehen`,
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
        suche: `Auch in der Kirche gibt es einen besonderen Platz mit Wasser. Findet ihn.`,
        finden: ["taufbecken"],
        wo: [`Geht nach vorn zum Altar.`, `Das Wasser steht in einem Becken aus Stein, links vom Altar.`],
        gefunden: `Das ist das Taufbecken. Mit der Taufe gehört ein Mensch zur christlichen Gemeinschaft.`,
        links: `Waschen vor dem Gebet`, rechts: `Wasser bei der Taufe`,
        frage: `Muslime waschen sich vor jedem Gebet. Wie oft wird ein Christ getauft?`,
        antworten: [
          { text: `einmal im Leben`, richtig: true },
          { text: `jeden Sonntag` },
          { text: `jedes Jahr zu Ostern` }
        ],
        tipps: [
          `Viele Christen werden als Baby getauft.`,
          `Die Taufe gilt für immer.`
        ],
        erklaerung: `Getauft wird man nur einmal. In der Moschee bereitet das Waschen auf das Gebet vor, in der Kirche gehört Wasser zur Taufe.`
      }
    },

    3: {
      name: `Spendenkasse`,
      buchstabe: `C`,
      wissen: `Zakat ist eine der fünf Säulen. Wer genug besitzt, gibt einmal im Jahr einen festen Teil ab, meist 2,5 Prozent vom Ersparten. Das hilft zum Beispiel Armen. Andere Spenden kommen freiwillig dazu.`,
      raetsel: [
        {
          art: "schloss",
          schild3d: `4000 Euro von Frau Yıldız`,
          frage3d: `Jede der 40 Münzen steht für 100 Euro. Wie viel Zakat gibt Frau Yıldız?`,
          frage: `Frau Yıldız hat 4000 Euro gespart. Wie viel Zakat gibt sie?`,
          loesung: "100",
          einheit: `Euro`,
          tipps: [
            `Rechnet erst ein Prozent aus.`,
            `Ein Prozent sind 40 Euro. Ihr braucht zweieinhalb davon.`
          ],
          erklaerung: `Ein Prozent sind 40 Euro. Zweieinhalb mal 40 Euro sind 100 Euro.`,
          erklaerung3d: `Zweieinhalb mal 40 Euro sind 100 Euro. Das ist eine Münze. 39 bleiben liegen.`
        },
        {
          art: "mehrfach",
          frage: `Zakat ist eine der fünf Säulen. Welche fünf tragen den Islam?`,
          anleitung: `Tippt die fünf Säulen an.`,
          frage3d: `Das Dach steht schief. Welche fünf Säulen tragen den Islam?`,
          anleitung3d: `Tippt ein Brett an und dann eine Säule.`,
          antworten: [
            { text: `Salat: Gebet`, richtig: true },
            { text: `Hidschab: Kopftuch`, tipp: `Ist das etwas, das man tut, oder ein Kleidungsstück?` },
            { text: `Hadsch: Pilgerfahrt`, richtig: true },
            { text: `Zakat: Abgabe`, richtig: true },
            { text: `Schahada: Bekenntnis`, richtig: true },
            { text: `Minarett: Turm`, tipp: `Ist das etwas, das man tut, oder ein Bauwerk?` },
            { text: `Saum: Fasten`, richtig: true }
          ],
          urteilFalsch: `keine der fünf Säulen`,
          tipps: [
            `Die Säulen sind Dinge, die Muslime tun, keine Kleidung und kein Bauwerk.`,
            `Bekennen, beten, geben, fasten und reisen gehören dazu.`
          ],
          erklaerung: `Die erste Säule ist die Schahada: Es gibt keinen Gott außer Gott, und Mohammed ist sein Gesandter. Dann folgen Salat, Zakat, Saum und Hadsch.`
        }
      ],
      kirche: {
        suche: `Auch in der Kirche wird für andere gesammelt. Wo kommt das Geld hinein?`,
        finden: ["korb"],
        wo: [`Viele geben etwas, wenn sie die Kirche verlassen.`, `Schaut auf den kleinen Tisch neben der Tür.`],
        gefunden: `In den Korb kommt die Kollekte. So heißt das Geld, das im Gottesdienst gesammelt wird.`,
        links: `Zakat, einmal im Jahr`, rechts: `Kollekte im Gottesdienst`,
        frage: `Frau Yıldız gibt 100 Euro Zakat. Wie viel muss Herr Petersen in die Kollekte geben?`,
        antworten: [
          { text: `auch 100 Euro` },
          { text: `2,5 Prozent vom Ersparten` },
          { text: `Das entscheidet er selbst.`, richtig: true }
        ],
        tipps: [
          `Neben dem Korb steht kein Preis.`,
          `Bei der Kollekte rechnet niemand nach.`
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
          anleitung3d: `Zieht die Sonne über den Himmel und setzt beide Marken.`,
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
          frage3d: `Es ist Mittag im Ramadan. Wer muss nicht fasten?`,
          anleitung3d: `Tippt die Platzkarten an und stellt dort einen Teller hin.`,
          antworten: [
            { text: `ein kleines Kind`, richtig: true },
            { text: `ein gesunder Erwachsener` },
            { text: `eine Schwangere`, richtig: true },
            { text: `eine Reisende`, richtig: true },
            { text: `eine gesunde Studentin` },
            { text: `ein Kranker`, richtig: true }
          ],
          urteilRichtig: `muss nicht fasten`,
          urteilFalsch: `fastet`,
          tipps: [
            `Fasten soll niemanden krank machen.`,
            `Es sind vier. Auch wer unterwegs ist, gehört dazu.`
          ],
          erklaerung: `Kleine Kinder, Schwangere, Kranke und Reisende müssen nicht fasten. Am Ende des Ramadan wird das Zuckerfest gefeiert.`
        }
      ],
      kirche: {
        suche: `Auch Christen kennen eine Fastenzeit. Dann ist etwas in der Kirche violett. Findet es.`,
        finden: ["tuch"],
        anders: { altar: `Das ist der Altar. Seht euch genau an, was an ihm hängt.` },
        wo: [`Geht nach vorn.`, `Es hängt am Altar und ist aus Stoff.`],
        gefunden: `Violett steht für die Wochen vor Ostern. Viele Christen verzichten dann auf etwas Bestimmtes, zum Beispiel Süßes.`,
        links: `Fasten im Ramadan`, rechts: `Fastenzeit vor Ostern`,
        frage: `Lea isst bis Ostern keine Süßigkeiten, Emir fastet im Ramadan. Beide sitzen mittags in der Mensa. Was passiert?`,
        antworten: [
          { text: `Beide essen nichts.` },
          { text: `Lea isst zu Mittag, Emir wartet bis zum Abend.`, richtig: true },
          { text: `Emir isst zu Mittag, Lea wartet bis Ostern.` }
        ],
        tipps: [
          `Worauf verzichtet Lea genau?`,
          `Im Ramadan wird erst nach Sonnenuntergang gegessen.`
        ],
        erklaerung: `Wer im Ramadan fastet, isst und trinkt tagsüber nichts. Christen verzichten vor Ostern oft nur auf etwas Bestimmtes.`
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
          anleitung3d: `Zieht am Teppich. Der Kompass zeigt Norden, die Landkarte hängt neben der Tür.`,
          zurKarte: `Landkarte ansehen`, zumTeppich: `Zurück zum Teppich`,
          erklaerung3d: `Von hier aus liegt Mekka im Südosten. Die Nische in der Wand zeigt nach Mekka. Der ganze Raum ist danach gebaut.`,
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
          frage3d: `Hier steht der Weg der Pilger als Modell. Was tun sie wo?`,
          anleitung3d: `Dreht die Modelle mit dem Finger. Zieht dann jede Holztafel zu ihrem Ort.`,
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
          // Ein eigener Tipp für jedes Paar, in derselben Reihenfolge wie oben
          tippsEinzeln: [
            `Das macht man, bevor die Pilgerfahrt richtig losgeht.`,
            `Dafür braucht man ein Gebäude, um das man im Kreis gehen kann.`,
            `Dafür braucht man zwei Orte. Achtet auf das kleine Wort „und“.`,
            `Dafür braucht man viel Platz und bleibt lange dort.`,
            `Achtet auf das Modell: Wo stehen Säulen?`
          ],
          tipps: [
            `Die Kaaba ist ein großer Würfel, Safa und Marwa sind zwei Hügel, und in Mina stehen drei Säulen.`,
            `Am Anfang ziehen sich alle gleich an. In Arafat bleibt man lange an einem Ort.`
          ],
          loesung: `Gleiche Zahlen gehören zusammen.`,
          erklaerung: `Das Gewand zeigt: Vor Gott sind alle gleich. Beim Laufen denken die Pilger an Hagar, die Wasser für ihren Sohn suchte. Die Steine gelten dem Teufel. Danach ist Opferfest.`
        },
        {
          // "spalte" sagt, wohin die Karte gehört (gezählt ab 0)
          art: "sortieren",
          frage: `Vier Wörter für Gott. Welches gehört zu welcher Sprache?`,
          anleitung3d: `Dreht die Modelle mit dem Finger. Zieht dann jedes Wort zu seiner Sprache.`,
          spalten: [`Arabisch: Christen und Muslime`, `Maltesisch: Katholiken auf Malta`, `Hebräisch: Altes Testament`, `Aramäisch: Sprache Jesu`],
          karten: [
            { text: `Elohim`, spalte: 2, tipp: `So wird Gott schon auf den ersten Seiten der Bibel genannt.` },
            { text: `Alla`, spalte: 1, tipp: `Es klingt wie Allah, hat am Ende aber kein h. Die Sprache ist nah verwandt.` },
            { text: `Elaha`, spalte: 3, tipp: `So ähnlich könnte Jesus Gott genannt haben.` },
            { text: `Allah`, spalte: 0, tipp: `In welcher Sprache ist der Koran geschrieben?` }
          ],
          tipps: [
            `Maltesisch stammt vom Arabischen ab. Die beiden Wörter klingen fast gleich.`,
            `Elohim steht im Alten Testament, Elaha gehört zur Sprache Jesu.`
          ],
          erklaerung: `Die Sprachen sind verwandt, darum klingen die Wörter ähnlich. „Allah“ ist einfach das arabische Wort für Gott. Auch arabische Christen sagen es.`
        }
      ],
      kirche: {
        suche: `Findet drei Dinge, die es im Gebetsraum der Moschee nicht gibt.`,
        finden: ["baenke", "altar", "kreuz", "taufbecken", "orgel"], menge: 3,
        anders: {
          kanzel: `Eine Kanzel gibt es in der Moschee auch. Dort heißt sie Minbar.`,
          bibel: `Ein heiliges Buch gibt es in der Moschee auch, den Koran.`,
          kerzen: `Licht gibt es in der Moschee auch. Dort hängen Lampen.`,
          fenster: `Fenster gibt es in der Moschee auch.`,
          ostfenster: `Fenster gibt es in der Moschee auch.`,
          tuer: `Eine Tür hat die Moschee auch.`,
          korb: `Gespendet wird in der Moschee auch.`,
          garderobe: `Etwas ablegen kann man in der Moschee auch, nämlich die Schuhe.`,
          bank: `Diese kleine Bank gehört zum Eingang. Sucht größere Dinge.`
        },
        wo: [`Oben links könnt ihr zwischen Kirche und Moschee wechseln.`, `Worauf sitzt die Gemeinde? Und was steht ganz vorn?`],
        gefunden: `Bänke, Altar, Kreuz, Taufbecken und Orgel gibt es im Gebetsraum der Moschee nicht. Dort ist der Boden frei zum Beten.`,
        links: `Alle beten nach Mekka`, rechts: `Der Altar steht im Osten`,
        frage: `Beide Räume zeigen in eine Richtung. Warum zeigen viele alte Kirchen nach Osten?`,
        antworten: [
          { text: `Dort geht die Sonne auf.`, richtig: true },
          { text: `Dort liegt Rom.` },
          { text: `Dort liegt die Kaaba.` }
        ],
        tipps: [
          `Seht euch das große Fenster über dem Altar an. Was scheint morgens hindurch?`,
          `Das Licht am Morgen erinnert Christen an die Auferstehung Jesu.`
        ],
        erklaerung: `Die aufgehende Sonne erinnert Christen an die Auferstehung Jesu. Muslime richten sich nach der Kaaba in Mekka.`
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
          anleitung3d: `Tippt die Perle mit dem passenden Namen an.`,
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
          frage3d: `Welche Namen passen zusammen? Bringt die drei Lampen zum Leuchten.`,
          anleitung3d: `Hängt jeden Namen unter die passende Lampe.`,
          spalten: [`Gott ist mächtig`, `Gott ist gut`, `Gott weiß alles`],
          karten: [
            { text: `Der Allsehende`, spalte: 2, tipp: `Wer alles sieht, bekommt alles mit.` },
            { text: `Der Starke`, spalte: 0, tipp: `Denkt an Kraft.` },
            { text: `Der Freund`, spalte: 1, tipp: `Wie ist ein Freund zu euch?` },
            { text: `Der Barmherzige`, spalte: 1, tipp: `Barmherzig ist, wer anderen hilft und verzeiht.` },
            { text: `Der Allwissende`, spalte: 2, tipp: `Welches Wort steckt in dem Namen?` },
            { text: `Der König`, spalte: 0, tipp: `Was hat ein König, was andere nicht haben?` },
            { text: `Der Mächtige`, spalte: 0, tipp: `Welches Wort steckt in dem Namen?` },
            { text: `Der Gütige`, spalte: 1, tipp: `Welches kurze Wort steckt in „Güte“?` },
            { text: `Der Allhörende`, spalte: 2, tipp: `Wer alles hört, dem entgeht nichts.` }
          ],
          tipps: [
            `Fragt euch: Geht es um Kraft, um Güte oder darum, dass Gott alles mitbekommt?`,
            `Zu jeder Gruppe gehören drei Namen.`
          ],
          erklaerung: `Ein Name allein reicht nicht. Vielleicht habt ihr im Unterricht andere Gruppen gefunden. Auch das kann stimmen.`
        },
        {
          art: "auswahl", form: "kacheln",
          suchen3d: `Vier Kacheln mit Namen hängen an den Wänden. Eine gehört nicht zu den 99 Namen. Geht hin und nehmt sie ab.`,
          kirche3d: `Hier passt die Kachel. Tippt auf das leere Feld.`,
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
        suche: `In Psalm 23 heißt es über Gott: „Er führt mich zum frischen Wasser.“ Welches Bild an der Wand passt?`,
        finden: ["stab"],
        anders: { burg: `Eine Burg schützt. Wer aber führt zum Wasser?`, licht: `Ein Licht zeigt den Weg. Hier geht aber jemand voran.` },
        wo: [`Wer führt seine Tiere zum Trinken?`, `Ein Hirte hat immer einen Stab dabei.`],
        gefunden: `„Der Herr ist mein Hirte“, so beginnt der Psalm. Die Bibel hat viele Bilder für Gott: Hirte, Burg, Licht, Vater.`,
        namen: [`Der Barmherzige`, `Der Schöpfer`, `Der Vergebende`, `Der Freund`],
        links: `99 schöne Namen`, rechts: `viele Bilder aus der Bibel`,
        frage: `Welchen Satz können Christen und Muslime beide sagen?`,
        antworten: [
          { text: `Gott ist unser Vater.` },
          { text: `Gott hat genau 99 Namen.` },
          { text: `Kein Wort kann Gott ganz beschreiben.`, richtig: true }
        ],
        tipps: [
          `Einen der Namen habt ihr vorhin in die Kirche gebracht.`,
          `Warum gibt es so viele Namen und Bilder und nicht nur eines?`
        ],
        erklaerung: `Im Islam gibt es 99 schöne Namen, in der Bibel viele Bilder. Jedes zeigt nur eine Seite von Gott.`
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
          frage3d: `Hängt Mohammeds Leben an das Geländer, das Älteste nach unten.`,
          erklaerung: `Auf den Stufen seht ihr jetzt die Jahreszahlen. Die Auswanderung 622 heißt Hidschra. Mit ihr beginnt die islamische Zeitrechnung.`
        },
        {
          art: "sortieren",
          frage: `In Medina ist Mohammed Prophet und Politiker. Was gehört wohin?`,
          anleitung3d: `Legt jede Tafel auf die richtige Seite der Waage. Was wiegt am Ende mehr?`,
          erklaerung3d: `Beide Seiten wiegen gleich viel. In Medina leitet Mohammed das Gebet und regiert zugleich die Stadt. Nicht alles lässt sich so sauber trennen.`,
          spalten: [`als Prophet`, `als Politiker`],
          karten: [
            { text: `schließt einen Vertrag`, spalte: 1, tipp: `Wer schließt heute Verträge zwischen Städten oder Ländern?` },
            { text: `leitet das Gebet`, spalte: 0, tipp: `Geht es hier um Gott oder um die Stadt?` },
            { text: `führt Kriege`, spalte: 1, tipp: `Geht es hier um Gebet oder um Macht?` },
            { text: `gibt weiter, was er als Gottes Wort versteht`, spalte: 0, tipp: `Wie nennt man jemanden, der Gottes Wort weitergibt?` },
            { text: `schlichtet Streit zwischen Stämmen`, spalte: 1, tipp: `Wer sorgt in einer Stadt dafür, dass alle miteinander auskommen?` },
            { text: `entfernt die Götterfiguren aus der Kaaba`, spalte: 0, tipp: `Warum stören ihn die Figuren? Denkt an die Schahada.` }
          ],
          tipps: [
            `Beim Propheten geht es um Gott, beim Politiker um die Stadt und ihre Menschen.`,
            `Zu jeder Seite gehören drei Tafeln.`
          ],
          erklaerung: `In Medina leitet Mohammed das Gebet und regiert zugleich die Stadt. Nicht alles lässt sich so sauber trennen.`
        }
      ],
      kirche: {
        suche: `Hier wird auch gepredigt. Von wo aus kann die ganze Gemeinde die Pastorin sehen und hören?`,
        finden: ["kanzel"],
        anders: { altar: `Am Altar wird gebetet und Abendmahl gefeiert. Zum Predigen geht man meist an einen höheren Platz.` },
        wo: [`Es ist ein erhöhter Platz, wie der Minbar in der Moschee.`, `Schaut vorn rechts neben den Altar.`],
        gefunden: `Das ist die Kanzel. Hier wird die Predigt gehalten, genau wie auf dem Minbar.`,
        links: `Minbar`, rechts: `Kanzel`,
        frage: `Der Imam und die Pastorin sind Nachbarn. An welchen Tagen predigen sie meistens?`,
        antworten: [
          { text: `beide am Sonntag` },
          { text: `der Imam am Freitag, die Pastorin am Sonntag`, richtig: true },
          { text: `der Imam am Samstag, die Pastorin am Freitag` }
        ],
        tipps: [
          `Wann treffen sich Muslime zum gemeinsamen Gebet? Das stand am Anfang der Station.`,
          `Für Christen ist der Sonntag der wichtigste Tag der Woche.`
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
          // Stunde 3 und 5: links die Orte und Dinge in der richtigen Reihenfolge, rechts, was dort geschah
          art: "paare",
          frage: `So erzählen es Muslime: Wie wurde aus gehörten Worten ein Buch?`,
          anleitung3d: `Dreht die Modelle mit dem Finger. Zieht dann jede Holztafel zu ihrem Modell.`,
          links: `Von der Höhle zum Buch`,
          rechts: `Das geschah`,
          paare: [
            [`Höhle am Berg Hira`, `Gabriel befiehlt: „Lies!“`],
            [`Zu Hause`, `Chadidscha glaubt ihm zuerst`],
            [`Mitten in Mekka`, `vortragen und auswendig lernen`],
            [`Knochen und Leder`, `Schreiber halten die Worte fest`],
            [`Ein Buch`, `nach Mohammeds Tod gesammelt`]
          ],
          rechtsAnfang: [2, 4, 1, 0, 3],
          tippsEinzeln: [
            `Dorthin zog sich Mohammed zum Nachdenken zurück, weg von der Stadt.`,
            `Sie ist Mohammeds Frau. Wo hört sie ihm zu, als er zitternd heimkommt?`,
            `Dafür braucht man Menschen, die zuhören. Wo sind viele?`,
            `Papier war selten. Worauf konnte man damals schreiben?`,
            `Das ist der letzte Schritt. Was liegt am Ende auf dem Buchständer?`
          ],
          tipps: [
            `Es beginnt in der Höhle und endet mit dem Buch.`,
            `Erst wird gehört, dann gelernt, dann geschrieben und zum Schluss gesammelt.`
          ],
          loesung: `Gleiche Zahlen gehören zusammen.`,
          erklaerung: `„Koran“ heißt Lesung oder Vortrag, denn zuerst wurde er gehört. Wer ihn ganz auswendig kann, heißt Hafiz oder Hafiza.`
        },
        {
          art: "paare",
          frage: `Welche Namen gehören zusammen? Verbindet sie.`,
          anleitung3d: `Tippt unten ein Leseband an und dann oben den Namen aus der Bibel.`,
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
          tippsEinzeln: [
            `Er ist der Stammvater, auf den sich Juden, Christen und Muslime berufen.`,
            `Er teilte das Meer und führte sein Volk aus Ägypten.`,
            `Er ist der Sohn von Maryam.`,
            `Sie ist die Mutter von Isa.`,
            `Er baute ein großes Schiff.`,
            `Er ist ein Engel. Sprecht den Namen laut aus.`
          ],
          tipps: [
            `Sprecht die Namen laut aus.`,
            `Dschibril ist ein Engel, Isa ist der Sohn von Maryam.`
          ],
          loesung: `Gleiche Zahlen gehören zusammen.`,
          erklaerung: `Viele Personen kommen in Koran und Bibel vor. Auf Abraham berufen sich Juden, Christen und Muslime.`
        },
        {
          art: "sortieren", stil: "buch",
          frage: `Bibel, Koran oder beide? Räumt das Regal ein.`,
          spalten: [`Bibel`, `beide`, `Koran`],
          karten: [
            { text: `Noah baut ein Schiff`, spalte: 1, tipp: `Denkt an die Lesebänder. Zu welchem Namen gehörte Nuh?` },
            { text: `114 Suren auf Arabisch`, spalte: 2, tipp: `Welches Buch ist in Suren eingeteilt?` },
            { text: `Jesus stirbt am Kreuz`, spalte: 0, tipp: `Welches Zeichen steht in der Kirche auf dem Altar?` },
            { text: `Josef wird in den Brunnen geworfen`, spalte: 1, tipp: `Im anderen Buch heißt er Yusuf.` },
            { text: `Maria bringt ihr Kind unter einer Palme zur Welt`, spalte: 2, tipp: `Und wo wird Jesus in der Weihnachtsgeschichte geboren?` },
            { text: `66 Bücher von vielen Menschen`, spalte: 0, tipp: `Welches Buch ist wie eine kleine Bibliothek?` },
            { text: `Gott erschafft Adam`, spalte: 1, tipp: `Wer nennt Gott den Schöpfer? Nur eine Religion?` },
            { text: `Paulus schreibt Briefe`, spalte: 0, tipp: `Paulus war Christ und schrieb an die ersten Gemeinden.` },
            { text: `Lange Suren stehen vorn, kurze hinten`, spalte: 2, tipp: `Welches Buch ist in Suren eingeteilt?` }
          ],
          tipps: [
            `Fragt euch: Kenne ich das aus der Kirche, aus der Moschee oder aus beiden?`,
            `In jedes Fach gehören drei Bücher.`
          ],
          erklaerung: `Manche Geschichten stehen in beiden Büchern. Dass Jesus am Kreuz stirbt, steht nur in der Bibel. Die Palme kommt nur im Koran vor.`
        }
      ],
      kirche: {
        suche: `Der Koran hat einen besonderen Platz. Wo liegt in der Kirche die Bibel?`,
        finden: ["bibel"],
        anders: { altar: `Der Altar ist richtig. Tippt jetzt genau auf das Buch.` },
        wo: [`Sie liegt dort, wo alle hinschauen.`, `Geht nach vorn und schaut auf den Altar.`],
        gefunden: `Die Bibel liegt auf dem Altar. Jesus und Maria kommen in beiden Büchern vor.`,
        links: `Koran auf dem Buchständer`, rechts: `Bibel auf dem Altar`,
        frage: `Christen glauben, dass Jesus Gottes Sohn ist. Was glauben Muslime über Jesus?`,
        antworten: [
          { text: `Er ist ein wichtiger Prophet.`, richtig: true },
          { text: `Er hat den Koran geschrieben.` },
          { text: `Er kommt in ihrem Buch nicht vor.` }
        ],
        tipps: [
          `Welcher Name aus dem Koran gehörte zu Jesus?`,
          `Isa steht in einer Reihe mit Ibrahim und Musa.`
        ],
        erklaerung: `Im Koran heißt er Isa. Für Muslime ist er ein wichtiger Prophet, aber nicht Gottes Sohn.`
      }
    }
  }
};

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

  vollbild: {
    titel: `Im ganzen Bildschirm spielen`,
    schritte: [
      `Tippt in Safari auf „Teilen“, das Viereck mit dem Pfeil nach oben.`,
      `Wählt „Zum Home-Bildschirm“ und dann „Hinzufügen“.`,
      `Startet das Spiel von jetzt an über das neue Symbol auf dem Home-Bildschirm.`
    ],
    stand: `Dort beginnt ein eigener Spielstand. Habt ihr schon gespielt, gebt dort euren Code ein.`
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
    titel: `Code eingeben`,
    hier: `Auf diesem iPad ist ein Spielstand gespeichert.`,
    hierKnopf: `Hier weiterspielen`,
    knopf: `Code eingeben`,
    code: `Habt ihr einen Code? Dann gebt ihn hier ein.`,
    loeschen: `Löschen`,
    falsch: `Diesen Code gibt es nicht. Vergleicht noch einmal jedes Zeichen.`
  },

  bonus: {
    knopf: `Zum Bonusspiel`,
    text: `Ihr habt das Bonusspiel freigeschaltet: „Karawane & Basar“. Zieht mit eurer Karawane durch die Wüste und kommt reich beladen in Timbuktu an.`,
    frei: `Freigeschaltet`,
    titel: `Karawane & Basar`,
    kurz: `Eure Karawane zieht durch die Wüste, von Damaskus bis nach Timbuktu. Unterwegs drohen Dürre, Sandstürme und Räuber. Kommt ihr reicher beladen ans Ziel als die anderen?`,
    bild: `Spielkarten vor einer Wüstenlandschaft am Abend`
  },

  lehrkraft: {
    titel: `Lehrkräftemodus`,
    text: `Welche Stationen sollen als gelöst gelten? Der Spielstand auf diesem Gerät wird damit überschrieben.`,
    alle: `Alle lösen`,
    keine: `Keine`,
    moschee: `In die Moschee`
  },

  raeume: {
    hof:        { name: `Im Hof`,        zurueck: `Zurück in den Hof` },
    gebetsraum: { name: `Im Gebetsraum`, zurueck: `Zurück in den Gebetsraum` }
  },
  raumHinweis: `Tippt an, was leuchtet.`,

  pause: {
    knopf: `Pause`,
    titel: `Pause`,
    text: `Auf diesem iPad wird euer Spiel von selbst gespeichert. Für ein anderes iPad schreibt euch diesen Code auf:`,
    code: `Code eingeben`,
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
    umsehen: `Seht euch in der Kirche um. Geht mit dem Kreis unten links oder tippt auf einen Stern. Tippt an, was ihr gefunden habt.`,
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

  /* Die Schlussszene in 3D */
  film: {
    stern: `Alle acht Zacken sind vereint.`,
    moschee: `Die Moschee`,
    kirche: `Die Kirche`,
    ueberspringen: `Überspringen`,
    nochmal: `Schlussszene ansehen`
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
        // Acht Behauptungen, bei denen man sich entscheiden muss
        art: "fragen",
        frage: `Stimmt das?`,
        antworten: [`stimmt`, `stimmt nicht`],
        fragen: [
          { text: `Der Koran erzählt von Jesus, aber nicht, dass er am Kreuz starb.`, richtig: 0, erklaerung: `Im Koran heißt er Isa. Dort steht, dass Gott ihn zu sich erhoben hat.` },
          { text: `Für Muslime ist Mohammed der Verfasser des Korans.`, richtig: 1, erklaerung: `Für Muslime ist der Koran Gottes Wort. Mohammed hat ihn nur weitergegeben.` },
          { text: `Der Ramadan kann im Sommer liegen und auch im Winter.`, richtig: 0, erklaerung: `Der islamische Kalender folgt dem Mond. Darum wandert der Ramadan durch das Jahr.` },
          { text: `Die meisten Muslime sind Araber.`, richtig: 1, erklaerung: `Die meisten leben in Asien, zum Beispiel in Indonesien und Pakistan.` },
          { text: `Wer ‚Allah‘ sagt, ist Muslim.`, richtig: 1, erklaerung: `„Allah“ ist das arabische Wort für Gott. Auch arabische Christen beten so.` },
          { text: `Das Kopftuch ist eine der fünf Säulen.`, richtig: 1, erklaerung: `Die Säulen sind Bekenntnis, Gebet, Abgabe, Fasten und Pilgerfahrt. Manche Musliminnen tragen ein Kopftuch, andere nicht.` },
          { text: `Islamismus ist eine besonders fromme Form des Islam.`, richtig: 1, erklaerung: `Islamismus ist eine politische Richtung, die sich auf den Islam beruft. Die große Mehrheit der Muslime lehnt sie ab.` },
          { text: `Ein schlichter Raum ohne Kuppel und Minarett kann eine Moschee sein.`, richtig: 0, erklaerung: `Wichtig sind ein sauberer Boden und die Richtung nach Mekka.` }
        ],
        erklaerung: `Zu jedem Satz gehört ein Buchstabe. Jetzt fehlt nur noch das Wort.`
      }
    ],
    anleitung3d: `Tippt die Buchstaben auf dem Teppich nacheinander an.`,
    frage: `Welches Wort steckt in den acht Zacken?`,
    anleitung: `Tippt die Buchstaben nacheinander an oder zieht sie auf ihren Platz.`,
    unvollstaendig: `Legt erst alle acht Buchstaben.`,
    loesungswort: `NACHBARN`,
    genau: { anfang: `Schon der erste Buchstabe passt nicht.`, einer: `Der erste Buchstabe stimmt schon.`, mehrere: `Die ersten # Buchstaben stimmen schon.` },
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
    anfang: `Wischt, um euch umzusehen. Geht mit dem Kreis unten links. Oder tippt auf einen Stern am Boden, dann geht ihr dorthin.`,
    schuhe: `Stellt eure Schuhe ins Regal.`,
    schuheZiel: `Tippt auf das Regal.`,
    schuheFertig: `Jetzt könnt ihr hineingehen.`,
    schuhpaar: `ein Paar Schuhe`,
    zuruecklegen: `Zurücklegen`,
    verlassen: `Zurück`,
    nochmal: `Rätsel noch einmal`,
    tafelHinweis: `Tippt eine Holztafel an und dann die Tür.`,
    sortHinweis: `Tippt ein Teil an und dann seinen Platz.`,
    naeher: `Geht näher heran.`,
    fehltNoch: `Es fehlt noch etwas.`,
    zumTisch: `Zurück zum Tisch`,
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
     NACHLESEN: Sachtexte zu jedem Rätsel, erreichbar über den Knopf „Nachlesen“
     Die Texte nennen die Lösung nicht einfach, sie muss herausgelesen werden.
     raetsel  ein Text für jedes Rätsel der Station, in derselben Reihenfolge
     kirche   für die Suche und die Frage in der Kirche
     text     ein Eintrag je Absatz, **so** wird ein Schlüsselwort fett
     woerter  Erklärungen unter dem Text
     ---------------------------------------------------------------- */
  nachlesen: {
    knopf: `Nachlesen`,
    zurueck: `Zurück zum Rätsel`,
    woerter: `Worterklärungen`,
    1: {
      raetsel: [
        { titel: `Ein Gruß, der Frieden wünscht`, text: [
          `Wer in eine Moschee kommt, hört an der Tür oft denselben Gruß. Er ist arabisch, aber Muslime benutzen ihn auf der ganzen Welt, auch wenn sie zu Hause Türkisch, Deutsch oder Indonesisch sprechen. In ihm steckt das Wort **Salam**, auf Deutsch „Frieden“. Wer so grüßt, sagt also mehr als „Hallo“. Er wünscht dem anderen etwas Gutes.`,
          `Der Koran fordert dazu auf, einen Gruß mindestens ebenso freundlich zu erwidern (Sure 4,86). Darum wiederholt man den Gruß nicht einfach, sondern gibt den Wunsch zurück. Im Arabischen dreht sich dabei die Reihenfolge um: Der Grüßende nennt zuerst den Frieden und dann die Menschen, denen er gilt. In der Antwort stehen zuerst die Menschen, eingeleitet mit dem kleinen Wort „wa“, das „und“ bedeutet. Der Frieden kommt am Schluss.`,
          `Viele arabische Wörter sind um drei Mitlaute herum gebaut. Bei „Salam“ sind es s, l und m. Dieselben drei stecken auch in „Islam“ und „Muslim“. In dieser Wortfamilie geht es darum, heil und in Frieden zu sein. Viele muslimische Gelehrte erklären „Islam“ deshalb so: Der Mensch vertraut sich Gott an und findet dadurch Frieden.`,
          `An Festtagen hört man noch andere Grüße. Dann wünscht man sich, dass der Tag oder der Monat **mubarak** ist, also gesegnet.`
        ], woerter: [[`erwidern`, `beantworten`], [`Gelehrte`, `Menschen, die sich lange mit einem Fach beschäftigt haben`]] },
        { titel: `Der Ort der Niederwerfung`, text: [
          `Das deutsche Wort „Moschee“ geht auf das arabische **Masdschid** zurück. Übersetzt heißt das „Ort der Niederwerfung“. Der Name beschreibt, was dort geschieht: Beim Gebet stehen Muslime zuerst, dann verbeugen sie sich, und schließlich knien sie nieder, bis Stirn und Hände den Boden berühren. Mit dieser Haltung zeigen sie, dass sie sich Gott anvertrauen.`,
          `Weil das Gesicht den Boden berührt, muss dieser Boden rein sein. **Reinheit** ist im Islam eine Voraussetzung für das Gebet. Sie betrifft den Körper, die Kleidung und den Platz, an dem man betet. Alles, woran Staub und Schmutz von draußen haften, hat deshalb auf dem Teppich nichts zu suchen. Am Eingang jeder Moschee gibt es dafür einen Bereich, in dem man ablegt, was nicht mit hineindarf.`,
          `Andere Dinge gehören gerade in den Gebetsraum, weil sie beim Beten helfen. Wer unterwegs oder zu Hause betet, rollt einen kleinen Teppich aus und hat so überall einen sauberen Platz. Viele benutzen auch eine Kette mit 33 oder 99 Perlen. Sie lassen eine Perle nach der anderen durch die Finger gleiten und sprechen dabei kurze Gebete. So verzählen sie sich nicht.`
        ], woerter: [[`Voraussetzung`, `etwas, das vorher erfüllt sein muss`], [`haften`, `festkleben`]] }
      ],
      kirche: { titel: `Heiliger Boden`, text: [
        `In der Bibel wird erzählt, wie Mose in der Wüste einen Dornbusch sieht, der brennt und doch nicht verbrennt. Aus dem Busch spricht Gott zu ihm: „Zieh deine Schuhe von deinen Füßen; denn der Ort, darauf du stehst, ist heiliges Land!“ (2. Mose 3,5). Auch der Koran kennt diese Begegnung. Wer vor Gott steht, verhält sich anders als im Alltag, und das soll man sehen können.`,
        `In der Moschee ist das bis heute so geblieben: Niemand betritt den Teppich in Straßenschuhen. In den Kirchen hat sich ein anderes Zeichen entwickelt: Viele Christen nehmen **Hut oder Mütze** ab. Der Brauch ist sehr alt und galt lange nur für Männer. Heute zeigen viele Menschen damit ihren Respekt, sobald sie durch die Kirchentür gehen, auch wenn gerade kein Gottesdienst ist. In älteren Kirchen findet man dafür manchmal noch eigene Haken an der Wand oder an den Bänken.`,
        `Beide Bräuche sehen verschieden aus, und doch wollen sie dasselbe ausdrücken: Dieser Raum ist kein Raum wie jeder andere.`
      ], woerter: [[`Brauch`, `etwas, das viele Menschen seit langer Zeit so machen`]] }
    },
    2: {
      raetsel: [
        { titel: `Wudu, die Waschung vor dem Gebet`, text: [
          `Bevor Muslime beten, waschen sie sich. Diese Waschung heißt auf Arabisch **Wudu**. Sie hat feste Regeln, die auf den Koran zurückgehen. In Sure 5,6 werden vier Teile des Körpers genannt. Emir, 13, hat sie von seinem Großvater gelernt und erklärt sie seinem Freund Jonas im Hof der Moschee.`,
          `„Man denkt immer, dass man mit den Füßen anfängt, weil die am schmutzigsten sind“, sagt Emir. „Aber die sind ganz zum Schluss dran. Vorher streiche ich mit nassen Händen über den Kopf. Richtig gewaschen wird der nicht, sonst säße ich ja mit tropfenden Haaren beim Gebet.“ Jonas will wissen, was denn davor kommt. „Die Hände und die Arme, und zwar bis zum Ellbogen. Aber erst, wenn das Gesicht sauber ist. Damit beginnt die Aufzählung im Koran.“ Viele Muslime spülen vorher noch Hände, Mund und Nase. So kennen sie es aus den Überlieferungen über Mohammed.`,
          `„Und wenn du gerade erst geduscht hast?“, fragt Jonas. Emir lacht. „Es geht nicht nur um Schmutz. Wenn ich mich wasche, höre ich auf, an die Mathearbeit zu denken. Danach bin ich bereit.“`,
          `Genau das ist der Sinn: Die Waschung reinigt den Körper, aber sie unterbricht auch den Alltag. Wo es kein Wasser gibt, etwa in der Wüste, darf man sauberen Sand oder Staub benutzen. Auch das zeigt, dass es um mehr geht als um Hygiene.`
        ], woerter: [[`Überlieferung`, `Bericht, der über viele Generationen weitergegeben wurde`], [`Hygiene`, `Sauberkeit, die gesund hält`]] }
      ],
      kirche: { titel: `Das Wasser der Taufe`, text: [
        `In fast jeder Kirche steht ein Becken aus Stein oder Metall, oft in der Nähe des Altars, manchmal auch am Eingang. Hier wird **getauft**. Der Pastor oder die Pastorin gießt dem Täufling dreimal Wasser über den Kopf und spricht dazu: „Ich taufe dich im Namen des Vaters und des Sohnes und des Heiligen Geistes.“ Damit gehört dieser Mensch zur Gemeinschaft der Christinnen und Christen.`,
        `Die meisten werden als kleine Kinder getauft. Eltern und Paten versprechen dann, das Kind im Glauben zu begleiten. Wer größer ist, kann bei der **Konfirmation** selbst Ja dazu sagen. Eine neue Taufe braucht es dafür nicht. Nach christlichem Verständnis ist die Taufe eine Zusage Gottes, und die nimmt er nicht zurück. Deshalb erkennen viele Kirchen die Taufe gegenseitig an. Wer evangelisch getauft ist und später katholisch wird, muss nicht noch einmal ans Becken.`,
        `Auch im Islam spielt Wasser eine große Rolle, aber es hat dort eine andere Aufgabe. Die Waschung vor dem Gebet macht niemanden zum Muslim. Sie bereitet auf das Gebet vor und gehört für viele zum täglichen Leben.`
      ], woerter: [[`Täufling`, `der Mensch, der getauft wird`], [`Zusage`, `festes Versprechen`]] }
    },
    3: {
      raetsel: [
        { titel: `Zakat, die Pflicht zu teilen`, text: [
          `Im Koran stehen Gebet und Abgabe oft in einem Atemzug. Wer an Gott glaubt, soll nicht nur beten, sondern auch an Menschen denken, denen es schlechter geht. Diese Abgabe heißt **Zakat**. Das Wort hängt mit „reinigen“ und „wachsen“ zusammen. Dahinter steckt ein Gedanke: Besitz gehört am Ende Gott, und der Mensch verwaltet ihn nur. Wer davon abgibt, reinigt, was ihm bleibt.`,
          `Zakat ist kein Almosen, das man nach Lust und Laune gibt. Sie ist Pflicht, allerdings nur für Menschen, die genug haben. Was jemand zum Leben braucht, zählt nicht mit. Berechnet wird sie vor allem von dem Geld, das man ein ganzes Jahr lang zurücklegen konnte. Nach der Tradition gibt man davon den **vierzigsten Teil** ab. In Prozent ausgedrückt sind das zweieinhalb von hundert. Für andere Güter, zum Beispiel für die Ernte, gelten eigene Regeln.`,
          `Der Koran zählt auch auf, wem das Geld zusteht (Sure 9,60). Genannt werden unter anderem Arme, Verschuldete und Reisende in Not. In manchen Ländern sammelt der Staat die Zakat ein. In Deutschland entscheiden Muslime selbst, wem sie das Geld geben, oft über eine Moscheegemeinde oder ein Hilfswerk.`,
          `Neben dieser Pflicht gibt es freiwillige Spenden. Sie heißen **Sadaqa**. Dafür ist keine Höhe festgelegt, und nach einem bekannten Ausspruch Mohammeds kann schon ein Lächeln eine Sadaqa sein.`
        ], woerter: [[`Almosen`, `kleine Gabe für Arme`], [`verwalten`, `sich um etwas kümmern, das einem anderen gehört`], [`Verschuldete`, `Menschen, die anderen Geld schulden`]] },
        { titel: `Fünf Säulen tragen ein Haus`, text: [
          `Ein bekannter Ausspruch Mohammeds vergleicht den Islam mit einem Gebäude, das auf fünf Stützen steht. Man nennt sie die **fünf Säulen**. Gemeint sind keine Gegenstände und keine Regeln für das Aussehen, sondern fünf Dinge, die Gläubige tun.`,
          `Am Anfang steht ein Satz. Muslime bezeugen, dass es keinen Gott gibt außer Gott und dass Mohammed sein Gesandter ist. Dieses Bekenntnis, die **Schahada**, gehört zum Gebetsruf, den viele Eltern ihrem neugeborenen Kind ins Ohr sprechen. Viele möchten es auch als letzte Worte sagen. Wer es aus Überzeugung vor Zeugen spricht, wird Muslim. Das zweite ist **Salat**. Damit ist kein Essen gemeint, sondern das Gebet, zu dem sich Muslime fünfmal am Tag nach Mekka wenden.`,
          `Zwei Säulen haben mit Verzicht zu tun. Bei der **Zakat** trennt man sich von einem Teil seines Geldes, damit andere davon leben können. Beim **Saum** verzichtet man im Monat Ramadan tagsüber auf Essen und Trinken. Die letzte Säule ist eine Reise: Zum **Hadsch** soll jeder einmal im Leben nach Mekka aufbrechen, vorausgesetzt, Gesundheit und Geld reichen dafür.`,
          `Vieles, was Menschen von außen zuerst am Islam auffällt, kommt in dieser Aufzählung gar nicht vor. Manches davon ist Muslimen wichtig, anderes umstritten. Auch manches, was Muslime regelmäßig tun, fehlt: Die Waschung ist eine Vorbereitung auf das Gebet, und eine freiwillige Spende geht über die Pflicht hinaus. Zu den Säulen zählt nur, was hier genannt ist.`
        ], woerter: [[`bezeugen`, `öffentlich sagen, dass man von etwas überzeugt ist`], [`Gesandter`, `jemand, der mit einem Auftrag geschickt wird`]] }
      ],
      kirche: { titel: `Die Kollekte`, text: [
        `Schon die ersten christlichen Gemeinden haben füreinander gesammelt. Als die Menschen in Jerusalem in Not gerieten, bat **Paulus** die Gemeinden in Griechenland um Hilfe. Wie viel sie geben sollten, schrieb er nicht vor. Stattdessen heißt es in seinem Brief: „Ein jeder, wie er’s sich im Herzen vorgenommen hat, nicht mit Unwillen oder aus Zwang; denn einen fröhlichen Geber hat Gott lieb“ (2. Korinther 9,7).`,
        `Daraus ist die **Kollekte** geworden. Das Wort kommt aus dem Lateinischen und bedeutet „Sammlung“. In vielen Gottesdiensten geht dafür ein Beutel oder ein Korb durch die Reihen. Oft steht auch einer am Ausgang, damit man beim Hinausgehen etwas hineinlegen kann. Vorher wird gesagt, wofür das Geld bestimmt ist, zum Beispiel für ein Kinderheim, für Geflüchtete oder für die eigene Gemeinde.`,
        `Vergleicht man das mit der Zakat, fällt ein Unterschied auf. Dort ist der Anteil festgelegt, und wer genug besitzt, ist dazu verpflichtet. In den Korb am Kirchenausgang legt der eine einen Schein, die andere eine Münze, und manche gehen vorbei. Nachgefragt wird nicht.`
      ], woerter: [[`Unwillen`, `Ärger, Widerwille`]] }
    },
    4: {
      raetsel: [
        { titel: `Ein Tag im Ramadan`, text: [
          `Es ist mitten in der Nacht, als in der Küche von Familie Demir das Licht angeht. Es gibt Brot, Käse, Eier und viel Wasser. Diese Mahlzeit heißt **Suhur**, und sie muss bis zum nächsten Abend reichen. Emirs Vater schaut immer wieder aus dem Fenster und auf die Uhr. Draußen ist der Himmel noch schwarz. Bald wird am Horizont ein schmaler heller Streifen zu sehen sein, lange bevor die Sonne selbst auftaucht. Der Koran beschreibt diesen Moment mit einem Bild: Man soll essen und trinken, bis man einen weißen Faden von einem schwarzen unterscheiden kann (Sure 2,187). Danach rührt die Familie nichts mehr an, auch kein Wasser.`,
          `Die Regel gilt den ganzen Tag, in der Schule genauso wie auf der Arbeit. Am schwersten sei der Nachmittag, sagt Emir. Aber er fühle sich dann auch mit Menschen verbunden, die nicht freiwillig hungern. Viele Muslime versuchen in diesem Monat außerdem, nicht zu streiten, mehr zu beten und mehr zu spenden.`,
          `Am Abend sitzen alle um den gedeckten Tisch, aber noch greift niemand zu. Erst wenn die Sonne ganz hinter dem Horizont verschwunden ist, nehmen sie eine Dattel und einen Schluck Wasser. Dieses Essen heißt **Iftar**. Oft kommen Verwandte, Freunde oder Nachbarn dazu, und es wird bis in die Dunkelheit gegessen und erzählt.`,
          `Weil der islamische Kalender dem Mond folgt, wandert der Ramadan durch das Jahr. Fällt er bei uns in den Juni, sind die Fastentage sehr lang. Im Dezember sind sie viel kürzer.`
        ], woerter: [[`Horizont`, `Linie, an der sich Himmel und Erde zu berühren scheinen`]] },
        { titel: `Fasten soll niemandem schaden`, text: [
          `Das Fasten im Ramadan ist eine der fünf Säulen. Trotzdem fasten nicht alle Muslime. Schon der Koran nennt Ausnahmen, und er begründet sie: Gott will es den Menschen leicht machen und nicht schwer (Sure 2,185).`,
          `Ausdrücklich genannt werden dort zwei Gruppen. Wer **krank** ist, soll sich nicht zusätzlich belasten. Und wer **auf Reisen** ist, hat schon genug Mühe, denn eine Reise dauerte früher oft Wochen und führte durch große Hitze. Beide können die Tage später nachholen, wenn es ihnen besser geht oder sie wieder zu Hause sind.`,
          `Islamische Gelehrte haben diesen Gedanken weitergeführt. Wenn Fasten die Gesundheit gefährdet, muss man es nicht tun. Das gilt zum Beispiel für Frauen, die ein Kind erwarten oder stillen, und für sehr alte Menschen. Wer dauerhaft nicht fasten kann, soll stattdessen Bedürftigen zu essen geben, wenn das Geld dafür reicht. Auch **Kinder** sind noch nicht verpflichtet. Manche probieren es aus und fasten einen halben Tag oder nur am Wochenende, weil sie dazugehören möchten.`,
          `Für alle anderen gilt die Pflicht, egal ob sie studieren, arbeiten oder zu Hause sind. Am Ende des Monats feiern dann alle gemeinsam das **Fest des Fastenbrechens**. Bei uns heißt es oft Zuckerfest, weil die Kinder Süßigkeiten bekommen.`
        ], woerter: [[`Bedürftige`, `Menschen, denen das Nötigste fehlt`], [`verpflichtet`, `etwas tun müssen`]] }
      ],
      kirche: { titel: `Die Fastenzeit der Christen`, text: [
        `Auch das Christentum kennt eine Zeit des Fastens. Sie beginnt am Aschermittwoch und dauert bis Ostern. In diesen Wochen denken Christinnen und Christen an das Leiden und Sterben Jesu. In der evangelischen Kirche heißt sie deshalb **Passionszeit**. Rechnet man die Sonntage heraus, sind es vierzig Tage. So lange war Jesus nach der Bibel in der Wüste und fastete.`,
        `Im Mittelalter gab es dafür strenge Vorschriften, vor allem durfte man kein Fleisch essen. Martin Luther fand, dass man sich mit Fasten bei Gott nichts verdienen kann. Jeder solle selbst entscheiden, ob es ihm hilft. Heute suchen sich viele etwas aus, das ihnen im Alltag sehr wichtig geworden ist, zum Beispiel Schokolade, das Handy oder das Fernsehen. Darauf verzichten sie bis Ostern, **alles andere** bleibt, wie es ist. Gefrühstückt und zu Mittag gegessen wird also weiterhin.`,
        `In der Kirche erkennt man diese Zeit an einer Farbe. Die Tücher an Altar und Kanzel heißen **Paramente**, und ihre Farbe wechselt mit dem Kirchenjahr. Weiß steht für die großen Christusfeste, Grün für die Zeiten ohne besonderes Fest. In den Wochen vor Ostern und im Advent hängt dort Violett, die Farbe des Nachdenkens und der Vorbereitung.`
      ], woerter: [[`Passion`, `Leidensgeschichte Jesu`]] }
    },
    5: {
      raetsel: [
        { titel: `Alle schauen zur Kaaba`, text: [
          `Wenn Muslime beten, stellen sie sich in eine bestimmte Richtung. Sie heißt **Qibla** und führt zur Kaaba, dem würfelförmigen Heiligtum in **Mekka** in Saudi-Arabien. Das war nicht immer so. In der ersten Zeit wandten sich die Muslime nach Jerusalem. Erst in Medina, etwa anderthalb Jahre nach der Auswanderung, wurde Mekka die neue Gebetsrichtung.`,
          `Muslime beten die Kaaba nicht an. Sie ist für sie ein gemeinsamer Mittelpunkt. Von oben betrachtet bilden die Betenden auf der ganzen Welt große Kreise um diesen einen Punkt. Darum gibt es auch nicht die eine Himmelsrichtung für alle. In Marokko dreht man sich fast genau nach Osten, in Indonesien nach Nordwesten und in Südafrika nach Norden.`,
          `Für uns in Norddeutschland hilft ein Blick auf die Landkarte. Wer von Schleswig-Holstein in gerader Linie nach Mekka fliegt, überquert unter anderem Polen, Ungarn, den Balkan, den Westen der Türkei und das östliche Mittelmeer. Am Ende liegt das Ziel viel weiter unten auf der Karte als wir und zugleich ein ganzes Stück weiter rechts. Auf Karten ist Norden in der Regel oben.`,
          `In einer Moschee muss niemand rechnen. Eine Nische in der Wand, der **Mihrab**, zeigt die Richtung an. Zu Hause oder auf Reisen helfen ein Kompass oder eine App.`
        ], woerter: [[`Heiligtum`, `Ort, der Gläubigen heilig ist`], [`Nische`, `Vertiefung in einer Wand`]] },
        { titel: `Der Hadsch, die große Pilgerfahrt`, text: [
          `Jedes Jahr im letzten Monat des islamischen Kalenders kommen weit über eine Million Menschen nach Mekka. Noch vor der Stadt beginnt für sie eine besondere Zeit. Sie legen ihre Alltagskleidung ab. Die Männer hüllen sich in zwei einfache **weiße Tücher** ohne Nähte, auch viele Frauen tragen schlichtes Weiß. Ob jemand Millionen besitzt oder Taxi fährt, ist nun nicht mehr zu sehen.`,
          `Im Hof der großen Moschee steht das Gebäude, zu dem sich Muslime sonst aus der Ferne wenden. Jetzt sind die Pilger ganz nah. Sieben Runden gehen sie gegen den Uhrzeigersinn darum herum. Danach folgen sie den Spuren einer Frau: Nach islamischer Überlieferung suchte **Hagar** hier verzweifelt nach Wasser für ihren kleinen Sohn Ismail und rannte dabei zwischen den Hügeln **Safa und Marwa** hin und her. Siebenmal legen die Pilger diese Strecke zurück. Heute verläuft sie in einer langen, kühlen Halle.`,
          `Der wichtigste Tag findet außerhalb der Stadt statt. Auf der weiten Ebene **Arafat** bleiben die Pilger vom Mittag an, bis die Sonne untergeht. Sie beten und bitten Gott um Vergebung. Viele denken dabei an den Tag, an dem jeder Mensch vor Gott stehen wird.`,
          `Auf dem Rückweg machen sie in **Mina** halt, einem Tal, in dem Tausende weiße Zelte stehen. Dort soll der Teufel versucht haben, Ibrahim von seinem Gehorsam gegen Gott abzubringen. Drei Säulen erinnern daran, und gegen sie werfen die Pilger kleine Steine. Zur selben Zeit feiern Muslime auf der ganzen Welt das Opferfest.`
        ], woerter: [[`Pilger`, `Menschen, die aus religiösen Gründen zu einem heiligen Ort reisen`], [`Gehorsam`, `wenn man tut, was einem aufgetragen ist`]] },
        { titel: `Ein Wort, viele Sprachen`, text: [
          `Mariam wohnt in Beirut, der Hauptstadt des Libanon. Mitten in ihrer Stadt stehen eine große Moschee und eine Kirche direkt nebeneinander. Mariam geht sonntags in die Kirche, denn sie ist Christin. Ihre Sprache ist Arabisch. Wenn sie betet, sagt sie „**Allah**“. In ihrer Bibel steht dieses Wort auch.`,
          `„Allah“ ist nämlich einfach das arabische Wort für „Gott“. Wahrscheinlich ist es aus „al-ilah“ entstanden, das heißt „der Gott“. Christen in Arabien haben es schon benutzt, bevor es den Islam gab.`,
          `Auf der Insel Malta klingt es fast genauso. Die Menschen dort sind meist katholisch und ihre Sprache, das Maltesische, stammt vom Arabischen ab. Sie beten zu „**Alla**“.`,
          `Auch in der Bibel gibt es ähnliche Wörter. Das Alte Testament wurde fast ganz auf Hebräisch geschrieben, Gott heißt dort oft „**Elohim**“. Jesus sprach Aramäisch. In dieser Sprache sagt man „**Elaha**“. Arabisch, Hebräisch und Aramäisch sind miteinander verwandt, deshalb klingen die Wörter so ähnlich.`,
          `Muslime sagen überall auf der Welt „Allah“, auch wenn sie zu Hause Türkisch, Deutsch oder Indonesisch sprechen. Ihr heiliges Buch, der Koran, ist auf Arabisch geschrieben, und auch die täglichen Pflichtgebete sprechen sie auf Arabisch. Manche sagen auf Deutsch aber auch „Gott“.`
        ] }
      ],
      kirche: { titel: `Räume, die in eine Richtung zeigen`, text: [
        `Wer aus einer Moschee in eine Kirche kommt, bemerkt schnell, wie voll der Raum ist. Im Gebetsraum der Moschee liegt fast nur ein Teppich, denn beim Beten braucht jeder Platz, um sich niederzuwerfen. Eine evangelische oder katholische Gemeinde dagegen sitzt beim Zuhören und Singen in **Bankreihen**. Begleitet wird sie meist von einer **Orgel**. In der Moschee singt kein Chor, und es spielt kein Instrument. Der Koran wird mit der Stimme vorgetragen.`,
        `Alle Bänke sind auf den **Altar** ausgerichtet, den Tisch, an dem das Abendmahl gefeiert wird. Auf ihm oder über ihm sieht man ein Kreuz. In der Nähe steht das Becken für die Taufe. Für all das gibt es in der Moschee kein Gegenstück. Eine erhöhte Stelle für die Predigt, ein heiliges Buch und schöne Fenster findet man dagegen in beiden Räumen.`,
        `Viele alte Kirchen haben noch eine Gemeinsamkeit mit der Moschee: Sie wurden nach einer Himmelsrichtung gebaut. Der Altar liegt am östlichen Ende. Das gilt in Kiel genauso wie in anderen Ländern, denn überall auf der Welt geht die Sonne im Osten auf. Feiert die Gemeinde früh am Tag Gottesdienst, scheint ihr das erste Licht entgegen. Nach den Evangelien fanden die Frauen das Grab Jesu am frühen Morgen leer, „als die Sonne aufging“ (Markus 16,2). Das wiederkehrende Licht wurde so zum Zeichen für die **Auferstehung**.`
      ], woerter: [[`Gegenstück`, `etwas, das auf der anderen Seite dieselbe Aufgabe hat`]] }
    },
    6: {
      raetsel: [
        { titel: `Gott beim Namen rufen`, text: [
          `„Gott hat die schönsten Namen. Ruft ihn damit an!“ So lässt sich ein Satz aus dem Koran wiedergeben (Sure 7,180). Nach der Überlieferung sind es **99 Namen**. Sie sind keine Vornamen, sondern beschreiben, wie Menschen Gott erfahren. Viele Muslime wählen beim Beten den Namen, der zu dem passt, was sie gerade erleben.`,
          `Wer etwas getan hat, das ihm leidtut, muss die Schuld nicht für immer mit sich herumtragen. Nach islamischem Glauben verzeiht Gott gern, wenn jemand ehrlich bereut und den Schaden wiedergutmacht. Wem dagegen Unrecht geschehen ist, der hofft auf einen Gott, der nicht wegsieht. Vor ihm zählt nicht, wer reich ist oder die besseren Beziehungen hat. Am Ende bekommt jeder, was ihm zusteht.`,
          `Andere Namen haben mit dem Staunen zu tun. Berge, Meere und Sterne sind für Muslime Zeichen, die auf ihren Ursprung hinweisen. Nichts davon ist von selbst da. Und weil alles in der Welt einmal angefangen hat und einmal aufhört, nennen sie Gott auch den, für den das nicht gilt: Er hat keinen Anfang und kein Ende.`,
          `Manche Namen klingen nach Macht, etwa wie der Titel eines Herrschers. Andere klingen nach Nähe. Auch wer flüstert oder nur in Gedanken betet, kann darauf vertrauen, dass kein Wort verloren geht. Viele benutzen dabei eine **Gebetskette** und gehen mit den Fingern von Perle zu Perle.`
        ], woerter: [[`bereuen`, `etwas Falsches ehrlich bedauern`], [`Ursprung`, `das, woraus etwas entstanden ist`]] },
        { titel: `Ordnung in 99 Namen`, text: [
          `Islamische Gelehrte haben früh versucht, die vielen Namen zu ordnen. Eine alte Einteilung unterscheidet die Namen der **Majestät** und die Namen der **Schönheit**. Zur Majestät zählt alles, was Gottes Größe zeigt. Vor dieser Kraft wird der Mensch klein, denn Gott steht über allem, niemand herrscht über ihn und niemand kann ihn aufhalten. Solche Namen sollen Ehrfurcht wecken.`,
          `Die Namen der Schönheit erzählen von einer anderen Seite. Hier geht es darum, wie Gott sich den Menschen zuwendet. Er hat Mitleid, er gibt den Menschen, was sie zum Leben brauchen, er verzeiht, und er steht zu ihnen wie jemand, auf den man sich verlassen kann. Fast jede Sure des Korans beginnt mit zwei Namen aus dieser Gruppe: „Im Namen Gottes, des Erbarmers, des Barmherzigen“.`,
          `Einige Namen passen in keine der beiden Gruppen richtig hinein. Sie handeln davon, dass Gott nichts verborgen bleibt. Er nimmt wahr, was laut und was leise geschieht, was sichtbar ist und was jemand nur denkt. Wie ein Zeuge ist er bei allem dabei. Man kann daraus eine **dritte Gruppe** bilden. Für die einen ist sie tröstlich, für andere eher eine Mahnung.`,
          `Eine solche Ordnung ist eine Hilfe zum Nachdenken und kein Gesetz. Der Theologe Abu Hamid al-Ghazali schrieb schon vor über 900 Jahren ein ganzes Buch über die Namen. Er warnte davor zu glauben, man habe Gott verstanden, wenn man seine Namen aufzählen kann.`
        ], woerter: [[`Majestät`, `Größe und Würde, wie bei einem Herrscher`], [`Ehrfurcht`, `tiefer Respekt`], [`Mahnung`, `ernste Erinnerung`]] },
        { titel: `Der Eine`, text: [
          `Eine der kürzesten Suren im Koran ist die Sure 112. Viele Muslime können sie auswendig, denn sie fasst zusammen, was ihnen am wichtigsten ist: Gott ist ein **Einziger**. Er hat niemanden gezeugt und wurde von niemandem gezeugt, und nichts ist ihm gleich. Die Lehre von der Einheit Gottes heißt **Tauhid**.`,
          `Die 99 Namen passen zu dieser Lehre. Sie sagen, was Gott tut und wie er ist, zum Beispiel dass er erschafft, vergibt oder Mitleid hat. Namen, die an eine Familie denken lassen, kommen darin nicht vor. Wer so von Gott spricht, stellt ihm nach muslimischem Verständnis andere an die Seite. Das ginge gegen das Bekenntnis, dass es keinen Gott außer Gott gibt.`,
          `Im Christentum ist das anders. Jesus sprach Gott mit dem aramäischen Wort „Abba“ an, wie ein Kind, das zu Hause jemanden ruft. Als seine Jünger wissen wollten, wie sie beten sollen, lehrte er sie das Gebet, das bis heute in fast jedem Gottesdienst gesprochen wird. Schon seine ersten beiden Worte zeigen, wie Christinnen und Christen sich Gott vorstellen: nicht nur als mächtig, sondern als jemanden, zu dem sie gehören wie Kinder.`,
          `An dieser Stelle unterscheiden sich die beiden Religionen deutlich, obwohl sie sonst viele Namen und Bilder für Gott teilen.`
        ], woerter: [[`zeugen`, `Vater eines Kindes werden`], [`Jünger`, `Menschen, die mit Jesus unterwegs waren und von ihm lernten`]] }
      ],
      kirche: { titel: `Bilder für den Unsichtbaren`, text: [
        `Die Bibel verbietet, sich von Gott ein Bild zu machen und es anzubeten (2. Mose 20,4). Trotzdem ist sie voller Bilder, allerdings aus Worten. Besonders viele stehen in den **Psalmen**, den Liedern und Gebeten des Alten Testaments. Wer Angst hatte, verglich Gott mit einer Festung, in die kein Feind hineinkommt. Wer nicht weiterwusste, sprach von einer Lampe auf einem dunklen Weg.`,
        `Der bekannteste ist **Psalm 23**: „Er weidet mich auf einer grünen Aue und führet mich zum frischen Wasser.“ Im trockenen Bergland Israels war das lebenswichtig. Wer eine Schafherde hatte, musste wissen, wo es Quellen gab, und ging den Tieren voraus. Mit einem langen Stock hielt er wilde Tiere fern und holte Schafe zurück, die sich verlaufen hatten. Im Psalm heißt es dazu: „Dein Stecken und Stab trösten mich.“`,
        `Keines dieser Bilder ist wörtlich gemeint, denn Gott ist weder aus Stein noch hat er Schafe. Jedes hebt nur etwas hervor. Darum braucht die Bibel so viele, und sie widersprechen einander nicht. Muslimische Gelehrte sagen über die 99 Namen etwas Ähnliches: Sie helfen, von Gott zu sprechen, aber er ist immer größer als das, was Menschen über ihn sagen.`
      ], woerter: [[`Aue`, `saftige Wiese am Wasser`], [`Stecken`, `altes Wort für einen kräftigen Stock`]] }
    },
    7: {
      raetsel: [
        { titel: `Ein Kalender beginnt mit einer Flucht`, text: [
          `Der islamische Kalender zählt nicht von Mohammeds Geburt an. Er beginnt mit einem Aufbruch: 622 verlässt Mohammed mit seinen Anhängern seine Heimatstadt und zieht nach Yathrib, das später **Medina** heißt. Diese Auswanderung nennt man **Hidschra**. Wie kam es dazu?`,
          `Als Mohammed Mekka verlässt, ist er etwas über fünfzig Jahre alt. Zur Welt gekommen ist er dort um das Jahr 570. Seine Eltern verliert er früh. Ein Onkel nimmt ihn auf, und mit ihm reist er in Karawanen durch die Wüste. Die Leute nennen ihn „al-Amin“, den Zuverlässigen. Das fällt auch **Chadidscha** auf, einer reichen Kaufmannswitwe, für die er arbeitet. Sie macht ihm einen Antrag, und er sagt Ja. Da ist er etwa 25.`,
          `Fünfzehn Jahre lang führt er das Leben eines angesehenen Kaufmanns. Oft zieht er sich zum Nachdenken in eine Höhle am Berg **Hira** zurück. Dort empfängt er nach dem Glauben der Muslime zum ersten Mal Worte von Gott. Zuerst erzählt er nur wenigen davon. Nach einigen Jahren spricht er öffentlich gegen die vielen Götter der Stadt und für die Armen. Die mächtigen Kaufleute bekämpfen ihn. Nach zwölf Jahren kann er nicht mehr bleiben.`,
          `Acht Jahre dauert es, bis er seine Heimat wiedersieht. Diesmal kommt er mit einem großen Heer, und die Stadt ergibt sich fast ohne Kampf. Wohnen bleibt er trotzdem in der Stadt, die ihn aufgenommen hat. Zwei Jahre später stirbt er dort an einer Krankheit.`
        ], woerter: [[`Witwe`, `Frau, deren Mann gestorben ist`], [`Karawane`, `Gruppe von Händlern, die mit Kamelen reist`]] },
        { titel: `Der Prophet regiert eine Stadt`, text: [
          `Im Jahr 622 zieht Mohammed mit seinen Anhängern nach Yathrib. Yathrib ist eine grüne Oase. Später nennt man sie **Medina**, das heißt „die Stadt“, gemeint ist die Stadt des Propheten.`,
          `In Yathrib sind arabische Stämme seit Jahren zerstritten. Mohammed soll zwischen ihnen vermitteln. Er schließt einen Vertrag, an den sich alle halten sollen, auch die jüdischen Stämme. Neben seinem Haus entsteht eine einfache Moschee. Hier leitet er das Gebet, gibt weiter, was er als Gottes Wort versteht, und entscheidet Streitfälle.`,
          `Doch es bleibt nicht friedlich. Mohammeds Leute überfallen Karawanen aus Mekka, und Mekka schickt Heere. Mehrere Jahre lang wird gekämpft. Auch mit den jüdischen Stämmen kommt es zum Bruch. Zwei Stämme werden vertrieben. Die Männer eines dritten Stammes werden nach islamischen Berichten hingerichtet.`,
          `630 zieht Mohammed mit einem großen Heer nach Mekka. Die Stadt ergibt sich fast ohne Kampf, und die meisten Gegner lässt er am Leben. Er entfernt die Götterfiguren aus der Kaaba. Von nun an ist sie nur noch dem einen Gott geweiht.`,
          `Zwei Aufgaben liegen hier in einer Hand. Ein **Prophet** versteht sich als Bote. Er spricht im Auftrag Gottes und will, dass Menschen richtig glauben und beten. Ein **Politiker** muss dafür sorgen, dass verschiedene Gruppen zusammenleben können, und er entscheidet, wie sich eine Stadt gegen andere behauptet. Bei Mohammed gehört beides oft zusammen, und nicht immer lässt es sich sauber trennen.`
        ], woerter: [[`Oase`, `Stelle in der Wüste, an der es Wasser und Pflanzen gibt`], [`vermitteln`, `Streitenden helfen, sich zu einigen`], [`geweiht`, `für Gott bestimmt`]] }
      ],
      kirche: { titel: `Wo und wann gepredigt wird`, text: [
        `Eine Predigt soll jeder verstehen können, auch in der letzten Reihe. Bevor es Mikrofone gab, half nur eines: Wer sprach, musste höher stehen als alle anderen. In vielen Kirchen führt deshalb eine kleine Treppe zu einem Platz mit Brüstung, der **Kanzel**. Seit der Reformation ist sie in evangelischen Kirchen besonders wichtig. Martin Luther wollte, dass die Menschen Gottes Wort hören und verstehen. Am Altar dagegen wird gebetet und Abendmahl gefeiert.`,
        `In der Moschee gibt es eine Treppe, die einer Kanzel sehr ähnlich sieht. Sie heißt **Minbar**. Schon Mohammed soll zum Sprechen auf einige Stufen gestiegen sein. Der **Imam** bleibt meist nicht ganz oben stehen, denn die höchste Stufe lässt man aus Respekt vor dem Propheten frei.`,
        `Unterschiedlich ist der Tag. Für Christen ist der erste Tag der Woche entscheidend, weil Jesus nach den Evangelien an diesem Tag auferstanden ist. In Deutschland ist er gesetzlich geschützt, und die Geschäfte bleiben geschlossen. Das gemeinsame Mittagsgebet der Muslime mit der Predigt findet zwei Tage vorher statt. Der Koran ruft dazu auf, dann den Handel ruhen zu lassen (Sure 62,9). Ist das Gebet beendet, darf man wieder an die Arbeit gehen. Weil es bei uns ein normaler Arbeitstag ist, müssen viele dafür ihre Pause nutzen.`
      ], woerter: [[`Brüstung`, `halbhohe Mauer oder Wand zum Festhalten`], [`Imam`, `Leiter des Gebets in der Moschee`]] }
    },
    8: {
      raetsel: [
        { titel: `Das Buch, das man zuerst hörte`, text: [
          `Mekka ist um das Jahr 600 eine Handelsstadt. Mohammed zieht sich oft aus dem Lärm zurück, in eine Höhle am Berg **Hira**. Dort geschieht 610 etwas, das alles verändert. So erzählen es Muslime: Der Engel Gabriel erscheint ihm und befiehlt: „Lies!“ Mohammed erschrickt, läuft nach Hause und zittert am ganzen Körper. **Chadidscha**, seine Frau, hört ihm zu. Sie ist die Erste, die ihm glaubt.`,
          `Muslime glauben, dass Mohammed von da an über gut zwanzig Jahre hinweg immer wieder Worte von Gott empfing, erst in Mekka, dann in Medina. Er trug sie vor, auch auf den Plätzen seiner Heimatstadt. Seine Anhänger lernten sie auswendig. Das war damals nichts Besonderes, denn nur wenige konnten lesen, und auch Gedichte und Geschichten gab man mündlich weiter.`,
          `Damit nichts verloren ging, hielten Schreiber die Worte zusätzlich fest. Papier kannte man in Arabien noch nicht. Sie nahmen, was da war: flache Knochen, Leder und Palmzweige. Solange Mohammed lebte, kamen immer neue Worte hinzu. Ein fertiges **Buch** konnte es deshalb erst nach 632 geben, dem Jahr, in dem er starb.`,
          `Der Name erinnert bis heute an den Anfang. „Koran“ kommt vom arabischen „Qur’an“. Das heißt „Lesung“ oder „Vortrag“. Wer den ganzen Koran auswendig kann, wird Hafiz genannt, eine Frau Hafiza. Das heißt „Bewahrer“ und „Bewahrerin“.`
        ], woerter: [[`mündlich`, `gesprochen, nicht aufgeschrieben`]] },
        { titel: `Alte Bekannte im Koran`, text: [
          `Wer die Bibel kennt und den Koran aufschlägt, trifft auf viele alte Bekannte. Ihre Namen klingen im Arabischen etwas anders, und auch die Geschichten unterscheiden sich in Einzelheiten.`,
          `Da ist zum Beispiel **Nuh**. Er warnt die Menschen vor einer großen Flut, aber sie lachen ihn aus. Auf Gottes Befehl baut er ein Schiff, und nur wer mit an Bord geht, wird gerettet. Viele Generationen später lebt **Ibrahim**. Er zerschlägt die Götterfiguren in seiner Heimat, weil er nur noch an einen Gott glaubt. Juden, Christen und Muslime nennen ihn den Stammvater ihres Glaubens. **Musa** wächst am Hof des Pharaos in Ägypten auf. Später fordert er, dass der Herrscher sein Volk ziehen lässt. Als sie fliehen, teilt sich vor ihnen das Meer. Von keinem Propheten erzählt der Koran so oft wie von ihm.`,
          `Nur eine einzige Frau wird im Koran mit Namen genannt: **Maryam**. Sogar eine ganze Sure trägt ihren Namen. Ein Engel kündigt ihr an, dass sie ein Kind bekommen wird, obwohl kein Mann sie berührt hat. Dieses Kind ist **Isa**. Er heilt Kranke und ruft die Menschen auf, Gott zu dienen. Für Muslime ist er einer der wichtigsten Propheten.`,
          `Zwischen Gott und den Propheten steht ein Bote, der selbst kein Mensch ist. **Dschibril** bringt Mohammed die Worte des Korans. Auch in der Bibel überbringt er eine Botschaft, die ein Leben völlig verändert.`
        ], woerter: [[`Stammvater`, `Mann, auf den sich viele Generationen zurückführen`], [`Generation`, `Menschen, die ungefähr zur selben Zeit leben`]] },
        { titel: `Zwei heilige Schriften`, text: [
          `Die **Bibel** ist eine kleine Bibliothek. In der Lutherbibel sind es 66 Bücher: Geschichten, Lieder, Briefe und Gesetze. Viele Menschen haben sie über viele Jahrhunderte geschrieben, auf Hebräisch, Aramäisch und Griechisch. Im Mittelpunkt des Neuen Testaments steht Jesus. Die vier Evangelien erzählen von seinem Leben, seinem Tod am Kreuz und seiner Auferstehung, zwei von ihnen auch von seiner Geburt in Bethlehem. Danach folgen Briefe, die der Apostel Paulus und andere an die ersten Gemeinden schickten.`,
          `Der **Koran** entstand in gut zwanzig Jahren und auf Arabisch. Er besteht aus 114 Abschnitten, den **Suren**. Geordnet sind sie nicht nach der Zeit, sondern ungefähr nach der Länge, angefangen mit den langen. Der Koran erzählt weniger der Reihe nach, sondern erinnert, mahnt und lobt Gott. Muslime glauben: Hier spricht nicht Mohammed, sondern Gott selbst.`,
          `Trotzdem begegnen einem im Koran viele Geschichten, die auch in der Bibel stehen. Er berichtet, wie Gott den ersten Menschen erschafft, wie Noah vor der Flut gerettet wird und wie Josef von seinen eifersüchtigen Brüdern in einen Brunnen geworfen wird.`,
          `Manchmal weichen die Erzählungen voneinander ab. Bei Maria kommt im Koran keine Krippe vor. Sie zieht sich allein an einen fernen Ort zurück und hält sich vor Schmerzen am Stamm einer Dattelpalme fest. Dort kommt ihr Sohn zur Welt. Auch über sein Ende sagt der Koran etwas anderes als die Evangelien: Er sei nicht gekreuzigt worden, sondern Gott habe ihn zu sich erhoben (Sure 4,157 und 158).`
        ], woerter: [[`Evangelium`, `„gute Nachricht“, so heißen die vier Bücher über das Leben Jesu`], [`mahnen`, `ernst an etwas erinnern`]] }
      ],
      kirche: { titel: `Isa und Jesus`, text: [
        `In einer evangelischen Kirche liegt auf dem **Altar** meistens ein großes, aufgeschlagenes Buch. Es ist die Bibel, und ihr Platz ist kein Zufall. Alle Blicke gehen dorthin, und im Gottesdienst wird daraus vorgelesen. Auch der Koran wird mit Achtung behandelt. Viele Muslime waschen sich, bevor sie ihn anfassen, und er liegt erhöht auf einem Ständer.`,
        `In beiden Büchern begegnet man Jesus. Der Koran nennt ihn **Isa** und spricht mit großer Hochachtung von ihm. Er wird von der Jungfrau Maryam geboren, heilt Kranke und erweckt mit Gottes Erlaubnis sogar Tote. Er steht in einer langen Reihe von Menschen, die Gott geschickt hat, damit sie an ihn erinnern. Zu dieser Reihe gehören auch Ibrahim und Musa, und mit Mohammed ist sie für Muslime abgeschlossen. Angebetet wird keiner von ihnen, denn das steht allein Gott zu.`,
        `Christinnen und Christen gehen einen Schritt weiter. Sie glauben, dass Gott in Jesus selbst Mensch geworden ist und dass er nach seinem Tod am Kreuz auferstanden ist. Darum beten sie auch zu Jesus und nennen ihn **Gottes Sohn**. Manchmal wird der Unterschied so zusammengefasst: Für Christen zeigt sich Gott vor allem in einem Menschen, für Muslime vor allem in einem Buch.`
      ], woerter: [[`Hochachtung`, `großer Respekt`]] }
    },
    9: {
      raetsel: [
        { titel: `Glauben Christen und Muslime an denselben Gott?`, text: [
          `Drei Menschen haben auf diese Frage geantwortet.`,
          `**Samira, 16, Muslimin:** „Ja. Es gibt doch nur einen Gott. Er hat die Welt erschaffen und schon zu Abraham, Mose und Jesus gesprochen. Christen beten zu ihm mit anderen Worten als ich. Aber zu wem sollten sie sonst beten?“`,
          `**Herr Winterfeld, 58, Christ:** „Nein, das glaube ich nicht. Für mich zeigt sich Gott in Jesus. Er ist Vater, Sohn und Heiliger Geist. Im Koran steht dagegen, dass Gott keinen Sohn hat. Wenn das Wichtigste nicht stimmt, kann es nicht derselbe Gott sein.“`,
          `**Frau Dr. Lang, 41, Religionswissenschaftlerin:** „Das kommt darauf an, wonach man fragt. Beide meinen den einen Gott, der alles geschaffen hat. Aber sie stellen ihn sich verschieden vor. Zwei Menschen können dieselbe Person kennen und trotzdem ganz Unterschiedliches von ihr erzählen.“`,
          `Wer genau hinhört, findet in den Antworten Gemeinsames und Trennendes. In beiden Religionen beruft man sich auf **Abraham**, der im Koran Ibrahim heißt. Fast jede Sure beginnt damit, dass Gott barmherzig ist, und auch die Bibel nennt ihn immer wieder „barmherzig und gnädig“. Dass er am Ende gerecht urteilt, sagen beide Bücher ebenfalls.`,
          `Die Wege trennen sich bei der Frage, wie Gott sich den Menschen zeigt. Christen feiern an Weihnachten, dass er selbst einer von ihnen geworden ist. Muslime sagen: Gott wird nicht Mensch, er spricht. Seine Worte sind für sie in dem Buch zu finden, das Mohammed weitergegeben hat.`
        ], woerter: [[`Religionswissenschaft`, `Fach, das Religionen erforscht und vergleicht`], [`gnädig`, `voller Güte, auch wenn man sie nicht verdient hat`]] },
        { titel: `Was viele über den Islam denken`, text: [
          `Fast **zwei Milliarden Menschen** gehören zum Islam. Entstanden ist er in Arabien, doch schon lange leben dort nicht mehr die meisten Gläubigen. Die Länder mit den größten muslimischen Bevölkerungen liegen in Asien, darunter Indonesien und Pakistan. Nur etwa jeder fünfte Muslim auf der Welt spricht Arabisch als Muttersprache.`,
          `So verschieden die Länder sind, so verschieden leben die Menschen. Beim **Kopftuch** zum Beispiel legen Musliminnen die Worte des Korans unterschiedlich aus. Für die eine gehört es selbstverständlich zum Glauben, für die andere nicht, und manche entscheiden sich im Lauf ihres Lebens um. Auch die Gebäude sehen nicht überall gleich aus. Die ersten Moscheen waren schlicht und kamen ohne Türme aus. **Minarette** baute man erst später, und auf viele Gemeinden in Deutschland weist nur ein Schild an der Tür hin.`,
          `Gemeinsam ist den Muslimen der Glaube, dass im Koran Gott selbst spricht. Mohammed gilt als Überbringer, nicht als Verfasser. In dem Buch kommen auch Personen vor, die man aus der Bibel kennt, etwa Ibrahim und Isa. Gemeinsam ist vielen auch der **Ramadan**, in dem jeden Abend nach Sonnenuntergang wieder gegessen und getrunken wird.`,
          `Oft wird der Islam mit dem **Islamismus** verwechselt. Damit ist eine politische Haltung gemeint. Ihre Anhänger wollen Staat und Gesellschaft nach ihrer eigenen, strengen Auslegung der Religion umformen, ein Teil von ihnen auch mit Gewalt. Die große Mehrheit der Muslime lehnt das ab. Unter islamistischer Gewalt leiden weltweit besonders viele Muslime selbst.`
        ], woerter: [[`auslegen`, `erklären, wie etwas zu verstehen ist`], [`Verfasser`, `jemand, der einen Text geschrieben hat`]] },
        { titel: `Tür an Tür`, text: [
          `Zwischen sechseinhalb und sieben Millionen Musliminnen und Muslime leben in Deutschland. Das ist ungefähr jeder zwölfte Mensch. Viele sind hier geboren und gehen hier zur Schule oder zur Arbeit. In vielen Städten liegen eine Moschee und eine Kirche nur wenige Straßen voneinander entfernt.`,
          `Seit 1997 laden Moscheen jedes Jahr am 3. Oktober zum **Tag der offenen Moschee** ein. Das Datum ist mit Absicht gewählt, denn es ist der Tag der Deutschen Einheit. Die Gemeinden wollen zeigen, dass sie dazugehören. Man kann sich umsehen, Fragen stellen und Tee trinken. Auch Kirchengemeinden laden ein, etwa zum gemeinsamen Essen am Abend im Ramadan.`,
          `Dabei muss niemand so tun, als wäre alles gleich. Ihr habt gesehen, was beide Religionen verbindet und worin sie sich unterscheiden. Man kann verschieden glauben und sich trotzdem über den Gartenzaun grüßen, ein Paket annehmen oder sich im Treppenhaus helfen.`,
          `Genau dafür gibt es ein Wort. Seine acht Buchstaben habt ihr an den Stationen gesammelt, zwei von ihnen kommen doppelt vor.`
        ], woerter: [[`Absicht`, `Plan, den man bewusst verfolgt`]] }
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
            { text: `Id mubarak`, tipp: `Id mubarak wünscht man sich an einem Fest.` },
            { text: `Wa aleikum as-salam`, richtig: true },
            { text: `Ramadan mubarak`, tipp: `Ramadan mubarak wünscht man sich im Fastenmonat.` }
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
          frage: `Masdschid heißt „Ort der Niederwerfung“. Was darf deshalb nicht auf den Teppich?`,
          anleitung: `Tippt alles an, was draußen bleibt.`,
          anleitung3d: `Tippt ein Ding an und dann das Regal oder den Korb.`,
          antworten: [
            { text: `blaue Schuhe`, ding: "schuh0", richtig: true, tipp: `Beim Beten berührt die Stirn den Boden. Was bringen Schuhe von draußen mit?` },
            { text: `Gebetskette`, ding: "kette", tipp: `Damit zählt man kurze Gebete. Spricht etwas dagegen, sie mit hineinzunehmen?` },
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
        suche: `Was legen viele Christen ab, wenn sie in die Kirche kommen? Findet den Platz dafür.`,
        finden: ["garderobe"],
        wo: [`Man legt es gleich am Eingang ab. Dreht euch um.`, `Es sitzt auf dem Kopf.`],
        gefunden: `In der Kirche behält man die Schuhe an. Viele Christen nehmen aber Mütze oder Hut ab.`,
        links: `Schuhe ausziehen`, rechts: `Hut oder Mütze abnehmen`,
        frage: `In der Moschee zieht man die Schuhe aus, in der Kirche nimmt man den Hut ab. Welcher Gedanke steckt hinter beidem?`,
        antworten: [
          { text: `Der Raum soll sauber bleiben.`, tipp: `Bei den Schuhen spielt Sauberkeit mit. Aber macht ein Hut eine Kirche schmutzig?` },
          { text: `Man zeigt Respekt vor einem besonderen Ort.`, richtig: true },
          { text: `Arme und Reiche sollen gleich aussehen.`, tipp: `Dieser Gedanke gehört zur Pilgerfahrt nach Mekka. Hier behält jeder seine eigene Kleidung an.` }
        ],
        tipps: [
          `Im Supermarkt behält man Schuhe und Hut an. Was ist an Moschee und Kirche anders?`,
          `Für Gläubige ist es ein Ort, an dem sie Gott nahe sein wollen.`
        ],
        erklaerung: `Moschee und Kirche sind für Gläubige keine Räume wie alle anderen, denn hier geht es um Gott. Das zeigen sie auf verschiedene Weise. Der Respekt vor dem Ort ist beiden gemeinsam.`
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
          // Passt ein Bild nicht, geht es um den ersten falschen Platz: "zuFrueh" gehört zu dem Bild, das dort hängt, "gesucht" zu dem Platz
          zuFrueh: [``, `Mit den Händen und Armen fängt man nicht an.`, `Der Kopf hängt noch zu weit vorn.`, `Die Füße kommen ganz zum Schluss.`],
          gesucht: [`Zuerst wäscht man, was man im Spiegel als Erstes sieht.`, `Nach dem Gesicht kommt das, womit man alles anfasst.`, `Vor den Füßen kommt etwas, das ganz oben ist.`],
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
        frage: `Emir wäscht sich immer wieder vor dem Gebet. Lea wurde als Baby getauft, und das bleibt ihre einzige Taufe. Warum ist das so verschieden?`,
        antworten: [
          { text: `Die Waschung bereitet auf das Gebet vor, die Taufe ist eine Zusage für immer.`, richtig: true },
          { text: `Die Waschung macht zum Muslim, aber nur bis zum nächsten Gebet.`, tipp: `Emir bleibt Muslim, auch wenn er sich gerade nicht gewaschen hat.` },
          { text: `Reinheit ist im Islam wichtig, im Christentum spielt sie keine Rolle.`, tipp: `Auch das Wasser der Taufe steht für einen reinen Anfang. Warum genügt der ein einziges Mal?` }
        ],
        tipps: [
          `Was wäre anders, wenn Emir die Waschung ausließe? Und was, wenn Lea nicht getauft wäre?`,
          `Das eine gehört zu jedem neuen Gebet, das andere zu einem ganzen Leben.`
        ],
        erklaerung: `Beide Male geht es um Wasser, aber nicht um dasselbe. Durch die Taufe gehört man zur christlichen Gemeinschaft, und das muss nicht erneuert werden. Die Waschung gehört zum Beten.`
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
          frage3d: `Frau Yıldız besitzt genug und gibt Zakat. Jede der 40 Münzen steht für 100 Euro. Wie viel gibt sie davon ab?`,
          frage: `Frau Yıldız besitzt genug und gibt Zakat. Wie viel gibt sie von 4000 Euro Erspartem?`,
          loesung: "100",
          einheit: `Euro`,
          genau: {
            0: `Frau Yıldız besitzt genug. Etwas gibt sie also ab.`,
            1: `Gefragt ist nach Euro, nicht nach Münzen.`,
            40: `40 Euro sind erst ein Prozent.`,
            80: `80 Euro sind zwei Prozent. Es fehlt noch ein halbes.`,
            120: `120 Euro sind drei Prozent. Das ist ein halbes zu viel.`,
            wenig: `Das ist zu wenig. Rechnet erst ein Prozent von 4000 Euro aus.`,
            viel: `Das ist zu viel. Rechnet erst ein Prozent von 4000 Euro aus.`
          },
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
            { text: `Salat: Gebet`, richtig: true, fehlt: `Es fehlt noch etwas, das viele Muslime fünfmal am Tag tun.` },
            { text: `Wudu: Waschung`, tipp: `Die Waschung ist eine Vorbereitung. Auf welche Säule bereitet sie vor?` },
            { text: `Hadsch: Pilgerfahrt`, richtig: true, fehlt: `Es fehlt noch eine Reise.` },
            { text: `Zakat: Abgabe`, richtig: true, fehlt: `Es fehlt noch etwas, das mit Geld zu tun hat.` },
            { text: `Schahada: Bekenntnis`, richtig: true, fehlt: `Es fehlt noch ein Satz, den man spricht.` },
            { text: `Sadaqa: Spende`, tipp: `Diese Spende ist freiwillig. Welche Abgabe ist dagegen Pflicht?` },
            { text: `Saum: Fasten`, richtig: true, fehlt: `Es fehlt noch etwas, das zum Ramadan gehört.` }
          ],
          urteilFalsch: `keine der fünf Säulen`,
          tipps: [
            `Nicht alles, was Muslime tun, ist eine Säule. Fragt euch: Ist es selbst eine Pflicht oder nur Vorbereitung oder freiwillig?`,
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
        frage: `Herr Petersen sagt: „Ich gebe in der Kirche, was ich möchte. Was Pflicht ist, kommt nicht von Herzen.“ Was könnte Frau Yıldız antworten?`,
        antworten: [
          { text: `„Die Zakat ist eine Steuer. Mit meinem Glauben hat sie nichts zu tun.“`, tipp: `Die Zakat ist eine der fünf Säulen. Kann sie dann nichts mit dem Glauben zu tun haben?` },
          { text: `„Mein Besitz gehört am Ende Gott. Die Pflicht erinnert mich daran, zu teilen.“`, richtig: true },
          { text: `„Stimmt. Darum zählen im Islam nur freiwillige Spenden.“`, tipp: `Freiwillige Spenden gibt es im Islam auch. Aber welche Abgabe gehört zu den fünf Säulen?` }
        ],
        tipps: [
          `Überlegt, warum es für Frau Yıldız überhaupt eine Pflicht gibt.`,
          `Wem gehört Besitz nach islamischem Glauben?`
        ],
        erklaerung: `Beide wollen teilen, begründen es aber verschieden. Die Pflicht sorgt dafür, dass Arme nicht von der Laune anderer abhängen. Bei der Kollekte kommt es darauf an, gern zu geben. Was überzeugt euch mehr?`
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
            { name: `Beginn`, richtig: 1, tipps: {
              Nacht: `In der Nacht darf man noch essen. Es beginnt etwas später.`, Mitternacht: `Um Mitternacht darf man noch essen. Es beginnt später.`, Abenddämmerung: `Am Abend darf man essen.`,
              Sonnenaufgang: `Wenn die Sonne zu sehen ist, wird schon gefastet. Es beginnt etwas früher.`, Sonnenuntergang: `Da geht der Tag zu Ende. Habt ihr Beginn und Ende verwechselt?`,
              sonst: `Dann ist es längst hell und es wird schon gefastet. Es beginnt viel früher.` } },   // Morgendämmerung (gezählt ab 0)
            { name: `Ende`, richtig: 5, tipps: {
              Nacht: `So lange muss niemand warten. Es endet früher.`, Mitternacht: `So lange muss niemand warten. Es endet früher.`, Abenddämmerung: `Fast. Es endet etwas früher.`,
              Morgendämmerung: `Am Morgen fängt der Fastentag erst an.`, Sonnenaufgang: `Am Morgen hat der Fastentag erst angefangen.`,
              sonst: `Dann steht die Sonne noch am Himmel. Es endet später.` } }      // Sonnenuntergang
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
            { text: `ein kleines Kind`, richtig: true, fehlt: `Es fehlt noch jemand, der zu jung zum Fasten ist.` },
            { text: `ein Vater im Büro`, tipp: `Die Arbeit im Büro macht müde. Gefährdet Fasten dabei die Gesundheit?` },
            { text: `eine Schwangere`, richtig: true, fehlt: `Es fehlt noch jemand, der Kraft für zwei braucht.` },
            { text: `eine Reisende`, richtig: true, fehlt: `Es fehlt noch jemand, der unterwegs ist.` },
            { text: `eine Studentin`, tipp: `Sie ist erwachsen, und vom Lernen wird man nicht krank. Gilt eine Ausnahme für sie?` },
            { text: `ein Kranker`, richtig: true, fehlt: `Es fehlt noch jemand, der erst wieder gesund werden soll.` }
          ],
          urteilRichtig: `muss nicht fasten`,
          urteilFalsch: `fastet`,
          tipps: [
            `Fasten soll niemanden krank machen.`,
            `Es sind vier. Auch wer unterwegs ist, gehört dazu.`
          ],
          erklaerung3d: `Kleine Kinder, Schwangere, Kranke und Reisende müssen nicht fasten. Nach Sonnenuntergang essen alle zusammen. Am Ende des Ramadan wird das Zuckerfest gefeiert.`,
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
        frage: `Lea isst bis Ostern keine Süßigkeiten, Emir fastet im Ramadan. Lea sagt: „Dann machen wir ja dasselbe.“ Was antwortet ihr?`,
        antworten: [
          { text: `Stimmt. Beide verzichten wochenlang und essen erst am Ende wieder normal.`, tipp: `Was tut Emir jeden Abend nach Sonnenuntergang? Und was isst Lea mittags?` },
          { text: `Stimmt nicht. Nur bei Emir hat der Verzicht mit dem Glauben zu tun.`, tipp: `Woran denken Christen in den Wochen vor Ostern?` },
          { text: `Stimmt zum Teil. Der Sinn ist ähnlich, die Regeln sind verschieden.`, richtig: true }
        ],
        tipps: [
          `Trennt zwei Fragen: Warum verzichten sie? Und wie verzichten sie?`,
          `Wer hat die Regel selbst ausgesucht, und für wen steht sie schon fest?`
        ],
        erklaerung: `Beide unterbrechen den Alltag, um an Gott zu denken. Für Emir steht fest, wann er nichts isst und trinkt. Lea hat sich selbst ausgesucht, worauf sie verzichtet.`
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
          genau: {
            jetzt: `Der Teppich zeigt jetzt nach`, rechts: `Fast. Dreht den Teppich noch ein Stück nach rechts.`, links: `Fast. Dreht den Teppich noch ein Stück nach links.`,
            Süden: `Das ist nicht ganz falsch, Mekka liegt aber auch ein Stück im Osten.`, Osten: `Das ist nicht ganz falsch, Mekka liegt aber auch ein Stück im Süden.`,
            Südwesten: `Süden stimmt schon, Westen noch nicht.`, Nordosten: `Osten stimmt schon, Norden noch nicht.`,
            sonst: `Auf der Karte liegt Mekka aber in einer anderen Richtung.`
          },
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
          anleitung3d: `Tippt ein Modell an, dann seht ihr es aus der Nähe. Zieht danach jede Holztafel zu ihrem Ort.`,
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
            `Das tut man, bevor die Pilgerfahrt richtig losgeht.`,
            `Dafür braucht man ein Gebäude, um das man im Kreis gehen kann.`,
            `Dafür braucht man zwei Orte. Achtet auf das kleine Wort „und“.`,
            `Dafür braucht man viel Platz und bleibt lange dort.`,
            `Achtet auf das Modell: Wo stehen Säulen?`
          ],
          // Zweiter Tipp: etwas über den Ort, an dem die Tafel falsch hing
          platzTipps: [
            `Vor Mekka machen sich die Pilger erst bereit.`,
            `Die Kaaba ist ein großer Würfel auf einem freien Platz.`,
            `Safa und Marwa sind zwei Hügel.`,
            `Arafat ist eine weite Ebene.`,
            `In Mina stehen drei Säulen.`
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
          anleitung3d: `Tippt ein Modell an, dann seht ihr es aus der Nähe. Zieht danach jedes Wort zu seiner Sprache.`,
          spalten: [`Arabisch: Christen und Muslime`, `Maltesisch: Katholiken auf Malta`, `Hebräisch: Altes Testament`, `Aramäisch: Sprache Jesu`],
          karten: [
            { text: `Elohim`, spalte: 2, tipp: `So wird Gott schon auf den ersten Seiten der Bibel genannt.` },
            { text: `Alla`, spalte: 1, tipp: `Es klingt wie Allah, hat am Ende aber kein h. Die Sprache ist nah verwandt.` },
            { text: `Elaha`, spalte: 3, tipp: `So ähnlich könnte Jesus Gott genannt haben.` },
            { text: `Allah`, spalte: 0, tipp: `In welcher Sprache ist der Koran geschrieben?` }
          ],
          platzTipps: [`Arabisch ist die Sprache des Korans.`, `Maltesisch ist mit Arabisch verwandt. Das Wort klingt fast wie Allah.`, `Hebräisch ist die Sprache des Alten Testaments.`, `Aramäisch war die Sprache Jesu.`],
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
        frage: `Moscheen zeigen in Kiel nach Südosten und in Südafrika nach Norden. Viele alte Kirchen zeigen in ganz verschiedenen Ländern nach Osten. Woran liegt das?`,
        antworten: [
          { text: `Moscheen richten sich nach einem Ort, Kirchen nach dem Sonnenaufgang.`, richtig: true },
          { text: `Moscheen zeigen nach Mekka, Kirchen nach Jerusalem.`, tipp: `Bei Mekka stimmt es. Aber von Kiel aus liegt Jerusalem im Südosten, nicht im Osten.` },
          { text: `Beide richten sich nach der Sonne, sie steht aber überall anders.`, tipp: `Nach der Sonne richten sich die Gebetszeiten. Wohin drehen sich Muslime beim Beten?` }
        ],
        tipps: [
          `Seht euch das große Fenster über dem Altar an. Was scheint morgens hindurch?`,
          `Zu einem Ort führt von jedem Land eine andere Richtung. Was ist dagegen überall im Osten?`
        ],
        erklaerung: `Alle Moscheen zeigen zur Kaaba in Mekka, darum ist die Richtung in jedem Land anders. Die Sonne geht überall im Osten auf. Sie erinnert Christen an die Auferstehung Jesu.`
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
          antwortTipps: [`Ein König herrscht. Geht es hier um Macht?`, `Wer alles hört, dem entgeht kein Laut. Geht es hier ums Hören?`, `Der Schöpfer hat die Welt gemacht. Geht es hier darum?`, `Ewig heißt ohne Anfang und Ende. Geht es hier um Zeit?`, `Wer vergibt, verzeiht. Braucht hier jemand Verzeihung?`, `Wer gerecht ist, hilft gegen Unrecht. Geht es hier darum?`],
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
            { text: `Der Erhabene`, spalte: 0, tipp: `Erhaben ist, wer über allem steht.` },
            { text: `Der Freund`, spalte: 1, tipp: `Wie ist ein Freund zu euch?` },
            { text: `Der Barmherzige`, spalte: 1, tipp: `Barmherzig ist, wer anderen hilft und verzeiht.` },
            { text: `Der Zeuge`, spalte: 2, tipp: `Ein Zeuge war dabei. Was kann er deshalb?` },
            { text: `Der König`, spalte: 0, tipp: `Ein König herrscht. Welche Seite von Gott zeigt sich darin?` },
            { text: `Der Bezwinger`, spalte: 0, tipp: `Niemand kann ihm widerstehen. Geht es um Güte, um Wissen oder um etwas anderes?` },
            { text: `Der Versorger`, spalte: 1, tipp: `Er gibt, was man zum Leben braucht. Welche Seite von Gott zeigt sich darin?` },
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
            { text: `Der Barmherzige`, tipp: `Der Barmherzige gehört dazu. Mit diesem Namen beginnen fast alle Suren.` },
            { text: `Der Vergebende`, tipp: `Der Vergebende gehört dazu. Denkt an Samira und ihre Schwester.` },
            { text: `Der Vater`, richtig: true },
            { text: `Der Schöpfer`, tipp: `Der Schöpfer gehört dazu. Denkt an Yusuf und die Sterne.` }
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
        suche: `In Psalm 23 heißt es über Gott: „Er … führet mich zum frischen Wasser.“ Welches Bild an der Wand passt?`,
        finden: ["stab"],
        anders: { burg: `Eine Burg schützt. Wer aber führt zum Wasser?`, licht: `Ein Licht zeigt den Weg. Hier geht aber jemand voran.` },
        wo: [`Wer führt seine Tiere zum Trinken?`, `Ein Hirte hat immer einen Stab dabei.`],
        gefunden: `„Der HERR ist mein Hirte“, so beginnt der Psalm. Die Bibel hat viele Bilder für Gott: Hirte, Burg, Licht, Vater.`,
        namen: [`Der Barmherzige`, `Der Schöpfer`, `Der Vergebende`, `Der Freund`],
        links: `99 schöne Namen`, rechts: `viele Bilder aus der Bibel`,
        frage: `99 Namen im Islam, viele Bilder in der Bibel. Warum begnügen sich beide Religionen nicht mit einem einzigen Wort für Gott?`,
        antworten: [
          { text: `Jeder Name stand früher für einen anderen Gott.`, tipp: `Beide Religionen glauben an einen einzigen Gott. Alle Namen meinen denselben.` },
          { text: `Jedes Wort zeigt nur eine Seite. Keines beschreibt Gott ganz.`, richtig: true },
          { text: `Wer alle Namen und Bilder kennt, hat Gott verstanden.`, tipp: `Davor hat der Gelehrte al-Ghazali gewarnt: Namen aufzählen heißt noch nicht verstehen.` }
        ],
        tipps: [
          `Ist Gott für den Psalmdichter wirklich eine Burg? Was will er damit sagen?`,
          `Stellt euch vor, ihr dürftet einen Menschen nur mit einem einzigen Wort beschreiben.`
        ],
        erklaerung: `Ein Hirte sorgt, ein Richter urteilt, eine Burg schützt. Erst zusammen ergeben die Worte ein Bild, und für Christen und Muslime bleibt Gott größer als alle Worte.`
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
          zuFrueh: [``, `Vor der Heirat muss noch etwas anderes kommen.`, `Als Mohammed die erste Offenbarung empfängt, ist er schon verheiratet.`, `Nach Medina geht Mohammed erst, als er schon Prophet ist.`, `Zurückkehren kann nur, wer vorher weggegangen ist.`, `Der Tod steht am Ende des Lebens.`],
          gesucht: [`Womit fängt jedes Leben an?`, `Chadidscha ist schon an seiner Seite, bevor er Prophet wird.`, `Was macht Mohammed in Mekka zum Propheten?`, `Wohin geht Mohammed, als es für ihn in Mekka zu gefährlich wird?`, `Was geschieht nach den Jahren in Medina, kurz vor seinem Tod?`],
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
        frage: `Jemand sagt: „Der Freitag ist für Muslime das, was der Sonntag für Christen ist.“ Was haltet ihr davon?`,
        antworten: [
          { text: `Das stimmt genau: Beide Religionen verlangen an ihrem Tag völlige Ruhe von der Arbeit.`, tipp: `Der Koran ruft dazu auf, den Handel für das Gebet zu unterbrechen. Gilt das für den ganzen Tag?` },
          { text: `Das stimmt zum Teil: Gepredigt wird an beiden Tagen, aber der Freitag muss kein Ruhetag sein.`, richtig: true },
          { text: `Das stimmt nicht: Freitags betet jeder für sich, und niemand hält eine Predigt.`, tipp: `Wozu braucht die Moschee dann einen Minbar?` }
        ],
        tipps: [
          `Vergleicht zuerst, was in Moschee und Kirche geschieht, und dann den Rest des Tages.`,
          `Viele Muslime in Deutschland nutzen für das Freitagsgebet ihre Mittagspause.`
        ],
        erklaerung: `An beiden Tagen kommt die Gemeinde zusammen und hört eine Predigt. Nach dem Freitagsgebet darf man wieder arbeiten. Der Sonntag erinnert Christen an die Auferstehung Jesu und ist bei uns ein Ruhetag.`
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
          anleitung3d: `Tippt ein Modell an, dann seht ihr es aus der Nähe. Zieht danach jede Holztafel zu ihrem Modell.`,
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
            `Dabei war Mohammed allein und weit weg von der Stadt.`,
            `Sie ist Mohammeds Frau. Wo hört sie ihm zu, als er zitternd heimkommt?`,
            `Dafür braucht man Menschen, die zuhören. Wo sind viele?`,
            `Papier kannte man dort noch nicht. Worauf konnte man schreiben?`,
            `Das ist der letzte Schritt. Was liegt am Ende auf dem Buchständer?`
          ],
          platzTipps: [
            `In die Höhle zog sich Mohammed zum Nachdenken zurück.`,
            `Zu Hause war seine Familie.`,
            `Mitten in Mekka waren viele Menschen.`,
            `Auf Knochen und Leder kann man schreiben.`,
            `Das Buch gab es erst ganz zum Schluss.`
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
            `Vor ihm teilte sich das Meer, und er führte sein Volk aus Ägypten.`,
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
            { text: `Noah baut ein Schiff`, bild: "schiff", spalte: 1, tipp: `Denkt an die Lesebänder. Zu welchem Namen gehörte Nuh?` },
            { text: `114 Suren auf Arabisch`, bild: "suren", spalte: 2, tipp: `Welches Buch ist in Suren eingeteilt?` },
            { text: `Jesus stirbt am Kreuz`, bild: "kreuz", spalte: 0, tipp: `Welches Zeichen steht in der Kirche auf dem Altar?` },
            { text: `Josef wird in den Brunnen geworfen`, bild: "brunnen", spalte: 1, tipp: `Im anderen Buch heißt er Yusuf.` },
            { text: `Maria bringt ihr Kind unter einer Palme zur Welt`, bild: "palme", spalte: 2, tipp: `Und wo wird Jesus in der Weihnachtsgeschichte geboren?` },
            { text: `66 Bücher von vielen Menschen`, bild: "buecher", spalte: 0, tipp: `Welches Buch ist wie eine kleine Bibliothek?` },
            { text: `Gott erschafft Adam`, bild: "erde", spalte: 1, tipp: `Wer nennt Gott den Schöpfer? Nur eine Religion?` },
            { text: `Paulus schreibt Briefe`, bild: "brief", spalte: 0, tipp: `Paulus war Christ und schrieb an die ersten Gemeinden.` },
            { text: `Lange Suren stehen vorn, kurze hinten`, bild: "zeilen", spalte: 2, tipp: `Welches Buch ist in Suren eingeteilt?` }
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
        frage: `Für Muslime zeigt sich Gott vor allem im Koran. Wo zeigt er sich für Christen vor allem?`,
        antworten: [
          { text: `in der Bibel, denn Gott hat sie Wort für Wort diktiert`, tipp: `Die Bibel ist für Christen sehr wichtig. Aber wie viele Menschen haben an ihr geschrieben?` },
          { text: `in den Propheten, denn Jesus ist für Christen einer von ihnen`, tipp: `So sehen Muslime Isa. Was sagen Christen über Jesus, das Muslime nicht sagen?` },
          { text: `in Jesus, denn in ihm ist Gott für sie Mensch geworden`, richtig: true }
        ],
        tipps: [
          `Was feiern Christen an Weihnachten?`,
          `Dem Buch auf der einen Seite steht auf der anderen kein Buch gegenüber.`
        ],
        erklaerung: `Darum kann man Koran und Bibel nicht einfach gleichsetzen. Christen nennen Jesus Gottes Sohn. Für Muslime ist Isa ein wichtiger Prophet, aber nicht Gottes Sohn.`
      }
    }
  }
};

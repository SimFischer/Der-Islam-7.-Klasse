// Alle Karten des Bonusspiels. Hier lassen sich Texte und Fragen ändern, ohne sonst etwas anzufassen.
// name     steht auf der Karte
// wirkung  was im Spiel passiert
// album    Sachtext im Sammelalbum
// fragen   [Frage, richtige Antwort, falsche Antwort, falsche Antwort]
// Ein Feld „start: true“ bedeutet: Diese Karte besitzt man von Anfang an.

export const GRUPPEN = {
  glaube: "Glaube und Leben",
  geschichte: "Geschichte und Ausbreitung",
  orte: "Orte",
  wissen: "Menschen und Wissen",
  handel: "Reise und Handel"
};

const WISSEN = "Wissenskarte: Beantwortet die Frage richtig, dann bekommt ihr einen Wissensstern, zieht 1 Karte und legt gleich noch eine.";

export const KARTEN = {
  /* ---------- Glaube und Leben ---------- */
  schahada: { name: "Schahada", gruppe: "glaube", start: true, wissen: true, wirkung: WISSEN,
    album: ["Das Wort bedeutet „Zeugnis“. Muslime bezeugen damit, dass es keinen Gott gibt außer Gott und dass Mohammed sein Gesandter ist.",
      "Der Satz wird Neugeborenen ins Ohr gesprochen, und viele Muslime möchten ihn auch als letzte Worte sagen. Wer ihn aus Überzeugung vor Zeugen spricht, wird Muslim. Eine Taufe oder etwas Ähnliches gibt es dafür nicht."],
    fragen: [
      ["Warum steht die Schahada an erster Stelle der fünf Säulen?", "Sie sagt, woran Muslime glauben. Darauf bauen die anderen Säulen auf.", "Sie ist die schwierigste der fünf Pflichten.", "Sie wird nur einmal im Jahr gesprochen."],
      ["Wie nennt die Schahada Mohammed?", "Gesandter Gottes", "Sohn Gottes", "Engel Gottes"],
      ["Jemand möchte Muslim werden. Was gehört dazu?", "das Bekenntnis aus Überzeugung sprechen", "sich taufen lassen", "den ganzen Koran auswendig können"]] },
  salat: { name: "Salat", gruppe: "glaube", start: true, wissen: true, wirkung: WISSEN,
    album: ["Salat ist das Pflichtgebet und die zweite Säule. Fünfmal am Tag ist Gebetszeit: in der Morgendämmerung, mittags, nachmittags, nach Sonnenuntergang und in der Nacht.",
      "Die Zeiten richten sich nach dem Stand der Sonne. Deshalb verschieben sie sich im Lauf des Jahres. Gebetet wird in Richtung Mekka, auf einem sauberen Platz und nach der Waschung. Daneben kann jeder frei mit Gott sprechen, in jeder Sprache."],
    fragen: [
      ["Warum verschieben sich die Gebetszeiten im Lauf des Jahres?", "Sie richten sich nach dem Stand der Sonne.", "Jede Moschee legt sie selbst fest.", "Sie richten sich nach den Schulferien."],
      ["Was unterscheidet das Pflichtgebet vom freien Gebet?", "Es hat feste Zeiten und Bewegungen.", "Es darf nur in der Moschee stattfinden.", "Es wird nur vom Imam gesprochen."],
      ["Was muss vor dem Pflichtgebet geschehen?", "die Waschung", "das Fasten", "die Predigt"]] },
  zakat: { name: "Zakat", gruppe: "glaube", start: true, frage: true, wirkung: "Hat die andere Karawane weniger Waren als ihr, gebt ihr 1 Ware ab. Ihr bekommt einen Wissensstern.",
    album: ["Zakat ist die Pflicht zu teilen. Wer genug besitzt, gibt einmal im Jahr einen festen Anteil ab, vom Ersparten meist den vierzigsten Teil.",
      "Das Wort hängt mit „reinigen“ zusammen. Dahinter steht der Gedanke, dass aller Besitz am Ende Gott gehört und die Menschen ihn nur verwalten. Der Koran nennt auch, wem das Geld zusteht, zum Beispiel Armen und Verschuldeten."],
    fragen: [
      ["Eine Familie hat ein Jahr lang 2000 Euro gespart. Wie viel Zakat gibt sie davon?", "50 Euro", "20 Euro", "200 Euro"],
      ["Welcher Gedanke steht hinter der Zakat?", "Besitz gehört am Ende Gott, der Mensch verwaltet ihn.", "Reiche Menschen dürfen nicht Muslime sein.", "Wer viel gibt, muss nicht mehr beten."],
      ["Worin unterscheidet sich die Zakat von einer Kollekte?", "Der Anteil ist festgelegt und Pflicht.", "Sie kommt nur der Moschee zugute.", "Sie wird jeden Freitag eingesammelt."]] },
  saum: { name: "Saum", gruppe: "glaube", wissen: true, wirkung: WISSEN,
    album: ["Saum ist das Fasten im Monat Ramadan. Von der Morgendämmerung bis zum Sonnenuntergang verzichten Muslime auf Essen und Trinken, auch auf Wasser.",
      "Es geht dabei nicht nur um Hunger. Viele versuchen, in dieser Zeit geduldiger zu sein, mehr zu beten und an Arme zu denken. Wer krank oder auf Reisen ist, holt die Tage später nach. Kinder sind noch nicht verpflichtet."],
    fragen: [
      ["Warum fällt der Ramadan jedes Jahr auf andere Tage?", "Der islamische Kalender richtet sich nach dem Mond.", "Ein Imam lost den Termin aus.", "Er beginnt immer mit den Sommerferien."],
      ["Aylin ist im Ramadan krank. Was gilt für sie?", "Sie darf die Tage später nachholen.", "Sie muss trotzdem fasten.", "Sie darf nur Wasser trinken."],
      ["Wann beginnt an einem Fastentag der Verzicht?", "mit der Morgendämmerung", "mit dem Sonnenaufgang", "nach dem Mittagsgebet"]] },
  hadsch: { name: "Hadsch", gruppe: "glaube", start: true, frage: true, wirkung: "Sucht euch eine Ortskarte aus eurem Stapel. Ist keine da, zieht ihr 1 Karte. Dazu gibt es einen Wissensstern.",
    album: ["Der Hadsch ist die große Pilgerfahrt nach Mekka. Jeder Muslim soll sie einmal im Leben machen, wenn Gesundheit und Geld es erlauben.",
      "Die Männer tragen dabei zwei einfache weiße Tücher, so sind Arm und Reich nicht zu unterscheiden. Die Pilger gehen siebenmal um die Kaaba, laufen zwischen zwei Hügeln und beten auf der Ebene Arafat."],
    fragen: [
      ["Warum tragen die Männer beim Hadsch alle die gleichen weißen Tücher?", "Vor Gott sollen alle gleich sein.", "Weiß ist die Farbe von Saudi-Arabien.", "Damit man die Gruppen unterscheiden kann."],
      ["An wen erinnert der Weg zwischen den Hügeln Safa und Marwa?", "an Hagar, die Wasser für ihren Sohn suchte", "an Mohammed, der aus Mekka floh", "an Musa, der durch das Meer zog"],
      ["Wer muss den Hadsch nicht machen?", "wer zu krank oder zu arm dafür ist", "wer schon am Freitagsgebet teilnimmt", "wer nicht Arabisch spricht"]] },
  koran: { name: "Koran", gruppe: "glaube", wissen: true, wirkung: WISSEN,
    album: ["Das Wort bedeutet „Lesung“ oder „Vortrag“. Der Koran hat 114 Suren, die ungefähr nach ihrer Länge geordnet sind, angefangen mit den langen.",
      "Muslime glauben, dass in ihm Gott selbst spricht, und zwar auf Arabisch. Eine Übersetzung hilft beim Verstehen, ersetzt den arabischen Text aber nicht. Wer den ganzen Koran auswendig kann, wird Hafiz oder Hafiza genannt, das heißt Bewahrer und Bewahrerin."],
    fragen: [
      ["Wonach sind die Suren ungefähr geordnet?", "nach ihrer Länge", "nach der Zeit ihrer Entstehung", "nach dem Alphabet"],
      ["Warum lernen Muslime in aller Welt Teile des Korans auf Arabisch?", "Sie glauben, dass Gott in dieser Sprache gesprochen hat.", "Es gibt keine Übersetzungen.", "Alle Muslime sprechen zu Hause Arabisch."],
      ["Worin unterscheidet sich die Bibel vom Koran?", "Sie entstand über viele Jahrhunderte durch viele Menschen.", "Sie erzählt nichts von Abraham und Mose.", "Sie wurde zuerst auf Arabisch geschrieben."]] },
  namen: { name: "Die 99 Namen", gruppe: "glaube", wissen: true, wirkung: WISSEN,
    album: ["Der Koran sagt, dass Gott die schönsten Namen gehören. Nach der Überlieferung sind es 99. Sie beschreiben, wie Menschen Gott erfahren: als Barmherzigen, als Gerechten, als Schöpfer oder als Licht.",
      "Viele Muslime sprechen die Namen mit einer Gebetskette. Kein Name reicht allein aus, denn Gott ist nach islamischem Glauben immer größer als das, was Menschen über ihn sagen können."],
    fragen: [
      ["Warum hat Gott im Islam so viele Namen?", "Ein einziger Name kann ihn nicht ganz beschreiben.", "Es gibt 99 verschiedene Götter.", "Jedes Land hat seinen eigenen Namen für ihn."],
      ["Welcher Name kommt im Christentum vor, aber nicht unter den 99 Namen?", "der Vater", "der Barmherzige", "der Schöpfer"],
      ["Jemand wurde betrogen und niemand glaubt ihm. Welcher Name passt zu seinem Gebet?", "der Gerechte", "der Vergebende", "der Versorger"]] },
  moschee: { name: "Moschee", gruppe: "glaube", start: true, frage: true, wirkung: "Beide Karawanen ziehen 1 Karte.",
    album: ["Auf Arabisch heißt sie Masdschid, „Ort der Niederwerfung“. Eine Moschee braucht einen sauberen Raum und die Gebetsrichtung nach Mekka. Kuppel und Minarett sind häufig, aber nicht vorgeschrieben.",
      "Gebetet wird auf dem Teppich, deshalb zieht man die Schuhe aus. Viele Moscheen sind zugleich Treffpunkt: Man lernt dort, trinkt Tee und hilft sich gegenseitig."],
    fragen: [
      ["Was sagt das arabische Wort Masdschid über die Moschee?", "Sie ist ein Ort, an dem man sich niederwirft.", "Sie ist ein Haus, in dem Gott wohnt.", "Sie ist ein Turm, von dem man ruft."],
      ["Worauf könnte eine Moschee verzichten?", "auf das Minarett", "auf die Gebetsrichtung", "auf einen sauberen Boden"],
      ["Warum stehen in der Moschee keine Bänke?", "Beim Beten braucht man Platz, um niederzuknien.", "Sitzen ist in der Moschee verboten.", "Holz gilt im Islam als unrein."]] },
  iftar: { name: "Iftar", gruppe: "glaube", frage: true, wirkung: "Beide Karawanen bekommen 1 Ware.",
    album: ["Iftar heißt das Essen, mit dem Muslime im Ramadan jeden Abend das Fasten beenden. Es beginnt nach Sonnenuntergang, oft mit einer Dattel und einem Schluck Wasser. So soll es auch Mohammed gehalten haben.",
      "Meist isst man nicht allein. Familien laden Verwandte und Nachbarn ein, und viele Moscheen decken lange Tische für alle, die kommen möchten."],
    fragen: [
      ["Womit beginnen viele das Iftar, und warum?", "mit einer Dattel, weil es auch Mohammed so gehalten haben soll", "mit Fleisch, weil es im Koran vorgeschrieben ist", "mit Brot, weil es an das Abendmahl erinnert"],
      ["Woran erkennt man, dass das Iftar beginnen darf?", "Die Sonne ist untergegangen.", "Der Mond steht am höchsten.", "Es ist sechs Uhr abends."],
      ["Suhur und Iftar sind beide im Ramadan. Was ist der Unterschied?", "Suhur isst man vor dem Fastentag, Iftar danach.", "Suhur ist für Kinder, Iftar für Erwachsene.", "Suhur gibt es am ersten Tag, Iftar am letzten."]] },
  zuckerfest: { name: "Zuckerfest", gruppe: "glaube", frage: true, wirkung: "Ihr zieht 2 Karten, die andere Karawane zieht 1.",
    album: ["Eigentlich heißt es Fest des Fastenbrechens, auf Arabisch Id al-Fitr. Es beginnt, wenn der Ramadan zu Ende ist, und dauert drei Tage. Am ersten Morgen kommen viele zum gemeinsamen Gebet in die Moschee.",
      "Danach besucht man Verwandte, und Kinder bekommen Süßigkeiten oder Geld. Vor dem Fest geben Muslime eine Spende, damit auch Arme mitfeiern können."],
    fragen: [
      ["Warum heißt es eigentlich „Fest des Fastenbrechens“?", "Mit ihm endet der Fastenmonat Ramadan.", "An diesem Tag fasten alle besonders streng.", "An diesem Tag wird das Brot gebrochen."],
      ["Wie sorgen Muslime dafür, dass auch Arme mitfeiern können?", "Sie geben vor dem Fest eine Spende.", "Sie verschieben das Fest.", "Sie verzichten auf das Gebet."],
      ["Womit beginnt für viele der erste Festtag?", "mit einem gemeinsamen Gebet", "mit einem Fastentag", "mit der Abreise nach Mekka"]] },

  /* ---------- Geschichte und Ausbreitung ---------- */
  offenbarung: { name: "Erste Offenbarung", gruppe: "geschichte", wissen: true, wirkung: WISSEN,
    album: ["Mohammed zog sich oft in eine Höhle am Berg Hira zurück, um nachzudenken. Dort geschah nach dem Glauben der Muslime im Jahr 610 etwas, das sein Leben veränderte: Der Engel Gabriel, auf Arabisch Dschibril, befahl ihm: „Lies!“",
      "Mohammed lief erschrocken nach Hause. In den gut zwanzig Jahren danach empfing er nach muslimischem Glauben immer wieder Worte von Gott."],
    fragen: [
      ["Welche Aufgabe hat Dschibril nach islamischem Glauben?", "Er überbringt Mohammed Gottes Worte.", "Er schreibt den Koran auf Papier.", "Er führt Mohammeds Heer an."],
      ["Wie reagierte Mohammed nach der Überlieferung auf das Erlebnis in der Höhle?", "Er erschrak und lief nach Hause.", "Er ging sofort zu den Händlern predigen.", "Er baute an dieser Stelle eine Moschee."],
      ["In welchem Jahr hatte Mohammed nach islamischem Glauben die erste Offenbarung?", "610", "570", "622"]] },
  chadidscha: { name: "Chadidscha", gruppe: "geschichte", start: true, frage: true, wirkung: "Ihr bekommt 1 Ware.",
    album: ["Chadidscha war eine reiche Kaufmannswitwe in Mekka. Mohammed führte für sie Karawanen. Sie merkte, dass sie sich auf ihn verlassen konnte, und machte ihm einen Heiratsantrag.",
      "Als er nach der ersten Offenbarung zitternd nach Hause kam, hörte sie ihm zu und glaubte ihm. Muslime verehren sie deshalb als erste Muslimin. Sie starb im Jahr 619."],
    fragen: [
      ["Warum gilt Chadidscha als erste Muslimin?", "Sie glaubte Mohammed als Erste.", "Sie schrieb den Koran auf.", "Sie pilgerte als Erste zur Kaaba."],
      ["Was war an ihrer Heirat mit Mohammed ungewöhnlich?", "Sie machte ihm den Antrag.", "Sie kannten sich vorher nicht.", "Sie heirateten in Medina."],
      ["Wie lernte Chadidscha Mohammed kennen?", "Er führte Karawanen für sie.", "Er hielt Predigten auf dem Markt.", "Er war der Sohn ihres Königs."]] },
  abessinien: { name: "Flucht nach Abessinien", gruppe: "geschichte", frage: true, wirkung: "Ihr bekommt Schutz: Der nächste Angriff bleibt ohne Folgen.",
    album: ["In Mekka wurden die ersten Muslime verspottet und geschlagen. Einige flohen um 615 über das Rote Meer nach Abessinien, das heute in Äthiopien und Eritrea liegt. Dort regierte ein christlicher König.",
      "Nach islamischer Überlieferung verlangte Mekka die Auslieferung. Der König fragte die Flüchtlinge nach ihrem Glauben und hörte, was der Koran über Maria sagt. Danach stellte er sie unter seinen Schutz."],
    fragen: [
      ["Was überzeugte den König nach der Überlieferung, die Muslime zu schützen?", "was der Koran über Maria sagt", "das Gold, das sie mitbrachten", "ein Brief der Kaufleute aus Mekka"],
      ["Was zeigt diese Geschichte über Christen und Muslime?", "Schon früh gab es zwischen ihnen auch Hilfe.", "Sie kannten sich zur Zeit Mohammeds noch nicht.", "Sie hatten von Anfang an denselben Glauben."],
      ["Warum verließen diese Muslime Mekka?", "Sie wurden wegen ihres Glaubens verfolgt.", "Sie wollten dort den Hadsch machen.", "Sie suchten neue Handelswege."]] },
  hidschra: { name: "Hidschra", gruppe: "geschichte", start: true, frage: true, wirkung: "Neuanfang: Mischt eure Handkarten in den Stapel, zieht gleich viele neue und legt noch eine Karte.",
    album: ["Hidschra bedeutet Auswanderung. 622 verließ Mohammed mit seinen Anhängern Mekka, wo sie bedroht wurden, und zog in die Oase Yathrib. Später nannte man sie Medina, „die Stadt“.",
      "Dort sollte er zwischen zerstrittenen Stämmen vermitteln. Aus einer verfolgten Gruppe wurde eine Gemeinschaft mit eigenen Regeln. Dieser Einschnitt war so wichtig, dass mit ihm der islamische Kalender beginnt."],
    fragen: [
      ["Warum beginnt der islamische Kalender mit der Hidschra?", "In Medina wurde aus einer verfolgten Gruppe eine Gemeinschaft.", "In diesem Jahr wurde Mohammed geboren.", "In diesem Jahr wurde der Koran gedruckt."],
      ["Was sollte Mohammed in Yathrib tun?", "zwischen zerstrittenen Stämmen vermitteln", "die Karawanen nach Mekka anführen", "die Götterfiguren aus der Kaaba holen"],
      ["Was geschah zuerst?", "die erste Offenbarung", "die Hidschra", "die Rückkehr nach Mekka"]] },
  kalif: { name: "Der erste Kalif", gruppe: "geschichte", frage: true, wirkung: "Zieht 1 Karte und legt gleich noch eine.",
    album: ["Mohammed starb 632. Einen Nachfolger als Prophet konnte es nach muslimischem Glauben nicht geben, aber jemand musste die Gemeinschaft leiten. Die Wahl fiel auf Abu Bakr, einen seiner engsten Gefährten.",
      "Sein Titel Kalif bedeutet Nachfolger oder Stellvertreter. Nicht alle waren einverstanden: Einige wollten Ali, Mohammeds Vetter und Schwiegersohn. Aus diesem Streit entstanden später Sunniten und Schiiten."],
    fragen: [
      ["Welche Aufgabe hatte ein Kalif nach Mohammeds Tod?", "Er leitete die Gemeinschaft der Muslime.", "Er empfing neue Offenbarungen.", "Er schrieb neue Suren für den Koran."],
      ["Welcher spätere Unterschied geht auf den Streit um die Nachfolge zurück?", "der zwischen Sunniten und Schiiten", "der zwischen Mekka und Medina", "der zwischen Juden und Christen"],
      ["Wen wünschten sich einige statt Abu Bakr?", "Ali, Mohammeds Vetter", "Abu Talib, Mohammeds Onkel", "Ibn Battuta, den Reisenden"]] },
  indonesien: { name: "Händler nach Indonesien", gruppe: "geschichte", frage: true, wirkung: "Ihr bekommt 2 Waren und zieht 1 Karte.",
    album: ["Nach Südostasien kam der Islam vor allem übers Meer. Händler und Gelehrte ließen sich in den Hafenstädten nieder, heirateten dort und erzählten von ihrem Glauben. Das begann vor etwa 700 bis 800 Jahren und dauerte sehr lange.",
      "Heute leben in Indonesien mehr Muslime als in jedem anderen Land. Die meisten Muslime auf der Welt sind also keine Araber."],
    fragen: [
      ["Wie kam der Islam vor allem nach Indonesien?", "durch Händler und Gelehrte", "durch arabische Heere", "durch die Karawanen der Sahara"],
      ["Warum ist der Satz „Die meisten Muslime sind Araber“ falsch?", "Große muslimische Länder wie Indonesien liegen in Asien.", "In Arabien leben überhaupt keine Muslime.", "Die meisten Muslime leben heute in Europa."],
      ["Welcher Weg der Ausbreitung passt nicht zu Indonesien?", "die Eroberung durch arabische Heere", "das Zusammenleben in Hafenstädten", "der Handel über das Meer"]] },

  /* ---------- Orte ---------- */
  mekka: { name: "Mekka", gruppe: "orte", start: true, ort: true, wirkung: "Legt gleich noch eine Karte. Mekka bleibt liegen: Jede richtige Antwort bringt euch 1 Karte.",
    album: ["Mekka liegt in einem trockenen Tal im heutigen Saudi-Arabien. Schon vor Mohammed war es eine reiche Handelsstadt. In der Kaaba standen Figuren vieler Götter, und die Pilger brachten Geld.",
      "Mohammed wurde hier um 570 geboren. 630 ließ er die Figuren entfernen. Seitdem ist die Kaaba nur dem einen Gott geweiht. Muslime auf der ganzen Welt wenden sich beim Gebet zu ihr."] },
  medina: { name: "Medina", gruppe: "orte", start: true, ort: true, wirkung: "Legt gleich noch eine Karte. Medina bleibt liegen: Einmal in der Partie bleibt ein Angriff auf euch ohne Folgen.",
    album: ["Die Oase hieß früher Yathrib. Mohammed lebte hier seit 622 und leitete die Gemeinde. Neben seinem Haus entstand eine einfache Moschee aus Lehmziegeln und Palmstämmen.",
      "Heute steht dort die Prophetenmoschee, eine der größten der Welt. Unter ihrer grünen Kuppel liegt Mohammeds Grab. Nach Mekka ist Medina die zweitwichtigste Stadt des Islam."] },
  jerusalem: { name: "Jerusalem", gruppe: "orte", ort: true, wirkung: "Legt gleich noch eine Karte. Jerusalem bleibt liegen: Zieht eine Karawane durch eine Karte neue Karten, zieht die andere auch 1.",
    album: ["Jerusalem ist drei Religionen heilig. Juden beten an der Westmauer ihres früheren Tempels. Christen besuchen die Grabeskirche. Muslime glauben, dass Mohammed von hier aus seine Himmelsreise antrat.",
      "Der Felsendom mit der goldenen Kuppel wurde 691 oder 692 fertig und gehört zu den ältesten Bauwerken des Islam. In der ersten Zeit beteten die Muslime in Richtung Jerusalem."] },
  bagdad: { name: "Bagdad", gruppe: "orte", ort: true, wirkung: "Legt gleich noch eine Karte. Bagdad bleibt liegen: Jede richtige Antwort bringt euch 1 Ware.",
    album: ["Der Kalif al-Mansur gründete die Stadt im Jahr 762. Der Kern war kreisrund, hatte vier Tore und in der Mitte Palast und Moschee.",
      "Bagdad wurde eine der größten Städte der Welt. Muslime, Christen und Juden übersetzten hier griechische, persische und indische Bücher ins Arabische und forschten weiter. 1258 eroberten die Mongolen die Stadt und zerstörten vieles."] },

  /* ---------- Menschen und Wissen ---------- */
  sternkundiger: { name: "Sternkundiger", gruppe: "wissen", start: true, gegen: "sandsturm", wirkung: "Beendet einen Sandsturm. Ohne Sturm seht ihr die Handkarten der anderen Karawane.",
    album: ["Nachts zeigen die Sterne den Weg. Verlängert man die hintere Kante des Großen Wagens fünfmal, trifft man auf den Polarstern. Er steht immer im Norden.",
      "Muslimische Gelehrte verfeinerten das Astrolabium, ein Messgerät aus Messing. Damit ließen sich Uhrzeit, Gebetszeiten und die Richtung nach Mekka bestimmen. Viele Sterne tragen bis heute arabische Namen, zum Beispiel Aldebaran."] },
  chwarizmi: { name: "al-Chwarizmi", gruppe: "wissen", wirkung: "Seht die obersten 3 Karten eures Stapels an und nehmt 1 davon. Dazu bekommt ihr 2 Waren und legt gleich noch eine Karte.",
    album: ["Muhammad al-Chwarizmi arbeitete um 820 in Bagdad. Er schrieb über das Rechnen mit den indischen Ziffern. Über Übersetzungen kamen diese Zahlen nach Europa, wir nennen sie deshalb arabische Ziffern.",
      "Im Titel eines anderen Buches steht das Wort „al-dschabr“, daraus wurde Algebra. Und aus seinem Namen entstand das Wort Algorithmus, das heute jeder Computer braucht."] },
  battuta: { name: "Ibn Battuta", gruppe: "wissen", wirkung: "Legt einen Ort aus eurem Stapel auf den Tisch. Er ersetzt euren alten Ort. Ist keiner da, zieht ihr 1 Karte. Dazu bekommt ihr 2 Waren.",
    album: ["Ibn Battuta war 21 Jahre alt, als er 1325 im marokkanischen Tanger zum Hadsch aufbrach. Aus der Pilgerfahrt wurden fast dreißig Jahre Reise durch Afrika, Arabien, Indien und wohl bis nach China.",
      "Fast überall fand er Muslime, bei denen er wohnen und sogar als Richter arbeiten konnte. Am Ende diktierte er einen Reisebericht. Ob er wirklich alles selbst gesehen hat, ist umstritten."] },
  musa: { name: "Mansa Musa", gruppe: "wissen", wirkung: "Ihr bekommt 4 Waren. Die andere Karawane bekommt 1.",
    album: ["Mansa Musa herrschte über Mali in Westafrika, ein Reich mit sehr viel Gold. 1324 zog er als Pilger nach Mekka, begleitet von Tausenden Menschen, darunter viele Sklaven.",
      "In Kairo verschenkte er so viel Gold, dass es dort jahrelang weniger wert war. Zurück in Mali ließ er Moscheen bauen und holte Gelehrte ins Land. Timbuktu wurde dadurch weit bekannt."] },

  /* ---------- Reise und Handel ---------- */
  duerre: { name: "Dürre", gruppe: "handel", start: true, angriff: true, wetter: true, verlust: 2, wirkung: "Angriff: Die andere Karawane verliert 2 Waren, wenn sie nicht im nächsten Zug Brunnen oder Oase legt.",
    album: ["Bleibt der Regen lange aus, versiegen Brunnen und die Weiden vertrocknen. Für Karawanen war das lebensgefährlich, denn zwischen zwei Wasserstellen lagen oft mehrere Tagesreisen.",
      "Der Koran beschreibt immer wieder, wie Regen totes Land lebendig macht. In langen Dürren versammeln sich Muslime bis heute zu einem besonderen Gebet um Regen."] },
  sandsturm: { name: "Sandsturm", gruppe: "handel", start: true, angriff: true, wetter: true, verlust: 1, wirkung: "Angriff: Die andere Karawane verliert 1 Ware und 1 Karte, wenn sie nicht im nächsten Zug Sternkundigen oder Zelt legt.",
    album: ["Starker Wind kann Sand und Staub kilometerweit tragen. Dann sieht man kaum die eigene Hand, und Spuren verschwinden in Minuten.",
      "Karawanen hielten an, die Kamele legten sich nieder, und die Menschen schützten Mund und Nase mit Tüchern. Kamele können ihre Nasenlöcher schließen und haben lange, dichte Wimpern."] },
  raeuber: { name: "Räuber", gruppe: "handel", start: true, angriff: true, wirkung: "Angriff: Nehmt der anderen Karawane 1 Ware weg. Eine Karawanserei verhindert das.",
    album: ["Wer Seide oder Gold durch einsames Land führte, musste mit Überfällen rechnen. Darum schlossen sich Händler zu großen Karawanen zusammen, manchmal mit über tausend Kamelen.",
      "Oft bezahlten sie Stämme dafür, dass sie sicher durch deren Gebiet ziehen durften. Herrscher ließen wichtige Wege bewachen, denn vom Handel lebten auch ihre Städte."] },
  brunnen: { name: "Brunnen", gruppe: "handel", start: true, gegen: "duerre", wirkung: "Beendet eine Dürre. Ohne Dürre bekommt ihr 1 Ware.",
    album: ["Am Brunnen trafen sich Menschen und Tiere, hier hörte man Neuigkeiten und schloss Geschäfte ab. Einem Durstigen Wasser zu verweigern gilt im Islam als schweres Unrecht.",
      "Wer einen Brunnen baut, tut etwas Gutes, das lange weiterwirkt. In Mekka gibt es den Brunnen Zamzam. Nach islamischer Überlieferung entsprang er, als Hagar für ihren Sohn Wasser suchte."] },
  oase: { name: "Oase", gruppe: "handel", start: true, gegen: "duerre", wirkung: "Beendet eine Dürre. Ohne Dürre zieht ihr 1 Karte.",
    album: ["In einer Oase kommt Grundwasser an die Oberfläche. Dattelpalmen spenden Schatten, darunter wachsen Obstbäume, Gemüse und Getreide.",
      "Auch Medina war eine Oase. Dort lebten die Menschen vor allem von Datteln. Weil Wasser knapp war, brauchte es genaue Regeln, wer sein Feld wann bewässern durfte."] },
  zelt: { name: "Zelt", gruppe: "handel", start: true, gegen: "sandsturm", wirkung: "Beendet einen Sandsturm. Ohne Sturm bekommt ihr Schutz vor dem nächsten Angriff.",
    album: ["Beduinen ziehen mit ihren Herden durch die Wüste und wohnen in Zelten aus gewebtem Ziegenhaar. Bei Regen quillt das Gewebe auf und wird dicht, bei Hitze lässt es Luft durch.",
      "Gastfreundschaft ist hier überlebenswichtig. Nach alter Sitte wurde ein Fremder drei Tage lang aufgenommen und bewirtet."] },
  kamel: { name: "Kamel", gruppe: "handel", start: true, wirkung: "Legt gleich noch 1 Handelsware. Habt ihr keine, zieht ihr 1 Karte.",
    album: ["In Arabien und Nordafrika lebt das Dromedar, ein Kamel mit einem Höcker. Es kommt viele Tage ohne Wasser aus und kann danach über hundert Liter auf einmal trinken.",
      "Im Höcker speichert es Fett, kein Wasser. Ein Tier trägt etwa 150 bis 200 Kilogramm. Ohne Kamele hätte es den Handel durch die Sahara kaum gegeben."] },
  karawanserei: { name: "Karawanserei", gruppe: "handel", wirkung: "Bleibt liegen, bis sie einen Räuber abwehrt. Ihr bekommt 1 Ware und zieht 1 Karte.",
    album: ["Karawansereien waren Herbergen an den Handelswegen, oft einen Tagesmarsch voneinander entfernt. Hinter dicken Mauern und einem Tor lag ein Hof für Tiere und Waren, ringsum waren Schlafräume.",
      "Viele hatten einen Brunnen und einen Gebetsraum. Manche wurden von reichen Leuten gestiftet, die Reisende ein paar Tage kostenlos wohnen ließen."] },
  gewuerze: { name: "Gewürze", gruppe: "handel", start: true, ware: true, wirkung: "Handelsware: Ihr bekommt 1 Ware. Liegt bei euch ein Ort, sind es 2.",
    album: ["Pfeffer kam aus Indien, Zimt aus Sri Lanka, Muskat von einigen kleinen Inseln im heutigen Indonesien. Auf dem Weg nach Europa ging die Ware durch viele Hände und wurde jedes Mal teurer.",
      "Arabische Händler kannten die Winde, die im Sommer nach Indien und im Winter zurück wehen. So verband der Gewürzhandel halb Asien, Afrika und Europa."] },
  seide: { name: "Seide", gruppe: "handel", start: true, ware: true, wirkung: "Handelsware: Ihr bekommt 2 Waren.",
    album: ["Seide wird aus den Fäden gewonnen, mit denen sich die Raupe des Seidenspinners einspinnt. China hütete das Geheimnis lange.",
      "Die Seidenstraße war nicht eine Straße, sondern ein Netz von Wegen zwischen China und dem Mittelmeer. Kaum ein Händler reiste die ganze Strecke. Mit den Waren wanderten auch Ideen und Religionen."] },
  papier: { name: "Papier", gruppe: "handel", ware: true, wirkung: "Handelsware: Ihr bekommt 1 Ware und legt gleich noch eine Karte.",
    album: ["Papier wurde in China erfunden. Seit dem 8. Jahrhundert stellte man es auch in Samarkand her, bald danach in Bagdad. Es war viel billiger als Pergament, das aus Tierhaut gemacht wird.",
      "So konnten mehr Bücher geschrieben werden, und ganze Straßen voller Buchhändler entstanden. Nach Europa kam das Papier erst einige Jahrhunderte später, zuerst nach Spanien und Italien."] },
  salz: { name: "Salz", gruppe: "handel", start: true, ware: true, wirkung: "Handelsware: Ihr bekommt 1 Ware. Habt ihr weniger als die andere Karawane, sind es 2.",
    album: ["Mitten in der Sahara wurde Salz in großen Platten aus dem Boden gebrochen. Kamele trugen sie nach Süden, wo Salz selten war. Von dort kam Gold zurück.",
      "Salz braucht der Körper zum Leben, und mit ihm hielt sich Fleisch länger. In den Bergwerken arbeiteten oft Sklaven. Mit den Händlern gelangte auch der Islam nach Westafrika."] }
};

// Seltenheit. chance = Gewicht beim freien Ziehen (die festen Zusagen in sammlung.js kommen dazu), tausch = so viele doppelte kostet eine fehlende Karte.
// Was zum Glauben und zu den Anfängen des Islam gehört, steht außerhalb der Rangfolge: Es ist ein Schatz und keine Frage der Stärke.
export const RAENGE = {
  gewoehnlich: { name: "Gewöhnlich", licht: "#D8B48C", chance: 38, tausch: 4, sterne: 1 },
  schatz: { name: "Glaubensschatz", licht: "#5FE6D2", chance: 32, tausch: 4, sterne: 0 },
  selten: { name: "Selten", licht: "#7DB4FF", chance: 20, tausch: 4, sterne: 2 },
  episch: { name: "Episch", licht: "#C77DFF", chance: 8, tausch: 6, sterne: 3 },
  legendaer: { name: "Legendär", licht: "#FFC93C", chance: 2, tausch: 10, sterne: 4 }
};
const RANG = { sternkundiger: "gewoehnlich", sandsturm: "gewoehnlich", brunnen: "gewoehnlich", oase: "gewoehnlich", zelt: "gewoehnlich", kamel: "gewoehnlich", gewuerze: "gewoehnlich", salz: "gewoehnlich",
  duerre: "selten", raeuber: "selten", seide: "selten", papier: "selten", karawanserei: "selten", indonesien: "episch", chwarizmi: "episch", battuta: "episch", bagdad: "legendaer", musa: "legendaer" };
export const rangVon = art => RANG[art] || "schatz";
export const DOPPELT = art => KARTEN[art].gruppe === "handel" ? 2 : 1;   // so oft darf eine Karte ins Deck
export const DECK_GROSS = 15;
export const FRAGEN_MIN = 6;   // so viele Karten mit Fragen gehören mindestens in jedes Deck
export const START_WAREN = 8;
export const START_DECK = ["schahada", "salat", "zakat", "hadsch", "hidschra", "chadidscha", "mekka", "sternkundiger", "duerre", "sandsturm", "brunnen", "zelt", "kamel", "gewuerze", "salz"];

// Wer eine Sammlung vollständig hat, bekommt einmal ein Booster Pack.
export const SAMMLUNGEN = [
  { name: "Fünf Säulen", karten: ["schahada", "salat", "zakat", "saum", "hadsch"] },
  { name: "Ramadan", karten: ["saum", "iftar", "zuckerfest"] },
  { name: "Anfänge des Islam", karten: ["offenbarung", "chadidscha", "abessinien", "hidschra", "kalif"] },
  { name: "Drei heilige Städte", karten: ["mekka", "medina", "jerusalem"] },
  { name: "Wissen in Bagdad", karten: ["bagdad", "chwarizmi", "sternkundiger", "papier"] }
];

// Die Städte auf dem Weg. koennen: 0 = legt oft irgendetwas, 1 = überlegt gut
export const STAEDTE = [
  { id: "damaskus", name: "Damaskus", koennen: 0.35, waren: 4, text: "Am Rand der Wüste handelt man hier seit Jahrtausenden. Die Karawane ist freundlich und legt oft das Erstbeste.",
    deck: ["duerre", "sandsturm", "brunnen", "zelt", "zelt", "moschee", "iftar", "chadidscha", "sternkundiger", "hidschra", "seide", "gewuerze", "salz", "oase", "hadsch"] },
  { id: "kairo", name: "Kairo", koennen: 0.55, waren: 5, text: "In der Stadt am Nil kommen Waren aus drei Erdteilen zusammen. Diese Karawane hat für fast jedes Wetter etwas dabei.",
    deck: ["duerre", "sandsturm", "oase", "brunnen", "zelt", "zuckerfest", "iftar", "moschee", "medina", "papier", "kamel", "raeuber", "gewuerze", "salz", "seide"] },
  { id: "bagdad", name: "Bagdad", koennen: 0.75, waren: 7, text: "Hier sammelt man Bücher wie anderswo Gold. Die Karawane zieht viele Karten.",
    deck: ["bagdad", "chwarizmi", "sternkundiger", "papier", "papier", "duerre", "sandsturm", "raeuber", "brunnen", "moschee", "gewuerze", "salz", "kamel", "zuckerfest", "battuta"] },
  { id: "samarkand", name: "Samarkand", koennen: 0.85, waren: 8, text: "Die Stadt an der Seidenstraße lebt vom Handel. Ihre Karawane kann gut rechnen.",
    deck: ["seide", "seide", "papier", "gewuerze", "salz", "kamel", "karawanserei", "duerre", "duerre", "sandsturm", "raeuber", "oase", "medina", "zelt", "iftar"] },
  { id: "timbuktu", name: "Timbuktu", koennen: 0.95, waren: 9, text: "Salz aus dem Norden, Gold aus dem Süden, dazu berühmte Gelehrte. Das ist die stärkste Karawane.",
    deck: ["musa", "salz", "salz", "gewuerze", "papier", "kamel", "karawanserei", "duerre", "sandsturm", "sandsturm", "raeuber", "raeuber", "abessinien", "oase", "zelt"] }
];

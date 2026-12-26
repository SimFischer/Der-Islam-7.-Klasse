// Alle Karten des Bonusspiels. Hier lassen sich Texte und Fragen ändern, ohne sonst etwas anzufassen.
// name     steht auf der Karte
// wirkung  was im Spiel passiert
// album    Sachtext im Sammelalbum
// fragen   [Frage, richtige Antwort, falsche Antwort, falsche Antwort]
// Ein Feld „start: true“ bedeutet: Diese Karte besitzt man von Anfang an.

export const GRUPPEN = {
  glaube: "Glaube und Leben",
  geschichte: "Geschichte und Ausbreitung",
  gemeinsam: "Islam und Christentum",
  orte: "Orte",
  wissen: "Menschen und Wissen",
  handel: "Reise und Handel"
};

const WISSEN = "Wissenskarte: Beantwortet die Frage richtig, dann bekommt ihr einen Wissensstern, zieht 1 Karte und legt gleich noch eine.";

export const KARTEN = {
  /* ---------- Glaube und Leben ---------- */
  schahada: { name: "Schahada", gruppe: "glaube", start: true, wissen: true, wirkung: WISSEN,
    album: ["Das Wort bedeutet „Zeugnis“. Muslime bezeugen damit, dass es keinen Gott gibt außer Gott und dass Mohammed sein Gesandter ist.",
      "Der Satz gehört zum Gebetsruf, den viele Eltern ihrem neugeborenen Kind ins Ohr sprechen. Viele Muslime möchten ihn auch als letzte Worte sagen. Wer ihn aus Überzeugung vor Zeugen spricht, wird Muslim. Eine Taufe oder etwas Ähnliches gibt es dafür nicht."],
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
      ["Eine Familie besitzt genug und gibt Zakat. Wie viel sind das von 2000 Euro Erspartem?", "50 Euro", "20 Euro", "200 Euro"],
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
  waschung: { name: "Waschung", gruppe: "glaube", wissen: true, wirkung: WISSEN,
    album: ["Vor dem Pflichtgebet waschen sich Muslime, auf Arabisch heißt das Wudu. Der Koran nennt in Sure 5 das Gesicht, die Arme bis zu den Ellbogen, den Kopf und die Füße.",
      "Es geht nicht nur um Sauberkeit. Die Waschung ist ein Übergang: Wer sich wäscht, lässt den Alltag hinter sich und macht sich für Gott bereit. Gibt es kein Wasser, reicht auch saubere Erde oder Sand."],
    fragen: [
      ["Jemand kommt frisch aus der Dusche und fragt, wozu die Waschung noch gut ist. Was passt?", "Sie bereitet auf die Begegnung mit Gott vor.", "Sie ist nur für schmutzige Hände da.", "Sie ersetzt das Gebet."],
      ["Was tun Muslime, wenn sie unterwegs kein Wasser finden?", "Sie nehmen saubere Erde oder Sand.", "Sie lassen das Gebet für immer ausfallen.", "Sie warten bis zum nächsten Freitag."],
      ["Was nennt der Koran bei der Waschung nicht?", "den Rücken", "das Gesicht", "die Füße"]] },
  mihrab: { name: "Mihrab", gruppe: "glaube", frage: true, wirkung: "Seht die obersten 3 Karten eures Stapels an und nehmt 1 davon. Legt gleich noch eine Karte.",
    album: ["Der Mihrab ist eine Nische in der Wand der Moschee. Er zeigt, in welcher Richtung Mekka liegt. Von Schleswig-Holstein aus ist das ungefähr Südosten.",
      "Oft ist er das am schönsten geschmückte Stück der Moschee, mit Kacheln, Mustern und Schrift. Trotzdem ist er kein Altar, und niemand betet die Nische an. In ihr liegt auch nichts Heiliges. Sie gibt nur die Richtung an, damit alle gemeinsam beten können."],
    fragen: [
      ["Warum ist der Mihrab kein Altar?", "Er zeigt nur die Gebetsrichtung an.", "Er steht immer draußen im Hof.", "Er ist nur für Gäste da."],
      ["Auf welcher Seite liegt der Mihrab in einer Moschee in Kiel?", "ungefähr im Südosten", "ungefähr im Norden", "ungefähr im Westen"],
      ["Du betest allein in einem Hotelzimmer. Was ersetzt dir den Mihrab?", "ein Kompass", "ein Kalender", "eine Uhr"]] },
  freitag: { name: "Freitagsgebet", gruppe: "glaube", frage: true, wirkung: "Der Markt ruht: Bis zu eurem nächsten Zug bekommt und verliert niemand Waren. Ihr zieht 2 Karten.",
    album: ["Am Freitagmittag treffen sich viele Muslime zum gemeinsamen Gebet. Vorher hält der Imam von der Kanzel, dem Minbar, eine Predigt.",
      "Der Koran sagt in Sure 62, dass man dann den Handel ruhen lassen soll. Nach dem Gebet darf jeder wieder an die Arbeit gehen. Der Freitag ist also kein Ruhetag wie der Sonntag, auch wenn er in vielen muslimischen Ländern frei ist."],
    fragen: [
      ["Was sagt der Koran über den Handel am Freitag?", "Er soll während des Gebets ruhen.", "Er ist den ganzen Tag verboten.", "Er ist nur am Freitag erlaubt."],
      ["Was haben Freitagsgebet und Sonntagsgottesdienst gemeinsam?", "Es wird gepredigt.", "Es wird getauft.", "Es wird Abendmahl gefeiert."],
      ["Wie heißt die Kanzel in der Moschee?", "Minbar", "Mihrab", "Minarett"]] },
  imam: { name: "Imam", gruppe: "glaube", frage: true, wirkung: "Sucht euch eine Wissenskarte aus eurem Stapel. Ist keine da, zieht ihr 1 Karte. Legt gleich noch eine Karte.",
    album: ["Der Imam steht beim gemeinsamen Gebet vorn und gibt den Takt vor. Das Wort bedeutet „der vorn steht“, also auch Vorbild. Am Freitag predigt er.",
      "Ein Imam ist kein Priester. Er wird nicht geweiht und steht nicht zwischen Gott und den Menschen. Grundsätzlich kann jeder das Gebet leiten, der sich gut auskennt. Viele Imame haben islamische Theologie studiert, sie unterrichten Kinder und beraten Familien."],
    fragen: [
      ["Was unterscheidet einen Imam von einem katholischen Priester?", "Er wird nicht geweiht.", "Er darf nicht predigen.", "Er betet nur allein."],
      ["Es ist kein Imam da. Kann die Gruppe trotzdem gemeinsam beten?", "Ja, jemand mit guten Kenntnissen leitet das Gebet.", "Nein, dann ist jedes Gebet verboten.", "Ja, aber nur ohne Bewegungen."],
      ["Warum passt die Bedeutung „der vorn steht“?", "Der Imam steht beim Gebet vor den anderen.", "Der Imam geht immer als Erster nach Hause.", "Der Imam wohnt im vordersten Haus."]] },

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
  vertrag: { name: "Vertrag von Medina", gruppe: "geschichte", frage: true, wirkung: "Frieden: Bis zu eurem übernächsten Zug darf niemand angreifen. Ihr zieht 1 Karte.",
    album: ["In Medina lebten Stämme, die lange zerstritten waren. Mohammed schloss mit ihnen ein Bündnis. Auch jüdische Stämme gehörten dazu. Sie behielten ihren Glauben, und alle wollten die Stadt gemeinsam verteidigen.",
      "Das Bündnis hielt nicht. Es kam zu Streit und Krieg. Jüdische Stämme wurden vertrieben, und nach islamischer Überlieferung wurden die Männer eines Stammes getötet. Der Vertrag zeigt also einen guten Anfang, die Geschichte danach aber auch, wie er scheiterte."],
    fragen: [
      ["Was galt im Bündnis für die jüdischen Stämme?", "Sie durften ihren Glauben behalten.", "Sie mussten Muslime werden.", "Sie mussten die Stadt sofort verlassen."],
      ["Wie ging es mit dem Bündnis weiter?", "Es zerbrach, und es gab Gewalt.", "Es gilt bis heute.", "Es wurde auf ganz Europa ausgeweitet."],
      ["Warum brauchte Medina so einen Vertrag?", "Die Stämme waren zerstritten.", "Die Stadt hatte kein Wasser.", "Alle wollten nach Mekka ziehen."]] },
  koranbuch: { name: "Der Koran wird ein Buch", gruppe: "geschichte", wissen: true, wirkung: WISSEN,
    album: ["Zu Mohammeds Lebzeiten lernten viele den Koran auswendig. Einzelne Teile standen auf Pergament, Palmstielen und Knochen. Ein fertiges Buch gab es noch nicht.",
      "Nach islamischer Überlieferung ließ der dritte Kalif Uthman um 650 eine einheitliche Fassung schreiben und schickte Abschriften in große Städte. So sollte es keinen Streit um den Wortlaut geben. Bis heute wird der Koran nicht nur gelesen, sondern vor allem vorgetragen."],
    fragen: [
      ["Warum ließ Uthman eine einheitliche Fassung schreiben?", "Es sollte keinen Streit um den Wortlaut geben.", "Er wollte neue Suren dazuschreiben.", "Niemand kannte den Koran noch auswendig."],
      ["Wie wurde der Koran am Anfang vor allem weitergegeben?", "Menschen lernten ihn auswendig.", "Er wurde gedruckt.", "Er wurde in Bildern gemalt."],
      ["Was haben die Anfänge von Bibel und Koran gemeinsam?", "Vieles wurde zuerst mündlich weitergegeben.", "Beide wurden an einem einzigen Tag geschrieben.", "Beide wurden zuerst auf Deutsch geschrieben."]] },
  sunniten: { name: "Sunniten und Schiiten", gruppe: "geschichte", wissen: true, wirkung: WISSEN,
    album: ["Nach Mohammeds Tod stritten die Muslime, wer sie leiten soll. Die einen wählten Abu Bakr, einen engen Gefährten. Andere meinten, es müsse jemand aus Mohammeds Familie sein, nämlich Ali, sein Vetter und Schwiegersohn.",
      "Daraus entstanden zwei Richtungen. Sunniten sind heute die große Mehrheit. Schiiten leben vor allem im Iran, im Irak und in Aserbaidschan. Beide haben denselben Koran, fasten im Ramadan und pilgern nach Mekka."],
    fragen: [
      ["Worum ging es im ersten Streit?", "um die Nachfolge Mohammeds", "um die Richtung des Gebets", "um die Zahl der Suren"],
      ["Was verbindet Sunniten und Schiiten?", "Sie haben denselben Koran.", "Sie haben denselben ersten Nachfolger.", "Sie leben alle im selben Land."],
      ["Warum war Ali für die einen der richtige Nachfolger?", "Er gehörte zu Mohammeds Familie.", "Er war der reichste Kaufmann.", "Er kam aus Bagdad."]] },
  eroberungen: { name: "Große Eroberungen", gruppe: "geschichte", frage: true, wirkung: "Krieg schadet allen: Beide Karawanen verlieren 1 Ware. Ihr bekommt einen Wissensstern.",
    album: ["Ab etwa 634 eroberten arabische Heere Syrien, Ägypten und Persien. Seit 711 kamen auch große Teile Spaniens dazu. So entstand in weniger als hundert Jahren ein riesiges Reich.",
      "Beherrscht werden und Muslim werden ist aber nicht dasselbe. In vielen Ländern blieben die meisten Menschen noch lange Christen, Juden oder Anhänger anderer Religionen. Woanders kam der Islam ganz ohne Heere an, zum Beispiel durch Händler."],
    fragen: [
      ["Jemand sagt: „Nach der Eroberung waren dort sofort alle Muslime.“ Was stimmt?", "Viele wurden es erst lange danach oder nie.", "Ja, alle am selben Tag.", "Dort lebten danach gar keine Muslime."],
      ["Welches Land kam erst nach 700 dazu?", "Spanien", "Syrien", "Ägypten"],
      ["Auf welchem Weg kam der Islam auch ohne Krieg in andere Länder?", "durch Händler", "durch Zeitungen", "durch Wahlen"]] },
  kopfsteuer: { name: "Schutz und Kopfsteuer", gruppe: "geschichte", frage: true, wirkung: "Ihr verliert 1 Ware. Dafür bekommt ihr Schutz vor dem nächsten Angriff und zieht 1 Karte.",
    album: ["Juden und Christen gelten im Islam als „Leute der Schrift“, weil auch sie heilige Bücher haben. Unter islamischer Herrschaft durften sie ihren Glauben behalten und bekamen Schutz.",
      "Dafür zahlten die Männer eine besondere Steuer. Gleichberechtigt waren sie nicht, und es gab weitere Einschränkungen. Wie streng das war, hing vom Herrscher ab. Heute gilt in Deutschland: Alle haben dieselben Rechte, egal was sie glauben."],
    fragen: [
      ["Warum heißen Juden und Christen „Leute der Schrift“?", "Sie haben auch heilige Bücher.", "Sie mussten den Koran abschreiben.", "Sie arbeiteten als Schreiber."],
      ["Was beschreibt ihre Lage unter islamischer Herrschaft am besten?", "geschützt, aber nicht gleichberechtigt", "in allem gleichberechtigt", "überall sofort vertrieben"],
      ["Was ist heute in Deutschland anders?", "Alle haben dieselben Rechte, egal was sie glauben.", "Nur Christen zahlen Steuern.", "Der Staat schreibt den Glauben vor."]] },
  mongolen: { name: "Bagdad wird zerstört", gruppe: "geschichte", frage: true, wirkung: "Alle Orte auf dem Tisch werden abgelegt, auch eurer. Ihr zieht 2 Karten.",
    album: ["Im Jahr 1258 eroberten die Mongolen Bagdad. Sehr viele Menschen starben, auch der Kalif. Bibliotheken wurden zerstört, und viele Bücher gingen für immer verloren.",
      "Damit endete die Zeit, in der Bagdad der Mittelpunkt der islamischen Welt war. Das Wissen verschwand trotzdem nicht ganz. Abschriften lagen auch in anderen Städten wie Kairo und Damaskus. Einige Jahrzehnte später wurden viele Mongolen in dieser Gegend selbst Muslime."],
    fragen: [
      ["Warum ging nicht alles Wissen aus Bagdad verloren?", "Abschriften lagen auch in anderen Städten.", "Die Mongolen druckten alle Bücher nach.", "Bagdad hatte gar keine Bücher."],
      ["Was geschah später mit vielen Mongolen in dieser Gegend?", "Sie wurden Muslime.", "Sie zogen nach Spanien.", "Sie wurden zu Kalifen in Mekka."],
      ["Wofür war Bagdad vor 1258 berühmt?", "für seine Gelehrten und Bücher", "für den Felsendom", "für die Kaaba"]] },

  /* ---------- Islam und Christentum ---------- */
  abraham: { name: "Abraham und Ibrahim", gruppe: "gemeinsam", start: true, wissen: true, wirkung: WISSEN,
    album: ["In der Bibel heißt er Abraham, im Koran Ibrahim. Beide Bücher erzählen von einem Menschen, der ganz auf den einen Gott vertraut. Juden, Christen und Muslime berufen sich auf ihn.",
      "Danach gehen die Erzählungen verschiedene Wege. Im Koran errichtet Ibrahim mit seinem Sohn Ismail die Kaaba. In der Bibel führt die Geschichte über den Sohn Isaak weiter zum Volk Israel, zu dem auch Jesus gehört."],
    fragen: [
      ["Warum nennt man Judentum, Christentum und Islam oft „abrahamitische Religionen“?", "Alle drei berufen sich auf Abraham.", "Abraham hat alle drei selbst gegründet.", "Alle drei lesen genau dasselbe Buch."],
      ["Was erzählt der Koran von Ibrahim, die Bibel aber nicht?", "Er errichtet mit Ismail die Kaaba.", "Er glaubt an den einen Gott.", "Er hat einen Sohn."],
      ["Welche beiden Namen gehören zu derselben Person?", "Abraham und Ibrahim", "Abraham und Isa", "Isaak und Ismail"]] },
  opferfest: { name: "Opferfest", gruppe: "gemeinsam", frage: true, wirkung: "Ihr bekommt 2 Waren und gebt der anderen Karawane 1 Ware dazu.",
    album: ["Das Opferfest ist das höchste Fest im Islam. Es fällt in die Tage des Hadsch und erinnert daran, dass Ibrahim bereit war, seinen Sohn zu opfern. Gott ließ das nicht zu. Viele Familien lassen ein Tier schlachten und teilen das Fleisch mit Verwandten und Armen.",
      "Auch die Bibel erzählt davon. Dort ist es der Sohn Isaak. Der Koran nennt an dieser Stelle keinen Namen, die meisten Muslime denken an Ismail."],
    fragen: [
      ["Woran erinnert das Opferfest?", "Ibrahim war bereit, seinen Sohn zu opfern, und Gott verhinderte es.", "Mohammed zog von Mekka nach Medina.", "Der Fastenmonat Ramadan ist zu Ende."],
      ["Welchen Unterschied gibt es bei dieser Geschichte?", "In der Bibel ist es Isaak, viele Muslime denken an Ismail.", "Nur in der Bibel verhindert Gott das Opfer.", "Im Koran kommt Ibrahim gar nicht vor."],
      ["Was geschieht mit dem Fleisch?", "Man teilt es mit Verwandten und Armen.", "Man bringt es nach Mekka zur Kaaba.", "Der Imam bekommt alles."]] },
  noah: { name: "Noah und Nuh", gruppe: "gemeinsam", frage: true, wirkung: "Beendet eine Dürre oder einen Sandsturm. Ohne Wetter bekommt ihr Schutz vor dem nächsten Angriff.",
    album: ["Noah heißt im Koran Nuh. In beiden Büchern baut er auf Gottes Befehl ein Schiff, und eine große Flut kommt. Im Koran ist er vor allem ein Prophet, der die Menschen lange warnt und dafür ausgelacht wird.",
      "Dort weigert sich einer seiner Söhne, an Bord zu gehen, und ertrinkt. In der Bibel überlebt die ganze Familie, und Gott setzt den Regenbogen als Zeichen seines Bundes mit den Menschen."],
    fragen: [
      ["Was erzählt nur die Bibel?", "Gott setzt den Regenbogen als Zeichen.", "Noah baut auf Gottes Befehl ein Schiff.", "Eine große Flut kommt."],
      ["Was tut Nuh im Koran, bevor die Flut kommt?", "Er warnt die Menschen.", "Er baut die Kaaba.", "Er zieht nach Medina."],
      ["Was geschieht im Koran mit einem Sohn von Nuh?", "Er geht nicht an Bord und ertrinkt.", "Er baut das Schiff allein.", "Er wird König von Ägypten."]] },
  mose: { name: "Mose und Musa", gruppe: "gemeinsam", frage: true, wirkung: "Ihr zieht 2 Karten.",
    album: ["Mose heißt im Koran Musa. Kein anderer Mensch wird dort so oft mit Namen genannt. In beiden Büchern tritt er vor den Pharao, führt sein Volk aus Ägypten, und das Meer teilt sich.",
      "Als Kind treibt er in einem Korb auf dem Fluss. In der Bibel nimmt ihn die Tochter des Pharao auf, im Koran die Frau des Pharao. Später empfängt er von Gott Tafeln. Die Bibel erzählt, dass darauf die Zehn Gebote stehen."],
    fragen: [
      ["Was erzählen Bibel und Koran beide?", "Mose führt sein Volk aus Ägypten.", "Mose errichtet die Kaaba.", "Mose wird im Jordan getauft."],
      ["Wer nimmt das Kind im Koran auf?", "die Frau des Pharao", "die Tochter des Pharao", "eine Händlerin aus Mekka"],
      ["Was steht nach der Bibel auf den Tafeln?", "die Zehn Gebote", "die fünf Säulen", "die 99 Namen"]] },
  maria: { name: "Maria und Maryam", gruppe: "gemeinsam", wissen: true, wirkung: WISSEN,
    album: ["Maryam ist die einzige Frau, die der Koran mit Namen nennt. Die 19. Sure trägt ihren Namen. Wie in der Bibel kündigt ein Engel ihr an, dass sie als Jungfrau ein Kind bekommt.",
      "Die Geburt wird verschieden erzählt. In der Bibel legt Maria ihr Kind in Bethlehem in eine Krippe. Im Koran ist Maryam allein unter einer Palme. Dort fließt Wasser für sie, und der Baum schenkt ihr frische Datteln."],
    fragen: [
      ["Was ist im Koran an Maryam besonders?", "Sie ist die einzige Frau, die mit Namen genannt wird.", "Sie ist die Frau von Mohammed.", "Sie schreibt eine der Suren."],
      ["Wo bringt Maryam im Koran ihr Kind zur Welt?", "unter einer Palme", "in einem Stall in Bethlehem", "in der Kaaba"],
      ["Was erzählen Bibel und Koran beide?", "Ein Engel kündigt die Geburt an.", "Hirten kommen zur Krippe.", "Eine Palme schenkt Datteln."]] },
  jesus: { name: "Jesus und Isa", gruppe: "gemeinsam", wissen: true, wirkung: WISSEN,
    album: ["Der Koran nennt Jesus Isa und spricht mit großer Achtung von ihm. Für Muslime ist er ein wichtiger Prophet und ein Mensch. Er heilt Kranke, aber mit Gottes Erlaubnis und nicht aus eigener Kraft.",
      "Für Christen ist Jesus mehr: Gottes Sohn, in dem Gott selbst Mensch wird. Sie glauben, dass er am Kreuz starb und auferstand. Der Koran sagt dagegen, dass Isa nicht gekreuzigt wurde. Hier liegt der größte Unterschied zwischen beiden Religionen."],
    fragen: [
      ["Worin sind sich Christen und Muslime bei Jesus einig?", "Er ist ein besonderer Mensch, den Gott gesandt hat.", "Er ist Gottes Sohn.", "Er starb am Kreuz und stand wieder auf."],
      ["Warum feiern Muslime Ostern nicht?", "Nach dem Koran wurde Isa nicht gekreuzigt.", "Isa kommt im Koran nicht vor.", "Ostern fällt immer in den Ramadan."],
      ["Welcher Satz passt nur zum christlichen Glauben?", "In Jesus wird Gott Mensch.", "Jesus heilte Kranke.", "Maria ist seine Mutter."]] },
  gott: { name: "Derselbe Gott?", gruppe: "gemeinsam", wissen: true, wirkung: WISSEN,
    album: ["Christen und Muslime glauben an einen einzigen Gott, der die Welt erschaffen hat, barmherzig ist und zu Abraham sprach. „Allah“ ist das arabische Wort für Gott, auch arabische Christen beten damit.",
      "Trotzdem reden sie verschieden von ihm. Christen glauben an Vater, Sohn und Heiligen Geist und meinen damit den einen Gott. Für Muslime passt das nicht zur Einheit Gottes. Ob beide denselben Gott meinen, beantworten Gläubige unterschiedlich. Man kann darüber streiten und trotzdem gut zusammenleben."],
    fragen: [
      ["Wen meinen arabische Christen, wenn sie „Allah“ sagen?", "Gott, denn es ist das arabische Wort dafür", "Mohammed, denn er war Araber", "einen anderen Gott als in der Kirche"],
      ["Welcher Satz passt zu beiden Religionen?", "Es gibt nur einen Gott.", "Gott ist Vater, Sohn und Heiliger Geist.", "Gott hat den Koran offenbart."],
      ["Jemand sagt: „Christen glauben an drei Götter.“ Was antworten Christen?", "Vater, Sohn und Heiliger Geist sind ein einziger Gott.", "Ja, für jeden Erdteil gibt es einen.", "Nein, der Sohn und der Heilige Geist sind Engel."]] },
  kirche: { name: "Kirche nebenan", gruppe: "gemeinsam", frage: true, wirkung: "Beide Karawanen bekommen 1 Ware. Ihr zieht dazu 1 Karte.",
    album: ["In vielen Städten stehen Kirche und Moschee nah beieinander. In beiden wird gebetet, gepredigt und für andere gesammelt. Christen treffen sich vor allem am Sonntag, weil Jesus nach ihrem Glauben an diesem Tag auferstand, Muslime am Freitagmittag.",
      "Manches sieht ähnlich aus und bedeutet Verschiedenes. Mit Wasser wird in der Kirche getauft, und das nur einmal. In der Moschee bereitet die Waschung auf das Gebet vor, immer wieder. In vielen Orten besuchen sich die Gemeinden gegenseitig."],
    fragen: [
      ["Warum ist für Christen der Sonntag besonders?", "Sie erinnern sich an die Auferstehung Jesu.", "An diesem Tag wurde die Bibel fertig.", "An diesem Tag endet die Fastenzeit."],
      ["Wasser gibt es in Kirche und Moschee. Was ist der Unterschied?", "Getauft wird man einmal, gewaschen wird vor dem Gebet.", "In der Kirche wäscht man sich die Füße, in der Moschee tauft man.", "In der Moschee ist das Wasser nur zum Trinken da."],
      ["Was haben Imam und Pastorin gemeinsam?", "Beide predigen in ihrer Gemeinde.", "Beide taufen Kinder.", "Beide rufen vom Minarett."]] },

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
  damaskus: { name: "Damaskus", gruppe: "orte", ort: true, wirkung: "Legt gleich noch eine Karte. Damaskus bleibt liegen: Eure nächsten 2 Handelswaren bringen je 1 Ware mehr.",
    album: ["Ab 661 regierten die Kalifen aus der Familie der Umayyaden von Damaskus aus. Ihr Reich reichte bald von Spanien bis nach Indien.",
      "Ihre große Moschee wurde um 715 fertig. Vorher stand dort eine Kirche für Johannes den Täufer, davor ein römischer Tempel. Ein Schrein in der Moschee erinnert noch heute an Johannes. Auch im Koran kommt er vor und heißt dort Yahya."] },
  kairo: { name: "Kairo", gruppe: "orte", ort: true, wirkung: "Legt gleich noch eine Karte. Kairo bleibt liegen: Ist eine Antwort falsch, habt ihr einen zweiten Versuch.",
    album: ["Kairo wurde 969 gegründet. Kurz danach baute man die Moschee al-Azhar. Aus ihr wurde eine der berühmtesten Hochschulen der islamischen Welt, und bis heute studieren dort Menschen aus vielen Ländern.",
      "Seit Jahrhunderten fragen Gläubige bei den Gelehrten der al-Azhar nach, wenn sie nicht wissen, wie sie den Koran verstehen sollen. In Ägypten leben auch viele Christen, die Kopten. Ihre Kirche ist viel älter als die Stadt Kairo."] },
  cordoba: { name: "Córdoba", gruppe: "orte", ort: true, wirkung: "Legt gleich noch eine Karte. Córdoba bleibt liegen: Habt ihr zu Beginn eures Zuges weniger als 5 Handkarten, zieht ihr 1 mehr.",
    album: ["Im 10. Jahrhundert war Córdoba in Spanien eine der größten Städte Europas. Muslime, Juden und Christen lebten hier nebeneinander und lernten voneinander. Ganz gleichberechtigt waren sie nicht, und nicht immer blieb es friedlich.",
      "Die große Moschee ist für ihren Wald aus Säulen und rot-weißen Bögen berühmt. 1236 eroberten Christen die Stadt. Seitdem ist die Moschee eine Kirche, und die Bögen stehen noch."] },
  istanbul: { name: "Istanbul", gruppe: "orte", ort: true, wirkung: "Der andere Ort wird abgelegt. Legt gleich noch eine Karte. Istanbul bleibt liegen: Habt ihr zu Beginn eures Zuges weniger Waren als die andere Karawane, bekommt ihr 1 Ware, höchstens dreimal.",
    album: ["Die Stadt liegt an einer Meerenge, auf der einen Seite Europa, auf der anderen Asien. Früher hieß sie Konstantinopel und war die Hauptstadt eines christlichen Reiches. 1453 eroberten sie die Osmanen.",
      "Die Hagia Sophia erzählt diese Geschichte. 537 wurde sie als Kirche fertig, 1453 wurde sie Moschee, im 20. Jahrhundert ein Museum, und seit 2020 ist sie wieder eine Moschee. Darüber wird bis heute gestritten."] },
  samarkand: { name: "Samarkand", gruppe: "orte", ort: true, wirkung: "Legt gleich noch eine Karte. Samarkand bleibt liegen: Seide und Papier bringen euch 2 Waren mehr.",
    album: ["Samarkand liegt im heutigen Usbekistan, mitten auf der Seidenstraße. Hier wurde Papier hergestellt, das man bald in der ganzen islamischen Welt kaufte.",
      "Berühmt sind die hohen Tore mit blauen Kacheln am Registan-Platz. Dahinter liegen Schulen, in denen Religion, Mathematik und Sternkunde gelehrt wurden. Der Herrscher Ulugh Beg war selbst Sternkundiger. Er ließ hier um 1420 eine riesige Sternwarte bauen."] },
  timbuktu: { name: "Timbuktu", gruppe: "orte", ort: true, wirkung: "Legt gleich noch eine Karte. Timbuktu bleibt liegen: Jede Handelsware bringt euch 1 Ware mehr.",
    album: ["Timbuktu liegt in Mali am Rand der Sahara. Reich wurde die Stadt durch den Handel mit Salz und Gold, aber auch mit versklavten Menschen. In ihren Moscheen und Schulen lernten viele Studenten.",
      "Familien bewahren hier seit Jahrhunderten Hunderttausende alte Handschriften auf. Als 2012 bewaffnete Extremisten die Stadt besetzten, brachten mutige Leute die meisten heimlich in Sicherheit. Die Extremisten waren Muslime, die Retter auch."] },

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
  ibnsina: { name: "Ibn Sina", gruppe: "wissen", wirkung: "Ihr bekommt 1 Ware. Habt ihr weniger Waren als am Anfang der Partie, sind es 2.",
    album: ["Ibn Sina lebte um das Jahr 1000 in Persien. In Europa kennt man ihn als Avicenna. Er war Arzt und Philosoph und schrieb ein riesiges Buch über alles, was man damals über Medizin wusste.",
      "Es wurde ins Lateinische übersetzt, und auch in Europa lernten Studenten noch Jahrhunderte später daraus. Glauben und Forschen gehörten für ihn zusammen: Er wollte auch mit dem Verstand zeigen, dass es Gott gibt."] },
  haitham: { name: "Ibn al-Haitham", gruppe: "wissen", wirkung: "Ihr seht die Handkarten der anderen Karawane, bekommt 1 Ware und legt gleich noch eine Karte.",
    album: ["Vor etwa 1000 Jahren glaubten viele, das Auge sende Strahlen aus. Ibn al-Haitham zeigte mit Versuchen, dass es umgekehrt ist: Wir sehen, weil Licht von den Dingen ins Auge fällt.",
      "Dazu beobachtete er, wie Licht durch ein kleines Loch in einen dunklen Raum fällt und dort ein Bild entsteht, das auf dem Kopf steht. Nach demselben Prinzip arbeitet jede Kamera. Er verlangte, auch berühmten Büchern nicht blind zu glauben, sondern alles zu prüfen."] },
  idschliyya: { name: "al-Idschliyya", gruppe: "wissen", wirkung: "Nehmt den Sternkundigen aus eurem Stapel auf die Hand. Ist er nicht da, zieht ihr 1 Karte. Dazu bekommt ihr 1 Ware.",
    album: ["Im 10. Jahrhundert baute sie in Aleppo Astrolabien. Das sind Messgeräte aus Metall, mit denen man die Höhe der Sterne bestimmt. Gelernt hatte sie das Handwerk wie ihr Vater bei einem bekannten Meister, und sie arbeitete für den Fürsten der Stadt.",
      "Mit einem Astrolabium findet man die Uhrzeit, Gebetszeiten und die Richtung nach Mekka. Die alten Bücher schreiben nur wenige Zeilen über sie. Ihr eigener Vorname fehlt darin, „al-Idschliyya“ ist nur ein Beiname."] },
  fihriyya: { name: "Fatima al-Fihriyya", gruppe: "wissen", wirkung: "Ihr zieht 3 Karten und legt gleich noch eine.",
    album: ["Nach der Überlieferung erbte Fatima al-Fihriyya viel Geld und steckte es nicht in ein schönes Leben. Sie stiftete 859 in Fès in Marokko eine Moschee, die Qarawiyyin.",
      "Dort wurde nicht nur gebetet, sondern auch unterrichtet. Daraus entstand eine Hochschule, die es heute noch gibt. Sie gilt als eine der ältesten der Welt. Aufgeschrieben wurde Fatimas Geschichte erst Jahrhunderte später, deshalb sind sich Forscher bei den Einzelheiten nicht sicher."] },
  rabia: { name: "Rabia von Basra", gruppe: "wissen", wissen: true, wirkung: WISSEN,
    album: ["Rabia lebte im 8. Jahrhundert in Basra im heutigen Irak. Sie war arm und soll als Kind versklavt gewesen sein. Später kamen viele Menschen, um von ihr zu lernen.",
      "Man erzählt, sie sei mit einer Fackel und einem Eimer Wasser durch die Straßen gelaufen. Sie wollte das Paradies anzünden und die Hölle löschen. Niemand sollte Gott aus Angst oder für eine Belohnung lieben, sondern um seinetwillen."],
    fragen: [
      ["Warum wollte Rabia in der Geschichte das Paradies anzünden?", "Niemand sollte Gott nur für eine Belohnung lieben.", "Sie glaubte nicht an Gott.", "Sie wollte die Stadt beleuchten."],
      ["Wofür steht der Eimer Wasser?", "Er soll die Hölle löschen, damit niemand aus Angst glaubt.", "Er ist für die Waschung vor dem Gebet.", "Er ist ein Geschenk für die Armen."],
      ["Welcher Satz passt zu Rabia?", "Ich liebe Gott um seinetwillen.", "Ich bete, damit ich reich werde.", "Ich bete nur, weil ich Angst habe."]] },

  /* ---------- Reise und Handel ---------- */
  duerre: { name: "Dürre", gruppe: "handel", start: true, angriff: true, wetter: true, verlust: 2, wirkung: "Angriff: Die andere Karawane verliert 2 Waren, wenn sie nicht im nächsten Zug Brunnen, Oase oder Noah legt.",
    album: ["Bleibt der Regen lange aus, versiegen Brunnen und die Weiden vertrocknen. Für Karawanen war das lebensgefährlich, denn zwischen zwei Wasserstellen lagen oft mehrere Tagesreisen.",
      "Der Koran beschreibt immer wieder, wie Regen totes Land lebendig macht. In langen Dürren versammeln sich Muslime bis heute zu einem besonderen Gebet um Regen."] },
  sandsturm: { name: "Sandsturm", gruppe: "handel", start: true, angriff: true, wetter: true, verlust: 1, wirkung: "Angriff: Die andere Karawane verliert 1 Ware und 1 Karte, wenn sie nicht im nächsten Zug Sternkundigen, Zelt oder Noah legt.",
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
      "Salz braucht der Körper zum Leben, und mit ihm hielt sich Fleisch länger. In den Bergwerken arbeiteten oft Sklaven. Mit den Händlern gelangte auch der Islam nach Westafrika."] },
  zoll: { name: "Hoher Zoll", gruppe: "handel", angriff: true, wirkung: "Angriff: Die andere Karawane verliert 1 Ware. Hat sie mehr Waren als ihr, sind es 2.",
    album: ["An Stadttoren, Brücken und Häfen mussten Händler Abgaben zahlen. Dafür sorgte ein guter Herrscher für sichere Straßen, Brunnen und Herbergen.",
      "War der Zoll zu hoch, suchten sich die Karawanen einen anderen Weg, und die Stadt verlor ihre Kunden. Auch deshalb blühten manche Handelsstädte auf, und andere wurden vergessen."] },
  basar: { name: "Basar", gruppe: "handel", wirkung: "Ihr bekommt 1 Ware. Beide Karawanen ziehen 1 Karte.",
    album: ["Das Wort Basar kommt aus dem Persischen und bedeutet Markt. Jedes Handwerk hatte dort oft seine eigene Gasse: Schmiede, Schneider, Buchhändler, Gewürzhändler.",
      "Über den Preis wird verhandelt, und dabei erfährt man Neuigkeiten aus fernen Ländern. Häufig lag der Basar gleich neben der großen Moschee. Der Koran verlangt ehrliche Waagen: Wer beim Abwiegen betrügt, tut Unrecht vor Gott."] },
  weihrauch: { name: "Weihrauch", gruppe: "handel", ware: true, wirkung: "Handelsware: Ihr bekommt 1 Ware und zieht 1 Karte.",
    album: ["Weihrauch ist das getrocknete Harz eines Baumes, der im Süden Arabiens und in Ostafrika wächst. Verbrennt man es, steigt duftender Rauch auf. Karawanen brachten es auf der Weihrauchstraße bis ans Mittelmeer.",
      "In der Bibel schenken die Weisen dem neugeborenen Jesus Gold, Weihrauch und Myrrhe. In katholischen und orthodoxen Kirchen wird er bis heute verbrannt, und auch in vielen muslimischen Familien duftet es an Festtagen danach."] },
  gold: { name: "Gold", gruppe: "handel", ware: true, wirkung: "Handelsware: Ihr bekommt 3 Waren. Der nächste Räuber nimmt euch dafür 2 weg.",
    album: ["Viel Gold kam aus Westafrika. Karawanen brachten es durch die Sahara nach Norden, oft im Tausch gegen Salz. Dort prägte man daraus Münzen, die Dinare, und mit ihnen konnte man in vielen Ländern bezahlen.",
      "Der Koran warnt davor, Gold nur zu horten. Wer genug hat, soll teilen. Auch auf gespartes Gold wird deshalb Zakat fällig."] }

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
const RANG = { basar: "gewoehnlich", weihrauch: "gewoehnlich", zoll: "gewoehnlich", kopfsteuer: "gewoehnlich", eroberungen: "gewoehnlich", damaskus: "selten", samarkand: "selten", mongolen: "selten", ibnsina: "selten", haitham: "selten", idschliyya: "selten", kairo: "episch", cordoba: "episch", fihriyya: "episch", gold: "episch", istanbul: "legendaer", timbuktu: "legendaer",
  sternkundiger: "gewoehnlich", sandsturm: "gewoehnlich", brunnen: "gewoehnlich", oase: "gewoehnlich", zelt: "gewoehnlich", kamel: "gewoehnlich", gewuerze: "gewoehnlich", salz: "gewoehnlich",
  duerre: "selten", raeuber: "selten", seide: "selten", papier: "selten", karawanserei: "selten", indonesien: "episch", chwarizmi: "episch", battuta: "episch", bagdad: "legendaer", musa: "legendaer" };
export const rangVon = art => RANG[art] || "schatz";
export const DOPPELT = art => KARTEN[art].gruppe === "handel" ? 2 : 1;   // so oft darf eine Karte ins Deck
export const DECK_GROSS = 15;
export const FRAGEN_MIN = 6;   // so viele Karten mit Fragen gehören mindestens in jedes Deck
export const START_WAREN = 8;
export const START_DECK = ["schahada", "salat", "zakat", "hadsch", "hidschra", "chadidscha", "mekka", "sternkundiger", "duerre", "sandsturm", "brunnen", "zelt", "abraham", "gewuerze", "salz"];

// Wer eine Sammlung vollständig hat, bekommt einmal ein Booster Pack.
export const SAMMLUNGEN = [
  { name: "Fünf Säulen", karten: ["schahada", "salat", "zakat", "saum", "hadsch"] },
  { name: "Ramadan", karten: ["saum", "iftar", "zuckerfest"] },
  { name: "Anfänge des Islam", karten: ["offenbarung", "chadidscha", "abessinien", "hidschra", "kalif"] },
  { name: "Koran und Bibel", karten: ["abraham", "noah", "mose", "maria", "jesus"] },
  { name: "Gute Nachbarn", karten: ["moschee", "kirche", "gott"] },
  { name: "Feste", karten: ["zuckerfest", "opferfest"] },
  { name: "Drei heilige Städte", karten: ["mekka", "medina", "jerusalem"] },
  { name: "In der Moschee", karten: ["moschee", "waschung", "mihrab", "freitag", "imam"] },
  { name: "Streit und Frieden", karten: ["vertrag", "sunniten", "eroberungen", "kopfsteuer"] },
  { name: "Frauen, die Spuren hinterließen", karten: ["chadidscha", "rabia", "idschliyya", "fihriyya"] },
  { name: "Städte der Gelehrten", karten: ["bagdad", "kairo", "cordoba", "timbuktu"] },
  { name: "Schätze der Händler", karten: ["gewuerze", "weihrauch", "seide", "papier", "salz", "gold"] },
  { name: "Wissen in Bagdad", karten: ["bagdad", "chwarizmi", "sternkundiger", "papier"] }
];

// Die Städte auf dem Weg. koennen: 0 = legt oft irgendetwas, 1 = überlegt gut
export const STAEDTE = [
  { id: "damaskus", name: "Damaskus", koennen: 0.35, waren: 4, text: "Am Rand der Wüste handelt man hier seit Jahrtausenden. Die Karawane ist freundlich und legt oft das Erstbeste.",
    deck: ["duerre", "sandsturm", "brunnen", "zelt", "zelt", "moschee", "basar", "chadidscha", "sternkundiger", "hidschra", "seide", "gewuerze", "salz", "oase", "hadsch"] },
  { id: "kairo", name: "Kairo", koennen: 0.55, waren: 5, text: "In der Stadt am Nil kommen Waren aus drei Erdteilen zusammen. Diese Karawane hat für fast jedes Wetter etwas dabei.",
    deck: ["duerre", "sandsturm", "oase", "brunnen", "zelt", "zuckerfest", "iftar", "moschee", "medina", "papier", "kamel", "raeuber", "weihrauch", "salz", "seide"] },
  { id: "bagdad", name: "Bagdad", koennen: 0.75, waren: 7, text: "Hier sammelt man Bücher wie anderswo Gold. Die Karawane zieht viele Karten.",
    deck: ["bagdad", "chwarizmi", "sternkundiger", "papier", "papier", "duerre", "sandsturm", "raeuber", "brunnen", "haitham", "gewuerze", "salz", "kamel", "zuckerfest", "battuta"] },
  { id: "samarkand", name: "Samarkand", koennen: 0.85, waren: 7, text: "Die Stadt an der Seidenstraße lebt vom Handel. Ihre Karawane kann gut rechnen.",
    deck: ["seide", "seide", "papier", "gewuerze", "salz", "kamel", "karawanserei", "duerre", "duerre", "sandsturm", "raeuber", "oase", "samarkand", "zelt", "iftar"] },
  { id: "timbuktu", name: "Timbuktu", koennen: 0.95, waren: 7, text: "Salz aus dem Norden, Gold aus dem Süden, dazu berühmte Gelehrte. Das ist die stärkste Karawane.",
    deck: ["timbuktu", "gold", "salz", "gewuerze", "papier", "kamel", "karawanserei", "duerre", "sandsturm", "sandsturm", "raeuber", "raeuber", "abessinien", "oase", "zelt"] }
];

// Was die Karten der anderen Karawane bewirken, aus eurer Sicht erzählt. {G} ist der Name der Stadt.
const GEGNER = {
  duerre: "Angriff auf euch: Ihr verliert 2 Waren, wenn ihr nicht im nächsten Zug Brunnen, Oase oder Noah legt.",
  sandsturm: "Angriff auf euch: Ihr verliert 1 Ware und 1 Karte, wenn ihr nicht im nächsten Zug Sternkundigen, Zelt oder Noah legt.",
  raeuber: "Angriff auf euch: {G} nimmt euch 1 Ware weg. Eine Karawanserei verhindert das.",
  brunnen: "Beendet eine Dürre bei {G}. Ohne Dürre bekommt {G} 1 Ware.",
  oase: "Beendet eine Dürre bei {G}. Ohne Dürre zieht {G} 1 Karte.",
  zelt: "Beendet einen Sandsturm bei {G}. Ohne Sturm bekommt {G} Schutz vor eurem nächsten Angriff.",
  sternkundiger: "Beendet einen Sandsturm bei {G}. Ohne Sturm sieht {G} eure Handkarten.",
  moschee: "Beide Karawanen ziehen 1 Karte.",
  basar: "{G} bekommt 1 Ware. Beide Karawanen ziehen 1 Karte.",
  chadidscha: "{G} bekommt 1 Ware.",
  hidschra: "Neuanfang: {G} mischt die eigenen Handkarten in den Stapel, zieht gleich viele neue und legt noch eine Karte.",
  hadsch: "{G} sucht sich eine Ortskarte aus dem Stapel. Ist keine da, zieht {G} 1 Karte. Dazu gibt es einen Wissensstern.",
  zuckerfest: "{G} zieht 2 Karten, ihr zieht 1.",
  iftar: "Beide Karawanen bekommen 1 Ware.",
  abessinien: "{G} bekommt Schutz: Euer nächster Angriff bleibt ohne Folgen.",
  medina: "{G} legt gleich noch eine Karte. Medina bleibt liegen: Einmal in der Partie bleibt ein Angriff auf {G} ohne Folgen.",
  bagdad: "{G} legt gleich noch eine Karte. Bagdad bleibt liegen: Jede Karte mit Fragezeichen bringt {G} 1 Ware.",
  samarkand: "{G} legt gleich noch eine Karte. Samarkand bleibt liegen: Seide und Papier bringen {G} 2 Waren mehr.",
  timbuktu: "{G} legt gleich noch eine Karte. Timbuktu bleibt liegen: Jede Handelsware bringt {G} 1 Ware mehr.",
  chwarizmi: "{G} sieht die obersten 3 Karten des eigenen Stapels an und nimmt 1 davon. Dazu bekommt {G} 2 Waren und legt gleich noch eine Karte.",
  haitham: "{G} sieht eure Handkarten, bekommt 1 Ware und legt gleich noch eine Karte.",
  battuta: "{G} legt einen Ort aus dem eigenen Stapel auf den Tisch. Ist keiner da, zieht {G} 1 Karte. Dazu gibt es 2 Waren.",
  kamel: "{G} legt gleich noch 1 Handelsware. Ist keine da, zieht {G} 1 Karte.",
  karawanserei: "Bleibt liegen, bis sie einen eurer Räuber abwehrt. {G} bekommt 1 Ware und zieht 1 Karte.",
  gewuerze: "Handelsware: {G} bekommt 1 Ware. Liegt dort ein Ort, sind es 2.",
  seide: "Handelsware: {G} bekommt 2 Waren.",
  papier: "Handelsware: {G} bekommt 1 Ware und legt gleich noch eine Karte.",
  salz: "Handelsware: {G} bekommt 1 Ware. Hat {G} weniger als ihr, sind es 2.",
  weihrauch: "Handelsware: {G} bekommt 1 Ware und zieht 1 Karte.",
  gold: "Handelsware: {G} bekommt 3 Waren. Euer nächster Räuber nimmt dafür 2 weg."
};
export const wirkungBei = (art, stadt) => (GEGNER[art] || KARTEN[art].wirkung).replaceAll("{G}", stadt);

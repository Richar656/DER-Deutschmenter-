import type { PremiumModule } from './premiumTypes';

export const A2_MODULES_1_TO_6: PremiumModule[] = [
  {
    id: 1,
    code: 'a2p_m1',
    phase: 'A2.1',
    duration: '5–6 Std.',
    titleDe: 'Vergangenheit: Perfekt mit haben und sein',
    titleFr: 'Le passé parlé : Perfekt avec haben et sein',
    titleEn: 'Spoken Past: Perfekt with haben & sein',
    chapters: [
      'Lektion 1: Wochenende & Partizip II (haben vs. sein)',
      'Lektion 2: Trennbare & untrennbare Verben im Perfekt',
      'Lektion 3: war, hatte und Modalverben im Präteritum',
    ],
    objectivesList: [
      'Ich kann über das Wochenende und Reisen im Perfekt berichten.',
      'Ich kann sicher zwischen „haben“ und „sein“ als Hilfsverb unterscheiden.',
      'Ich kann trennbare (angekommen) und untrennbare Verben (besucht) im Partizip II bilden.',
      'Ich kann „war, hatte, wollte, musste, konnte“ im Präteritum anwenden.',
    ],
    objectiveFr:
      'Raconter son week-end et des événements passés à l’oral en maîtrisant haben vs. sein, les particules et war/hatte.',
    objectiveEn:
      'Narrate weekends and past events fluently using haben vs. sein, separable/inseparable Partizip II, and war/hatte.',
    objectiveDe:
      'Vom Wochenende erzählen und Perfekt mit haben/sein sowie war/hatte sicher beherrschen.',
    explanationDe:
      'Das Perfekt bildet man mit haben oder sein auf Position 2 + Partizip II am Satzende. „sein“ steht bei Ortswechsel (gehen, fahren, fliegen, umsteigen) oder Zustandswechsel (aufwachen, einschlafen) sowie bei sein/bleiben/passieren. Untrennbare Verben (be-, ver-, er-, ent-) und Verben auf -ieren bekommen KEIN ge-.',
    explanationFr:
      'Le Perfekt utilise haben ou sein en position 2 et le Partizip II à la fin. On prend « sein » pour les déplacements (fahren, umsteigen, ankommen), les changements d’état (aufwachen, einschlafen) et sein/bleiben/passieren. Sans ge- : préfixes inséparables (besucht, verstanden) et verbes en -ieren (fotografiert).',
    grammarFocus: 'Perfekt (haben/sein + Partizip II) & Präteritum (war/hatte/Modale)',
    grammarRule:
      'Ich habe meine Freunde besucht. · Wir sind um 9 Uhr abgefahren und spät angekommen. · Gestern war ich müde.',
    examples: [
      {
        de: 'Am Wochenende habe ich meine Großeltern in Bafoussam besucht.',
        fr: 'Ce week-end, j’ai rendu visite à mes grands-parents à Bafoussam.',
        en: 'Over the weekend I visited my grandparents in Bafoussam.',
      },
      {
        de: 'Wir sind um neun Uhr abgefahren und erst abends in Berlin angekommen.',
        fr: 'Nous sommes partis à neuf heures et ne sommes arrivés à Berlin que le soir.',
        en: 'We departed at nine and only arrived in Berlin in the evening.',
      },
      {
        de: 'Letzte Woche hatte ich viel Arbeit und musste jeden Abend lange lernen.',
        fr: 'La semaine dernière, j’avais beaucoup de travail et je devais réviser tard chaque soir.',
        en: 'Last week I had a lot of work and had to study late every evening.',
      },
    ],
    keyVocab: [
      { de: 'vorgestern', fr: 'avant-hier', en: 'day before yesterday' },
      { de: 'der Ausflug (¨-e)', fr: 'l’excursion', en: 'day trip' },
      { de: 'besichtigen', fr: 'visiter (un monument)', en: 'to sightsee' },
      { de: 'spät ankommen', fr: 'arriver tard', en: 'to arrive late' },
      { de: 'umsteigen (ist umgestiegen)', fr: 'changer de train/bus', en: 'to transfer' },
      { de: 'passieren (ist passiert)', fr: 'se passer / arriver', en: 'to happen' },
    ],
    grammarDeepDive: [
      {
        title: '1. haben vs. sein im Perfekt',
        ruleFr:
          'On emploie « sein » uniquement pour un déplacement d’un point A à un point B (gehen, fahren, fliegen, ankommen, umsteigen), un changement d’état (aufwachen, einschlafen, sterben) et les verbes sein, bleiben, werden, passieren. Tout verbe avec COD (Akkusativ) prend « haben ».',
        ruleEn:
          'Use sein for A→B movement (gehen, fahren, ankommen, umsteigen), state change (aufwachen, einschlafen), plus sein, bleiben, werden, passieren. Verbs with direct objects take haben.',
        achtung:
          'Piège fréquent : « bleiben » (rester, sans mouvement) et « passieren » (arriver/survenir) prennent TOUJOURS « sein » (Ich bin zu Hause geblieben. Was ist passiert?).',
        memoryTrick: 'Verbe avec « Wohin? » ou « changement d’état » = sein ! Sinon = haben.',
        examples: [
          'Ich bin gestern nach Hamburg gefahren.',
          'Wir sind zwei Tage im Hotel geblieben.',
          'Er hat den ganzen Abend im Park Fußball gespielt.',
        ],
      },
      {
        title: '2. Partizip II: Trennbar vs. Untrennbar',
        ruleFr:
          'Particule séparable (ab-, an-, auf-, ein-, mit-, vor-, zurück-) → ge- entre le préfixe et le verbe : angekommen, eingekauft, aufgestanden. Préfixe inséparable (be-, emp-, ent-, er-, ge-, ver-, zer-) ou -ieren → PAS de ge- : besucht, verstanden, bezahlt, studiert.',
        ruleEn:
          'Separable prefix → -ge- goes between prefix and stem (eingekauft, angekommen). Inseparable prefix (be-, er-, ver-, ent-) or -ieren → NO ge- (besucht, erklärt, studiert).',
        achtung:
          'Ne dites jamais *gebesucht*, *gebezahlt* ou *geankommen* !',
        memoryTrick: 'be-emp-ent-er-ge-miss-ver-zer = 8 préfixes qui bloquent « ge- ».',
        examples: [
          'Ich habe meinen Koffer schnell gepackt.',
          'Der Zug ist pünktlich in Köln angekommen.',
          'Hast du die Hausaufgabe schon verstanden?',
        ],
      },
    ],
    extraLessons: [
      {
        title: 'Lektion 1: Mein Wochenende in Hamburg',
        text: 'Am Samstagmorgen bin ich früh aufgewacht und mit dem ICE von Hannover nach Hamburg gefahren. Am Hauptbahnhof hat mich mein Freund Idriss abgeholt. Zuerst sind wir zum Hafen gegangen und haben eine Bootstour gemacht. Danach haben wir Fisch gegessen und viele Fotos fotografiert. Abends war ich müde, aber sehr glücklich.',
        ttsScript:
          'Am Samstagmorgen bin ich früh aufgewacht und mit dem ICE von Hannover nach Hamburg gefahren. Am Hauptbahnhof hat mich mein Freund Idriss abgeholt. Zuerst sind wir zum Hafen gegangen und haben eine Bootstour gemacht. Danach haben wir Fisch gegessen und viele Fotos fotografiert. Abends war ich müde, aber sehr glücklich.',
        questions: [
          { q: 'Wie ist der Erzähler nach Hamburg gefahren?', a: 'Mit dem ICE (Zug).' },
          { q: 'Wer hat ihn am Hauptbahnhof abgeholt?', a: 'Sein Freund Idriss.' },
          { q: 'Was haben sie nach der Bootstour gemacht?', a: 'Sie haben Fisch gegessen und Fotos gemacht.' },
        ],
      },
      {
        title: 'Lektion 2: Stressiger Montagmorgen',
        text: 'Vorgestern hatte ich einen echten Montag! Mein Wecker hat nicht geklingelt, deshalb bin ich erst um halb acht aufgestanden. Ich konnte kein Frühstück essen und musste sofort zur S-Bahn rennen. Leider hatte die S-Bahn zehn Minuten Verspätung, und im Büro habe ich gemerkt: Ich habe mein Handy zu Hause vergessen!',
        ttsScript:
          'Vorgestern hatte ich einen echten Montag! Mein Wecker hat nicht geklingelt, deshalb bin ich erst um halb acht aufgestanden. Ich konnte kein Frühstück essen und musste sofort zur S-Bahn rennen. Leider hatte die S-Bahn zehn Minuten Verspätung, und im Büro habe ich gemerkt: Ich habe mein Handy zu Hause vergessen!',
        questions: [
          { q: 'Warum ist die Person zu spät aufgestanden?', a: 'Der Wecker hat nicht geklingelt.' },
          { q: 'Was hat sie zu Hause vergessen?', a: 'Ihr Handy.' },
        ],
      },
    ],
    extraListening: [
      {
        title: 'Hören 1: Gespräch nach den Ferien',
        script:
          'Lukas: Hallo Nadine! Wie war dein Urlaub in Österreich? Nadine: Hallo Lukas! Es war traumhaft. Wir sind mit dem Nachtzug nach Salzburg gefahren und vier Tage in den Bergen gewandert. Nur am Donnerstag hat es den ganzen Tag geregnet, da sind wir im Museum geblieben. Lukas: Klingt super!',
        questions: [
          { q: 'Womit ist Nadine nach Salzburg gefahren?', a: 'Mit dem Nachtzug.' },
          { q: 'Was hat sie am Donnerstag wegen des Regens gemacht?', a: 'Sie ist im Museum geblieben.' },
        ],
      },
      {
        title: 'Hören 2: Telefonat nach dem Ausflug',
        script:
          'Paul: Hey Amina, bist du gut in Yaoundé angekommen? Amina: Ja, danke! Der Bus ist pünktlich abgefahren, aber unterwegs hatten wir kurz Stau. Ich habe im Bus ein interessantes Buch gelesen und bin gegen 19 Uhr zu Hause gewesen.',
        questions: [
          { q: 'Was hat Amina im Bus gemacht?', a: 'Sie hat ein interessantes Buch gelesen.' },
          { q: 'Wann war sie ungefähr zu Hause?', a: 'Gegen 19 Uhr.' },
        ],
      },
    ],
    readingTitle: 'Mein Wochenende in Hamburg',
    readingText:
      'Am Samstagmorgen bin ich mit dem Zug nach Hamburg gefahren. Zuerst habe ich den Hafen besichtigt. Danach habe ich mit Freunden Fisch gegessen. Das Wetter war wunderbar.',
    readingQuestion: {
      prompt: 'Wie ist der Autor nach Hamburg gereist?',
      options: ['Mit dem Zug', 'Mit dem Auto', 'Mit dem Flugzeug'],
      answerIndex: 0,
      explanationFr: '« bin ich mit dem Zug nach Hamburg gefahren. »',
      explanationEn: 'By train.',
    },
    listeningPrompt:
      'Hallo Lara, wie war dein Urlaub? – Super! Wir sind nach Österreich gereist, viel gewandert und haben leckeren Kuchen gegessen. Nur am Freitag hat es geregnet.',
    listeningTranslationFr:
      'Salut Lara, comment étaient tes vacances ? – Super ! Nous avons voyagé en Autriche, fait beaucoup de randonnée et mangé de délicieux gâteaux. Il n’a plu que vendredi.',
    listeningQuestion: {
      prompt: 'Wann hat es im Urlaub geregnet?',
      options: ['Am Freitag', 'Am Montag', 'Jeden Tag'],
      answerIndex: 0,
      explanationFr: '« Nur am Freitag hat es geregnet. »',
      explanationEn: 'Only on Friday.',
    },
    writingTaskPrompt:
      'Schreiben Sie einem Freund eine E-Mail über Ihr letztes Wochenende (~45 Wörter, nutzen Sie haben und sein im Perfekt sowie war/hatte).',
    writingModel: {
      format: 'Goethe/telc A2 Practice: Persönliche E-Mail (ca. 45 Wörter)',
      prompt:
        'Berichten Sie einem Freund, was Sie am letzten Wochenende gemacht haben: Wohin sind Sie gefahren, wen haben Sie getroffen und wie war es?',
      modelAnswer:
        'Lieber Marc, wie geht es dir? Am Samstag bin ich mit dem Zug nach Bonn gefahren und habe meinen Cousin besucht. Wir sind am Rhein spazieren gegangen und haben abends zusammen gekocht. Das Wetter war fantastisch! Schreib mir bald! Liebe Grüße, Samuel',
      checklist: [
        'Anrede und Grußformel passend (du)',
        'Mindestens 2 Verben mit sein (gefahren, gegangen)',
        'Mindestens 2 Verben mit haben (besucht, gekocht)',
        'Präteritum war/hatte sinnvoll eingebaut',
      ],
    },
    speakingPrompt:
      'Erzählen Sie: Was haben Sie gestern gemacht? Wohin sind Sie letztes Jahr gereist?',
    speakingRoleplay: {
      title: 'Rollenspiel: Nach dem Wochenende fragen',
      prompt:
        'Treffen Sie Ihren Kurspartner am Montagmorgen. Fragen Sie, wie sein/ihr Wochenende war, und erzählen Sie selbst von einem Ausflug.',
      phrases: [
        'Wie war dein Wochenende?',
        'Ich bin am Samstag nach … gefahren.',
        'Dort habe ich … besichtigt / gegessen.',
        'Leider hatte ich am Sonntag keine Zeit, weil …',
      ],
      modelAnswer:
        'A: Hallo! Wie war dein Wochenende? B: Super! Am Samstag bin ich mit Freunden an den See gefahren. Wir sind geschwommen und haben gegrillt. Und du? A: Ich bin zu Hause geblieben, weil ich für den Test lernen musste.',
    },
    pronunciation: {
      topic: 'Vorsilben im Partizip II: ge- (unbetont) vs. trennbare Vorsilben (betont)',
      tipFr:
        'Dans « ge-macht », « ge- » est très court et non accentué. Dans les verbes séparables comme « ANgekommen » ou « EINgekauft », l’accent tombe fort sur le premier préfixe !',
      tipEn:
        'In "gemacht", ge- is unstressed. In separable participles like "ANgekommen" or "EINgekauft", always stress the first prefix strongly.',
      words: [
        'gemacht [ɡəˈmaxt]',
        'angekommen [ˈanɡəkɔmən]',
        'eingekauft [ˈaɪ̯nɡəkaʊ̯ft]',
        'besucht [bəˈzuːxt]',
        'verstanden [fɛɐ̯ˈʃtandn̩]',
        'aufgestanden [ˈaʊ̯fɡəʃtandn̩]',
      ],
    },
    landeskunde: {
      title: 'Pünktlichkeit & „Montag“ im Alltag in DE/AT/CH',
      text: 'Im Gespräch über die Vergangenheit fragt man montags in Deutschland fast immer Kollegen und Kommilitonen: „Und, wie war dein Wochenende?“ Eine kurze, freundliche Antwort im Perfekt (2–3 Sätze) gehört zum Small Talk im Büro und an der Uni.',
    },
    moduleQuiz: [
      { prompt: 'Wir ___ gestern Abend ins Kino gegangen.', options: ['sind', 'haben', 'waren'], answerIndex: 0, explanationFr: 'gehen indique un déplacement → sein (wir sind).', explanationEn: 'Movement verb gehen takes sein.' },
      { prompt: 'Hast du das neue Buch schon ___?', options: ['gelesen', 'gelest', 'lesen'], answerIndex: 0, explanationFr: 'Partizip II de lesen = gelesen.', explanationEn: 'Irregular Partizip II: gelesen.' },
      { prompt: 'Der Zug ___ um 10:15 Uhr in Frankfurt ___.', options: ['ist … angekommen', 'hat … angekommen', 'ist … geankommen'], answerIndex: 0, explanationFr: 'ankommen (séparable + mouvement) → ist … angekommen.', explanationEn: 'ankommen takes sein and inserts -ge- after an-.' },
      { prompt: 'Ich ___ am Sonntag wegen des Regens zu Hause ___.', options: ['bin … geblieben', 'habe … geblieben', 'bin … gebleibt'], answerIndex: 0, explanationFr: 'bleiben prend toujours sein : bin geblieben.', explanationEn: 'bleiben always uses sein: bin geblieben.' },
      { prompt: 'Meine Eltern haben uns letzte Woche ___.', options: ['besucht', 'gebesucht', 'besuchen'], answerIndex: 0, explanationFr: 'Préfixe inséparable be- → pas de ge- : besucht.', explanationEn: 'Inseparable prefix be- takes no ge-.' },
      { prompt: 'Als Student ___ ich leider nicht viel Geld.', options: ['hatte', 'habe gehabt', 'bin'], answerIndex: 0, explanationFr: 'Pour haben au passé, on préfère le Präteritum « hatte ».', explanationEn: 'Use simple past hatte for haben.' },
      { prompt: 'Was ist hier ___? Warum stehen alle draußen?', options: ['passiert', 'gepassiert', 'passieren'], answerIndex: 0, explanationFr: 'Verbe en -ieren → pas de ge- : passiert (avec ist).', explanationEn: '-ieren verbs take no ge-: passiert.' },
      { prompt: 'Ich habe gestern meine Oma ___.', options: ['angerufen', 'geangerufen', 'anrufen'], answerIndex: 0, explanationFr: 'anrufen (séparable, fort) → angerufen.', explanationEn: 'anrufen → angerufen.' },
      { prompt: 'Wir ___ am Abend schnell ___.', options: ['sind … eingeschlafen', 'haben … eingeschlafen', 'sind … geschlafen ein'], answerIndex: 0, explanationFr: 'einschlafen = changement d’état → sein + eingeschlafen.', explanationEn: 'Change of state einschlafen uses sein.' },
      { prompt: 'Gestern ___ wir leider nicht pünktlich kommen.', options: ['konnten', 'können', 'gekonnt'], answerIndex: 0, explanationFr: 'Präteritum de können (wir) = konnten.', explanationEn: 'Simple past of können (wir) is konnten.' },
    ],
  },
  {
    id: 2,
    code: 'a2p_m2',
    phase: 'A2.1',
    duration: '5–6 Std.',
    titleDe: 'Nebensätze mit weil, dass und wenn',
    titleFr: 'Subordonnées avec weil, dass et wenn',
    titleEn: 'Subordinate Clauses with weil, dass & wenn',
    chapters: [
      'Lektion 1: Gründe angeben (weil vs. denn)',
      'Lektion 2: Meinungen & Hoffnungen mit dass',
      'Lektion 3: Bedingungen & Zeit mit wenn (Satzanfang)',
    ],
    objectivesList: [
      'Ich kann Gründe mit „weil“ (Verb am Ende) und „denn“ (Position 2) ausdrücken.',
      'Ich kann Meinungen, Hoffnungen und Informationen mit „dass“ formulieren.',
      'Ich kann Bedingungen mit „wenn“ auch am Satzanfang richtig stellen.',
      'Ich kann trennbare Verben im Nebensatz wieder zusammenschreiben.',
    ],
    objectiveFr:
      'Justifier ses choix et exprimer des conditions en plaçant le verbe conjugué tout à la fin de la subordonnée.',
    objectiveEn:
      'Give reasons, opinions, and conditions while placing the conjugated verb at the end of subordinate clauses.',
    objectiveDe:
      'Begründungen, Meinungen und Bedingungen mit Verbendstellung korrekt bilden.',
    explanationDe:
      'Nach „weil, dass, wenn“ steht ein Komma und das konjugierte Verb wandert ganz ans Ende des Nebensatzes (trennbares Verb wächst wieder zusammen: „weil ich früh aufstehe“). Steht der Nebensatz auf Position 1, folgt direkt nach dem Komma das konjugierte Verb des Hauptsatzes!',
    explanationFr:
      'Après « weil, dass, wenn », on met une virgule et le verbe conjugué passe tout à la fin (les verbes séparables se recollent : « weil ich um 6 Uhr aufstehe »). Si la subordonnée commence la phrase, le verbe de la principale vient juste après la virgule (« Verb-Komma-Verb »).',
    grammarFocus: 'Nebensatz-Wortstellung (Verb am Ende) & Verb-Komma-Verb',
    grammarRule:
      'Ich lerne Deutsch, weil ich in Berlin studieren möchte. · Wenn ich Zeit habe, besuche ich dich.',
    examples: [
      {
        de: 'Ich bleibe heute zu Hause, weil ich starkes Fieber habe.',
        fr: 'Je reste à la maison aujourd’hui parce que j’ai une forte fièvre.',
        en: 'I am staying home today because I have a high fever.',
      },
      {
        de: 'Ich hoffe, dass der Zug heute pünktlich ankommt.',
        fr: 'J’espère que le train arrivera à l’heure aujourd’hui.',
        en: 'I hope that the train arrives on time today.',
      },
      {
        de: 'Wenn das Wetter schön ist, gehen wir im Park spazieren.',
        fr: 'S’il fait beau, nous allons nous promener dans le parc.',
        en: 'When the weather is nice, we go for a walk in the park.',
      },
    ],
    keyVocab: [
      { de: 'der Grund (¨-e)', fr: 'la raison', en: 'reason' },
      { de: 'hoffen', fr: 'espérer', en: 'to hope' },
      { de: 'glauben / meinen', fr: 'croire / penser', en: 'to think / believe' },
      { de: 'absagen', fr: 'annuler / décliner', en: 'to cancel' },
      { de: 'die Verspätung (-en)', fr: 'le retard', en: 'delay' },
    ],
    grammarDeepDive: [
      {
        title: '1. Verb am Ende: weil, dass, wenn (vs. denn)',
        ruleFr:
          'Avec « weil, dass, wenn », le verbe conjugué passe à la toute fin (au Perfekt, haben/sein est tout à la fin : « weil ich viel gelernt habe »). Avec « denn » (position 0), l’ordre reste Sujet + Verbe.',
        ruleEn:
          'After weil, dass, wenn, the conjugated verb moves to the very end (including haben/sein in Perfekt and modal verbs). After denn, normal V2 order stays.',
        achtung:
          'Ne laissez jamais le verbe en 2e position après « weil » à l’écrit d’examen (*weil ich habe keine Zeit* → *weil ich keine Zeit habe*).',
        memoryTrick: '« weil = Welle (vague) » qui pousse le verbe tout au bout de la phrase !',
        examples: [
          'Er kommt nicht, weil er arbeiten muss.',
          'Er kommt nicht, denn er muss arbeiten.',
          'Sie sagt, dass sie gestern in Douala angekommen ist.',
        ],
      },
      {
        title: '2. Nebensatz auf Position 1 (Verb-Komma-Verb)',
        ruleFr:
          'Si vous commencez la phrase par « Wenn … », toute la subordonnée compte comme Position 1 : le verbe conjugué de la principale suit immédiatement la virgule !',
        ruleEn:
          'If a sentence starts with Wenn…, the whole clause acts as Position 1, so the main clause verb immediately follows the comma.',
        achtung:
          'Erreur typique des francophones : *« Wenn ich Zeit habe, ich komme »* → FAUX ! Correct : *« Wenn ich Zeit habe, komme ich »*.',
        memoryTrick: 'Règle d’or : Verbe (fin subordonnée) + Virgule + Verbe (début principale) !',
        examples: [
          'Wenn du möchtest, können wir zusammen lernen.',
          'Wenn es regnet, nehme ich den Bus.',
        ],
      },
    ],
    extraLessons: [
      {
        title: 'Lektion 1: Nachricht an den Kursleiter',
        text: 'Sehr geehrter Herr Braun, ich schreibe Ihnen, weil ich heute leider nicht in den Deutschkurs kommen kann. Ich habe seit gestern Abend Fieber und starke Halsschmerzen. Ich hoffe, dass es mir morgen wieder besser geht. Wenn ich wieder gesund bin, hole ich alle Übungen sofort nach.',
        ttsScript:
          'Sehr geehrter Herr Braun, ich schreibe Ihnen, weil ich heute leider nicht in den Deutschkurs kommen kann. Ich habe seit gestern Abend Fieber und starke Halsschmerzen. Ich hoffe, dass es mir morgen wieder besser geht. Wenn ich wieder gesund bin, hole ich alle Übungen sofort nach.',
        questions: [
          { q: 'Warum kann die Person heute nicht zum Kurs kommen?', a: 'Weil sie Fieber und Halsschmerzen hat.' },
          { q: 'Was macht sie, wenn sie wieder gesund ist?', a: 'Sie holt alle Übungen nach.' },
        ],
      },
      {
        title: 'Lektion 2: Warum lernen wir Deutsch?',
        text: 'Im Kurs fragen wir oft: Warum lernst du Deutsch? Patrick sagt, dass er in München Informatik studieren möchte. Clémence lernt Deutsch, weil sie eine Ausbildung als Pflegefachkraft machen will. Und Samuel meint: Wenn man jeden Tag 20 Minuten übt, spricht man schon nach drei Monaten viel flüssiger.',
        ttsScript:
          'Im Kurs fragen wir oft: Warum lernst du Deutsch? Patrick sagt, dass er in München Informatik studieren möchte. Clémence lernt Deutsch, weil sie eine Ausbildung als Pflegefachkraft machen will. Und Samuel meint: Wenn man jeden Tag zwanzig Minuten übt, spricht man schon nach drei Monaten viel flüssiger.',
        questions: [
          { q: 'Was möchte Patrick in München studieren?', a: 'Informatik.' },
          { q: 'Was meint Samuel über das tägliche Üben?', a: 'Wenn man jeden Tag 20 Minuten übt, spricht man schneller flüssiger.' },
        ],
      },
    ],
    extraListening: [
      {
        title: 'Hören 1: Treffen heute Abend?',
        script:
          'Anna: Kommst du heute Abend mit ins Training? Marc: Nein, tut mir leid. Ich glaube, dass ich länger arbeiten muss, weil wir morgen eine wichtige Präsentation haben. Wenn ich früher fertig bin, rufe ich dich an!',
        questions: [
          { q: 'Warum muss Marc länger arbeiten?', a: 'Weil sie morgen eine wichtige Präsentation haben.' },
          { q: 'Was macht er, wenn er früher fertig ist?', a: 'Er ruft Anna an.' },
        ],
      },
      {
        title: 'Hören 2: Wochenende planen',
        script:
          'Sara: Was machen wir am Sonntag, wenn die Sonne scheint? Leo: Wenn das Wetter gut ist, fahren wir mit dem Fahrrad an den See. Und wenn es regnet, bleiben wir zu Hause und kochen zusammen.',
        questions: [
          { q: 'Was ist der Plan bei gutem Wetter?', a: 'Mit dem Fahrrad an den See fahren.' },
          { q: 'Was machen sie bei Regen?', a: 'Zu Hause bleiben und zusammen kochen.' },
        ],
      },
    ],
    readingTitle: 'Nachricht an den Chef',
    readingText:
      'Sehr geehrter Herr Braun, ich schreibe Ihnen, weil ich heute leider nicht ins Büro kommen kann. Mein Zug fährt erst in zwei Stunden, sodass ich zu spät bin.',
    readingQuestion: {
      prompt: 'Warum schreibt die Person Herrn Braun?',
      options: [
        'Sie kann heute nicht ins Büro kommen',
        'Sie möchte Urlaub beantragen',
        'Sie sucht ein neues Büro',
      ],
      answerIndex: 0,
      explanationFr: '« weil ich heute leider nicht ins Büro kommen kann. »',
      explanationEn: 'She cannot come to the office today.',
    },
    listeningPrompt:
      'Kommst du heute Abend zum Training? – Nein, tut mir leid. Ich glaube, dass ich länger arbeiten muss, weil wir morgen eine wichtige Präsentation haben.',
    listeningTranslationFr:
      'Viens-tu à l’entraînement ce soir ? – Non, désolé. Je crois que je dois travailler plus tard parce que nous avons une présentation importante demain.',
    listeningQuestion: {
      prompt: 'Warum muss der Sprecher länger arbeiten?',
      options: [
        'Wegen einer wichtigen Präsentation morgen',
        'Weil er krank ist',
        'Weil der Bus nicht fährt',
      ],
      answerIndex: 0,
      explanationFr: '« weil wir morgen eine wichtige Präsentation haben. »',
      explanationEn: 'Important presentation tomorrow.',
    },
    writingTaskPrompt:
      'Schreiben Sie Ihrem Kursleiter eine kurze E-Mail (ca. 45 Wörter): Sie können heute nicht kommen. Nutzen Sie „weil“, „dass“ und „wenn“.',
    writingModel: {
      format: 'Goethe/telc A2 Practice: Entschuldigung an den Lehrer (ca. 45 Wörter)',
      prompt: 'Entschuldigen Sie Ihr Fehlen im Kurs und erklären Sie Grund und Plan.',
      modelAnswer:
        'Lieber Herr Weber, heute kann ich leider nicht zum Kurs kommen, weil ich einen wichtigen Termin beim Bürgeramt habe. Ich hoffe, dass ich morgen wieder dabei bin. Wenn Sie Zeit haben, schicken Sie mir bitte die Hausaufgaben. Viele Grüße, Amina',
      checklist: [
        'Grund mit „weil“ (Verb am Ende)',
        'Hoffnung/Meinung mit „dass“ (Verb am Ende)',
        'Bedingung mit „wenn“',
      ],
    },
    speakingPrompt:
      'Sagen Sie warum Sie Deutsch lernen und was Sie machen, wenn Sie die A2-Prüfung bestehen.',
    speakingRoleplay: {
      title: 'Rollenspiel: Einladung absagen & verschieben',
      prompt: 'Ihr Freund lädt Sie ins Kino ein. Sagen Sie höflich ab, nennen Sie den Grund (weil) und schlagen Sie einen Ersatztag vor (wenn).',
      phrases: [
        'Tut mir leid, aber heute kann ich nicht, weil …',
        'Ich glaube, dass ich morgen …',
        'Wenn du am Samstag Zeit hast, können wir …',
      ],
      modelAnswer:
        'A: Wollen wir heute Abend ins Kino gehen? B: Tut mir leid, heute geht es leider nicht, weil ich noch für die Prüfung lernen muss. Aber wenn du am Samstag Zeit hast, gehe ich sehr gern mit!',
    },
    pronunciation: {
      topic: 'Satzmelodie in Haupt- und Nebensätzen (Pausen & Betonung)',
      tipFr:
        'Faites une micro-pause sur la virgule avant « weil / dass / wenn », et gardez la voix légèrement montante à la fin d’une subordonnée placée en début de phrase (« Wenn ich Zeit habe, ↗ komme ich. ↘ »).',
      tipEn:
        'Pause lightly at the comma before weil/dass/wenn, and keep rising intonation at the end of a front-loaded wenn-clause.',
      words: [
        'weil [vaɪ̯l]',
        'dass [das]',
        'wenn [vɛn]',
        'vielleicht [fiˈlaɪ̯çt]',
        'natürlich [naˈtyːɐ̯lɪç]',
        'entschuldigen [ɛntˈʃʊldɪɡn̩]',
      ],
    },
    landeskunde: {
      title: 'Krankmeldung & Entschuldigung in Deutschland',
      text: 'Wenn man in Deutschland im Kurs oder bei der Arbeit fehlt, meldet man sich morgens früh telefonisch oder per E-Mail ab. Eine kurze, klare Begründung mit „weil“ oder „dass“ wirkt professionell. Ab dem 3. Krankheitstag (manchmal schon am 1. Tag) verlangt der Arbeitgeber eine ärztliche AU (elektronische Arbeitsunfähigkeitsbescheinigung).',
    },
    moduleQuiz: [
      { prompt: 'Ich komme später, weil ich noch einkaufen ___.', options: ['muss', 'müssen', 'musst'], answerIndex: 0, explanationFr: 'Verbe conjugué (ich muss) rejeté à la fin après weil.', explanationEn: 'Verb at the end: muss.' },
      { prompt: 'Welcher Satz ist richtig?', options: ['Wenn ich Urlaub habe, fahre ich ans Meer.', 'Wenn ich habe Urlaub, ich fahre ans Meer.', 'Wenn Urlaub ich habe, fahre ich ans Meer.'], answerIndex: 0, explanationFr: 'Subordonnée en position 1 → le verbe de la principale suit immédiatement la virgule.', explanationEn: 'Subordinate clause first → main verb right after comma.' },
      { prompt: 'Ich weiß, ___ du gestern in Berlin angekommen bist.', options: ['dass', 'weil', 'denn'], answerIndex: 0, explanationFr: '« savoir que » → dass (complétive).', explanationEn: '"know that" uses dass.' },
      { prompt: 'Er ist müde, ___ er hat nur vier Stunden geschlafen.', options: ['denn', 'weil', 'dass'], answerIndex: 0, explanationFr: 'Le verbe « hat » est en position 2 → denn (conjonction pos. 0).', explanationEn: 'Verb in position 2 requires denn.' },
      { prompt: 'Ich freue mich sehr, weil mein Bruder morgen ___. (ankommen)', options: ['ankommt', 'kommt an', 'angekommen'], answerIndex: 0, explanationFr: 'En subordonnée, le verbe séparable se recolle à la fin : ankommt.', explanationEn: 'Separable verbs recombine at the end of a clause: ankommt.' },
      { prompt: 'Meine Chefin hofft, ___ das Projekt bald fertig ist.', options: ['dass', 'wenn', 'ob'], answerIndex: 0, explanationFr: 'hoffen que → dass.', explanationEn: 'hoffen pairs with dass.' },
    ],
  },
  {
    id: 3,
    code: 'a2p_m3',
    phase: 'A2.1',
    duration: '5–6 Std.',
    titleDe: 'Unterwegs: Reisen, Verkehr und Dativpräpositionen',
    titleFr: 'En route : voyages, transports et prépositions du datif',
    titleEn: 'Traveling, Transit & Dative Prepositions',
    chapters: [
      'Lektion 1: Am Bahnhof, Gleis & Umsteigen',
      'Lektion 2: Alle Dativpräpositionen (aus, bei, mit, nach, seit, von, zu)',
      'Lektion 3: Dativ im Plural (-n) & Kontraktionen (beim, vom, zum, zur)',
    ],
    objectivesList: [
      'Ich kann am Bahnhof/Schalter nach Abfahrt, Gleis und Umsteigen fragen.',
      'Ich kann alle 7 festen Dativpräpositionen fehlerfrei mit Artikel verwenden.',
      'Ich kann die Verschmelzungen beim, vom, zum, zur sicher einsetzen.',
      'Ich kann im Dativ Plural das extra „-n“ korrekt ergänzen.',
    ],
    objectiveFr:
      'Organiser un trajet et maîtriser toutes les prépositions suivies obligatoirement du datif ainsi que les contractions.',
    objectiveEn:
      'Navigate transit and master all mandatory dative prepositions, contractions, and dative plural endings.',
    objectiveDe:
      'Reisen planen, Dativpräpositionen, Kontraktionen und Modalverben im Präteritum sicher nutzen.',
    explanationDe:
      'Nach „aus, bei, mit, nach, seit, von, zu“ (und „gegenüber“) steht IMMER der Dativ: der/das → dem, die → der, die (Plural) → den + Nomen-n! Merke: bei + dem = beim, von + dem = vom, zu + dem = zum, zu + der = zur.',
    explanationFr:
      'Les prépositions « aus, bei, mit, nach, seit, von, zu » exigent TOUJOURS le datif : der/das → dem, die → der, pluriel → den (+ -n au nom : mit den Freunden). Contractions obligatoires : beim, vom, zum, zur.',
    grammarFocus: 'Dativpräpositionen, Kontraktionen & Präteritum der Modalverben',
    grammarRule:
      'Ich fahre mit dem Zug zum Bahnhof. · Seit einem Jahr wohne ich bei meinen Freunden.',
    examples: [
      {
        de: 'Jeden Morgen fahre ich mit der Straßenbahn zur Arbeit.',
        fr: 'Chaque matin, je vais au travail en tramway.',
        en: 'Every morning I take the tram to work.',
      },
      {
        de: 'Seit zwei Monaten wohne ich bei meiner Tante in Bonn.',
        fr: 'Depuis deux mois, j’habite chez ma tante à Bonn.',
        en: 'For two months I have lived with my aunt in Bonn.',
      },
      {
        de: 'Nach dem Unterricht gehe ich vom Sprachkurs direkt zum Arzt.',
        fr: 'Après le cours, je vais directement du cours de langue chez le médecin.',
        en: 'After class I go straight from the language course to the doctor.',
      },
    ],
    keyVocab: [
      { de: 'umsteigen', fr: 'changer (de train/bus)', en: 'to transfer' },
      { de: 'die Hin- und Rückfahrt', fr: 'l’aller-retour', en: 'round trip' },
      { de: 'das Gepäck', fr: 'les bagages', en: 'luggage' },
      { de: 'die Jugendherberge', fr: 'l’auberge de jeunesse', en: 'youth hostel' },
      { de: 'der Anschlusszug', fr: 'la correspondance (train)', en: 'connecting train' },
      { de: 'gegenüber (+ Dat.)', fr: 'en face de', en: 'across from' },
    ],
    grammarDeepDive: [
      {
        title: '1. Die 7 festen Dativpräpositionen (A-B-M-N-S-V-Z)',
        ruleFr:
          'aus (provenance/matière), bei (chez/pendant), mit (avec/moyen de transport), nach (après/vers ville ou pays sans article), seit (depuis — action qui continue !), von (de/en provenance de), zu (vers une personne/un lieu précis).',
        ruleEn:
          'aus, bei, mit, nach, seit, von, zu ALWAYS take Dative: dem (m./n.), der (f.), den + -n (pl.). Use seit + present tense for ongoing duration!',
        achtung:
          'Pour une durée qui continue dans le présent, on utilise « seit + Datif » avec le PRÉSENT (Seit zwei Jahren lerne ich Deutsch — PAS le passé !).',
        memoryTrick: 'Chanson / sigle : « aus-bei-mit-nach-seit-von-zu » → toujours Datif !',
        examples: [
          'Er kommt aus dem Zentrum.',
          'Sie wohnt bei ihren Eltern.',
          'Wir fahren mit den Kollegen nach München.',
        ],
      },
      {
        title: '2. Dativ Plural (-n) & Verschmelzungen',
        ruleFr:
          'Au datif pluriel, l’article devient « den » ET le nom prend un « -n » (sauf s’il finit déjà par -n ou -s : mit den Autos, avec les enfants = mit den Kindern). Contractions : bei+dem=beim, von+dem=vom, zu+dem=zum, zu+der=zur.',
        ruleEn:
          'Dative plural takes den + -n on the noun (unless already ending in -n or -s). Always contract bei+dem→beim, von+dem→vom, zu+dem→zum, zu+der→zur.',
        achtung:
          'À la banque, à la poste ou à l’école = « zur Bank, zur Post, zur Schule » (féminin die → zu der → zur). Au supermarché/médecin/gare = « zum Supermarkt, zum Arzt, zum Bahnhof ».',
        memoryTrick: 'Maskulin/Neutrum → zuM (deM) · Feminin → zuR (deR).',
        examples: [
          'Ich gehe zur Post und dann zum Supermarkt.',
          'Sie kommt gerade vom Bahnhof.',
          'Ich treffe mich mit meinen Freunden.',
        ],
      },
    ],
    extraLessons: [
      {
        title: 'Lektion 1: Mit dem Zug von Berlin nach Köln',
        text: 'Am Freitag fährt Brice vom Berliner Hauptbahnhof mit dem ICE nach Köln. Um 9:15 Uhr steigt er auf Gleis 4 ein. In Hannover muss er leider umsteigen, weil der direkte Zug Verspätung hat. Nach der Ankunft fährt er mit der U-Bahn direkt zu seiner Schwester.',
        ttsScript:
          'Am Freitag fährt Brice vom Berliner Hauptbahnhof mit dem ICE nach Köln. Um neun Uhr fünfzehn steigt er auf Gleis vier ein. In Hannover muss er leider umsteigen, weil der direkte Zug Verspätung hat. Nach der Ankunft fährt er mit der U-Bahn direkt zu seiner Schwester.',
        questions: [
          { q: 'Von welchem Bahnhof fährt Brice ab?', a: 'Vom Berliner Hauptbahnhof.' },
          { q: 'Wo muss Brice umsteigen?', a: 'In Hannover.' },
          { q: 'Zu wem fährt er am Ende in Köln?', a: 'Zu seiner Schwester.' },
        ],
      },
      {
        title: 'Lektion 2: Seit einem Jahr in Deutschland',
        text: 'Seit einem Jahr lebt Clarisse bei einer Gastfamilie in Freiburg. Morgens fährt sie mit dem Fahrrad zur Sprachschule. Gegenüber der Schule gibt es eine kleine Bäckerei. Nach dem Unterricht lernt sie oft zusammen mit den anderen Studenten in der Bibliothek.',
        ttsScript:
          'Seit einem Jahr lebt Clarisse bei einer Gastfamilie in Freiburg. Morgens fährt sie mit dem Fahrrad zur Sprachschule. Gegenüber der Schule gibt es eine kleine Bäckerei. Nach dem Unterricht lernt sie oft zusammen mit den anderen Studenten in der Bibliothek.',
        questions: [
          { q: 'Seit wann lebt Clarisse in Freiburg?', a: 'Seit einem Jahr.' },
          { q: 'Wie fährt sie zur Sprachschule?', a: 'Mit dem Fahrrad.' },
        ],
      },
    ],
    extraListening: [
      {
        title: 'Hören 1: Durchsage am Bahnhof',
        script:
          'Achtung auf Gleis 7: Der ICE 542 nach Frankfurt über Mannheim hat heute circa zwanzig Minuten Verspätung. Grund ist eine Störung auf der Strecke. Fahrgäste mit dem Ziel Mainz steigen bitte in den Regionalexpress auf Gleis 3 um.',
        questions: [
          { q: 'Wie viel Verspätung hat der ICE 542?', a: 'Circa zwanzig Minuten.' },
          { q: 'Auf welchem Gleis fährt der Zug nach Mainz?', a: 'Auf Gleis 3.' },
        ],
      },
      {
        title: 'Hören 2: Weg zur Arbeit',
        script:
          'Kollege: Wie kommst du jeden Tag ins Büro, Karim? Karim: Früher bin ich mit dem Auto gefahren, aber seit drei Monaten nehme ich die S-Bahn. Vom Bahnhof gehe ich dann fünf Minuten zu Fuß bis zur Firma.',
        questions: [
          { q: 'Womit fährt Karim seit drei Monaten?', a: 'Mit der S-Bahn.' },
          { q: 'Wie lange geht er vom Bahnhof zur Firma?', a: 'Fünf Minuten zu Fuß.' },
        ],
      },
    ],
    readingTitle: 'Reiseinfo am Schalter',
    readingText:
      'Ihr Zug nach Frankfurt fährt um 10:12 Uhr von Gleis 6. In Mannheim müssen Sie umsteigen und mit der S-Bahn weiterfahren. Die ganze Fahrt dauert 2 Stunden.',
    readingQuestion: {
      prompt: 'Wo müssen die Reisenden umsteigen?',
      options: ['In Mannheim', 'In Frankfurt', 'Auf Gleis 2'],
      answerIndex: 0,
      explanationFr: '« In Mannheim müssen Sie umsteigen. »',
      explanationEn: 'In Mannheim.',
    },
    listeningPrompt:
      'Entschuldigung, fährt dieser Bus zum Hauptbahnhof? – Nein, leider nicht. Sie müssen am Rathaus aussteigen und mit der Linie vier weiterfahren.',
    listeningTranslationFr:
      'Excusez-moi, ce bus va-t-il à la gare centrale ? – Non, malheureusement pas. Vous devez descendre à la mairie et continuer avec la ligne 4.',
    listeningQuestion: {
      prompt: 'Welche Linie fährt zum Hauptbahnhof?',
      options: ['Linie 4', 'Diese Linie hier', 'Linie 14'],
      answerIndex: 0,
      explanationFr: '« mit der Linie vier weiterfahren. »',
      explanationEn: 'Line 4.',
    },
    writingTaskPrompt:
      'Schreiben Sie eine Anfrage an ein Reisebüro oder Hotel (~45 Wörter): Reisedatum, Anreise mit dem Zug und Frage nach der Lage.',
    writingModel: {
      format: 'Goethe/telc A2 Practice: Formelle E-Mail ans Hotel (ca. 45 Wörter)',
      prompt: 'Fragen Sie ein Hotel nach einem Zimmer und der Verbindung vom Bahnhof.',
      modelAnswer:
        'Sehr geehrte Damen und Herren, ich komme am 12. Juli mit dem Zug in Wien an und möchte bis zum 16. Juli ein Einzelzimmer buchen. Könnten Sie mir bitte sagen, wie ich vom Bahnhof zu Ihrem Hotel komme? Vielen Dank! Mit freundlichen Grüßen, Daniel Ngwa',
      checklist: [
        'Formelle Anrede (Sehr geehrte…)',
        'Dativpräpositionen korrekt (mit dem Zug, vom Bahnhof, zu Ihrem Hotel)',
        'Klare Frage nach dem Weg',
      ],
    },
    speakingPrompt:
      'Kaufen Sie am Schalter eine Fahrkarte (Hin- und Rückfahrt) und fragen Sie nach dem Umsteigen.',
    speakingRoleplay: {
      title: 'Rollenspiel: Fahrkarte am DB-Schalter kaufen',
      prompt: 'Sie möchten am Wochenende von Berlin nach Hamburg fahren. Fragen Sie nach Preis, Abfahrt, Gleis und ob Sie umsteigen müssen.',
      phrases: [
        'Guten Tag, ich möchte bitte eine Fahrkarte nach …',
        'Hin und zurück, bitte.',
        'Muss ich unterwegs umsteigen?',
        'Von welchem Gleis fährt der Zug ab?',
      ],
      modelAnswer:
        'A: Guten Tag, ich hätte gern eine Fahrkarte nach Hamburg, hin und zurück. B: Gern. Wann möchten Sie fahren? A: Am Samstag gegen 9 Uhr. Muss ich umsteigen? B: Nein, der ICE fährt direkt von Gleis 5 ab.',
    },
    pronunciation: {
      topic: 'Kurze vs. lange Vokale in Dativformen & Verkehrswörtern',
      tipFr:
        'Distinguez bien « mit [ɪ] » bref de « wir [iː] » long, et « Zug [uː] » long de « Bus [ʊ] » bref.',
      tipEn:
        'Distinguish short vowels in mit/Bus from long vowels in wir/Zug/fahren.',
      words: [
        'Zug [tsuːk]',
        'Bus [bʊs]',
        'Bahnhof [ˈbaːnhoːf]',
        'umsteigen [ˈʊmʃtaɪ̯ɡn̩]',
        'gegenüber [ɡeːɡn̩ˈyːbɐ]',
        'zurück [tsuˈʁʏk]',
      ],
    },
    landeskunde: {
      title: 'Deutschlandticket & Bahnfahren in Deutschland',
      text: 'Mit dem „Deutschlandticket“ (Abo) fährt man in ganz Deutschland unbegrenzt mit Bussen, U-Bahnen, S-Bahnen und Regionalzügen (RE/RB) — aber NICHT im ICE oder IC! Für Studierende gibt es an vielen Hochschulen das vergünstigte Semesterticket.',
    },
    moduleQuiz: [
      { prompt: 'Ich fahre jeden Tag mit ___ Fahrrad zur Uni.', options: ['dem', 'den', 'der'], answerIndex: 0, explanationFr: 'mit + Dativ (das Fahrrad → dem).', explanationEn: 'mit + dative: dem Fahrrad.' },
      { prompt: 'Als Kind ___ ich sehr gut schwimmen.', options: ['konnte', 'kann', 'könnte'], answerIndex: 0, explanationFr: 'Präteritum de können = konnte.', explanationEn: 'Simple past of können is konnte.' },
      { prompt: 'Nach der Arbeit gehe ich noch schnell ___ Bank. (zu + die)', options: ['zur', 'zum', 'zu derer'], answerIndex: 0, explanationFr: 'zu + der (die Bank) = zur.', explanationEn: 'zu + der contracts to zur.' },
      { prompt: 'Er kommt gerade ___ Hauptbahnhof. (von + der)', options: ['vom', 'von', 'zum'], answerIndex: 0, explanationFr: 'von + dem (der Bahnhof) = vom.', explanationEn: 'von + dem contracts to vom.' },
      { prompt: '___ sechs Monaten wohnt Amina in München.', options: ['Seit', 'Vor', 'Ab'], answerIndex: 0, explanationFr: 'Action qui dure encore au présent → Seit (+ Dativ).', explanationEn: 'Ongoing duration with present tense uses Seit.' },
      { prompt: 'Wir reisen nächste Woche mit ___ Kindern nach Paris.', options: ['den', 'die', 'dem'], answerIndex: 0, explanationFr: 'Datif pluriel : den + Nomen (-n).', explanationEn: 'Dative plural takes den + -n.' },
      { prompt: 'Dieses Paket ist ___ meiner Schwester in Douala.', options: ['von', 'nach', 'zu'], answerIndex: 0, explanationFr: 'Provenance d’une personne → von + Dativ.', explanationEn: 'From a person uses von + dative.' },
      { prompt: 'Ich habe ein Zimmer ___ meinen Großeltern.', options: ['bei', 'zu', 'aus'], answerIndex: 0, explanationFr: 'Chez quelqu’un (sans mouvement) → bei + Dativ.', explanationEn: 'At someone’s place uses bei.' },
      { prompt: 'Die Bäckerei liegt direkt ___ Post. (gegenüber + die)', options: ['gegenüber der', 'gegenüber die', 'gegenüber dem'], answerIndex: 0, explanationFr: 'gegenüber + Dativ (die Post → der Post).', explanationEn: 'gegenüber takes dative: der Post.' },
      { prompt: 'Am Wochenende fahren wir ___ Schweiz.', options: ['in die', 'nach', 'zu'], answerIndex: 0, explanationFr: 'Pays féminin avec article (die Schweiz) → in die Schweiz.', explanationEn: 'Countries with articles (die Schweiz) use in die.' },
    ],
  },
  {
    id: 4,
    code: 'a2p_m4',
    phase: 'A2.1',
    duration: '5–6 Std.',
    titleDe: 'Wohnungssuche und Wechselpräpositionen',
    titleFr: 'Recherche de logement & prépositions mixtes',
    titleEn: 'Apartment Hunting & Two-Way Prepositions',
    chapters: [
      'Lektion 1: Wohnung einrichten — Wo? (Dativ) vs. Wohin? (Akkusativ)',
      'Lektion 2: stehen/stellen, liegen/legen, sitzen/setzen, hängen',
      'Lektion 3: WG-Anzeigen, Mietvertrag & Kaution',
    ],
    objectivesList: [
      'Ich kann alle 9 Wechselpräpositionen mit Wo? (Dativ) und Wohin? (Akkusativ) unterscheiden.',
      'Ich kann Positionsverben (stehen, liegen, hängen) von Aktionsverben (stellen, legen, hängen) trennen.',
      'Ich kann Wohnungsanzeigen verstehen und meine Einrichtung beschreiben.',
      'Ich kann Verschmelzungen wie ins, ans, aufs (Akk.) und im, am (Dat.) korrekt nutzen.',
    ],
    objectiveFr:
      'Distinguer position statique (Wo? + Datif) et direction (Wohin? + Accusatif) avec les 9 prépositions mixtes.',
    objectiveEn:
      'Distinguish static location (Wo? + Dative) from directional motion (Wohin? + Accusative) with all 9 two-way prepositions.',
    objectiveDe:
      'Wechselpräpositionen mit Wo (Dativ) und Wohin (Akkusativ) sowie Positions-/Aktionsverben sicher anwenden.',
    explanationDe:
      'Die 9 Wechselpräpositionen (an, auf, hinter, in, neben, über, unter, vor, zwischen) verlangen den Dativ bei Ruhe (Wo? → stehen, liegen, sitzen, hängen, sein) und den Akkusativ bei Richtung/Bewegung (Wohin? → stellen, legen, setzen, hängen, fahren, gehen).',
    explanationFr:
      'Les 9 prépositions mixtes (an, auf, hinter, in, neben, über, unter, vor, zwischen) prennent le datif si l’objet ne bouge pas d’un lieu à un autre (Wo? → stehen, liegen, sitzen, hängen), et l’accusatif s’il y a déplacement/pose vers une destination (Wohin? → stellen, legen, setzen, hängen).',
    grammarFocus: 'Wechselpräpositionen (Wo + Dativ vs. Wohin + Akkusativ)',
    grammarRule:
      'Ich stelle die Lampe auf den Tisch (Wohin? + Akk.). → Jetzt steht die Lampe auf dem Tisch (Wo? + Dat.).',
    examples: [
      {
        de: 'Das Sofa steht rechts an der Wand neben dem Fenster.',
        fr: 'Le canapé se trouve à droite contre le mur à côté de la fenêtre.',
        en: 'The sofa stands on the right against the wall next to the window.',
      },
      {
        de: 'Bitte legen Sie den Schlüssel auf den Küchentisch.',
        fr: 'Posez s’il vous plaît la clé sur la table de la cuisine.',
        en: 'Please place the key onto the kitchen table.',
      },
      {
        de: 'Wir hängen den Spiegel über das Waschbecken.',
        fr: 'Nous accrochons le miroir au-dessus du lavabo.',
        en: 'We are hanging the mirror above the sink.',
      },
    ],
    keyVocab: [
      { de: 'umziehen', fr: 'déménager', en: 'to move house' },
      { de: 'die Kaution', fr: 'la caution', en: 'security deposit' },
      { de: 'möbliert', fr: 'meublé', en: 'furnished' },
      { de: 'die Nachbarschaft', fr: 'le voisinage', en: 'neighborhood' },
      { de: 'die Warmmiete / Kaltmiete', fr: 'loyer charges comprises / hors charges', en: 'warm / cold rent' },
    ],
    grammarDeepDive: [
      {
        title: '1. Aktionsverben (Wohin? → Akkusativ) vs. Positionsverben (Wo? → Dativ)',
        ruleFr:
          'Paires essentielles : stellen (poser debout) → stehen (être debout) ; legen (poser à plat) → liegen (être couché/posé) ; setzen (asseoir) → sitzen (être assis) ; stecken (enfiler/glisser) → stecken (être dans) ; hängen → hängen (même verbe pour les deux !).',
        ruleEn:
          'Action (Wohin + Accusative): stellen, legen, setzen, hängen. Position (Wo + Dative): stehen, liegen, sitzen, hängen.',
        achtung:
          'Attention : au Perfekt, stehen/liegen/sitzen prennent généralement « haben » (ou « sein » en Autriche/Sud), tandis que stellen/legen/setzen prennent TOUJOURS « haben » (Ich habe das Buch auf den Tisch gelegt).',
        memoryTrick: 'S-T-E-L-L-e-n / L-E-G-e-n = Action d’un bras (Wohin? Akk.) · S-T-E-H-e-n / L-I-E-G-e-n = Repos (Wo? Dat.).',
        examples: [
          'Ich hänge das Bild an die Wand. → Das Bild hängt an der Wand.',
          'Er setzt sich auf den Stuhl. → Er sitzt auf dem Stuhl.',
        ],
      },
      {
        title: '2. Verschmelzungen (Contractions) im Alltag',
        ruleFr:
          'Akkusativ (Wohin?) : in + das = ins, an + das = ans, auf + das = aufs. Dativ (Wo?) : in + dem = im, an + dem = am. Ne confondez pas « ins Kino gehen » (Wohin) et « im Kino sein » (Wo) !',
        ruleEn:
          'Accusative contractions: ins, ans, aufs. Dative contractions: im, am. Never confuse "ins Kino gehen" (motion) with "im Kino sein" (location).',
        achtung:
          '« In dem Bett » ou « an dem Meer » sonnent bizarres : utilisez « im Bett », « am Meer », « ans Meer » !',
        memoryTrick: 'M = daM (Dativ: iM, aM) · S = daS (Akkusativ: inS, anS, aufS).',
        examples: [
          'Wir gehen heute Abend ins Kino.',
          'Um 20 Uhr sitzen wir schon im Kino.',
        ],
      },
    ],
    extraLessons: [
      {
        title: 'Lektion 1: Umzug in die neue WG',
        text: 'Heute zieht Karim in sein neues WG-Zimmer in Leipzig ein. Seine Freunde helfen ihm. „Wo soll der Schreibtisch stehen?“, fragt Paul. „Bitte stellt ihn direkt vor das Fenster!“, antwortet Karim. Die Bücher legt er ins Regal neben die Tür, und die große Lampe stellt er in die Ecke hinter das Sofa.',
        ttsScript:
          'Heute zieht Karim in sein neues WG-Zimmer in Leipzig ein. Seine Freunde helfen ihm. Wo soll der Schreibtisch stehen?, fragt Paul. Bitte stellt ihn direkt vor das Fenster!, antwortet Karim. Die Bücher legt er ins Regal neben die Tür, und die große Lampe stellt er in die Ecke hinter das Sofa.',
        questions: [
          { q: 'Wohin stellen die Freunde den Schreibtisch?', a: 'Direkt vor das Fenster.' },
          { q: 'Wo steht die große Lampe am Ende?', a: 'In der Ecke hinter dem Sofa.' },
        ],
      },
      {
        title: 'Lektion 2: Wo ist mein Pass?',
        text: 'Morgens sucht Laura ihren Reisepass. „Liegt er vielleicht auf dem Küchentisch?“ – „Nein, da liegt nur deine Tasche.“ – „Hast du schon in der Schublade unter dem Fernseher nachgesehen?“ – „Aha! Hier steckt er zwischen den Heften!“',
        ttsScript:
          'Morgens sucht Laura ihren Reisepass. Liegt er vielleicht auf dem Küchentisch? Nein, da liegt nur deine Tasche. Hast du schon in der Schublade unter dem Fernseher nachgesehen? Aha! Hier steckt er zwischen den Heften!',
        questions: [
          { q: 'Was liegt auf dem Küchentisch?', a: 'Nur ihre Tasche.' },
          { q: 'Wo findet Laura den Reisepass?', a: 'In der Schublade unter dem Fernseher, zwischen den Heften.' },
        ],
      },
    ],
    extraListening: [
      {
        title: 'Hören 1: Zimmer einrichten',
        script:
          'Mutter: Wo hängt denn dein neuer Kalender, Tom? Tom: Ich habe ihn über den Schreibtisch an die linke Wand gehängt. Und mein Laptop steht jetzt nicht mehr auf dem Bett, sondern auf dem Tisch neben dem Fenster.',
        questions: [
          { q: 'Wo hängt der Kalender?', a: 'Über dem Schreibtisch an der linken Wand.' },
          { q: 'Wo steht der Laptop jetzt?', a: 'Auf dem Tisch neben dem Fenster.' },
        ],
      },
      {
        title: 'Hören 2: Besichtigungstermin',
        script:
          'Vermieter: Willkommen! Das Zimmer hat 18 Quadratmeter. Die Kaltmiete beträgt 380 Euro, die Warmmiete mit Heizung und Wasser 460 Euro. Die Kaution sind zwei Kaltmieten. Vor dem Haus gibt es einen Fahrradkeller.',
        questions: [
          { q: 'Wie hoch ist die Warmmiete?', a: '460 Euro.' },
          { q: 'Wie hoch ist die Kaution?', a: 'Zwei Kaltmieten (760 Euro).' },
        ],
      },
    ],
    readingTitle: 'WG-Zimmer gesucht',
    readingText:
      'Hallo! Ich heiße Karim, bin 23 und studiere Informatik. Ich suche ein helles Zimmer in einer WG ab Oktober. Ich bin ordentlich, koche gern und rauche nicht.',
    readingQuestion: {
      prompt: 'Was für ein Zimmer sucht Karim?',
      options: [
        'Ein Zimmer in einer Wohngemeinschaft (WG)',
        'Ein Hotelzimmer',
        'Ein Büro',
      ],
      answerIndex: 0,
      explanationFr: '« ein helles Zimmer in einer WG ab Oktober. »',
      explanationEn: 'A room in a shared flat (WG).',
    },
    listeningPrompt:
      'Schatz, wo hast du denn meine Brille hingelegt? – Ich habe sie vorhin neben das Telefon auf den Schreibtisch gelegt. Schau mal dort!',
    listeningTranslationFr:
      'Chéri(e), où as-tu posé mes lunettes ? – Je les ai posées tout à l’heure à côté du téléphone sur le bureau. Regarde là-bas !',
    listeningQuestion: {
      prompt: 'Wo liegt die Brille?',
      options: [
        'Auf dem Schreibtisch neben dem Telefon',
        'Unter dem Sofa',
        'In der Küche',
      ],
      answerIndex: 0,
      explanationFr: '« neben das Telefon auf den Schreibtisch gelegt. »',
      explanationEn: 'On the desk next to the phone.',
    },
    writingTaskPrompt:
      'Beschreiben Sie Ihr Traumzimmer (~45 Wörter): Wo stehen, liegen oder hängen mindestens 4 Möbelstücke?',
    writingModel: {
      format: 'Goethe/telc A2 Practice: Zimmerbeschreibung (ca. 45 Wörter)',
      prompt: 'Beschreiben Sie Ihr Zimmer mit Wechselpräpositionen im Dativ.',
      modelAnswer:
        'Mein Zimmer ist sehr hell und gemütlich. Links an der Wand steht mein Bett. Direkt vor dem großen Fenster steht der Schreibtisch. Über dem Schreibtisch hängt ein schönes Foto von meiner Familie. Zwischen dem Bett und dem Schrank liegt ein blauer Teppich.',
      checklist: [
        'Positionsverben (steht, liegt, hängt)',
        'Mindestens 4 verschiedene Wechselpräpositionen im Dativ',
        'Klarer räumlicher Aufbau',
      ],
    },
    speakingPrompt:
      'Rufen Sie einen Vermieter an und fragen Sie nach Miete, Kaution, Nebenkosten und Einzugstermin.',
    speakingRoleplay: {
      title: 'Rollenspiel: Nach einer WG fragen',
      prompt: 'Sie interessieren sich für ein WG-Zimmer. Fragen Sie nach der Warmmiete, der Kaution, den Mitbewohnern und einem Besichtigungstermin.',
      phrases: [
        'Ist das Zimmer noch frei?',
        'Wie hoch ist die Warmmiete inklusive Nebenkosten?',
        'Wie viele Personen wohnen in der WG?',
        'Wann könnte ich mir das Zimmer ansehen?',
      ],
      modelAnswer:
        'A: Hallo, ich rufe wegen des WG-Zimmers an. Ist es noch frei? B: Ja! A: Super. Wie hoch ist die Warmmiete? B: 440 Euro im Monat. A: Wann könnte ich vorbeikommen und das Zimmer besichtigen?',
    },
    pronunciation: {
      topic: 'Vokallänge bei Verben: stellen vs. stehen, legen vs. liegen',
      tipFr:
        'Attention à la différence de sens par la voyelle : « stellen [ɛ] » (bref) ≠ « stehen [eː] » (long) ; « legen [eː] » ≠ « liegen [iː] ».',
      tipEn:
        'Listen carefully to vowel contrast: stellen [ɛ] vs. stehen [eː], and legen [eː] vs. liegen [iː].',
      words: [
        'stellen [ˈʃtɛlən]',
        'stehen [ˈʃteːən]',
        'legen [ˈleːɡn̩]',
        'liegen [ˈliːɡn̩]',
        'zwischen [ˈtsvɪʃn̩]',
        'über [ˈyːbɐ]',
      ],
    },
    landeskunde: {
      title: 'Kaltmiete, Warmmiete & Kaution in Deutschland',
      text: 'In deutschen Wohnungsanzeigen bedeutet „Kaltmiete“ nur die Miete ohne Heizung, Wasser und Hauskosten („Nebenkosten“). Zusammen heißt es „Warmmiete“ — dazu kommen oft noch Strom und Internet! Die „Kaution“ (Sicherheit, maximal 3 Kaltmieten) bekommt man beim Auszug zurück.',
    },
    moduleQuiz: [
      { prompt: 'Das Bild hängt an ___ Wand. (Wo?)', options: ['der', 'die', 'den'], answerIndex: 0, explanationFr: 'Wo? → Dativ (die Wand → der Wand).', explanationEn: 'Static location takes dative: an der Wand.' },
      { prompt: 'Ich lege das Handy in ___ Tasche. (Wohin?)', options: ['die', 'der', 'dem'], answerIndex: 0, explanationFr: 'Wohin? → Akkusativ (die Tasche bleibt die).', explanationEn: 'Movement takes accusative: in die Tasche.' },
      { prompt: 'Bitte ___ die Flaschen in den Kühlschrank!', options: ['stell', 'steh', 'lieg'], answerIndex: 0, explanationFr: 'Action (Wohin?) → stellen (impératif: stell).', explanationEn: 'Directional action requires stellen.' },
      { prompt: 'Die Schuhe stehen vor ___ Tür. (die Tür)', options: ['der', 'die', 'den'], answerIndex: 0, explanationFr: 'stehen (Wo?) → Dativ féminin : vor der Tür.', explanationEn: 'Static stehen + dative: vor der Tür.' },
      { prompt: 'Am Samstag gehen wir alle zusammen ___ Theater.', options: ['ins', 'im', 'in dem'], answerIndex: 0, explanationFr: 'gehen (Wohin?) + das Theater → in das = ins.', explanationEn: 'Motion to das Theater = ins.' },
      { prompt: 'Der Hund schläft immer unter ___ Bett. (das Bett)', options: ['dem', 'das', 'den'], answerIndex: 0, explanationFr: 'schläft (Wo?) + das Bett → Dativ : unter dem Bett.', explanationEn: 'Static sleeping takes dative: unter dem Bett.' },
      { prompt: 'Er setzt sich ___ Stuhl und beginnt zu arbeiten.', options: ['auf den', 'auf dem', 'auf der'], answerIndex: 0, explanationFr: 'sich setzen = mouvement (Wohin?) → auf den Stuhl.', explanationEn: 'sich setzen takes accusative: auf den Stuhl.' },
      { prompt: 'Die Lampe hängt genau über ___ Esstisch. (der Esstisch)', options: ['dem', 'den', 'der'], answerIndex: 0, explanationFr: 'Position statique (Wo?) → über dem Esstisch.', explanationEn: 'Static hanging takes dative: über dem Esstisch.' },
      { prompt: 'Wir fahren im August zwei Wochen ___ Meer. (das Meer)', options: ['ans', 'am', 'an dem'], answerIndex: 0, explanationFr: 'fahren (Wohin?) + an das Meer = ans Meer.', explanationEn: 'Motion to the sea uses ans Meer.' },
      { prompt: 'Das Fahrrad steht genau zwischen ___ Autos. (Pl.)', options: ['den', 'die', 'dem'], answerIndex: 0, explanationFr: 'Wo? + Pluriel → Dativ : zwischen den Autos.', explanationEn: 'Static dative plural: zwischen den Autos.' },
    ],
  },
  {
    id: 5,
    code: 'a2p_m5',
    phase: 'A2.1',
    duration: '5 Std.',
    titleDe: 'Medien, Einkaufen und Komparation',
    titleFr: 'Médias, achats et comparatifs',
    titleEn: 'Media, Shopping & Comparisons',
    chapters: [
      'Lektion 1: Handy, Internet & Online-Bewertungen',
      'Lektion 2: Komparativ (-er + als) und Gleichheit (genauso … wie)',
      'Lektion 3: Superlativ (am -sten) & Adjektive vor dem Nomen',
    ],
    objectivesList: [
      'Ich kann Produkte, Preise und Medien mit Komparativ und Superlativ vergleichen.',
      'Ich kann Unterschiede (als) und Gleichheit (genauso … wie) sicher ausdrücken.',
      'Ich kann unregelmäßige Steigerungsformen (gut/besser, gern/lieber, viel/mehr) anwenden.',
      'Ich kann im Geschäft reklamieren oder umtauschen.',
    ],
    objectiveFr:
      'Comparer produits, prix, villes et habitudes numériques avec als, wie, le superlatif et les formes irrégulières.',
    objectiveEn:
      'Compare products, prices, cities, and media using comparatives, superlatives, als/wie, and irregular forms.',
    objectiveDe:
      'Produkte und Medien vergleichen sowie Komparativ, Superlativ und erste Adjektivendungen nutzen.',
    explanationDe:
      'Unterschiede drückt man mit Komparativ + „als“ aus (schneller als). Gleichheit steht im Positiv mit „genauso … wie“ (so schnell wie). Unregelmäßig: gut – besser – am besten; gern – lieber – am liebsten; viel – mehr – am meisten; hoch – höher – am höchsten.',
    explanationFr:
      'Pour la différence, on emploie le comparatif + « als » (größer als). Pour l’égalité : « (genau)so … wie ». Irréguliers clés : gut → besser → am besten ; gern → lieber → am liebsten ; viel → mehr → am meisten.',
    grammarFocus: 'Komparativ (-er + als), Gleichheit (so … wie) & Superlativ',
    grammarRule:
      'Berlin ist größer als Bonn. · Ich trinke lieber Tee als Kaffee. · Das ist das beste Modell.',
    examples: [
      {
        de: 'Mein neues Laptop ist viel leichter als das alte Modell.',
        fr: 'Mon nouvel ordinateur portable est bien plus léger que l’ancien modèle.',
        en: 'My new laptop is much lighter than the old model.',
      },
      {
        de: 'Mit dem Zug reise ich genauso schnell wie mit dem Auto.',
        fr: 'En train, je voyage aussi vite qu’en voiture.',
        en: 'I travel just as fast by train as by car.',
      },
      {
        de: 'Am liebsten höre ich morgens deutsche Podcasts.',
        fr: 'Le matin, ce que je préfère écouter, ce sont des podcasts allemands.',
        en: 'In the morning I most like listening to German podcasts.',
      },
    ],
    keyVocab: [
      { de: 'herunterladen', fr: 'télécharger', en: 'to download' },
      { de: 'die Bewertung (-en)', fr: 'l’avis / évaluation', en: 'review / rating' },
      { de: 'preiswert', fr: 'd’un bon rapport qualité-prix', en: 'good value' },
      { de: 'am liebsten', fr: 'de préférence', en: 'most of all' },
      { de: 'umtauschen', fr: 'échanger', en: 'to exchange' },
    ],
    grammarDeepDive: [
      {
        title: '1. Komparativ + als vs. so … wie',
        ruleFr:
          'Beaucoup d’adjectifs courts prennent un Umlaut au comparatif/superlatif : alt → älter, groß → größer, jung → jünger, kalt → kälter, kurz → kürzer, lang → länger, warm → wärmer.',
        ruleEn:
          'Many short adjectives take an umlaut: alt → älter, groß → größer, kalt → kälter, lang → länger. Use als for differences and (genau)so … wie for equality.',
        achtung:
          'Ne confondez jamais « als » (inégalité) et « wie » (égalité) : ne dites pas *« schneller wie »* en langue standard !',
        memoryTrick: 'Différence = aLs · Égalité = wIe (comme « Identique »).',
        examples: [
          'Der Sommer in Douala ist wärmer als in Hamburg.',
          'Dieses Handy ist genauso teuer wie das andere.',
        ],
      },
      {
        title: '2. Superlativ: am -sten vs. der/die/das -ste',
        ruleFr:
          'Après un verbe : « am schnellsten / am besten ». Devant un nom : « der schnellste Zug / das beste Buch ». Les adjectifs en -d, -t, -s, -ß, -z ajoutent -esten : am kürzesten, am heißesten.',
        ruleEn:
          'Predicative superlative uses am …-(e)sten; attributive uses article + …-ste (das beste Modell).',
        achtung:
          '« teuer » perd son -e- devant -er : teurer (pas *teuerer*).',
        memoryTrick: 'gut / besser / am besten · gern / lieber / am liebsten · viel / mehr / am meisten.',
        examples: [
          'Welche Lern-App findest du am besten?',
          'Das ist das älteste Café in der Stadt.',
        ],
      },
    ],
    extraLessons: [
      {
        title: 'Lektion 1: Handyvergleich vor dem Kauf',
        text: 'Nadia braucht ein neues Smartphone. Im Online-Shop vergleicht sie zwei Geräte. Gerät A hat eine bessere Kamera und ist leichter als Gerät B. Aber Gerät B hat einen größeren Akku und kostet 120 Euro weniger. Am Ende entscheidet sich Nadia für Gerät B, weil der Preis für sie am wichtigsten ist.',
        ttsScript:
          'Nadia braucht ein neues Smartphone. Im Online-Shop vergleicht sie zwei Geräte. Gerät A hat eine bessere Kamera und ist leichter als Gerät B. Aber Gerät B hat einen größeren Akku und kostet hundertzwanzig Euro weniger. Am Ende entscheidet sich Nadia für Gerät B, weil der Preis für sie am wichtigsten ist.',
        questions: [
          { q: 'Welche Vorteile hat Gerät A?', a: 'Eine bessere Kamera und es ist leichter.' },
          { q: 'Warum kauft Nadia Gerät B?', a: 'Es ist 120 Euro günstiger und der Preis ist für sie am wichtigsten.' },
        ],
      },
      {
        title: 'Lektion 2: Umtausch im Elektronikgeschäft',
        text: 'Vor drei Tagen hat Marc Kopfhörer gekauft, aber links funktioniert der Ton nicht. Er geht mit dem Kassenbon zurück ins Geschäft. Der Verkäufer entschuldigt sich freundlich und tauscht die Kopfhörer sofort gegen ein neues Paar um.',
        ttsScript:
          'Vor drei Tagen hat Marc Kopfhörer gekauft, aber links funktioniert der Ton nicht. Er geht mit dem Kassenbon zurück ins Geschäft. Der Verkäufer entschuldigt sich freundlich und tauscht die Kopfhörer sofort gegen ein neues Paar um.',
        questions: [
          { q: 'Was funktioniert bei Marcs Kopfhörern nicht?', a: 'Links funktioniert der Ton nicht.' },
          { q: 'Was bringt Marc für den Umtausch mit?', a: 'Den Kassenbon.' },
        ],
      },
    ],
    extraListening: [
      {
        title: 'Hören 1: Lerngewohnheiten',
        script:
          'Moderator: Wie lernen Sie neue deutsche Wörter? Julia: Ich schreibe gern Karteikarten, aber noch lieber benutze ich eine App auf dem Handy. Am schnellsten merke ich mir Wörter, wenn ich abends kurze Podcasts höre.',
        questions: [
          { q: 'Was macht Julia lieber als Karteikarten schreiben?', a: 'Eine App auf dem Handy benutzen.' },
          { q: 'Wann merkt sie sich Wörter am schnellsten?', a: 'Wenn sie abends kurze Podcasts hört.' },
        ],
      },
      {
        title: 'Hören 2: Reklamation am Telefon',
        script:
          'Kunde: Guten Tag, ich habe bei Ihnen online eine Jacke bestellt, aber die Farbe gefällt mir nicht und sie ist kleiner als erwartet. Service: Kein Problem! Sie können das Paket innerhalb von 14 Tagen kostenlos zurückschicken.',
        questions: [
          { q: 'Warum möchte der Kunde die Jacke zurückgeben?', a: 'Die Farbe gefällt ihm nicht und sie ist kleiner als erwartet.' },
          { q: 'Wie lange kann er sie zurückschicken?', a: 'Innerhalb von 14 Tagen.' },
        ],
      },
    ],
    readingTitle: 'Laptop-Test im Magazin',
    readingText:
      'Modell A kostet 650 Euro und hat einen guten Akku. Modell B ist teurer (890 Euro), aber das Display ist heller und der Prozessor arbeitet schneller.',
    readingQuestion: {
      prompt: 'Welchen Vorteil hat Modell B?',
      options: [
        'Schnellerer Prozessor und helleres Display',
        'Es ist billiger',
        'Es hat keinen Akku',
      ],
      answerIndex: 0,
      explanationFr: '« das Display ist heller und der Prozessor arbeitet schneller. »',
      explanationEn: 'Brighter display and faster processor.',
    },
    listeningPrompt:
      'Kaufst du dir dieses rote Kleid? – Nein, das blaue gefällt mir besser und es ist auch zwanzig Euro günstiger als das rote.',
    listeningTranslationFr:
      'Tu achètes cette robe rouge ? – Non, la bleue me plaît davantage et elle est aussi 20 euros moins chère que la rouge.',
    listeningQuestion: {
      prompt: 'Warum kauft sie das blaue Kleid?',
      options: [
        'Es gefällt ihr besser und ist günstiger',
        'Es ist größer',
        'Rot ist ausverkauft',
      ],
      answerIndex: 0,
      explanationFr: '« gefällt mir besser und es ist auch zwanzig Euro günstiger. »',
      explanationEn: 'She likes it better and it is cheaper.',
    },
    writingTaskPrompt:
      'Vergleichen Sie zwei Verkehrsmittel (z. B. Zug vs. Bus) oder zwei Städte in 4–5 Sätzen mit Komparativ und Superlativ.',
    writingModel: {
      format: 'Goethe/telc A2 Practice: Vergleich (ca. 45 Wörter)',
      prompt: 'Vergleichen Sie Zug und Auto für eine Reise.',
      modelAnswer:
        'Ich fahre lieber mit dem Zug als mit dem Auto. Der ICE ist oft schneller als das Auto, und im Zug kann man bequem lesen oder arbeiten. Eine Autofahrt ist manchmal flexibler, aber im Stau steht man länger. Am besten finde ich Nachtzüge.',
      checklist: [
        'Mindestens 2 Komparative mit „als“',
        'Mindestens 1 Superlativ (am besten / am liebsten)',
        'Klare persönliche Präferenz',
      ],
    },
    speakingPrompt:
      'Erklären Sie Ihrem Partner, welches Produkt Sie lieber kaufen und warum.',
    speakingRoleplay: {
      title: 'Rollenspiel: Im Geschäft reklamieren / umtauschen',
      prompt: 'Sie haben gestern Kopfhörer gekauft, aber sie funktionieren nicht. Bitten Sie höflich um einen Umtausch.',
      phrases: [
        'Entschuldigung, ich habe das Gerät gestern gekauft, aber …',
        'Hier ist mein Kassenbon.',
        'Könnte ich es gegen ein neues Modell umtauschen?',
      ],
      modelAnswer:
        'A: Guten Tag, ich habe gestern diese Maus gekauft, aber sie funktioniert leider nicht. Hier ist der Kassenbon. B: Tut mir leid! Möchten Sie ein neues Exemplar oder Ihr Geld zurück? A: Gern ein neues Modell, danke.',
    },
    pronunciation: {
      topic: 'Umlaute im Komparativ: a→ä, o→ö, u→ü',
      tipFr:
        'Prononcez nettement le changement de voyelle : kalt → kälter [ɛ], groß → größer [øː], jung → jünger [ʏ].',
      tipEn:
        'Articulate the vowel shift cleanly: kalt→kälter, groß→größer, jung→jünger.',
      words: [
        'älter [ˈɛltɐ]',
        'größer [ˈɡʁøːsɐ]',
        'jünger [ˈjʏŋɐ]',
        'höher [ˈhøːɐ]',
        'teurer [ˈtɔʏ̯ʁɐ]',
        'am liebsten [am ˈliːpstn̩]',
      ],
    },
    landeskunde: {
      title: 'Widerrufsrecht & Kassenbon beim Einkaufen',
      text: 'Bei Online-Bestellungen hat man in Deutschland und der EU gesetzlich 14 Tage Widerrufsrecht (man kann Artikel problemlos zurücksenden). Im Laden vor Ort ist der Umtausch bei Nichtgefallen meist Kulanz — außer die Ware ist defekt! Deshalb den Kassenbon immer aufbewahren.',
    },
    moduleQuiz: [
      { prompt: 'Mein Deutsch wird jeden Tag ___. (gut)', options: ['besser', 'guter', 'am besten'], answerIndex: 0, explanationFr: 'gut → besser (comparatif).', explanationEn: 'Comparative of gut is besser.' },
      { prompt: 'Dieses Smartphone ist nicht so teuer ___ das andere.', options: ['wie', 'als', 'denn'], answerIndex: 0, explanationFr: 'Égalité / inégalité avec so … wie.', explanationEn: 'so … wie for equality comparison.' },
      { prompt: 'Im Sommer ist es in Yaoundé oft ___ als in Hamburg.', options: ['wärmer', 'warmer', 'am wärmsten'], answerIndex: 0, explanationFr: 'warm → wärmer (avec Umlaut + als).', explanationEn: 'warm takes umlaut: wärmer.' },
      { prompt: 'Welchen Sport treibst du ___? (gern)', options: ['am liebsten', 'am gernsten', 'mehr gern'], answerIndex: 0, explanationFr: 'Superlatif irrégulier de gern = am liebsten.', explanationEn: 'Superlative of gern is am liebsten.' },
      { prompt: 'Mein Bruder trinkt ___ Kaffee als Tee.', options: ['mehr', 'vieler', 'am meisten'], answerIndex: 0, explanationFr: 'Comparatif de viel = mehr (+ als).', explanationEn: 'Comparative of viel is mehr.' },
      { prompt: 'Der Eiffelturm ist ___ als dieses Haus. (hoch)', options: ['höher', 'hocher', 'am höchsten'], answerIndex: 0, explanationFr: 'hoch → höher au comparatif (perte du c).', explanationEn: 'hoch becomes höher in comparative.' },
    ],
  },
  {
    id: 6,
    code: 'a2p_m6',
    phase: 'A2.2',
    duration: '5–6 Std.',
    titleDe: 'Arbeitswelt, Bewerbung und höfliche Bitten',
    titleFr: 'Monde du travail, candidature et politesse',
    titleEn: 'Work Life, Applications & Polite Requests',
    chapters: [
      'Lektion 1: Am Arbeitsplatz & Telefonate im Büro',
      'Lektion 2: Höfliche Bitten mit könnten / würden / hätten',
      'Lektion 3: Stellenanzeige, Lebenslauf & dürfen/sollen',
    ],
    objectivesList: [
      'Ich kann am Arbeitsplatz höfliche Bitten mit „Könnten Sie / Würden Sie“ formulieren.',
      'Ich kann Telefonate im Büro führen und eine Nachricht hinterlassen.',
      'Ich kann einfache Stellenanzeigen verstehen und eine kurze Bewerbung schreiben.',
      'Ich kann Regeln und Pflichten mit „dürfen“ und „sollen“ ausdrücken.',
    ],
    objectiveFr:
      'Communiquer poliment au travail avec le Konjunktiv II, gérer des appels et répondre à une offre d’emploi.',
    objectiveEn:
      'Handle workplace calls politely using Konjunktiv II requests and write short job applications.',
    objectiveDe:
      'Höfliche Bitten im Beruf stellen, Telefonate führen und Stellenanzeigen bearbeiten.',
    explanationDe:
      'Für höfliche Bitten im Beruf oder Service verwendet man den Konjunktiv II: „Könnten Sie mir bitte helfen?“ oder „Würden Sie mir das Dokument schicken?“ („könnten/würden“ auf Pos. 1 oder 2, Infinitiv am Satzende).',
    explanationFr:
      'Au bureau ou dans les services, on adoucit toute demande avec « Könnten Sie …? », « Würden Sie …? » ou « Ich hätte gern … » (avec l’infinitif rejeté à la fin).',
    grammarFocus: 'Konjunktiv II (könnten, würden, hätten, wären) & dürfen/sollen',
    grammarRule:
      'Könnten Sie das bitte wiederholen? · Ich hätte gern einen Termin. · Hier darf man nicht parken.',
    examples: [
      {
        de: 'Könnten Sie mir bitte die Unterlagen per E-Mail senden?',
        fr: 'Pourriez-vous m’envoyer les documents par e-mail s’il vous plaît ?',
        en: 'Could you please send me the documents by email?',
      },
      {
        de: 'Ich hätte gern einen Termin bei Frau Becker.',
        fr: 'J’aimerais bien avoir un rendez-vous avec Mme Becker.',
        en: 'I would like an appointment with Ms. Becker.',
      },
      {
        de: 'Im Büro soll jeder pünktlich zu den Meetings erscheinen.',
        fr: 'Au bureau, chacun doit arriver ponctuellement aux réunions.',
        en: 'At the office, everyone should arrive on time for meetings.',
      },
    ],
    keyVocab: [
      { de: 'die Stellenanzeige (-n)', fr: 'l’offre d’emploi', en: 'job ad' },
      { de: 'der Lebenslauf', fr: 'le CV', en: 'résumé / CV' },
      { de: 'die Erfahrung (-en)', fr: 'l’expérience', en: 'experience' },
      { de: 'weiterleiten', fr: 'transférer (un appel/mail)', en: 'to forward' },
      { de: 'die Besprechung (-en)', fr: 'la réunion', en: 'meeting' },
    ],
    grammarDeepDive: [
      {
        title: '1. Höfliche Bitten: könnten & würden + Infinitiv',
        ruleFr:
          'Au lieu de « Geben Sie mir! » (trop sec), dites « Könnten Sie mir bitte … geben? » ou « Würden Sie mir bitte … schicken? ». Pour commander ou demander un rendez-vous : « Ich hätte gern … ».',
        ruleEn:
          'Use "Könnten Sie…?" or "Würden Sie…?" + infinitive at the end for polite requests, and "Ich hätte gern…" for polite wishes.',
        achtung:
          'N’oubliez pas « bitte » et l’infinitif tout à la fin après « könnten/würden ».',
        memoryTrick: 'Könnten Sie … (capacité polie) · Würden Sie … (volonté polie).',
        examples: [
          'Könnten Sie mich bitte mit Frau Klein verbinden?',
          'Würden Sie das Fenster bitte schließen?',
          'Wären Sie am Dienstag um 10 Uhr frei?',
        ],
      },
      {
        title: '2. Regeln am Arbeitsplatz: dürfen vs. sollen',
        ruleFr:
          '« nicht dürfen » = interdiction stricte (Hier darf man nicht telefonieren). « sollen » = consigne, obligation morale ou demande transmise (Der Chef sagt, ich soll heute den Bericht schreiben).',
        ruleEn:
          'nicht dürfen = prohibited; sollen = expected duty or relayed instruction.',
        achtung:
          'En français « devoir » couvre müssen et sollen ; en allemand « sollen » rend une règle ou un conseil reçu d’un tiers.',
        memoryTrick: 'Verbot = nicht dürfen · Auftrag/Rat = sollen.',
        examples: [
          'In der Werkstatt darf man keine Sandalen tragen.',
          'Ich soll morgen um 8 Uhr beim Kunden sein.',
        ],
      },
    ],
    extraLessons: [
      {
        title: 'Lektion 1: Telefonat in der Firma',
        text: 'Sekretariat: Firma Nordtech, guten Tag, Meyer am Apparat. Salim: Guten Tag, hier spricht Salim Tchoumi. Könnte ich bitte Frau Lorenz sprechen? Sekretariat: Tut mir leid, sie ist gerade in einer Besprechung. Möchten Sie eine Nachricht hinterlassen? Salim: Ja, sehr gern. Würden Sie ihr bitte sagen, dass ich wegen des Praktikums angerufen habe?',
        ttsScript:
          'Firma Nordtech, guten Tag, Meyer am Apparat. Guten Tag, hier spricht Salim Tchoumi. Könnte ich bitte Frau Lorenz sprechen? Tut mir leid, sie ist gerade in einer Besprechung. Möchten Sie eine Nachricht hinterlassen? Ja, sehr gern. Würden Sie ihr bitte sagen, dass ich wegen des Praktikums angerufen habe?',
        questions: [
          { q: 'Mit wem möchte Salim sprechen?', a: 'Mit Frau Lorenz.' },
          { q: 'Warum ruft Salim an?', a: 'Wegen des Praktikums.' },
        ],
      },
      {
        title: 'Lektion 2: Studentenjob im Café',
        text: 'An der Universität sucht das Campus-Café eine freundliche Aushilfe für Samstag und Sonntag (9 bis 14 Uhr). Man braucht gute Deutschkenntnisse und etwas Erfahrung im Service. Die Bewerbung mit Lebenslauf schickt man per E-Mail an die Leiterin.',
        ttsScript:
          'An der Universität sucht das Campus-Café eine freundliche Aushilfe für Samstag und Sonntag von neun bis vierzehn Uhr. Man braucht gute Deutschkenntnisse und etwas Erfahrung im Service. Die Bewerbung mit Lebenslauf schickt man per E-Mail an die Leiterin.',
        questions: [
          { q: 'Wann arbeitet die Aushilfe?', a: 'Samstag und Sonntag von 9 bis 14 Uhr.' },
          { q: 'Wie soll man sich bewerben?', a: 'Per E-Mail mit Lebenslauf.' },
        ],
      },
    ],
    extraListening: [
      {
        title: 'Hören 1: Erste Woche im Praktikum',
        script:
          'Kollegin: Willkommen im Team, Nadine! Hier sind ein paar Regeln: Morgens beginnen wir zwischen acht und neun Uhr. In der Küche darfst du dir immer kostenlos Kaffee nehmen, aber im Labor darf man nichts essen oder trinken.',
        questions: [
          { q: 'Was gibt es in der Küche kostenlos?', a: 'Kaffee.' },
          { q: 'Was darf man im Labor nicht tun?', a: 'Man darf dort nichts essen oder trinken.' },
        ],
      },
      {
        title: 'Hören 2: Rückruf vereinbaren',
        script:
          'Assistent: Herr Becker ist heute außer Haus. Könnte er Sie morgen Vormittag zurückrufen? Bewerber: Sehr gern! Ich bin morgen zwischen neun und zwölf Uhr unter meiner Handynummer erreichbar.',
        questions: [
          { q: 'Wann ist der Bewerber erreichbar?', a: 'Morgen zwischen 9 und 12 Uhr.' },
          { q: 'Wo ist Herr Becker heute?', a: 'Außer Haus.' },
        ],
      },
    ],
    readingTitle: 'Aushilfe im Café gesucht',
    readingText:
      'Wir suchen eine freundliche Aushilfe für unser Café am Wochenende (Sa & So, 9–14 Uhr). Gute Deutschkenntnisse sind wichtig. Bewerbungen bitte per E-Mail.',
    readingQuestion: {
      prompt: 'Wann muss die Aushilfe arbeiten?',
      options: [
        'Samstag und Sonntag vormittags',
        'Montag bis Freitag',
        'Nur nachts',
      ],
      answerIndex: 0,
      explanationFr: '« am Wochenende (Sa & So, 9–14 Uhr). »',
      explanationEn: 'Saturday and Sunday mornings/early afternoon.',
    },
    listeningPrompt:
      'Firma Nordtech, Meyer am Apparat. – Guten Tag, hier spricht Salim. Könnte ich bitte Frau Lorenz sprechen? – Tut mir leid, sie ist gerade in einer Besprechung.',
    listeningTranslationFr:
      'Entreprise Nordtech, Meyer à l’appareil. – Bonjour, ici Salim. Pourrais-je parler à Mme Lorenz s’il vous plaît ? – Désolé, elle est actuellement en réunion.',
    listeningQuestion: {
      prompt: 'Warum kann Frau Lorenz nicht telefonieren?',
      options: [
        'Sie ist in einer Besprechung',
        'Sie hat Urlaub',
        'Sie arbeitet nicht mehr dort',
      ],
      answerIndex: 0,
      explanationFr: '« sie ist gerade in einer Besprechung. »',
      explanationEn: 'She is in a meeting.',
    },
    writingTaskPrompt:
      'Schreiben Sie eine kurze Bewerbung per E-Mail auf eine Aushilfsstelle (~45 Wörter): Interesse, Erfahrung und Verfügbarkeit.',
    writingModel: {
      format: 'Goethe/telc A2 Practice: Kurze Bewerbung (ca. 45 Wörter)',
      prompt: 'Bewerben Sie sich um eine Wochenendstelle in einem Café.',
      modelAnswer:
        'Sehr geehrte Damen und Herren, ich habe Ihre Stellenanzeige gelesen und interessiere mich sehr für die Aushilfsstelle im Café. In Kamerun habe ich schon zwei Jahre im Service gearbeitet. Am Wochenende habe ich immer Zeit. Über eine Einladung zum Gespräch würde ich mich sehr freuen! Mit freundlichen Grüßen, Salim Tchoumi',
      checklist: [
        'Bezug auf die Stellenanzeige',
        'Kurze Erfahrung + Verfügbarkeit genannt',
        'Höflicher Schluss + formelle Grüße',
      ],
    },
    speakingPrompt:
      'Üben Sie ein Telefonat im Büro: Fragen Sie nach einem Kollegen und hinterlassen Sie eine Nachricht.',
    speakingRoleplay: {
      title: 'Rollenspiel: Im Büro anrufen',
      prompt: 'Rufen Sie in einer Firma an. Frau Lorenz ist leider in einer Besprechung. Hinterlassen Sie eine höfliche Nachricht.',
      phrases: [
        'Guten Tag, hier spricht …',
        'Könnte ich bitte … sprechen?',
        'Würden Sie ihr bitte ausrichten, dass …?',
        'Meine Nummer ist …',
      ],
      modelAnswer:
        'A: Firma Fokus, guten Tag! B: Guten Tag, hier spricht Samuel Ngwa. Könnte ich bitte Herrn Klein sprechen? A: Er ist leider in einem Meeting. B: Würden Sie ihm bitte sagen, dass ich angerufen habe? Er kann mich unter 0176 45 12 30 zurückrufen.',
    },
    pronunciation: {
      topic: 'Umlaute im Konjunktiv II: könnten [œ], würden [ʏ], hätten [ɛ]',
      tipFr:
        'Arrondissez bien les lèvres pour « könnten [œ] » et « würden [ʏ] », sans les confondre avec « konnten » ou « wurden » !',
      tipEn:
        'Round your lips clearly for könnten [œ] and würden [ʏ] to distinguish them from past indicative konnten/wurden.',
      words: [
        'könnten [ˈkœntn̩]',
        'würden [ˈvʏʁdn̩]',
        'hätten [ˈhɛtn̩]',
        'wären [ˈvɛːʁən]',
        'Bewerbung [bəˈvɛʁbʊŋ]',
        'Lebenslauf [ˈleːbn̩slaʊ̯f]',
      ],
    },
    landeskunde: {
      title: 'Bewerbung in Deutschland: Foto, Lebenslauf & Arbeitsvertrag',
      text: 'In Deutschland gehören zu einer vollständigen Bewerbung meist ein kurzes Anschreiben (1 Seite), ein tabellarischer Lebenslauf (CV chronologique inversé) und Zeugnisse. Bei Studierenden ist der „Minijob“ (bis zur monatlichen Minijob-Grenze steuerfrei) sehr beliebt.',
    },
    moduleQuiz: [
      { prompt: '___ Sie mir bitte kurz helfen?', options: ['Könnten', 'Könnt', 'Kannst'], answerIndex: 0, explanationFr: 'Demande très polie avec Sie : Könnten Sie …?', explanationEn: 'Polite request: Könnten Sie.' },
      { prompt: 'Hier steht ein Verbotsschild: Man ___ hier nicht parken.', options: ['darf', 'will', 'mag'], answerIndex: 0, explanationFr: 'Interdiction → nicht dürfen.', explanationEn: 'Prohibition uses nicht dürfen.' },
      { prompt: '___ Sie mir das Dokument bitte per E-Mail schicken?', options: ['Würden', 'Wollen', 'Sollt'], answerIndex: 0, explanationFr: 'Formule polie courante : Würden Sie … schicken?', explanationEn: 'Polite request: Würden Sie…?' },
      { prompt: 'Ich ___ gern einen Termin bei Frau König.', options: ['hätte', 'habe', 'bin'], answerIndex: 0, explanationFr: 'Souhait poli : Ich hätte gern …', explanationEn: 'Polite wish uses hätte gern.' },
      { prompt: 'Der Chef hat gesagt, du ___ bis Freitag den Bericht fertig machen.', options: ['sollst', 'darfst', 'magst'], answerIndex: 0, explanationFr: 'Consigne transmise par quelqu’un → sollen.', explanationEn: 'Relayed instruction uses sollen.' },
      { prompt: 'Könnte ich bitte eine Nachricht ___?', options: ['hinterlassen', 'hinterlässt', 'hintergelassen'], answerIndex: 0, explanationFr: 'Après könnte (Pos. 2), le verbe reste à l’infinitif à la fin.', explanationEn: 'Modal takes infinitive at end: hinterlassen.' },
    ],
  },
];

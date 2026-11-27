import type { PremiumModule } from './premiumTypes';

export const A2_MODULES_7_TO_12: PremiumModule[] = [
  {
    id: 7,
    code: 'a2p_m7',
    phase: 'A2.2',
    duration: '5–6 Std.',
    titleDe: 'Gefühle, Alltag und reflexive Verben',
    titleFr: 'Émotions, quotidien et verbes pronominaux',
    titleEn: 'Feelings, Daily Routines & Reflexive Verbs',
    chapters: [
      'Lektion 1: Morgenroutine & Reflexivpronomen (mich, dich, sich)',
      'Lektion 2: Gefühle & feste Präpositionen (sich freuen auf vs. über)',
      'Lektion 3: Reflexive Verben mit Dativ (Ich putze mir die Zähne)',
    ],
    objectivesList: [
      'Ich kann mich über Gefühle, Stimmungen und meine Tagesroutine ausdrücken.',
      'Ich beherrsche alle Reflexivpronomen (mich, dich, sich, uns, euch, sich).',
      'Ich unterscheide sicher zwischen „sich freuen auf“ (Zukunft) und „sich freuen über“ (Gegenwart/Vergangenheit).',
      'Ich kann in Alltagsdialogen Mitgefühl zeigen und von peinlichen oder schönen Momenten erzählen.',
    ],
    objectiveFr:
      'Exprimer ses émotions, routines quotidiennes et réactions avec les verbes pronominaux (sich freuen, sich ärgern, sich beeilen).',
    objectiveEn:
      'Express feelings, routines, and reactions accurately using reflexive verbs and prepositional phrases.',
    objectiveDe:
      'Gefühle, Alltagsroutinen und Reaktionen mit reflexiven Verben korrekt formulieren.',
    explanationDe:
      'Reflexive Verben stehen immer mit einem Reflexivpronomen: mich (ich), dich (du), sich (er/sie/es/sie/Sie), uns (wir), euch (ihr). Bei einem zusätzlichen Akkusativobjekt steht das Pronomen im Dativ (mir, dir): „Ich wasche mir die Hände.“ „sich freuen auf“ bezieht sich auf die Zukunft, „sich freuen über“ auf etwas Aktuelles oder Vergangenes.',
    explanationFr:
      'Les verbes pronominaux prennent un pronom réfléchi : mich, dich, sich, uns, euch, sich. S’il y a déjà un COD (Akkusativ) dans la phrase, mich/dich deviennent mir/dir (Ich putze mir die Zähne). Attention : « sich freuen auf » = pour le futur (avoir hâte de) ; « sich freuen über » = pour quelque chose de présent/passé.',
    grammarFocus: 'Reflexive Verben (Akkusativ/Dativ) & sich freuen auf vs. über',
    grammarRule:
      'Ich freue mich auf das Wochenende! · Wir ärgern uns über den Regen. · Ich ziehe mir einen Pullover an.',
    examples: [
      {
        de: 'Ich freue mich schon riesig auf meinen Besuch in Douala im Dezember.',
        fr: 'J’ai vraiment hâte de rendre visite à mes proches à Douala en décembre.',
        en: 'I am really looking forward to my visit to Douala in December.',
      },
      {
        de: 'Heute Morgen habe ich mich sehr über die nette Nachricht gefreut.',
        fr: 'Ce matin, je me suis beaucoup réjoui(e) du gentil message.',
        en: 'This morning I was very happy about the nice message.',
      },
      {
        de: 'Ihr müsst euch beeilen, sonst verpassen wir die Straßenbahn!',
        fr: 'Vous devez vous dépêcher, sinon nous allons rater le tramway !',
        en: 'You have to hurry up, otherwise we’ll miss the tram!',
      },
    ],
    keyVocab: [
      { de: 'sich freuen auf / über', fr: 'se réjouir de (futur / présent)', en: 'to look forward to / be happy about' },
      { de: 'sich ärgern über (+ Akk.)', fr: 's’énerver contre / à cause de', en: 'to get annoyed about' },
      { de: 'sich beeilen', fr: 'se dépêcher', en: 'to hurry up' },
      { de: 'sich erinnern an (+ Akk.)', fr: 'se souvenir de', en: 'to remember' },
      { de: 'sich fühlen', fr: 'se sentir', en: 'to feel' },
      { de: 'enttäuscht sein', fr: 'être déçu(e)', en: 'to be disappointed' },
    ],
    grammarDeepDive: [
      {
        title: '1. Reflexivpronomen: Akkusativ vs. Dativ',
        ruleFr:
          'Au singulier et au pluriel : mich / dich / sich / uns / euch / sich. Seules les 1re et 2e personnes du singulier changent quand il y a un autre COD : « Ich wasche mich » (pas de COD) MAIS « Ich wasche mir die Haare » (die Haare = COD → mir).',
        ruleEn:
          'Use mich/dich/sich/uns/euch/sich. Only mich → mir and dich → dir shift to dative when another accusative direct object is present (Ich wasche mir die Hände).',
        achtung:
          'Piège francophone : certains verbes pronominaux en français ne le sont pas en allemand (aufstehen = se lever, schlafen gehen = se coucher, spazieren gehen = se promener) — ne dites pas *ich stehe mich auf* !',
        memoryTrick: 'Verbe + sich tout seul = mich/dich · Verbe + sich + objet = mir/dir + objet.',
        examples: [
          'Ich ziehe mich schnell an. (pas d’objet → mich)',
          'Ich ziehe mir eine warme Jacke an. (eine Jacke = Akk. → mir)',
          'Freut ihr euch auf die Semesterferien?',
        ],
      },
      {
        title: '2. Gefühlsverben mit festen Präpositionen',
        ruleFr:
          'sich freuen auf (+ futur), sich freuen über (+ présent/passé), sich ärgern über, sich interessieren für, sich erinnern an, sich konzentrieren auf.',
        ruleEn:
          'Learn the verb + preposition pair together: freuen auf (future), freuen über (present/past), ärgern über, interessieren für, erinnern an.',
        achtung:
          'Ces prépositions sont toutes suivies de l’accusatif ici ! Ex. : « für den Kurs », « über das Wetter », « auf die Prüfung ».',
        memoryTrick: 'auf = avenir devant soi · über = réaction à ce qu’on vient de recevoir/voir.',
        examples: [
          'Wir freuen uns sehr über dein Geschenk!',
          'Sie interessiert sich für deutsche Geschichte.',
          'Erinnerst du dich noch an unseren ersten Kurs?',
        ],
      },
    ],
    extraLessons: [
      {
        title: 'Lektion 1: Neu in der Stadt — ein ehrliches Tagebuch',
        text: 'Am Anfang war ich oft einsam und habe mich manchmal über die komplizierte Bürokratie geärgert. Aber dann habe ich mich im Sportverein angemeldet und neue Leute kennengelernt. Jetzt fühle ich mich hier viel wohler und freue mich jedes Wochenende auf unser gemeinsames Fußballspiel.',
        ttsScript:
          'Am Anfang war ich oft einsam und habe mich manchmal über die komplizierte Bürokratie geärgert. Aber dann habe ich mich im Sportverein angemeldet und neue Leute kennengelernt. Jetzt fühle ich mich hier viel wohler und freue mich jedes Wochenende auf unser gemeinsames Fußballspiel.',
        questions: [
          { q: 'Worüber hat sich der Erzähler am Anfang geärgert?', a: 'Über die komplizierte Bürokratie.' },
          { q: 'Wo hat er neue Leute kennengelernt?', a: 'Im Sportverein.' },
        ],
      },
      {
        title: 'Lektion 2: Ein typischer Stress-Morgen',
        text: 'Heute habe ich mich leider um zwanzig Minuten verspätet. Ich habe mir schnell das Gesicht gewaschen, mir die Zähne geputzt und mich angezogen, aber dann habe ich meinen Schlüssel nicht gefunden! Zum Glück hat mein Mitbewohner ihn auf dem Regal gesehen.',
        ttsScript:
          'Heute habe ich mich leider um zwanzig Minuten verspätet. Ich habe mir schnell das Gesicht gewaschen, mir die Zähne geputzt und mich angezogen, aber dann habe ich meinen Schlüssel nicht gefunden! Zum Glück hat mein Mitbewohner ihn auf dem Regal gesehen.',
        questions: [
          { q: 'Warum hat sich die Person verspätet?', a: 'Sie hat ihren Schlüssel nicht gefunden.' },
          { q: 'Wo lag der Schlüssel?', a: 'Auf dem Regal.' },
        ],
      },
    ],
    extraListening: [
      {
        title: 'Hören 1: Lukas hatte heute Pech',
        script:
          'Lukas: Oh nein, heute habe ich mich total geärgert! Erst habe ich den Bus verpasst, dann hat es stark geregnet und ich hatte keinen Regenschirm dabei. Jetzt bin ich froh, dass ich endlich zu Hause bin und mich ausruhen kann.',
        questions: [
          { q: 'Was hat Lukas vergessen mitzunehmen?', a: 'Einen Regenschirm.' },
          { q: 'Worauf freut er sich jetzt zu Hause?', a: 'Darauf, sich auszuruhen.' },
        ],
      },
      {
        title: 'Hören 2: Vorfreude auf das Praktikum',
        script:
          'Amina: Hey Jonas, du wirkst heute so glücklich! Was ist los? Jonas: Ich habe gestern eine Zusage bekommen! Nächsten Monat fange ich mein Praktikum in München an und freue mich schon sehr auf das neue Team.',
        questions: [
          { q: 'Warum ist Jonas glücklich?', a: 'Er hat eine Zusage für ein Praktikum in München bekommen.' },
          { q: 'Worauf freut er sich?', a: 'Auf das neue Team.' },
        ],
      },
    ],
    readingTitle: 'Neu in der Stadt',
    readingText:
      'Am Anfang habe ich mich manchmal einsam gefühlt, weil ich niemanden kannte. Aber im Deutschkurs habe ich schnell nette Freunde gefunden. Jetzt freue ich mich auf jedes Wochenende!',
    readingQuestion: {
      prompt: 'Wie hat die Person neue Freunde gefunden?',
      options: ['Im Deutschkurs', 'Im Bus', 'Im Supermarkt'],
      answerIndex: 0,
      explanationFr: '« Aber im Deutschkurs habe ich schnell nette Freunde gefunden. »',
      explanationEn: 'In her German class.',
    },
    listeningPrompt:
      'Oh nein, heute habe ich mich total geärgert! Zuerst habe ich den Bus verpasst und dann hat es auch noch stark geregnet. Aber jetzt bin ich froh, zu Hause zu sein.',
    listeningTranslationFr:
      'Oh non, aujourd’hui je me suis vraiment énervé ! D’abord j’ai raté le bus, et en plus il s’est mis à pleuvoir fort. Mais maintenant je suis content d’être à la maison.',
    listeningQuestion: {
      prompt: 'Warum hat sich Lukas geärgert?',
      options: [
        'Bus verpasst + starker Regen',
        'Schlüssel verloren',
        'Streit mit dem Chef',
      ],
      answerIndex: 0,
      explanationFr: 'Il a raté le bus et il a plu fort.',
      explanationEn: 'Missed bus and heavy rain.',
    },
    writingTaskPrompt:
      'Schreiben Sie einen kurzen Tagebucheintrag (~45 Wörter): Worüber haben Sie sich diese Woche gefreut oder geärgert? (mit reflexiven Verben).',
    writingModel: {
      format: 'Tagebuch / Forum A2 (ca. 45 Wörter)',
      prompt: 'Berichten Sie von einer Emotion dieser Woche.',
      modelAnswer:
        'Am Dienstag habe ich mich zuerst geärgert, weil die S-Bahn zwanzig Minuten Verspätung hatte. Aber am Nachmittag habe ich mich riesig über eine gute Nachricht gefreut: Ich habe den B1-Kursplatz bekommen! Jetzt bereite ich mich motiviert darauf vor und freue mich auf den Start im nächsten Monat.',
      checklist: [
        'Mindestens 2 reflexive Verben korrekt konjugiert',
        'Unterschied „über“ vs. „auf“ richtig genutzt',
        'Nebensatz (weil) mit Verb am Ende',
      ],
    },
    speakingPrompt:
      'Erzählen Sie 1 Minute lang: Worauf freuen Sie sich nächste Woche und was hat Sie letztens geärgert?',
    speakingRoleplay: {
      title: 'Rollenspiel: Über einen guten oder stressigen Tag sprechen',
      prompt: 'Fragen Sie einen Freund, wie sein Tag war, und reagieren Sie mit Mitgefühl oder Freude.',
      phrases: [
        'Wie fühlst du dich heute?',
        'Worüber hast du dich geärgert?',
        'Das tut mir leid! / Das freut mich für dich!',
        'Ich freue mich schon auf …',
      ],
      modelAnswer:
        'A: Hallo Chantal, du siehst müde aus! Wie geht es dir? B: Ach, ich habe mich heute früh verspätet und musste mich total beeilen. A: Oh je, das tut mir leid! Aber hast du am Samstag frei? B: Ja! Ich freue mich schon sehr auf das Konzert.',
    },
    pronunciation: {
      topic: '„ch“ nach hellen Vokalen [ç] in mich, dich, sich, glücklich',
      tipFr:
        'Prononcez « mich, dich, sich » avec un Ich-Laut doux [ç] (langue près du palais), jamais comme « ch » français [ʃ] (« miche ») ni comme « k » (« mik »).',
      tipEn:
        'Keep the soft palatal [ç] in mich, dich, sich, fröhlich—never replace it with English "sh" or "k".',
      words: [
        'mich [mɪç]',
        'dich [dɪç]',
        'sich [zɪç]',
        'fröhlich [ˈfʁøːlɪç]',
        'natürlich [naˈtyːɐ̯lɪç]',
        'ärgern [ˈɛʁɡɐn]',
      ],
    },
    landeskunde: {
      title: 'Vereinsleben in Deutschland: Sport, Musik & Freunde finden',
      text: 'Für Neuankömmlinge in Deutschland, Österreich oder der Schweiz sind „Vereine“ (Sportverein, Chor, Wandergruppe) einer der besten Orte, um soziale Kontakte zu knüpfen. Über 27 Millionen Menschen sind in Deutschland Mitglied in einem Sportverein.',
    },
    moduleQuiz: [
      { prompt: 'Wir müssen ___ beeilen, der Zug fährt gleich ab!', options: ['uns', 'euch', 'sich'], answerIndex: 0, explanationFr: 'wir → uns.', explanationEn: 'wir takes uns.' },
      { prompt: 'Ich freue mich schon sehr ___ den Sommerurlaub nächste Woche.', options: ['auf', 'über', 'an'], answerIndex: 0, explanationFr: 'Événement futur (nächste Woche) → sich freuen auf.', explanationEn: 'Future event takes sich freuen auf.' },
      { prompt: 'Hast du ___ heute Morgen schon die Zähne geputzt?', options: ['dir', 'dich', 'mir'], answerIndex: 0, explanationFr: 'die Zähne = Akkusativobjekt → pronom au datif : dir.', explanationEn: 'With direct object die Zähne, du shifts to dir.' },
      { prompt: 'Meine Eltern haben sich riesig ___ meinen Anruf gestern gefreut.', options: ['über', 'auf', 'für'], answerIndex: 0, explanationFr: 'Événement présent/passé → sich freuen über.', explanationEn: 'Past/current event takes sich freuen über.' },
      { prompt: 'Interessiert ___ für deutsche Literatur?', options: ['ihr euch', 'ihr uns', 'ihr sich'], answerIndex: 0, explanationFr: 'ihr → euch.', explanationEn: 'ihr takes euch.' },
      { prompt: 'Ich habe mich gestern total ___ die lange Warteschlange geärgert.', options: ['über', 'an', 'mit'], answerIndex: 0, explanationFr: 'Expression fixe : sich ärgern über (+ Akk.).', explanationEn: 'Fixed preposition: sich ärgern über.' },
    ],
  },
  {
    id: 8,
    code: 'a2p_m8',
    phase: 'A2.2',
    duration: '5–6 Std.',
    titleDe: 'Feste, Geschenke und Dativverben',
    titleFr: 'Fêtes, cadeaux et verbes au datif',
    titleEn: 'Celebrations, Gifts & Dative Verbs',
    chapters: [
      'Lektion 1: Einladungen schreiben, annehmen & höflich absagen',
      'Lektion 2: Typische Dativverben (helfen, gefallen, gehören, danken, schmecken, passen)',
      'Lektion 3: Zwei Objekte im Satz: Wem? (Dativ) + Was? (Akkusativ)',
    ],
    objectivesList: [
      'Ich kann Freunde zu Festen einladen, zusagen oder höflich absagen.',
      'Ich verwende alle wichtigen Dativverben und Dativpronomen (mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen) sicher.',
      'Ich kann in einem Satz gleichzeitig ein Dativ- und ein Akkusativobjekt richtig anordnen (Ich schenke ihr ein Buch).',
      'Ich beherrsche höfliche Glückwünsche zu Geburtstag, Hochzeit und Prüfung.',
    ],
    objectiveFr:
      'Rédiger ou répondre à une invitation, féliciter quelqu’un et maîtriser les verbes à complément au datif ainsi que la double complémentation.',
    objectiveEn:
      'Accept or decline invitations politely, congratulate friends, and master dative verbs plus two-object word order.',
    objectiveDe:
      'Einladungen verfassen, gratulieren und Verben mit Dativ sowie Dativ + Akkusativ sicher nutzen.',
    explanationDe:
      'Viele wichtige Alltagsverben stehen immer mit Dativ: helfen, danken, gefallen, gehören, schmecken, passen, stehen (= kleiden), gratulieren, antworten. Bei Verben mit zwei Objekten (schenken, geben, schicken, zeigen, leihen) steht das Dativ-Nomen vor dem Akkusativ-Nomen; sind beide Pronomen, steht der Akkusativ zuerst (Ich schenke es ihr).',
    explanationFr:
      'Plusieurs verbes clés exigent toujours le datif (jamais l’accusatif !) : helfen, danken, gefallen, gehören, schmecken, passen, stehen, gratulieren, antworten. Pronoms au datif : mir, dir, ihm, ihr, uns, euch, ihnen / Ihnen. Avec deux objets (schenken, geben, schicken), l’ordre standard est Dativ (personne) puis Akkusativ (chose) : « Ich schenke meinem Vater eine Uhr ».',
    grammarFocus: 'Dativverben, Dativpronomen & Dativ + Akkusativ',
    grammarRule:
      'Gefällt dir mein Geschenk? · Ich gratuliere Ihnen herzlich! · Wir schenken unserer Lehrerin Blumen.',
    examples: [
      {
        de: 'Vielen Dank für die nette Einladung! Ich komme sehr gern und bringe einen Salat mit.',
        fr: 'Merci beaucoup pour la gentille invitation ! Je viens très volontiers et j’apporte une salade.',
        en: 'Thank you very much for the nice invitation! I’d love to come and will bring a salad.',
      },
      {
        de: 'Gefällt dir meine neue Jacke? – Ja, sie steht dir wirklich super!',
        fr: 'Est-ce que ma nouvelle veste te plaît ? – Oui, elle te va vraiment super bien !',
        en: 'Do you like my new jacket? – Yes, it really suits you!',
      },
      {
        de: 'Wir schenken unserem Freund Paul ein Kochbuch zum Geburtstag.',
        fr: 'Nous offrons à notre ami Paul un livre de cuisine pour son anniversaire.',
        en: 'We are giving our friend Paul a cookbook for his birthday.',
      },
    ],
    keyVocab: [
      { de: 'die Einladung', fr: 'l’invitation', en: 'invitation' },
      { de: 'gratulieren (+ Dat.)', fr: 'féliciter', en: 'to congratulate' },
      { de: 'das Geschenk (-e)', fr: 'le cadeau', en: 'gift / present' },
      { de: 'mitbringen', fr: 'apporter avec soi', en: 'to bring along' },
      { de: 'gehören (+ Dat.)', fr: 'appartenir à', en: 'to belong to' },
      { de: 'schmecken (+ Dat.)', fr: 'avoir bon goût pour qqn', en: 'to taste good to' },
    ],
    grammarDeepDive: [
      {
        title: '1. Die wichtigsten Dativverben (immer + mir/dir/ihm/ihr…)',
        ruleFr:
          'helfen (aider), danken (remercier), gefallen (plaire), gehören (appartenir), schmecken (plaire au goût), passen (aller en taille / convenir), stehen (aller en style), gratulieren (féliciter), glauben (croire), folgen (suivre).',
        ruleEn:
          'Never use mich/dich/ihn/sie with these verbs! They always take mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen.',
        achtung:
          'Faux-ami grammatical : en français on dit « je t’aide » (COD) ou « je te remercie », d’où la tentation *ich helfe dich* / *ich danke dich*. En allemand c’est TOUJOURS « ich helfe dir » et « ich danke dir » !',
        memoryTrick: 'Pour « gefallen » et « schmecken », le sujet est la chose (Die Musik gefällt mir = La musique me plaît).',
        examples: [
          'Können Sie mir bitte beim Tragen helfen?',
          'Schmeckt euch das Essen im neuen Restaurant?',
          'Ich gratuliere dir herzlich zur bestandenen Prüfung!',
        ],
      },
      {
        title: '2. Reihenfolge: Dativ vor Akkusativ (Wem? → Was?)',
        ruleFr:
          'Noms : Dativ (personne) avant Akkusativ (chose) → « Ich gebe dem Gast den Schlüssel. » / Si la chose est un pronom (es, ihn, sie), le pronom Akkusativ passe devant le Dativ → « Ich gebe ihn dem Gast / Ich gebe ihn dir. »',
        ruleEn:
          'With two nouns: Dative person first, Accusative thing second. If the thing is a pronoun (es/ihn/sie), the pronoun moves first: Ich schenke es ihr.',
        achtung:
          'N’oubliez pas le féminin et le pluriel au datif : meiner Freundin (pas *meine*), unseren Freunden (pluriel -en + -n).',
        memoryTrick: '2 noms = Personne d’abord (Dat.), Objet ensuite (Akk.).',
        examples: [
          'Ich kaufe meiner Mutter einen Blumenstrauß.',
          'Kannst du deinem Bruder das Wörterbuch leihen?',
          'Das Buch ist toll – ich schenke es dir!',
        ],
      },
    ],
    extraLessons: [
      {
        title: 'Lektion 1: Geburtstagsfeier am Samstag',
        text: 'Liebe Freunde, am Samstag werde ich fünfundzwanzig und feiere ab neunzehn Uhr bei mir im Garten. Bitte bringt gute Laune mit, für Essen und Getränke ist gesorgt! Falls es regnet, feiern wir in meinem Wohnzimmer. Gebt mir bitte bis Donnerstag kurz Bescheid, ob ihr kommen könnt.',
        ttsScript:
          'Liebe Freunde, am Samstag werde ich fünfundzwanzig und feiere ab neunzehn Uhr bei mir im Garten. Bitte bringt gute Laune mit, für Essen und Getränke ist gesorgt! Falls es regnet, feiern wir in meinem Wohnzimmer. Gebt mir bitte bis Donnerstag kurz Bescheid, ob ihr kommen könnt.',
        questions: [
          { q: 'Was sollen die Gäste mitbringen?', a: 'Gute Laune (Essen und Getränke gibt es schon).' },
          { q: 'Bis wann sollen sie Bescheid geben?', a: 'Bis Donnerstag.' },
        ],
      },
      {
        title: 'Lektion 2: Das passende Geschenk finden',
        text: 'Am Freitag heiratet meine Kollegin Sandra. Unser Team möchte ihr gemeinsam ein schönes Geschenk kaufen. Zuerst dachten wir an eine Kaffeemaschine, aber sie hat schon eine. Deshalb schenken wir ihr einen Gutschein für ein Wellness-Wochenende und schreiben eine Karte mit Glückwünschen.',
        ttsScript:
          'Am Freitag heiratet meine Kollegin Sandra. Unser Team möchte ihr gemeinsam ein schönes Geschenk kaufen. Zuerst dachten wir an eine Kaffeemaschine, aber sie hat schon eine. Deshalb schenken wir ihr einen Gutschein für ein Wellness-Wochenende und schreiben eine Karte mit Glückwünschen.',
        questions: [
          { q: 'Warum schenkt das Team keine Kaffeemaschine?', a: 'Weil Sandra schon eine hat.' },
          { q: 'Was bekommt Sandra stattdessen?', a: 'Einen Gutschein für ein Wellness-Wochenende und eine Glückwunschkarte.' },
        ],
      },
    ],
    extraListening: [
      {
        title: 'Hören 1: Geschenk für Paul',
        script:
          'Lisa: Hallo Paul, herzlichen Glückwunsch zum Geburtstag! Hier ist ein kleines Geschenk für dich. Paul: Oh, danke dir, Lisa! Ein italienisches Kochbuch – das gefällt mir wirklich sehr! Nächste Woche koche ich für dich ein tolles Abendessen daraus.',
        questions: [
          { q: 'Was schenkt Lisa Paul?', a: 'Ein italienisches Kochbuch.' },
          { q: 'Wie will Paul sich bedanken?', a: 'Er möchte nächste Woche für Lisa kochen.' },
        ],
      },
      {
        title: 'Hören 2: Höfliche Absage am Telefon',
        script:
          'Tarek: Hallo Miriam, vielen Dank für deine Einladung zur Einweihungsparty! Es tut mir wirklich leid, aber ich kann am Samstag leider nicht kommen, weil meine Eltern mich besuchen. Miriam: Ach, schade! Dann treffen wir uns einfach nächste Woche auf einen Kaffee.',
        questions: [
          { q: 'Warum kann Tarek nicht zur Party kommen?', a: 'Seine Eltern besuchen ihn am Samstag.' },
          { q: 'Wann wollen sie sich stattdessen treffen?', a: 'Nächste Woche auf einen Kaffee.' },
        ],
      },
    ],
    readingTitle: 'Geburtstagsfeier am Samstag',
    readingText:
      'Liebe Freunde, am Samstag werde ich 25 und feiere ab 19 Uhr bei mir im Garten. Bitte bringt gute Laune mit, für Essen und Getränke ist gesorgt!',
    readingQuestion: {
      prompt: 'Was sollen die Gäste mitbringen?',
      options: ['Gute Laune', 'Einen Kuchen', 'Stühle'],
      answerIndex: 0,
      explanationFr: '« Bitte bringt gute Laune mit. »',
      explanationEn: 'Good mood.',
    },
    listeningPrompt:
      'Hallo Paul, herzlichen Glückwunsch zum Geburtstag! Hier ist ein kleines Geschenk für dich. – Oh, danke dir, Lisa! Ein Kochbuch – das gefällt mir wirklich sehr!',
    listeningTranslationFr:
      'Salut Paul, joyeux anniversaire ! Voici un petit cadeau pour toi. – Oh, merci Lisa ! Un livre de cuisine – ça me plaît vraiment beaucoup !',
    listeningQuestion: {
      prompt: 'Was schenkt Lisa Paul?',
      options: ['Ein Kochbuch', 'Eine Uhr', 'Konzertkarten'],
      answerIndex: 0,
      explanationFr: '« Ein Kochbuch – das gefällt mir wirklich sehr! »',
      explanationEn: 'A cookbook.',
    },
    writingTaskPrompt:
      'Sie sind zu einer Geburtstagsparty eingeladen. Schreiben Sie eine E-Mail (~40 Wörter): Bedanken Sie sich, sagen Sie zu und fragen Sie, was Sie mitbringen können.',
    writingModel: {
      format: 'Goethe A2 Schreiben Teil 2 (ca. 45 Wörter)',
      prompt: 'Antwort auf eine Geburtstagseinladung (Zusage + Frage).',
      modelAnswer:
        'Liebe Julia, vielen Dank für deine nette Einladung! Ich gratuliere dir schon jetzt und komme am Samstag ab 19 Uhr sehr gern zu deiner Party. Kann ich vielleicht einen Obstsalat oder Getränke mitbringen? Ich freue mich sehr auf dich und die anderen! Liebe Grüße, Kevin',
      checklist: [
        'Dank für die Einladung + Zusage',
        'Konkrete Frage nach Mitbringsel',
        'Passende freundliche Anrede und Grußformel',
      ],
    },
    speakingPrompt:
      'Gratulieren Sie einem Freund zum Geburtstag und überlegen Sie gemeinsam im Geschäft ein passendes Geschenk.',
    speakingRoleplay: {
      title: 'Rollenspiel: Ein Geschenk zusammen aussuchen',
      prompt: 'Ihre gemeinsame Freundin Lea hat Geburtstag. Diskutieren Sie 2–3 Geschenkideen und einigen Sie sich.',
      phrases: [
        'Was sollen wir ihr schenken?',
        'Ich glaube, das gefällt ihr bestimmt!',
        'Das passt leider nicht zu ihr, sie hat schon …',
        'Einverstanden, kaufen wir zusammen …',
      ],
      modelAnswer:
        'A: Bald hat Lea Geburtstag! Was schenken wir ihr? B: Wie wäre es mit einer schönen Pflanze? A: Gute Idee, Pflanzen gefallen ihr sehr. Oder ein Buch? B: Ein Kochbuch wäre noch besser, weil sie so gern kocht! A: Abgemacht, das kaufen wir zusammen.',
    },
    pronunciation: {
      topic: 'Glückwünsche & Betonung bei trennbaren/untrennbaren Verben',
      tipFr:
        'Dans « mitbringen » (séparable) on accentue MIT-, tandis que dans « gefallen, gehören, gratulieren » on accentue le radical (-fal-, -hör-, -lie-).',
      tipEn:
        'Stress the prefix in separable mitbringen, but stress the verb stem in gefallen, gehören, and -ieren in gratulieren.',
      words: [
        'mitbringen [ˈmɪtˌbʁɪŋən]',
        'gratulieren [ɡʁatuˈliːʁən]',
        'gefallen [ɡəˈfalən]',
        'gehören [ɡəˈhøːʁən]',
        'Herzlichen Glückwunsch! [ˈhɛʁtslɪçn̩ ˈɡlʏkvʊnʃ]',
      ],
    },
    landeskunde: {
      title: 'Feiern in Deutschland: Pünktlichkeit, Mitbringsel & „Wer einlädt, zahlt“',
      text: 'In Deutschland bringt man zu privaten Einladungen fast immer eine Kleinigkeit mit (Blumen, Pralinen oder eine Spezialität). Im Restaurant sagt oft der Einladende „Ich lade dich ein“ (= ich bezahle) — wenn alle getrennt zahlen, sagt der Kellner „Zusammen oder getrennt?“.',
    },
    moduleQuiz: [
      { prompt: 'Das Wörterbuch gehört ___ (ich).', options: ['mir', 'mich', 'mein'], answerIndex: 0, explanationFr: 'gehören + Dativ → mir.', explanationEn: 'gehören takes dative: mir.' },
      { prompt: 'Wie schmeckt ___ der Kuchen, Frau Berg?', options: ['Ihnen', 'Sie', 'euch'], answerIndex: 0, explanationFr: 'Vouvoiement au datif : Ihnen.', explanationEn: 'Formal dative pronoun is Ihnen.' },
      { prompt: 'Wir gratulieren ___ Freundinnen herzlich zum Erfolg.', options: ['unseren', 'unsere', 'unserer'], answerIndex: 0, explanationFr: 'gratulieren + Dativ Plural → unseren Freundinnen.', explanationEn: 'Dative plural takes -en: unseren.' },
      { prompt: 'Der rote Schal steht ___ wirklich gut, Jonas!', options: ['dir', 'dich', 'du'], answerIndex: 0, explanationFr: 'stehen (aller bien à qqn) + Dativ → dir.', explanationEn: 'stehen (to suit) takes dative: dir.' },
      { prompt: 'Ich habe ___ neuen Nachbarin beim Umzug geholfen.', options: ['meiner', 'meine', 'meinem'], answerIndex: 0, explanationFr: 'helfen + Dativ féminin (die Nachbarin) → meiner Nachbarin.', explanationEn: 'helfen takes dative; feminine takes -er.' },
      { prompt: 'Paul schenkt ___ eine schöne Uhr.', options: ['seiner Schwester', 'seine Schwester', 'seinen Schwester'], answerIndex: 0, explanationFr: 'schenken (Wem?) + Dativ féminin → seiner Schwester.', explanationEn: 'Recipient takes dative: seiner Schwester.' },
    ],
  },
  {
    id: 9,
    code: 'a2p_m9',
    phase: 'A2.2',
    duration: '5–6 Std.',
    titleDe: 'Wetter, Umwelt und indirekte Fragen',
    titleFr: 'Météo, environnement et questions indirectes',
    titleEn: 'Weather, Environment & Indirect Questions',
    chapters: [
      'Lektion 1: Wetterbericht, Jahreszeiten & Umweltalltag (Pfand, Mülltrennung)',
      'Lektion 2: Indirekte Fragen mit ob und W-Fragewörtern',
      'Lektion 3: Konjunktionaladverbien deshalb & trotzdem (Position 1 + Verb Pos. 2)',
    ],
    objectivesList: [
      'Ich kann Wetterberichte verstehen und über Umweltgewohnheiten (Mülltrennung, Pfand) sprechen.',
      'Ich kann höfliche indirekte Fragen mit „ob“ (Ja/Nein) und „wann/wo/wie“ formulieren.',
      'Ich kann Ursache-Folge mit „deshalb“ und Gegensatz mit „trotzdem“ korrekt bauen.',
      'Ich kann an einer Auskunft höflich nach Öffnungszeiten und Verbindungen fragen.',
    ],
    objectiveFr:
      'Comprendre la météo et l’écologie quotidienne, poser des questions indirectes polies (ob / W-Wort) et utiliser deshalb/trotzdem.',
    objectiveEn:
      'Discuss weather and recycling, form polite indirect questions (ob / W-words), and connect ideas with deshalb & trotzdem.',
    objectiveDe:
      'Über Wetter und Umweltschutz sprechen, indirekte Fragen bilden sowie „deshalb“ und „trotzdem“ anwenden.',
    explanationDe:
      'In indirekten Fragen steht das konjugierte Verb ganz am Ende: „Wissen Sie, ob der Zug pünktlich ist?“ (Ja/Nein-Frage → ob) oder „Können Sie mir sagen, wann das Museum öffnet?“ (W-Frage → W-Wort). „deshalb“ (Folge) und „trotzdem“ (Gegensatz) sind Adverbien: Auf Position 1 folgt direkt das Verb auf Position 2.',
    explanationFr:
      'Pour poser une question polie indirecte (« Savez-vous si / quand… ») : utilisez « ob » pour une question fermée (oui/non) ou un mot en W (wann, wo, wie viel) pour une question ouverte, et envoyez le verbe conjugué à la FIN. Attention : après « deshalb » (c’est pourquoi) et « trotzdem » (malgré tout) en début de phrase, le verbe reste en position 2 !',
    grammarFocus: 'Indirekte Fragen (ob / W-Wort) & deshalb / trotzdem',
    grammarRule:
      'Können Sie mir sagen, wann der Bus fährt? · Ich weiß nicht, ob es regnet. · Es regnet. Trotzdem gehen wir raus.',
    examples: [
      {
        de: 'Wissen Sie zufällig, ob das Bürgeramt heute Nachmittag geöffnet hat?',
        fr: 'Savez-vous par hasard si le bureau des citoyens est ouvert cet après-midi ?',
        en: 'Do you happen to know whether the citizens’ office is open this afternoon?',
      },
      {
        de: 'Es war heute Morgen ziemlich kalt. Trotzdem sind wir mit dem Fahrrad gefahren.',
        fr: 'Il faisait assez froid ce matin. Malgré tout, nous y sommes allés à vélo.',
        en: 'It was quite cold this morning. Nevertheless, we rode our bikes.',
      },
      {
        de: 'Ich möchte die Umwelt schützen, deshalb trenne ich immer meinen Müll.',
        fr: 'Je veux protéger l’environnement, c’est pourquoi je trie toujours mes déchets.',
        en: 'I want to protect the environment, so I always sort my waste.',
      },
    ],
    keyVocab: [
      { de: 'die Wettervorhersage', fr: 'les prévisions météo', en: 'weather forecast' },
      { de: 'die Mülltrennung', fr: 'le tri des déchets', en: 'waste sorting' },
      { de: 'das Pfand', fr: 'la consigne (bouteille)', en: 'bottle deposit' },
      { de: 'trotzdem', fr: 'malgré tout / quand même', en: 'nevertheless' },
      { de: 'deshalb', fr: 'c’est pourquoi / donc', en: 'therefore' },
      { de: 'das Gewitter', fr: 'l’orage', en: 'thunderstorm' },
    ],
    grammarDeepDive: [
      {
        title: '1. Indirekte Fragen: ob vs. wenn vs. W-Wort',
        ruleFr:
          'Question Oui/Non → « ob » (Ich weiß nicht, ob er Zeit hat). Condition/Répétition → « wenn » (Wenn es regnet, bleibe ich zu Hause). Question ouverte → W-Wort (Sag mir, wo der Automat ist). Dans tous les cas : virgule + verbe à la FIN !',
        ruleEn:
          'Yes/no indirect question → ob (whether/if). Condition/when → wenn. Wh-question → W-word. Always put a comma and send the conjugated verb to the end.',
        achtung:
          'Le français utilise « si » pour les deux ! En allemand : « Je ne sais pas s’il vient » = « ob » (incertitude) ; « S’il vient, je suis content » = « wenn » (condition). Ne dites jamais *Ich weiß nicht, wenn er kommt* !',
        memoryTrick: 'Savoir/Demander si = ob · Condition si = wenn.',
        examples: [
          'Könnten Sie mir sagen, ob diese Straßenbahn zum Zentrum fährt?',
          'Ich bin nicht sicher, wie viel Pfand diese Flasche hat.',
          'Weißt du, wann das Gewitter anfängt?',
        ],
      },
      {
        title: '2. deshalb / trotzdem (Hauptsatz) vs. weil / obwohl (Nebensatz)',
        ruleFr:
          'Avec « deshalb » ou « trotzdem », le verbe est collé juste après le connecteur (Position 2) : « Es regnet, trotzdem gehe ich spazieren. »',
        ruleEn:
          'deshalb (therefore) and trotzdem (nevertheless) are adverbs in main clauses: the conjugated verb immediately follows them in Position 2.',
        achtung:
          'Beaucoup d’apprenants écrivent *deshalb ich gehe*. C’est faux ! Ordre obligatoire : deshalb + VERB + Subjekt.',
        memoryTrick: 'deshalb / trotzdem = aimant à verbe (Verb juste après !).',
        examples: [
          'Die Bahn hatte Verspätung, deshalb bin ich zu spät gekommen.',
          'Er hatte Kopfschmerzen, trotzdem hat er die Prüfung geschrieben.',
        ],
      },
    ],
    extraLessons: [
      {
        title: 'Lektion 1: Pfandflaschen & Mülltrennung im Alltag',
        text: 'In Deutschland bezahlt man für viele Plastikflaschen, Dosen und Glasflaschen 8 bis 25 Cent Pfand. Wenn man die leere Flasche am Automaten im Supermarkt zurückgibt, bekommt man einen Bon für die Kasse. Außerdem trennt man Papier, Bioabfall, Glas und Verpackungen in verschiedene Tonnen.',
        ttsScript:
          'In Deutschland bezahlt man für viele Plastikflaschen, Dosen und Glasflaschen acht bis fünfundzwanzig Cent Pfand. Wenn man die leere Flasche am Automaten im Supermarkt zurückgibt, bekommt man einen Bon für die Kasse. Außerdem trennt man Papier, Bioabfall, Glas und Verpackungen in verschiedene Tonnen.',
        questions: [
          { q: 'Wie viel Pfand zahlt man ungefähr für Flaschen?', a: 'Zwischen 8 und 25 Cent.' },
          { q: 'Wo gibt man die leeren Flaschen zurück?', a: 'Am Automaten im Supermarkt.' },
        ],
      },
      {
        title: 'Lektion 2: Auskunft am Bahnhof',
        text: 'Reisende: Entschuldigung, können Sie mir sagen, ob der Bus Nummer 12 auch sonntags fährt? Mitarbeiter: Ja, aber nur einmal pro Stunde. Reisende: Wissen Sie vielleicht auch, wo man die Fahrkarte kaufen kann? Mitarbeiter: Direkt beim Fahrer oder am blauen Automaten dort drüben.',
        ttsScript:
          'Entschuldigung, können Sie mir sagen, ob der Bus Nummer zwölf auch sonntags fährt? Ja, aber nur einmal pro Stunde. Wissen Sie vielleicht auch, wo man die Fahrkarte kaufen kann? Direkt beim Fahrer oder am blauen Automaten dort drüben.',
        questions: [
          { q: 'Wie oft fährt Bus 12 am Sonntag?', a: 'Einmal pro Stunde.' },
          { q: 'Wo kann man die Fahrkarte kaufen?', a: 'Beim Fahrer oder am blauen Automaten.' },
        ],
      },
    ],
    extraListening: [
      {
        title: 'Hören 1: Wettervorhersage für morgen',
        script:
          'Guten Abend zum Wetter: Morgen scheint im Süden endlich wieder die Sonne bei angenehmen zwanzig Grad. Im Norden bleibt es leider stark bewölkt, und am Nachmittag gibt es leichten Regen bei zwölf Grad.',
        questions: [
          { q: 'Wie warm wird es im Süden?', a: '20 Grad und sonnig.' },
          { q: 'Wann regnet es im Norden?', a: 'Am Nachmittag.' },
        ],
      },
      {
        title: 'Hören 2: Ausflug trotz Wolken',
        script:
          'Sabine: Laut Wetterbericht wird es heute Nachmittag kühl und windig. Wollen wir trotzdem an den Bodensee fahren? Paul: Klar! Wir nehmen einfach warme Jacken mit, deshalb ist das kein Problem.',
        questions: [
          { q: 'Wie soll das Wetter am Nachmittag werden?', a: 'Kühl und windig.' },
          { q: 'Was nehmen sie mit?', a: 'Warme Jacken.' },
        ],
      },
    ],
    readingTitle: 'Pfandflaschen in Deutschland',
    readingText:
      'In Deutschland bezahlt man für viele Plastik- und Glasflaschen 8 bis 25 Cent Pfand. Wenn man die leere Flasche im Supermarkt zurückgibt, bekommt man das Geld zurück.',
    readingQuestion: {
      prompt: 'Wo gibt man Pfandflaschen zurück?',
      options: ['Im Supermarkt', 'Bei der Polizei', 'In der Bank'],
      answerIndex: 0,
      explanationFr: '« im Supermarkt zurückgibt. »',
      explanationEn: 'At the supermarket.',
    },
    listeningPrompt:
      'Guten Abend zum Wetter: Morgen scheint im Süden die Sonne bei zwanzig Grad. Im Norden bleibt es leider wolkig und es gibt am Nachmittag leichten Regen.',
    listeningTranslationFr:
      'Bonsoir pour la météo : demain le soleil brillera au sud avec 20 degrés. Au nord, il restera malheureusement nuageux avec une pluie légère l’après-midi.',
    listeningQuestion: {
      prompt: 'Wie wird das Wetter morgen im Süden?',
      options: ['Sonnig und 20 Grad', 'Starker Schnee', 'Nur Regen'],
      answerIndex: 0,
      explanationFr: '« scheint im Süden die Sonne bei zwanzig Grad. »',
      explanationEn: 'Sunny and 20 degrees.',
    },
    writingTaskPrompt:
      'Schreiben Sie 4–5 Sätze über das Wetter heute und Ihre Umweltgewohnheiten im Alltag (nutzen Sie „deshalb“ und „trotzdem“).',
    writingModel: {
      format: 'Kurzer Sachtext A2 (ca. 45 Wörter)',
      prompt: 'Wetter & Umweltschutz im Alltag.',
      modelAnswer:
        'Heute regnet es in Berlin ziemlich stark. Trotzdem fahre ich mit dem Fahrrad zur Sprachschule, weil das gut für die Umwelt ist. Außerdem kaufe ich keine kleinen Plastikflaschen mehr, deshalb nehme ich immer meine eigene Trinkflasche mit.',
      checklist: [
        'Verb direkt nach „trotzdem“ und „deshalb“ (Position 2)',
        'Passender Umweltwortschatz',
        'Korrekte Groß-/Kleinschreibung bei Nomen',
      ],
    },
    speakingPrompt:
      'Fragen Sie an einer Information höflich nach drei Dingen mit „Können Sie mir sagen, ob / wann / wo …?“.',
    speakingRoleplay: {
      title: 'Rollenspiel: Am Informationsschalter',
      prompt: 'Sie sind neu in der Stadt und fragen nach dem Weg zum Recyclinghof, den Öffnungszeiten und ob man einen Ausweis braucht.',
      phrases: [
        'Entschuldigung, können Sie mir sagen, wo …?',
        'Wissen Sie zufällig, wann … öffnet?',
        'Könnten Sie mir noch sagen, ob …?',
      ],
      modelAnswer:
        'A: Entschuldigung, könnten Sie mir sagen, wo die nächste S-Bahn-Station ist? B: Gleich links nach der Ampel. A: Und wissen Sie zufällig, ob die Bahn heute auch nach 23 Uhr fährt? B: Ja, freitags fährt sie sogar die ganze Nacht.',
    },
    pronunciation: {
      topic: 'Vokallänge & Konsonantencluster in „trotzdem, deshalb, Umwelt“',
      tipFr:
        'Dans « trotzdem », le « tz » se prononce [ts] net. Dans « deshalb » le « h » est muet et sert juste à séparer les syllabes (des-halb).',
      tipEn:
        'Pronounce tz cleanly as [ts] in trotzdem, and make a clear syllable break in des·halb and Um·welt.',
      words: [
        'trotzdem [ˈtʁɔtsdeːm]',
        'deshalb [ˈdɛshalp]',
        'Umwelt [ˈʊmvɛlt]',
        'Pfandflasche [ˈpfantˌflaʃə]',
        'Gewitter [ɡəˈvɪtɐ]',
      ],
    },
    landeskunde: {
      title: 'Mülltrennung in Deutschland: Gelbe Tonne, Bio, Papier & Restmüll',
      text: 'In fast jedem Wohnhaus stehen vier verschiedene Tonnen: Blau (Papier/Karton), Gelb oder Gelber Sack (Verpackungen aus Plastik/Metall), Braun (Biomüll) und Grau/Schwarz (Restmüll). Altglas sortiert man nach Farben (Weiß, Grün, Braun) an öffentlichen Glascontainern.',
    },
    moduleQuiz: [
      { prompt: 'Ich weiß nicht, ___ er morgen Zeit für das Treffen hat.', options: ['ob', 'dass', 'wenn'], answerIndex: 0, explanationFr: 'Question fermée indirecte (incertitude oui/non) → ob.', explanationEn: 'Yes/no indirect question uses ob.' },
      { prompt: 'Ich habe Kopfschmerzen, ___ bleibe ich heute Abend zu Hause.', options: ['deshalb', 'trotzdem', 'weil'], answerIndex: 0, explanationFr: 'Conséquence logique + inversion (bleibe ich) → deshalb.', explanationEn: 'Cause → result with V2 inversion: deshalb.' },
      { prompt: 'Es ist sehr kalt. ___ gehen wir eine Stunde im Park joggen.', options: ['Trotzdem', 'Deshalb', 'Obwohl'], answerIndex: 0, explanationFr: 'Opposition + inversion (gehen wir) → Trotzdem.', explanationEn: 'Contrast with V2 inversion: Trotzdem.' },
      { prompt: 'Können Sie mir bitte sagen, ___ der nächste Zug abfährt?', options: ['wann', 'ob', 'deshalb'], answerIndex: 0, explanationFr: 'Demande d’heure précise → wann.', explanationEn: 'Time question uses wann.' },
      { prompt: 'Wissen Sie zufällig, wo hier der Pfandautomat ___?', options: ['steht', 'ist stehen', 'stehend'], answerIndex: 0, explanationFr: 'Dans une question indirecte, le verbe conjugué va à la fin : steht.', explanationEn: 'Indirect question sends conjugated verb to end.' },
      { prompt: 'Sie hat viel gelernt, ___ ist sie sicher durch die Prüfung gekommen.', options: ['deshalb', 'trotzdem', 'ob'], answerIndex: 0, explanationFr: 'Résultat positif attendu → deshalb.', explanationEn: 'Logical consequence uses deshalb.' },
    ],
  },
  {
    id: 10,
    code: 'a2p_m10',
    phase: 'A2.2',
    duration: '5–6 Std.',
    titleDe: 'Kultur, Freizeit und erste Relativsätze',
    titleFr: 'Culture, loisirs et premières relatives',
    titleEn: 'Culture, Free Time & Intro to Relative Clauses',
    chapters: [
      'Lektion 1: Kino, Theater, Ausstellung & Empfehlungen',
      'Lektion 2: Relativsätze im Nominativ und Akkusativ (der, die, das, den)',
      'Lektion 3: Erste Adjektivdeklination vor dem Nomen (der neue / ein neuer)',
    ],
    objectivesList: [
      'Ich kann über Filme, Konzerte, Ausstellungen und kulturelle Veranstaltungen sprechen.',
      'Ich kann Personen und Dinge durch einfache Relativsätze (Nominativ & Akkusativ) näher beschreiben.',
      'Ich wende grundlegende Adjektivendungen nach bestimmtem (der/die/das) und unbestimmtem Artikel (ein/eine) an.',
      'Ich kann Empfehlungen aussprechen und begründen.',
    ],
    objectiveFr:
      'Décrire un film, une ville ou une personne avec des propositions relatives simples et des adjectifs épithètes accordés.',
    objectiveEn:
      'Recommend movies, concerts, and places using nominative/accusative relative clauses and basic adjective endings.',
    objectiveDe:
      'Kulturelle Veranstaltungen empfehlen sowie einfache Relativsätze und Adjektivendungen sicher nutzen.',
    explanationDe:
      'Ein Relativsatz beginnt nach einem Komma mit dem Relativpronomen (der, die, das, den, Plural: die) und schickt das konjugierte Verb ans Ende. Geschlecht und Zahl kommen vom Nomen davor; der Kasus (Nominativ oder Akkusativ) hängt vom Verb im Relativsatz ab. Nach „ein/eine/einen“ zeigt das Adjektiv im Nominativ/Akkusativ das Geschlecht (ein guter Film, eine nette Idee, ein neues Buch, einen guten Film).',
    explanationFr:
      'La proposition relative suit une virgule et envoie le verbe à la fin. Le genre/nombre du pronom (der, die, das, die) dépend du nom qu’il remplace, mais son cas dépend de sa fonction DANS la relative : sujet → der/die/das ; COD masculin → den ! Pour l’adjectif devant le nom : après der/die/das → -e (sauf masc. Akk. den → -en) ; après ein/kein → -er (masc.), -e (fém.), -es (neutre), -en (masc. Akk.).',
    grammarFocus: 'Relativsätze (Nom. / Akk.) & Adjektivdeklination Grundlagen',
    grammarRule:
      'Das ist der Film, den ich sehen möchte. · Die Stadt, die wir besuchen, ist alt. · Wir suchen eine günstige Karte.',
    examples: [
      {
        de: 'Ich habe gestern einen spannenden Dokumentarfilm gesehen, der in Kamerun spielt.',
        fr: 'J’ai vu hier un documentaire passionnant qui se déroule au Cameroun.',
        en: 'Yesterday I saw an exciting documentary that takes place in Cameroon.',
      },
      {
        de: 'Die Ausstellung im Stadtmuseum, die wir besucht haben, war überraschend kostenlos.',
        fr: 'L’exposition au musée municipal que nous avons visitée était étonnamment gratuite.',
        en: 'The exhibition at the city museum that we visited was surprisingly free.',
      },
      {
        de: 'Das ist ein sehr interessantes Theaterstück für junge Leute.',
        fr: 'C’est une pièce de théâtre très intéressante pour les jeunes.',
        en: 'That is a very interesting play for young people.',
      },
    ],
    keyVocab: [
      { de: 'die Ausstellung (-en)', fr: 'l’exposition', en: 'exhibition' },
      { de: 'empfehlen', fr: 'recommander', en: 'to recommend' },
      { de: 'spannend', fr: 'captivant / passionnant', en: 'exciting' },
      { de: 'die Eintrittskarte (-n)', fr: 'le billet d’entrée', en: 'admission ticket' },
      { de: 'ausverkauft', fr: 'complet / à guichets fermés', en: 'sold out' },
      { de: 'der Regisseur / die Regisseurin', fr: 'le/la réalisateur(-trice)', en: 'film director' },
    ],
    grammarDeepDive: [
      {
        title: '1. Relativpronomen: der oder den?',
        ruleFr:
          'Posez la question sur le verbe de la relative : si le nom fait l’action (sujet) = der (masc.), die (fém.), das (neutre), die (pl.). Si le nom subit l’action (COD / Akkusativ) = seuls les masculins changent : den (der Film, den wir gesehen haben).',
        ruleEn:
          'Check the role inside the relative clause! Subject → der/die/das/die. Direct object → only masculine changes from der to den.',
        achtung:
          'En français on utilise « que » ou « qui » invariablement, alors qu’en allemand on ne met JAMAIS *was* après un nom concret (*der Film, was…* est faux → « der Film, den… »).',
        memoryTrick: 'Sujet = der · COD masculin (« ich sehe IHN ») = den !',
        examples: [
          'Der Schauspieler, der die Hauptrolle spielt, kommt aus Berlin. (Sujet)',
          'Der Schauspieler, den ich gestern getroffen habe, war sehr sympathisch. (COD)',
          'Das Konzert, das am Freitag stattfindet, ist leider ausverkauft.',
        ],
      },
      {
        title: '2. Adjektive nach der/die/das vs. ein/eine/einen',
        ruleFr:
          'Après der/die/das : presque toujours -e (der gute Film, die gute Idee, das gute Buch), SAUF au pluriel et à l’accusatif masculin → -en (den guten Film, die guten Filme). Après ein/kein au nominatif : ein guter Film (-er), eine gute Idee (-e), ein gutes Buch (-es). À l’accusatif masculin : einen guten Film (-en).',
        ruleEn:
          'After der/die/das: -e in singular (except masc. acc. den -en). After ein: masc. nom. -er, fem. -e, neut. -es, masc. acc. einen -en.',
        achtung:
          'Au neutre « ein » ne montre pas le -s de « das », donc c’est l’adjectif qui le porte : ein interessantes Buch !',
        memoryTrick: 'Si l’article ne montre pas le genre (ein masc./neutre), l’adjectif s’en charge (-er / -es).',
        examples: [
          'Wir kaufen heute ein neues Sofa.',
          'Sie liest einen langen Roman.',
          'Der rote Bus fährt ins Zentrum.',
        ],
      },
    ],
    extraLessons: [
      {
        title: 'Lektion 1: Internationales Stadtfest am Wochenende',
        text: 'Am Samstag findet ein großes internationales Straßenfest im Zentrum statt. Es gibt fünf Musikgruppen, die aus verschiedenen Ländern kommen, und leckeres Essen aus aller Welt. Der Eintritt in den Schlosspark ist frei, und ab 21 Uhr gibt es ein Open-Air-Kino, das besonders Familien empfehlenswert finden.',
        ttsScript:
          'Am Samstag findet ein großes internationales Straßenfest im Zentrum statt. Es gibt fünf Musikgruppen, die aus verschiedenen Ländern kommen, und leckeres Essen aus aller Welt. Der Eintritt in den Schlosspark ist frei, und ab einundzwanzig Uhr gibt es ein Open-Air-Kino, das besonders Familien empfehlenswert finden.',
        questions: [
          { q: 'Was gibt es auf dem Straßenfest?', a: 'Fünf internationale Musikgruppen, Essen aus aller Welt und ab 21 Uhr Open-Air-Kino.' },
          { q: 'Wie teuer ist der Eintritt?', a: 'Der Eintritt ist frei (kostenlos).' },
        ],
      },
      {
        title: 'Lektion 2: Filmtipp im Magazin',
        text: '„Der lange Weg“ ist ein ruhiger, aber sehr spannender Film, den eine junge Regisseurin aus Köln gedreht hat. Die Geschichte handelt von zwei Geschwistern, die zusammen eine alte Bäckerei eröffnen. Ein toller Film für alle, die gute Musik und echte Emotionen mögen.',
        ttsScript:
          'Der lange Weg ist ein ruhiger, aber sehr spannender Film, den eine junge Regisseurin aus Köln gedreht hat. Die Geschichte handelt von zwei Geschwistern, die zusammen eine alte Bäckerei eröffnen. Ein toller Film für alle, die gute Musik und echte Emotionen mögen.',
        questions: [
          { q: 'Wer hat den Film gedreht?', a: 'Eine junge Regisseurin aus Köln.' },
          { q: 'Worum geht es in dem Film?', a: 'Um zwei Geschwister, die zusammen eine alte Bäckerei eröffnen.' },
        ],
      },
    ],
    extraListening: [
      {
        title: 'Hören 1: Karten fürs Kino reservieren',
        script:
          'Freundin: Welchen Film möchtest du heute Abend sehen? Freund: Ich habe gehört, die neue Komödie um zwanzig Uhr ist sehr lustig. Sollen wir gleich zwei Karten online buchen? Freundin: Gute Idee! Aber bitte Plätze in der Mitte, die nicht zu nah an der Leinwand sind.',
        questions: [
          { q: 'Wann läuft die Komödie?', a: 'Um 20 Uhr.' },
          { q: 'Wo möchten sie sitzen?', a: 'In der Mitte, nicht zu nah an der Leinwand.' },
        ],
      },
      {
        title: 'Hören 2: Nach dem Konzert',
        script:
          'Hanna: Wie hat dir die Band gefallen, die wir gestern gehört haben? David: Die Sängerin, die aus Dakar kommt, hatte eine unglaubliche Stimme! Schade nur, dass das Konzert schon um zehn Uhr zu Ende war.',
        questions: [
          { q: 'Woher kommt die Sängerin?', a: 'Aus Dakar.' },
          { q: 'Was fand David schade?', a: 'Dass das Konzert schon um 22 Uhr zu Ende war.' },
        ],
      },
    ],
    readingTitle: 'Stadtfest am Wochenende',
    readingText:
      'Am Samstag findet ein internationales Straßenfest im Zentrum statt. Es gibt Musikgruppen, die aus vielen Ländern kommen, und Essen aus aller Welt.',
    readingQuestion: {
      prompt: 'Was gibt es auf dem Straßenfest?',
      options: ['Musikgruppen und internationales Essen', 'Nur klassische Oper', 'Ein Fußballturnier'],
      answerIndex: 0,
      explanationFr: '« Musikgruppen … und Essen aus aller Welt. »',
      explanationEn: 'Music bands and food from around the world.',
    },
    listeningPrompt:
      'Welchen Film möchtest du sehen? – Ich habe gehört, die neue Komödie um zwanzig Uhr ist sehr lustig. Sollen wir Karten für sie buchen?',
    listeningTranslationFr:
      'Quel film veux-tu voir ? – J’ai entendu dire que la nouvelle comédie de 20 h est très drôle. On réserve des places pour celle-là ?',
    listeningQuestion: {
      prompt: 'Wann läuft die Komödie?',
      options: ['Um 20 Uhr', 'Um 18 Uhr', 'Um 22 Uhr'],
      answerIndex: 0,
      explanationFr: '« die neue Komödie um zwanzig Uhr. »',
      explanationEn: 'At 20:00.',
    },
    writingTaskPrompt:
      'Empfehlen Sie einem Freund einen Film, ein Konzert oder eine Stadt (~45 Wörter) und nutzen Sie mindestens zwei Relativsätze.',
    writingModel: {
      format: 'Kulturempfehlung A2 (ca. 45 Wörter)',
      prompt: 'Einen Film oder eine Veranstaltung mit Relativsätzen empfehlen.',
      modelAnswer:
        'Hallo Clara, am Samstag habe ich einen großartigen Film gesehen, der „Soul Kitchen“ heißt. Die Geschichte, die in Hamburg spielt, ist sowohl lustig als auch sehr herzlich. Außerdem gibt es tolle Musik, die mir sofort gefallen hat. Du solltest ihn unbedingt anschauen!',
      checklist: [
        'Mindestens 2 Relativsätze mit Komma und Verb am Ende',
        'Richtige Kasuswahl (der/die/das/den)',
        'Klare Empfehlung mit Begründung',
      ],
    },
    speakingPrompt:
      'Sprechen Sie 1–2 Minuten über einen Film oder ein Buch, das Ihnen sehr gut gefallen hat.',
    speakingRoleplay: {
      title: 'Rollenspiel: Kinobesuch am Samstag',
      prompt: 'Sie und Ihr Freund möchten zusammen ins Kino oder Theater gehen. Vergleichen Sie zwei Möglichkeiten und buchen Sie Karten.',
      phrases: [
        'Welchen Film möchtest du sehen?',
        'Das ist ein Film, der in … spielt.',
        'Hast du die Kritik gelesen, die …?',
        'Buchen wir zwei günstige Karten!',
      ],
      modelAnswer:
        'A: Wollen wir am Samstagabend ins Kino gehen? B: Gern! Es läuft ein neuer Dokumentarfilm, der über Musiker in Berlin berichtet. A: Klingt spannend! Um wie viel Uhr beginnt er? B: Um 19:30 Uhr, und die Karten sind für Studierende günstiger.',
    },
    pronunciation: {
      topic: 'Vokalunterscheidung bei „der – den“ & Kommapause vor Relativsätzen',
      tipFr:
        'Marquez une légère pause à la virgule avant le pronom relatif et prononcez nettement le « -n » final dans « den » et « einen neuen ».',
      tipEn:
        'Pause briefly at the comma before the relative pronoun and articulate the final -n clearly in den and einen neuen.',
      words: [
        'der Film, den … [deːɐ̯ fɪlm | deːn]',
        'ein neues Buch [aɪ̯n ˈnɔʏ̯əs buːx]',
        'Ausstellung [ˈaʊ̯sʃtɛlʊŋ]',
        'empfehlen [ɛmˈpfeːlən]',
        'ausverkauft [ˈaʊ̯sfɛɐ̯ˌkaʊ̯ft]',
      ],
    },
    landeskunde: {
      title: 'Kulturermäßigungen & „Kino-Tag“ im deutschsprachigen Raum',
      text: 'Viele Museen, Theater und Kinos in Deutschland bieten Ermäßigungen für Studierende, Auszubildende und Senioren an (oft 20–50 % günstiger mit Ausweis). Zudem gibt es in fast allen Kinos einen „Kinotag“ (meist Dienstag oder Mittwoch) mit deutlich niedrigeren Eintrittspreisen.',
    },
    moduleQuiz: [
      { prompt: 'Das ist der Lehrer, ___ uns heute Deutsch unterrichtet.', options: ['der', 'den', 'das'], answerIndex: 0, explanationFr: 'der Lehrer (sujet de la relative, nominatif) → der.', explanationEn: 'Nominative masculine relative pronoun: der.' },
      { prompt: 'Ich habe ein ___ Fahrrad gekauft. (neu, das)', options: ['neues', 'neuer', 'neue'], answerIndex: 0, explanationFr: 'ein + neutre accusatif → ein neues.', explanationEn: 'Neuter after ein → -es.' },
      { prompt: 'Wie heißt der Film, ___ wir letzten Samstag gesehen haben?', options: ['den', 'der', 'dem'], answerIndex: 0, explanationFr: 'wir (sujet) haben gesehen + der Film (COD masculin) → den.', explanationEn: 'Masculine accusative relative pronoun: den.' },
      { prompt: 'Die Ausstellung, ___ morgen beginnt, zeigt moderne afrikanische Kunst.', options: ['die', 'der', 'das'], answerIndex: 0, explanationFr: 'die Ausstellung (féminin singulier, sujet) → die.', explanationEn: 'Feminine relative pronoun: die.' },
      { prompt: 'Mein Freund trägt heute einen ___ Anzug. (elegant, der)', options: ['eleganten', 'eleganter', 'elegante'], answerIndex: 0, explanationFr: 'Akkusativ masculin après einen → -en (einen eleganten).', explanationEn: 'Masculine accusative after einen takes -en.' },
      { prompt: 'Das ist ein wirklich ___ Café mit guter Musik. (gemütlich, das)', options: ['gemütliches', 'gemütlicher', 'gemütliche'], answerIndex: 0, explanationFr: 'ein + neutre nominatif → gemütliches.', explanationEn: 'Neuter after ein takes -es.' },
    ],
  },
  {
    id: 11,
    code: 'a2p_m11',
    phase: 'EXAM',
    duration: '5–6 Std.',
    titleDe: 'Prüfungstraining A2: Lesen und Hören',
    titleFr: 'Préparation Examen A2 : Lire & Écouter',
    titleEn: 'A2 Exam Training: Reading & Listening',
    chapters: [
      'Lektion 1: Lesen (Anzeigen, Schilder, E-Mails & Zeitungsnotizen)',
      'Lektion 2: Synonyme & Paraphrasen sicher erkennen',
      'Lektion 3: Hören (Durchsagen am Bahnhof, Mailbox & Ablenker-Fallen)',
    ],
    objectivesList: [
      'Ich kenne den genauen Aufbau von Lesen und Hören im Goethe-Zertifikat A2 und telc A2.',
      'Ich erkenne typische Paraphrasen (z. B. kostenfrei = gratis / ohne Bezahlung).',
      'Ich falle nicht auf typische Hörverstehen-Ablenker herein (Selbstkorrekturen, „eigentlich… aber“).',
      'Ich kann in 30 Minuten Lesen gezielt Schlüsselinformationen filtern.',
    ],
    objectiveFr:
      'Maîtriser les stratégies de lecture et d’écoute A2 en repérant les synonymes et en évitant les distracteurs typiques d’examen.',
    objectiveEn:
      'Master A2 reading and listening exam techniques by spotting paraphrases and avoiding common audio distractors.',
    objectiveDe:
      'Prüfungsstrategien für A2-Lesetexte und Hörverstehen trainieren und Ablenker sicher erkennen.',
    explanationDe:
      'In der A2-Prüfung stehen in den Antwortoptionen fast nie dieselben Wörter wie im Text, sondern Synonyme („preiswert“ = „nicht teuer“, „fällt aus“ = „findet nicht statt“, „erst ab 15 Uhr“ = „vormittags geschlossen“). Im Hörverstehen korrigieren Sprecher oft zuerst genannte Uhrzeiten oder Preise mit „Ach nein, warte, doch lieber…“.',
    explanationFr:
      'À l’examen A2, la bonne réponse reformule toujours le texte grâce à des synonymes ou des antonymes (« kostenfrei » = « man muss nichts bezahlen » ; « außer Haus » = « nicht im Büro » ; « ausgebucht » = « keine freien Plätze mehr »). À l’oral, méfiez-vous des phrases avec « eigentlich…, aber » ou des chiffres corrigés en fin de phrase !',
    grammarFocus: 'Prüfungsstrategien, Paraphrasen & Zahlen-Ablenker',
    grammarRule:
      'Wichtig: Erst die Frage + 3 Optionen lesen → dann im Text/Audio gezielt auf Synonyme und Korrekturen achten!',
    examples: [
      {
        de: 'Wir wollten uns eigentlich um 17 Uhr treffen, aber jetzt passt es leider erst um 18 Uhr.',
        fr: 'Nous voulions au départ nous voir à 17 h, mais finalement ça ne convient qu’à 18 h.',
        en: 'We originally wanted to meet at 5 p.m., but now 6 p.m. works.',
      },
      {
        de: 'Das Konzert findet bei starkem Regen nicht im Park, sondern in der Stadthalle statt.',
        fr: 'En cas de forte pluie, le concert n’a pas lieu au parc mais à la salle municipale.',
        en: 'In heavy rain, the concert moves from the park to the town hall.',
      },
      {
        de: 'Bis 14 Uhr ist die Ausstellung nur für angemeldete Schulklassen zugänglich.',
        fr: 'Jusqu’à 14 h, l’exposition n’est accessible qu’aux groupes scolaires inscrits.',
        en: 'Until 2 p.m., the exhibition is open only to registered school groups.',
      },
    ],
    keyVocab: [
      { de: 'stattfinden', fr: 'avoir lieu', en: 'to take place' },
      { de: 'ausfallen', fr: 'être annulé', en: 'to be cancelled' },
      { de: 'die Ermäßigung', fr: 'la réduction', en: 'discount' },
      { de: 'der Eintritt', fr: 'l’entrée', en: 'admission' },
      { de: 'kostenfrei / gratis', fr: 'gratuit', en: 'free of charge' },
      { de: 'angemeldet sein', fr: 'être inscrit', en: 'to be registered' },
    ],
    grammarDeepDive: [
      {
        title: '1. Die 10 wichtigsten Synonym-Paare im A2-Lesen',
        ruleFr:
          'gratis/umsonst = nichts bezahlen · geschlossen = nicht geöffnet · ausfallen = es gibt keinen Kurs/Zug · ab 18 Jahren = nur für Erwachsene · preiswert = günstig · ausgebucht = voll · Anmeldung erforderlich = man muss sich vorher melden · Werktags = Montag bis Freitag/Samstag (ohne Sonntag).',
        ruleEn:
          'Exam texts love paraphrases: gratis = pay nothing, ausfallen = cancelled, ab 18 Jahren = adults only, ausgebucht = no seats left, werktags = Mon–Sat.',
        achtung:
          'Faites très attention aux négations cachées : « nicht mehr », « erst ab », « nur noch », « bis auf Weiteres ».',
        memoryTrick: 'Ne cherchez pas le mot exact du questionnaire dans le texte — cherchez son synonyme !',
        examples: [
          'Text: „Kinder unter 6 Jahren zahlen nichts.“ → Frage: „Eintritt für kleine Kinder ist kostenlos.“',
          'Text: „Am Montag haben wir Ruhetag.“ → Frage: „Am Montag ist das Lokal geschlossen.“',
        ],
      },
      {
        title: '2. Die 3 klassischen Ablenker-Fallen im A2-Hören',
        ruleFr:
          '1) Selbstkorrektur („Kostet 12 Euro — oh Verzeihung, ab heute 15 Euro!“). 2) Plan vs. Realität („Ich wollte mit dem Bus fahren, nehme aber doch das Rad“). 3) Zeitfenster („Öffnungszeiten 9–18 Uhr, mittwochs nur bis 13 Uhr“).',
        ruleEn:
          'Watch for self-corrections, rejected alternatives ("I wanted X, but I’ll do Y"), and special weekday exceptions.',
        achtung:
          'En Hören Teil 1 & 4 (écouté 2 fois), notez d’abord les chiffres, puis vérifiez à la 2e écoute qu’aucune négation ne vient annuler le chiffre !',
        memoryTrick: 'Dans le doute entre deux infos entendues, la DERNIÈRE information confirmée est presque toujours la bonne.',
        examples: [
          '„Treffen wir uns um halb vier? – Da habe ich noch Kurs. Besser um vier!“ → Richtige Antwort: 16:00 Uhr.',
        ],
      },
    ],
    extraLessons: [
      {
        title: 'Lektion 1: Prüfungssimulation Lesen — Hausordnung & Schilder',
        text: 'Hinweis im Schwimmbad: „Liebe Gäste, unsere Cafeteria im Obergeschoss ist wegen Umbau bis zum 15. Mai geschlossen. Automaten mit kalten Getränken und kleinen Snacks finden Sie weiterhin im Eingangsbereich. Kinder unter 10 Jahren dürfen nur mit einer erwachsenen Begleitperson ins tiefe Becken.“',
        ttsScript:
          'Hinweis im Schwimmbad: Liebe Gäste, unsere Cafeteria im Obergeschoss ist wegen Umbau bis zum fünfzehnten Mai geschlossen. Automaten mit kalten Getränken und kleinen Snacks finden Sie weiterhin im Eingangsbereich. Kinder unter zehn Jahren dürfen nur mit einer erwachsenen Begleitperson ins tiefe Becken.',
        questions: [
          { q: 'Kann man momentan etwas zu trinken kaufen?', a: 'Ja, an den Automaten im Eingangsbereich.' },
          { q: 'Dürfen achtjährige Kinder allein ins tiefe Becken?', a: 'Nein, nur mit einer erwachsenen Begleitperson.' },
        ],
      },
      {
        title: 'Lektion 2: Anzeigen richtig zuordnen (Telc/Goethe)',
        text: 'Anzeige A: „Musikschule Klang — Klavier- und Gitarrenunterricht für Anfänger jeden Dienstagabend. Kostenlose Probestunde möglich!“ Anzeige B: „Second-Hand-Bücherladen Leselust — Kaufen und verkaufen Sie gebrauchte Romane und Lehrbücher. Mo–Sa 10–19 Uhr.“',
        ttsScript:
          'Anzeige A: Musikschule Klang — Klavier- und Gitarrenunterricht für Anfänger jeden Dienstagabend. Kostenlose Probestunde möglich! Anzeige B: Second-Hand-Bücherladen Leselust — Kaufen und verkaufen Sie gebrauchte Romane und Lehrbücher.',
        questions: [
          { q: 'Wo kann man ein Instrument ohne Risiko testen?', a: 'Bei der Musikschule Klang (kostenlose Probestunde).' },
          { q: 'Wann ist der Bücherladen geöffnet?', a: 'Montag bis Samstag von 10 bis 19 Uhr.' },
        ],
      },
    ],
    extraListening: [
      {
        title: 'Hören 1: Durchsage am Bahnhof',
        script:
          'Liebe Fahrgäste, bitte beachten Sie: Der Regionalzug um 14 Uhr 20 nach Mainz fällt heute leider wegen einer technischen Störung aus. Nehmen Sie bitte den nächsten Zug um 14 Uhr 50 von Gleis 3 — nicht wie gewohnt von Gleis 1!',
        questions: [
          { q: 'Wann fährt der nächste Zug nach Mainz?', a: 'Um 14:50 Uhr.' },
          { q: 'Von welchem Gleis fährt er heute ab?', a: 'Von Gleis 3 (nicht Gleis 1).' },
        ],
      },
      {
        title: 'Hören 2: Nachricht auf der Mailbox',
        script:
          'Hallo Frau Diallo, hier spricht die Zahnarztpraxis Dr. Weiß. Ihren Termin am Donnerstag um 10 Uhr müssen wir leider verschieben. Könnten Sie vielleicht am Freitag um 11 Uhr 30 oder schon um 9 Uhr kommen? Bitte rufen Sie uns bis Mittwoch zurück.',
        questions: [
          { q: 'Wann war der ursprüngliche Termin?', a: 'Am Donnerstag um 10 Uhr.' },
          { q: 'Bis wann soll Frau Diallo zurückrufen?', a: 'Bis Mittwoch.' },
        ],
      },
    ],
    readingTitle: 'Information für Besucher',
    readingText:
      'Am Sonntag ist das Stadtmuseum wegen einer Sonderveranstaltung bis 14 Uhr nur für angemeldete Gruppen geöffnet. Ab 14:30 Uhr haben alle Besucher freien Eintritt.',
    readingQuestion: {
      prompt: 'Wann können alle Besucher ohne Anmeldung ins Museum?',
      options: ['Ab 14:30 Uhr', 'Schon um 10 Uhr', 'Gar nicht am Sonntag'],
      answerIndex: 0,
      explanationFr: '« Ab 14:30 Uhr haben alle Besucher freien Eintritt. »',
      explanationEn: 'Starting at 14:30.',
    },
    listeningPrompt:
      'Liebe Fahrgäste, bitte beachten Sie: Der Regionalzug um 14 Uhr 20 nach Mainz fällt heute leider aus. Nehmen Sie bitte den nächsten Zug um 14 Uhr 50 von Gleis 3.',
    listeningTranslationFr:
      'Chers voyageurs, veuillez noter : le train régional de 14 h 20 pour Mayence est malheureusement supprimé aujourd’hui. Veuillez prendre le train suivant à 14 h 50 voie 3.',
    listeningQuestion: {
      prompt: 'Wann fährt der nächste Zug nach Mainz?',
      options: ['Um 14:50 Uhr', 'Um 14:20 Uhr', 'Um 15:20 Uhr'],
      answerIndex: 0,
      explanationFr: 'Le train de 14 h 20 est supprimé (« fällt aus »), le suivant part à 14 h 50.',
      explanationEn: 'The 14:20 train is cancelled; next one is 14:50.',
    },
    writingTaskPrompt:
      'Schreiben Sie eine eigene Prüfungsnotiz: Notieren Sie 5 wichtige A2-Synonyme mit jeweils einem kurzen Beispielsatz.',
    writingModel: {
      format: 'Lernstrategie & Synonym-Liste A2',
      prompt: '5 A2-Synonyme mit Beispielen festhalten.',
      modelAnswer:
        '1. kostenfrei = gratis (Der Eintritt ist gratis.) 2. ausfallen = nicht stattfinden (Der Deutschkurs fällt heute aus.) 3. preiswert = nicht teuer (Dieses Restaurant ist sehr preiswert.) 4. verschieben = auf einen anderen Tag legen (Wir verschieben den Termin.) 5. ausgebucht = keine Plätze frei (Das Hotel ist leider ausgebucht.)',
      checklist: [
        '5 echte Prüfungs-Synonympaare notiert',
        'Zu jedem Paar ein korrekter deutscher Satz',
      ],
    },
    speakingPrompt:
      'Spielen Sie eine kurze Änderungssituation: Ein Zug fällt aus oder ein Termin wird verschoben — reagieren Sie flexibel.',
    speakingRoleplay: {
      title: 'Rollenspiel: Termin kurzfristig ändern',
      prompt: 'Sie haben eine Durchsage gehört: Ihr Zug hat Verspätung. Rufen Sie Ihren Kollegen an und vereinbaren Sie eine neue Uhrzeit.',
      phrases: [
        'Mein Zug fällt leider aus!',
        'Ich nehme die nächste Verbindung um …',
        'Schaffen wir es stattdessen um …?',
        'Kein Problem, dann treffen wir uns …',
      ],
      modelAnswer:
        'A: Hallo Markus, mein Regionalzug um 14:20 Uhr fällt leider aus! Ich nehme jetzt den Zug um 14:50 Uhr. B: Oh je! Schaffen wir den Termin um 15:15 Uhr noch? A: Eher nicht, aber um 15:45 Uhr bin ich sicher am Bahnhof. B: Gut, dann warte ich dort im Café auf dich.',
    },
    pronunciation: {
      topic: 'Zahlen, Uhrzeiten & Gleisnummern im Hörverstehen (14:20 vs. 14:50)',
      tipFr:
        'En allemand, « vierzehn » vs « vierzig » ou « zwanzig » vs « fünfzig » se distinguent par la terminaison -zehn / -zig [-tsɪç]. Écoutez bien l’accent tonique au début !',
      tipEn:
        'Distinguish -zehn (13–19) from -zig (30–90) clearly, especially in train times like 14:20 vs. 14:50.',
      words: [
        'vierzehn Uhr zwanzig [ˈfɪʁtseːn uːɐ̯ ˈtsvantsɪç]',
        'vierzehn Uhr fünfzig [ˈfɪʁtseːn uːɐ̯ ˈfʏnftsɪç]',
        'Gleis drei [ɡlaɪ̯s dʁaɪ̯]',
        'Ermäßigung [ɛɐ̯ˈmɛːsɪɡʊŋ]',
        'ausfallen [ˈaʊ̯sfalən]',
      ],
    },
    landeskunde: {
      title: 'Goethe-Zertifikat A2 vs. telc Deutsch A2: Was muss man wissen?',
      text: 'Beim Goethe-Zertifikat A2 liegt die Bestehensgrenze bei insgesamt 60 % (mindestens 45/75 im schriftlichen und 15/25 im mündlichen Teil). Die Zeit ist knapp bemessen (je 30 Min. für Lesen, Hören und Schreiben), deshalb lohnt sich regelmäßiges Üben mit der Stoppuhr.',
    },
    moduleQuiz: [
      { prompt: '„Der Kurs fällt heute aus“ bedeutet:', options: ['Heute gibt es keinen Kurs', 'Der Kurs ist sehr gut', 'Der Kurs beginnt früher'], answerIndex: 0, explanationFr: 'ausfallen = être annulé.', explanationEn: 'ausfallen means to be cancelled.' },
      { prompt: '„Kostenfrei“ oder „gratis“ ist ein Synonym für:', options: ['umsonst / ohne Bezahlung', 'sehr teuer', 'nur am Montag'], answerIndex: 0, explanationFr: 'gratis = sans frais.', explanationEn: 'gratis means free of charge.' },
      { prompt: '„Das Hotel ist leider ausgebucht“ bedeutet:', options: ['Es gibt keine freien Zimmer mehr', 'Das Hotel kostet nichts', 'Das Hotel öffnet bald'], answerIndex: 0, explanationFr: 'ausgebucht = complet (plus de place).', explanationEn: 'ausgebucht means fully booked.' },
      { prompt: 'Im Text steht: „Öffnungszeiten werktags 9–18 Uhr.“ Wann ist geschlossen?', options: ['Am Sonntag', 'Am Mittwoch', 'Am Freitag'], answerIndex: 0, explanationFr: 'Werktags = jours ouvrables (lundi à samedi), donc fermé le dimanche.', explanationEn: 'werktags excludes Sundays.' },
      { prompt: 'Im Hörtext: „Der Arzttermin ist eigentlich um 10, aber heute erst um 10:30.“ Wann ist der Termin?', options: ['Um 10:30 Uhr', 'Um 10:00 Uhr', 'Um 11:30 Uhr'], answerIndex: 0, explanationFr: 'La correction finale (« aber heute erst um 10:30 ») donne la vraie heure.', explanationEn: 'The correction sets the actual time at 10:30.' },
      { prompt: '„Eine Anmeldung ist erforderlich“ bedeutet:', options: ['Man muss sich vorher registrieren', 'Jeder kann ohne Ticket rein', 'Der Kurs ist verboten'], answerIndex: 0, explanationFr: 'erforderlich = nécessaire / obligatoire.', explanationEn: 'erforderlich means required.' },
    ],
  },
  {
    id: 12,
    code: 'a2p_m12',
    phase: 'EXAM',
    duration: '5–6 Std.',
    titleDe: 'Prüfungstraining A2: Schreiben und Sprechen',
    titleFr: 'Préparation Examen A2 : Écrire & Parler',
    titleEn: 'A2 Exam Training: Writing & Speaking',
    chapters: [
      'Lektion 1: Schreiben Teil 1 (SMS an Freunde, 20–30 Wörter, alle 3 Leitpunkte)',
      'Lektion 2: Schreiben Teil 2 (Halbformelle/formelle E-Mail, Anrede & Gruß)',
      'Lektion 3: Sprechen Teil 1–3 (Fragen, über sich erzählen, gemeinsam etwas planen)',
    ],
    objectivesList: [
      'Ich kann in Schreiben Teil 1 und 2 alle 3 Leitpunkte vollständig, klar und im richtigen Register (du vs. Sie) abdecken.',
      'Ich kenne die passenden Anreden und Schlussformeln für informelle und formelle A2-Texte.',
      'Ich kann in Sprechen Teil 1 und 2 flüssig auf Alltagsthemen antworten.',
      'Ich kann in Sprechen Teil 3 zusammen mit einem Partner einen Termin oder Ausflug aktiv aushandeln.',
    ],
    objectiveFr:
      'Réussir les épreuves d’expression écrite (SMS + e-mail formel/semi-formel) et orale (questions, monologue, planifier à deux) du niveau A2.',
    objectiveEn:
      'Master both A2 writing tasks (SMS + email) and all 3 speaking parts including collaborative planning.',
    objectiveDe:
      'Beide A2-Schreibaufgaben sicher lösen und in allen 3 Teilen der mündlichen Prüfung überzeugen.',
    explanationDe:
      'In Schreiben Teil 1 (du-Form an Freunde) und Teil 2 (Sie-Form an Vorgesetzte, Lehrer oder Kundenservice) müssen ALLE drei Leitpunkte beantwortet werden! Für Sprechen Teil 3 („Gemeinsam etwas planen“) braucht man Vorschläge („Wollen wir…? / Wie wäre es mit…?“) und Reaktionen („Einverstanden! / Da kann ich leider nicht, weil…“).',
    explanationFr:
      'À l’écrit A2 (30 min), traitez impérativement les 3 points demandés ! Vérifiez le registre : SMS ami (Hallo Ben, … Liebe Grüße) vs e-mail formel (Sehr geehrte Frau König, … Mit freundlichen Grüßen). À l’oral partie 3 (planifier à deux), faites des propositions (« Wie wäre es am…? »), réagissez poliment et terminez par un accord clair (« Abgemacht! »).',
    grammarFocus: 'Register (du vs. Sie), Vorschläge & Prüfungs-Checkliste A2',
    grammarRule:
      'Wie wäre es mit Samstag um 15 Uhr? · Da kann ich leider nicht, weil … · Einverstanden, machen wir das so!',
    examples: [
      {
        de: 'Hallo Ben, ich verspäte mich leider um 20 Minuten, weil die S-Bahn gerade steht.',
        fr: 'Salut Ben, j’aurai malheureusement 20 minutes de retard car le RER est bloqué.',
        en: 'Hi Ben, I am unfortunately 20 minutes late because the S-Bahn just stopped.',
      },
      {
        de: 'Sehr geehrte Frau König, leider muss ich unseren Termin am Donnerstag aus Krankheitsgründen absagen.',
        fr: 'Chère Madame König, je dois malheureusement annuler notre rendez-vous de jeudi pour raison de maladie.',
        en: 'Dear Ms. König, unfortunately I have to cancel our Thursday appointment due to illness.',
      },
      {
        de: 'Wollen wir am Sonntag eine Radtour machen? – Super Idee, wann treffen wir uns?',
        fr: 'Veux-tu faire une balade à vélo dimanche ? – Super idée, quand se retrouve-t-on ?',
        en: 'Shall we go for a bike ride on Sunday? – Great idea, when shall we meet?',
      },
    ],
    keyVocab: [
      { de: 'abgemacht! / einverstanden!', fr: 'c’est entendu / d’accord !', en: 'agreed!' },
      { de: 'einen Vorschlag machen', fr: 'faire une proposition', en: 'to make a suggestion' },
      { de: 'verschieben', fr: 'reporter', en: 'to postpone' },
      { de: 'sich verspäten', fr: 'être en retard', en: 'to be late' },
      { de: 'die Anrede / der Gruß', fr: 'la formule d’appel / de salutation', en: 'salutation / sign-off' },
      { de: 'der Leitpunkt', fr: 'le point de consigne', en: 'prompt bullet point' },
    ],
    grammarDeepDive: [
      {
        title: '1. Register im Schreiben: Informell vs. Formell',
        ruleFr:
          'Ami(e) → Lieber Paul, / Liebe Anna, … Bis bald! / Liebe Grüße (du/dein). Professeur / Chef / Bureau → Sehr geehrter Herr … / Sehr geehrte Frau … … Mit freundlichen Grüßen (Sie/Ihr). Ne mélangez jamais « du » et « Sie » dans le même texte !',
        ruleEn:
          'Never mix du and Sie! Informal: Liebe/r + first name → Viele Grüße. Formal: Sehr geehrte/r + title/last name → Mit freundlichen Grüßen.',
        achtung:
          'Si l’e-mail s’adresse à « Frau König », après la virgule on commence la phrase suivante par une MINUSCULE en allemand : « Sehr geehrte Frau König, leider kann ich… » !',
        memoryTrick: 'Après la virgule de la salutation : toujours une minuscule (sauf „Ich“ si on le voulait, non — minuscule même pour „ich“!).',
        examples: [
          'Liebe Sarah, vielen Dank für deine Nachricht! Bis Samstag, dein Paul.',
          'Sehr geehrter Herr Weber, vielen Dank für Ihre E-Mail. Mit freundlichen Grüßen, Nelly Kamga',
        ],
      },
      {
        title: '2. Redemittel für Sprechen Teil 3 (Gemeinsam planen)',
        ruleFr:
          'Proposer : Wollen wir…? / Wie wäre es am…? / Wir könnten… Accepter : Super Idee! / Das passt mir gut. Refuser poliment : Da habe ich leider keine Zeit / Das gefällt mir nicht so gut, vielleicht lieber… Conclure : Einverstanden! / Abgemacht!',
        ruleEn:
          'Structure the negotiation clearly: propose time/place/activity → react to your partner → agree on a final plan together.',
        achtung:
          'À l’oral A2, ne faites pas un monologue dans la partie 3 ! Posez toujours des questions à votre partenaire : „Passt dir 10 Uhr?“ ou „Was meinst du?“.',
        memoryTrick: '1 proposition + 1 question au partenaire à chaque tour de parole.',
        examples: [
          'Hast du am Samstagvormittag Zeit? – Nein, da arbeite ich. Wie wäre es um 15 Uhr?',
          'Sollen wir Getränke mitbringen oder dort etwas kaufen? – Kaufen wir sie zusammen!',
        ],
      },
    ],
    extraLessons: [
      {
        title: 'Lektion 1: Muster-SMS (Schreiben Teil 1)',
        text: 'Aufgabe: Sie treffen Ihren Freund Lukas um 18 Uhr im Café, aber Sie kommen 20 Minuten später. Schreiben Sie: 1) Warum? 2) Wann genau? 3) Was soll Lukas machen? Mustertext: „Hallo Lukas, es tut mir sehr leid, aber ich verspäte mich, weil meine Straßenbahn wegen eines Unfalls steht. Ich bin erst um 18:20 Uhr da. Bestell dir bitte schon einen Kaffee! Bis gleich, Kevin.“',
        ttsScript:
          'Hallo Lukas, es tut mir sehr leid, aber ich verspäte mich, weil meine Straßenbahn wegen eines Unfalls steht. Ich bin erst um achtzehn Uhr zwanzig da. Bestell dir bitte schon einen Kaffee! Bis gleich, Kevin.',
        questions: [
          { q: 'Sind alle 3 Leitpunkte beantwortet?', a: 'Ja: Grund (Unfall), neue Zeit (18:20 Uhr) und Bitte an Lukas (Kaffee bestellen).' },
          { q: 'Welches Register wird genutzt?', a: 'Informelle du-Form (Hallo Lukas, Bis gleich).' },
        ],
      },
      {
        title: 'Lektion 2: Beispiel-E-Mail A2 (Absage)',
        text: 'Liebe Frau König, vielen Dank für Ihre freundliche Einladung zum Sommerfest der Firma. Leider kann ich am Freitagabend nicht kommen, weil meine Schwester aus Kamerun zu Besuch kommt und ich sie vom Flughafen abhole. Ich wünsche Ihnen und allen Kolleginnen und Kollegen ein wunderbares Fest! Mit freundlichen Grüßen, Sarah Mbarga',
        ttsScript:
          'Liebe Frau König, vielen Dank für Ihre freundliche Einladung zum Sommerfest der Firma. Leider kann ich am Freitagabend nicht kommen, weil meine Schwester aus Kamerun zu Besuch kommt und ich sie vom Flughafen abhole. Ich wünsche Ihnen und allen Kolleginnen und Kollegen ein wunderbares Fest! Mit freundlichen Grüßen, Sarah Mbarga',
        questions: [
          { q: 'Warum sagt Sarah ab?', a: 'Ihre Schwester kommt aus Kamerun zu Besuch und sie holt sie ab.' },
          { q: 'Wie verabschiedet sich Sarah?', a: 'Mit freundlichen Grüßen.' },
        ],
      },
    ],
    extraListening: [
      {
        title: 'Hören 1: Geschenk für Anna besorgen',
        script:
          'Mia: Wann sollen wir das Geschenk für Anna kaufen? Tom: Am Samstag habe ich morgens Zeit. Sollen wir uns um zehn Uhr vor dem Kaufhaus treffen? Mia: Ja, super! Wollen wir ihr ein Kochbuch oder lieber Kinogutscheine schenken? Tom: Kinogutscheine sind toll, dann gehen wir bald zusammen!',
        questions: [
          { q: 'Wo treffen sich Mia und Tom am Samstag?', a: 'Um 10 Uhr vor dem Kaufhaus.' },
          { q: 'Was kaufen sie für Anna?', a: 'Kinogutscheine.' },
        ],
      },
      {
        title: 'Hören 2: Sprechen Teil 1 — Fragen über die Familie & Hobbys',
        script:
          'Prüferin: Guten Tag, Herr Ngo! Erzählen Sie bitte kurz: Was machen Sie gern am Wochenende und wie oft treiben Sie Sport? Herr Ngo: Am Wochenende koche ich gern mit Freunden aus meinem Kurs. Sport mache ich zweimal pro Woche, meistens spiele ich mittwochs und samstags Fußball.',
        questions: [
          { q: 'Was macht Herr Ngo gern am Wochenende?', a: 'Mit Freunden aus seinem Kurs kochen und Fußball spielen.' },
          { q: 'Wie oft treibt er Sport?', a: 'Zweimal pro Woche.' },
        ],
      },
    ],
    readingTitle: 'Beispiel-E-Mail A2 (Absage)',
    readingText:
      'Liebe Frau König, vielen Dank für Ihre Einladung zum Sommerfest. Leider kann ich am Freitag nicht kommen, weil meine Schwester zu Besuch kommt. Ich wünsche Ihnen ein schönes Fest! Viele Grüße, Sarah',
    readingQuestion: {
      prompt: 'Warum sagt Sarah ab?',
      options: ['Ihre Schwester kommt zu Besuch', 'Sie muss arbeiten', 'Sie ist verreist'],
      answerIndex: 0,
      explanationFr: '« weil meine Schwester zu Besuch kommt. »',
      explanationEn: 'Her sister is visiting.',
    },
    listeningPrompt:
      'Wann sollen wir das Geschenk für Anna kaufen? – Am Samstag habe ich morgens Zeit. Sollen wir uns um zehn Uhr vor dem Kaufhaus treffen? – Ja, super, bis Samstag!',
    listeningTranslationFr:
      'Quand devons-nous acheter le cadeau pour Anna ? – Samedi matin j’ai du temps. On se retrouve à dix heures devant le grand magasin ? – Oui super, à samedi !',
    listeningQuestion: {
      prompt: 'Wo treffen sich die beiden?',
      options: ['Vor dem Kaufhaus', 'Im Café', 'Bei Anna zu Hause'],
      answerIndex: 0,
      explanationFr: '« vor dem Kaufhaus treffen. »',
      explanationEn: 'In front of the department store.',
    },
    writingTaskPrompt:
      'Schreiben Sie eine E-Mail (~40 Wörter): Sie müssen einen Termin im Sprachbüro wegen einer Krankheit verschieben. Entschuldigen Sie sich, nennen Sie den Grund und schlagen Sie einen neuen Tag vor.',
    writingModel: {
      format: 'Goethe-Zertifikat A2 Schreiben Teil 2 (ca. 45 Wörter)',
      prompt: 'Formelle Terminverschiebung an Frau Becker im Sprachbüro.',
      modelAnswer:
        'Sehr geehrte Frau Becker, ich habe am Dienstag um 10 Uhr einen Termin bei Ihnen. Leider bin ich krank und habe Fieber, deshalb kann ich nicht kommen. Könnten wir den Termin auf nächsten Montag um 11 Uhr verschieben? Vielen Dank für Ihr Verständnis! Mit freundlichen Grüßen, Samuel Eto’o',
      checklist: [
        'Formelle Anrede (Sehr geehrte Frau Becker,)',
        'Entschuldigung + Grund (krank / Fieber)',
        'Konkreter Alternativtermin vorgeschlagen',
        'Formeller Gruß (Mit freundlichen Grüßen)',
      ],
    },
    speakingPrompt:
      'Planen Sie mit dem Gesprächspartner einen gemeinsamen Ausflug am Wochenende (Tag, Uhrzeit, Verkehrsmittel, Essen/Aktivitäten).',
    speakingRoleplay: {
      title: 'Rollenspiel: Goethe A2 Sprechen Teil 3 (Gemeinsam planen)',
      prompt: 'Sie möchten am Sonntag mit Ihrer Partnerin / Ihrem Partner einen Ausflug an einen See machen. Planen Sie alle Details gemeinsam.',
      phrases: [
        'Hast du am Sonntag Zeit?',
        'Wollen wir mit der S-Bahn oder mit dem Fahrrad fahren?',
        'Was sollen wir zu essen mitnehmen?',
        'Einverstanden! Dann treffen wir uns um …',
      ],
      modelAnswer:
        'A: Hallo! Hast du am Sonntag Lust auf einen Ausflug an den Wannsee? B: Super Idee! Wann sollen wir losfahren? A: Wie wäre es um 10 Uhr am Hauptbahnhof? Dann nehmen wir die S-Bahn. B: Um 10 Uhr passt mir gut! Soll ich belegte Brötchen und Wasser mitbringen? A: Gern, und ich bringe Obst und eine Decke mit. Abgemacht!',
    },
    pronunciation: {
      topic: 'Flüssige Satzmelodie in Fragen vs. Aussagen',
      tipFr:
        'Dans une question sans mot interrogatif (« Hast du Zeit? »), la voix MONTE à la fin ; dans une W-Frage (« Wann treffen wir uns? ») ou une affirmation (« Abgemacht! »), la voix DESCEND.',
      tipEn:
        'Raise your intonation at the end of yes/no questions (Hast du Zeit? ↑), and let it fall on W-questions (Wann treffen wir uns? ↓).',
      words: [
        'Hast du Zeit? ↑ [hast duː tsaɪ̯t]',
        'Wie wäre es am Samstag? ↑',
        'Wann treffen wir uns? ↓',
        'Einverstanden! [ˈaɪ̯nfɛɐ̯ˌʃtandn̩]',
        'Mit freundlichen Grüßen [mɪt ˈfʁɔʏ̯ntlɪçn̩ ˈɡʁyːsn̩]',
      ],
    },
    landeskunde: {
      title: 'Tipps für den Prüfungstag A2: Zeitmanagement & Höflichkeit',
      text: 'Bringen Sie zur offiziellen Prüfung unbedingt Ihren gültigen Reisepass oder Personalausweis mit. In der mündlichen Prüfung zählt nicht perfekte Fehlerfreiheit, sondern erfolgreiche Kommunikation: Sprechen Sie laut, hören Sie Ihrem Partner aktiv zu und helfen Sie sich gegenseitig weiter!',
    },
    moduleQuiz: [
      { prompt: 'Welcher Ausdruck passt zum gemeinsamen Planen?', options: ['Wie wäre es mit Samstag um 14 Uhr?', 'Mir gehört der Samstag.', 'Ich bin gestern gefahren.'], answerIndex: 0, explanationFr: '« Wie wäre es mit …? » propose une date/activité.', explanationEn: '"Wie wäre es mit…" makes a suggestion.' },
      { prompt: 'Wie reagiert man positiv auf einen Vorschlag?', options: ['Einverstanden, das machen wir!', 'Das gefällt nicht mich.', 'Trotzdem ich komme.'], answerIndex: 0, explanationFr: '« Einverstanden » = d’accord.', explanationEn: 'Einverstanden = agreed.' },
      { prompt: 'Welche Grußformel passt zu einer formellen E-Mail an Herrn Weber?', options: ['Mit freundlichen Grüßen', 'Bis morgen, Kuss', 'Tschüssi, dein Alex'], answerIndex: 0, explanationFr: 'Courrier formel avec « Sie » → Mit freundlichen Grüßen.', explanationEn: 'Formal emails close with Mit freundlichen Grüßen.' },
      { prompt: 'Nach „Sehr geehrte Frau Becker,“ beginnt das nächste Wort im Deutschen:', options: ['klein (z. B. leider …)', 'immer groß (außer Nomen)', 'mit einem Punkt'], answerIndex: 0, explanationFr: 'Après la virgule de salutation, on continue en minuscule (sauf les noms communs/Sie).', explanationEn: 'After the salutation comma, start the first word lowercase (unless a noun or Sie).' },
      { prompt: 'Wie sagt man einen Vorschlag höflich ab und macht einen Gegenvorschlag?', options: ['Da habe ich leider keine Zeit. Passt es dir am Sonntag?', 'Nein, ich komme nicht. Ende.', 'Ich will nie gehen.'], answerIndex: 0, explanationFr: 'Refus poli + proposition d’alternative.', explanationEn: 'Polite refusal plus alternative suggestion.' },
      { prompt: 'Was ist in Schreiben Teil 1 und 2 am wichtigsten für volle Punktzahl?', options: ['Alle 3 Leitpunkte klar beantworten', 'Einen 300-Wörter-Roman schreiben', 'Nur ein Wort schreiben'], answerIndex: 0, explanationFr: 'Ne pas répondre aux 3 points coûte beaucoup de points à l’examen.', explanationEn: 'Covering all 3 bullet points is mandatory for full credit.' },
    ],
  },
];

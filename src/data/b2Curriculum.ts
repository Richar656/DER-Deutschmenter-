export type B2Phase = 'B2.1' | 'B2.2' | 'EXAM';

export interface B2Question {
  prompt: string;
  options: string[];
  answerIndex: number;
  explanationFr: string;
  explanationEn: string;
}

export interface B2Example {
  de: string;
  fr: string;
  en: string;
}

export interface B2Module {
  id: number;
  code: string; // b2p_m1 .. b2p_m20 (max 16 chars for Firestore rules)
  phase: B2Phase;
  titleDe: string;
  titleFr: string;
  titleEn: string;
  chapters: string[];
  objectiveFr: string;
  objectiveEn: string;
  objectiveDe: string;
  explanationDe: string;
  explanationFr: string;
  grammarFocus: string;
  grammarRule: string;
  examples: B2Example[];
  keyVocab: Array<{ de: string; fr: string; en: string }>;
  readingTitle: string;
  readingText: string;
  readingQuestion: B2Question;
  listeningPrompt: string;
  listeningTranslationFr: string;
  listeningQuestion: B2Question;
  writingTaskPrompt: string;
  speakingPrompt: string;
  moduleQuiz: B2Question[];
}

export interface B2VocabCategory {
  id: number;
  nameDe: string;
  nameFr: string;
  nameEn: string;
  words: Array<{ de: string; fr: string; en: string; example: string }>;
}

export interface B2RedemittelGroup {
  id: string;
  titleFr: string;
  titleEn: string;
  titleDe: string;
  phrases: Array<{ de: string; fr: string; en: string }>;
}

export interface B2VerbEntry {
  de: string;
  fr: string;
  en: string;
  example: string;
}

export const B2_MODULES: B2Module[] = [
  {
    id: 1,
    code: 'b2p_m1',
    phase: 'B2.1',
    titleDe: 'Kommunikation und zwischenmenschliche Beziehungen',
    titleFr: 'Communication et relations interpersonnelles',
    titleEn: 'Communication & Interpersonal Relationships',
    chapters: [
      'Kommunikation im Alltag',
      'Konflikte und Konfliktlösung',
      'Missverständnisse vermeiden',
      'Beziehungen und Freundschaften',
      'Gefühle und Emotionen ausdrücken',
      'Meinung äußern und begründen',
      'Indirekte Kommunikation',
    ],
    objectiveFr:
      'Exprimer ses émotions avec nuance, désamorcer un malentendu et défendre son point de vue poliment.',
    objectiveEn:
      'Express emotions with nuance, resolve misunderstandings constructively, and justify opinions.',
    objectiveDe:
      'Gefühle differenziert ausdrücken, Missverständnisse klären und Meinungen sachlich begründen.',
    explanationDe:
      'Auf B2-Niveau reicht es nicht, nur „gut“ oder „schlecht“ zu sagen. Man nutzt Ich-Botschaften (Ich habe den Eindruck, dass …) und Konjunktiv II für höfliche Bitten, um Konflikte konstruktiv zu lösen.',
    explanationFr:
      'Au niveau B2, on évite les formulations abruptes. On privilégie les messages en « je » (Ich-Botschaften) et le Konjunktiv II (Könnten wir … / Es wäre mir wichtig, dass …) pour apaiser les tensions.',
    grammarFocus: 'Konjunktiv II für höfliche Kritik & Indirekte Rede (Konjunktiv I)',
    grammarRule:
      'Höfliche Bitte: „Wären Sie bereit, …?“ · Konfliktmeldung: „Ich hätte mir gewünscht, dass …“ · Indirekt: „Sie sagte, sie habe das anders gemeint.“',
    examples: [
      {
        de: 'Ich habe den Eindruck, dass wir aneinander vorbeigeredet haben.',
        fr: 'J’ai l’impression que nous ne nous sommes pas compris.',
        en: 'I have the impression that we talked past each other.',
      },
      {
        de: 'Könnten wir die Situation in Ruhe unter vier Augen besprechen?',
        fr: 'Pourrions-nous discuter de la situation calmement en privé ?',
        en: 'Could we discuss the situation calmly in private?',
      },
      {
        de: 'Es wäre mir wichtig, künftig Missverständnisse direkt anzusprechen.',
        fr: 'Il serait important pour moi d’aborder les malentendus directement à l’avenir.',
        en: 'It would be important to me to address misunderstandings directly in the future.',
      },
    ],
    keyVocab: [
      { de: 'das Missverständnis', fr: 'le malentendu', en: 'misunderstanding' },
      { de: 'die Auseinandersetzung', fr: 'la confrontation / dispute', en: 'conflict / dispute' },
      { de: 'rücksichtsvoll', fr: 'prévenant / respectueux', en: 'considerate' },
      { de: 'den Kompromiss schließen', fr: 'conclure un compromis', en: 'reach a compromise' },
    ],
    readingTitle: 'Konflikte im Team konstruktiv lösen',
    readingText:
      'In vielen Teams entstehen Konflikte nicht durch bösen Willen, sondern durch unklare Erwartungen. Wer Kritik mit Vorwürfen beginnt, löst meist eine Abwehrhaltung aus. Hilfreicher ist es, die eigene Wahrnehmung zu schildern und gemeinsam nach tragfähigen Lösungen zu suchen.',
    readingQuestion: {
      prompt: 'Warum entstehen laut Text häufig Konflikte in Teams?',
      options: [
        'Durch unklare Erwartungen',
        'Weil niemand arbeiten möchte',
        'Nur wegen zu niedriger Gehälter',
      ],
      answerIndex: 0,
      explanationFr: 'Le texte indique : „nicht durch bösen Willen, sondern durch unklare Erwartungen“.',
      explanationEn: 'The text states conflicts arise from unclear expectations.',
    },
    listeningPrompt:
      'Hallo Lukas, es tut mir leid, dass meine Nachricht gestern etwas knapp klang. Ich war unter Zeitdruck und wollte dich keinesfalls verletzen. Lass uns heute Nachmittag kurz telefonieren.',
    listeningTranslationFr:
      'Salut Lukas, je suis désolé(e) que mon message d’hier ait semblé un peu sec. J’étais pressé(e) par le temps et je ne voulais en aucun cas te blesser. Appelons-nous brièvement cet après-midi.',
    listeningQuestion: {
      prompt: 'Warum entschuldigt sich die Sprecherin?',
      options: [
        'Ihre Nachricht wirkte zu kurz/knapp.',
        'Sie hat den Termin komplett vergessen.',
        'Sie möchte nicht mehr telefonieren.',
      ],
      answerIndex: 0,
      explanationFr: 'Elle s’excuse parce que son message paraissait sec (« etwas knapp klang »).',
      explanationEn: 'She apologizes because her message sounded curt due to time pressure.',
    },
    writingTaskPrompt:
      'Schreiben Sie eine diplomatische E-Mail an einen Kollegen: Es gab ein Missverständnis bei einer Abgabefrist. Klären Sie die Lage höflich und schlagen Sie eine gemeinsame Lösung vor (ca. 140 Wörter).',
    speakingPrompt:
      'Wie gehen Sie mit Missverständnissen in Freundschaften oder im Beruf um? Nennen Sie konkrete Strategien.',
    moduleQuiz: [
      {
        prompt: 'Welche Formulierung drückt Kritik besonders höflich (B2) aus?',
        options: [
          'Ich fände es hilfreich, wenn wir vorab kurz sprechen könnten.',
          'Du machst das schon wieder komplett falsch.',
          'Das geht mich nichts an.',
        ],
        answerIndex: 0,
        explanationFr: 'Le Konjunktiv II (« fände », « könnten ») adoucit la remarque.',
        explanationEn: 'Konjunktiv II makes constructive feedback polite.',
      },
      {
        prompt: 'Ergänzen Sie: Wir müssen dieses Problem sachlich ___.',
        options: ['auseinandersetzen', 'klären', 'vermeiden'],
        answerIndex: 1,
        explanationFr: '« ein Problem klären » = clarifier / résoudre un problème.',
        explanationEn: '« ein Problem klären » means to clarify/resolve a problem.',
      },
    ],
  },
  {
    id: 2,
    code: 'b2p_m2',
    phase: 'B2.1',
    titleDe: 'Bildung, Ausbildung und Beruf',
    titleFr: 'Éducation, formation professionnelle et métier',
    titleEn: 'Education, Training & Career Paths',
    chapters: [
      'Das deutsche Bildungssystem',
      'Ausbildung und Studium',
      'Berufliche Weiterbildung',
      'Lernen und Lernmethoden',
      'Prüfungen und Leistungsdruck',
      'Karriere und berufliche Ziele',
      'Bewerbung und Vorstellungsgespräch',
    ],
    objectiveFr:
      'Comparer la formation duale et les études universitaires, parler de formation continue et réussir un entretien.',
    objectiveEn:
      'Compare dual vocational training and university studies, discuss lifelong learning, and prepare job interviews.',
    objectiveDe:
      'Duales System und Studium vergleichen, über Weiterbildung sprechen und Bewerbungsgespräche führen.',
    explanationDe:
      'Im deutschsprachigen Raum spielt die duale Ausbildung (Praxis im Betrieb + Berufsschule) neben dem Hochschulstudium eine zentrale Rolle. Lebenslanges Lernen („Weiterbildung“) sichert berufliche Perspektiven.',
    explanationFr:
      'En Allemagne, le système dual (alternance entreprise + école professionnelle) est très valorisé à côté des études universitaires. Le vocabulaire de la qualification et de la candidature est clé au B2.',
    grammarFocus: 'Zweiteilige Konnektoren (sowohl … als auch, weder … noch, zwar … aber)',
    grammarRule:
      '„Eine duale Ausbildung bietet sowohl Praxisnähe als auch ein eigenes Gehalt.“ · „Zwar ist ein Studium theoretischer, aber es eröffnet Forschungswege.“',
    examples: [
      {
        de: 'Viele junge Menschen entscheiden sich bewusst für eine praxisorientierte Ausbildung.',
        fr: 'Beaucoup de jeunes choisissent délibérément une formation orientée vers la pratique.',
        en: 'Many young people deliberately choose practice-oriented training.',
      },
      {
        de: 'Im Vorstellungsgespräch überzeugen Sie durch konkrete Beispiele Ihrer Fachkenntnisse.',
        fr: 'En entretien d’embauche, vous convainquez par des exemples concrets de vos compétences.',
        en: 'In an interview, you convince through concrete examples of your expertise.',
      },
    ],
    keyVocab: [
      { de: 'die Weiterbildung', fr: 'la formation continue', en: 'further training' },
      { de: 'der Leistungsdruck', fr: 'la pression de performance', en: 'pressure to perform' },
      { de: 'die Fachkenntnisse (Pl.)', fr: 'les connaissances spécialisées', en: 'specialist knowledge' },
      { de: 'das Vorstellungsgespräch', fr: 'l’entretien d’embauche', en: 'job interview' },
    ],
    readingTitle: 'Duale Ausbildung oder Studium?',
    readingText:
      'Wer in Deutschland beruflich durchstarten will, steht oft vor der Wahl zwischen Studium und dualer Ausbildung. Während das Studium wissenschaftliche Grundlagen vertieft, verbindet die Ausbildung theoretisches Wissen direkt mit betrieblicher Erfahrung. Zudem schließen viele Fachkräfte später ein berufsbegleitendes Studium an.',
    readingQuestion: {
      prompt: 'Was kennzeichnet laut Text eine duale Ausbildung?',
      options: [
        'Die direkte Verbindung von Theorie und betrieblicher Praxis',
        'Ausschließlich wissenschaftliche Forschung',
        'Sie dauert mindestens acht Jahre.',
      ],
      answerIndex: 0,
      explanationFr: 'Le texte souligne le lien entre théorie et expérience en entreprise.',
      explanationEn: 'The text highlights combining theoretical knowledge with company experience.',
    },
    listeningPrompt:
      'Guten Tag, vielen Dank für Ihre Einladung zum Gespräch. In den letzten drei Jahren habe ich als Projektassistent gearbeitet und möchte nun meine organisatorischen Stärken in Ihrem Team einbringen.',
    listeningTranslationFr:
      'Bonjour, merci pour votre invitation à l’entretien. Ces trois dernières années, j’ai travaillé comme assistant de projet et je souhaite maintenant apporter mes qualités d’organisation à votre équipe.',
    listeningQuestion: {
      prompt: 'Was möchte der Bewerber im neuen Job einbringen?',
      options: [
        'Seine organisatorischen Stärken',
        'Nur Sprachkenntnisse in Spanisch',
        'Er hat noch nie gearbeitet.',
      ],
      answerIndex: 0,
      explanationFr: 'Il mentionne « meine organisatorischen Stärken ».',
      explanationEn: 'He mentions bringing his organizational strengths to the team.',
    },
    writingTaskPrompt:
      'Schreiben Sie ein formelles Bewerbungsschreiben auf eine Praktikums- oder Ausbildungsstelle (ca. 150 Wörter). Nennen Sie Qualifikationen, Motivation und Verfügbarkeit.',
    speakingPrompt:
      'Vor- und Nachteile von Studium versus Berufsausbildung in Ihrem Heimatland.',
    moduleQuiz: [
      {
        prompt: 'Eine berufliche Qualifizierung bietet ___ Praxiserfahrung ___ Sicherheit.',
        options: ['sowohl … als auch', 'weder … als', 'obwohl … trotzdem'],
        answerIndex: 0,
        explanationFr: '« sowohl … als auch » relie deux aspects positifs.',
        explanationEn: '« sowohl … als auch » means "both … and".',
      },
      {
        prompt: 'Welches Wort passt zu starkem Stress vor Klausuren?',
        options: ['der Leistungsdruck', 'das Urlaubsgeld', 'die Kündigungsfrist'],
        answerIndex: 0,
        explanationFr: '« Leistungsdruck » = pression de résultat / performance.',
        explanationEn: '« Leistungsdruck » refers to performance pressure.',
      },
    ],
  },
  {
    id: 3,
    code: 'b2p_m3',
    phase: 'B2.1',
    titleDe: 'Arbeitswelt und Karriere',
    titleFr: 'Monde du travail et carrière',
    titleEn: 'World of Work & Career',
    chapters: [
      'Arbeitsbedingungen',
      'Homeoffice und mobiles Arbeiten',
      'Arbeitslosigkeit',
      'Arbeitsvertrag und Rechte',
      'Teamarbeit und Führung',
      'Work-Life-Balance',
      'Berufliche Herausforderungen',
    ],
    objectiveFr:
      'Discuter des conditions de travail, du télétravail, des droits contractuels et de l’équilibre vie pro/perso.',
    objectiveEn:
      'Discuss working conditions, remote work, employment contracts, and work-life balance.',
    objectiveDe:
      'Arbeitsbedingungen, Homeoffice, Vertragsrechte und Work-Life-Balance kompetent diskutieren.',
    explanationDe:
      'Themen der modernen Arbeitswelt gehören zu den häufigsten B2-Prüfungsthemen. Lernende argumentieren mit Konnektoren wie „einerseits … andererseits“ und modalen Einschränkungen.',
    explanationFr:
      'Le télétravail, les contrats et la conciliation vie privée/professionnelle sont des sujets phares de l’examen B2. Maîtrisez les expressions d’avantages et d’inconvénients.',
    grammarFocus: 'Konnektoren: einerseits … andererseits · während · wohingegen',
    grammarRule:
      '„Einerseits spart man Pendelzeit, andererseits erschwert Homeoffice manchmal die Abgrenzung zur Freizeit.“',
    examples: [
      {
        de: 'Vor der Unterschrift sollten Sie die Kündigungsfrist im Arbeitsvertrag prüfen.',
        fr: 'Avant de signer, vous devriez vérifier le délai de préavis dans le contrat de travail.',
        en: 'Before signing, you should check the notice period in the employment contract.',
      },
      {
        de: 'Eine gesunde Work-Life-Balance beugt langfristig Erschöpfung vor.',
        fr: 'Un bon équilibre vie pro/perso prévient l’épuisement à long terme.',
        en: 'A healthy work-life balance prevents burnout in the long term.',
      },
    ],
    keyVocab: [
      { de: 'das Arbeitsverhältnis', fr: 'la relation de travail', en: 'employment relationship' },
      { de: 'die Kündigungsfrist', fr: 'le délai de préavis', en: 'notice period' },
      { de: 'die Überstunden (Pl.)', fr: 'les heures supplémentaires', en: 'overtime hours' },
      { de: 'die Vereinbarkeit', fr: 'la conciliation / compatibilité', en: 'compatibility / balance' },
    ],
    readingTitle: 'Homeoffice – Fluch oder Segen?',
    readingText:
      'Immer mehr Unternehmen ermöglichen ihren Mitarbeitern, von zu Hause aus zu arbeiten. Beschäftigte sparen Zeit, da sie nicht täglich ins Büro fahren müssen, und können ihre Arbeitszeit flexibler gestalten. Allerdings fehlt vielen der direkte Kontakt zu Kollegen, und es fällt manchen schwer, Beruf und Privatleben klar zu trennen.',
    readingQuestion: {
      prompt: 'Welcher Vorteil wird im Text genannt?',
      options: [
        'Sie sparen Zeit beim Arbeitsweg.',
        'Die Arbeitnehmer verdienen automatisch mehr Geld.',
        'Alle Arbeitszeiten werden abgeschafft.',
      ],
      answerIndex: 0,
      explanationFr: 'Le texte précise : « Beschäftigte sparen Zeit, da sie nicht täglich ins Büro fahren müssen ».',
      explanationEn: 'Employees save commuting time.',
    },
    listeningPrompt:
      'Bei uns gilt das hybride Modell: Drei Tage arbeiten wir im Büro für gemeinsame Besprechungen, und zwei Tage kann jeder flexibel im Homeoffice bleiben.',
    listeningTranslationFr:
      'Chez nous s’applique le modèle hybride : trois jours au bureau pour les réunions d’équipe, et deux jours en télétravail flexible.',
    listeningQuestion: {
      prompt: 'Wie viele Tage pro Woche arbeitet das Team im Büro?',
      options: ['Drei Tage', 'Fünf Tage', 'Gar nicht'],
      answerIndex: 0,
      explanationFr: '« Drei Tage arbeiten wir im Büro ».',
      explanationEn: 'Three days in the office.',
    },
    writingTaskPrompt:
      'Verfassen Sie einen Forumsbeitrag zum Thema „Vier-Tage-Woche bei vollem Lohnausgleich“: Nennen Sie zwei Vorteile, zwei Risiken und Ihr persönliches Fazit (ca. 160 Wörter).',
    speakingPrompt:
      'Was macht für Sie gute Teamarbeit und einen fairen Führungsstil aus?',
    moduleQuiz: [
      {
        prompt: 'Im Homeoffice fehlt manchen Mitarbeitern ___.',
        options: [
          'der persönliche Austausch im Team',
          'jeder Internetzugang',
          'ein eigener Arbeitsvertrag',
        ],
        answerIndex: 0,
        explanationFr: 'L’isolement et le manque d’échange direct sont un point classique.',
        explanationEn: 'Lack of personal exchange with colleagues.',
      },
    ],
  },
  {
    id: 4,
    code: 'b2p_m4',
    phase: 'B2.1',
    titleDe: 'Gesundheit und Ernährung',
    titleFr: 'Santé et alimentation',
    titleEn: 'Health & Nutrition',
    chapters: [
      'Gesunde Lebensweise',
      'Ernährung und Essgewohnheiten',
      'Sport und Bewegung',
      'Stress und psychische Belastung',
      'Schlaf und Gesundheit',
      'Gesundheitsversorgung',
      'Prävention und Krankheiten',
    ],
    objectiveFr:
      'Parler de prévention, d’alimentation équilibrée, de gestion du stress et de santé mentale.',
    objectiveEn:
      'Discuss preventive healthcare, balanced nutrition, stress management, and mental well-being.',
    objectiveDe:
      'Über Prävention, ausgewogene Ernährung, Stressabbau und Schlafhygiene diskutieren.',
    explanationDe:
      'Gesundheitsprävention umfasst ausgewogene Ernährung, regelmäßige Bewegung, ausreichend Schlaf und einen bewussten Umgang mit psychischer Belastung. Achten Sie auf Verben mit Präpositionen wie „leiden unter + Dativ“ und „beitragen zu + Dativ“.',
    explanationFr:
      'La prévention englobe l’alimentation, le sport, le sommeil et la santé psychique. Maîtrisez les verbes clés : leiden unter + Dat. (souffrir de) et beitragen zu + Dat. (contribuer à).',
    grammarFocus: 'Verben mit Präpositionen (leiden unter, beitragen zu, warnen vor)',
    grammarRule:
      '„Viele Berufstätige leiden unter chronischem Stress.“ · „Ausreichend Schlaf trägt wesentlich zur Leistungsfähigkeit bei.“',
    examples: [
      {
        de: 'Regelmäßige Bewegung trägt nachweislich zur Vorbeugung von Herzkrankheiten bei.',
        fr: 'L’exercice régulier contribue de façon prouvée à prévenir les maladies cardiaques.',
        en: 'Regular exercise demonstrably contributes to preventing heart disease.',
      },
      {
        de: 'Ärzte warnen davor, Warnsignale wie dauerhafte Müdigkeit zu ignorieren.',
        fr: 'Les médecins mettent en garde contre le fait d’ignorer la fatigue chronique.',
        en: 'Doctors warn against ignoring warning signs such as persistent fatigue.',
      },
    ],
    keyVocab: [
      { de: 'die Gesundheitsvorsorge', fr: 'la médecine préventive', en: 'preventive healthcare' },
      { de: 'die Nährstoffe (Pl.)', fr: 'les nutriments', en: 'nutrients' },
      { de: 'die Belastung', fr: 'la charge / le stress', en: 'strain / burden' },
      { de: 'die Ausdauer', fr: 'l’endurance', en: 'endurance' },
    ],
    readingTitle: 'Schlaf als Schlüssel zur Regeneration',
    readingText:
      'Wer dauerhaft weniger als sechs Stunden schläft, riskiert Konzentrationsschwächen und ein geschwächtes Immunsystem. Ernährungswissenschaftler und Schlafmediziner empfehlen daher feste Schlafzeiten sowie einen Verzicht auf helles Bildschirmlicht am späten Abend.',
    readingQuestion: {
      prompt: 'Was empfehlen Fachleute laut Text?',
      options: [
        'Feste Schlafzeiten und weniger Bildschirmlicht am Abend',
        'Spätabends noch intensiv am Computer arbeiten',
        'Maximal fünf Stunden schlafen',
      ],
      answerIndex: 0,
      explanationFr: 'Ils recommandent des horaires réguliers et d’éviter les écrans tard le soir.',
      explanationEn: 'Experts recommend regular sleep times and avoiding bright screens late at night.',
    },
    listeningPrompt:
      'In unserer Betriebskantine bieten wir jetzt jeden Tag ein frisches Vollwertgericht an, damit die Mitarbeiter mittags nicht nur Fast Food essen.',
    listeningTranslationFr:
      'Dans notre cantine d’entreprise, nous proposons désormais chaque jour un plat complet frais afin que les employés ne mangent pas uniquement du fast-food le midi.',
    listeningQuestion: {
      prompt: 'Warum hat die Kantine das Angebot geändert?',
      options: [
        'Damit Mitarbeiter gesündere Alternativen zu Fast Food haben',
        'Weil Fast Food ab sofort gesetzlich verboten ist',
        'Um das Mittagessen abzuschaffen',
      ],
      answerIndex: 0,
      explanationFr: 'Pour proposer une alternative saine au fast-food.',
      explanationEn: 'To give employees healthier alternatives to fast food.',
    },
    writingTaskPrompt:
      'Nehmen Sie Stellung: „Sollte der Staat eine Sondersteuer auf stark zuckerhaltige Getränke einführen?“ (ca. 150 Wörter).',
    speakingPrompt:
      'Wie lässt sich trotz eines vollen Terminkalenders ein gesunder Lebensstil im Alltag umsetzen?',
    moduleQuiz: [
      {
        prompt: 'Sport trägt wesentlich ___ Gesundheit bei.',
        options: ['zur', 'auf die', 'über die'],
        answerIndex: 0,
        explanationFr: 'beitragen + zu + Dativ → zur (zu der) Gesundheit.',
        explanationEn: 'beitragen takes zu + Dative (zur Gesundheit).',
      },
    ],
  },
  {
    id: 5,
    code: 'b2p_m5',
    phase: 'B2.1',
    titleDe: 'Umwelt und Klimaschutz',
    titleFr: 'Environnement et protection du climat',
    titleEn: 'Environment & Climate Protection',
    chapters: [
      'Klimawandel',
      'Umweltverschmutzung',
      'Recycling und Mülltrennung',
      'Erneuerbare Energien',
      'Nachhaltiger Konsum',
      'Umweltschutz im Alltag',
      'Verantwortung für die Zukunft',
    ],
    objectiveFr:
      'Débattre des énergies renouvelables, de la consommation durable et de la responsabilité écologique.',
    objectiveEn:
      'Debate renewable energy, sustainable consumption, and environmental responsibility.',
    objectiveDe:
      'Über Energiewende, Müllvermeidung, nachhaltigen Konsum und Klimaverantwortung argumentieren.',
    explanationDe:
      'Beim Thema Umwelt werden Passivkonstruktionen (Vorgangspassiv: „Mehr Strom muss aus Windkraft gewonnen werden“) und Finalsätze („um Ressourcen zu schonen“) häufig verwendet.',
    explanationFr:
      'Pour parler d’écologie au B2, le passif (werden + Partizip II) et les propositions finales (um … zu / damit) permettent d’exprimer des mesures concrètes avec précision.',
    grammarFocus: 'Vorgangspassiv mit Modalverben & Finalsätze (um … zu / damit)',
    grammarRule:
      '„Verpackungsmüll muss deutlich reduziert werden, um die Meere zu schützen.“',
    examples: [
      {
        de: 'Der Ausbau erneuerbarer Energien wird weltweit vorangetrieben.',
        fr: 'Le développement des énergies renouvelables est accéléré dans le monde entier.',
        en: 'The expansion of renewable energies is being pushed forward worldwide.',
      },
      {
        de: 'Jeder Einzelne kann durch bewussten Konsum zur Nachhaltigkeit beitragen.',
        fr: 'Chacun peut contribuer à la durabilité par une consommation responsable.',
        en: 'Every individual can contribute to sustainability through conscious consumption.',
      },
    ],
    keyVocab: [
      { de: 'die Nachhaltigkeit', fr: 'la durabilité', en: 'sustainability' },
      { de: 'die Umweltbelastung', fr: 'la pollution environnementale', en: 'environmental impact' },
      { de: 'erneuerbare Energien', fr: 'les énergies renouvelables', en: 'renewable energy' },
      { de: 'die Artenvielfalt', fr: 'la biodiversité', en: 'biodiversity' },
    ],
    readingTitle: 'Nachhaltiger Konsum im Alltag',
    readingText:
      'Nachhaltigkeit beginnt oft bei kleinen Entscheidungen: Regionale Produkte verursachen kürzere Transportwege, und langlebige Geräte lassen sich reparieren statt sofort ersetzen. Dennoch betonen Umweltverbände, dass politische Rahmenbedingungen ebenso nötig sind wie individuelles Engagement.',
    readingQuestion: {
      prompt: 'Was betonen Umweltverbände laut Text?',
      options: [
        'Politischer Rahmen und individuelles Handeln sind beide nötig.',
        'Nur Privatpersonen tragen Verantwortung.',
        'Reparaturen lohnen sich nie.',
      ],
      answerIndex: 0,
      explanationFr: 'L’action politique et l’engagement individuel sont tous deux nécessaires.',
      explanationEn: 'Both political frameworks and individual commitment are necessary.',
    },
    listeningPrompt:
      'In unserer Stadt werden alte Elektrogeräte jetzt kostenlos abgeholt, damit wertvolle Rohstoffe recycelt werden können.',
    listeningTranslationFr:
      'Dans notre ville, les vieux appareils électriques sont désormais collectés gratuitement afin que des matières premières précieuses puissent être recyclées.',
    listeningQuestion: {
      prompt: 'Was ist das Ziel der kostenlosen Abholung?',
      options: [
        'Wertvolle Rohstoffe recyceln',
        'Die Geräte verbrennen',
        'Neue Gebühren einführen',
      ],
      answerIndex: 0,
      explanationFr: 'Afin de recycler des matières premières précieuses.',
      explanationEn: 'To recycle valuable raw materials.',
    },
    writingTaskPrompt:
      'Schreiben Sie einen Leserbrief zum Thema „Verpackungsfreies Einkaufen – realistisch oder zu teuer?“ (ca. 150 Wörter).',
    speakingPrompt:
      'Welche Maßnahmen zum Umweltschutz finden Sie im Alltag am wirksamsten?',
    moduleQuiz: [
      {
        prompt: 'Plastikverpackungen müssen konsequent ___ werden.',
        options: ['reduziert', 'reduzieren', 'reduzierte'],
        answerIndex: 0,
        explanationFr: 'Passiv mit Modalverb : müssen + Partizip II + werden.',
        explanationEn: 'Passive with modal verb uses Partizip II + werden.',
      },
    ],
  },
  {
    id: 6,
    code: 'b2p_m6',
    phase: 'B2.1',
    titleDe: 'Medien und Technologie',
    titleFr: 'Médias et technologie',
    titleEn: 'Media & Technology',
    chapters: [
      'Soziale Netzwerke',
      'Digitalisierung',
      'Künstliche Intelligenz',
      'Datenschutz und Privatsphäre',
      'Online-Kommunikation',
      'Chancen und Risiken des Internets',
      'Medienkompetenz',
    ],
    objectiveFr:
      'Analyser les réseaux sociaux, l’intelligence artificielle, la protection des données et la désinformation.',
    objectiveEn:
      'Analyze social networks, AI, data privacy, and digital media literacy.',
    objectiveDe:
      'Digitalisierung, KI, Datenschutz und Medienkompetenz kritisch reflektieren.',
    explanationDe:
      'Bei technologischen Themen nutzt man Partizipien und Konzessivsätze (obwohl, trotzdem, dennoch), um Chancen gegen Risiken wie Datenschutzprobleme oder Desinformation abzuwägen.',
    explanationFr:
      'Pour analyser le numérique et l’IA, combinez le lexique de la sécurité des données (Datenschutz) avec des phrases concessives (obwohl / dennoch) pour nuancer votre propos.',
    grammarFocus: 'Konzessivsätze (obwohl, trotzdem, dennoch) & Nominalisierung',
    grammarRule:
      '„Obwohl KI viele Abläufe erleichtert, bleibt die Kontrolle durch Menschen unerlässlich.“ · „Trotz schneller Verbreitung müssen Quellen geprüft werden.“',
    examples: [
      {
        de: 'Medienkompetenz bedeutet, seriöse Informationen von Desinformation zu unterscheiden.',
        fr: 'L’éducation aux médias signifie distinguer les infos fiables de la désinformation.',
        en: 'Media literacy means distinguishing reliable information from disinformation.',
      },
      {
        de: 'Angesichts wachsender Datenmengen gewinnt Datenschutz stark an Bedeutung.',
        fr: 'Face au volume croissant de données, leur protection prend une importance majeure.',
        en: 'In view of growing data volumes, data protection is gaining major importance.',
      },
    ],
    keyVocab: [
      { de: 'die Berichterstattung', fr: 'la couverture médiatique', en: 'media reporting' },
      { de: 'der Datenschutz', fr: 'la protection des données', en: 'data privacy' },
      { de: 'die Desinformation', fr: 'la désinformation', en: 'disinformation' },
      { de: 'überprüfen', fr: 'vérifier', en: 'to verify' },
    ],
    readingTitle: 'Künstliche Intelligenz im Schulalltag',
    readingText:
      'KI-Systeme können Lernende beim Üben von Fremdsprachen unterstützen, indem sie sofortiges Feedback geben. Lehrkräfte weisen jedoch darauf hin, dass eigenes kritisches Denken und gründliche Quellenprüfung durch kein Tool ersetzt werden dürfen.',
    readingQuestion: {
      prompt: 'Worauf weisen Lehrkräfte im Text hin?',
      options: [
        'Kritisches Denken und Quellenprüfung bleiben unverzichtbar.',
        'Lehrkräfte werden nicht mehr benötigt.',
        'Fremdsprachen müssen nicht mehr geübt werden.',
      ],
      answerIndex: 0,
      explanationFr: 'Les enseignants soulignent que l’esprit critique reste irremplaçable.',
      explanationEn: 'Teachers emphasize that critical thinking and source checking remain indispensable.',
    },
    listeningPrompt:
      'Bevor Sie einen Beitrag in sozialen Netzwerken teilen, sollten Sie kurz nachsehen, wer der Urheber ist und ob andere seriöse Medien darüber berichten.',
    listeningTranslationFr:
      'Avant de partager une publication sur les réseaux sociaux, vérifiez brièvement qui en est l’auteur et si d’autres médias sérieux en parlent.',
    listeningQuestion: {
      prompt: 'Was rät der Sprecher vor dem Teilen eines Beitrags?',
      options: [
        'Urheber und weitere seriöse Quellen prüfen',
        'Sofort ohne Nachdenken weiterleiten',
        'Das Internet komplett ausschalten',
      ],
      answerIndex: 0,
      explanationFr: 'Vérifier l’auteur et recouper avec des médias fiables.',
      explanationEn: 'Verify the author and cross-check credible media.',
    },
    writingTaskPrompt:
      'Sollten soziale Medien für Jugendliche unter 16 Jahren stärker eingeschränkt werden? Präsentieren Sie zwei Vorteile, zwei Nachteile und Ihre eigene Meinung (ca. 160 Wörter).',
    speakingPrompt:
      'Wie schützt man seine Privatsphäre online, ohne auf die Vorteile moderner Technik zu verzichten?',
    moduleQuiz: [
      {
        prompt: '___ der Vorteile von KI bleiben Datenschutzfragen zentral.',
        options: ['Trotz', 'Obwohl', 'Weil'],
        answerIndex: 0,
        explanationFr: '« Trotz » + Genitiv (der Vorteile) ; « obwohl » demande un verbe conjugué.',
        explanationEn: '« Trotz » takes a noun phrase in the genitive.',
      },
    ],
  },
  {
    id: 7,
    code: 'b2p_m7',
    phase: 'B2.1',
    titleDe: 'Gesellschaft und Zusammenleben',
    titleFr: 'Société et vivre-ensemble',
    titleEn: 'Society & Living Together',
    chapters: [
      'Gesellschaftliche Veränderungen',
      'Generationenkonflikte',
      'Gleichberechtigung',
      'Integration und Migration',
      'Ehrenamtliches Engagement',
      'Soziale Verantwortung',
      'Armut und soziale Unterschiede',
    ],
    objectiveFr:
      'Aborder l’égalité, le bénévolat, le dialogue intergénérationnel et la cohésion sociale.',
    objectiveEn:
      'Discuss equality, volunteering, intergenerational dialogue, and social cohesion.',
    objectiveDe:
      'Über Gleichberechtigung, Ehrenamt, Generationendialog und gesellschaftlichen Zusammenhalt sprechen.',
    explanationDe:
      'In Diskussionen über Gesellschaft und Zusammenleben sind präzise Substantive (der Zusammenhalt, die Gleichstellung, das Ehrenamt) und Verben wie „sich einsetzen für + Akk.“ unverzichtbar.',
    explanationFr:
      'Les thèmes sociétaux exigent un vocabulaire précis sur l’engagement citoyen (das Ehrenamt) et la solidarité (der Zusammenhalt), souvent construits avec sich einsetzen für + Akk.',
    grammarFocus: 'Relativsätze mit Präpositionen (für die, mit denen, worüber)',
    grammarRule:
      '„Das Ehrenamt ist ein Bereich, in dem sich Menschen aller Generationen begegnen.“',
    examples: [
      {
        de: 'Viele Freiwillige setzen sich ehrenamtlich für benachteiligte Nachbarn ein.',
        fr: 'Beaucoup de bénévoles s’engagent volontairement pour des voisins défavorisés.',
        en: 'Many volunteers actively support disadvantaged neighbors.',
      },
      {
        de: 'Der Dialog zwischen Jung und Alt stärkt den gesellschaftlichen Zusammenhalt.',
        fr: 'Le dialogue entre jeunes et aînés renforce la cohésion sociale.',
        en: 'Dialogue between young and old strengthens social cohesion.',
      },
    ],
    keyVocab: [
      { de: 'der Zusammenhalt', fr: 'la cohésion', en: 'cohesion' },
      { de: 'das Ehrenamt', fr: 'le bénévolat', en: 'volunteering' },
      { de: 'die Gleichstellung', fr: 'l’égalité (des droits)', en: 'equality' },
      { de: 'sich einsetzen für', fr: 's’engager pour', en: 'to advocate for' },
    ],
    readingTitle: 'Mehrgenerationenhäuser als Brücke',
    readingText:
      'In Mehrgenerationenhäusern unterstützen Studierende Seniorinnen und Senioren im Alltag, während ältere Menschen Kinder betreuen oder ihre Lebenserfahrung teilen. Dieses Konzept fördert das gegenseitige Verständnis und wirkt der Einsamkeit entgegen.',
    readingQuestion: {
      prompt: 'Welches Ziel verfolgen Mehrgenerationenhäuser?',
      options: [
        'Gegenseitige Hilfe und weniger Einsamkeit',
        'Trennung der Altersgruppen',
        'Verbot von Nachbarschaftshilfe',
      ],
      answerIndex: 0,
      explanationFr: 'Ils favorisent l’entraide et luttent contre l’isolement.',
      explanationEn: 'They foster mutual understanding and reduce loneliness.',
    },
    listeningPrompt:
      'Seit zwei Jahren helfe ich samstags im Sprachcafé unseres Stadtteils. Dort lernen Zugewanderte und Einheimische bei einer Tasse Kaffee voneinander.',
    listeningTranslationFr:
      'Depuis deux ans, j’aide le samedi au café linguistique de notre quartier. Les nouveaux arrivants et les habitants y apprennent les uns des autres autour d’un café.',
    listeningQuestion: {
      prompt: 'Was passiert im Sprachcafé?',
      options: [
        'Zugewanderte und Einheimische tauschen sich aus',
        'Es werden nur Prüfungsgebühren bezahlt',
        'Niemand darf sprechen',
      ],
      answerIndex: 0,
      explanationFr: 'Les nouveaux arrivants et les habitants pratiquent ensemble.',
      explanationEn: 'Newcomers and locals exchange and learn from each other.',
    },
    writingTaskPrompt:
      'Sollte ehrenamtliches Engagement an Schulen oder Universitäten stärker gefördert werden? Schreiben Sie eine Stellungnahme (ca. 150 Wörter).',
    speakingPrompt:
      'Wie lässt sich Solidarität zwischen verschiedenen Generationen konkret verbessern?',
    moduleQuiz: [
      {
        prompt: 'Das ist ein soziales Projekt, ___ wir uns gern beteiligen.',
        options: ['an dem', 'an das', 'für dem'],
        answerIndex: 0,
        explanationFr: 'sich beteiligen an + Dativ → an dem Projekt.',
        explanationEn: 'sich beteiligen takes an + Dative (an dem).',
      },
    ],
  },
  {
    id: 8,
    code: 'b2p_m8',
    phase: 'B2.1',
    titleDe: 'Kultur, Kunst und Freizeit',
    titleFr: 'Culture, art et loisirs',
    titleEn: 'Culture, Art & Leisure',
    chapters: [
      'Kulturelle Unterschiede',
      'Traditionen und Bräuche',
      'Literatur und Kunst',
      'Musik und Film',
      'Reisen und Tourismus',
      'Freizeitgestaltung',
      'Interkulturelle Kommunikation',
    ],
    objectiveFr:
      'Présenter des pratiques culturelles, analyser un film ou un livre et comprendre les différences interculturelles.',
    objectiveEn:
      'Discuss cultural traditions, review films or books, and navigate intercultural differences.',
    objectiveDe:
      'Über kulturelle Vielfalt, Traditionen, Kunst und interkulturelle Begegnungen reflektieren.',
    explanationDe:
      'Interkulturelle Kompetenz bedeutet, eigene Gewohnheiten zu reflektieren und kulturelle Unterschiede ohne Vorurteile einzuordnen.',
    explanationFr:
      'La compétence interculturelle consiste à décrire les coutumes et œuvres culturelles tout en évitant les stéréotypes.',
    grammarFocus: 'Adjektivdeklination & Partizipialattribute (einfach)',
    grammarRule:
      '„Ein international gefeierter Film“ · „Die kulturelle Vielfalt prägt das Stadtleben.“',
    examples: [
      {
        de: 'Kulturelle Veranstaltungen bringen Menschen unterschiedlicher Herkunft ins Gespräch.',
        fr: 'Les événements culturels amènent des personnes d’origines diverses à dialoguer.',
        en: 'Cultural events bring people of diverse backgrounds into conversation.',
      },
      {
        de: 'Der Dokumentarfilm setzt sich kritisch mit modernen Reisegewohnheiten auseinander.',
        fr: 'Le documentaire examine de manière critique les habitudes de voyage modernes.',
        en: 'The documentary critically examines modern travel habits.',
      },
    ],
    keyVocab: [
      { de: 'das Kulturerbe', fr: 'le patrimoine culturel', en: 'cultural heritage' },
      { de: 'das Brauchtum', fr: 'les coutumes / traditions', en: 'customs / traditions' },
      { de: 'die Vielfalt', fr: 'la diversité', en: 'diversity' },
      { de: 'beeindrucken', fr: 'impressionner', en: 'to impress' },
    ],
    readingTitle: 'Kulturtourismus nachhaltig gestalten',
    readingText:
      'Viele historische Städte leiden unter Massentourismus, der Mietpreise steigen lässt und das Alltagsleben verändert. Sanfter Tourismus setzt stattdessen auf längere Aufenthalte, lokale Kulturangebote und respektvolle Begegnungen mit der Bevölkerung.',
    readingQuestion: {
      prompt: 'Worauf setzt sanfter Tourismus laut Text?',
      options: [
        'Längere Aufenthalte und lokale Kulturangebote',
        'Möglichst kurze Tagesausflüge mit großen Gruppen',
        'Höhere Mietpreise für Einheimische',
      ],
      answerIndex: 0,
      explanationFr: 'Le tourisme doux privilégie les séjours plus longs et la culture locale.',
      explanationEn: 'Gentle tourism emphasizes longer stays and local culture.',
    },
    listeningPrompt:
      'Das neue Stadtmuseum bietet jetzt am ersten Sonntag im Monat freien Eintritt für alle, sodass auch Familien mit kleinem Budget Kunst erleben können.',
    listeningTranslationFr:
      'Le nouveau musée municipal offre désormais l’entrée gratuite le premier dimanche du mois, afin que les familles au budget modeste puissent aussi profiter de l’art.',
    listeningQuestion: {
      prompt: 'Wann ist der Eintritt kostenlos?',
      options: [
        'Am ersten Sonntag im Monat',
        'Jeden Werktag morgens',
        'Nur für Touristen',
      ],
      answerIndex: 0,
      explanationFr: 'Le premier dimanche du mois.',
      explanationEn: 'On the first Sunday of the month.',
    },
    writingTaskPrompt:
      'Schreiben Sie eine Filmkritik oder Empfehlung für ein Kulturfest in Ihrer Region (ca. 140 Wörter).',
    speakingPrompt:
      'Welche Rolle spielen Musik, Literatur oder Museen für das Zusammenleben in einer Gesellschaft?',
    moduleQuiz: [
      {
        prompt: 'Museen bewahren das ___ einer Region.',
        options: ['Kulturerbe', 'Arbeitslosengeld', 'Mietrecht'],
        answerIndex: 0,
        explanationFr: '« das Kulturerbe » = le patrimoine culturel.',
        explanationEn: '« Kulturerbe » means cultural heritage.',
      },
    ],
  },
  {
    id: 9,
    code: 'b2p_m9',
    phase: 'B2.2',
    titleDe: 'Wohnen und Lebensqualität',
    titleFr: 'Logement et qualité de vie',
    titleEn: 'Housing & Quality of Life',
    chapters: [
      'Wohnungssuche',
      'Mietvertrag und Nebenkosten',
      'Stadtleben und Landleben',
      'Wohnungsprobleme',
      'Lebensqualität',
      'Nachhaltiges Wohnen',
    ],
    objectiveFr:
      'Comprendre un contrat de bail, comparer vie urbaine et rurale et rédiger une réclamation locative formelle.',
    objectiveEn:
      'Understand rental contracts, compare urban vs. rural living, and write formal housing complaints.',
    objectiveDe:
      'Mietverträge verstehen, Stadt- vs. Landleben abwägen und Mängelanzeigen sachlich verfassen.',
    explanationDe:
      'In Deutschland mieten die meisten Menschen ihre Wohnung. Begriffe wie Kaltmiete, Warmmiete, Kaution, Nebenkostenabrechnung und Mängelbeseitigung gehören zur B2-Alltagspraxis.',
    explanationFr:
      'En Allemagne, le vocabulaire locatif (Kaltmiete, Nebenkosten, Kaution) et les structures formelles de réclamation (Zustandspassiv + Fristsetzung) sont essentiels au niveau B2.2.',
    grammarFocus: 'Zustandspassiv (ist beschädigt, ist geregelt) & Fristsetzungen',
    grammarRule:
      '„Die Heizung ist seit Montag defekt.“ · „Im Mietvertrag ist eindeutig geregelt, wie hoch die Kaution ist.“',
    examples: [
      {
        de: 'Bitte teilen Sie mir mit, bis wann der Schaden im Bad behoben sein wird.',
        fr: 'Veuillez m’indiquer d’ici quand le dégât dans la salle de bains sera réparé.',
        en: 'Please let me know by when the damage in the bathroom will be repaired.',
      },
      {
        de: 'Viele Familien ziehen aufs Land, obwohl der Arbeitsweg dadurch länger wird.',
        fr: 'Beaucoup de familles déménagent à la campagne, bien que le trajet s’allonge.',
        en: 'Many families move to the countryside even though the commute becomes longer.',
      },
    ],
    keyVocab: [
      { de: 'die Nebenkosten (Pl.)', fr: 'les charges locatives', en: 'utility costs' },
      { de: 'der Wohnraum', fr: 'l’espace habitable / logement', en: 'housing space' },
      { de: 'die Lebensqualität', fr: 'la qualité de vie', en: 'quality of life' },
      { de: 'beheben', fr: 'réparer / remédier à', en: 'to fix / rectify' },
    ],
    readingTitle: 'Bezahlbarer Wohnraum in Großstädten',
    readingText:
      'In vielen deutschen Ballungsräumen übersteigt die Nachfrage nach bezahlbaren Wohnungen das Angebot deutlich. Stadtplaner setzen daher auf Genossenschaftswohnungen, Dachaufstockungen und eine bessere Anbindung des Umlands an den öffentlichen Nahverkehr.',
    readingQuestion: {
      prompt: 'Welche Lösung nennen Stadtplaner im Text?',
      options: [
        'Bessere Verkehrsanbindung des Umlands und Genossenschaften',
        'Verbot von öffentlichem Nahverkehr',
        'Abriss aller Wohnungen',
      ],
      answerIndex: 0,
      explanationFr: 'Les urbanistes misent sur les coopératives et de meilleurs transports.',
      explanationEn: 'Planners rely on housing cooperatives and better transit links.',
    },
    listeningPrompt:
      'Sehr geehrter Herr Weiß, in meiner Wohnung funktioniert die Heizung im Wohnzimmer nicht mehr. Da die Temperaturen nachts sinken, bitte ich um eine rasche Reparatur bis Freitag.',
    listeningTranslationFr:
      'Monsieur Weiß, dans mon appartement, le chauffage du salon ne fonctionne plus. Comme les températures baissent la nuit, je vous prie de prévoir une réparation rapide d’ici vendredi.',
    listeningQuestion: {
      prompt: 'Was verlangt die Mieterin?',
      options: [
        'Eine schnelle Reparatur der Heizung bis Freitag',
        'Eine neue Küche',
        'Sie möchte sofort ausziehen',
      ],
      answerIndex: 0,
      explanationFr: 'Une réparation du chauffage d’ici vendredi.',
      explanationEn: 'A prompt heating repair by Friday.',
    },
    writingTaskPrompt:
      'Schreiben Sie eine formelle Mängelanzeige an Ihre Hausverwaltung: Im Treppenhaus ist das Licht defekt und die Haustür schließt nicht richtig (ca. 150 Wörter).',
    speakingPrompt:
      'Stadt- oder Landleben – wo sehen Sie langfristig die höhere Lebensqualität?',
    moduleQuiz: [
      {
        prompt: 'Welcher Satz steht im Zustandspassiv?',
        options: [
          'Das Fenster ist bereits geschlossen.',
          'Das Fenster wird gerade geöffnet.',
          'Ich öffne das Fenster.',
        ],
        answerIndex: 0,
        explanationFr: 'sein + Partizip II = Zustandspassiv (état résultant).',
        explanationEn: 'sein + Partizip II forms the Zustandspassiv.',
      },
    ],
  },
  {
    id: 10,
    code: 'b2p_m10',
    phase: 'B2.2',
    titleDe: 'Wirtschaft und Finanzen',
    titleFr: 'Économie et finances',
    titleEn: 'Economy & Finance',
    chapters: [
      'Wirtschaft und Globalisierung',
      'Konsumverhalten',
      'Werbung und Marketing',
      'Inflation und Lebenshaltungskosten',
      'Sparen und Investieren',
      'Online-Shopping',
      'Verbraucherrechte',
    ],
    objectiveFr:
      'Analyser la consommation, l’inflation, les droits des consommateurs et la publicité.',
    objectiveEn:
      'Analyze consumer behavior, inflation, advertising ethics, and consumer protection rights.',
    objectiveDe:
      'Inflation, Kaufkraft, Werbung, Online-Shopping und Verbraucherrechte präzise erörtern.',
    explanationDe:
      'Wirtschaftliche Zusammenhänge erklärt man auf B2 mithilfe kausaler und konsekutiver Konnektoren (sodass, infolge, aufgrund) sowie genauer Verben wie „beeinträchtigen“, „gewährleisten“ und „berücksichtigen“.',
    explanationFr:
      'Les textes économiques exigent des liens de cause à effet (infolge + génitif, sodass) et des verbes précis comme beeinträchtigen (affecter) ou berücksichtigen (prendre en compte).',
    grammarFocus: 'Präpositionen mit Genitiv (aufgrund, infolge, mangels) & sodass',
    grammarRule:
      '„Infolge steigender Energiepreise sank die Kaufkraft vieler Haushalte, sodass sie mehr vergleichen.“',
    examples: [
      {
        de: 'Verbraucher haben beim Online-Kauf in der EU grundsätzlich ein 14-tägiges Widerrufsrecht.',
        fr: 'Lors d’achats en ligne dans l’UE, les consommateurs disposent en principe d’un droit de rétractation de 14 jours.',
        en: 'Online consumers in the EU generally have a 14-day right of withdrawal.',
      },
      {
        de: 'Steigende Lebenshaltungskosten beeinträchtigen vor allem Haushalte mit niedrigem Einkommen.',
        fr: 'La hausse du coût de la vie affecte surtout les ménages à faibles revenus.',
        en: 'Rising living costs particularly affect low-income households.',
      },
    ],
    keyVocab: [
      { de: 'die Kaufkraft', fr: 'le pouvoir d’achat', en: 'purchasing power' },
      { de: 'die Lebenshaltungskosten', fr: 'le coût de la vie', en: 'cost of living' },
      { de: 'das Widerrufsrecht', fr: 'le droit de rétractation', en: 'right of withdrawal' },
      { de: 'gewährleisten', fr: 'garantir / assurer', en: 'to guarantee' },
    ],
    readingTitle: 'Verbraucherschutz beim Online-Shopping',
    readingText:
      'Der Online-Handel spart Zeit, birgt jedoch Risiken wie versteckte Versandkosten oder irreführende Rabattaktionen. Verbraucherzentralen empfehlen, Geschäftsbedingungen zu prüfen und auf seriöse Gütesiegel zu achten, um böse Überraschungen zu vermeiden.',
    readingQuestion: {
      prompt: 'Wozu raten Verbraucherzentralen beim Online-Shopping?',
      options: [
        'Bedingungen prüfen und auf seriöse Gütesiegel achten',
        'Immer beim billigsten unbekannten Anbieter kaufen',
        'Nie Preise vergleichen',
      ],
      answerIndex: 0,
      explanationFr: 'Vérifier les conditions générales et les labels fiables.',
      explanationEn: 'Check terms and look for reputable trust seals.',
    },
    listeningPrompt:
      'Durch gezielte Preisvergleiche und ein monatliches Haushaltsbuch behalten viele junge Haushalte ihre Ausgaben trotz Inflation besser im Blick.',
    listeningTranslationFr:
      'Grâce à des comparatifs de prix ciblés et à un budget mensuel, beaucoup de jeunes ménages gardent une meilleure maîtrise de leurs dépenses malgré l’inflation.',
    listeningQuestion: {
      prompt: 'Was hilft jungen Haushalten bei steigenden Preisen?',
      options: [
        'Preisvergleiche und ein Haushaltsbuch',
        'Gar keine Ausgaben aufschreiben',
        'Nur Luxusprodukte kaufen',
      ],
      answerIndex: 0,
      explanationFr: 'Comparer les prix et tenir un budget mensuel.',
      explanationEn: 'Comparing prices and keeping a monthly budget.',
    },
    writingTaskPrompt:
      'Schreiben Sie eine Beschwerde-E-Mail an einen Online-Shop wegen doppelter Abbuchung und fehlender Lieferung (ca. 160 Wörter).',
    speakingPrompt:
      'Wie stark beeinflusst Werbung unsere täglichen Kaufentscheidungen?',
    moduleQuiz: [
      {
        prompt: '___ der hohen Inflation sparen viele Familien bei Freizeitausgaben.',
        options: ['Infolge', 'Trotzdem', 'Sodass'],
        answerIndex: 0,
        explanationFr: '« Infolge » + Genitiv exprime la conséquence d’une cause.',
        explanationEn: '« Infolge » + Genitive expresses "as a result of".',
      },
    ],
  },
  {
    id: 11,
    code: 'b2p_m11',
    phase: 'B2.2',
    titleDe: 'Pflege, Medizin und Gesundheitssystem',
    titleFr: 'Soins infirmiers, médecine et système de santé',
    titleEn: 'Care, Medicine & Healthcare System',
    chapters: [
      'Das Gesundheitssystem in Deutschland',
      'Krankenversicherung',
      'Pflegeberufe',
      'Altenpflege und Demenz',
      'Patientenrechte',
      'Medizinische Versorgung',
      'Kommunikation mit Patienten',
    ],
    objectiveFr:
      'Maîtriser le vocabulaire médical et infirmier (soins, assurance maladie, droits des patients et communication empathique).',
    objectiveEn:
      'Master healthcare system terminology, nursing professions, patient rights, and empathetic communication.',
    objectiveDe:
      'Über Krankenversicherung, Pflegeberufe, Patientenrechte und einfühlsame Patientenkommunikation sprechen.',
    explanationDe:
      'Für medizinische Fachkräfte und Lernende im Gesundheitswesen ist neben Fachbegriffen eine klare, respektvolle Kommunikation (Infinitivkonstruktionen „haben + zu“ / „sein + zu“) entscheidend.',
    explanationFr:
      'Module essentiel pour les carrières médicales et paramédicales en Allemagne : comprendre le système d’assurance (GKV/PKV), les droits des patients et rassurer avec tact.',
    grammarFocus: 'Modale Infinitive: haben + zu + Infinitiv & sein + zu + Infinitiv',
    grammarRule:
      '„Die Medikamente sind regelmäßig einzunehmen.“ (= müssen eingenommen werden) · „Das Pflegepersonal hat die Vitalwerte zu prüfen.“',
    examples: [
      {
        de: 'Patienten haben das Recht, über alle Behandlungsschritte verständlich informiert zu werden.',
        fr: 'Les patients ont le droit d’être informés de manière compréhensible sur chaque étape du traitement.',
        en: 'Patients have the right to be informed understandably about all treatment steps.',
      },
      {
        de: 'In der Altenpflege spielen Geduld und eine klare Sprache eine zentrale Rolle.',
        fr: 'Dans les soins aux personnes âgées, la patience et un langage clair jouent un rôle central.',
        en: 'In elderly care, patience and clear language play a central role.',
      },
    ],
    keyVocab: [
      { de: 'die Krankenversicherung', fr: 'l’assurance maladie', en: 'health insurance' },
      { de: 'die Pflegebedürftigkeit', fr: 'la dépendance / le besoin de soins', en: 'need for care' },
      { de: 'die Patientenrechte (Pl.)', fr: 'les droits des patients', en: 'patient rights' },
      { de: 'die Betreuung', fr: 'l’accompagnement / prise en charge', en: 'care / supervision' },
    ],
    readingTitle: 'Attraktivität von Pflegeberufen stärken',
    readingText:
      'Der demografische Wandel erhöht den Bedarf an qualifiziertem Pflegepersonal spürbar. Um den Beruf attraktiver zu machen, fordern Verbände verlässlichere Dienstpläne, faire Bezahlung und gezielte Entlastung bei administrativen Aufgaben.',
    readingQuestion: {
      prompt: 'Was fordern Pflegeverbände laut Text?',
      options: [
        'Verlässlichere Dienstpläne, faire Löhne und weniger Bürokratie',
        'Weniger Ausbildungen im Gesundheitsbereich',
        'Abschaffung von Ruhepausen',
      ],
      answerIndex: 0,
      explanationFr: 'Des plannings fiables, une rémunération juste et moins de tâches administratives.',
      explanationEn: 'Reliable shift schedules, fair pay, and reduced administrative burden.',
    },
    listeningPrompt:
      'Guten Tag, Herr Weber. Wir messen jetzt Ihren Blutdruck und besprechen anschließend in Ruhe Ihren neuen Medikationsplan.',
    listeningTranslationFr:
      'Bonjour Monsieur Weber. Nous allons maintenant mesurer votre tension artérielle, puis nous discuterons calmement de votre nouveau plan de médication.',
    listeningQuestion: {
      prompt: 'Was macht die Pflegekraft als Erstes?',
      options: [
        'Den Blutdruck messen',
        'Den Patienten sofort entlassen',
        'Ein Rezept zerreißen',
      ],
      answerIndex: 0,
      explanationFr: 'Elle mesure d’abord la tension artérielle (« Blutdruck messen »).',
      explanationEn: 'She measures blood pressure first.',
    },
    writingTaskPrompt:
      'Schreiben Sie einen kurzen Bericht über Herausforderungen im Pflegealltag und konkrete Lösungsansätze (ca. 160 Wörter).',
    speakingPrompt:
      'Wie gelingt eine vertrauensvolle Kommunikation zwischen Ärzten, Pflegekräften und Patienten?',
    moduleQuiz: [
      {
        prompt: '„Die Vorschriften sind einzuhalten“ bedeutet:',
        options: [
          'Die Vorschriften müssen eingehalten werden.',
          'Die Vorschriften dürfen ignoriert werden.',
          'Niemand kennt die Vorschriften.',
        ],
        answerIndex: 0,
        explanationFr: 'sein + zu + Infinitiv exprime ici une obligation passive (= müssen).',
        explanationEn: 'sein + zu + Infinitiv expresses passive necessity here.',
      },
    ],
  },
  {
    id: 12,
    code: 'b2p_m12',
    phase: 'B2.2',
    titleDe: 'Politik, Recht und Demokratie',
    titleFr: 'Politique, droit et démocratie',
    titleEn: 'Politics, Law & Democracy',
    chapters: [
      'Demokratie und Gesellschaft',
      'Grundrechte',
      'Meinungsfreiheit',
      'Gesetze und Vorschriften',
      'Wahlen und politische Beteiligung',
      'Bürgerpflichten',
    ],
    objectiveFr:
      'Comprendre les fondements démocratiques, les droits fondamentaux et la participation citoyenne.',
    objectiveEn:
      'Understand democratic institutions, fundamental rights, and civic participation.',
    objectiveDe:
      'Grundrechte, Meinungsfreiheit, Wahlen und demokratische Mitbestimmung präzise erörtern.',
    explanationDe:
      'Politische Texte verwenden häufig den Konjunktiv I für neutrale Zitate („Die Ministerin erklärte, das Gesetz trete im Juli in Kraft“) und Nomen-Verb-Verbindungen.',
    explanationFr:
      'Le discours politique et journalistique en allemand recourt systématiquement au Konjunktiv I (discours indirect neutre) et aux locutions verbales institutionnelles.',
    grammarFocus: 'Konjunktiv I (indirekte Rede) & Nomen-Verb-Verbindungen',
    grammarRule:
      '„Der Sprecher betonte, die Wahlbeteiligung sei gestiegen und man habe neue Maßnahmen beschlossen.“',
    examples: [
      {
        de: 'Die Meinungsfreiheit gehört zu den zentralen Grundrechten einer Demokratie.',
        fr: 'La liberté d’expression fait partie des droits fondamentaux centraux d’une démocratie.',
        en: 'Freedom of expression is one of the central fundamental rights of a democracy.',
      },
      {
        de: 'Politische Beteiligung endet nicht am Wahltag, sondern lebt vom Engagement vor Ort.',
        fr: 'La participation politique ne s’arrête pas le jour du scrutin, elle vit de l’engagement local.',
        en: 'Political participation does not end on election day; it thrives on local engagement.',
      },
    ],
    keyVocab: [
      { de: 'die Meinungsfreiheit', fr: 'la liberté d’expression', en: 'freedom of speech' },
      { de: 'die Gesetzgebung', fr: 'la législation', en: 'legislation' },
      { de: 'die Vorschriften (Pl.)', fr: 'les règlements / prescriptions', en: 'regulations' },
      { de: 'die Bürgerpflichten (Pl.)', fr: 'les devoirs civiques', en: 'civic duties' },
    ],
    readingTitle: 'Demokratische Teilhabe auf kommunaler Ebene',
    readingText:
      'Viele Bürgerinnen und Bürger erleben Demokratie am direktesten in ihrer eigenen Gemeinde: Bei Bürgerversammlungen oder Petitionen können Anliegen wie Radwege oder Spielplätze direkt eingebracht werden. Experten sehen darin ein wichtiges Mittel gegen Politikverdrossenheit.',
    readingQuestion: {
      prompt: 'Wozu trägt kommunale Beteiligung laut Experten bei?',
      options: [
        'Sie wirkt der Politikverdrossenheit entgegen.',
        'Sie verhindert jede Entscheidung.',
        'Sie ersetzt alle Gerichte.',
      ],
      answerIndex: 0,
      explanationFr: 'Elle lutte contre le désintérêt politique (« Politikverdrossenheit »).',
      explanationEn: 'It counters political disillusionment.',
    },
    listeningPrompt:
      'In der heutigen Nachrichtensendung heißt es, der Stadtrat habe gestern Abend über den neuen Haushalt abgestimmt und zusätzliche Mittel für Schulen bewilligt.',
    listeningTranslationFr:
      'Dans le journal d’aujourd’hui, on apprend que le conseil municipal a voté hier soir le nouveau budget et accordé des fonds supplémentaires pour les écoles.',
    listeningQuestion: {
      prompt: 'Welche grammatische Form nutzt die Meldung („habe abgestimmt“)?',
      options: ['Konjunktiv I (indirekte Rede)', 'Imperativ', 'Futur II'],
      answerIndex: 0,
      explanationFr: 'Les journaux allemands utilisent « habe + Partizip II » (Konjunktiv I).',
      explanationEn: 'News reports use Konjunktiv I (« habe abgestimmt ») for reported speech.',
    },
    writingTaskPrompt:
      'Sollte das Wahlalter in Kommunalwahlen auf 16 Jahre gesenkt werden? Begründen Sie Ihre Position (ca. 160 Wörter).',
    speakingPrompt:
      'Wie können junge Menschen stärker für demokratische Prozesse begeistert werden?',
    moduleQuiz: [
      {
        prompt: 'Die Zeugin sagte, sie ___ den Vorfall genau beobachtet.',
        options: ['habe', 'hätte werden', 'bist'],
        answerIndex: 0,
        explanationFr: 'Konjunktiv I de « haben » à la 3e personne du singulier : sie habe.',
        explanationEn: '3rd-person singular Konjunktiv I of haben is habe.',
      },
    ],
  },
  {
    id: 13,
    code: 'b2p_m13',
    phase: 'B2.2',
    titleDe: 'Reisen und internationale Beziehungen',
    titleFr: 'Voyages et relations internationales',
    titleEn: 'Travel & International Relations',
    chapters: [
      'Internationale Mobilität',
      'Leben im Ausland',
      'Kulturelle Anpassung',
      'Auswanderung und Integration',
      'Interkulturelle Missverständnisse',
      'Internationale Zusammenarbeit',
    ],
    objectiveFr:
      'Raconter une expérience d’expatriation, analyser l’adaptation culturelle et l’intégration.',
    objectiveEn:
      'Discuss international mobility, living abroad, cultural adaptation, and cooperation.',
    objectiveDe:
      'Über Auslandsaufenthalte, Integration, Kulturschock und internationale Kooperation sprechen.',
    explanationDe:
      'Beim Thema Auswanderung und Mobilität kombiniert man Vergangenheitserzählungen (Plusquamperfekt + nachdem) mit Reflexionen über kulturelle Anpassung und Offenheit.',
    explanationFr:
      'Aborder l’expatriation implique de maîtriser la chronologie au passé (Plusquamperfekt avec nachdem) et de décrire les phases d’adaptation culturelle.',
    grammarFocus: 'Plusquamperfekt & Temporalsätze (nachdem, bevor, sobald)',
    grammarRule:
      '„Nachdem sie alle Dokumente übersetzt hatte, beantragte sie ihr Visum.“',
    examples: [
      {
        de: 'Die kulturelle Anpassung im Ausland erfordert sowohl Geduld als auch Neugier.',
        fr: 'L’adaptation culturelle à l’étranger demande autant de patience que de curiosité.',
        en: 'Cultural adaptation abroad requires both patience and curiosity.',
      },
      {
        de: 'Internationale Zusammenarbeit an Universitäten beschleunigt wissenschaftliche Fortschritte.',
        fr: 'La coopération internationale dans les universités accélère les progrès scientifiques.',
        en: 'International cooperation at universities accelerates scientific progress.',
      },
    ],
    keyVocab: [
      { de: 'die Anpassung', fr: 'l’adaptation', en: 'adaptation' },
      { de: 'der Aufenthalt', fr: 'le séjour', en: 'stay / residence' },
      { de: 'die Einwanderung', fr: 'l’immigration', en: 'immigration' },
      { de: 'überwinden', fr: 'surmonter', en: 'to overcome' },
    ],
    readingTitle: 'Kulturschock als Lernchance',
    readingText:
      'Wer für Studium oder Beruf ins Ausland zieht, erlebt nach der ersten Begeisterung häufig eine Phase der Unsicherheit. Vertraute Abläufe fehlen und kleine Missverständnisse kosten Energie. Wer jedoch Kontakte knüpft und Fragen offen stellt, wächst langfristig an dieser Erfahrung.',
    readingQuestion: {
      prompt: 'Was hilft laut Text über die erste Unsicherheit im Ausland hinweg?',
      options: [
        'Kontakte knüpfen und offen Fragen stellen',
        'Sich komplett isolieren',
        'Sofort zurückreisen',
      ],
      answerIndex: 0,
      explanationFr: 'Nouer des contacts et poser des questions ouvertement.',
      explanationEn: 'Making contacts and openly asking questions.',
    },
    listeningPrompt:
      'Nachdem ich in Deutschland angekommen war, besuchte ich zuerst einen Intensivkurs, bevor ich mein Praktikum in München begann.',
    listeningTranslationFr:
      'Après être arrivé(e) en Allemagne, j’ai d’abord suivi un cours intensif avant de commencer mon stage à Munich.',
    listeningQuestion: {
      prompt: 'Was hat die Person zuerst nach der Ankunft gemacht?',
      options: [
        'Einen Intensivkurs besucht',
        'Direkt ein Unternehmen gegründet',
        'Das Praktikum beendet',
      ],
      answerIndex: 0,
      explanationFr: 'Le Plusquamperfekt marque l’action antérieure ; ensuite le cours intensif.',
      explanationEn: 'Attended an intensive course before starting the internship.',
    },
    writingTaskPrompt:
      'Schreiben Sie einen Erfahrungsbericht für ein Studentenmagazin: „Ein Semester im Ausland – Erwartungen vs. Realität“ (ca. 160 Wörter).',
    speakingPrompt:
      'Welche Vorbereitungen halten Sie vor einem längeren Aufenthalt in einem fremden Land für besonders wichtig?',
    moduleQuiz: [
      {
        prompt: 'Nachdem wir in Berlin gelandet ___, fuhren wir direkt ins Hotel.',
        options: ['waren', 'sind', 'hatten'],
        answerIndex: 0,
        explanationFr: 'landen forme son parfait avec sein → Plusquamperfekt : waren gelandet.',
        explanationEn: 'landen uses sein → Plusquamperfekt: waren gelandet.',
      },
    ],
  },
  {
    id: 14,
    code: 'b2p_m14',
    phase: 'B2.2',
    titleDe: 'Wissenschaft und Forschung',
    titleFr: 'Science et recherche',
    titleEn: 'Science & Research',
    chapters: [
      'Wissenschaftliche Entwicklungen',
      'Forschung und Innovation',
      'Medizinische Forschung',
      'Wissenschaftliche Erkenntnisse',
      'Chancen und Risiken neuer Technologien',
      'Zukunft der Wissenschaft',
    ],
    objectiveFr:
      'Résumer des découvertes scientifiques, formuler des hypothèses et évaluer les risques éthiques.',
    objectiveEn:
      'Summarize scientific findings, formulate hypotheses, and evaluate technological risks.',
    objectiveDe:
      'Forschungsergebnisse zusammenfassen, Vermutungen ausdrücken und technologische Chancen/Risiken abwägen.',
    explanationDe:
      'Wissenschaftliche Texte zeichnen sich durch Nominalstil, Partizipialattribute und subjektive Modalverben („Diese Methode dürfte vielversprechend sein“) aus.',
    explanationFr:
      'Le registre scientifique s’appuie sur le style nominal, les adjectifs participiaux et les verbes modaux de probabilité (dürfte = probablement, soll = selon des sources).',
    grammarFocus: 'Partizip I & II als Adjektiv · Subjektive Modalverben (dürfte / muss / soll)',
    grammarRule:
      '„Die veröffentlichte Studie zeigt beeindruckende Ergebnisse.“ · „Dieses Verfahren dürfte bald Standard sein.“',
    examples: [
      {
        de: 'Aktuelle Erkenntnisse legen nahe, dass frühzeitige Prävention viele Risiken senkt.',
        fr: 'Les connaissances actuelles suggèrent qu’une prévention précoce réduit de nombreux risques.',
        en: 'Current findings suggest that early prevention lowers many risks.',
      },
      {
        de: 'Wissenschaftlicher Fortschritt setzt transparente Methoden und Überprüfbarkeit voraus.',
        fr: 'Le progrès scientifique présuppose des méthodes transparentes et la vérifiabilité.',
        en: 'Scientific progress presupposes transparent methods and verifiability.',
      },
    ],
    keyVocab: [
      { de: 'die Erkenntnis', fr: 'la découverte / connaissance', en: 'scientific insight' },
      { de: 'nachweisen', fr: 'démontrer / prouver', en: 'to prove / demonstrate' },
      { de: 'voraussetzen', fr: 'présupposer / exiger', en: 'to presuppose' },
      { de: 'die Innovation', fr: 'l’innovation', en: 'innovation' },
    ],
    readingTitle: 'Grundlagenforschung als Motor für Morgen',
    readingText:
      'Oft wird gefragt, welchen unmittelbaren Nutzen teure Grundlagenforschung bringt. Historisch gesehen bildeten jedoch gerade scheinbar abstrakte Entdeckungen – von der Quantenphysik bis zur Genetik – Jahrzehnte später das Fundament für medizinische und digitale Durchbrüche.',
    readingQuestion: {
      prompt: 'Warum ist Grundlagenforschung laut Text wichtig?',
      options: [
        'Sie bildet oft das Fundament für spätere Durchbrüche.',
        'Sie liefert immer noch am selben Tag Gewinne.',
        'Sie ersetzt jede klinische Medizin.',
      ],
      answerIndex: 0,
      explanationFr: 'Elle pose les bases des avancées médicales et numériques futures.',
      explanationEn: 'It often lays the foundation for breakthroughs decades later.',
    },
    listeningPrompt:
      'Ein internationales Forschungsteam hat ein neues Verfahren entwickelt, mit dem Trinkwasser in sonnenreichen Regionen besonders energiesparend entsalzt werden kann.',
    listeningTranslationFr:
      'Une équipe internationale de recherche a développé un nouveau procédé permettant de dessaler l’eau potable de façon très économe en énergie dans les régions ensoleillées.',
    listeningQuestion: {
      prompt: 'Was leistet das neue Verfahren?',
      options: [
        'Energiesparende Wasserentsalzung',
        'Höherer Stromverbrauch bei der Filterung',
        'Es funktioniert nur unter Wasser',
      ],
      answerIndex: 0,
      explanationFr: 'Dessalement économe en énergie (« energiesparend entsalzt »).',
      explanationEn: 'Energy-efficient water desalination.',
    },
    writingTaskPrompt:
      'Fassen Sie Chancen und ethische Grenzen moderner Gentechnik oder Medizinforschung strukturiert zusammen (ca. 160 Wörter).',
    speakingPrompt:
      'Welche wissenschaftliche Entdeckung hat unseren Alltag in den letzten 20 Jahren am stärksten verändert?',
    moduleQuiz: [
      {
        prompt: '„Die ___ Studie bestätigt den Trend.“ (Partizip II von veröffentlichen)',
        options: ['veröffentlichte', 'veröffentlichende', 'veröffentlichen'],
        answerIndex: 0,
        explanationFr: 'Action accomplie/passive → Partizip II : die veröffentlichte Studie.',
        explanationEn: 'Completed/passive meaning uses Partizip II: veröffentlichte.',
      },
    ],
  },
  {
    id: 15,
    code: 'b2p_m15',
    phase: 'B2.2',
    titleDe: 'Argumentation und Diskussion',
    titleFr: 'Argumentation et discussion',
    titleEn: 'Argumentation & Debate',
    chapters: [
      'Eine Meinung vertreten',
      'Argumente formulieren',
      'Gegenargumente entwickeln',
      'Vor- und Nachteile abwägen',
      'Kompromisse finden',
      'Eine Diskussion moderieren',
      'Überzeugend präsentieren',
    ],
    objectiveFr:
      'Structurer un débat nuancé : thèse, argument, contre-argument, concession et synthèse.',
    objectiveEn:
      'Structure nuanced debates: thesis, supporting arguments, counterarguments, compromise, and moderation.',
    objectiveDe:
      'Argumente schlüssig aufbauen, Gegenargumente entkräften, moderieren und Kompromisse vorschlagen.',
    explanationDe:
      'Eine überzeugende B2-Argumentation folgt der Struktur: Behauptung (These) → Begründung (weil/da) → konkretes Beispiel (beispielsweise) → Abwägung mit Gegenargument (allerdings/dennoch).',
    explanationFr:
      'Au niveau B2, chaque argument doit être étayé (Behauptung + Begründung + Beispiel) et nuancé avec des Redemittel d’accord partiel, de désaccord poli et de compromis.',
    grammarFocus: 'Konjunktiv II & Konnektoren zur Begründung/Folge (zumal, da, folglich)',
    grammarRule:
      '„Ich würde diesem Vorschlag zustimmen, zumal er für beide Seiten einen fairen Kompromiss darstellt.“',
    examples: [
      {
        de: 'Dem kann ich nicht ganz zustimmen, da ein entscheidender Aspekt unberücksichtigt bleibt.',
        fr: 'Je ne peux pas tout à fait être d’accord, car un aspect décisif reste ignoré.',
        en: 'I cannot fully agree with that, since a decisive aspect remains unconsidered.',
      },
      {
        de: 'Könnten wir uns darauf einigen, zunächst eine Testphase von sechs Monaten zu starten?',
        fr: 'Pourrions-nous nous mettre d’accord pour lancer d’abord une phase test de six mois ?',
        en: 'Could we agree to start with a six-month pilot phase first?',
      },
    ],
    keyVocab: [
      { de: 'das Gegenargument', fr: 'le contre-argument', en: 'counterargument' },
      { de: 'abwägen', fr: 'peser / évaluer le pour et le contre', en: 'to weigh pros and cons' },
      { de: 'einräumen', fr: 'admettre / concéder', en: 'to concede' },
      { de: 'überzeugen', fr: 'convaincre', en: 'to convince' },
    ],
    readingTitle: 'Die Kunst des konstruktiven Widerspruchs',
    readingText:
      'Gute Diskussionen bestehen nicht darin, den Gesprächspartner zu übertönen. Wer zunächst anerkennt, was am Gegenargument zutrifft („Das ist ein berechtigter Punkt, dennoch …“), öffnet den Raum für sachliche Kompromisse.',
    readingQuestion: {
      prompt: 'Was empfiehlt der Text bei Meinungsverschiedenheiten?',
      options: [
        'Berechtigte Punkte anerkennen, bevor man widerspricht',
        'Immer lauter sprechen als das Gegenüber',
        'Jede Diskussion sofort abbrechen',
      ],
      answerIndex: 0,
      explanationFr: 'Reconnaître ce qui est juste chez l’interlocuteur favorise le compromis.',
      explanationEn: 'Acknowledging valid points first opens space for compromise.',
    },
    listeningPrompt:
      'Person A: Ich finde, wir sollten alle Meetings auf 30 Minuten verkürzen. Person B: Das stimmt teilweise, allerdings brauchen komplexe Projekte manchmal etwas mehr Zeit für Rückfragen.',
    listeningTranslationFr:
      'Personne A : Je trouve que nous devrions réduire toutes les réunions à 30 minutes. Personne B : C’est en partie vrai, toutefois les projets complexes demandent parfois plus de temps pour les questions.',
    listeningQuestion: {
      prompt: 'Wie reagiert Person B?',
      options: [
        'Sie stimmt teilweise zu und nennt ein Gegenargument.',
        'Sie lehnt ohne Erklärung ab.',
        'Sie wechselt komplett das Thema.',
      ],
      answerIndex: 0,
      explanationFr: '« Das stimmt teilweise, allerdings … » = accord partiel suivi d’une nuance.',
      explanationEn: 'Partial agreement followed by a counterargument.',
    },
    writingTaskPrompt:
      'Schreiben Sie eine Erörterung: „Homeoffice-Pflicht oder Präsenzpflicht – welches Modell ist zukunftsfähiger?“ (160–180 Wörter, inkl. Konjunktiv II).',
    speakingPrompt:
      'Üben Sie eine 2-minütige Diskussion: Reagieren Sie auf die Aussage „Noten in der Schule sollten abgeschafft werden“.',
    moduleQuiz: [
      {
        prompt: 'Welche Wendung leitet ein partielles Zugeständnis elegant ein?',
        options: [
          'Dem stimme ich teilweise zu, allerdings sollte man bedenken, dass …',
          'Das ist völliger Unsinn!',
          'Ich sage dazu gar nichts.',
        ],
        answerIndex: 0,
        explanationFr: '« Dem stimme ich teilweise zu, allerdings … » est typique du B2.',
        explanationEn: 'Partially agreeing before introducing a caveat is classic B2 style.',
      },
    ],
  },
  {
    id: 16,
    code: 'b2p_m16',
    phase: 'B2.2',
    titleDe: 'Fortgeschrittenes Schreiben und Sprachgebrauch',
    titleFr: 'Expression écrite avancée et cohérence textuelle',
    titleEn: 'Advanced Writing & Text Coherence',
    chapters: [
      'Formelle E-Mails',
      'Beschwerdebriefe',
      'Forumsbeiträge',
      'Stellungnahmen',
      'Zusammenfassungen',
      'Berichte und Kommentare',
      'Sprachstil und Textkohärenz',
    ],
    objectiveFr:
      'Rédiger les 10 grands types de textes B2 avec une cohésion exemplaire, un registre adapté et une syntaxe variée.',
    objectiveEn:
      'Produce structured B2 texts (forum posts, complaints, summaries, essays) with strong coherence and register.',
    objectiveDe:
      'Alle B2-Textsorten (Forumsbeitrag, Beschwerde, Stellungnahme, Bericht) kohärent und stilsicher verfassen.',
    explanationDe:
      'Textkohärenz entsteht durch klare Absatzgliederung (Einleitung – Hauptteil – Schluss), passende Verweiswörter (diesbezüglich, darüber hinaus, infolgedessen) und den richtigen Tonfall (formell vs. halbformell).',
    explanationFr:
      'La cohérence textuelle repose sur des connecteurs logiques variés (darüber hinaus, infolgedessen, diesbezüglich), une progression claire et la maîtrise des formules d’ouverture et de clôture.',
    grammarFocus: 'Pronominaladverbien (darauf, darüber, damit) & Korrelate (es)',
    grammarRule:
      '„Ich freue mich darauf, von Ihnen zu hören.“ · „Es ist zu beachten, dass alle Unterlagen vollständig sein müssen.“',
    examples: [
      {
        de: 'Darüber hinaus möchte ich hervorheben, dass die Servicequalität deutlich nachgelassen hat.',
        fr: 'De plus, je souhaite souligner que la qualité du service a nettement baissé.',
        en: 'Furthermore, I would like to emphasize that service quality has noticeably declined.',
      },
      {
        de: 'Zusammenfassend lässt sich feststellen, dass dringender Handlungsbedarf besteht.',
        fr: 'En résumé, on peut constater qu’il est urgent d’agir.',
        en: 'In summary, it can be noted that urgent action is needed.',
      },
    ],
    keyVocab: [
      { de: 'die Textkohärenz', fr: 'la cohérence textuelle', en: 'text coherence' },
      { de: 'darüber hinaus', fr: 'de plus / en outre', en: 'furthermore' },
      { de: 'infolgedessen', fr: 'par conséquent', en: 'consequently' },
      { de: 'hervorheben', fr: 'mettre en évidence', en: 'to emphasize' },
    ],
    readingTitle: 'Aufbau einer überzeugenden Stellungnahme',
    readingText:
      'Eine gute Stellungnahme startet nicht abrupt mit „Ich finde“, sondern führt kurz in die Relevanz des Themas ein. Im Hauptteil werden Pro- und Kontra-Punkte logisch verknüpft, bevor ein abgewogenes Fazit den eigenen Standpunkt klar zusammenfasst.',
    readingQuestion: {
      prompt: 'Womit sollte eine gute B2-Stellungnahme beginnen?',
      options: [
        'Mit einer kurzen Einführung in das Thema',
        'Sofort mit der Schlussformel',
        'Ohne jede Begründung',
      ],
      answerIndex: 0,
      explanationFr: 'Par une brève introduction situant le thème et son actualité.',
      explanationEn: 'With a brief introduction establishing the topic and its relevance.',
    },
    listeningPrompt:
      'Achten Sie beim formellen Beschwerdebrief darauf, das Problem sachlich mit Datum und Bestellnummer zu schildern und eine konkrete Frist zur Lösung zu nennen.',
    listeningTranslationFr:
      'Dans une lettre de réclamation formelle, veillez à décrire le problème objectivement avec la date et le numéro de commande, et fixez un délai précis pour la solution.',
    listeningQuestion: {
      prompt: 'Was gehört unbedingt in einen formellen Beschwerdebrief?',
      options: [
        'Sachliche Problembeschreibung mit Bezugsdaten und Frist',
        'Beleidigungen ohne konkrete Daten',
        'Nur ein einziger Satz ohne Anrede',
      ],
      answerIndex: 0,
      explanationFr: 'Description objective, références et délai précis.',
      explanationEn: 'Objective description with reference details and a clear deadline.',
    },
    writingTaskPrompt:
      'Verfassen Sie wahlweise eine 160-Wörter-Stellungnahme oder eine formelle Beschwerde unter Nutzung von mindestens drei Kohärenzmitteln (darüber hinaus, allerdings, zusammenfassend).',
    speakingPrompt:
      'Wie unterscheiden sich der Stil eines Forumsbeitrags und einer formellen E-Mail an eine Behörde?',
    moduleQuiz: [
      {
        prompt: 'Welches Wort verbindet zwei ergänzende Argumente besonders elegant?',
        options: ['Darüber hinaus', 'Gestern', 'Beinahe'],
        answerIndex: 0,
        explanationFr: '« Darüber hinaus » = de plus / en outre.',
        explanationEn: '« Darüber hinaus » means "furthermore / in addition".',
      },
    ],
  },
  {
    id: 17,
    code: 'b2p_m17',
    phase: 'EXAM',
    titleDe: 'Prüfungstraining: Goethe B2 – Lesen (65 Min.)',
    titleFr: 'Préparation Examen : Goethe B2 – Lesen (vs. telc B2)',
    titleEn: 'Exam Prep: Goethe B2 – Lesen (65 min)',
    chapters: [
      'Goethe B2 Lesen · Teil 1 (Forumsbeiträge zuordnen)',
      'Goethe B2 Lesen · Teil 2 (Magazinartikel & Detailverständnis)',
      'Goethe B2 Lesen · Teil 3 (Kommentartext & Autorenmeinung)',
      'Goethe B2 Lesen · Teil 4 (Pro-/Kontra-Meinungen erkennen)',
      'Goethe B2 Lesen · Teil 5 (Hausordnung / Vorschriften verstehen)',
      'Abgrenzung zu telc B2 Lesen & Sprachbausteine',
    ],
    objectiveFr:
      'Maîtriser les 5 parties officielles du module Lesen Goethe B2 (65 min) et les distinguer du format telc B2.',
    objectiveEn:
      'Master all 5 parts of Goethe B2 Lesen (65 min) and understand key differences from telc B2.',
    objectiveDe:
      'Alle 5 Teile des Goethe-B2-Lesens (65 Min.) strategisch lösen und vom telc-B2-Format unterscheiden.',
    explanationDe:
      'Das Goethe-Zertifikat B2 Lesen dauert 65 Minuten und umfasst 5 Teile (inklusive Vorschriften in Teil 5). Wichtig: telc Deutsch B2 hat ein separates Format mit 90 Min. für Leseverstehen + Sprachbausteine – beide Prüfungen nicht verwechseln!',
    explanationFr:
      'Goethe B2 Lesen dure officiellement 65 minutes (5 parties). Attention à ne pas confondre avec telc Deutsch B2 qui regroupe Leseverstehen + Sprachbausteine en 90 minutes.',
    grammarFocus: 'Synonym-Erkennung & Autorenmeinung erschließen',
    grammarRule:
      'Prüfungsstrategie: Schlüsselwörter im Text unterstreichen (oft durch Synonyme paraphrasiert, nicht wortgleich!).',
    examples: [
      {
        de: 'Teil 3 prüft, welche Position die Autorin oder der Autor vertritt.',
        fr: 'La partie 3 vérifie quelle position défend l’auteur(e) du texte.',
        en: 'Part 3 tests identifying the author’s stance.',
      },
      {
        de: 'In Teil 5 müssen präzise Regeln und Ausnahmen in Vorschriften erkannt werden.',
        fr: 'Dans la partie 5, il faut repérer les règles exactes et exceptions dans un règlement.',
        en: 'Part 5 requires identifying precise rules and exceptions in regulations.',
      },
    ],
    keyVocab: [
      { de: 'die Hausordnung', fr: 'le règlement intérieur', en: 'house rules' },
      { de: 'die Schlussfolgerung', fr: 'la conclusion / déduction', en: 'conclusion' },
      { de: 'übereinstimmen mit', fr: 'concorder avec', en: 'to match / agree with' },
      { de: 'das Synonym', fr: 'le synonyme', en: 'synonym' },
    ],
    readingTitle: 'Auszug einer Bibliotheksordnung (Typ Teil 5)',
    readingText:
      'Die Ausleihe von Fachbüchern beträgt regulär vier Wochen. Zeitschriften des aktuellen Jahrgangs sowie Nachschlagewerke sind von der Ausleihe ausgeschlossen und dürfen ausschließlich im Lesesaal eingesehen werden. Bei Überschreitung der Leihfrist fällt ab dem dritten Werktag eine Mahngebühr an.',
    readingQuestion: {
      prompt: 'Was gilt laut dieser Vorschrift für aktuelle Zeitschriften?',
      options: [
        'Sie dürfen nur im Lesesaal genutzt werden.',
        'Man darf sie vier Wochen nach Hause mitnehmen.',
        'Sie sind komplett unzugänglich.',
      ],
      answerIndex: 0,
      explanationFr: 'Les revues récentes sont exclues du prêt et consultables uniquement en salle.',
      explanationEn: 'Current journals may only be consulted in the reading room.',
    },
    listeningPrompt:
      'Tipp für Goethe B2 Lesen: Planen Sie für jeden der fünf Teile etwa 12 Minuten ein, sodass am Ende noch 5 Minuten für die Übertragung auf den Antwortbogen bleiben.',
    listeningTranslationFr:
      'Conseil pour Goethe B2 Lesen : prévoyez environ 12 minutes pour chacune des 5 parties afin de garder 5 minutes pour reporter vos réponses.',
    listeningQuestion: {
      prompt: 'Wie viel Zeit sollte man für den Antwortbogen reservieren?',
      options: ['Etwa 5 Minuten am Ende', '40 Minuten', '0 Sekunden'],
      answerIndex: 0,
      explanationFr: 'Garder environ 5 minutes à la fin.',
      explanationEn: 'Reserve about 5 minutes at the end.',
    },
    writingTaskPrompt:
      'Notieren Sie drei Paraphrasen/Synonyme aus einem deutschen Zeitungsartikel und erklären Sie deren Bedeutung.',
    speakingPrompt:
      'Welche Lesestrategie hilft Ihnen bei langen B2-Sachtexten am meisten?',
    moduleQuiz: [
      {
        prompt: 'Wie lange dauert das Modul Lesen im Goethe-Zertifikat B2 (Erwachsene)?',
        options: ['65 Minuten (5 Teile)', '20 Minuten (2 Teile)', '120 Minuten'],
        answerIndex: 0,
        explanationFr: 'Durée officielle Goethe B2 Lesen : 65 minutes, 5 parties.',
        explanationEn: 'Official Goethe B2 Lesen duration is 65 minutes (5 parts).',
      },
    ],
  },
  {
    id: 18,
    code: 'b2p_m18',
    phase: 'EXAM',
    titleDe: 'Prüfungstraining: Goethe B2 – Hören (40 Min.)',
    titleFr: 'Préparation Examen : Goethe B2 – Hören (vs. telc B2)',
    titleEn: 'Exam Prep: Goethe B2 – Hören (40 min)',
    chapters: [
      'Goethe B2 Hören · Teil 1 (Alltagsgespräche & Stellungnahmen, 1× hören)',
      'Goethe B2 Hören · Teil 2 (Radio-Interview, 2× hören)',
      'Goethe B2 Hören · Teil 3 (Podiumsdiskussion / Sprecher zuordnen, 1× hören)',
      'Goethe B2 Hören · Teil 4 (Fachvortrag, 2× hören)',
      'Unterscheidung einmaliges vs. zweimaliges Hören & telc B2',
    ],
    objectiveFr:
      'Gérer efficacement les 4 parties du Goethe B2 Hören (40 min), y compris l’écoute unique et la double écoute.',
    objectiveEn:
      'Handle all 4 parts of Goethe B2 Hören (40 min), balancing single-play and double-play tasks.',
    objectiveDe:
      'Die 4 Teile des Goethe-B2-Hörens (40 Min.) sicher meistern – inklusive Sprecherzuordnung und Vortrag.',
    explanationDe:
      'Goethe B2 Hören dauert ca. 40 Minuten und prüft in 4 Teilen Dialoge, Interviews, Diskussionen und Vorträge. Hören Sie immer zuerst ohne Transkript, um echte Prüfungsbedingungen zu trainieren.',
    explanationFr:
      'Goethe B2 Hören dure officiellement 40 minutes en 4 parties. Entraînez-vous toujours sans afficher la transcription dès la première écoute.',
    grammarFocus: 'Meinungen verschiedener Sprecher unterscheiden & Signale heraushören',
    grammarRule:
      'Achten Sie auf Wendesignale im Audio: „allerdings“, „im Gegensatz dazu“, „eigentlich wollte ich … aber …“.',
    examples: [
      {
        de: 'Im Interview äußern zwei Gesprächspartner unterschiedliche Standpunkte zu einem Thema.',
        fr: 'Dans l’interview, deux interlocuteurs expriment des points de vue différents.',
        en: 'In the interview, two speakers express differing viewpoints on a topic.',
      },
      {
        de: 'In Teil 3 ordnen Sie Aussagen der richtigen Person (Moderator oder Gast) zu.',
        fr: 'Dans la partie 3, vous associez les affirmations à la bonne personne.',
        en: 'In Part 3, you match statements to the right speaker.',
      },
    ],
    keyVocab: [
      { de: 'die Podiumsdiskussion', fr: 'la table ronde / débat', en: 'panel discussion' },
      { de: 'der Fachvortrag', fr: 'la conférence spécialisée', en: 'expert talk / lecture' },
      { de: 'heraushören', fr: 'repérer à l’écoute', en: 'to catch while listening' },
      { de: 'die Hauptaussage', fr: 'l’idée principale', en: 'main statement' },
    ],
    readingTitle: 'Aufbau von Goethe B2 Hören vs. telc B2 Hören',
    readingText:
      'Während Goethe B2 vier abwechslungsreiche Hörteile in 40 Minuten prüft, konzentriert sich telc Deutsch B2 (ca. 20 Minuten) auf Globalverstehen, Detailverstehen und selektive Informationen anhand von Richtig/Falsch-Aufgaben. Beide Formate verlangen konzentriertes Vorablesen der Aufgaben.',
    readingQuestion: {
      prompt: 'Wie lange dauert Goethe B2 Hören offiziell?',
      options: ['40 Minuten (4 Teile)', '10 Minuten', '90 Minuten'],
      answerIndex: 0,
      explanationFr: 'Goethe B2 Hören dure 40 minutes en 4 parties.',
      explanationEn: 'Goethe B2 Hören lasts 40 minutes across 4 parts.',
    },
    listeningPrompt:
      'Moderatorin: Herr Dr. Klein, viele Bürger fragen sich, ob der öffentliche Nahverkehr in Innenstädten bald kostenlos sein sollte. Dr. Klein: Nun, kostenlos wäre zwar verlockend, doch ohne höhere Kapazitäten führt das schnell zu überfüllten Zügen.',
    listeningTranslationFr:
      'Animatrice : Dr Klein, beaucoup de citoyens demandent si les transports publics en centre-ville devraient bientôt être gratuits. Dr Klein : Ce serait tentant, mais sans capacité accrue, cela mène vite à des trains bondés.',
    listeningQuestion: {
      prompt: 'Wie steht Dr. Klein zu kostenlosem Nahverkehr?',
      options: [
        'Skeptisch, wenn die Kapazitäten nicht steigen',
        'Er hält es ohne jede Einschränkung für perfekt.',
        'Er möchte alle Züge abschaffen.',
      ],
      answerIndex: 0,
      explanationFr: 'Il souligne qu’il faut d’abord augmenter les capacités sinon les trains seront bondés.',
      explanationEn: 'Skeptical unless transit capacity increases first.',
    },
    writingTaskPrompt:
      'Fassen Sie nach dem Hören die Hauptaussage und das Gegenargument von Dr. Klein in 3 deutschen Sätzen zusammen.',
    speakingPrompt:
      'Warum ist es hilfreich, beim ersten Hören ohne Transkript nur Schlüsselwörter zu notieren?',
    moduleQuiz: [
      {
        prompt: 'Warum darf im Hören-Training das Transkript nicht sofort sichtbar sein?',
        options: [
          'Weil sonst Leseverstehen statt Hörverstehen trainiert wird.',
          'Weil Transkripte im Deutschen verboten sind.',
          'Um das Audio stummzuschalten.',
        ],
        answerIndex: 0,
        explanationFr: 'La compréhension orale réelle nécessite d’écouter avant de lire la transcription.',
        explanationEn: 'Seeing the transcript first turns listening into reading practice.',
      },
    ],
  },
  {
    id: 19,
    code: 'b2p_m19',
    phase: 'EXAM',
    titleDe: 'Prüfungstraining: Goethe B2 – Schreiben (75 Min.)',
    titleFr: 'Préparation Examen : Goethe B2 – Schreiben (vs. telc B2)',
    titleEn: 'Exam Prep: Goethe B2 – Schreiben (75 min)',
    chapters: [
      'Goethe B2 Schreiben · Teil 1 (Forumsbeitrag, ca. 150 Wörter)',
      'Goethe B2 Schreiben · Teil 2 (Formelle Nachricht im Berufskontext, ca. 100 Wörter)',
      'Zeitmanagement in 75 Minuten',
      'telc B2 Schreiben (Bitte um Information ODER Beschwerde)',
      'Interne 100-Punkte-Korrekturtabelle (4 × 25 Punkte)',
    ],
    objectiveFr:
      'Réussir les 2 épreuves écrites du Goethe B2 en 75 minutes (contribution forum + message formel) et les comparer à telc B2.',
    objectiveEn:
      'Master both Goethe B2 Schreiben tasks in 75 minutes and compare with telc B2 writing.',
    objectiveDe:
      'Forumsbeitrag und formelle berufliche Nachricht in 75 Minuten sicher strukturieren.',
    explanationDe:
      'Bei Goethe B2 Schreiben bearbeiten Sie zwei verpflichtende Aufgaben in 75 Minuten: Teil 1 (Forumsbeitrag zu aktuellem Thema) und Teil 2 (formelle Nachricht im Arbeitskontext). Bei telc B2 wählen Sie dagegen zwischen Informationsanfrage und Beschwerdebrief (30 Min.).',
    explanationFr:
      'Goethe B2 Schreiben comporte 2 tâches en 75 min (forum + message pro). telc B2 Schreiben dure 30 min avec choix entre demande d’informations ou réclamation.',
    grammarFocus: 'Registerwechsel (halbformell im Forum vs. streng formell im Beruf)',
    grammarRule:
      'Forum: „Meiner Ansicht nach …“ · Formelle Nachricht: „Sehr geehrte Frau …, ich bitte um Verständnis, dass …“',
    examples: [
      {
        de: 'Teil 1 erfordert klare Argumente, Gegenpositionen und Alternativvorschläge.',
        fr: 'La partie 1 exige des arguments clairs, des contre-arguments et des alternatives.',
        en: 'Part 1 requires clear arguments, counterpoints, and alternative proposals.',
      },
      {
        de: 'In Teil 2 müssen Anliegen, Entschuldigung und konkreter Lösungsvorschlag höflich formuliert werden.',
        fr: 'Dans la partie 2, le motif, les excuses et la solution proposée doivent être formulés poliment.',
        en: 'Part 2 requires polite expression of concern, apology, and a concrete solution.',
      },
    ],
    keyVocab: [
      { de: 'der Forumsbeitrag', fr: 'la contribution à un forum', en: 'forum post' },
      { de: 'um Verständnis bitten', fr: 'demander de la compréhension', en: 'to ask for understanding' },
      { de: 'die Alternativlösung', fr: 'la solution alternative', en: 'alternative solution' },
      { de: 'die Textgliederung', fr: 'la structuration du texte', en: 'text structure' },
    ],
    readingTitle: 'Interne Korrekturtabelle (100 Punkte)',
    readingText:
      'In DER Deutschmentor bewerten wir B2-Texte intern nach vier gleichgewichteten Kriterien zu je 25 Punkten: 1. Aufgabenerfüllung (Respect de la consigne), 2. Aufbau und Kohärenz, 3. Wortschatz und Ausdruck sowie 4. Grammatik und Korrektheit. Dieses Raster ist eine interne Lernhilfe, nicht der offizielle Goethe-Schlüssel.',
    readingQuestion: {
      prompt: 'Woraus setzt sich das interne 100-Punkte-Raster von DER Deutschmentor zusammen?',
      options: [
        '4 Kriterien zu je 25 Punkten (Consigne, Cohérence, Vocabulaire, Grammaire)',
        'Ausschließlich Orthografie',
        'Nur Wortanzahl',
      ],
      answerIndex: 0,
      explanationFr: 'Quatre critères de 25 points chacun (barème pédagogique interne).',
      explanationEn: 'Four equally weighted 25-point pedagogical criteria.',
    },
    listeningPrompt:
      'Planen Sie bei Goethe B2 Schreiben etwa 45 Minuten für den ausführlichen Forumsbeitrag und 30 Minuten für die formelle berufliche Nachricht inklusive Korrekturlesen ein.',
    listeningTranslationFr:
      'Pour Goethe B2 Schreiben, prévoyez environ 45 minutes pour la contribution au forum et 30 minutes pour le message professionnel formel, relecture comprise.',
    listeningQuestion: {
      prompt: 'Wie teilt man die 75 Minuten sinnvoll auf?',
      options: [
        'Ca. 45 Min. Teil 1 und 30 Min. Teil 2',
        '70 Min. Teil 2 und 5 Min. Teil 1',
        'Beide Texte in 10 Minuten',
      ],
      answerIndex: 0,
      explanationFr: 'Environ 45 min pour la tâche 1 et 30 min pour la tâche 2.',
      explanationEn: 'Around 45 min for Part 1 and 30 min for Part 2.',
    },
    writingTaskPrompt:
      'Goethe B2 Teil 2 Übung: Sie können nächste Woche wegen einer wichtigen Weiterbildung nicht an der Teambesprechung teilnehmen. Schreiben Sie an Ihre Vorgesetzte Frau Becker: Erklären Sie den Grund, bitten Sie um Verständnis und schlagen Sie vor, wie Sie Ihre Aufgaben übergeben.',
    speakingPrompt:
      'Welche vier Prüfpunkte kontrollieren Sie beim Korrekturlesen vor der Abgabe?',
    moduleQuiz: [
      {
        prompt: 'Wie viele Aufgaben gehören zu Goethe B2 Schreiben (75 Min.)?',
        options: [
          'Zwei verpflichtende Aufgaben (Forumsbeitrag + formelle Nachricht)',
          'Nur ein Diktat',
          'Vier mündliche Präsentationen',
        ],
        answerIndex: 0,
        explanationFr: 'Goethe B2 Schreiben comporte 2 tâches obligatoires en 75 minutes.',
        explanationEn: 'Goethe B2 Schreiben includes 2 mandatory tasks in 75 minutes.',
      },
    ],
  },
  {
    id: 20,
    code: 'b2p_m20',
    phase: 'EXAM',
    titleDe: 'Prüfungstraining: Goethe B2 – Sprechen (15 Min.)',
    titleFr: 'Préparation Examen : Goethe B2 – Sprechen (15 min)',
    titleEn: 'Exam Prep: Goethe B2 – Sprechen (15 min)',
    chapters: [
      'Goethe B2 Teil 1 · Vortrag halten (ca. 4 Min.)',
      'Goethe B2 Teil 2 · Diskussion zu einem aktuellen Thema (ca. 5 Min.)',
      'telc B2 Sprechen · Präsentation, Diskussion & Gemeinsam etwas planen',
      'Allgemeines Kommunikationstraining (Veranstaltung/Projekt planen)',
      'Souverän auf Nachfragen & Einwände reagieren',
    ],
    objectiveFr:
      'Maîtriser l’exposé structuré et le débat interactif du Goethe B2 (15 min) sans le confondre avec la tâche collaborative de telc B2.',
    objectiveEn:
      'Deliver a structured B2 presentation and lead a persuasive discussion in 15 minutes.',
    objectiveDe:
      'Einen strukturierten Vortrag halten, überzeugend diskutieren und allgemeine Planungsaufgaben sauber trennen.',
    explanationDe:
      'Das Modul Sprechen beim Goethe-Zertifikat B2 dauert ca. 15 Minuten (Paarprüfung) und besteht aus Teil 1 (Vortrag) und Teil 2 (Diskussion). Allgemeine Planungsaufgaben („Gemeinsam etwas planen“) trainieren zusätzlich wichtige B2-Kommunikation und sind fester Bestandteil von telc B2, aber kein eigener Teil des Goethe-B2-Formats für Erwachsene.',
    explanationFr:
      'Goethe B2 Sprechen dure 15 min (Partie 1 : Exposé ; Partie 2 : Discussion). L’activité « planifier ensemble » est excellente pour l’oral général et présente dans telc B2, mais ne doit pas être confondue avec le format adulte Goethe B2.',
    grammarFocus: 'Strukturierende Vortrags-Redemittel & Einwände parieren',
    grammarRule:
      'Vortrag: Einleitung → Eigene Erfahrung → Heimatland → Vor-/Nachteile → Meinung → Schluss.',
    examples: [
      {
        de: 'Ich möchte heute über das Thema „Künstliche Intelligenz im Alltag“ sprechen.',
        fr: 'Je souhaite aujourd’hui parler du thème « L’intelligence artificielle au quotidien ».',
        en: 'Today I would like to talk about the topic "Artificial Intelligence in Everyday Life".',
      },
      {
        de: 'Auf Ihren Einwand möchte ich erwidern, dass klare Regeln Missbrauch verhindern können.',
        fr: 'À votre objection, je souhaite répondre que des règles claires peuvent éviter les abus.',
        en: 'In response to your objection, I would reply that clear rules can prevent abuse.',
      },
    ],
    keyVocab: [
      { de: 'die Gliederung', fr: 'le plan / la structure', en: 'outline / structure' },
      { de: 'der Einwand', fr: 'l’objection', en: 'objection' },
      { de: 'erwidern', fr: 'répliquer / répondre', en: 'to reply / counter' },
      { de: 'zum Schluss kommen', fr: 'arriver à la conclusion', en: 'to come to a conclusion' },
    ],
    readingTitle: 'Goethe B2 Erwachsene vs. Allgemeine Planungsübungen',
    readingText:
      'Beim Goethe-Zertifikat B2 für Erwachsene stehen ein kurzer Vortrag und eine anschließende Diskussion zu zweit im Mittelpunkt (insgesamt ca. 15 Minuten). Im telc Deutsch B2 sowie im allgemeinen B2-Training wird zusätzlich „Gemeinsam etwas planen“ (z. B. eine Veranstaltung oder einen Ausflug organisieren) geübt, was hervorragend auf Teamabsprachen vorbereitet.',
    readingQuestion: {
      prompt: 'Woraus besteht das Sprechen-Modul beim Goethe-Zertifikat B2 (Erwachsene)?',
      options: [
        'Vortrag halten (Teil 1) und Diskussion führen (Teil 2)',
        'Nur ein einzelnes Grammatikdiktat',
        'Ausschließlich Vokabeln vorlesen',
      ],
      answerIndex: 0,
      explanationFr: 'Exposé (Teil 1) + Discussion avec un partenaire (Teil 2) en 15 min.',
      explanationEn: 'Presentation (Part 1) and interactive discussion (Part 2).',
    },
    listeningPrompt:
      'Vielen Dank für deinen interessanten Vortrag. Ich stimme dir bei den Vorteilen flexibler Arbeitszeiten zu, frage mich aber, wie neue Mitarbeitende im reinen Homeoffice eingearbeitet werden sollen.',
    listeningTranslationFr:
      'Merci pour ton exposé intéressant. Je suis d’accord avec toi sur les avantages des horaires flexibles, mais je me demande comment intégrer les nouveaux employés en télétravail intégral.',
    listeningQuestion: {
      prompt: 'Welche Rückfrage stellt der Gesprächspartner?',
      options: [
        'Wie neue Mitarbeitende eingearbeitet werden sollen',
        'Wie viel ein Laptop kostet',
        'Wann die Mittagspause beginnt',
      ],
      answerIndex: 0,
      explanationFr: 'L’intégration des nouveaux employés (« eingearbeitet werden »).',
      explanationEn: 'How new employees are supposed to be onboarded remotely.',
    },
    writingTaskPrompt:
      'Schreiben Sie die Stichpunkte und Übergangssätze für einen 4-minütigen Vortrag zum Thema „Work-Life-Balance“ (ca. 140 Wörter).',
    speakingPrompt:
      'Halten Sie eine 3-minütige Präsentation zu „Digitalisierung“ oder starten Sie im Gesprächspartner eine B2-Diskussion.',
    moduleQuiz: [
      {
        prompt: 'Was sollte beim Goethe-B2-Vortrag am Ende auf keinen Fall fehlen?',
        options: [
          'Eigene begründete Meinung und ein klarer Schluss',
          'Das Ablesen eines kompletten Wörterbuchs',
          'Die Themenfrage ignorieren',
        ],
        answerIndex: 0,
        explanationFr: 'Le plan recommandé se termine par votre opinion et une conclusion claire.',
        explanationEn: 'End with your justified opinion and a clear conclusion.',
      },
    ],
  },
];

export interface B2GrammarSection {
  id: string;
  code: string;
  titleDe: string;
  titleFr: string;
  titleEn: string;
  summaryFr: string;
  summaryEn: string;
  points: Array<{
    name: string;
    structure: string;
    usageFr: string;
    usageEn: string;
    example: string;
  }>;
}

export const B2_GRAMMAR_SECTIONS: B2GrammarSection[] = [
  {
    id: 'A',
    code: 'A',
    titleDe: 'Die Zeiten und Verbformen',
    titleFr: 'A. Les temps et les formes verbales',
    titleEn: 'A. Tenses & Verb Forms',
    summaryFr: 'Vue complète des 12 temps et formes verbales essentiels au niveau B2.',
    summaryEn: 'Complete overview of the 12 essential tenses and verb forms at B2.',
    points: [
      { name: 'Präsens', structure: 'Verb im Präsens', usageFr: 'Présent, vérité générale, futur proche', usageEn: 'Present & near future', example: 'Morgen reise ich nach Köln.' },
      { name: 'Präteritum', structure: 'Stamm + -te / Ablaut', usageFr: 'Passé narratif (récits, presse)', usageEn: 'Written narrative past', example: 'Die Konferenz fand gestern statt.' },
      { name: 'Perfekt', structure: 'haben/sein + Partizip II', usageFr: 'Passé oral et courant', usageEn: 'Spoken past', example: 'Wir haben lange darüber diskutiert.' },
      { name: 'Plusquamperfekt', structure: 'hatte/war + Partizip II', usageFr: 'Antériorité dans le passé', usageEn: 'Past before another past event', example: 'Nachdem er gegessen hatte, ging er los.' },
      { name: 'Futur I', structure: 'werden + Infinitiv', usageFr: 'Projet futur & supposition actuelle', usageEn: 'Future & present assumption', example: 'Er wird wohl noch im Stau stehen.' },
      { name: 'Futur II', structure: 'werden + Partizip II + haben/sein', usageFr: 'Action achevée dans le futur / supposition passée', usageEn: 'Completed future / past assumption', example: 'Sie wird den Bericht wohl schon geschickt haben.' },
      { name: 'Vorgangspassiv', structure: 'werden + Partizip II', usageFr: 'Action subie (processus)', usageEn: 'Process passive', example: 'Der Vertrag wird heute unterzeichnet.' },
      { name: 'Zustandspassiv', structure: 'sein + Partizip II', usageFr: 'État résultant d’une action', usageEn: 'State passive (result)', example: 'Die Unterlagen sind bereits geprüft.' },
      { name: 'Konjunktiv I', structure: 'Stamm + -e (er sei, er habe)', usageFr: 'Discours indirect (presse/rapports)', usageEn: 'Reported speech', example: 'Die Ministerin sagte, sie sei optimistisch.' },
      { name: 'Konjunktiv II', structure: 'würde + Inf. / hätte / wäre / Modal', usageFr: 'Hypothèse, souhait, politesse, conseil', usageEn: 'Hypotheses, wishes, politeness', example: 'An deiner Stelle würde ich zusagen.' },
      { name: 'Infinitiv mit zu', structure: 'um/ohne/anstatt … zu + Inf.', usageFr: 'But, absence de manière, substitution', usageEn: 'Purpose & infinitive clauses', example: 'Er ging, ohne ein Wort zu sagen.' },
      { name: 'Partizip I und II', structure: 'Partizip + Adjektivendung', usageFr: 'Emploi adjectival (actif vs. accompli)', usageEn: 'Adjectival participles', example: 'Die wachsende Stadt · der gelesene Text' },
    ],
  },
  {
    id: 'B',
    code: 'B',
    titleDe: 'Konjunktiv II (Vertiefung)',
    titleFr: 'B. Le Konjunktiv II en profondeur',
    titleEn: 'B. Konjunktiv II Deep Dive',
    summaryFr: 'Formation (würde + Infinitiv, hätte, wäre, könnte, müsste, sollte, dürfte, wollte) et 6 usages.',
    summaryEn: 'Formation and 6 core uses: wishes, unreal conditions, hypotheses, advice, polite requests, regrets.',
    points: [
      { name: 'Wünsche (Souhaits)', structure: 'Wenn … doch/nur + Konjunktiv II', usageFr: 'Souhait irréel présent ou passé', usageEn: 'Wishes', example: 'Wenn ich doch nur mehr Zeit hätte!' },
      { name: 'Irreale Bedingungen', structure: 'Wenn …, (dann) würde/hätte/wäre …', usageFr: 'Condition hypothétique', usageEn: 'Unreal conditions', example: 'Wenn ich in Deutschland wäre, könnte ich schneller Deutsch lernen.' },
      { name: 'Ratschläge (Conseils)', structure: 'An deiner Stelle + würde / sollte', usageFr: 'Donner un conseil diplomate', usageEn: 'Advice', example: 'Du solltest mehr Fachartikel lesen.' },
      { name: 'Höfliche Bitten', structure: 'Könnten / Würden Sie …?', usageFr: 'Demande très polie au travail', usageEn: 'Polite requests', example: 'Könnten Sie mir das Dokument bitte weiterleiten?' },
      { name: 'Bedauern (Regrets)', structure: 'hätte / wäre + Partizip II', usageFr: 'Regret dans le passé', usageEn: 'Past regrets', example: 'Hätte ich mich doch früher beworben!' },
    ],
  },
  {
    id: 'C',
    code: 'C',
    titleDe: 'Vorgangspassiv & Zustandspassiv',
    titleFr: 'C. Le Passif dans tous les temps',
    titleEn: 'C. Active, Process & State Passive',
    summaryFr: 'Distinction claire entre Vorgangspassiv (werden) et Zustandspassiv (sein) sur 5 temps.',
    summaryEn: 'Process passive vs. state passive across 5 tenses.',
    points: [
      { name: 'Präsens', structure: 'wird repariert', usageFr: 'Action en cours', usageEn: 'Present process', example: 'Das Auto wird heute repariert.' },
      { name: 'Präteritum', structure: 'wurde repariert', usageFr: 'Action passée (récit)', usageEn: 'Past process', example: 'Die Unterlagen wurden gestern geschickt.' },
      { name: 'Perfekt', structure: 'ist repariert worden', usageFr: 'Action achevée (sans ge- à worden !)', usageEn: 'Present perfect passive', example: 'Das Auto ist schon repariert worden.' },
      { name: 'Plusquamperfekt', structure: 'war repariert worden', usageFr: 'Antériorité au passif', usageEn: 'Past perfect passive', example: 'Das Auto war zuvor repariert worden.' },
      { name: 'Futur I & Zustandspassiv', structure: 'wird repariert werden / ist geschlossen', usageFr: 'Futur passif & état final', usageEn: 'Future passive & resulting state', example: 'Die Tür ist geschlossen. · Das wird bald erledigt werden.' },
    ],
  },
  {
    id: 'D',
    code: 'D',
    titleDe: 'Komplexe Nebensätze (12 Konnektoren)',
    titleFr: 'D. Les phrases complexes – 12 connecteurs',
    titleEn: 'D. Complex Subordinate Clauses (12 Connectors)',
    summaryFr: 'Tous les subordonnants B2 renvoyant le verbe conjugué en fin de proposition.',
    summaryEn: 'All 12 essential B2 subordinate connectors sending the conjugated verb to the end.',
    points: [
      { name: 'obwohl (bien que)', structure: 'Concession', usageFr: 'Opposition logique', usageEn: 'Although', example: 'Obwohl er müde ist, lernt er.' },
      { name: 'während / wohingegen', structure: 'Simultanéité / Opposition', usageFr: 'Tandis que', usageEn: 'While / whereas', example: 'Er arbeitet viel, wohingegen sie studiert.' },
      { name: 'nachdem / bevor', structure: 'Chronologie', usageFr: 'Après que / avant que', usageEn: 'After / before', example: 'Nachdem ich gegessen hatte, ging ich schlafen.' },
      { name: 'sobald / solange', structure: 'Temps / Durée', usageFr: 'Dès que / tant que', usageEn: 'As soon as / as long as', example: 'Sobald ich Zeit habe, komme ich.' },
      { name: 'sofern / falls', structure: 'Condition', usageFr: 'À condition que / au cas où', usageEn: 'Provided that / in case', example: 'Sofern du Zeit hast, können wir sprechen.' },
      { name: 'indem / sodass / zumal', structure: 'Manière / Conséquence / Renfort', usageFr: 'En faisant / de sorte que / d’autant plus que', usageEn: 'By doing / so that / especially since', example: 'Er verbessert sich, indem er täglich übt.' },
    ],
  },
  {
    id: 'E',
    code: 'E',
    titleDe: 'Nominalisierung und Verbalisierung',
    titleFr: 'E. Nominalisation et verbalisation',
    titleEn: 'E. Nominal vs. Verbal Style',
    summaryFr: 'Passer du style verbal courant au style nominal formel/académique et inversement.',
    summaryEn: 'Switch between spoken verbal clauses and formal/academic noun phrases.',
    points: [
      { name: 'obwohl → trotz + Gen.', structure: 'Konjunktion → Präposition + Nomen', usageFr: 'Obwohl er krank war → Trotz seiner Krankheit', usageEn: 'Although ill → Despite his illness', example: 'Trotz seiner Krankheit ging er zur Arbeit.' },
      { name: 'weil → wegen / aufgrund + Gen.', structure: 'Kausalsatz → Präpositionalgruppe', usageFr: 'Weil das Wetter schlecht war → Wegen des schlechten Wetters', usageEn: 'Because → Due to', example: 'Wegen des schlechten Wetters blieb er zu Hause.' },
      { name: 'Verben → Nomen (-ung)', structure: 'anmelden → die Anmeldung', usageFr: 'Nominalisation de verbes', usageEn: 'Verb to noun (-ung)', example: 'Nach der Anmeldung erhalten Sie eine Bestätigung.' },
      { name: 'Adjektive → Nomen (-heit/-keit)', structure: 'sicher → die Sicherheit', usageFr: 'Nominalisation d’adjectifs', usageEn: 'Adjective to noun', example: 'Zur Verbesserung der Sicherheit wurden Regeln geändert.' },
    ],
  },
  {
    id: 'F',
    code: 'F',
    titleDe: 'Infinitivkonstruktionen',
    titleFr: 'F. Les constructions infinitives',
    titleEn: 'F. Infinitive Constructions',
    summaryFr: 'Les 8 structures infinitives essentielles au niveau B2.',
    summaryEn: 'All 8 essential B2 infinitive constructions.',
    points: [
      { name: 'um … zu', structure: 'um + … + zu + Inf.', usageFr: 'But (même sujet)', usageEn: 'In order to', example: 'Ich lerne Deutsch, um in Deutschland zu arbeiten.' },
      { name: 'ohne … zu', structure: 'ohne + … + zu + Inf.', usageFr: 'Sans + infinitif', usageEn: 'Without doing', example: 'Er ging, ohne sich zu verabschieden.' },
      { name: '(an)statt … zu', structure: 'anstatt + … + zu + Inf.', usageFr: 'Au lieu de', usageEn: 'Instead of', example: 'Anstatt zu lernen, spielt er Videospiele.' },
      { name: 'haben / sein + zu + Inf.', structure: 'Obligation / Possibilité', usageFr: 'Devoir être fait / pouvoir être fait', usageEn: 'Must / can be done', example: 'Die Aufgabe ist bis morgen zu erledigen.' },
      { name: 'scheinen + zu / brauchen + nicht/nur + zu', structure: 'Apparence / Restriction', usageFr: 'Sembler / ne devoir que', usageEn: 'Seem to / only need to', example: 'Du brauchst den Text nur kurz zu überfliegen.' },
    ],
  },
  {
    id: 'G',
    code: 'G',
    titleDe: 'Gehobene Präpositionen (15)',
    titleFr: 'G. Les 15 prépositions avancées',
    titleEn: 'G. 15 Advanced Prepositions',
    summaryFr: 'Prépositions du génitif et du datif indispensables en compréhension écrite et rédaction B2.',
    summaryEn: 'Genitive & dative prepositions essential for B2 reading and formal writing.',
    points: [
      { name: 'aufgrund / infolge / mangels (+ Gen.)', structure: 'Cause / Conséquence / Manque', usageFr: 'En raison de / par suite de / faute de', usageEn: 'Due to / as a result of / for lack of', example: 'Mangels ausreichender Daten wurde das Projekt vertagt.' },
      { name: 'angesichts / hinsichtlich / bezüglich (+ Gen.)', structure: 'Contexte / Égard', usageFr: 'Compte tenu de / concernant', usageEn: 'In view of / regarding', example: 'Angesichts der Kosten suchen wir Alternativen.' },
      { name: 'trotz / während / innerhalb / außerhalb (+ Gen.)', structure: 'Concession / Temps / Lieu', usageFr: 'Malgré / pendant / à l’intérieur / à l’extérieur', usageEn: 'Despite / during / within / outside', example: 'Innerhalb einer Woche erhalten Sie Antwort.' },
      { name: 'dank / zufolge (+ Dat./Gen.)', structure: 'Cause positive / Selon', usageFr: 'Grâce à / selon (postposé au datif)', usageEn: 'Thanks to / according to', example: 'Einem Bericht zufolge steigen die Investitionen.' },
      { name: 'einschließlich / zugunsten / anlässlich (+ Gen.)', structure: 'Inclusion / Faveur / Occasion', usageFr: 'Y compris / en faveur de / à l’occasion de', usageEn: 'Including / in favor of / on the occasion of', example: 'Anlässlich des Jubiläums findet ein Kongress statt.' },
    ],
  },
  {
    id: 'H',
    code: 'H',
    titleDe: 'Verben mit Präpositionen (10 Kernverben)',
    titleFr: 'H. Verbes avec prépositions essentiels',
    titleEn: 'H. Core Verbs with Prepositions',
    summaryFr: 'Les 10 verbes prépositionnels les plus testés dans les exercices et rédactions B2.',
    summaryEn: 'Top 10 prepositional verbs tested across B2 exercises and writing.',
    points: [
      { name: 'sich beschäftigen mit (+ Dat.)', structure: 'sich beschäftigen mit + Dat.', usageFr: 's’occuper de / étudier', usageEn: 'to deal with', example: 'Ich beschäftige mich mit dem Thema.' },
      { name: 'abhängen von (+ Dat.)', structure: 'abhängen von + Dat.', usageFr: 'dépendre de', usageEn: 'to depend on', example: 'Das hängt vom Wetter ab.' },
      { name: 'sich auseinandersetzen mit (+ Dat.)', structure: 'sich auseinandersetzen mit + Dat.', usageFr: 'examiner / se confronter à', usageEn: 'to grapple with', example: 'Wir setzen uns mit dem Problem auseinander.' },
      { name: 'verfügen über (+ Akk.) · sich einsetzen für (+ Akk.)', structure: '+ Akk.', usageFr: 'disposer de · s’engager pour', usageEn: 'to possess · to advocate for', example: 'Sie verfügt über viel Erfahrung.' },
      { name: 'beitragen zu (+ Dat.) · bestehen aus (+ Dat.)', structure: '+ Dat.', usageFr: 'contribuer à · se composer de', usageEn: 'to contribute to · consist of', example: 'Das Team besteht aus fünf Personen.' },
      { name: 'sich beziehen auf (+ Akk.) · leiden unter / warnen vor (+ Dat.)', structure: '+ Akk. / + Dat.', usageFr: 'se référer à · souffrir de · avertir contre', usageEn: 'refer to · suffer from · warn against', example: 'Ich beziehe mich auf Ihren Brief.' },
    ],
  },
  {
    id: 'I',
    code: 'I',
    titleDe: 'Weitere unverzichtbare B2-Strukturen',
    titleFr: 'I. Autres notions grammaticales indispensables',
    titleEn: 'I. Further Essential B2 Grammar Topics',
    summaryFr: 'Checklist complète des 20 structures complémentaires du programme B2.',
    summaryEn: 'Complete checklist of the 20 supplementary B2 grammar structures.',
    points: [
      { name: 'Relativsätze mit Präpositionen / was / wo', structure: 'das Thema, über das … / alles, was …', usageFr: 'Relatives prépositionnelles et neutres', usageEn: 'Prepositional & was/wo relatives', example: 'Alles, was wir besprochen haben, steht im Protokoll.' },
      { name: 'Genitiv, Adjektivdeklination & Partizipialattribute', structure: 'trotz des schlechten Wetters', usageFr: 'Déclinaison avancée et épithètes participiales', usageEn: 'Genitive & advanced adjective declension', example: 'Die vom Team entwickelten Konzepte greifen.' },
      { name: 'Korrelate & Pronominaladverbien', structure: 'es, daran, darauf + dass/zu', usageFr: 'Annonce d’une subordonnée par daran/darauf', usageEn: 'Correlates & pronominal adverbs', example: 'Wir achten darauf, pünktlich zu liefern.' },
      { name: 'Nomen-Verb-Verbindungen & Satzklammer', structure: 'in Betracht ziehen, Kritik üben', usageFr: 'Locutions verbo-nominales et parenthèse phrastique', usageEn: 'Light verb constructions & word order', example: 'Man sollte alle Optionen in Betracht ziehen.' },
      { name: 'Vergleichssätze & Negation/Einschränkung', structure: 'je … desto · als ob · kaum / lediglich', usageFr: 'Comparaisons graduées et nuance négative', usageEn: 'Comparative clauses & restriction', example: 'Je mehr man übt, desto sicherer spricht man.' },
    ],
  },
];

export const B2_VOCAB_CATEGORIES: B2VocabCategory[] = [
  { id: 1, nameDe: 'Bildung', nameFr: '1. Éducation', nameEn: '1. Education', words: [{ de: 'das Bildungssystem', fr: 'le système éducatif', en: 'education system', example: 'Das deutsche Bildungssystem ist föderal organisiert.' }, { de: 'der Lernstoff', fr: 'le contenu du cours', en: 'study material', example: 'Der Lernstoff wird Schritt für Schritt vertieft.' }, { de: 'der Leistungsdruck', fr: 'la pression de performance', en: 'pressure to perform', example: 'Viele Studierende spüren hohen Leistungsdruck.' }] },
  { id: 2, nameDe: 'Beruf', nameFr: '2. Métier & carrière', nameEn: '2. Career', words: [{ de: 'das Arbeitsverhältnis', fr: 'la relation de travail', en: 'employment relationship', example: 'Ein unbefristetes Arbeitsverhältnis bietet Sicherheit.' }, { de: 'die Fachkenntnisse', fr: 'les compétences techniques', en: 'specialist expertise', example: 'Fundierte Fachkenntnisse sind gefragt.' }, { de: 'die Bewerbung', fr: 'la candidature', en: 'application', example: 'Ihre Bewerbung hat uns überzeugt.' }] },
  { id: 3, nameDe: 'Gesundheit', nameFr: '3. Santé', nameEn: '3. Health', words: [{ de: 'die Gesundheitsvorsorge', fr: 'la prévention santé', en: 'preventive care', example: 'Regelmäßige Checks gehören zur Gesundheitsvorsorge.' }, { de: 'die Beschwerden (Pl.)', fr: 'les troubles / symptômes', en: 'symptoms / complaints', example: 'Bei anhaltenden Beschwerden hilft ein Arztbesuch.' }, { de: 'die Behandlung', fr: 'le traitement', en: 'treatment', example: 'Die Behandlung zeigte schnell Wirkung.' }] },
  { id: 4, nameDe: 'Pflege', nameFr: '4. Soins', nameEn: '4. Caregiving', words: [{ de: 'die Pflegebedürftigkeit', fr: 'le besoin de soins', en: 'need for care', example: 'Im Alter steigt oft die Pflegebedürftigkeit.' }, { de: 'die Betreuung', fr: 'l’accompagnement', en: 'care / support', example: 'Eine liebevolle Betreuung entlastet Familien.' }, { de: 'die Angehörigen (Pl.)', fr: 'les proches / famille', en: 'relatives', example: 'Viele Angehörige pflegen zu Hause.' }] },
  { id: 5, nameDe: 'Umwelt', nameFr: '5. Environnement', nameEn: '5. Environment', words: [{ de: 'die Umweltbelastung', fr: 'la pression écologique', en: 'environmental strain', example: 'Weniger Verkehr senkt die Umweltbelastung.' }, { de: 'der Klimaschutz', fr: 'la protection du climat', en: 'climate protection', example: 'Klimaschutz erfordert globale Lösungen.' }, { de: 'die Nachhaltigkeit', fr: 'la durabilité', en: 'sustainability', example: 'Nachhaltigkeit prägt moderne Städte.' }] },
  { id: 6, nameDe: 'Technik', nameFr: '6. Technologie', nameEn: '6. Technology', words: [{ de: 'die Digitalisierung', fr: 'la numérisation', en: 'digitalization', example: 'Die Digitalisierung verändert ganze Branchen.' }, { de: 'die Datenverarbeitung', fr: 'le traitement des données', en: 'data processing', example: 'Sichere Datenverarbeitung ist Pflicht.' }, { de: 'die Innovation', fr: 'l’innovation', en: 'innovation', example: 'Forschung fördert technische Innovation.' }] },
  { id: 7, nameDe: 'Gesellschaft', nameFr: '7. Société', nameEn: '7. Society', words: [{ de: 'der Zusammenhalt', fr: 'la cohésion', en: 'cohesion', example: 'Solidarität stärkt den sozialen Zusammenhalt.' }, { de: 'die Gleichstellung', fr: 'l’égalité', en: 'equality', example: 'Gleichstellung im Beruf bleibt ein Ziel.' }, { de: 'die Verantwortung', fr: 'la responsabilité', en: 'responsibility', example: 'Wir alle tragen gesellschaftliche Verantwortung.' }] },
  { id: 8, nameDe: 'Politik', nameFr: '8. Politique', nameEn: '8. Politics', words: [{ de: 'die Demokratie', fr: 'la démocratie', en: 'democracy', example: 'Freie Wahlen sichern die Demokratie.' }, { de: 'die Gesetzgebung', fr: 'la législation', en: 'legislation', example: 'Das Parlament ist für die Gesetzgebung zuständig.' }, { de: 'die Bürgerrechte', fr: 'les droits civiques', en: 'civil rights', example: 'Grund- und Bürgerrechte sind geschützt.' }] },
  { id: 9, nameDe: 'Wirtschaft', nameFr: '9. Économie', nameEn: '9. Economy', words: [{ de: 'die Kaufkraft', fr: 'le pouvoir d’achat', en: 'purchasing power', example: 'Hohe Preise schwächen die Kaufkraft.' }, { de: 'die Inflation', fr: 'l’inflation', en: 'inflation', example: 'Die Inflation beeinflusst Sparpläne.' }, { de: 'der Wettbewerb', fr: 'la concurrence', en: 'competition', example: 'Fairer Wettbewerb belebt den Markt.' }] },
  { id: 10, nameDe: 'Finanzen', nameFr: '10. Finances', nameEn: '10. Finance', words: [{ de: 'die Einnahmen (Pl.)', fr: 'les recettes / revenus', en: 'revenue / income', example: 'Die Einnahmen müssen die Kosten decken.' }, { de: 'die Ausgaben (Pl.)', fr: 'les dépenses', en: 'expenses', example: 'Ein Budget hilft, Ausgaben zu planen.' }, { de: 'die Verschuldung', fr: 'l’endettement', en: 'debt', example: 'Unnötige Verschuldung sollte man vermeiden.' }] },
  { id: 11, nameDe: 'Medien', nameFr: '11. Médias', nameEn: '11. Media', words: [{ de: 'die Berichterstattung', fr: 'le traitement médiatique', en: 'reporting', example: 'Objektive Berichterstattung schafft Vertrauen.' }, { de: 'die Nachrichten (Pl.)', fr: 'les actualités', en: 'news', example: 'Ich informiere mich morgens über die Nachrichten.' }, { de: 'die Desinformation', fr: 'la désinformation', en: 'disinformation', example: 'Faktenchecks entlarven Desinformation.' }] },
  { id: 12, nameDe: 'Wohnen', nameFr: '12. Logement', nameEn: '12. Housing', words: [{ de: 'der Mietvertrag', fr: 'le contrat de bail', en: 'rental contract', example: 'Prüfen Sie alle Klauseln im Mietvertrag.' }, { de: 'der Wohnraum', fr: 'le logement / surface', en: 'living space', example: 'In Metropolen fehlt bezahlbarer Wohnraum.' }, { de: 'die Lebensbedingungen', fr: 'les conditions de vie', en: 'living conditions', example: 'Gute Infrastruktur verbessert die Lebensbedingungen.' }] },
  { id: 13, nameDe: 'Ernährung', nameFr: '13. Alimentation', nameEn: '13. Nutrition', words: [{ de: 'die Nährstoffe (Pl.)', fr: 'les nutriments', en: 'nutrients', example: 'Frisches Gemüse liefert wichtige Nährstoffe.' }, { de: 'das Essverhalten', fr: 'les habitudes alimentaires', en: 'eating habits', example: 'Stress verändert oft unser Essverhalten.' }, { de: 'die Mangelernährung', fr: 'la malnutrition', en: 'malnutrition', example: 'Einseitige Kost kann zu Mangelernährung führen.' }] },
  { id: 14, nameDe: 'Sport', nameFr: '14. Sport', nameEn: '14. Sports', words: [{ de: 'die Ausdauer', fr: 'l’endurance', en: 'endurance', example: 'Laufen trainiert Herz und Ausdauer.' }, { de: 'die Leistungsfähigkeit', fr: 'la capacité / performance', en: 'performance capacity', example: 'Erholung erhält die Leistungsfähigkeit.' }, { de: 'die Bewegung', fr: 'l’activité physique', en: 'physical activity', example: 'Tägliche Bewegung beugt Rückenschmerzen vor.' }] },
  { id: 15, nameDe: 'Reisen', nameFr: '15. Voyages', nameEn: '15. Travel', words: [{ de: 'die Unterkunft', fr: 'l’hébergement', en: 'accommodation', example: 'Wir haben eine zentrale Unterkunft gebucht.' }, { de: 'der Aufenthalt', fr: 'le séjour', en: 'stay', example: 'Während meines Aufenthalts in Wien besuchte ich Museen.' }, { de: 'das Verkehrsmittel', fr: 'le moyen de transport', en: 'means of transport', example: 'Der Zug ist ein klimafreundliches Verkehrsmittel.' }] },
  { id: 16, nameDe: 'Kultur', nameFr: '16. Culture', nameEn: '16. Culture', words: [{ de: 'das Brauchtum', fr: 'les coutumes', en: 'customs', example: 'Regionale Feste pflegen altes Brauchtum.' }, { de: 'das Kulturerbe', fr: 'le patrimoine culturel', en: 'cultural heritage', example: 'Museen schützen unser gemeinsames Kulturerbe.' }, { de: 'die Vielfalt', fr: 'la diversité', en: 'diversity', example: 'Kulturelle Vielfalt bereichert jede Stadt.' }] },
  { id: 17, nameDe: 'Wissenschaft', nameFr: '17. Science', nameEn: '17. Science', words: [{ de: 'die Forschung', fr: 'la recherche', en: 'research', example: 'Medizinische Forschung rettet Leben.' }, { de: 'die Erkenntnisse (Pl.)', fr: 'les découvertes / résultats', en: 'findings', example: 'Neue Erkenntnisse wurden gestern vorgestellt.' }, { de: 'die Entwicklung', fr: 'le développement', en: 'development', example: 'Die technische Entwicklung schreitet rasant voran.' }] },
  { id: 18, nameDe: 'Familie', nameFr: '18. Famille', nameEn: '18. Family', words: [{ de: 'die Erziehung', fr: 'l’éducation familiale', en: 'upbringing', example: 'Geduld ist ein Kernpunkt der Erziehung.' }, { de: 'das Zusammenleben', fr: 'la cohabitation / vie commune', en: 'living together', example: 'Respekt erleichtert das familiäre Zusammenleben.' }, { de: 'die Generationen', fr: 'les générations', en: 'generations', example: 'Alle Generationen können voneinander lernen.' }] },
  { id: 19, nameDe: 'Migration', nameFr: '19. Migration', nameEn: '19. Migration', words: [{ de: 'die Integration', fr: 'l’intégration', en: 'integration', example: 'Sprachkurse erleichtern die Integration.' }, { de: 'die Einwanderung', fr: 'l’immigration', en: 'immigration', example: 'Qualifizierte Einwanderung hilft dem Arbeitsmarkt.' }, { de: 'die Anpassung', fr: 'l’adaptation', en: 'adaptation', example: 'Kulturelle Anpassung braucht Zeit und Offenheit.' }] },
  { id: 20, nameDe: 'Kommunikation', nameFr: '20. Communication', nameEn: '20. Communication', words: [{ de: 'das Missverständnis', fr: 'le malentendu', en: 'misunderstanding', example: 'Rückfragen klären ein Missverständnis rasch.' }, { de: 'die Verständigung', fr: 'la compréhension / entente', en: 'mutual understanding', example: 'Klare Sprache fördert die Verständigung.' }, { de: 'der Ausdruck', fr: 'l’expression', en: 'expression', example: 'Auf B2 achtet man auf präzisen Ausdruck.' }] },
  { id: 21, nameDe: 'Konflikte', nameFr: '21. Conflits', nameEn: '21. Conflicts', words: [{ de: 'die Auseinandersetzung', fr: 'la confrontation / débat', en: 'dispute / engagement', example: 'Eine faire Auseinandersetzung bleibt sachlich.' }, { de: 'der Kompromiss', fr: 'le compromis', en: 'compromise', example: 'Beide Seiten fanden einen tragfähigen Kompromiss.' }, { de: 'die Lösung', fr: 'la solution', en: 'solution', example: 'Wir arbeiten gemeinsam an einer Lösung.' }] },
  { id: 22, nameDe: 'Recht', nameFr: '22. Droit', nameEn: '22. Law', words: [{ de: 'die Vorschriften (Pl.)', fr: 'les règlements', en: 'regulations', example: 'Sicherheitsvorschriften müssen eingehalten werden.' }, { de: 'die Verpflichtungen', fr: 'les obligations', en: 'obligations', example: 'Der Vertrag nennt Rechte und Verpflichtungen.' }, { de: 'die Ansprüche (Pl.)', fr: 'les droits / prétentions', en: 'claims / entitlements', example: 'Kunden können gesetzliche Ansprüche geltend machen.' }] },
  { id: 23, nameDe: 'Natur', nameFr: '23. Nature', nameEn: '23. Nature', words: [{ de: 'die Artenvielfalt', fr: 'la biodiversité', en: 'biodiversity', example: 'Wälder schützen eine reiche Artenvielfalt.' }, { de: 'der Lebensraum', fr: 'l’habitat naturel', en: 'natural habitat', example: 'Flüsse sind Lebensraum für viele Tiere.' }, { de: 'die Ressourcen (Pl.)', fr: 'les ressources', en: 'resources', example: 'Wir müssen natürliche Ressourcen schonen.' }] },
  { id: 24, nameDe: 'Konsum', nameFr: '24. Consommation', nameEn: '24. Consumption', words: [{ de: 'das Verbraucherverhalten', fr: 'le comportement d’achat', en: 'consumer behavior', example: 'Nachhaltigkeit prägt zunehmend das Verbraucherverhalten.' }, { de: 'die Kaufentscheidung', fr: 'la décision d’achat', en: 'purchasing decision', example: 'Bewertungen beeinflussen jede Kaufentscheidung.' }, { de: 'die Werbung', fr: 'la publicité', en: 'advertising', example: 'Werbung weckt oft künstliche Bedürfnisse.' }] },
  { id: 25, nameDe: 'Zukunft', nameFr: '25. Avenir', nameEn: '25. Future', words: [{ de: 'die Perspektiven (Pl.)', fr: 'les perspectives', en: 'perspectives / outlook', example: 'Gute Deutschkenntnisse öffnen neue Perspektiven.' }, { de: 'die Herausforderungen', fr: 'les défis', en: 'challenges', example: 'Gemeinsam meistern wir globale Herausforderungen.' }, { de: 'die Möglichkeiten (Pl.)', fr: 'les possibilités', en: 'opportunities', example: 'Digitale Bildung bietet vielfältige Möglichkeiten.' }] },
];

export const B2_REDEMITTEL: B2RedemittelGroup[] = [
  {
    id: 'opinion',
    titleFr: 'Exprimer son opinion',
    titleEn: 'Expressing an opinion',
    titleDe: 'Meinung äußern',
    phrases: [
      { de: 'Meiner Ansicht nach …', fr: 'À mon avis …', en: 'In my view …' },
      { de: 'Meines Erachtens …', fr: 'Selon moi / à mon sens …', en: 'In my estimation …' },
      { de: 'Ich bin der Auffassung, dass …', fr: 'Je suis d’avis que …', en: 'I am of the opinion that …' },
      { de: 'Ich vertrete die Meinung, dass …', fr: 'Je défends l’opinion que …', en: 'I hold the view that …' },
      { de: 'Aus meiner Sicht …', fr: 'De mon point de vue …', en: 'From my perspective …' },
    ],
  },
  {
    id: 'agree',
    titleFr: 'Être d’accord',
    titleEn: 'Expressing agreement',
    titleDe: 'Zustimmen',
    phrases: [
      { de: 'Da stimme ich dir vollkommen zu.', fr: 'Je suis tout à fait d’accord avec toi.', en: 'I completely agree with you.' },
      { de: 'Dem kann ich nur zustimmen.', fr: 'Je ne peux qu’approuver cela.', en: 'I can only agree with that.' },
      { de: 'Das sehe ich genauso.', fr: 'Je vois les choses exactement pareil.', en: 'I see it the exact same way.' },
      { de: 'Ich teile diese Ansicht.', fr: 'Je partage cet avis.', en: 'I share this view.' },
    ],
  },
  {
    id: 'disagree',
    titleFr: 'Exprimer son désaccord',
    titleEn: 'Expressing disagreement',
    titleDe: 'Widersprechen',
    phrases: [
      { de: 'Da bin ich anderer Meinung.', fr: 'Je suis d’un autre avis.', en: 'I am of a different opinion.' },
      { de: 'Dem kann ich nicht ganz zustimmen.', fr: 'Je ne peux pas entièrement approuver.', en: 'I cannot quite agree with that.' },
      { de: 'Ich sehe das etwas anders.', fr: 'Je vois cela un peu différemment.', en: 'I see that somewhat differently.' },
      { de: 'Dieser Auffassung kann ich nicht folgen.', fr: 'Je ne peux pas suivre cette opinion.', en: 'I cannot follow that view.' },
    ],
  },
  {
    id: 'proscons',
    titleFr: 'Présenter avantages & inconvénients',
    titleEn: 'Presenting pros & cons',
    titleDe: 'Vor- und Nachteile abwägen',
    phrases: [
      { de: 'Ein wesentlicher Vorteil besteht darin, dass …', fr: 'Un avantage majeur réside dans le fait que …', en: 'A major advantage is that …' },
      { de: 'Ein entscheidender Nachteil ist …', fr: 'Un inconvénient décisif est …', en: 'A decisive drawback is …' },
      { de: 'Einerseits …, andererseits …', fr: 'D’un côté …, d’un autre côté …', en: 'On the one hand …, on the other hand …' },
      { de: 'Auf der einen Seite …, auf der anderen Seite …', fr: 'D’une part …, d’autre part …', en: 'On one side …, on the other side …' },
    ],
  },
  {
    id: 'examples',
    titleFr: 'Donner des exemples',
    titleEn: 'Giving examples',
    titleDe: 'Beispiele anführen',
    phrases: [
      { de: 'Ein gutes Beispiel dafür ist …', fr: 'Un bon exemple en est …', en: 'A good example of this is …' },
      { de: 'Dies lässt sich anhand von … verdeutlichen.', fr: 'Cela s’illustre à l’aide de …', en: 'This can be illustrated using …' },
      { de: 'Beispielsweise …', fr: 'Par exemple …', en: 'For example …' },
      { de: 'Das zeigt sich besonders bei …', fr: 'Cela se manifeste surtout chez/dans …', en: 'This is especially evident in …' },
    ],
  },
  {
    id: 'conclude',
    titleFr: 'Conclure',
    titleEn: 'Concluding',
    titleDe: 'Zusammenfassen & schließen',
    phrases: [
      { de: 'Zusammenfassend lässt sich sagen, dass …', fr: 'En résumé, on peut dire que …', en: 'In summary, it can be said that …' },
      { de: 'Abschließend möchte ich betonen, dass …', fr: 'En conclusion, je tiens à souligner que …', en: 'Finally, I would like to emphasize that …' },
      { de: 'Alles in allem bin ich der Meinung, dass …', fr: 'Tout bien considéré, je pense que …', en: 'All in all, I believe that …' },
    ],
  },
];

export const B2_CORE_VERBS: B2VerbEntry[] = [
  { de: 'berücksichtigen', fr: 'prendre en considération', en: 'to take into consideration', example: 'Wir müssen alle Argumente berücksichtigen.' },
  { de: 'gewährleisten', fr: 'garantir / assurer', en: 'to guarantee / ensure', example: 'Die Firma muss hohe Qualität gewährleisten.' },
  { de: 'bewältigen', fr: 'surmonter', en: 'to overcome / cope with', example: 'Gemeinsam können wir diese Krise bewältigen.' },
  { de: 'ermöglichen', fr: 'permettre', en: 'to enable / make possible', example: 'Stipendien ermöglichen ein Auslandsstudium.' },
  { de: 'vermeiden', fr: 'éviter', en: 'to avoid', example: 'Klare Absprachen helfen, Fehler zu vermeiden.' },
  { de: 'voraussetzen', fr: 'présupposer / exiger', en: 'to presuppose / require', example: 'Diese Stelle setzt B2-Kenntnisse voraus.' },
  { de: 'beeinträchtigen', fr: 'affecter / nuire à', en: 'to impair / affect', example: 'Lärm kann die Konzentration beeinträchtigen.' },
  { de: 'fördern', fr: 'encourager / promouvoir', en: 'to promote / encourage', example: 'Sport fördert die Gesundheit.' },
  { de: 'verhindern', fr: 'empêcher', en: 'to prevent', example: 'Regeln sollen Unfälle verhindern.' },
  { de: 'sich bemühen', fr: 's’efforcer', en: 'to make an effort', example: 'Ich bemühe mich um eine schnelle Lösung.' },
  { de: 'sich auseinandersetzen (mit)', fr: 'examiner / se confronter à', en: 'to engage critically with', example: 'Wir setzen uns mit diesem Thema auseinander.' },
  { de: 'nachweisen', fr: 'démontrer / prouver', en: 'to prove / verify', example: 'Die Studie konnte den Effekt klar nachweisen.' },
  { de: 'beitragen (zu)', fr: 'contribuer à', en: 'to contribute to', example: 'Jeder kann zum Umweltschutz beitragen.' },
  { de: 'vorausgehen', fr: 'précéder', en: 'to precede', example: 'Einer Entscheidung geht oft eine lange Debatte voraus.' },
  { de: 'nachvollziehen', fr: 'comprendre / suivre le raisonnement', en: 'to understand / follow', example: 'Ich kann Ihren Standpunkt gut nachvollziehen.' },
  { de: 'hervorheben', fr: 'mettre en évidence', en: 'to emphasize / highlight', example: 'Die Autorin hebt zwei zentrale Aspekte hervor.' },
  { de: 'feststellen', fr: 'constater', en: 'to note / establish', example: 'Zusammenfassend lässt sich feststellen, dass …' },
  { de: 'einschätzen', fr: 'évaluer', en: 'to assess / estimate', example: 'Wie schätzen Sie die aktuelle Lage ein?' },
  { de: 'überzeugen', fr: 'convaincre', en: 'to convince', example: 'Seine sachlichen Argumente haben alle überzeugt.' },
];

export const B2_FINAL_EXAM_QUESTIONS: B2Question[] = [
  {
    prompt: '1. [Grammatik · Konjunktiv II] Wenn ich rechtzeitig informiert worden ___, hätte ich anders geplant.',
    options: ['wäre', 'bin', 'würde'],
    answerIndex: 0,
    explanationFr: 'Plusquamperfekt Konjunktiv II au passif : wäre … worden.',
    explanationEn: 'Past subjunctive passive uses wäre … worden.',
  },
  {
    prompt: '2. [Grammatik · Präposition] ___ der steigenden Nachfrage wurden zusätzliche Kurse eröffnet.',
    options: ['Aufgrund', 'Obwohl', 'Sodass'],
    answerIndex: 0,
    explanationFr: '« Aufgrund » + génitif introduit la cause nominale.',
    explanationEn: '« Aufgrund » + genitive introduces a noun-phrase cause.',
  },
  {
    prompt: '3. [Grammatik · Infinitiv] Er verließ das Büro, ___ sich von seinen Kollegen zu verabschieden.',
    options: ['ohne', 'damit', 'sodass'],
    answerIndex: 0,
    explanationFr: '« ohne … zu + Infinitiv » = sans + infinitif.',
    explanationEn: '« ohne … zu » expresses "without doing".',
  },
  {
    prompt: '4. [Grammatik · Verb + Präposition] Unsere Forschung stützt sich ___ aktuelle Umfragedaten.',
    options: ['auf', 'über', 'unter'],
    answerIndex: 0,
    explanationFr: 'sich stützen auf + Akkusativ.',
    explanationEn: 'sich stützen takes auf + accusative.',
  },
  {
    prompt: '5. [Wortschatz] Welche Maßnahme hilft Unternehmen, Qualität dauerhaft zu ___?',
    options: ['gewährleisten', 'beeinträchtigen', 'vermeiden'],
    answerIndex: 0,
    explanationFr: '« gewährleisten » = garantir / assurer.',
    explanationEn: '« gewährleisten » means to guarantee/ensure.',
  },
  {
    prompt: '6. [Passiv · Perfekt] Die neuen Richtlinien sind gestern offiziell veröffentlicht ___.',
    options: ['worden', 'geworden', 'werden'],
    answerIndex: 0,
    explanationFr: 'Au Perfekt du Vorgangspassiv, on utilise « worden » (sans ge-).',
    explanationEn: 'Perfekt passive uses « worden » without ge-.',
  },
  {
    prompt: '7. [Prüfungsformat] Wie lange dauert Goethe-Zertifikat B2 Schreiben (Erwachsene)?',
    options: [
      '75 Minuten (Forumsbeitrag + formelle Nachricht)',
      '20 Minuten (nur Lückentext)',
      '45 Minuten (nur mündlich)',
    ],
    answerIndex: 0,
    explanationFr: 'Format officiel Goethe B2 Schreiben : 75 minutes, 2 parties.',
    explanationEn: 'Goethe B2 Schreiben officially lasts 75 minutes.',
  },
  {
    prompt: '8. [Redemittel] Welche Formel passt zu einer differenzierten Schlussfolgerung?',
    options: [
      'Zusammenfassend lässt sich feststellen, dass …',
      'Ich fange jetzt gerade erst an.',
      'Bis morgen früh um acht!',
    ],
    answerIndex: 0,
    explanationFr: '« Zusammenfassend lässt sich feststellen, dass … » conclut formellement.',
    explanationEn: 'Standard B2 formal conclusion opener.',
  },
];

export function evaluateInternalBand(scorePct: number): {
  bandFr: string;
  bandEn: string;
  bandDe: string;
  adviceFr: string;
  adviceEn: string;
  adviceDe: string;
  tone: 'emerald' | 'blue' | 'amber' | 'rose';
} {
  if (scorePct >= 80) {
    return {
      bandFr: '80–100 % · Très bonne maîtrise',
      bandEn: '80–100% · Very strong mastery',
      bandDe: '80–100 % · Sehr gute Beherrschung',
      adviceFr: 'Vous maîtrisez les objectifs de ce test interne.',
      adviceEn: 'You have mastered the objectives of this internal check.',
      adviceDe: 'Du beherrschst die Lernziele dieses Modultests sicher.',
      tone: 'emerald',
    };
  }
  if (scorePct >= 70) {
    return {
      bandFr: '70–79 % · Bon niveau',
      bandEn: '70–79% · Good level',
      bandDe: '70–79 % · Gutes Niveau',
      adviceFr: 'Bon résultat. Quelques nuances grammaticales restent à affiner.',
      adviceEn: 'Good result. A few grammar nuances can be polished.',
      adviceDe: 'Gutes Ergebnis. Einzelne Details lassen sich noch verfeinern.',
      tone: 'blue',
    };
  }
  if (scorePct >= 60) {
    return {
      bandFr: '60–69 % · À renforcer',
      bandEn: '60–69% · Needs reinforcement',
      bandDe: '60–69 % · Ausbaufähig',
      adviceFr: 'Révision recommandée sur les exemples et les exercices du module.',
      adviceEn: 'Review of the module examples and exercises is recommended.',
      adviceDe: 'Eine Wiederholung der Beispiele und Übungen wird empfohlen.',
      tone: 'amber',
    };
  }
  return {
    bandFr: '0–59 % · Insuffisant',
    bandEn: '0–59% · Insufficient',
    bandDe: '0–59 % · Noch nicht ausreichend',
    adviceFr: 'Reprenez les leçons et règles grammaticales concernées avant de re-tester.',
    adviceEn: 'Revisit the lesson rules and audio samples before retaking.',
    adviceDe: 'Wiederhole die betreffenden Lektionen vor dem nächsten Versuch.',
    tone: 'rose',
  };
}

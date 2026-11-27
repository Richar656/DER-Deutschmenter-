import type {
  PremiumGrammarPoint,
  PremiumGrammarSection,
  PremiumLevelCode,
  PremiumModule,
  PremiumQuestion,
} from './premiumTypes';
import type { AppLang } from '../lib/progressStore';

export const MODULE_EXPLANATION_EN: Record<string, string> = {
  // A1
  a1p_m1:
    'In German statements and W-questions, the conjugated verb always takes Position 2. Use “du” with friends and “Sie” (capitalized) with adults or strangers; “sprechen” shifts e → i for du/er/sie/es (sprichst, spricht).',
  a1p_m2:
    'Use “sein” (not “haben”) to state age: “Ich bin 22 Jahre alt.” Choose the possessive stem by owner (er → sein, sie → ihr) and add -e for feminine or plural nouns; answer negative yes/no questions positively with “doch”.',
  a1p_m3:
    'Transitive verbs (kaufen, essen, trinken, nehmen, möchten) govern the accusative case, where only masculine singular changes: der → den, ein → einen, kein → keinen. Use “kein” before nouns and “nicht” before verbs or adjectives.',
  a1p_m4:
    'Careful: “halb acht” means 7:30 (half an hour before 8). Use “um” for clock times, “am” for days and times of day, “im” for months, and “in der Nacht”. Separable prefixes and modal infinitives go to the very end of the clause.',
  a1p_m5:
    'For static location (“Wo?”), prepositions like in, an, auf, bei take the dative case (der/das → dem, die → der: in der Küche, im Zimmer). Use “nach” for cities/countries, “zu” (zum/zur) for buildings/people, and “es gibt” + accusative.',
  a1p_m6:
    'Express liking an activity with “gern – lieber – am liebsten” (never *ich liebe spielen*). Modals “wollen” and “dürfen” share the stem form for ich and er/sie/es (will, darf). “und, aber, oder, denn” sit in Position 0 without changing V2 word order.',
  a1p_m7:
    'Verbs like “gefallen, passen, stehen, wehtun” take dative pronouns (mir, dir, ihm, ihr, Ihnen). Use “sollen” (ich/er soll) for doctor’s advice, leave predicate adjectives invariable after “sein”, and omit articles before Fieber, Husten, Schnupfen.',
  a1p_m8:
    'In the Perfekt past tense, “haben” or “sein” occupies Position 2 while Partizip II goes to the end. Movement verbs (fahren, fliegen, kommen) and “bleiben” take “sein”. In daily speech, use Präteritum “war” and “hatte” directly.',

  // A2
  a2p_m1:
    'In the Perfekt tense, haben or sein sits in position 2 and the Partizip II goes to the end. Use “sein” for verbs of movement (gehen, fahren) or change of state, plus sein and bleiben.',
  a2p_m2:
    'After “weil, dass, wenn, ob”, add a comma and send the conjugated verb to the end. By contrast, “denn” keeps normal word order (verb in position 2).',
  a2p_m3:
    'The prepositions “aus, bei, mit, nach, seit, von, zu” ALWAYS require the dative: der/das → dem, die → der, plural → den (+ -n on the noun).',
  a2p_m4:
    'The 9 two-way prepositions take dative for static location (Wo? liegt/steht) and accusative for directional movement (Wohin? legt/stellt).',
  a2p_m5:
    'For superiority, use comparative + “als” (schneller als). For equality, use “so … wie”. Irregular forms: gut → besser → am besten; gern → lieber → am liebsten.',
  a2p_m6:
    'In professional contexts, soften requests with “Könnten Sie …?” or “Würden Sie …?” followed by the infinitive at the end.',
  a2p_m7:
    'Reflexive verbs take a reflexive pronoun: mich, dich, sich, uns, euch, sich. Example: “Ich freue mich auf das Wochenende!”.',
  a2p_m8:
    'Several essential verbs always take the dative: helfen, danken, gefallen, gehören, schmecken. Pronouns: mir, dir, ihm, ihr, uns, euch, ihnen/Ihnen.',
  a2p_m9:
    'In indirect questions (Wissen Sie, ob / wann …), the verb moves to the end. When “deshalb” or “trotzdem” opens the clause, the verb remains in position 2.',
  a2p_m10:
    'A relative clause begins with a relative pronoun (der, die, das, den) after a comma and sends the conjugated verb to the end.',
  a2p_m11:
    'In A2 reading and listening exams, the right answer often paraphrases the text using synonyms (e.g., “preiswert” = “nicht teuer”, “erst ab 15 Uhr” = “am Morgen geschlossen”).',
  a2p_m12:
    'For A2 collaborative speaking tasks, use: “Hast du am Samstag Zeit?”, “Wir könnten zusammen …”, “Einverstanden, machen wir das so!”.',

  // B1
  b1p_m1:
    'To mark an earlier event in the past, use “nachdem” + Plusquamperfekt (hatte/war + Partizip II), while the main clause uses Präteritum or Perfekt.',
  b1p_m2:
    'At work, Konjunktiv II (könnten, würden, hätten, wären) lets you make polite, tactful, and professional requests.',
  b1p_m3:
    'In a relative clause, the case of the relative pronoun depends on its grammatical role (or preposition) inside the relative clause: “der Nachbar, dem ich geholfen habe”.',
  b1p_m4:
    '“obwohl” sends the conjugated verb to the end of the clause, whereas “trotzdem” keeps verb-second (V2) inversion in the main clause.',
  b1p_m5:
    'Same subject → “um … zu + infinitive”. Different subjects → “damit + conjugated verb at the end”.',
  b1p_m6:
    'The process passive highlights the action rather than the doer: “Der Zug wird umgeleitet” (present), “Der Flug wurde annulliert” (past).',
  b1p_m7:
    'In polished B1/B2 writing, “wegen” and “trotz” govern the genitive case: “trotz des schlechten Wetters”.',
  b1p_m8:
    'Two-part connectors structure spoken and written arguments cleanly: sowohl … als auch, weder … noch, entweder … oder.',
  b1p_m9:
    'For things or ideas (never for people), combine da(r)- or wo(r)- with the preposition: “Ich freue mich darauf”, “Woran denkst du?”.',
  b1p_m10:
    'When a sentence already has an accusative object, the reflexive pronoun switches to dative: “Ich stelle mir vor / Ich merke mir das”.',
  b1p_m11:
    'After definite articles (der/die/das), adjectives take -e or -en endings. “sodass” introduces the direct consequence of a fact.',
  b1p_m12:
    'In Goethe B1 Lesen, read the question first and scan for synonyms rather than identical words. In telc Sprachbausteine, always check case and verb position.',
  b1p_m13:
    'In Goethe B1 Schreiben (60 min), you complete 3 mandatory tasks: a friendly email (~80 words), a forum opinion (~80 words), and a short formal note (~40 words). Cover every bullet point!',
  b1p_m14:
    'In Goethe B1 Sprechen: Part 1 = joint planning (trip, party, gift); Part 2 = short presentation (intro, personal experience, home country, pros/cons, conclusion); Part 3 = feedback & follow-up question.',

  // B2
  b2p_m1:
    'At B2 level, avoid blunt phrasing. Use “I-statements” (Ich-Botschaften) and Konjunktiv II (Könnten wir … / Es wäre mir wichtig, dass …) to resolve tensions constructively.',
  b2p_m2:
    'In German-speaking countries, dual vocational training (company practice + vocational school) is highly valued alongside university study. Qualification and application vocabulary is central at B2.',
  b2p_m3:
    'Remote work, employment contracts, and work-life balance are core B2 exam topics. Master balanced expressions for weighing advantages and disadvantages.',
  b2p_m4:
    'Preventive health covers nutrition, exercise, sleep, and mental wellbeing. Master key verbs: leiden unter + Dat. (to suffer from) and beitragen zu + Dat. (to contribute to).',
  b2p_m5:
    'When discussing ecology at B2, the passive (werden + Partizip II) and purpose clauses (um … zu / damit) allow you to describe concrete measures accurately.',
  b2p_m6:
    'To analyze tech and AI, combine data-protection vocabulary (Datenschutz) with concessive clauses (obwohl / dennoch) to present balanced arguments.',
  b2p_m7:
    'Discussions on society and cohesion require precise nouns (der Zusammenhalt, die Gleichstellung, das Ehrenamt) and verbs like “sich einsetzen für + Akk.”.',
  b2p_m8:
    'Intercultural competence means reflecting on one’s own habits and interpreting cultural differences without prejudice.',
  b2p_m9:
    'Most people in Germany rent their apartment. Terms like Kaltmiete, Warmmiete, Kaution, Nebenkostenabrechnung, and Mängelbeseitigung are essential B2 everyday vocabulary.',
  b2p_m10:
    'Economic trends are explained at B2 using causal/consecutive connectors (sodass, infolge, aufgrund) and precise verbs like “beeinträchtigen”, “gewährleisten”, and “berücksichtigen”.',
  b2p_m11:
    'For healthcare professionals and learners, clear and respectful communication—including modal infinitives “haben + zu” and “sein + zu”—is just as important as medical vocabulary.',
  b2p_m12:
    'Political and news texts frequently use Konjunktiv I for neutral reported speech (“Die Ministerin erklärte, das Gesetz trete im Juli in Kraft”) and light verb constructions.',
  b2p_m13:
    'On migration and mobility topics, combine narrative past tenses (Plusquamperfekt + nachdem) with reflections on cultural adaptation and openness.',
  b2p_m14:
    'Academic and scientific texts rely on nominal style, participial attributes, and subjective modal verbs (“Diese Methode dürfte vielversprechend sein”).',
  b2p_m15:
    'A strong B2 argument follows a clear arc: claim (These) → reason (weil/da) → concrete example (beispielsweise) → balanced counterargument (allerdings/dennoch).',
  b2p_m16:
    'Text cohesion relies on clear paragraphing (intro – body – conclusion), accurate reference words (diesbezüglich, darüber hinaus, infolgedessen), and appropriate register.',
  b2p_m17:
    'Goethe-Zertifikat B2 Lesen lasts 65 minutes across 5 parts (including regulations in Part 5). Note: telc Deutsch B2 uses a separate 90-min Reading + Sprachbausteine format—keep them distinct.',
  b2p_m18:
    'Goethe B2 Hören lasts ~40 minutes across 4 parts (dialogues, radio interview, discussion, lecture). Always listen without the transcript first to simulate real exam conditions.',
  b2p_m19:
    'In Goethe B2 Schreiben (75 min), you complete 2 mandatory tasks: Part 1 (argumentative forum post) and Part 2 (formal workplace message). In telc B2, you write either a request or complaint letter (30 min).',
  b2p_m20:
    'Goethe B2 Sprechen lasts ~15 minutes (paired exam): Part 1 (presentation) + Part 2 (discussion). Collaborative planning (“Gemeinsam etwas planen”) is great general/telc B2 practice but not part of the Goethe B2 adult exam.',

  // C1
  c1p_m1:
    'Light verb constructions (in Betracht ziehen, unter Beweis stellen, zur Verfügung stehen) carry the core meaning in the noun and characterize quality journalism and C1 academic German.',
  c1p_m2:
    'An extended participial modifier compresses an entire relative clause between article and noun: reading right-to-left from the noun unpacks it immediately.',
  c1p_m3:
    'Konjunktiv I marks neutral journalistic distance in media and reports. Whenever its form matches the indicative (especially in the plural), replace it with Konjunktiv II (hätten, wären, würden).',
  c1p_m4:
    'In subjective (epistemic) use: “dürfte” signals high probability (~75%), “muss” near certainty (~95%), “soll” hearsay, and “sich lassen + Infinitiv” smoothly replaces passive + können.',
  c1p_m5:
    'Nominal style condenses arguments using advanced genitive prepositions (angesichts, infolge, ungeachtet, zwecks + genitive) followed by abstract nouns.',
  c1p_m6:
    '“als ob” sends the Konjunktiv II verb to the end, whereas “als” alone triggers immediate verb inversion in position 2.',
  c1p_m7:
    'Correlates (es, daran, darauf, damit) anticipate a following dass-clause or infinitive phrase and are indispensable with C1 prepositional verbs.',
  c1p_m8:
    'Sentence-referring relative clauses (was, wobei, wodurch, weswegen) refer back to the entire preceding clause and always take a comma.',
  c1p_m9:
    '“insofern …, als” (insofar as) is a prized C1 argumentative marker for qualifying claims precisely instead of overgeneralizing.',
  c1p_m10:
    'Feature writing and critique avoid vague adjectives like “super/bad” in favor of analytical phrasing: “eindringlich, vielschichtig, zum Nachdenken anregend”.',
  c1p_m11:
    'C1 textual cohesion links paragraphs via precise adverbs: demzufolge (consequently), darüber hinaus (moreover), gleichwohl (nevertheless), demgegenüber (by contrast).',
  c1p_m12:
    'In Goethe C1 Lesen and telc C1 Hochschule sentence-insertion tasks, anaphoric clues (dieser, jenes, solch, dennoch) and logical connectors identify the only fitting sentence.',
  c1p_m13:
    'For C1 Schreiben success: state the thesis clearly in the intro, connect paragraphs with logical transitions, avoid lexical repetition, and synthesize rather than merely repeat in the conclusion.',
  c1p_m14:
    'At C1 oral exams, examiners expect responsive, spontaneous argumentation: concede a point (“Ich gebe Ihnen insofern recht, als…”) before introducing a nuanced counterpoint.',
};

export const GRAMMAR_SECTION_SUMMARY_DE: Record<string, string> = {
  A1_A: 'Präsensendungen (sein, heißen, sprechen mit e→i) und strikte V2-Wortstellung im Aussagesatz und in der W-Frage.',
  A1_B: 'Das Verb haben, Possessivartikel (mein/dein/sein/ihr), Pluralformen sowie ja, nein und doch.',
  A1_C: 'Der Akkusativ beim direkten Objekt (nur maskulin -en), Verneinung mit kein/nicht und essen/nehmen/möchten.',
  A1_D: 'Uhrzeiten (halb acht = 7:30), Zeitpräpositionen (um/am/im), trennbare Verben und Satzklammer mit können/müssen.',
  A1_E: 'Ortsangaben mit Dativ (in der Küche, im Zimmer), Richtung (zu vs. nach), es gibt + Akkusativ und Ordinalzahlen.',
  A1_F: 'Vorlieben mit gern–lieber–am liebsten, Modalverben wollen/dürfen und Konjunktionen auf Position 0 (und/aber/oder/denn).',
  A1_G: 'Ratschläge mit sollen, Dativpronomen (mir, dir, ihm, ihr) bei gefallen/passen/wehtun und Gesundheitssätze.',
  A1_H: 'Erzählen in der Vergangenheit mit Perfekt (haben/sein + Partizip II), Präteritum (war/hatte) und vor + Dativ.',

  A2_A: '10 Vertiefungsübungen zu haben/sein (Bewegung, Zustandswechsel, bleiben/passieren), trennbarer/untrennbarer Bildung & Präteritum.',
  A2_B: '10 Vertiefungsübungen zu Dativartikeln, Dativ-Plural (-n), allen Dativpräpositionen, Dativverben & doppeltem Objekt.',
  A2_C: '10 Vertiefungsübungen zu allen 9 Wechselpräpositionen: feste Position (Wo? + Dativ) vs. Richtung/Aktion (Wohin? + Akkusativ).',
  A2_D: 'Nebensätze mit Verb am Ende vs. konjunktionale Adverbien auf Position 1.',
  A2_E: 'Dinge vergleichen (Komparativ/Superlativ) und erste Adjektivendungen.',
  A2_F: 'Reflexivpronomen (Akk./Dat.) im Alltag und einfache Relativsätze im Nominativ und Akkusativ.',

  B1_A: 'In Nebensätzen steht das konjugierte Verb immer ganz am Ende.',
  B1_B: 'Gegensätze, Folgen und Aufzählungen auf B1-Niveau klar strukturieren.',
  B1_C: 'Vorzeitigkeit in der Vergangenheit ausdrücken mit nachdem + hatte/war + Partizip II.',
  B1_D: 'Die Handlung selbst betonen statt des Handelnden (Vorgangspassiv).',
  B1_E: 'Unverzichtbar für höfliche Bitten im Beruf, Ratschläge und irreale Wünsche.',
  B1_F: 'Genus und Numerus richten sich nach dem Nomen, der Kasus nach der Rolle im Relativsatz.',
  B1_G: 'Schwache, gemischte und starke Adjektivdeklination sowie Genitivpräpositionen.',

  B2_A: 'Vollständiger Überblick über die 12 wichtigsten Zeit- und Verbformen auf B2-Niveau.',
  B2_B: 'Bildung (würde + Infinitiv, hätte, wäre, Modalverben) und die 6 wichtigsten Gebrauchsweisen.',
  B2_C: 'Klare Unterscheidung zwischen Vorgangspassiv (werden) und Zustandspassiv (sein) in 5 Zeiten.',
  B2_D: 'Alle 12 wichtigen B2-Subjunktionen, die das konjugierte Verb ans Satzende schicken.',
  B2_E: 'Wechsel zwischen mündlichem Verbalstil und formellem/akademischem Nominalstil.',
  B2_F: 'Die 8 wichtigsten Infinitivkonstruktionen auf B2-Niveau.',
  B2_G: 'Unverzichtbare Genitiv- und Dativpräpositionen für B2-Lesetexte und formelle Schreiben.',
  B2_H: 'Die 10 am häufigsten geprüften Verben mit festen Präpositionen auf B2.',
  B2_I: 'Vollständige Checkliste der 20 ergänzenden B2-Grammatikstrukturen.',

  C1_A: 'Nebensätze präzise in kompakte Genitiv-/Dativ-Nominalgruppen umwandeln und umgekehrt.',
  C1_B: 'Ganze Relativsätze kompakt zwischen Artikel und Nomen einbetten.',
  C1_C: 'Aussagen Dritter objektiv und neutral ohne eigene Wertung wiedergeben.',
  C1_D: 'Sicherheitsgrad einer Vermutung oder Quellenbezug fein nuanciert ausdrücken.',
  C1_E: 'Einfache Verben oder schwerfälliges Passiv durch idiomatische C1-Muster ersetzen.',
  C1_F: 'Wissenschaftliche Textkonnektoren und weiterführende Relativsätze.',
  C1_G: 'Nebensätze durch Korrelate ankündigen und irreale oder proportionale Vergleiche bilden.',
};

export const GRAMMAR_POINT_USAGE_DE: Record<string, string> = {
  // A1
  A1_A_0: 'Grundlegende Vorstellungsverben im Präsens',
  A1_A_1: 'Das konjugierte Verb steht immer auf Position 2',
  A1_B_0: 'Der Besitzer bestimmt den Stamm, das Nomen die Endung (-e)',
  A1_B_1: 'Positive Antwort gegen eine verneinte Frage',
  A1_C_0: 'Nur der maskuline Artikel verändert sich im Akkusativ',
  A1_C_1: 'Verneinung von Nomen (kein) vs. Verben/Adjektiven (nicht)',
  A1_D_0: 'Uhrzeit (um), Wochentag (am), Monat (im), in der Nacht',
  A1_D_1: 'Modalverb auf Pos. 2, Infinitiv am Satzende',
  A1_E_0: 'Statische Position auf die Frage Wo?',
  A1_E_1: 'Städte/Länder mit nach, Gebäude/Personen mit zu',
  A1_F_0: 'Vorlieben abstufen statt „ich liebe + Verb“',
  A1_F_1: 'Normale V2-Wortstellung nach und, aber, oder, denn',
  A1_G_0: 'Dativobjekt nach gefallen, passen, stehen und wehtun',
  A1_G_1: 'Ärztliche Ratschläge und Schmerzangaben',
  A1_H_0: 'Bewegungsverben & bleiben mit sein, übrige meist mit haben',
  A1_H_1: 'Direkte Vergangenheitsform von sein und haben im Alltag',

  // A2
  A2_A_0: 'Ortswechsel, Zustandswechsel sowie bleiben und passieren verlangen sein',
  A2_A_1: 'Trennbare Verben nehmen -ge- nach der Vorsilbe; untrennbare & -ieren ohne ge-',
  A2_A_2: 'Bevorzugte Vergangenheitsformen für sein, haben und Modalverben',
  A2_B_0: 'Indirektes Objekt, Plural (-n) und feste Dativpräpositionen',
  A2_B_1: 'Personalpronomen nach typischen Dativverben wie helfen, danken, gefallen, passen',
  A2_B_2: 'Bei zwei Nomen steht Dativ (Person) vor Akkusativ (Sache)',
  A2_C_0: 'Statische Position / fester Ort (stehen, liegen, sitzen, hängen)',
  A2_C_1: 'Gerichtete Bewegung oder Aktion (stellen, legen, setzen, hängen, stecken)',
  A2_C_2: 'Häufige Verschmelzungen im/ins, am/ans, aufs',
  A2_D_0: 'Konjugiertes Verb am Ende des Nebensatzes',
  A2_D_1: 'Adverb auf Position 1 → Verb sofort auf Position 2',
  A2_E_0: 'Vergleiche und unregelmäßige Steigerungsformen',
  A2_E_1: 'Grundregeln der Adjektivdeklination im Nominativ, Akkusativ und Dativ',
  A2_F_0: 'Reflexive Gefühle (sich freuen auf/über) und mir/dir bei zusätzlichem Objekt',
  A2_F_1: 'Nomen durch Relativsätze im Nominativ und Akkusativ näher beschreiben',

  // B1
  B1_A_0: 'Grund / bekannte Ursache (weil / da)',
  B1_A_1: 'Einräumung / Gegensatz (obwohl)',
  B1_A_2: 'wiederholt/Zukunft (wenn) vs. einmalig in der Vergangenheit (als)',
  B1_A_3: 'Zweck bei verschiedenen Subjekten (damit) vs. gleichem Subjekt (um … zu)',
  B1_B_0: 'Dennoch (trotzdem) vs. Folge (deshalb)',
  B1_B_1: 'Beides gilt (sowohl … als auch)',
  B1_B_2: 'Steigerung / Ergänzung (nicht nur … sondern auch)',
  B1_B_3: 'Doppelte Verneinung (weder … noch) vs. Alternative (entweder … oder)',
  B1_C_0: 'Die meisten Verben bilden das Plusquamperfekt mit hatte',
  B1_C_1: 'Bewegungs- und Zustandswechselverben mit war',
  B1_C_2: 'Zeitliche Abfolge, Endpunkt und Beginn bis in die Gegenwart',
  B1_D_0: 'Vorgangspassiv in der Gegenwart',
  B1_D_1: 'Vorgangspassiv in der Vergangenheit',
  B1_D_2: 'Passiv mit Modalverben (muss/kann gemacht werden)',
  B1_E_0: 'Höfliche Bitten im Alltag und Beruf',
  B1_E_1: 'Ratschläge diplomatisch formulieren',
  B1_E_2: 'Irreale Bedingungen und Hypothesen',
  B1_F_0: 'Subjekt oder direktes Objekt im Relativsatz',
  B1_F_1: 'Nach Dativverben wie helfen, danken, gehören',
  B1_F_2: 'Präposition vor dem Relativpronomen',
  B1_G_0: 'Schwache Endungen nach der/die/das',
  B1_G_1: 'Gemischte Endungen nach ein/mein/kein',
  B1_G_2: 'Kausale, konzessive und temporale Genitivpräpositionen',

  // B2
  B2_A_0: 'Gegenwart, allgemeine Fakten und nahe Zukunft',
  B2_A_1: 'Schriftliche Erzählvergangenheit (Presse, Berichte)',
  B2_A_2: 'Mündliche Vergangenheit im Alltag',
  B2_A_3: 'Vorzeitigkeit vor einem anderen Vergangenheitsereignis',
  B2_A_4: 'Zukunftspläne und Vermutung über die Gegenwart',
  B2_A_5: 'Abgeschlossene Zukunft oder Vermutung über Vergangenes',
  B2_A_6: 'Handlung / Prozess steht im Fokus',
  B2_A_7: 'Ergebnis / Zustand nach einer Handlung',
  B2_A_8: 'Neutrale indirekte Rede (Nachrichten, Berichte)',
  B2_A_9: 'Hypothesen, Wünsche, Ratschläge und Höflichkeit',
  B2_A_10: 'Zweck, fehlende Art und Weise, Alternative',
  B2_A_11: 'Adjektivischer Gebrauch (aktiv gleichzeitig vs. abgeschlossen)',
  B2_B_0: 'Irreale Wünsche in Gegenwart oder Vergangenheit',
  B2_B_1: 'Hypothetische Bedingungssätze',
  B2_B_2: 'Diplomatische Ratschläge geben',
  B2_B_3: 'Sehr höfliche Bitten im Berufsleben',
  B2_B_4: 'Bedauern über Vergangenes ausdrücken',
  B2_C_0: 'Laufender Vorgang in der Gegenwart',
  B2_C_1: 'Abgeschlossener Vorgang in der Vergangenheit (Erzählstil)',
  B2_C_2: 'Abgeschlossener Vorgang (immer „worden“, ohne ge-)',
  B2_C_3: 'Vorzeitigkeit im Passiv',
  B2_C_4: 'Passiv in der Zukunft & bleibender Endzustand',
  B2_D_0: 'Logische Einräumung / Gegensatz',
  B2_D_1: 'Gleichzeitigkeit oder Kontrast zwischen zwei Sachverhalten',
  B2_D_2: 'Zeitliche Abfolge (Vor- vs. Nachzeitigkeit)',
  B2_D_3: 'Unmittelbarer Beginn / Zeitspanne',
  B2_D_4: 'Einschränkende Bedingung / Eventualität',
  B2_D_5: 'Art und Weise / Folge / verstärkender Grund',
  B2_E_0: 'Konzessivsatz in Nominalphrase umwandeln',
  B2_E_1: 'Kausalsatz in Präpositionalgruppe mit Genitiv umformen',
  B2_E_2: 'Nominalisierung von Verben auf -ung',
  B2_E_3: 'Nominalisierung von Adjektiven auf -heit/-keit',
  B2_F_0: 'Zweck bei identischem Subjekt',
  B2_F_1: 'Begleitumstand, der nicht eintritt',
  B2_F_2: 'Ersatzhandlung („anstatt zu …“)',
  B2_F_3: 'Pflicht (haben zu) oder Möglichkeit/Pflicht im Passiv (sein zu)',
  B2_F_4: 'Anschein (scheinen zu) oder Einschränkung (nur/nicht brauchen zu)',
  B2_G_0: 'Ursache, Folge oder Mangel (+ Genitiv)',
  B2_G_1: 'Kontext oder Bezugspunkt (+ Genitiv)',
  B2_G_2: 'Einräumung, Zeitraum oder räumliche Grenzen (+ Genitiv)',
  B2_G_3: 'Positiver Grund (dank) oder Quellenangabe (zufolge)',
  B2_G_4: 'Einschluss, Nutzen oder Anlass (+ Genitiv)',
  B2_H_0: 'sich intensiv mit einem Thema befassen',
  B2_H_1: 'von einer Bedingung bestimmt werden',
  B2_H_2: 'ein Problem kritisch prüfen und bearbeiten',
  B2_H_3: 'besitzen / sich aktiv für etwas engagieren',
  B2_H_4: 'mitwirken an / zusammengesetzt sein aus',
  B2_H_5: 'Bezug nehmen / Beeinträchtigung erleiden / vor Gefahr warnen',
  B2_I_0: 'Präpositionale Relativsätze und Verallgemeinerungen mit was/wo',
  B2_I_1: 'Genitivendungen, komplexe Adjektivdeklination und Partizipien',
  B2_I_2: 'Ankündigung von Nebensätzen durch es, daran, darauf',
  B2_I_3: 'Feste Nomen-Verb-Verbindungen und Satzklammer',
  B2_I_4: 'Proportionale Vergleiche und stilistische Einschränkungen',

  // C1
  C1_A_0: 'Kausale Zusammenhänge nominal verdichten',
  C1_A_1: 'Konzessive Gegengründe nominal ausdrücken',
  C1_A_2: 'Ziele und Zwecke kompakt im Nominalstil formulieren',
  C1_B_0: 'Aktive, gleichzeitige Handlung vor dem Nomen',
  C1_B_1: 'Passive, abgeschlossene Handlung vor dem Nomen',
  C1_B_2: 'Passivische Notwendigkeit oder Möglichkeit (zu + Partizip I)',
  C1_C_0: 'Indirekte Rede in der Gegenwart',
  C1_C_1: 'Indirekte Rede in der Vergangenheit',
  C1_C_2: 'Ersatz durch Konjunktiv II bei Formgleichheit mit dem Indikativ',
  C1_D_0: 'Abgestufte Vermutungsgrade (von möglich bis sicher)',
  C1_D_1: 'Fremde Behauptung oder Gerücht (Distanz)',
  C1_D_2: 'Angezweifelte Eigenbehauptung des Subjekts',
  C1_E_0: 'Gehobene Nomen-Verb-Kombinationen statt einfacher Verben',
  C1_E_1: 'Passiversatz für „kann gemacht werden“',
  C1_E_2: 'Passiversatz für „muss/kann gemacht werden“ oder Adjektive auf -bar',
  C1_F_0: 'Bezieht sich auf den gesamten vorherigen Hauptsatz',
  C1_F_1: 'Präzise Einschränkung oder Voraussetzung in der Argumentation',
  C1_F_2: 'Kohäsive Textadverbien für logische Abschnittsübergänge',
  C1_G_0: 'Platzhalter-Pronomen kündigt einen folgenden Nebensatz an',
  C1_G_1: 'Irreale Vergleiche mit als ob / als wenn / als',
  C1_G_2: 'Proportionale Entwicklung zweier Größen',
};

export const GRAMMAR_EX_DE: Record<string, string> = {
  A1_A_0: '3. Person Singular („deine Schwester“) nimmt -t: kommt.',
  A1_A_1: 'Vokalwechsel e → i bei du: sprichst.',
  A1_B_0: 'Maria (sie) → ihr-; „Vater“ im Akkusativ maskulin → ihren.',
  A1_B_1: 'Positive Antwort auf eine negative Frage verlangt „Doch“.',
  A1_C_0: '„der Kaffee“ steht im Akkusativ maskulin → einen Kaffee.',
  A1_C_1: 'Verneintes Pluralnomen ohne Artikel → keine Äpfel.',
  A1_D_0: '„halb zehn“ bedeutet eine halbe Stunde vor 10 Uhr → 9:30 Uhr.',
  A1_D_1: 'Trennbares Verb mit Umlaut a → ä: fängt … an.',
  A1_E_0: 'Wo? + die Küche (Dativ feminin) → in der Küche.',
  A1_E_1: 'Nach „am“ (an dem) endet die Ordinalzahl auf -en: am ersten.',
  A1_F_0: '„man“ steht in der 3. Person Singular: man darf.',
  A1_F_1: '„denn“ nennt den Grund (= weil mit Hauptsatzstellung).',
  A1_G_0: '„gefallen“ verlangt immer den Dativ: mir.',
  A1_G_1: 'Plural „Meine Augen“ verlangt die Pluralform: tun weh.',
  A1_H_0: 'Bewegungsverb „fahren“ bildet das Perfekt mit sein: sind gefahren.',
  A1_H_1: 'Verben auf -ieren bilden das Partizip II ohne ge-: fotografiert.',

  A2_A_0: 'Bewegungsverb „fahren“ bildet Perfekt mit sein: ihr seid gefahren.',
  A2_A_1: '„bleiben“ bildet das Perfekt immer mit sein: wir sind geblieben.',
  A2_A_2: 'Verben auf -ieren (telefonieren) bilden Partizip II ohne ge-: telefoniert.',
  A2_A_3: 'Trennbares Bewegungsverb „ankommen“ → ist … angekommen (-ge- nach an-).',
  A2_A_4: 'Untrennbares Verb mit ver- (verstehen) erhält kein ge-: verstanden.',
  A2_A_5: '„passieren“ verlangt sein und verliert ge- wegen -ieren: ist … passiert.',
  A2_A_6: 'Zustandswechsel „einschlafen“ verlangt sein: ist … eingeschlafen.',
  A2_A_7: 'Modalverben in der Vergangenheit nutzt man meist im Präteritum: musste.',
  A2_A_8: 'Transitives trennbares Verb „einkaufen“ → habe … eingekauft.',
  A2_A_9: 'Orts-/Verkehrsmittelwechsel „umsteigen“ → sind … umgestiegen.',
  A2_B_0: '„seit“ verlangt immer Dativ; das Jahr (neutrum) → seit einem Jahr.',
  A2_B_1: '„gefallen“ regiert den Dativ: Wie gefällt dir …?',
  A2_B_2: '„mit“ + Dativ Plural → meinen Kindern (-en + -n am Nomen).',
  A2_B_3: 'Kleidergröße/Sitz drückt man mit „passen“ + Dativ aus: passt mir.',
  A2_B_4: '„nach“ verlangt Dativ; der Arbeitstag (maskulin) → nach einem.',
  A2_B_5: '„helfen“ regiert Dativ; Frau Dr. Becker → ihr.',
  A2_B_6: 'Feste Verschmelzungen mit zu: zu der → zur (Apotheke), zu dem → zum (Bäcker).',
  A2_B_7: '„gratulieren“ verlangt Dativ; höfliche Anrede → Ihnen.',
  A2_B_8: 'Herkunft mit Dativ Plural → aus verschiedenen Ländern.',
  A2_B_9: 'Indirektes Objekt im Plural („Wem erklärt er?“) → Dativ Plural: den Studenten.',
  A2_C_0: 'Fester Ort (Wo? schlafen) verlangt Dativ maskulin: unter dem Stuhl.',
  A2_C_1: 'Gerichtete Handlung (Wohin? stellen) verlangt Akkusativ neutrum: neben das Fenster.',
  A2_C_2: 'Zustand ohne Bewegung (Wo? hängt das Foto) → Dativ feminin: an der Wand.',
  A2_C_3: 'Gerichtete Handlung (Wohin? ich hänge den Mantel) → Akkusativ feminin: über die Heizung.',
  A2_C_4: 'Statisches Verb „liegen“ (Wo?) → Dativ feminin: in meiner Tasche.',
  A2_C_5: 'Gerichtetes Hineintun (Wohin? stecken) → Akkusativ feminin: in die Geldbörse.',
  A2_C_6: 'Statische Position (Wo? stehen) verlangt Dativ für beide Nomen: dem Schrank und dem Bett.',
  A2_C_7: 'Beide Verben drücken Richtung aus (Wohin? gehen / sich setzen) → in den Supermarkt, ins Café.',
  A2_C_8: 'Gerichtete Handlung (Wohin? stellen) → Akkusativ feminin: vor die Eingangstür.',
  A2_C_9: 'Aktivität an einem festen Ort (Wo? im Garten) → Dativ neutrum: hinter dem Haus.',
  A2_D_0: 'Verb „hat“ am Nebensatzende verlangt die Subjunktion „weil“.',
  A2_D_1: 'Folge mit Verb auf Position 2 verlangt „deshalb“.',
  A2_D_2: 'Indirekte Ja/Nein-Frage verlangt „ob“.',
  A2_D_3: 'Folge am Satzanfang mit Verb auf Position 2 („ist er“) → Deshalb.',
  A2_E_0: 'Komparativ von gern mit „als“ ist unregelmäßig: lieber.',
  A2_E_1: 'Maskulin Akkusativ nach „einen“ endet immer auf -en (einen warmen).',
  A2_E_2: 'Gleichheit drückt man mit „so … wie“ aus.',
  A2_E_3: 'Nach Dativartikel „in einer“ endet das Adjektiv immer auf -en: ruhigen.',
  A2_F_0: 'Plural „ihr“ nimmt das Reflexivpronomen „euch“.',
  A2_F_1: 'Maskulin Akkusativ („den Film haben wir gesehen“) → Relativpronomen den.',
  A2_F_2: 'Mit zusätzlichem Akkusativobjekt („die Hände“) steht das Reflexivpronomen im Dativ: dir.',
  A2_F_3: 'Zukünftiges Ereignis (nächster Sonntag) → sich freuen auf.',

  B1_A_0: 'Einmaliges Ereignis in der Vergangenheit verlangt „Als“.',
  B1_A_1: 'Verschiedene Subjekte mit konjugiertem Verb verlangen „damit“.',
  B1_B_0: 'Verb direkt auf Position 2 nach dem Konnektor → Adverb „trotzdem“.',
  B1_B_1: '„sowohl … als auch“ verbindet zwei gleichwertige Punkte.',
  B1_C_0: 'ankommen bildet das Plusquamperfekt mit sein: waren angekommen.',
  B1_C_1: 'ausfüllen bildet das Plusquamperfekt mit haben: hatte ausgefüllt.',
  B1_D_0: 'Vorgangspassiv Präsens 3. Person Singular: wird bearbeitet.',
  B1_D_1: 'Modalverb + Partizip II + werden: muss ausgefüllt werden.',
  B1_E_0: 'Irreale Bedingung verlangt Konjunktiv II: hätten.',
  B1_E_1: 'Ratschlag mit Konjunktiv II: würde … warten.',
  B1_F_0: 'über + Akkusativ; neutrales Bezugswort (das Projekt) → über das.',
  B1_F_1: 'danken verlangt Dativ Plural: denen.',
  B1_G_0: 'Im Dativ nach bestimmtem Artikel endet jedes Adjektiv auf -en.',
  B1_G_1: 'Konzessiv vor Genitivnomen: Trotz des schlechten Wetters.',

  C1_A_0: '„Infolge“ leitet eine kausale Folge im Nominalstil ein.',
  C1_A_1: '„Ungeachtet“ drückt eine Einräumung aus („trotz / ohne Rücksicht auf“).',
  C1_B_0: 'Abgeschlossene passive Bedeutung im Plural verlangt Partizip II (-en).',
  C1_B_1: 'Gerundivum „ein kaum zu vermeidendes Problem“ = schwer zu vermeiden.',
  C1_C_0: 'Konjunktiv I Singular: Verbstamm + -e (biete).',
  C1_C_1: 'Im Plural weicht man bei Formgleichheit („haben“) auf Konjunktiv II „hätten“ aus.',
  C1_D_0: 'Subjektives „wollen“ drückt eine angezweifelte Eigenbehauptung aus.',
  C1_D_1: '„dürfte“ signalisiert eine hohe Wahrscheinlichkeit.',
  C1_E_0: 'sein + zu + Infinitiv ersetzt das Modalpassiv („muss/kann erledigt werden“).',
  C1_E_1: 'Funktionsverbgefüge „in Angriff nehmen“ = anpacken / beginnen.',
  C1_F_0: '„weshalb“ leitet eine logische Folge aus dem gesamten Hauptsatz ein.',
  C1_F_1: '„zwar …, jedoch“ verbindet Einräumung und Kontrast.',
  C1_G_0: 'beitragen zu + Dativ verlangt das Korrelat „dazu“.',
  C1_G_1: '„als“ ohne „ob“ stellt das konjugierte Konjunktiv-II-Verb direkt nach „als“.',
};

export function getModuleExplanation(mod: PremiumModule, targetLang: AppLang): string {
  if (targetLang === 'en') {
    return MODULE_EXPLANATION_EN[mod.code] || mod.explanationFr;
  }
  if (targetLang === 'de') {
    return mod.explanationDe;
  }
  return mod.explanationFr;
}

export function getGrammarSectionTitle(
  sec: PremiumGrammarSection,
  targetLang: AppLang,
): string {
  if (targetLang === 'fr') return sec.titleFr;
  if (targetLang === 'en') return sec.titleEn;
  return sec.titleDe;
}

export function getGrammarSectionSummary(
  level: PremiumLevelCode,
  sec: PremiumGrammarSection,
  targetLang: AppLang,
): string {
  if (targetLang === 'en') return sec.summaryEn;
  if (targetLang === 'de') {
    return GRAMMAR_SECTION_SUMMARY_DE[`${level}_${sec.id}`] || sec.summaryEn;
  }
  return sec.summaryFr;
}

export function getGrammarPointUsage(
  level: PremiumLevelCode,
  sectionId: string,
  pointIndex: number,
  pt: PremiumGrammarPoint,
  targetLang: AppLang,
): string {
  if (targetLang === 'en') return pt.usageEn;
  if (targetLang === 'de') {
    return (
      GRAMMAR_POINT_USAGE_DE[`${level}_${sectionId}_${pointIndex}`] || pt.usageEn
    );
  }
  return pt.usageFr;
}

export function getGrammarExerciseExplanation(
  level: PremiumLevelCode,
  sectionId: string,
  qIdx: number,
  q: PremiumQuestion,
  targetLang: AppLang,
): string {
  if (targetLang === 'en') return q.explanationEn;
  if (targetLang === 'de') {
    return GRAMMAR_EX_DE[`${level}_${sectionId}_${qIdx}`] || q.explanationEn;
  }
  return q.explanationFr;
}

export function getQuestionExplanation(
  q: PremiumQuestion,
  targetLang: AppLang,
): string {
  if (targetLang === 'en') return q.explanationEn;
  if (targetLang === 'de') return q.explanationEn || q.explanationFr;
  return q.explanationFr;
}

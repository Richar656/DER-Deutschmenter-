import type { PremiumCourseLevelData } from './premiumTypes';

export const PREMIUM_A1_DATA: PremiumCourseLevelData = {
  level: 'A1',
  phaseCodes: ['A1.1', 'A1.2', 'EXAM'],
  phaseLabels: {
    fr: {
      ALL: 'Tous (8)',
      'A1.1': 'A1.1 · Modules 1–4',
      'A1.2': 'A1.2 · Modules 5–8',
      EXAM: 'Examen Final A1',
    },
    en: {
      ALL: 'All (8)',
      'A1.1': 'A1.1 · Modules 1–4',
      'A1.2': 'A1.2 · Modules 5–8',
      EXAM: 'Final Exam A1',
    },
    de: {
      ALL: 'Alle (8)',
      'A1.1': 'A1.1 · Module 1–4',
      'A1.2': 'A1.2 · Module 5–8',
      EXAM: 'Abschlussprüfung A1',
    },
  },
  duration: {
    fr: 'Durée indicative : 8 modules (~55 à 65 h)',
    en: 'Indicative pace: 8 modules (~55–65 hours)',
    de: 'Richtdauer: 8 Module (ca. 55–65 Std.)',
  },
  title: {
    fr: 'Cours Complet Premium d’Allemand — Niveau A1 (Kamerun → DE/AT/CH)',
    en: 'Complete Premium German Course — Level A1 (Cameroon → DE/AT/CH)',
    de: 'Kompletter Premium-Deutschkurs — Niveau A1 (Kamerun → DE/AT/CH)',
  },
  subtitle: {
    fr: 'Programme complet en 8 modules progressifs avec 2 Checkpoints (après M3 et M6), Examen Final, conseils ciblés pour francophones, audio TTS, prononciation et Landeskunde.',
    en: 'Structured 8-module A1 track with 2 Checkpoint Exams (after M3 & M6), Final Exam, Francophone interference tips, TTS listening scripts, pronunciation, and cultural notes.',
    de: 'Strukturierter 8-Module-Kurs A1 mit 2 Zwischenprüfungen (nach M3 & M6), Abschlussprüfung, Tipps für Französischsprachige, Hörtexten, Aussprache und Landeskunde.',
  },
  examDiffNote: {
    fr: 'Entraînement interne DER Deutschmentor aligné sur le niveau CECRL A1 (esprit Start Deutsch 1). Les Checkpoints après les modules 3 et 6 et l’Examen Final délivrent le « Certificat de fin de niveau DER Deutschmentor » (distinct d’un diplôme officiel Goethe, telc ou ÖSD).',
    en: 'Internal DER Deutschmentor practice track aligned with CEFR A1 (Start Deutsch 1 spirit). Checkpoints after Modules 3 & 6 and the Final Exam award the "Certificat de fin de niveau DER Deutschmentor" (practice material, not an official Goethe/telc/ÖSD exam).',
    de: 'Internes Training auf GER-Niveau A1 (Start Deutsch 1). Zwischenprüfungen nach Modul 3 & 6 sowie die Abschlussprüfung führen zum „Certificat de fin de niveau DER Deutschmentor“ (Übungsmaterial, keine offizielle Goethe-/telc-/ÖSD-Prüfung).',
  },
  examCards: [
    {
      badge: 'ENTRAÎNEMENT · FORMAT START DEUTSCH 1 (A1)',
      title: 'Checkpoint 1 (M3), Checkpoint 2 (M6) & Examen Final A1',
      bulletsFr: [
        'Hören : annonces publiques (gare, magasin), messages vocaux et dialogues du quotidien.',
        'Lesen : courriels simples, formulaires, horaires et petites annonces.',
        'Schreiben : formulaire + message court (20–35 mots) évalué par l’IA ou le formateur.',
        'Sprechen : présentation, épeler son nom, poser des questions et jeu de rôle.',
      ],
      bulletsEn: [
        'Hören: public announcements (station, shop), voicemails, and daily conversations.',
        'Lesen: brief emails, forms, schedules, and notices.',
        'Schreiben: registration form + short 20–35 word message graded by AI/instructor.',
        'Sprechen: self-introduction, spelling, Q&A prompts, and everyday role-play.',
      ],
      bulletsDe: [
        'Hören: Durchsagen am Bahnhof, Telefonansagen und Alltagsgespräche.',
        'Lesen: E-Mails, Formulare, Fahrpläne und Hinweise.',
        'Schreiben: Formular + kurze Nachricht (20–35 Wörter) mit KI-/Prüferkorrektur.',
        'Sprechen: Sich vorstellen, buchstabieren, Fragen und Rollenspiel.',
      ],
      quickModuleIds: [3, 6, 8],
    },
    {
      badge: 'PARCOURS OPTIMAL · CAMEROUN → ALLEMAGNE',
      title: 'Méthode progressive & Verrouillage étape par étape',
      bulletsFr: [
        'Module N+1 débloqué uniquement après validation des leçons et ≥ 70 % au Modultest N.',
        'Checkpoint 1 obligatoire après le Module 3 (≥ 60/100 sur Lesen, Hören, Schreiben, Sprechen).',
        'Checkpoint 2 obligatoire après le Module 6 avant d’aborder les Modules 7 et 8.',
        'Examen Final après le Module 8 : débloque le Certificat A1 PDF et le Niveau A2.',
      ],
      bulletsEn: [
        'Module N+1 unlocks only after all lessons are checked and ≥ 70% on Modultest N.',
        'Mandatory Checkpoint 1 after Module 3 (≥ 60/100 across 4 skills).',
        'Mandatory Checkpoint 2 after Module 6 before Modules 7 and 8.',
        'Final Exam after Module 8 unlocks the A1 Completion Certificate and Level A2.',
      ],
      bulletsDe: [
        'Modul N+1 öffnet erst nach Abschluss aller Lektionen und ≥ 70 % im Modultest.',
        'Pflicht-Checkpoint 1 nach Modul 3 (≥ 60/100 Punkte in 4 Fertigkeiten).',
        'Pflicht-Checkpoint 2 nach Modul 6 vor Modul 7 und 8.',
        'Abschlussprüfung nach Modul 8 schaltet das A1-Zertifikat und Niveau A2 frei.',
      ],
      quickModuleIds: [1, 4, 7],
    },
  ],
  modules: [
    // =========================================================================
    // MODULE 1 — HALLO! KENNENLERNEN
    // =========================================================================
    {
      id: 1,
      code: 'a1p_m1',
      phase: 'A1.1',
      duration: '6–7 Std.',
      titleDe: 'Hallo! Kennenlernen',
      titleFr: 'Bonjour ! Faire connaissance',
      titleEn: 'Hello! Getting to Know You',
      chapters: [
        'Lektion 1: Im Deutschkurs (Yaoundé & Douala)',
        'Lektion 2: An der Sprachschule in Berlin',
        'Lektion 3: Ein Anruf und das Alphabet',
      ],
      objectivesList: [
        'Ich kann auf Deutsch grüßen und mich verabschieden (formell und informell).',
        'Ich kann meinen Namen, mein Land, meinen Wohnort und meine Sprachen sagen.',
        'Ich kann meinen Namen mit dem deutschen Alphabet buchstabieren.',
        'Ich kann andere Personen nach Namen, Herkunft und Sprachen fragen.',
        'Ich kann die Zahlen von 0 bis 20 verstehen und sagen.',
        'Ich kann ein einfaches Anmeldeformular ausfüllen.',
      ],
      objectiveFr:
        'Saluer, se présenter, épeler son nom, nommer pays/langues, compter de 0 à 20 et maîtriser sein, heißen et les phrases en V2.',
      objectiveEn:
        'Greet people, introduce yourself, spell your name, talk about countries/languages, count 0–20, and use sein, heißen, and V2 word order.',
      objectiveDe:
        'Grüßen, sich vorstellen, Namen buchstabieren, Länder/Sprachen nennen, Zahlen 0–20 und V2-Satzbau anwenden.',
      explanationDe:
        'Im Deutschen steht das konjugierte Verb im Aussagesatz und in der W-Frage immer auf Position 2! Mit Freunden sagt man „du“, mit Lehrern oder Fremden „Sie“ (großgeschrieben).',
      explanationFr:
        'En allemand, le verbe conjugué occupe toujours la 2e position (V2) dans une phrase affirmative ou une question en W-. On tutoie (« du ») entre jeunes/amis et on vouvoie (« Sie » avec majuscule) les adultes et inconnus.',
      grammarFocus: 'Personalpronomen, sein & heißen, regelmäßige Verben & W-Fragen (V2)',
      grammarRule: 'Pos. 2: Ich heiße Samuel. · Woher kommen Sie? · sprechen (e→i): du sprichst, er spricht.',
      examples: [
        {
          de: 'Guten Tag! Ich heiße Samuel Ngwa und komme aus Kamerun.',
          fr: 'Bonjour ! Je m’appelle Samuel Ngwa et je viens du Cameroun.',
          en: 'Good day! My name is Samuel Ngwa and I come from Cameroon.',
        },
        {
          de: 'Wie heißen Sie? – Mein Name ist Frau Becker.',
          fr: 'Comment vous appelez-vous ? – Je m’appelle Mme Becker.',
          en: 'What is your name? – My name is Ms. Becker.',
        },
        {
          de: 'Welche Sprachen sprichst du? – Ich spreche Französisch, Englisch und Deutsch.',
          fr: 'Quelles langues parles-tu ? – Je parle français, anglais et allemand.',
          en: 'Which languages do you speak? – I speak French, English, and German.',
        },
      ],
      keyVocab: [
        { de: 'heißen', fr: 's’appeler', en: 'to be called' },
        { de: 'buchstabieren', fr: 'épeler', en: 'to spell' },
        { de: 'die Muttersprache', fr: 'la langue maternelle', en: 'native language' },
        { de: 'die Nummer', fr: 'le numéro', en: 'number' },
        { de: 'wohnen', fr: 'habiter', en: 'to live / reside' },
        { de: 'Auf Wiedersehen!', fr: 'Au revoir ! (formel)', en: 'Goodbye! (formal)' },
      ],
      grammarDeepDive: [
        {
          title: '1. Personalpronomen + sein & heißen',
          ruleFr:
            '« sein » (être) est irrégulier (ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind). « heißen » prend -t à du (du heißt) car le radical finit par ß.',
          ruleEn:
            'sein is irregular (ich bin, du bist, er ist, wir sind, ihr seid, sie/Sie sind). heißen adds only -t for du (du heißt) because its stem ends in ß.',
          achtung:
            'Attention francophones : ne dites jamais *« Je suis s’appelle »* ni *« Er heisst »* sans ß/ss, et distinguez « sie » (elle), « sie » (ils/elles) et « Sie » (Vous avec majuscule).',
          memoryTrick: '« Sie » avec S majuscule = « S’il vous plaît, Monsieur/Madame » (vouvoiement).',
          examples: [
            'Ich bin Student aus Yaoundé.',
            'Du bist sehr pünktlich!',
            'Wir sind im Deutschkurs A1.',
            'Wie heißen Sie, bitte?',
          ],
        },
        {
          title: '2. Regelmäßige Verben & sprechen (e → i)',
          ruleFr:
            'Terminaisons régulières : ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en. Avec sprechen, le « e » devient « i » à du et er/sie/es (sprichst, spricht).',
          ruleEn:
            'Regular endings: -e, -st, -t, -en, -t, -en. sprechen shifts stem vowel e → i for du (sprichst) and er/sie/es (spricht).',
          achtung:
            'Beaucoup d’apprenants disent *« er sprecht »* ou *« wir lerne »* : vérifiez toujours la bonne terminaison !',
          memoryTrick: 'E-S-T-EN-T-EN : ich (-e), du (-st), er (-t), wir (-en), ihr (-t), sie (-en).',
          examples: [
            'Wo wohnst du? – Ich wohne in Douala.',
            'Amina spricht sehr gut Deutsch.',
            'Wir lernen zusammen in Berlin.',
          ],
        },
        {
          title: '3. Satzbau & W-Fragen (Position 2!)',
          ruleFr:
            'Dans la phrase affirmative et la W-Frage (Wie? Woher? Wo? Was? Welche?), le verbe conjugué est TOUJOURS en Position 2.',
          ruleEn:
            'In statements and W-questions (Wie? Woher? Wo? Was? Welche?), the conjugated verb ALWAYS sits in Position 2.',
          achtung:
            'Ne calquez pas le français *« D’où vous venez ? »* (*Woher Sie kommen?*) → mettez le verbe en 2e : Woher kommen Sie?',
          memoryTrick: '« W-Wort » = place 1, VERBE = place 2, SUJET = place 3 !',
          examples: [
            'Woher kommst du? – Ich komme aus Kamerun.',
            'Wo wohnen Sie? – Jetzt wohne ich in Köln.',
            'Wie ist Ihre Telefonnummer?',
          ],
        },
      ],
      extraLessons: [
        {
          title: 'Lektion 1: Im Deutschkurs (Yaoundé)',
          text: 'Hallo! Ich heiße Aminata und komme aus Kamerun. Ich wohne in Yaoundé und lerne Deutsch. Das ist Paul. Er kommt aus Bafoussam und wohnt auch in Yaoundé. Wir lernen zusammen. Paul spricht Französisch, Englisch und ein bisschen Deutsch. Und du? Woher kommst du?',
          ttsScript:
            'Hallo! Ich heiße Aminata und komme aus Kamerun. Ich wohne in Yaoundé und lerne Deutsch. Das ist Paul. Er kommt aus Bafoussam und wohnt auch in Yaoundé. Wir lernen zusammen. Paul spricht Französisch, Englisch und ein bisschen Deutsch. Und du? Woher kommst du?',
          questions: [
            { q: 'Woher kommt Aminata?', a: 'Aus Kamerun.' },
            { q: 'Wo wohnt Paul?', a: 'In Yaoundé.' },
            { q: 'Welche Sprachen spricht Paul?', a: 'Französisch, Englisch und ein bisschen Deutsch.' },
          ],
        },
        {
          title: 'Lektion 2: An der Sprachschule in Berlin',
          text: 'Guten Tag! Ich bin Frau Becker, Ihre Lehrerin. Wie heißen Sie, bitte? – Guten Tag, Frau Becker! Ich heiße Samuel Ngwa. – Woher kommen Sie, Herr Ngwa? – Ich komme aus Douala, das liegt in Kamerun. Jetzt wohne ich in Berlin. – Willkommen im Kurs, Herr Ngwa!',
          ttsScript:
            'Guten Tag! Ich bin Frau Becker, Ihre Lehrerin. Wie heißen Sie, bitte? Guten Tag, Frau Becker! Ich heiße Samuel Ngwa. Woher kommen Sie, Herr Ngwa? Ich komme aus Douala, das liegt in Kamerun. Jetzt wohne ich in Berlin. Willkommen im Kurs, Herr Ngwa!',
          questions: [
            { q: 'Wer ist Frau Becker?', a: 'Die Lehrerin.' },
            { q: 'Wo wohnt Herr Ngwa jetzt?', a: 'In Berlin.' },
            { q: 'Sprechen sie formell (Sie) oder informell (du)?', a: 'Formell (Sie).' },
          ],
        },
        {
          title: 'Lektion 3: Ein Anruf und das Alphabet',
          text: 'Guten Morgen, Sprachschule „Fokus“. Mein Name ist Weber. – Guten Morgen, Herr Weber! Ich bin Brice Tchuenté. Ich möchte Deutsch lernen. – Wie schreibt man Ihren Nachnamen, bitte? Buchstabieren Sie bitte! – T - C - H - U - E - N - T - É. – Danke! Und wie ist Ihre Nummer? – 0176 45 19 82.',
          ttsScript:
            'Guten Morgen, Sprachschule Fokus. Mein Name ist Weber. Guten Morgen, Herr Weber! Ich bin Brice Tchuenté. Ich möchte Deutsch lernen. Wie schreibt man Ihren Nachnamen, bitte? Buchstabieren Sie bitte! T C H U E N T E. Danke! Und wie ist Ihre Nummer? Null eins sieben sechs, vier fünf, eins neun, acht zwei.',
          questions: [
            { q: 'Was möchte Brice Tchuenté?', a: 'Er möchte Deutsch lernen.' },
            { q: 'Was soll Brice buchstabieren?', a: 'Seinen Nachnamen (Tchuenté).' },
            { q: 'Welche Zahlen stehen am Anfang der Nummer?', a: '0176 (null eins sieben sechs).' },
          ],
        },
      ],
      extraListening: [
        {
          title: 'Hören 1: Neue Studenten im Kurs',
          script:
            'Lehrerin: Guten Tag! Ich bin Frau Weber. Wie heißt du? Clarisse: Hallo! Ich heiße Clarisse. Lehrerin: Woher kommst du, Clarisse? Clarisse: Ich komme aus Kamerun, aus Garoua. Jetzt wohne ich in Hamburg. Lehrerin: Welche Sprachen sprichst du? Clarisse: Ich spreche Französisch, Englisch und ein bisschen Deutsch.',
          questions: [
            { q: 'Wie heißt die Lehrerin?', a: 'Frau Weber.' },
            { q: 'Woher kommt Clarisse?', a: 'Aus Kamerun (Garoua).' },
            { q: 'Wo wohnt Clarisse jetzt?', a: 'In Hamburg.' },
            { q: 'Wie viele Sprachen spricht Clarisse?', a: 'Drei (Französisch, Englisch und Deutsch).' },
          ],
        },
        {
          title: 'Hören 2: Telefonnummer & Buchstabieren',
          script:
            'Mitarbeiter: Guten Tag, Sprachschule Berlin. Wie ist Ihr Name, bitte? Student: Guten Tag! Ich heiße David Kamga. Mitarbeiter: Wie schreibt man Kamga? K-A-M-G-A? Student: Ja, genau! Mitarbeiter: Und Ihre Telefonnummer bitte? Student: Meine Nummer ist 0152 14 08 19.',
          questions: [
            { q: 'Wie heißt der Student?', a: 'David Kamga.' },
            { q: 'Wie buchstabiert man den Nachnamen?', a: 'K - A - M - G - A.' },
            { q: 'Wie ist seine Telefonnummer?', a: '0152 14 08 19.' },
          ],
        },
      ],
      readingTitle: 'Willkommen in Berlin!',
      readingText:
        'Guten Tag! Ich heiße Samuel Ngwa und komme aus Douala in Kamerun. Jetzt wohne ich in Berlin und lerne Deutsch. Ich spreche Französisch, Englisch und ein bisschen Deutsch.',
      readingQuestion: {
        prompt: 'Woher kommt Samuel Ngwa?',
        options: ['Aus Douala in Kamerun', 'Aus Berlin', 'Aus Paris'],
        answerIndex: 0,
        explanationFr: 'Le texte dit : « komme aus Douala in Kamerun ».',
        explanationEn: 'He comes from Douala in Cameroon.',
      },
      listeningPrompt:
        'Guten Tag! Ich heiße Clarisse. Ich komme aus Kamerun und wohne jetzt in Hamburg. Meine Telefonnummer ist null eins sieben sechs, zwölf, achtzehn, zwanzig.',
      listeningTranslationFr:
        'Bonjour ! Je m’appelle Clarisse. Je viens du Cameroun et j’habite maintenant à Hambourg. Mon numéro est 0176 12 18 20.',
      listeningQuestion: {
        prompt: 'Wo wohnt Clarisse jetzt?',
        options: ['In Hamburg', 'In München', 'In Yaoundé'],
        answerIndex: 0,
        explanationFr: 'Elle dit : « wohne jetzt in Hamburg ».',
        explanationEn: 'She lives in Hamburg now.',
      },
      writingTaskPrompt:
        'Füllen Sie Ihre Daten aus (Name, Land, Wohnort, Sprachen) und schreiben Sie 3–4 kurze Sätze über sich (20–30 Wörter).',
      writingModel: {
        format: 'Start Deutsch 1 Practice: Kurze Vorstellung (20–30 Wörter)',
        prompt:
          'Schreiben Sie eine kurze Nachricht an Ihren Deutschkurs: Name, Land, Wohnort in Kamerun oder Deutschland und Sprachen.',
        modelAnswer:
          'Hallo! Ich heiße Samuel Fotso und komme aus Kamerun. Ich wohne in Yaoundé. Ich spreche Französisch, Englisch und ein bisschen Deutsch. Viele Grüße!',
        checklist: [
          'Name und Herkunftsland genannt',
          'Wohnort genannt',
          'Sprachen genannt',
          'Verb in Position 2 korrekt konjugiert',
          'Länge ca. 20–30 Wörter',
        ],
      },
      speakingPrompt:
        'Stellen Sie sich vor: Name, Herkunft (Kamerun), Wohnort, Sprachen und buchstabieren Sie Ihren Nachnamen.',
      speakingRoleplay: {
        title: 'Rollenspiel: Im Kursbüro (Anmeldung)',
        prompt: 'Sie melden sich im Deutschkurs an. Begrüßen Sie die Sekretärin, nennen und buchstabieren Sie Ihren Namen und geben Sie Ihre Nummer an.',
        phrases: [
          'Guten Tag! Ich heiße …',
          'Ich komme aus Kamerun.',
          'Man schreibt das …',
          'Meine Telefonnummer ist …',
        ],
        modelAnswer:
          'A: Guten Tag! Ich heiße Nadine Kamga. B: Willkommen! Wie schreibt man Kamga? A: K - A - M - G - A. B: Und wie ist Ihre Nummer? A: 0176 14 09 20.',
      },
      pronunciation: {
        topic: 'Alphabet & Wortakzent: V [f], W [v], Z [ts], J [j], -ieren',
        tipFr:
          'En allemand, « V » se prononce comme un F (Vater), « W » comme un V français (woher), « Z » comme TS (zwanzig) et « J » comme Y (ja). Les verbes en -ieren portent l’accent sur -IE-.',
        tipEn:
          'V sounds like F, W sounds like English V, Z sounds like TS, and J sounds like Y. Verbs ending in -ieren always stress -IE-.',
        words: [
          'vier [fiːɐ̯]',
          'woher [voˈheːɐ̯]',
          'wohnen [ˈvoːnən]',
          'zwanzig [ˈtsvantsɪç]',
          'ja [jaː]',
          'jetzt [jɛtst]',
          'buchstabieren [buːxʃtaˈbiːʁən]',
          'Deutschland [ˈdɔʏtʃlant]',
        ],
      },
      landeskunde: {
        title: 'du oder Sie? Die Höflichkeit in Deutschland, Österreich und der Schweiz',
        text: 'Für Studierende und Auszubildende aus Kamerun ist „Sie“ sehr wichtig: In Deutschland, Österreich und der Schweiz sagt man zu unbekannten Erwachsenen, Professoren, Ärzten und auf Ämtern immer „Sie“ (mit Nachnamen, z. B. „Guten Tag, Frau Weber“). „du“ benutzt man mit Freunden, Kindern und oft unter Studenten an der Universität.',
      },
      moduleQuiz: [
        {
          prompt: 'Woher ___ du? – Ich komme aus Yaoundé.',
          options: ['kommst', 'kommen', 'kommt'],
          answerIndex: 0,
          explanationFr: 'Avec du, la terminaison est -st : kommst.',
          explanationEn: 'du takes -st: kommst.',
        },
        {
          prompt: 'Guten Tag! Wie ___ Sie, bitte?',
          options: ['heißen', 'heißt', 'heiße'],
          answerIndex: 0,
          explanationFr: 'Avec Sie (vouvoiement), le verbe finit en -en.',
          explanationEn: 'Formal Sie takes -en: heißen.',
        },
        {
          prompt: 'Welche Sprachen ___ Paul?',
          options: ['spricht', 'sprecht', 'spreche'],
          answerIndex: 0,
          explanationFr: 'sprechen change e → i à la 3e pers. sg. : er/Paul spricht.',
          explanationEn: 'sprechen shifts e → i: er/Paul spricht.',
        },
        {
          prompt: 'Wir ___ zusammen in Berlin.',
          options: ['wohnen', 'wohnt', 'wohne'],
          answerIndex: 0,
          explanationFr: 'wir + -en = wir wohnen.',
          explanationEn: 'wir takes -en.',
        },
        {
          prompt: 'Ich ___ Student aus Kamerun.',
          options: ['bin', 'bist', 'ist'],
          answerIndex: 0,
          explanationFr: 'ich bin (verbe sein).',
          explanationEn: 'ich bin.',
        },
        {
          prompt: 'Welcher Satz ist richtig?',
          options: ['Woher kommen Sie?', 'Woher Sie kommen?', 'Kommen woher Sie?'],
          answerIndex: 0,
          explanationFr: 'Le verbe conjugué reste toujours en Position 2.',
          explanationEn: 'Verb stays in Position 2 in W-questions.',
        },
        {
          prompt: 'Wie schreibt man 17 auf Deutsch?',
          options: ['siebzehn', 'siebenzehn', 'sechzehn'],
          answerIndex: 0,
          explanationFr: '17 = siebzehn (sans -en après sieb).',
          explanationEn: '17 is siebzehn.',
        },
        {
          prompt: 'Was bedeutet „buchstabieren“?',
          options: ['épeler / spell', 'habiter / live', 'compter / count'],
          answerIndex: 0,
          explanationFr: 'buchstabieren = épeler lettre par lettre.',
          explanationEn: 'buchstabieren means to spell.',
        },
        {
          prompt: 'Welche Verabschiedung ist formell?',
          options: ['Auf Wiedersehen!', 'Tschüss!', 'Bis bald, Kumpel!'],
          answerIndex: 0,
          explanationFr: 'Auf Wiedersehen s’utilise avec « Sie ».',
          explanationEn: 'Auf Wiedersehen is formal.',
        },
        {
          prompt: 'Wie alt ist das Kind? – Es ist ___ (12) Jahre alt.',
          options: ['zwölf', 'zwanzig', 'zwei'],
          answerIndex: 0,
          explanationFr: '12 = zwölf.',
          explanationEn: '12 is zwölf.',
        },
      ],
    },

    // =========================================================================
    // MODULE 2 — FAMILIE UND FREUNDE
    // =========================================================================
    {
      id: 2,
      code: 'a1p_m2',
      phase: 'A1.1',
      duration: '6–7 Std.',
      titleDe: 'Familie und Freunde',
      titleFr: 'Famille et amis',
      titleEn: 'Family and Friends',
      chapters: [
        'Lektion 1: Meine Familie in Kamerun',
        'Lektion 2: Berufe, Alter und Zahlen 20–100',
        'Lektion 3: Ein Gespräch über Freunde (ja / nein / doch)',
      ],
      objectivesList: [
        'Ich kann über meine Familie sprechen und Personen vorstellen.',
        'Ich kann über Alter (mit sein!) und Berufe sprechen.',
        'Ich kann die Zahlen von 20 bis 100 sowie E-Mail-Adressen nennen.',
        'Ich kann die Possessivartikel mein, dein, sein, ihr richtig benutzen.',
        'Ich kann Ja/Nein-Fragen stellen und mit ja, nein oder doch antworten.',
      ],
      objectiveFr:
        'Présenter sa famille, indiquer l’âge et les professions, compter 20–100, utiliser haben, mein/dein/sein/ihr et répondre avec ja/nein/doch.',
      objectiveEn:
        'Talk about family, age, and jobs; count 20–100; use haben, possessives (mein/dein/sein/ihr), noun plurals, and ja/nein/doch.',
      objectiveDe:
        'Familie, Berufe und Alter nennen, Zahlen 20–100, haben, Possessivartikel, Plural und ja/nein/doch anwenden.',
      explanationDe:
        'Für das Alter nutzt man „sein“ (Ich bin 22 Jahre alt – NICHT haben!). Auf eine negative Frage antwortet man positiv mit „doch“.',
      explanationFr:
        'Attention francophones : l’âge utilise « sein » (Ich bin 25 Jahre alt, jamais haben!). Pour contredire une question négative (« Tu n’as pas de frère ? »), répondez « doch » (= si !).',
      grammarFocus: 'haben, Possessivartikel (mein/dein/sein/ihr), Plural & ja/nein/doch',
      grammarRule: 'Pos. 1 (Ja/Nein): Hast du Geschwister? · Negation + Widerspruch: doch! · der/das → mein, die/Pl. → meine.',
      examples: [
        {
          de: 'Ich habe einen Bruder und zwei Schwestern in Douala.',
          fr: 'J’ai un frère et deux sœurs à Douala.',
          en: 'I have a brother and two sisters in Douala.',
        },
        {
          de: 'Das ist Paul und das ist seine Mutter.',
          fr: 'Voici Paul et voici sa mère.',
          en: 'This is Paul and this is his mother.',
        },
        {
          de: 'Hast du keine Geschwister? – Doch, ich habe eine Schwester!',
          fr: 'N’as-tu pas de frères et sœurs ? – Si, j’ai une sœur !',
          en: 'Don’t you have any siblings? – Yes I do, I have a sister!',
        },
      ],
      keyVocab: [
        { de: 'die Geschwister (Pl.)', fr: 'les frères et sœurs', en: 'siblings' },
        { de: 'der Beruf / von Beruf', fr: 'la profession', en: 'profession' },
        { de: 'verheiratet / ledig', fr: 'marié(e) / célibataire', en: 'married / single' },
        { de: 'die Ärztin / der Ingenieur', fr: 'le médecin (f.) / l’ingénieur', en: 'doctor (f.) / engineer' },
        { de: 'freundlich / sympathisch', fr: 'aimable / sympathique', en: 'friendly / nice' },
        { de: 'doch', fr: 'si (après une question négative)', en: 'yes (contradicting a negative)' },
      ],
      grammarDeepDive: [
        {
          title: '1. Das Verb haben + Ja/Nein-Fragen + ja / nein / doch',
          ruleFr:
            'haben : ich habe, du hast, er/sie/es hat (sans -b-!), wir haben, ihr habt, sie/Sie haben. Dans une question sans mot en W-, le verbe va en Position 1. Après une question négative, « si » = doch !',
          ruleEn:
            'haben shifts at du hast / er hat (drops the b). Yes/No questions place the verb at Position 1. Use doch to say "yes" against a negative question.',
          achtung:
            'Piège n°1 : L’âge s’exprime avec SEIN (*Ich habe 24 Jahre* → FAUX ; dites **Ich bin 24 Jahre alt**). Piège n°2 : N’écrivez jamais *er habt* → **er hat**.',
          memoryTrick: 'Negative question + positive truth = DOCH! (« Tu n’es pas étudiant ? – DOCH, ich studiere! »).',
          examples: [
            'Wie alt ist dein Vater? – Er ist 54 Jahre alt.',
            'Hast du Kinder? – Nein, ich bin ledig.',
            'Wohnst du nicht in Berlin? – Doch, ich wohne hier!',
          ],
        },
        {
          title: '2. Possessivartikel (mein, dein, sein, ihr)',
          ruleFr:
            'En français, « son/sa » dépend uniquement du nom possédé. En allemand : 1) choisissez selon le POSSESSEUR (ich→mein, du→dein, er→sein, sie→ihr) ; 2) ajoutez -e si le nom après est féminin (die) ou pluriel !',
          ruleEn:
            'Step 1: pick root by owner (er → sein, sie → ihr). Step 2: add -e if the following noun is feminine or plural.',
          achtung:
            '« La mère de Paul » = **seine** Mutter (car Paul = masculin, et Mutter = féminin → sein + e). « Le père d’Anna » = **ihr** Vater (Anna = féminin, Vater = masculin → ihr).',
          memoryTrick: 'Owner picks ROOT (sein/ihr) · Noun picks ENDING (- / -e).',
          examples: [
            'Mein Bruder heißt Eric und meine Schwester heißt Mireille.',
            'Paul liebt seine Eltern.',
            'Sarah besucht ihren... → Sarah lebt mit ihrem/ihr: Das ist ihr Bruder.',
          ],
        },
        {
          title: '3. Der Plural der Nomen (5 Typen)',
          ruleFr:
            'L’article du pluriel est toujours « die ». 5 terminaisons fréquentes : -e (der Beruf → die Berufe), -(e)n (die Schwester → die Schwestern), -er (das Kind → die Kinder), -s (das Auto → die Autos), Umlaut (der Bruder → die Brüder).',
          ruleEn:
            'Plural definite article is always die. Learn each noun together with its plural ending.',
          achtung:
            'Ne mettez pas un « -s » partout comme en anglais/français (*die Kinders* → FAUX → **die Kinder**).',
          memoryTrick: 'Mot féminin en -e ou -in → presque toujours -(e)n / -innen (die Lehrerin → die Lehrerinnen).',
          examples: [
            'ein Kind → zwei Kinder',
            'eine Freundin → zwei Freundinnen',
            'der Freund → die Freunde',
          ],
        },
      ],
      extraLessons: [
        {
          title: 'Lektion 1: Meine Familie in Kamerun',
          text: 'Hallo! Ich bin Nadine und bin 22 Jahre alt. Meine Familie wohnt in Bafoussam. Mein Vater ist Lehrer und meine Mutter ist Krankenschwester. Ich habe zwei Brüder und eine Schwester. Mein Bruder Yves ist 26 Jahre alt und arbeitet als Ingenieur. Meine Schwester Marie ist erst 16 und geht noch zur Schule.',
          ttsScript:
            'Hallo! Ich bin Nadine und bin 22 Jahre alt. Meine Familie wohnt in Bafoussam. Mein Vater ist Lehrer und meine Mutter ist Krankenschwester. Ich habe zwei Brüder und eine Schwester. Mein Bruder Yves ist 26 Jahre alt und arbeitet als Ingenieur. Meine Schwester Marie ist erst 16 und geht noch zur Schule.',
          questions: [
            { q: 'Wie alt ist Nadine?', a: '22 Jahre alt.' },
            { q: 'Was sind ihre Eltern von Beruf?', a: 'Ihr Vater ist Lehrer und ihre Mutter ist Krankenschwester.' },
            { q: 'Wie viele Geschwister hat Nadine?', a: 'Drei (zwei Brüder und eine Schwester).' },
          ],
        },
        {
          title: 'Lektion 2: Berufe, Zahlen 20–100 und Kontakt',
          text: 'Guten Tag! Ich bin Herr Fotso, ich bin 34 Jahre alt und bin Informatiker von Beruf. Meine Frau heißt Claire, sie ist 31 und arbeitet als Ärztin. Wir sind verheiratet und haben ein Kind, unsere Tochter Sophie ist fünf Jahre alt. Meine E-Mail-Adresse ist fotso.info@mail.de.',
          ttsScript:
            'Guten Tag! Ich bin Herr Fotso, ich bin 34 Jahre alt und bin Informatiker von Beruf. Meine Frau heißt Claire, sie ist 31 und arbeitet als Ärztin. Wir sind verheiratet und haben ein Kind, unsere Tochter Sophie ist fünf Jahre alt. Meine E-Mail-Adresse ist fotso punkt info at mail punkt de.',
          questions: [
            { q: 'Was ist Herr Fotso von Beruf?', a: 'Informatiker.' },
            { q: 'Wie alt ist seine Frau Claire?', a: '31 Jahre alt.' },
            { q: 'Wie viele Kinder haben sie?', a: 'Ein Kind (ihre Tochter Sophie).' },
          ],
        },
        {
          title: 'Lektion 3: Ja, nein oder doch?',
          text: 'Lukas: Hallo Karim! Ist das deine Schwester? – Karim: Nein, das ist meine Freundin Sarah. Sie ist Studentin. – Lukas: Kommt sie nicht aus Douala? – Karim: Doch! Sie kommt aus Douala und ist 24 Jahre alt. Hast du auch eine Freundin? – Lukas: Nein, ich bin noch ledig, aber meine Eltern besuchen mich heute!',
          ttsScript:
            'Lukas: Hallo Karim! Ist das deine Schwester? Karim: Nein, das ist meine Freundin Sarah. Sie ist Studentin. Lukas: Kommt sie nicht aus Douala? Karim: Doch! Sie kommt aus Douala und ist 24 Jahre alt. Hast du auch eine Freundin? Lukas: Nein, ich bin noch ledig, aber meine Eltern besuchen mich heute!',
          questions: [
            { q: 'Wer ist Sarah?', a: 'Karims Freundin.' },
            { q: 'Warum sagt Karim „Doch“?', a: 'Weil die Frage negativ war („Kommt sie nicht aus Douala?“), die Antwort aber ja ist.' },
            { q: 'Ist Lukas verheiratet?', a: 'Nein, er ist ledig.' },
          ],
        },
      ],
      extraListening: [
        {
          title: 'Hören 1: Familie vorstellen',
          script:
            'Hallo! Ich heiße Jean-Paul und komme aus Yaoundé. Ich bin 28 Jahre alt. Ich bin nicht verheiratet, aber ich habe eine große Familie. Meine Eltern sind 55 und 52 Jahre alt. Ich habe drei Schwestern und einen Bruder. Mein Bruder studiert Medizin.',
          questions: [
            { q: 'Wie alt ist Jean-Paul?', a: '28 Jahre alt.' },
            { q: 'Wie alt sind seine Eltern?', a: '55 und 52 Jahre alt.' },
            { q: 'Was studiert sein Bruder?', a: 'Medizin.' },
          ],
        },
        {
          title: 'Hören 2: Alter und Zahlen bis 100',
          script:
            'Frau Klein: Wie alt ist Ihre Großmutter, Brice? Brice: Sie ist 74 Jahre alt und wohnt in Bafoussam. Frau Klein: Und Ihr Großvater? Brice: Er ist schon 82! Beide sind sehr freundlich und aktiv.',
          questions: [
            { q: 'Wie alt ist Brices Großmutter?', a: '74 Jahre alt.' },
            { q: 'Wo wohnt sie?', a: 'In Bafoussam.' },
            { q: 'Wie alt ist der Großvater?', a: '82 Jahre alt.' },
          ],
        },
      ],
      readingTitle: 'Meine Familie in Yaoundé',
      readingText:
        'Ich heiße Nadine und bin 22 Jahre alt. Mein Vater ist Lehrer, meine Mutter ist Krankenschwester. Ich habe zwei Brüder und eine Schwester. Meine Eltern sind sehr freundlich.',
      readingQuestion: {
        prompt: 'Was ist Nadines Mutter von Beruf?',
        options: ['Krankenschwester', 'Lehrerin', 'Ärztin'],
        answerIndex: 0,
        explanationFr: '« meine Mutter ist Krankenschwester. »',
        explanationEn: 'Her mother is a nurse.',
      },
      listeningPrompt:
        'Hallo! Ich bin Tobias. Ich bin neunundzwanzig Jahre alt und arbeite als Ingenieur. Ich habe zwei Schwestern, aber keinen Bruder.',
      listeningTranslationFr:
        'Salut ! Je suis Tobias. J’ai 29 ans et je travaille comme ingénieur. J’ai deux sœurs, mais pas de frère.',
      listeningQuestion: {
        prompt: 'Wie alt ist Tobias?',
        options: ['29 Jahre', '39 Jahre', '19 Jahre'],
        answerIndex: 0,
        explanationFr: 'neunundzwanzig = 29.',
        explanationEn: 'neunundzwanzig means 29.',
      },
      writingTaskPrompt:
        'Schreiben Sie eine kurze SMS (20–30 Wörter) an einen Freund über Ihre Familie (Eltern, Geschwister, Alter oder Berufe).',
      writingModel: {
        format: 'Start Deutsch 1 Practice: Kurze Nachricht über die Familie (20–30 Wörter)',
        prompt: 'Schreiben Sie an Ihren Freund Lukas über Ihre Familie (Personen, Alter, Berufe).',
        modelAnswer:
          'Hallo Lukas, meine Familie wohnt in Douala. Ich bin 23 Jahre alt. Mein Vater ist Arzt und meine Mutter ist Lehrerin. Ich habe zwei Schwestern. Viele Grüße, Paul',
        checklist: [
          'Familienmitglieder genannt',
          'Alter mit „sein“ oder Berufe genannt',
          'Possessivartikel mein/meine richtig',
          '20–30 Wörter',
        ],
      },
      speakingPrompt:
        'Stellen Sie Ihre Familie vor: Wie viele Geschwister haben Sie? Wie alt sind Ihre Eltern? Was sind ihre Berufe?',
      speakingRoleplay: {
        title: 'Rollenspiel: Über Familie & Freunde sprechen',
        prompt: 'Fragen Sie Ihren Partner nach seiner Familie (Geschwister, Alter, Berufe, verheiratet oder ledig).',
        phrases: [
          'Hast du Geschwister?',
          'Wie alt ist dein Bruder / deine Schwester?',
          'Was ist dein Vater von Beruf?',
          'Bist du verheiratet?',
        ],
        modelAnswer:
          'A: Hast du Geschwister? B: Ja, ich habe einen Bruder. Er ist 25 und arbeitet als Informatiker. A: Wohnen deine Eltern nicht in Yaoundé? B: Doch, sie wohnen in Yaoundé!',
      },
      pronunciation: {
        topic: 'Umlaute: ä [ɛː], ö [øː / œ], ü [yː / ʏ]',
        tipFr:
          'Pour « ü », prononcez « i » avec les lèvres arrondies pour « ou » (Brüder). Pour « ö », prononcez « é » avec les lèvres en rond (zwölf, Söhne).',
        tipEn:
          'Round your lips firmly for ü (say ee with rounded lips) and ö (say eh with rounded lips).',
        words: ['Brüder', 'Mütter', 'Töchter', 'zwölf', 'fünfzig', 'Büro', 'Ärztin', 'freundlich', 'groß', 'hören'],
      },
      landeskunde: {
        title: 'Familie & Anrede im Beruf (Kamerun vs. Deutschland)',
        text: 'In Kamerun nennt man ältere Bekannte oft liebevoll „Tante“ oder „Onkel“. In Deutschland, Österreich und der Schweiz benutzt man diese Wörter nur für die echte Familie. Im Beruf zählt der Vor- und Nachname. Übrigens: Zahlen ab 21 liest man „umgekehrt“ – 24 heißt vier-und-zwanzig!',
      },
      moduleQuiz: [
        {
          prompt: 'Wie alt ___ dein Bruder? – Er ___ 24 Jahre alt.',
          options: ['ist / ist', 'hat / hat', 'bist / hat'],
          answerIndex: 0,
          explanationFr: 'L’âge se dit toujours avec sein (ist).',
          explanationEn: 'Age always uses sein.',
        },
        {
          prompt: 'Wohnst du nicht in Douala? – ___, ich wohne hier seit drei Jahren!',
          options: ['Doch', 'Ja', 'Nein'],
          answerIndex: 0,
          explanationFr: 'On répond « doch » pour contredire une question négative.',
          explanationEn: 'Use doch to contradict a negative question.',
        },
        {
          prompt: 'Das ist Anna und das ist ___ Vater.',
          options: ['ihr', 'sein', 'ihre'],
          answerIndex: 0,
          explanationFr: 'Anna (féminin) → racine ihr- ; der Vater (masculin) → ihr Vater.',
          explanationEn: 'Anna (female) → ihr; Vater (masc.) → ihr Vater.',
        },
        {
          prompt: 'Paul besucht heute ___ Großmutter.',
          options: ['seine', 'ihre', 'sein'],
          answerIndex: 0,
          explanationFr: 'Paul (masculin) → sein- ; die Großmutter (féminin) → seine.',
          explanationEn: 'Paul (male) → sein-; Großmutter (fem.) → seine.',
        },
        {
          prompt: 'Wie schreibt man 47 auf Deutsch?',
          options: ['siebenundvierzig', 'vierzigundsieben', 'siebundvierzig'],
          answerIndex: 0,
          explanationFr: '7 + und + 40 = siebenundvierzig.',
          explanationEn: '47 = siebenundvierzig.',
        },
        {
          prompt: 'Meine Schwester ___ zwei Kinder.',
          options: ['hat', 'habt', 'hast'],
          answerIndex: 0,
          explanationFr: 'sie hat (sans b).',
          explanationEn: '3rd sg. of haben is hat.',
        },
        {
          prompt: 'Wie ist der Plural von „der Bruder“?',
          options: ['die Brüder', 'die Brudern', 'die Bruders'],
          answerIndex: 0,
          explanationFr: 'der Bruder → die Brüder.',
          explanationEn: 'Plural is die Brüder.',
        },
        {
          prompt: '___ Sie verheiratet, Herr Ngwa?',
          options: ['Sind', 'Haben', 'Seid'],
          answerIndex: 0,
          explanationFr: 'verheiratet sein → Sind Sie verheiratet?',
          explanationEn: 'Uses sein: Sind Sie verheiratet?',
        },
        {
          prompt: 'Was ist das Gegenteil von „verheiratet“?',
          options: ['ledig', 'freundlich', 'alt'],
          answerIndex: 0,
          explanationFr: 'ledig = célibataire.',
          explanationEn: 'ledig = single.',
        },
        {
          prompt: 'Mein Onkel arbeitet ___ Ingenieur in Bremen.',
          options: ['als', 'für', 'wie'],
          answerIndex: 0,
          explanationFr: 'Profession avec arbeiten : arbeiten als + Beruf.',
          explanationEn: 'arbeiten als + job title.',
        },
      ],
    },

    // =========================================================================
    // MODULE 3 — ESSEN UND TRINKEN, EINKAUFEN (+ CHECKPOINT 1 AFTER M3)
    // =========================================================================
    {
      id: 3,
      code: 'a1p_m3',
      phase: 'A1.1',
      duration: '7 Std.',
      titleDe: 'Essen und Trinken, Einkaufen',
      titleFr: 'Nourriture, boissons et achats',
      titleEn: 'Food, Drinks & Shopping',
      chapters: [
        'Lektion 1: Auf dem Markt & im Supermarkt',
        'Lektion 2: Im Café und im Restaurant',
        'Lektion 3: Preise, Mengen & was wir mögen',
      ],
      objectivesList: [
        'Ich kann Lebensmittel und Getränke auf Deutsch benennen.',
        'Ich kann im Supermarkt oder auf dem Markt Mengen und Preise fragen.',
        'Ich kann im Restaurant etwas mit „ich möchte“ bestellen und bezahlen.',
        'Ich kann den Akkusativ (einen, den, keinen) richtig anwenden.',
        'Ich kann zwischen „kein“ und „nicht“ unterscheiden.',
        'Ich kann eine Einkaufsliste oder eine kurze Bestellnachricht schreiben.',
      ],
      objectiveFr:
        'Faire ses courses, commander au restaurant, demander les prix en euros/cents et maîtriser l’accusatif masculin, kein/nicht, essen/nehmen/möchten.',
      objectiveEn:
        'Shop for food, order in a café/restaurant, handle euros and cents, and apply masculine accusative, kein vs. nicht, and essen/nehmen/möchten.',
      objectiveDe:
        'Einkaufen, bestellen, Preise nennen und Akkusativ, kein/nicht sowie essen/nehmen/möchten anwenden.',
      explanationDe:
        'Nach „haben, kaufen, essen, trinken, nehmen, suchen, brauchen, möchten“ steht der Akkusativ. Nur der maskuline Artikel ändert sich: der → den, ein → einen, kein → keinen.',
      explanationFr:
        'Après kaufen, essen, trinken, nehmen, haben, möchten, le nom est à l’accusatif : SEUL le masculin singulier change (der→den, ein→einen, kein→keinen). Utilisez « kein » devant un nom sans article et « nicht » devant un adjectif ou verbe.',
      grammarFocus: 'Akkusativ (der→den / ein→einen), kein vs. nicht, essen/nehmen/möchten',
      grammarRule: 'Ich nehme einen Kaffee (m) und ein Brötchen (n). · Ich esse kein Fleisch. · Das ist nicht teuer.',
      examples: [
        {
          de: 'Ich möchte bitte einen Fisch mit Reis und einen Orangensaft.',
          fr: 'Je voudrais un poisson avec du riz et un jus d’orange, s’il vous plaît.',
          en: 'I would like a fish with rice and an orange juice, please.',
        },
        {
          de: 'Wir haben heute leider keine Tomaten, aber frische Bananen.',
          fr: 'Nous n’avons malheureusement pas de tomates aujourd’hui, mais des bananes fraîches.',
          en: 'We have no tomatoes today, but fresh bananas.',
        },
        {
          de: 'Was isst du gern? – Ich esse kein Fleisch, das schmeckt mir nicht.',
          fr: 'Qu’aimes-tu manger ? – Je ne mange pas de viande, je n’aime pas ça.',
          en: 'What do you like to eat? – I eat no meat, I don’t like it.',
        },
      ],
      keyVocab: [
        { de: 'das Brötchen / das Brot', fr: 'le petit pain / le pain', en: 'bread roll / bread' },
        { de: 'der Fisch / das Fleisch', fr: 'le poisson / la viande', en: 'fish / meat' },
        { de: 'das Obst / das Gemüse', fr: 'les fruits / les légumes', en: 'fruit / vegetables' },
        { de: 'die Flasche / das Kilo', fr: 'la bouteille / le kilo', en: 'bottle / kilogram' },
        { de: 'die Rechnung / zahlen', fr: 'l’addition / payer', en: 'bill / to pay' },
        { de: 'günstig / teuer', fr: 'bon marché / cher', en: 'cheap / expensive' },
      ],
      grammarDeepDive: [
        {
          title: '1. Nominativ vs. Akkusativ (der → den, ein → einen)',
          ruleFr:
            'Le féminin (die/eine), le neutre (das/ein) et le pluriel (die/-) NE CHANGENT PAS à l’accusatif ! Seul le masculin (der→den, ein→einen) change après kaufen, essen, trinken, nehmen, möchten.',
          ruleEn:
            'Only masculine singular changes in the accusative (der → den, ein → einen). Feminine, neuter, and plural stay unchanged.',
          achtung:
            'Les francophones oublient souvent le « -en » au masculin : *Ich trinke ein Kaffee* → FAUX → **Ich trinke einen Kaffee** (der Kaffee!).',
          memoryTrick: 'Seul « M » (Masculin) met une cravate « -EN » à l’accusatif : den, einen, keinen.',
          examples: [
            'Der Käse ist frisch. (Nom.) → Ich kaufe den Käse. (Akk.)',
            'Ein Tee kostet 2 Euro. (Nom.) → Ich nehme einen Tee. (Akk.)',
            'Das Wasser ist kalt. → Ich trinke das Wasser.',
          ],
        },
        {
          title: '2. Verneinung: kein vs. nicht',
          ruleFr:
            'Utilisez **kein / keine / keinen** pour nier un NOM sans article ou avec « ein » (Ich habe keinen Hunger). Utilisez **nicht** pour nier un verbe, un adjectif ou un nom avec der/mein.',
          ruleEn:
            'Use kein to negate nouns (replaces ein or zero article). Use nicht to negate verbs, adjectives, or nouns with definite/possessive articles.',
          achtung:
            'Ne dites jamais *« Ich habe nicht Geld »* ni *« Ich esse nicht Fleisch »* ! Dites **Ich habe kein Geld** et **Ich esse kein Fleisch**.',
          memoryTrick: 'K = Kein devant Nomen ; N = Nicht devant Verben/Adjektive.',
          examples: [
            'Ich trinke keinen Kaffee. (der Kaffee → keinen)',
            'Das Brot ist nicht frisch.',
            'Ich esse heute nicht.',
          ],
        },
        {
          title: '3. Verben mit Vokalwechsel (essen, nehmen) & möchten',
          ruleFr:
            'essen → du isst, er/sie isst. nehmen → du nimmst, er/sie nimmt (attention aux deux m!). möchten = forme polie de wollen : ich/er möchte (pas de -t!).',
          ruleEn:
            'essen shifts e→i (du isst, er isst); nehmen shifts e→i and doubles m (du nimmst, er nimmt). möchten means "would like" (ich/er möchte).',
          achtung:
            'Ne dites pas *« Ich will ein Kaffee »* au restaurant (trop brusque !) → dites **Ich möchte einen Kaffee, bitte.** Et attention : *er möchtet* est faux → **er möchte**.',
          memoryTrick: 'Restaurant politeness = möchte (no -t on ich & er/sie/es).',
          examples: [
            'Was nimmst du zum Frühstück? – Ich nehme ein Ei und Brot.',
            'Meine Schwester isst gern Obst.',
            'Wir möchten bitte bezahlen.',
          ],
        },
      ],
      extraLessons: [
        {
          title: 'Lektion 1: Auf dem Markt und im Supermarkt',
          text: 'Am Samstag geht Aminata in den Supermarkt. Sie hat eine Liste: ein Kilo Reis, zwei Kilo Kartoffeln, Bananen und drei Flaschen Wasser. An der Kasse fragt sie: „Haben Sie auch frischen Fisch?“ – „Ja, hier bitte. Ein Kilo kostet neun Euro fünfzig.“ Alles kostet zusammen achtzehn Euro zwanzig.',
          ttsScript:
            'Am Samstag geht Aminata in den Supermarkt. Sie hat eine Liste: ein Kilo Reis, zwei Kilo Kartoffeln, Bananen und drei Flaschen Wasser. An der Kasse fragt sie: Haben Sie auch frischen Fisch? Ja, hier bitte. Ein Kilo kostet neun Euro fünfzig. Alles kostet zusammen achtzehn Euro zwanzig.',
          questions: [
            { q: 'Wie viele Flaschen Wasser kauft Aminata?', a: 'Drei Flaschen.' },
            { q: 'Was kostet ein Kilo Fisch?', a: 'Neun Euro fünfzig (9,50 €).' },
            { q: 'Wie viel bezahlt Aminata insgesamt?', a: '18,20 € (achtzehn Euro zwanzig).' },
          ],
        },
        {
          title: 'Lektion 2: Im Café und im Restaurant',
          text: 'Kellner: Guten Tag! Was möchten Sie bestellen? – Brice: Ich möchte einen Reis mit Hähnchen und einen Apfelsaft, bitte. – Kellner: Und Sie? – Sarah: Ich esse kein Fleisch. Ich nehme eine Gemüsesuppe und ein Mineralwasser. – Später: Entschuldigung, wir möchten bitte zahlen! Zusammen oder getrennt? – Zusammen, bitte.',
          ttsScript:
            'Kellner: Guten Tag! Was möchten Sie bestellen? Brice: Ich möchte einen Reis mit Hähnchen und einen Apfelsaft, bitte. Kellner: Und Sie? Sarah: Ich esse kein Fleisch. Ich nehme eine Gemüsesuppe und ein Mineralwasser. Später: Entschuldigung, wir möchten bitte zahlen! Zusammen oder getrennt? Zusammen, bitte.',
          questions: [
            { q: 'Was bestellt Brice?', a: 'Reis mit Hähnchen und einen Apfelsaft.' },
            { q: 'Warum nimmt Sarah kein Fleisch?', a: 'Sie isst kein Fleisch.' },
            { q: 'Wie bezahlen sie?', a: 'Zusammen.' },
          ],
        },
        {
          title: 'Lektion 3: Preise, Mengen und Geschmack',
          text: 'Paul und Kevin kochen am Abend zusammen. Paul fragt: „Hast du Tomaten und Käse?“ – „Ja, ich habe 500 Gramm Tomaten, aber keinen Käse und keine Milch.“ – „Kein Problem! Ich kaufe schnell einen Käse im Laden. Der Laden dort ist günstig, nicht teuer!“',
          ttsScript:
            'Paul und Kevin kochen am Abend zusammen. Paul fragt: Hast du Tomaten und Käse? Ja, ich habe fünfhundert Gramm Tomaten, aber keinen Käse und keine Milch. Kein Problem! Ich kaufe schnell einen Käse im Laden. Der Laden dort ist günstig, nicht teuer!',
          questions: [
            { q: 'Wie viel Gramm Tomaten hat Kevin?', a: '500 Gramm.' },
            { q: 'Was fehlt zum Kochen?', a: 'Käse und Milch.' },
            { q: 'Ist der Laden teuer?', a: 'Nein, er ist günstig.' },
          ],
        },
      ],
      extraListening: [
        {
          title: 'Hören 1: Einkauf auf dem Wochenmarkt',
          script:
            'Verkäuferin: Guten Morgen! Was darf es sein? Kunde: Guten Morgen! Ich hätte gern zwei Kilo Äpfel und fünfhundert Gramm Tomaten. Haben Sie auch Bananen? Verkäuferin: Nein, heute haben wir leider keine Bananen. Aber die Orangen sind sehr süß und kosten nur zwei Euro pro Kilo. Kunde: Gut, dann nehme ich noch ein Kilo Orangen. Was macht das zusammen? Verkäuferin: Das sind sieben Euro dreißig.',
          questions: [
            { q: 'Wie viele Äpfel kauft der Kunde?', a: 'Zwei Kilo.' },
            { q: 'Warum kauft er keine Bananen?', a: 'Es gibt heute keine Bananen.' },
            { q: 'Wie viel bezahlt der Kunde insgesamt?', a: '7,30 € (sieben Euro dreißig).' },
          ],
        },
        {
          title: 'Hören 2: Bestellung im Bistro',
          script:
            'Kellner: Hallo, was möchten Sie trinken? Gast: Ich nehme einen Kaffee mit Milch, bitte. Und haben Sie Käsebrot? Kellner: Ja, ein Käsebrot kostet drei Euro zwanzig. Möchten Sie auch einen Kuchen? Gast: Nein danke, ich esse keinen Kuchen. Ich nehme nur das Käsebrot und den Kaffee.',
          questions: [
            { q: 'Was trinkt der Gast?', a: 'Einen Kaffee mit Milch.' },
            { q: 'Wie viel kostet das Käsebrot?', a: '3,20 € (drei Euro zwanzig).' },
            { q: 'Nimmt der Gast einen Kuchen?', a: 'Nein, er isst keinen Kuchen.' },
          ],
        },
      ],
      readingTitle: 'Sonderangebot im Supermarkt',
      readingText:
        'Heute bei „Frischmarkt“: Frisches Brot 1,80 €, Milch 1 Liter 1,10 €, Äpfel 1 Kilo nur 2,20 €! Kaffee ist heute nicht im Angebot. Geöffnet von 7 bis 20 Uhr.',
      readingQuestion: {
        prompt: 'Was ist heute im Angebot?',
        options: ['Äpfel, Brot und Milch', 'Kaffee und Tee', 'Nur Fleisch'],
        answerIndex: 0,
        explanationFr: 'Le texte dit que Kaffee n’est PAS en promotion, contrairement à Brot, Milch, Äpfel.',
        explanationEn: 'Bread, milk, and apples are on offer; coffee is not.',
      },
      listeningPrompt:
        'Guten Tag! Ich möchte gern ein Brötchen mit Käse und einen kleinen Tee. – Gerne! Das macht zusammen drei Euro fünfzig.',
      listeningTranslationFr:
        'Bonjour ! Je voudrais un petit pain au fromage et un petit thé. – Avec plaisir ! Cela fait 3,50 € au total.',
      listeningQuestion: {
        prompt: 'Wie viel kostet alles zusammen?',
        options: ['3,50 €', '4,50 €', '2,50 €'],
        answerIndex: 0,
        explanationFr: 'drei Euro fünfzig = 3,50 €.',
        explanationEn: '3.50 euros.',
      },
      writingTaskPrompt:
        'Schreiben Sie eine kurze SMS (20–30 Wörter) an Ihren Mitbewohner: Sie kochen heute Abend und brauchen 3 Lebensmittel aus dem Supermarkt.',
      writingModel: {
        format: 'Start Deutsch 1 Practice: Kurze Einkaufsnachricht (20–30 Wörter)',
        prompt:
          'Sie kochen heute Abend. Schreiben Sie eine kurze Nachricht an Ihren Freund: Was brauchen Sie? Wann essen Sie?',
        modelAnswer:
          'Hallo Brice, ich koche heute Abend Fisch mit Reis! Kannst du bitte ein Kilo Reis, Tomaten und zwei Flaschen Wasser kaufen? Wir essen um 19 Uhr. Danke, Nadine!',
        checklist: [
          'Grund der Nachricht (kochen) genannt',
          'Lebensmittel mit Mengenangaben',
          'Uhrzeit erwähnt',
          'Akkusativ richtig (einen, zwei Flaschen…)',
          '20–30 Wörter',
        ],
      },
      speakingPrompt:
        'Bestellen Sie im Restaurant ein Essen und ein Getränk, fragen Sie nach dem Preis und bitten Sie um die Rechnung.',
      speakingRoleplay: {
        title: 'Rollenspiel: Im Restaurant / Café',
        prompt: 'Einer ist Kellner, einer ist Gast. Bestellen Sie ein Gericht, sagen Sie, was Sie nicht essen, und zahlen Sie getrennt.',
        phrases: [
          'Was möchten Sie bestellen?',
          'Ich möchte gern einen / eine / ein …',
          'Ich esse kein Fleisch / keinen Fisch.',
          'Zahlen bitte! Getrennt, bitte.',
        ],
        modelAnswer:
          'Kellner: Guten Tag! Was möchten Sie? Gast: Ich möchte eine Suppe und einen Orangensaft, bitte. Ich esse kein Fleisch. Später: Entschuldigung, zahlen bitte! Getrennt!',
      },
      pronunciation: {
        topic: 'Diphthonge ei [aɪ̯] vs. ie [iː] & ch ([ç] vs. [x])',
        tipFr:
          'Attention : « ei » se prononce AÏ (Reis, ein, Preis), tandis que « ie » se prononce I long (vier, Bier, Kaffee…)! Ne les inversez pas !',
        tipEn:
          'ei sounds like "eye" (Reis, Preis); ie sounds like long "ee" (vier, Bier).',
        words: ['Reis', 'Preis', 'Fleisch', 'ein', 'vier', 'Bier', 'Milch', 'Brötchen', 'Kuchen', 'Flasche'],
      },
      landeskunde: {
        title: 'Das „Pfand“-System in Deutschland & Essen im Alltag',
        text: 'In Deutschland bezahlt man auf viele Plastikflaschen und Dosen ein „Pfand“ (oft 25 Cent extra). Bringen Sie die leere Flasche zurück in den Supermarkt zum Pfandautomaten – dort bekommen Sie Ihr Geld zurück! Achtung im Restaurant: Leitungswasser bekommt man selten umsonst; meistens bestellt man eine Flasche „Mineralwasser“ (mit oder ohne Gas).',
      },
      moduleQuiz: [
        {
          prompt: 'Ich nehme ___ Orangensaft, bitte. (der Orangensaft)',
          options: ['einen', 'ein', 'eine'],
          answerIndex: 0,
          explanationFr: 'der Orangensaft à l’accusatif → einen Orangensaft.',
          explanationEn: 'Masculine accusative: einen.',
        },
        {
          prompt: 'Wir haben heute leider ___ Brot mehr.',
          options: ['kein', 'keinen', 'nicht'],
          answerIndex: 0,
          explanationFr: 'das Brot (neutre) sans article → kein Brot.',
          explanationEn: 'Neuter noun negation takes kein.',
        },
        {
          prompt: 'Die Suppe schmeckt gut, sie ist ___ salzig.',
          options: ['nicht', 'kein', 'keine'],
          answerIndex: 0,
          explanationFr: 'Devant un adjectif (salzig), on utilise nicht.',
          explanationEn: 'Adjectives are negated with nicht.',
        },
        {
          prompt: 'Was ___ du am liebsten zum Mittagessen? (essen)',
          options: ['isst', 'esst', 'esse'],
          answerIndex: 0,
          explanationFr: 'essen → du isst.',
          explanationEn: 'du isst.',
        },
        {
          prompt: 'Mein Bruder ___ heute nur einen Salat. (nehmen)',
          options: ['nimmt', 'nehmt', 'nimmst'],
          answerIndex: 0,
          explanationFr: 'nehmen → er nimmt (avec double m).',
          explanationEn: 'er nimmt.',
        },
        {
          prompt: 'Frau Weber ___ gern eine Tasse Kaffee trinken.',
          options: ['möchte', 'möchtet', 'möchten'],
          answerIndex: 0,
          explanationFr: 'er/sie/es möchte (sans -t).',
          explanationEn: '3rd sg. is möchte.',
        },
        {
          prompt: 'Wie bezahlt man einzeln im Restaurant? – ___ bitte!',
          options: ['Getrennt', 'Zusammen', 'Kostenlos'],
          answerIndex: 0,
          explanationFr: 'getrennt = séparément ; zusammen = ensemble.',
          explanationEn: 'getrennt = separately.',
        },
        {
          prompt: 'Welcher Artikel stimmt? Ich kaufe ___ Kilo Äpfel.',
          options: ['ein', 'eine', 'einen'],
          answerIndex: 0,
          explanationFr: 'das Kilo → ein Kilo.',
          explanationEn: 'das Kilo → ein Kilo.',
        },
        {
          prompt: '1 Euro hat 100 ___.',
          options: ['Cent', 'Franken', 'Gramm'],
          answerIndex: 0,
          explanationFr: 'La sous-unité de l’euro est le Cent.',
          explanationEn: '1 Euro = 100 Cents.',
        },
        {
          prompt: 'Was ist kein Getränk?',
          options: ['das Brötchen', 'der Apfelsaft', 'das Mineralwasser'],
          answerIndex: 0,
          explanationFr: 'das Brötchen est un petit pain.',
          explanationEn: 'das Brötchen is a bread roll.',
        },
      ],
    },

    // =========================================================================
    // MODULE 4 — TAGESABLAUF UND ZEIT
    // =========================================================================
    {
      id: 4,
      code: 'a1p_m4',
      phase: 'A1.1',
      duration: '7 Std.',
      titleDe: 'Tagesablauf und Zeit',
      titleFr: 'Emploi du temps et heure',
      titleEn: 'Daily Routine & Time',
      chapters: [
        'Lektion 1: Wie spät ist es? (Offiziell & Alltag)',
        'Lektion 2: Mein Alltag von morgens bis abends',
        'Lektion 3: Termine mit können & müssen',
      ],
      objectivesList: [
        'Ich kann die Uhrzeit offiziell und im Alltag verstehen und sagen.',
        'Ich kann Wochentage, Monate und Tageszeiten (um, am, im, in der Nacht) richtig benutzen.',
        'Ich kann meinen Tagesablauf mit trennbaren Verben (aufstehen, anfangen, einkaufen…) beschreiben.',
        'Ich kann ausdrücken, was ich kann oder muss (Satzklammer!).',
        'Ich kann eine kurze formelle E-Mail schreiben, um einen Termin abzusagen oder zu verschieben.',
      ],
      objectiveFr:
        'Lire l’heure (attention à halb neun = 8 h 30 !), décrire sa journée avec les verbes séparables, utiliser um/am/im et les modaux können/müssen.',
      objectiveEn:
        'Tell official and everyday time (watch out for halb neun = 8:30!), describe routines with separable verbs, use time prepositions, and apply können/müssen.',
      objectiveDe:
        'Uhrzeiten, Wochentage/Monate, trennbare Verben und Modalverben (können, müssen) im Satzrahmen anwenden.',
      explanationDe:
        'Bei trennbaren Verben (aufstehen, einkaufen, anrufen, anfangen) wandert die Vorsilbe im Präsens ans Satzende! Bei Modalverben (können, müssen) steht das Modalverb auf Position 2 und der Infinitiv am Ende.',
      explanationFr:
        'Attention à « halb » : halb acht = 7 h 30 (jamais 8 h 30 !). Les prépositions sont : um (heure), am (jour/moment de la journée), im (mois), in der Nacht (la nuit !). Verbes séparables : Ich stehe um 6 Uhr AUF.',
      grammarFocus: 'Zeitpräpositionen (um/am/im), trennbare Verben & Modalverben können/müssen',
      grammarRule: 'um 8 Uhr · am Montag · im Mai · in der Nacht · Ich stehe um 6 Uhr auf. · Ich muss heute arbeiten.',
      examples: [
        {
          de: 'Ich stehe jeden Tag um halb sieben auf und fange um acht Uhr an.',
          fr: 'Je me lève chaque jour à 6 h 30 et je commence à 8 h.',
          en: 'I get up at 6:30 every day and start at 8:00.',
        },
        {
          de: 'Am Nachmittag kaufe ich im Supermarkt ein.',
          fr: 'L’après-midi, je fais les courses au supermarché.',
          en: 'In the afternoon I shop at the supermarket.',
        },
        {
          de: 'Entschuldigung, ich muss morgen arbeiten und kann nicht kommen.',
          fr: 'Excusez-moi, je dois travailler demain et je ne peux pas venir.',
          en: 'Sorry, I must work tomorrow and cannot come.',
        },
      ],
      keyVocab: [
        { de: 'aufstehen / aufwachen', fr: 'se lever / se réveiller', en: 'to get up / wake up' },
        { de: 'anfangen / enden', fr: 'commencer / finir', en: 'to start / end' },
        { de: 'einkaufen / anrufen', fr: 'faire les courses / appeler', en: 'to shop / call' },
        { de: 'absagen', fr: 'annuler (un rendez-vous)', en: 'to cancel' },
        { de: 'pünktlich', fr: 'ponctuel / à l’heure', en: 'on time' },
        { de: 'der Feierabend', fr: 'la fin de journée de travail', en: 'end of workday' },
      ],
      grammarDeepDive: [
        {
          title: '1. Uhrzeiten & Zeitpräpositionen (um, am, im, von … bis)',
          ruleFr:
            'um + heure (um 14 Uhr) · am + jour ou moment du jour (am Montag, am Morgen) · im + mois/saison (im August) · EXCEPTION : **in der Nacht** (la nuit) !',
          ruleEn:
            'um = clock time, am = day/part of day, im = month/season. Exception: in der Nacht (at night).',
          achtung:
            'PIÈGE CLASSIQUE : « halb neun » ne veut PAS dire 9 h 30, mais **8 h 30** (la moitié vers 9 h) ! Et ne dites pas *am Nacht* → **in der Nacht**.',
          memoryTrick: 'halb 9 = 30 min BEFORE 9 = 8:30! · AM (day), UM (clock), IM (month).',
          examples: [
            'Der Deutschkurs ist von Montag bis Freitag um 9:00 Uhr.',
            'Im Dezember ist es in Deutschland kalt.',
            'Um Viertel vor zehn (9:45 Uhr) haben wir Pause.',
          ],
        },
        {
          title: '2. Trennbare Verben & Satzklammer',
          ruleFr:
            'Les préfixes ab-, an-, auf-, ein-, fern-, mit-, zurück- se détachent au présent et se placent TOUT À LA FIN de la phrase.',
          ruleEn:
            'Separable prefixes (auf-, ein-, an-, ab-, fern-) split off and go to the very end of a main clause.',
          achtung:
            'N’oubliez pas le préfixe à la fin (*Ich stehe um 7 Uhr* = je suis debout ≠ **Ich stehe um 7 Uhr auf** = je me lève).',
          memoryTrick: 'Verbe = 2 morceaux : le moteur reste en Pos. 2, la remorque part au bout !',
          examples: [
            'Wann stehst du auf? – Ich stehe um 6 Uhr auf.',
            'Mein Kurs fängt um halb neun an.',
            'Abends sehe ich manchmal fern.',
          ],
        },
        {
          title: '3. Modalverben können & müssen',
          ruleFr:
            'ich/er/sie/es **kann** (pouvoir) et **muss** (devoir). Pas de -t à la 3e personne ! Le 2e verbe va à l’infinitif (soudé si séparable : *aufstehen*) tout à la fin.',
          ruleEn:
            'ich/er/sie/es kann and muss take no ending. The main verb moves to the end in the infinitive (aufstehen stays together).',
          achtung:
            'Ne dites jamais *« Ich muss aufstehe »* ou *« Er kannt »*. Correct : **Ich muss um 6 Uhr aufstehen** / **Er kann gut kochen**.',
          memoryTrick: 'With a modal at Pos. 2, separable verbs stay GLUED together at the end (muss … aufstehen).',
          examples: [
            'Ich muss heute leider bis 18 Uhr arbeiten.',
            'Können Sie mir morgen helfen?',
            'Wir können am Samstag einkaufen gehen.',
          ],
        },
      ],
      extraLessons: [
        {
          title: 'Lektion 1: Wie spät ist es?',
          text: 'Es ist Montagmorgen, Viertel nach sieben. Paul wacht auf und fragt: „Wie spät ist es schon?“ Es ist 7:15 Uhr. Sein Bus fährt um halb acht – also um 7:30 Uhr! Paul hat nur 15 Minuten Zeit. Um Punkt 8:00 Uhr fängt sein Sprachkurs an.',
          ttsScript:
            'Es ist Montagmorgen, Viertel nach sieben. Paul wacht auf und fragt: Wie spät ist es schon? Es ist sieben Uhr fünfzehn. Sein Bus fährt um halb acht, also um sieben Uhr dreißig! Paul hat nur fünfzehn Minuten Zeit. Um Punkt acht Uhr fängt sein Sprachkurs an.',
          questions: [
            { q: 'Wie spät ist es, als Paul aufwacht?', a: '7:15 Uhr (Viertel nach sieben).' },
            { q: 'Wann fährt sein Bus?', a: 'Um 7:30 Uhr (halb acht).' },
            { q: 'Wann beginnt der Sprachkurs?', a: 'Um 8:00 Uhr.' },
          ],
        },
        {
          title: 'Lektion 2: Mein Alltag von morgens bis abends',
          text: 'Ich bin Claire und arbeite im Krankenhaus in Köln. Mein Tag ist lang: Ich stehe um halb sechs auf. Um sieben Uhr fängt meine Arbeit an. Von zwölf bis halb eins mache ich Mittagspause. Um 15:30 Uhr habe ich Feierabend. Danach kaufe ich ein, koche und rufe abends meine Eltern in Kamerun an.',
          ttsScript:
            'Ich bin Claire und arbeite im Krankenhaus in Köln. Mein Tag ist lang: Ich stehe um halb sechs auf. Um sieben Uhr fängt meine Arbeit an. Von zwölf bis halb eins mache ich Mittagspause. Um fünfzehn Uhr dreißig habe ich Feierabend. Danach kaufe ich ein, koche und rufe abends meine Eltern in Kamerun an.',
          questions: [
            { q: 'Wann steht Claire auf?', a: 'Um 5:30 Uhr (halb sechs).' },
            { q: 'Wie lange dauert ihre Mittagspause?', a: '30 Minuten (von 12:00 bis 12:30 Uhr).' },
            { q: 'Wen ruft sie am Abend an?', a: 'Ihre Eltern in Kamerun.' },
          ],
        },
        {
          title: 'Lektion 3: Einen Termin absagen',
          text: 'Sekretär: Praxis Dr. Klein, guten Tag! – Patient: Guten Tag, hier ist Martin Ngono. Ich habe am Mittwoch um 14 Uhr einen Termin, aber ich muss arbeiten und kann nicht kommen. – Sekretär: Kein Problem, Herr Ngono. Können Sie am Freitag um halb elf kommen? – Patient: Ja, 10:30 Uhr passt super. Vielen Dank!',
          ttsScript:
            'Sekretär: Praxis Doktor Klein, guten Tag! Patient: Guten Tag, hier ist Martin Ngono. Ich habe am Mittwoch um 14 Uhr einen Termin, aber ich muss arbeiten und kann nicht kommen. Sekretär: Kein Problem, Herr Ngono. Können Sie am Freitag um halb elf kommen? Patient: Ja, zehn Uhr dreißig passt super. Vielen Dank!',
          questions: [
            { q: 'Warum sagt Herr Ngono den Termin am Mittwoch ab?', a: 'Er muss arbeiten und kann nicht kommen.' },
            { q: 'Wann ist der neue Termin?', a: 'Am Freitag um 10:30 Uhr (halb elf).' },
            { q: 'Passt der neue Termin?', a: 'Ja, er passt super.' },
          ],
        },
      ],
      extraListening: [
        {
          title: 'Hören 1: Öffnungszeiten der Bibliothek',
          script:
            'Liebe Studentinnen und Studenten! Die Bibliothek ist von Montag bis Freitag von 8 Uhr bis 20 Uhr geöffnet. Am Samstag öffnen wir um 9 Uhr 30 und schließen schon um 14 Uhr. Am Sonntag ist die Bibliothek geschlossen.',
          questions: [
            { q: 'Wann öffnet die Bibliothek von Montag bis Freitag?', a: 'Um 8:00 Uhr.' },
            { q: 'Wann schließt die Bibliothek am Samstag?', a: 'Um 14:00 Uhr.' },
            { q: 'Ist die Bibliothek am Sonntag geöffnet?', a: 'Nein, sie ist geschlossen.' },
          ],
        },
        {
          title: 'Hören 2: Sabines Tagesablauf',
          script:
            'Sabine: Morgens stehe ich um 6 Uhr 30 auf und trinke zuerst einen Kaffee. Um Viertel vor acht fahre ich zur Arbeit. Nach der Arbeit mache ich Sport oder kaufe im Supermarkt ein. Abends sehe ich ein bisschen fern und schlafe um 22 Uhr.',
          questions: [
            { q: 'Wann steht Sabine auf?', a: 'Um 6:30 Uhr.' },
            { q: 'Wann fährt sie zur Arbeit?', a: 'Um 7:45 Uhr (Viertel vor acht).' },
            { q: 'Wann geht sie schlafen?', a: 'Um 22:00 Uhr.' },
          ],
        },
      ],
      readingTitle: 'Öffnungszeiten der Sprachschule',
      readingText:
        'Deutschschule „Brücke“: Unser Büro ist montags, mittwochs und freitags von 8:30 bis 17:00 Uhr geöffnet. Am Dienstag und Donnerstag schließen wir um 13:00 Uhr. Im August machen wir zwei Wochen Pause.',
      readingQuestion: {
        prompt: 'Bis wann ist das Büro am Donnerstag geöffnet?',
        options: ['Bis 13:00 Uhr', 'Bis 17:00 Uhr', 'Den ganzen Tag geschlossen'],
        answerIndex: 0,
        explanationFr: '« Am Dienstag und Donnerstag schließen wir um 13:00 Uhr. »',
        explanationEn: 'Closes at 13:00 on Tuesday and Thursday.',
      },
      listeningPrompt:
        'Hallo Paul, unser Kurs fängt heute nicht um neun Uhr an, sondern erst um halb zehn! Bitte komm pünktlich um neun Uhr dreißig.',
      listeningTranslationFr:
        'Salut Paul, notre cours ne commence pas à 9 h aujourd’hui, mais seulement à 9 h 30 ! Viens à l’heure à 9 h 30 s’il te plaît.',
      listeningQuestion: {
        prompt: 'Wann fängt der Kurs heute an?',
        options: ['Um 9:30 Uhr', 'Um 8:30 Uhr', 'Um 9:00 Uhr'],
        answerIndex: 0,
        explanationFr: 'halb zehn = 9 h 30.',
        explanationEn: 'halb zehn = 9:30.',
      },
      writingTaskPrompt:
        'Schreiben Sie eine kurze formelle E-Mail (20–30 Wörter) an Ihren Lehrer: Sie müssen arbeiten und können morgen um 9 Uhr nicht kommen; fragen Sie nach einem neuen Termin.',
      writingModel: {
        format: 'Start Deutsch 1 Practice: Formelle Terminabsage (20–30 Wörter)',
        prompt: 'Sagen Sie Ihren Termin/Kurs morgen ab und bitten Sie um einen neuen Termin.',
        modelAnswer:
          'Sehr geehrter Herr Weber, ich muss morgen leider arbeiten und kann um 9 Uhr nicht kommen. Können wir uns am Freitag um 11 Uhr treffen? Mit freundlichen Grüßen, Paul Ngwa',
        checklist: [
          'Formelle Anrede und Grußformel',
          'Grund der Absage mit müssen/können',
          'Neuer Terminvorschlag mit Uhrzeit/Tag',
          'Satzklammer korrekt',
          '20–30 Wörter',
        ],
      },
      speakingPrompt:
        'Erzählen Sie über Ihren Tagesablauf: Wann stehen Sie auf? Wann arbeiten oder lernen Sie? Was machen Sie am Abend?',
      speakingRoleplay: {
        title: 'Rollenspiel: Termin telefonisch verschieben',
        prompt: 'Sie haben am Donnerstag um 10 Uhr einen Termin im Büro. Rufen Sie an, sagen Sie ab und machen Sie einen neuen Termin.',
        phrases: [
          'Ich habe am Donnerstag um … einen Termin.',
          'Ich muss leider arbeiten und kann nicht kommen.',
          'Wann haben Sie Zeit?',
          'Am Freitag um halb elf passt es gut!',
        ],
        modelAnswer:
          'A: Guten Tag, hier ist Clarisse. Ich muss meinen Termin am Donnerstag um 10 Uhr absagen. Kann ich am Freitag kommen? B: Ja, um halb elf! A: Super, vielen Dank!',
      },
      pronunciation: {
        topic: 'sp- [ʃp] & st- [ʃt] am Wortanfang',
        tipFr:
          'En début de mot (ou après un préfixe séparable comme auf-stehen), « sp » se prononce CH-P (sprechen = chprechen) et « st » se prononce CH-T (stehen = chtehen) !',
        tipEn:
          'At the start of a word or stem, sp sounds like SHP and st sounds like SHT.',
        words: ['sprechen', 'spät', 'Sport', 'Sprache', 'stehen', 'aufstehen', 'Stadt', 'Stunde', 'studieren', 'Start'],
      },
      landeskunde: {
        title: 'Pünktlichkeit & Termine in Deutschland, Österreich und der Schweiz',
        text: 'In Deutschland, Österreich und der Schweiz ist Pünktlichkeit sehr wichtig. Für Arztpraxen, Ämter und Beratungen braucht man fast immer einen Termin vorher! Wenn Sie 10 Minuten zu spät kommen, rufen Sie kurz an oder schreiben Sie eine Nachricht. Wenn Sie gar nicht kommen können, sagen Sie bitte mindestens 24 Stunden vorher ab.',
      },
      moduleQuiz: [
        {
          prompt: 'Wie spät ist „halb sieben“?',
          options: ['6:30 Uhr', '7:30 Uhr', '6:15 Uhr'],
          answerIndex: 0,
          explanationFr: 'halb sieben = 6 h 30 (30 min avant 7 h).',
          explanationEn: 'halb sieben = 6:30.',
        },
        {
          prompt: '___ Nacht arbeitet mein Onkel im Krankenhaus.',
          options: ['In der', 'Am', 'Im'],
          answerIndex: 0,
          explanationFr: 'Exception obligatoire : in der Nacht.',
          explanationEn: 'Fixed phrase: in der Nacht.',
        },
        {
          prompt: 'Ich ___ jeden Morgen um sechs Uhr ___. (aufstehen)',
          options: ['stehe … auf', 'aufstehe … -', 'stehst … auf'],
          answerIndex: 0,
          explanationFr: 'Verbe séparable : ich stehe … auf.',
          explanationEn: 'Separable verb: ich stehe … auf.',
        },
        {
          prompt: 'Wann ___ der Deutschkurs ___? (anfangen)',
          options: ['fängt … an', 'fangt … an', 'anfängt … -'],
          answerIndex: 0,
          explanationFr: 'anfangen change a → ä : fängt … an.',
          explanationEn: 'Vowel shift a → ä: fängt … an.',
        },
        {
          prompt: 'Ich muss morgen früh ___.',
          options: ['aufstehen', 'stehe auf', 'aufstehe'],
          answerIndex: 0,
          explanationFr: 'Après un verbe modal, l’infinitif reste soudé à la fin.',
          explanationEn: 'With modal verb, infinitive stays glued together.',
        },
        {
          prompt: '___ August fliegen viele Studenten nach Deutschland.',
          options: ['Im', 'Am', 'Um'],
          answerIndex: 0,
          explanationFr: 'Les mois prennent « im ».',
          explanationEn: 'Months use im.',
        },
        {
          prompt: 'Er ___ sehr gut Fußball spielen.',
          options: ['kann', 'kannst', 'können'],
          answerIndex: 0,
          explanationFr: 'er/sie/es kann (sans -t).',
          explanationEn: '3rd sg. of können is kann.',
        },
        {
          prompt: 'Wie sagt man „13:45“ im Alltag?',
          options: ['Viertel vor zwei', 'Viertel nach eins', 'halb zwei'],
          answerIndex: 0,
          explanationFr: '13 h 45 = un quart d’heure avant 2 h (Viertel vor zwei).',
          explanationEn: '13:45 = quarter to two = Viertel vor zwei.',
        },
        {
          prompt: 'Was bedeutet „Feierabend“?',
          options: ['la fin de journée de travail', 'une fête le soir', 'le petit-déjeuner'],
          answerIndex: 0,
          explanationFr: 'Feierabend = la fin du travail de la journée.',
          explanationEn: 'Feierabend = time off after work.',
        },
        {
          prompt: 'Wir ___ am Samstag leider arbeiten.',
          options: ['müssen', 'muss', 'musst'],
          answerIndex: 0,
          explanationFr: 'wir müssen.',
          explanationEn: 'wir takes müssen.',
        },
      ],
    },

    // =========================================================================
    // MODULE 5 — WOHNEN UND DIE STADT
    // =========================================================================
    {
      id: 5,
      code: 'a1p_m5',
      phase: 'A1.2',
      duration: '7 Std.',
      titleDe: 'Wohnen und die Stadt',
      titleFr: 'Logement et ville',
      titleEn: 'Living & the City',
      chapters: [
        'Lektion 1: Meine Wohnung und meine Möbel',
        'Lektion 2: In der Stadt — Wohin? Wo?',
        'Lektion 3: Mit Bus und U-Bahn unterwegs',
      ],
      objectivesList: [
        'Ich kann Zimmer und Möbel in einer Wohnung beschreiben.',
        'Ich kann Wohnungsanzeigen verstehen und die Miete vergleichen.',
        'Ich kann mit Präpositionen + Dativ sagen, wo etwas ist (in der Küche, am Bahnhof).',
        'Ich kann zwischen „zu“ und „nach“ unterscheiden und den Weg erklären.',
        'Ich kann mit „es gibt“ + Akkusativ und dem Imperativ Orte beschreiben.',
        'Ich kann das Datum mit Ordinalzahlen sagen (am ersten Mai).',
      ],
      objectiveFr:
        'Décrire un logement et la ville, demander son chemin, utiliser le Datif de localisation (in/an/auf/bei/mit), zu vs. nach, es gibt + Akkusativ, l’impératif et les dates.',
      objectiveEn:
        'Describe rooms/furniture, give directions, use Dative location (in/an/auf/bei/mit), distinguish zu vs. nach, use es gibt + Accusative, imperative, and ordinal dates.',
      objectiveDe:
        'Wohnung und Stadt beschreiben, Ort mit Dativ (in/an/auf/bei/mit), zu vs. nach, es gibt + Akk., Imperativ und Datum anwenden.',
      explanationDe:
        'Auf die Frage „Wo?“ folgt der Dativ (der/das → dem, die → der: in der Küche, im Zimmer). Für den Weg zu einer Stadt/einem Land nutzt man „nach“ (nach Berlin), für Gebäude/Personen „zu“ (zum Arzt, zur Bank).',
      explanationFr:
        'Pour situer (Wo ?), utilisez le DATIF : der/das → dem (im = in dem), die → der (in der Küche!). Direction : « nach » pour villes/pays/hause, « zu » (zum/zur) pour personnes et bâtiments en ville. Impératif : Gehen Sie geradeaus!',
      grammarFocus: 'Lokaler Dativ (in/an/auf/bei/mit + zu/nach), es gibt + Akk., Imperativ & Datum',
      grammarRule: 'Wo? Im Zimmer / in der Küche / am Bahnhof. · Wohin? nach Berlin / zum Bahnhof / zur Post. · am 1. (ersten) Mai.',
      examples: [
        {
          de: 'In meiner Wohnung gibt es ein Wohnzimmer, eine Küche und einen Balkon.',
          fr: 'Dans mon appartement, il y a un salon, une cuisine et un balcon.',
          en: 'In my flat there is a living room, a kitchen, and a balcony.',
        },
        {
          de: 'Der Tisch steht in der Küche, und das Bett steht im Schlafzimmer.',
          fr: 'La table est dans la cuisine et le lit est dans la chambre.',
          en: 'The table is in the kitchen and the bed is in the bedroom.',
        },
        {
          de: 'Gehen Sie hier geradeaus und dann links zur U-Bahn!',
          fr: 'Allez tout droit ici puis à gauche vers le métro !',
          en: 'Go straight ahead here and then left to the subway!',
        },
      ],
      keyVocab: [
        { de: 'die Miete / das Zimmer', fr: 'le loyer / la chambre', en: 'rent / room' },
        { de: 'die Küche / das Bad', fr: 'la cuisine / la salle de bain', en: 'kitchen / bathroom' },
        { de: 'der Schrank / das Sofa', fr: 'l’armoire / le canapé', en: 'wardrobe / sofa' },
        { de: 'geradeaus / links / rechts', fr: 'tout droit / à gauche / à droite', en: 'straight / left / right' },
        { de: 'die Haltestelle', fr: 'l’arrêt de bus/tram', en: 'transit stop' },
        { de: 'am ersten (1.) Mai', fr: 'le 1er mai', en: 'on May 1st' },
      ],
      grammarDeepDive: [
        {
          title: '1. Dativ für Orte (Wo?) & zu vs. nach (Wohin?)',
          ruleFr:
            'Au Datif (Wo?) : der/das → dem (im = in dem, am = an dem), die → der (in der), Pluriel → den (+ -n). Direction (Wohin?) : **nach** (+ ville/pays/Hause), **zu** (+ personnes/lieux : zum = zu dem, zur = zu der).',
          ruleEn:
            'Dative location (Wo?): der/das→dem (im/am), die→der, pl.→den(-n). Direction: nach (cities/countries/Hause) vs. zu (people/places: zum/zur).',
          achtung:
            'Erreur fréquente : *in die Küche* (mouvement) au lieu de **in der Küche** (position fixe : Le frigo est dans la cuisine). Et ne dites jamais *« Ich gehe nach der Arzt »* → **zum Arzt** !',
          memoryTrick: 'Dative « MR. N » : dem (M), der (F/à cause de « R »), dem (N). Et NACH = carte géographique (pays/villes) ; ZU = adresse locale !',
          examples: [
            'Wo ist Paul? – Er kocht in der Küche. (die → der)',
            'Ich wohne bei meinen Eltern. (Pl. + -n)',
            'Am Montag fahre ich mit dem Bus zur Schule.',
          ],
        },
        {
          title: '2. es gibt + Akkusativ & der Imperativ (Wegbeschreibung)',
          ruleFr:
            '« es gibt » (= il y a) demande toujours l’ACCUSATIF (Es gibt einen Park). Pour indiquer le chemin : Imperativ **Sie** (Nehmen Sie…!), **du** (Geh! Nimm!), **ihr** (Geht!).',
          ruleEn:
            'es gibt always governs the Accusative (einen Park). Directions use the Imperative: Sie (Gehen Sie!), du (Geh!), ihr (Geht!).',
          achtung:
            'Au tutoiement (du), ne mettez pas le -st ni « du » : *Gehst du rechts!* → FAUX → **Geh rechts!** Pour fahren : **Fahr** (sans Umlaut ä)!',
          memoryTrick: 'es gibt = Accusative twin (always einen/eine/ein).',
          examples: [
            'In unserer Straße gibt es einen Supermarkt.',
            'Gehen Sie 100 Meter geradeaus!',
            'Nimm bitte den Bus Nummer 12!',
          ],
        },
        {
          title: '3. Ordinalzahlen & Datum',
          ruleFr:
            'Nombres 1–19 : +-te (zweite, vierte), irréguliers : **erste (1.), dritte (3.), siebte (7.), achte (8.)**. À partir de 20 : +-ste (zwanzigste). Après « am » (= an dem, Datif), ajoutez **-n** : am erste**n** Mai.',
          ruleEn:
            '1–19 add -te (irregular: erste, dritte, siebte, achte); 20+ add -ste. After am (Dative), add -n: am ersten Mai.',
          achtung:
            'N’oubliez pas le -n après am : *am erste Juni* → FAUX → **am ersten Juni**.',
          memoryTrick: '1, 3, 7, 8 are special (erste, dritte, siebte, achte); after AM add -N!',
          examples: [
            'Heute ist der erste Juni.',
            'Am achten August fahre ich nach Bonn.',
            'Der Kurs beginnt am zwanzigsten Oktober.',
          ],
        },
      ],
      extraLessons: [
        {
          title: 'Lektion 1: Meine Wohnung und meine Möbel',
          text: 'Hallo! Ich bin Patrick und wohne jetzt in einer WG in Bonn. Die Wohnung hat drei Zimmer, eine Küche und ein Bad. Mein Zimmer ist klein, aber hell. Es gibt ein Bett, einen Tisch, einen Stuhl und einen großen Schrank. Die Miete kostet 390 Euro im Monat. Im Wohnzimmer steht ein Sofa.',
          ttsScript:
            'Hallo! Ich bin Patrick und wohne jetzt in einer WG in Bonn. Die Wohnung hat drei Zimmer, eine Küche und ein Bad. Mein Zimmer ist klein, aber hell. Es gibt ein Bett, einen Tisch, einen Stuhl und einen großen Schrank. Die Miete kostet dreihundertneunzig Euro im Monat. Im Wohnzimmer steht ein Sofa.',
          questions: [
            { q: 'Wie viele Zimmer hat die Wohnung?', a: 'Drei Zimmer (plus Küche und Bad).' },
            { q: 'Wie viel kostet die Miete?', a: '390 Euro im Monat.' },
            { q: 'Was steht im Wohnzimmer?', a: 'Ein Sofa.' },
          ],
        },
        {
          title: 'Lektion 2: In der Stadt — Wohin? Wo?',
          text: 'Touristin: Entschuldigung! Gibt es hier in der Nähe eine Bank? – Passant: Ja! Gehen Sie hier geradeaus bis zur Ampel. An der Ampel gehen Sie nach links. Dort sehen Sie ein Café. Neben dem Café ist die Bank. – Touristin: Und wie komme ich zum Bahnhof? – Passant: Fahren Sie mit dem Bus 10 direkt zum Bahnhof!',
          ttsScript:
            'Touristin: Entschuldigung! Gibt es hier in der Nähe eine Bank? Passant: Ja! Gehen Sie hier geradeaus bis zur Ampel. An der Ampel gehen Sie nach links. Dort sehen Sie ein Café. Neben dem Café ist die Bank. Touristin: Und wie komme ich zum Bahnhof? Passant: Fahren Sie mit dem Bus zehn direkt zum Bahnhof!',
          questions: [
            { q: 'Was sucht die Touristin zuerst?', a: 'Eine Bank.' },
            { q: 'Wo genau ist die Bank?', a: 'Neben dem Café.' },
            { q: 'Welcher Bus fährt zum Bahnhof?', a: 'Der Bus Nummer 10.' },
          ],
        },
        {
          title: 'Lektion 3: Einzug am ersten Mai',
          text: 'Liebe Sarah, am ersten Mai ziehe ich in meine neue Wohnung in Frankfurt ein! Die Wohnung liegt im Zentrum, hinter dem Park. Die U-Bahn-Haltestelle ist direkt vor dem Haus. Am Samstag mache ich eine kleine Party in der Küche und auf dem Balkon. Komm bitte um 19 Uhr!',
          ttsScript:
            'Liebe Sarah, am ersten Mai ziehe ich in meine neue Wohnung in Frankfurt ein! Die Wohnung liegt im Zentrum, hinter dem Park. Die U-Bahn-Haltestelle ist direkt vor dem Haus. Am Samstag mache ich eine kleine Party in der Küche und auf dem Balkon. Komm bitte um neunzehn Uhr!',
          questions: [
            { q: 'Wann zieht der Sprecher ein?', a: 'Am ersten Mai.' },
            { q: 'Wo ist die U-Bahn-Haltestelle?', a: 'Direkt vor dem Haus.' },
            { q: 'Wann beginnt die Party am Samstag?', a: 'Um 19 Uhr.' },
          ],
        },
      ],
      extraListening: [
        {
          title: 'Hören 1: Eine Wohnungsanzeige am Telefon',
          script:
            'Vermieterin: Guten Tag, hier ist Frau Lange. Sie fragen nach der Wohnung? Interessent: Ja! Wie groß ist die Wohnung? Vermieterin: Sie hat zwei Zimmer, Küche, Bad und einen Balkon. Die Miete ist 650 Euro. Die Wohnung ist ab dem ersten Juni frei.',
          questions: [
            { q: 'Wie viele Zimmer hat die Wohnung?', a: 'Zwei Zimmer (mit Küche, Bad und Balkon).' },
            { q: 'Wie hoch ist die Miete?', a: '650 Euro.' },
            { q: 'Ab wann ist die Wohnung frei?', a: 'Ab dem 1. Juni.' },
          ],
        },
        {
          title: 'Hören 2: Wegbeschreibung zum Museum',
          script:
            'Passant: Sie möchten zum Museum? Das ist einfach: Gehen Sie zuerst fünf Minuten geradeaus bis zum Bahnhof. Vor dem Bahnhof nehmen Sie die Straße rechts. Nach zwei Minuten sehen Sie links einen Park. Das Museum liegt genau hinter dem Park.',
          questions: [
            { q: 'Wie lange geht man zuerst geradeaus?', a: 'Fünf Minuten.' },
            { q: 'Welche Straße nimmt man vor dem Bahnhof?', a: 'Die Straße rechts.' },
            { q: 'Wo liegt das Museum?', a: 'Hinter dem Park.' },
          ],
        },
      ],
      readingTitle: 'WG-Zimmer in Leipzig',
      readingText:
        'Schönes Zimmer (16 qm) in einer 3-Zimmer-WG ab dem 1. Oktober frei! Küche mit Tisch und Stühlen, Bad und Balkon. Miete: 360 Euro. Supermarkt und Straßenbahn direkt vor dem Haus.',
      readingQuestion: {
        prompt: 'Ab wann ist das Zimmer frei?',
        options: ['Ab dem 1. Oktober', 'Ab dem 1. November', 'Ab sofort im August'],
        answerIndex: 0,
        explanationFr: '« ab dem 1. Oktober frei! »',
        explanationEn: 'Available from October 1st.',
      },
      listeningPrompt:
        'Entschuldigung, wie komme ich bitte zur Post? – Gehen Sie einfach geradeaus bis zur Kreuzung und dann rechts. Die Post liegt neben der Bank.',
      listeningTranslationFr:
        'Excusez-moi, comment aller à la poste s’il vous plaît ? – Allez tout droit jusqu’au carrefour puis à droite. La poste est à côté de la banque.',
      listeningQuestion: {
        prompt: 'Wo liegt die Post?',
        options: ['Neben der Bank', 'Hinter dem Bahnhof', 'Vor der Schule'],
        answerIndex: 0,
        explanationFr: '« Die Post liegt neben der Bank. »',
        explanationEn: 'Next to the bank.',
      },
      writingTaskPrompt:
        'Schreiben Sie eine kurze SMS (20–30 Wörter) an einen Freund: Sie laden ihn in Ihre neue Wohnung ein und erklären kurz den Weg von der Haltestelle.',
      writingModel: {
        format: 'Start Deutsch 1 Practice: Einladung + Wegbeschreibung (20–30 Wörter)',
        prompt: 'Laden Sie einen Freund in Ihre neue Wohnung ein (Adresse/Zimmer + kurzer Weg).',
        modelAnswer:
          'Hallo Kevin, am 3. Mai ziehe ich in meine neue Wohnung ein! Fahr mit der U-Bahn bis „Zentrum“ und geh 200 Meter geradeaus. Bis Samstag! Paul',
        checklist: [
          'Einladung oder Datum genannt',
          'Verkehrsmittel / Haltestelle erwähnt',
          'Kurzer Weg im Imperativ',
          '20–30 Wörter',
        ],
      },
      speakingPrompt:
        'Beschreiben Sie Ihre Wohnung / Ihr Zimmer (Zimmer, Möbel, Balkon) und erklären Sie den Weg vom Bahnhof zu Ihnen nach Hause.',
      speakingRoleplay: {
        title: 'Rollenspiel: Nach dem Weg fragen',
        prompt: 'Sie stehen vor dem Bahnhof und suchen eine Apotheke oder Bäckerei. Fragen Sie einen Passanten.',
        phrases: [
          'Entschuldigung, gibt es hier in der Nähe eine …?',
          'Wie komme ich zum Bahnhof / zur Post?',
          'Gehen Sie geradeaus und dann links / rechts!',
          'Vielen Dank!',
        ],
        modelAnswer:
          'A: Entschuldigung, wie komme ich zur Apotheke? B: Gehen Sie 100 Meter geradeaus und dann links. Die Apotheke ist neben dem Supermarkt. A: Danke schön!',
      },
      pronunciation: {
        topic: 'Lange Vokale (Dehnungs-h / Doppelvokal) vs. kurze Vokale (Doppelkonsonant)',
        tipFr:
          'Une voyelle suivie d’un « h » muet (Wohnung, fahren, Bahnhof) ou doublée (Meer) est LONGUE. Suivie de deux consonnes (Bett, Zimmer, Mutter), elle est COURTE et sèche.',
        tipEn:
          'Silent h or double vowels make the vowel LONG; double consonants make the preceding vowel SHORT and crisp.',
        words: ['wohnen', 'Wohnung', 'Bahnhof', 'fahren', 'Stuhl', 'Zimmer', 'Bett', 'Sessel', 'Küche', 'Stadt'],
      },
      landeskunde: {
        title: 'Anmeldung & WG-Leben in Deutschland',
        text: 'Wenn Sie in Deutschland umziehen, müssen Sie sich innerhalb von 14 Tagen beim Bürgeramt anmelden („Anmeldung“)! Dafür brauchen Sie eine Wohnungsgeberbestätigung vom Vermieter. Viele Studierende aus Kamerun wohnen zuerst in einer WG (Wohngemeinschaft): Jeder hat ein eigenes Zimmer, aber man teilt Küche und Bad – eine tolle Chance, jeden Tag Deutsch zu sprechen!',
      },
      moduleQuiz: [
        {
          prompt: 'Der Kühlschrank steht in ___ Küche. (die Küche)',
          options: ['der', 'die', 'dem'],
          answerIndex: 0,
          explanationFr: 'Wo? + die Küche (Datif féminin) → in der Küche.',
          explanationEn: 'Dative feminine: in der Küche.',
        },
        {
          prompt: 'Ich fahre morgen ___ Berlin.',
          options: ['nach', 'zu', 'bei'],
          answerIndex: 0,
          explanationFr: 'Pour les villes et pays, on utilise « nach ».',
          explanationEn: 'Cities and countries take nach.',
        },
        {
          prompt: 'Meine Schwester geht jetzt ___ Post. (die Post)',
          options: ['zur', 'zum', 'nach'],
          answerIndex: 0,
          explanationFr: 'zu + der Post = zur Post.',
          explanationEn: 'zu + der = zur.',
        },
        {
          prompt: 'In meiner Stadt gibt es ___ schönen Park. (der Park)',
          options: ['einen', 'ein', 'eine'],
          answerIndex: 0,
          explanationFr: 'es gibt exige toujours l’accusatif (der → einen).',
          explanationEn: 'es gibt takes accusative: einen Park.',
        },
        {
          prompt: '___ Sie bitte zuerst rechts, dann geradeaus!',
          options: ['Gehen', 'Geh', 'Geht'],
          answerIndex: 0,
          explanationFr: 'Impératif formel avec Sie : Gehen Sie!',
          explanationEn: 'Formal imperative: Gehen Sie!',
        },
        {
          prompt: 'Mein Bruder wohnt noch ___ seinen Eltern.',
          options: ['bei', 'zu', 'in'],
          answerIndex: 0,
          explanationFr: 'Habiter chez quelqu’un = wohnen bei (+ Datif).',
          explanationEn: 'Staying at someone’s place uses bei.',
        },
        {
          prompt: 'Der Kurs beginnt am ___ (1.) September.',
          options: ['ersten', 'erste', 'eins'],
          answerIndex: 0,
          explanationFr: 'am (= an dem) + ordinal → terminaison -en (am ersten).',
          explanationEn: 'am + ordinal takes -en: am ersten.',
        },
        {
          prompt: 'Ich schlafe auf dem ___. (le lit)',
          options: ['Bett', 'Sofa', 'Stuhl'],
          answerIndex: 0,
          explanationFr: 'das Bett = le lit.',
          explanationEn: 'das Bett = bed.',
        },
        {
          prompt: 'Das Sofa steht ___ Wohnzimmer.',
          options: ['im', 'in der', 'am'],
          answerIndex: 0,
          explanationFr: 'das Wohnzimmer → in dem = im Wohnzimmer.',
          explanationEn: 'in + dem = im Wohnzimmer.',
        },
        {
          prompt: 'Was bedeutet „die Miete“?',
          options: ['le loyer', 'le métro', 'le meuble'],
          answerIndex: 0,
          explanationFr: 'die Miete = le loyer mensuel.',
          explanationEn: 'die Miete = rent.',
        },
      ],
    },

    // =========================================================================
    // MODULE 6 — FREIZEIT UND HOBBYS (+ CHECKPOINT 2 AFTER M6)
    // =========================================================================
    {
      id: 6,
      code: 'a1p_m6',
      phase: 'A1.2',
      duration: '7 Std.',
      titleDe: 'Freizeit und Hobbys',
      titleFr: 'Loisirs et hobbys',
      titleEn: 'Free Time & Hobbies',
      chapters: [
        'Lektion 1: Hobbys, Sport und Vorlieben (gern / lieber)',
        'Lektion 2: Das Wetter und die vier Jahreszeiten',
        'Lektion 3: Einladungen, wollen & dürfen',
      ],
      objectivesList: [
        'Ich kann über meine Hobbys und Freizeitaktivitäten sprechen.',
        'Ich kann mit „gern – lieber – am liebsten“ sagen, was ich mag.',
        'Ich kann das Wetter und die vier Jahreszeiten beschreiben.',
        'Ich kann die Modalverben „wollen“ und „dürfen“ richtig benutzen.',
        'Ich kann zwei Sätze mit „und, aber, oder, denn“ verbinden (Position 0).',
        'Ich kann eine kurze Einladung oder Antwort an einen Freund schreiben.',
      ],
      objectiveFr:
        'Parler de ses loisirs, de la météo et des saisons avec gern/lieber/am liebsten, wollen/dürfen et les conjonctions und/aber/oder/denn.',
      objectiveEn:
        'Discuss hobbies, weather, and seasons using gern/lieber/am liebsten, modals wollen/dürfen, and Position-0 conjunctions und/aber/oder/denn.',
      objectiveDe:
        'Über Freizeit, Wetter und Jahreszeiten mit gern/lieber/am liebsten, wollen/dürfen sowie und/aber/oder/denn sprechen.',
      explanationDe:
        'Nach „und, aber, oder, denn“ bleibt die Wortstellung normal (Konjunktion auf Position 0, Subjekt auf Pos. 1, Verb auf Pos. 2). Vorlieben drückt man im Deutschen mit „gern – lieber – am liebsten“ aus!',
      explanationFr:
        'Les conjonctions « und, aber, oder, denn » sont en Position 0 (ordre normal après !). Pour « j’aime jouer », on ne dit pas *ich liebe spielen*, mais « ich spiele GERN » ! Modaux : ich/er will (vouloir) et darf (avoir le droit).',
      grammarFocus: 'Modalverben wollen/dürfen, gern–lieber–am liebsten & Position 0 (und/aber/oder/denn)',
      grammarRule: 'Ich spiele gern Fußball, aber ich schwimme lieber. · Hier darf man nicht rauchen. · ..., denn es regnet.',
      examples: [
        {
          de: 'Ich lese gern Bücher, aber am liebsten höre ich Musik.',
          fr: 'J’aime lire des livres, mais ce que je préfère, c’est écouter de la musique.',
          en: 'I like reading books, but I like listening to music best.',
        },
        {
          de: 'Darf man hier im Park Fußball spielen? – Ja, das ist erlaubt!',
          fr: 'A-t-on le droit de jouer au foot ici dans le parc ? – Oui, c’est permis !',
          en: 'Is one allowed to play soccer here in the park? – Yes, it’s allowed!',
        },
        {
          de: 'Ich bleibe heute zu Hause, denn draußen regnet es stark.',
          fr: 'Je reste à la maison aujourd’hui, car il pleut fort dehors.',
          en: 'I’m staying home today, because it is raining heavily outside.',
        },
      ],
      keyVocab: [
        { de: 'die Freizeit / das Hobby', fr: 'le temps libre / le hobby', en: 'free time / hobby' },
        { de: 'gern / lieber / am liebsten', fr: 'volontiers / de préférence / le plus', en: 'gladly / rather / best' },
        { de: 'die Sonne scheint / es regnet', fr: 'le soleil brille / il pleut', en: 'the sun shines / it rains' },
        { de: 'der Frühling / Sommer / Herbst / Winter', fr: 'printemps / été / automne / hiver', en: 'spring / summer / autumn / winter' },
        { de: 'einladen', fr: 'inviter', en: 'to invite' },
        { de: 'denn / aber / oder', fr: 'car / mais / ou', en: 'because / but / or' },
      ],
      grammarDeepDive: [
        {
          title: '1. Modalverben wollen & dürfen',
          ruleFr:
            'wollen (vouloir = intention) : ich/er/sie **will**, wir wollen. dürfen (avoir la permission/interdiction) : ich/er/sie **darf**, wir dürfen. Infinitif toujours à la fin.',
          ruleEn:
            'wollen (intention/want): ich/er will. dürfen (permission/prohibition): ich/er darf. Infinitive always sits at the end.',
          achtung:
            'Au restaurant ou devant des inconnus, « Ich will… » est trop sec ; préférez « Ich möchte… ». Et retenez le changement de voyelle : *darf / will* au singulier, sans -t à er/sie/es.',
          memoryTrick: 'Ich und er/sie/es portent exactement le même costume : will / will, darf / darf.',
          examples: [
            'Am Samstag wollen wir zusammen ins Kino gehen.',
            'Hier darf man keine Fotos machen.',
            'Darf ich kurz das Fenster öffnen?',
          ],
        },
        {
          title: '2. gern – lieber – am liebsten',
          ruleFr:
            'En allemand, pour aimer faire une action, ajoutez l’adverbe **gern** après le verbe (Ich schwimme gern). Comparatif : **lieber** (préférer). Superlatif : **am liebsten**.',
          ruleEn:
            'Express liking an action with verb + gern. Comparative = lieber (prefer); superlative = am liebsten (like most).',
          achtung:
            'PIÈGE FRANCOPHONE : Ne traduisez jamais « J’aime danser » par *Ich liebe tanzen* ! Dites **Ich tanze gern** !',
          memoryTrick: 'Verb + GERN (👍) · LIEBER (👍👍) · AM LIEBSTEN (🏆).',
          examples: [
            'Paul trinkt gern Tee, aber Kaffee trinkt er lieber.',
            'Am liebsten spielt er am Sonntag Fußball.',
            'Meine Schwester kocht nicht gern.',
          ],
        },
        {
          title: '3. Konjunktionen auf Position 0: und, aber, oder, denn',
          ruleFr:
            'Les 4 conjonctions ADUSO (Aber, Denn, Und, Sondern, Oder) comptent pour **Position 0** : juste après, mettez Sujet (Pos. 1) + Verbe (Pos. 2). Devant *aber* et *denn*, mettez une virgule.',
          ruleEn:
            'und, aber, oder, denn occupy Position 0—normal word order (Subject + Verb) follows immediately. Put a comma before aber and denn.',
          achtung:
            'Ne rejetez PAS le verbe à la fin après « denn » ! (*denn ich müde bin* → FAUX → **denn ich bin müde**).',
          memoryTrick: 'A-D-U-O (Aber, Denn, Und, Oder) = Zéro changement d’ordre !',
          examples: [
            'Ich gehe ins Kino, oder ich bleibe zu Hause.',
            'Sie lernt Deutsch, denn sie möchte in Berlin studieren.',
            'Das Buch ist kurz, aber es ist sehr interessant.',
          ],
        },
      ],
      extraLessons: [
        {
          title: 'Lektion 1: Hobbys und Vorlieben',
          text: 'Hallo, ich bin Kevin aus Yaoundé! In meiner Freizeit spiele ich sehr gern Fußball und höre Musik. Meine Schwester Nadine tanzt gern, aber sie liest lieber Romane. Am Wochenende kochen wir zusammen mit Freunden. Am liebsten essen wir Fisch mit Kochbananen – und danach schauen wir einen Film!',
          ttsScript:
            'Hallo, ich bin Kevin aus Yaoundé! In meiner Freizeit spiele ich sehr gern Fußball und höre Musik. Meine Schwester Nadine tanzt gern, aber sie liest lieber Romane. Am Wochenende kochen wir zusammen mit Freunden. Am liebsten essen wir Fisch mit Kochbananen und danach schauen wir einen Film!',
          questions: [
            { q: 'Was macht Kevin in seiner Freizeit gern?', a: 'Er spielt Fußball und hört Musik.' },
            { q: 'Was macht Nadine lieber als tanzen?', a: 'Sie liest lieber Romane.' },
            { q: 'Was essen sie am liebsten?', a: 'Fisch mit Kochbananen.' },
          ],
        },
        {
          title: 'Lektion 2: Das Wetter und die Jahreszeiten',
          text: 'In Deutschland gibt es vier Jahreszeiten: Frühling, Sommer, Herbst und Winter. Im Sommer ist es oft warm und die Sonne scheint. Im Herbst regnet es viel und es ist windig. Im Winter ist es sehr kalt und es schneit manchmal! In Kamerun gibt es keine vier Jahreszeiten, sondern Regenzeit und Trockenzeit.',
          ttsScript:
            'In Deutschland gibt es vier Jahreszeiten: Frühling, Sommer, Herbst und Winter. Im Sommer ist es oft warm und die Sonne scheint. Im Herbst regnet es viel und es ist windig. Im Winter ist es sehr kalt und es schneit manchmal! In Kamerun gibt es keine vier Jahreszeiten, sondern Regenzeit und Trockenzeit.',
          questions: [
            { q: 'Wie ist das Wetter in Deutschland im Herbst?', a: 'Es regnet viel und es ist windig.' },
            { q: 'Wann schneit es manchmal in Deutschland?', a: 'Im Winter.' },
            { q: 'Wie heißen die zwei Zeiten in Kamerun?', a: 'Regenzeit und Trockenzeit.' },
          ],
        },
        {
          title: 'Lektion 3: Einladung ins Kino',
          text: 'Paul: Hallo Claire! Was willst du am Samstagabend machen? Wollen wir ins Kino gehen? – Claire: Tut mir leid, am Samstag kann ich nicht, denn meine Tante aus Douala besucht mich. Wollen wir am Sonntag gehen? – Paul: Super! Um 17 Uhr? – Claire: Ja, gern! Darf mein Bruder auch mitkommen? – Paul: Natürlich!',
          ttsScript:
            'Paul: Hallo Claire! Was willst du am Samstagabend machen? Wollen wir ins Kino gehen? Claire: Tut mir leid, am Samstag kann ich nicht, denn meine Tante aus Douala besucht mich. Wollen wir am Sonntag gehen? Paul: Super! Um siebzehn Uhr? Claire: Ja, gern! Darf mein Bruder auch mitkommen? Paul: Natürlich!',
          questions: [
            { q: 'Warum kann Claire am Samstag nicht ins Kino gehen?', a: 'Ihre Tante aus Douala besucht sie.' },
            { q: 'Wann gehen sie ins Kino?', a: 'Am Sonntag um 17 Uhr.' },
            { q: 'Wer möchte am Sonntag mitkommen?', a: 'Claires Bruder.' },
          ],
        },
      ],
      extraListening: [
        {
          title: 'Hören 1: Freizeit im Park & Regeln',
          script:
            'Hallo Lukas, am Sonntag wollen wir im Stadtpark grillen und Musik hören. Kommst du mit? – Sehr gern! Aber darf man dort im Park wirklich grillen? – Ja, rechts neben dem Spielplatz darf man grillen. Aber wir dürfen keinen Müll liegen lassen!',
          questions: [
            { q: 'Was wollen die Freunde am Sonntag machen?', a: 'Im Stadtpark grillen und Musik hören.' },
            { q: 'Wo darf man im Park grillen?', a: 'Rechts neben dem Spielplatz.' },
            { q: 'Was darf man nicht machen?', a: 'Keinen Müll liegen lassen.' },
          ],
        },
        {
          title: 'Hören 2: Wetterbericht fürs Wochenende',
          script:
            'Hier ist das Wetter für Samstag und Sonntag: Am Samstag scheint in Berlin die Sonne und es wird warm, bis 24 Grad. Perfekt für einen Ausflug! Aber am Sonntag regnet es den ganzen Vormittag und der Wind ist stark. Nehmen Sie am Sonntag einen Regenschirm mit!',
          questions: [
            { q: 'Wie warm wird es am Samstag in Berlin?', a: 'Bis 24 Grad.' },
            { q: 'Wie ist das Wetter am Sonntagvormittag?', a: 'Es regnet und der Wind ist stark.' },
            { q: 'Was soll man am Sonntag mitnehmen?', a: 'Einen Regenschirm.' },
          ],
        },
      ],
      readingTitle: 'Nachricht von Miriam',
      readingText:
        'Liebe Lisa, am Samstag habe ich Geburtstag! Ich möchte um 18 Uhr eine Party im Garten machen. Es gibt Kuchen und Grillfleisch. Leider soll es am Abend regnen, dann gehen wir einfach ins Wohnzimmer. Kommst du?',
      readingQuestion: {
        prompt: 'Was macht Miriam, wenn es am Samstagabend regnet?',
        options: ['Sie gehen ins Wohnzimmer', 'Die Party fällt aus', 'Sie fahren ans Meer'],
        answerIndex: 0,
        explanationFr: '« dann gehen wir einfach ins Wohnzimmer. »',
        explanationEn: 'They will move inside into the living room.',
      },
      listeningPrompt:
        'In meiner Freizeit schwimme ich sehr gern. Aber am liebsten spiele ich am Sonntag mit meinen Freunden Fußball im Park.',
      listeningTranslationFr:
        'Pendant mon temps libre, j’aime beaucoup nager. Mais ce que je préfère, c’est jouer au football au parc avec mes amis le dimanche.',
      listeningQuestion: {
        prompt: 'Was macht der Sprecher am liebsten?',
        options: ['Fußball spielen', 'Schwimmen', 'Kino gehen'],
        answerIndex: 0,
        explanationFr: '« am liebsten spiele ich … Fußball ».',
        explanationEn: 'Playing soccer is their favorite.',
      },
      writingTaskPrompt:
        'Schreiben Sie eine Einladung (20–30 Wörter) an einen Freund für Samstagabend (Kino/Musik/Essen) mit Grund („denn…“).',
      writingModel: {
        format: 'Start Deutsch 1 Practice: Einladung (20–30 Wörter)',
        prompt: 'Laden Sie einen Freund ein: Was wollen Sie machen? Wann? Warum?',
        modelAnswer:
          'Hallo Daniel! Wollen wir am Samstag um 19 Uhr zusammen kochen? Ich möchte Fisch machen, denn du isst gern Fisch! Hast du Zeit? Viele Grüße, Sara',
        checklist: [
          'Aktivität und Uhrzeit genannt',
          'Konjunktion „denn / aber / oder“ mit Pos. 0 benutzt',
          'Verb + gern richtig genutzt',
          '20–30 Wörter',
        ],
      },
      speakingPrompt:
        'Sprechen Sie über Ihre Hobbys (gern, lieber, am liebsten) und das Wetter in Kamerun vs. Deutschland.',
      speakingRoleplay: {
        title: 'Rollenspiel: Einen Ausflug am Wochenende planen',
        prompt: 'Schlagen Sie Ihrem Partner zwei Aktivitäten vor (Kino oder Park) und beachten Sie das Wetter.',
        phrases: [
          'Was willst du am Wochenende machen?',
          'Ich gehe gern …, aber bei Regen bleibe ich lieber zu Hause.',
          'Wollen wir am Sonntag …?',
          'Darf mein Freund mitkommen?',
        ],
        modelAnswer:
          'A: Wollen wir am Samstag in den Park gehen? B: Am Samstag regnet es! Ich gehe lieber ins Kino. A: Super, dann treffen wir uns um 18 Uhr vor dem Kino!',
      },
      pronunciation: {
        topic: 'Diphthonge eu / äu [ɔʏ̯] vs. au [aʊ̯]',
        tipFr:
          '« eu » et « äu » se prononcent OÏ (Freund, heute, Häuser = Froïnd, hoïte). « au » se prononce AOU (auch, draußen, aus).',
        tipEn:
          'eu and äu sound like "oy" in boy; au sounds like "ow" in house.',
        words: ['Freund', 'heute', 'neun', 'Deutsch', 'Häuser', 'auch', 'aus', 'draußen', 'kaufen', 'Ausflug'],
      },
      landeskunde: {
        title: 'Vereinskultur (Vereine) & das deutsche Wetter',
        text: 'Viele Menschen in Deutschland, Österreich und der Schweiz sind Mitglied in einem „Verein“ (Sportverein, Musikverein oder Sprachclub). Für Studierende aus Kamerun ist ein Sport- oder Hochschulverein ideal, um schnell deutsche Freunde zu finden! Und denken Sie an das Wetter: Selbst im Sommer sollte man oft eine leichte Regenjacke dabeihaben.',
      },
      moduleQuiz: [
        {
          prompt: 'Wie sagt man „J’aime lire“ auf Deutsch?',
          options: ['Ich lese gern.', 'Ich liebe lesen.', 'Ich gern lese.'],
          answerIndex: 0,
          explanationFr: 'On utilise l’adverbe gern après le verbe conjugué.',
          explanationEn: 'Use Verb + gern.',
        },
        {
          prompt: 'Tee trinke ich gern, aber Kaffee trinke ich ___.',
          options: ['lieber', 'gern', 'am liebsten'],
          answerIndex: 0,
          explanationFr: 'Comparatif de gern (préférer) = lieber.',
          explanationEn: 'Comparative of gern is lieber.',
        },
        {
          prompt: 'Hier ___ man nicht fotografieren.',
          options: ['darf', 'darfst', 'dürfen'],
          answerIndex: 0,
          explanationFr: 'man prend la 3e personne du singulier : man darf.',
          explanationEn: 'man takes 3rd sg.: darf.',
        },
        {
          prompt: 'Meine Freunde ___ am Wochenende nach Kribi fahren.',
          options: ['wollen', 'will', 'willst'],
          answerIndex: 0,
          explanationFr: 'meine Freunde (pluriel) → wollen.',
          explanationEn: 'Plural takes wollen.',
        },
        {
          prompt: 'Ich nehme einen Regenschirm mit, ___ es regnet.',
          options: ['denn', 'aber', 'oder'],
          answerIndex: 0,
          explanationFr: 'denn donne la cause (= car) sans changer l’ordre des mots.',
          explanationEn: 'denn gives the reason (= because).',
        },
        {
          prompt: 'Welcher Satz nach „denn“ ist richtig?',
          options: ['…, denn ich habe viel Zeit.', '…, denn ich viel Zeit habe.', '…, denn habe ich Zeit.'],
          answerIndex: 0,
          explanationFr: 'denn est en Position 0 → Sujet (ich) + Verbe (habe).',
          explanationEn: 'denn sits at Pos. 0 → normal word order.',
        },
        {
          prompt: 'In welcher Jahreszeit fällt in Deutschland oft Schnee?',
          options: ['Im Winter', 'Im Sommer', 'Im Frühling'],
          answerIndex: 0,
          explanationFr: 'Il neige en hiver (im Winter).',
          explanationEn: 'Snow falls in winter (im Winter).',
        },
        {
          prompt: 'Es ist heiß und hell: Die ___ scheint!',
          options: ['Sonne', 'Wolke', 'Regen'],
          answerIndex: 0,
          explanationFr: 'die Sonne scheint = le soleil brille.',
          explanationEn: 'die Sonne scheint = the sun is shining.',
        },
        {
          prompt: 'Am ___ gehe ich nicht zur Arbeit, ich habe frei.',
          options: ['Wochenende', 'Regen', 'Sport'],
          answerIndex: 0,
          explanationFr: 'am Wochenende = le week-end.',
          explanationEn: 'am Wochenende = on the weekend.',
        },
        {
          prompt: '___ du morgen Abend mit uns ins Kino kommen?',
          options: ['Willst', 'Will', 'Wollen'],
          answerIndex: 0,
          explanationFr: 'du + wollen = willst.',
          explanationEn: 'du takes willst.',
        },
      ],
    },

    // =========================================================================
    // MODULE 7 — KLEIDUNG, KÖRPER UND GESUNDHEIT
    // =========================================================================
    {
      id: 7,
      code: 'a1p_m7',
      phase: 'A1.2',
      duration: '7 Std.',
      titleDe: 'Kleidung, Körper und Gesundheit',
      titleFr: 'Vêtements, corps et santé',
      titleEn: 'Clothes, Body & Health',
      chapters: [
        'Lektion 1: Im Geschäft — Eine warme Jacke für Berlin',
        'Lektion 2: Beim Arzt — Fieber und Halsschmerzen',
        'Lektion 3: In der Apotheke — Was soll ich machen?',
      ],
      objectivesList: [
        'Ich kann Kleidungsstücke und Farben auf Deutsch nennen und beschreiben.',
        'Ich kann im Geschäft nach Größe und Preis fragen und sagen, ob mir etwas passt oder gefällt.',
        'Ich kann wichtige Körperteile benennen.',
        'Ich kann beim Arzt sagen, was mir wehtut und welche Beschwerden ich habe.',
        'Ich kann Ratschläge von einem Arzt oder Apotheker mit „sollen“ und Imperativ verstehen.',
        'Ich kann eine kurze formelle Nachricht schreiben, um mich wegen Krankheit zu entschuldigen.',
      ],
      objectiveFr:
        'Acheter des vêtements, nommer les couleurs et le corps, expliquer ses symptômes au médecin et utiliser sollen + pronoms au datif (mir, dir, ihm, ihr).',
      objectiveEn:
        'Shop for clothes, name colors and body parts, explain symptoms at the doctor, and apply sollen plus Dative/Accusative pronouns (mir/mich).',
      objectiveDe:
        'Kleidung, Farben, Körperteile und Beschwerden benennen sowie sollen, Dativpronomen (gefallen/passen/wehtun) und Imperativ anwenden.',
      explanationDe:
        'Verben wie „gefallen, passen, stehen, wehtun“ verlangen den Dativ (mir, dir, ihm, ihr, Ihnen). Das Modalverb „sollen“ (ich/er soll) drückt Ratschläge vom Arzt aus. Prädikative Adjektive nach „sein“ haben keine Endung!',
      explanationFr:
        'Les verbes gefallen, passen, stehen et wehtun prennent le DATIF (mir, dir, ihm, ihr, Ihnen : « Das Hemd gefällt mir »). Pour un conseil du médecin : « sollen » (ich/er soll, sans -t ni « zu »). Après sein, les adjectifs restent invariables (« Die Hose ist blau »).',
      grammarFocus: 'Modalverb sollen, Pronomen Dativ vs. Akkusativ (mir/mich) & Schmerzen ausdrücken',
      grammarRule: 'Das Hemd gefällt mir. · Mein Kopf tut weh / Meine Beine tun weh. · Der Arzt sagt, ich soll viel Tee trinken.',
      examples: [
        {
          de: 'Die blaue Jacke passt mir sehr gut und die Farbe steht mir.',
          fr: 'La veste bleue me va très bien en taille et la couleur me va bien.',
          en: 'The blue jacket fits me really well and the color suits me.',
        },
        {
          de: 'Ich habe Fieber, Husten und mein Hals tut mir weh.',
          fr: 'J’ai de la fièvre, de la toux et j’ai mal à la gorge.',
          en: 'I have a fever, a cough, and my throat hurts.',
        },
        {
          de: 'Die Ärztin sagt, ich soll dreimal am Tag eine Tablette nehmen.',
          fr: 'La docteure dit que je dois prendre un comprimé trois fois par jour.',
          en: 'The doctor says I should take one tablet three times a day.',
        },
      ],
      keyVocab: [
        { de: 'die Jacke / das Hemd / die Hose', fr: 'la veste / la chemise / le pantalon', en: 'jacket / shirt / trousers' },
        { de: 'anprobieren / passen / gefallen', fr: 'essayer / aller (taille) / plaire', en: 'try on / fit / please' },
        { de: 'der Kopf / der Bauch / der Rücken', fr: 'la tête / le ventre / le dos', en: 'head / stomach / back' },
        { de: 'das Fieber / der Husten / der Schnupfen', fr: 'la fièvre / la toux / le rhume', en: 'fever / cough / cold' },
        { de: 'das Rezept / die Krankmeldung', fr: 'l’ordonnance / l’arrêt maladie', en: 'prescription / sick note' },
        { de: 'die Apotheke / die Krankenkasse', fr: 'la pharmacie / l’assurance maladie', en: 'pharmacy / health insurance' },
      ],
      grammarDeepDive: [
        {
          title: '1. Modalverb sollen (+ Imperativ-Wiederholung)',
          ruleFr:
            '« sollen » exprime une consigne d’une autre personne (médecin, professeur) : ich soll, du sollst, er/sie/es soll (pas de -t !), wir sollen. Jamais « zu » devant l’infinitif à la fin.',
          ruleEn:
            'sollen expresses advice or instructions from someone else (ich/er soll, no ending, infinitive at the end with no "zu").',
          achtung:
            'Ne confondez pas müssen (nécessité personnelle : Ich muss arbeiten) et sollen (conseil du médecin : Ich soll im Bett bleiben). Et jamais *« ich soll zu bleiben »* !',
          memoryTrick: 'SOllen = Someone else’s Order / Doctor’s advice.',
          examples: [
            'Du sollst viel Wasser trinken und im Bett bleiben.',
            'Was soll ich machen, Frau Doktor?',
            'Nehmen Sie diese Tablette nach dem Essen!',
          ],
        },
        {
          title: '2. Personalpronomen im Dativ vs. Akkusativ (mir vs. mich)',
          ruleFr:
            'En français, « me » est identique pour COD et COI. En allemand, **gefallen, passen, stehen, wehtun** exigent le DATIF (**mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen**), tandis que **untersuchen, kaufen, anprobieren** exigent l’ACCUSATIF (**mich, dich, ihn, sie, es**).',
          ruleEn:
            'gefallen, passen, stehen, wehtun require Dative (mir, dir, ihm, ihr, Ihnen); kaufen, anprobieren, untersuchen take Accusative (mich, dich, ihn, sie, es).',
          achtung:
            'Ne dites jamais *« Das Hemd gefällt mich »* → **Das Hemd gefällt mir** ! Avec un objet au pluriel, accordez le verbe : Die Schuhe **gefallen** mir.',
          memoryTrick: 'Singulier datif en -R : miR, diR, ihR (+ ihM) = Receveur de gefallen/passen/wehtun.',
          examples: [
            'Die schwarze Hose gefällt mir, ich probiere sie an.',
            'Steht ihm der graue Pullover?',
            'Der Arzt untersucht mich und gibt mir ein Rezept.',
          ],
        },
        {
          title: '3. Krankheit ausdrücken & Prädikative Adjektive',
          ruleFr:
            '1) Après sein, les adjectifs/couleurs sont INVARIABLES (*Die Jacke ist grün*, pas *grüne*). 2) Douleur : **Ich habe [Partie]schmerzen** (sans article !) ou **Mein/Meine … tut/tun weh**.',
          ruleEn:
            'Adjectives after sein never take endings. Express pain with Ich habe [Body]schmerzen (no article) or Mein(e) … tut/tun weh.',
          achtung:
            'Pas d’article devant Fieber, Husten, Schnupfen (*Ich habe ein Fieber* → FAUX → **Ich habe Fieber**). Et pluriel : Meine Beine **tun** weh (pas *tut*).',
          memoryTrick: '1 body part = tut weh · 2+ body parts = tun weh · Colors after ist/sind stay naked!',
          examples: [
            'Mein Kopf tut weh / Ich habe Kopfschmerzen.',
            'Meine Füße tun nach der Arbeit weh.',
            'Das Kleid ist rot und die Schuhe sind schwarz.',
          ],
        },
      ],
      extraLessons: [
        {
          title: 'Lektion 1: Im Geschäft — Eine warme Jacke für Berlin',
          text: 'Brice kommt aus Douala und studiert jetzt in Berlin. Es ist Oktober und das Wetter ist kalt. Heute geht Brice mit seiner Freundin Sandrine in ein Geschäft. Er sucht eine warme Jacke in Größe L. Die Verkäuferin bringt eine blaue Jacke und einen grauen Pullover. Brice probiert die Jacke an. „Sie passt dir sehr gut und die Farbe steht dir!“, sagt Sandrine. Die Jacke gefällt Brice auch. Sie kostet 59 Euro. Brice geht an die Kasse und bezahlt.',
          ttsScript:
            'Brice kommt aus Douala und studiert jetzt in Berlin. Es ist Oktober und das Wetter ist kalt. Heute geht Brice mit seiner Freundin Sandrine in ein Geschäft. Er sucht eine warme Jacke in Größe L. Die Verkäuferin bringt eine blaue Jacke und einen grauen Pullover. Brice probiert die Jacke an. Sie passt dir sehr gut und die Farbe steht dir, sagt Sandrine. Die Jacke gefällt Brice auch. Sie kostet neunundfünfzig Euro. Brice geht an die Kasse und bezahlt.',
          questions: [
            { q: 'Warum braucht Brice eine warme Jacke?', a: 'Es ist Oktober und kalt in Berlin.' },
            { q: 'Welche Größe sucht Brice?', a: 'Größe L.' },
            { q: 'Gefällt Brice die blaue Jacke?', a: 'Ja, sie passt ihm gut und gefällt ihm.' },
          ],
        },
        {
          title: 'Lektion 2: Beim Arzt — Fieber und Halsschmerzen',
          text: 'Clarisse wohnt in Köln und lernt Deutsch. Heute Morgen ist sie krank: Sie ist sehr müde, sie hat 38,5 Grad Fieber, Husten und Halsschmerzen. Ihr Kopf tut ihr auch weh. Sie ruft in der Praxis von Dr. Weber an und bekommt um 9 Uhr einen Termin. Dr. Weber untersucht Clarisse. Er sagt: „Sie brauchen ein Medikament. Ich gebe Ihnen ein Rezept für die Apotheke und eine Krankmeldung für drei Tage.“',
          ttsScript:
            'Clarisse wohnt in Köln und lernt Deutsch. Heute Morgen ist sie krank: Sie ist sehr müde, sie hat achtunddreißig Komma fünf Grad Fieber, Husten und Halsschmerzen. Ihr Kopf tut ihr auch weh. Sie ruft in der Praxis von Doktor Weber an und bekommt um neun Uhr einen Termin. Doktor Weber untersucht Clarisse. Er sagt: Sie brauchen ein Medikament. Ich gebe Ihnen ein Rezept für die Apotheke und eine Krankmeldung für drei Tage.',
          questions: [
            { q: 'Was fehlt Clarisse heute Morgen?', a: 'Sie ist müde und hat Fieber, Husten, Halsschmerzen und Kopfschmerzen.' },
            { q: 'Wann hat sie den Termin in der Praxis?', a: 'Um 9 Uhr.' },
            { q: 'Was bekommt Clarisse von Dr. Weber?', a: 'Ein Rezept und eine Krankmeldung für drei Tage.' },
          ],
        },
        {
          title: 'Lektion 3: In der Apotheke — Was soll ich machen?',
          text: 'Nach dem Termin beim Arzt geht Clarisse mit dem Rezept in die Apotheke. Sie gibt der Frau das Rezept und bezahlt fünf Euro. Sie bekommt Tabletten für die Kopfschmerzen und ein Medikament für den Hals. Clarisse fragt: „Was soll ich machen?“ Die Frau in der Apotheke antwortet: „Nehmen Sie dreimal am Tag nach dem Essen eine Tablette! Sie sollen auch viel Wasser oder Tee trinken und drei Tage im Bett bleiben.“ Clarisse sagt „Danke“ und geht nach Hause.',
          ttsScript:
            'Nach dem Termin beim Arzt geht Clarisse mit dem Rezept in die Apotheke. Sie gibt der Frau das Rezept und bezahlt fünf Euro. Sie bekommt Tabletten für die Kopfschmerzen und ein Medikament für den Hals. Clarisse fragt: Was soll ich machen? Die Frau in der Apotheke antwortet: Nehmen Sie dreimal am Tag nach dem Essen eine Tablette! Sie sollen auch viel Wasser oder Tee trinken und drei Tage im Bett bleiben. Clarisse sagt Danke und geht nach Hause.',
          questions: [
            { q: 'Wohin geht Clarisse nach dem Arzttermin?', a: 'In die Apotheke.' },
            { q: 'Wie oft soll Clarisse eine Tablette nehmen?', a: 'Dreimal am Tag, nach dem Essen.' },
            { q: 'Wie lange soll sie im Bett bleiben?', a: 'Drei Tage.' },
          ],
        },
      ],
      extraListening: [
        {
          title: 'Hören 1: Im Bekleidungsgeschäft',
          script:
            'Verkäufer: Guten Tag! Kann ich Ihnen helfen? Kunde: Guten Tag! Ich suche ein weißes Hemd für die Arbeit. Verkäufer: Welche Größe haben Sie? Kunde: Größe M. Haben Sie auch schwarze Hosen? Verkäufer: Ja, natürlich! Hier ist ein weißes Hemd in Größe M und hier ist eine schwarze Hose. Möchten Sie beides anprobieren? Kunde: Ja, gern! Also, das Hemd passt mir sehr gut und gefällt mir. Aber die Hose ist mir zu groß. Haben Sie Größe S? Verkäufer: Moment, ja, hier ist Größe S. Kunde: Super, die passt! Was kostet alles? Verkäufer: Das Hemd kostet 25 Euro und die Hose 40 Euro. Zusammen sind das 65 Euro.',
          questions: [
            { q: 'Was sucht der Kunde zuerst?', a: 'Ein weißes Hemd für die Arbeit.' },
            { q: 'Warum nimmt er die erste Hose nicht?', a: 'Sie ist ihm zu groß (Größe S passt).' },
            { q: 'Wie viel bezahlt er insgesamt?', a: '65 Euro.' },
          ],
        },
        {
          title: 'Hören 2: Telefonat mit der Arztpraxis',
          script:
            'Mitarbeiterin: Praxis Doktor Becker, guten Morgen! Patient: Guten Morgen, hier ist Emmanuel Tchoupo. Mir geht es heute nicht gut. Ich möchte gern einen Termin. Mitarbeiterin: Was fehlt Ihnen, Herr Tchoupo? Patient: Ich habe seit gestern Rückenschmerzen und heute Morgen habe ich auch leichtes Fieber und Husten. Mitarbeiterin: Können Sie heute um 11 Uhr 15 in die Praxis kommen? Patient: Ja, 11 Uhr 15 ist gut. Was soll ich mitbringen? Mitarbeiterin: Bringen Sie bitte Ihre Karte von der Krankenkasse und Ihren Pass mit!',
          questions: [
            { q: 'Welche drei Beschwerden hat Herr Tchoupo?', a: 'Rückenschmerzen, Fieber und Husten.' },
            { q: 'Wann ist der Termin?', a: 'Um 11:15 Uhr.' },
            { q: 'Was soll er mitbringen?', a: 'Seine Karte von der Krankenkasse und seinen Pass.' },
          ],
        },
      ],
      readingTitle: 'Nachricht von Kevin aus München',
      readingText:
        'Hallo Mama, ich bin jetzt in München. Es ist kalt und regnet oft. Ich habe heute eine schwarze Jacke und braune Schuhe gekauft. Die Jacke kostet 49 Euro und steht mir gut. Aber heute Abend habe ich Schnupfen und Halsschmerzen. Morgen gehe ich zur Ärztin!',
      readingQuestion: {
        prompt: 'Was macht Kevin morgen?',
        options: ['Er geht zur Ärztin', 'Er kauft ein Hemd', 'Er fliegt zurück'],
        answerIndex: 0,
        explanationFr: '« Morgen gehe ich zur Ärztin! »',
        explanationEn: 'He is going to the doctor tomorrow.',
      },
      listeningPrompt:
        'Guten Tag, Herr Doktor! Mein Rücken tut mir sehr weh und ich habe seit gestern Kopfschmerzen. – Nehmen Sie bitte diese Tabletten und bleiben Sie drei Tage im Bett!',
      listeningTranslationFr:
        'Bonjour Docteur ! J’ai très mal au dos et j’ai mal à la tête depuis hier. – Prenez ces comprimés s’il vous plaît et restez trois jours au lit !',
      listeningQuestion: {
        prompt: 'Was tut dem Patienten weh?',
        options: ['Rücken und Kopf', 'Bauch und Hals', 'Arm und Bein'],
        answerIndex: 0,
        explanationFr: '« Mein Rücken tut mir sehr weh und ich habe … Kopfschmerzen. »',
        explanationEn: 'Back and head hurt.',
      },
      writingTaskPrompt:
        'Sie haben Fieber und Kopfschmerzen und können heute nicht zum Deutschkurs kommen. Schreiben Sie eine kurze formelle E-Mail (20–30 Wörter) an Frau Becker.',
      writingModel: {
        format: 'Start Deutsch 1 Practice: Krankmeldung an den Kurs (20–30 Wörter)',
        prompt: 'Entschuldigen Sie sich bei Frau Becker wegen Fieber und Kopfschmerzen und erwähnen Sie den Arztbesuch.',
        modelAnswer:
          'Liebe Frau Becker, ich bin heute krank und habe Fieber und Kopfschmerzen. Ich gehe um 10 Uhr zum Arzt. Ich kann heute nicht zum Kurs kommen. Viele Grüße, Samuel',
        checklist: [
          'Krankheit und Symptome genannt',
          'Arztbesuch oder Abwesenheit erwähnt',
          'Formelle Anrede und Grußformel',
          'Keine Artikel vor Fieber/Kopfschmerzen',
          '20–30 Wörter',
        ],
      },
      speakingPrompt:
        'Sagen Sie, welche Kleidung Sie heute tragen, oder spielen Sie ein Arztgespräch (Beschwerden + Ratschläge mit sollen).',
      speakingRoleplay: {
        title: 'Rollenspiel: Im Kleidergeschäft / Beim Arzt',
        prompt: 'Fragen Sie im Geschäft nach einer Jacke in Größe M, probieren Sie sie an und sagen Sie, ob sie passt.',
        phrases: [
          'Ich suche eine Jacke in Größe M.',
          'Kann ich das anprobieren?',
          'Sie passt mir gut und steht mir!',
          'Was fehlt Ihnen? / Mein … tut weh.',
        ],
        modelAnswer:
          'A: Guten Tag! Ich suche eine grüne Jacke in Größe M. Kann ich sie anprobieren? B: Natürlich! Wie passt sie Ihnen? A: Sie passt mir sehr gut! Was kostet sie? B: 45 Euro.',
      },
      pronunciation: {
        topic: 'sch [ʃ] vs. ch (Ich-Laut [ç] und Ach-Laut [x])',
        tipFr:
          'Attention à ne pas prononcer « ich » comme « isch » ! Après i/e, « ch » est doux (Ich-Laut). Après a/o/u/au, il vient du fond de la gorge (Ach-Laut : Bauch, Woche). « sch » se prononce CH (Schuh, Schmerz).',
        tipEn:
          'Do not pronounce ich like "ish". sch = sh (Schuh), ch after i/e = soft breath (ich), ch after a/o/u/au = throat sound (Bauch).',
        words: ['der Schuh', 'schwarz', 'der Schmerz', 'das Geschäft', 'ich', 'nicht', 'sprechen', 'untersuchen', 'der Bauch', 'die Woche'],
      },
      landeskunde: {
        title: 'Krankenkasse, Arztpraxis und Apotheke in Deutschland',
        text: 'In Deutschland braucht jeder Student und Arbeitnehmer aus Kamerun ab dem ersten Tag eine Krankenkasse (z. B. TK oder AOK). Wenn Sie krank sind, gehen Sie nicht sofort ins Krankenhaus, sondern rufen zuerst eine Praxis an und machen einen Termin. Vergessen Sie Ihre Versichertenkarte nicht! Viele Medikamente kaufen Sie nicht im Supermarkt: Sie brauchen ein Rezept vom Arzt für die Apotheke.',
      },
      moduleQuiz: [
        {
          prompt: 'Die neuen Schuhe gefallen ___ sehr gut!',
          options: ['mir', 'mich', 'ich'],
          answerIndex: 0,
          explanationFr: 'gefallen exige toujours le datif (mir).',
          explanationEn: 'gefallen takes dative (mir).',
        },
        {
          prompt: 'Wie geht es ___, Frau Schneider?',
          options: ['Ihnen', 'Sie', 'Ihr'],
          answerIndex: 0,
          explanationFr: 'Wie geht es + Datif (Sie → Ihnen).',
          explanationEn: 'Wie geht es + Dative: Ihnen.',
        },
        {
          prompt: 'Der Arzt sagt: „Du ___ heute im Bett bleiben.“',
          options: ['sollst', 'soll', 'sollen'],
          answerIndex: 0,
          explanationFr: 'du + sollen = sollst.',
          explanationEn: 'du sollst.',
        },
        {
          prompt: 'Meine Beine ___ nach dem langen Tag weh.',
          options: ['tun', 'tut', 'wehtun'],
          answerIndex: 0,
          explanationFr: 'Meine Beine (pluriel) → tun … weh.',
          explanationEn: 'Plural Beine requires tun.',
        },
        {
          prompt: 'Welcher Satz ist grammatisch richtig?',
          options: ['Die Hose ist blau.', 'Die Hose ist blaue.', 'Die Hose blaue ist.'],
          answerIndex: 0,
          explanationFr: 'Après sein, l’adjectif reste invariable.',
          explanationEn: 'Predicate adjectives after sein take no ending.',
        },
        {
          prompt: 'Wo holt man ein Medikament mit einem Rezept?',
          options: ['In der Apotheke', 'An der Kasse', 'Im Kleidergeschäft'],
          answerIndex: 0,
          explanationFr: 'On achète les médicaments à la pharmacie (Apotheke).',
          explanationEn: 'Medicines are bought at the pharmacy (Apotheke).',
        },
        {
          prompt: '„Welche ___ haben Sie?“ – „Größe 38.“',
          options: ['Größe', 'Farbe', 'Praxis'],
          answerIndex: 0,
          explanationFr: 'die Größe = la taille / pointure.',
          explanationEn: 'die Größe = size.',
        },
        {
          prompt: 'Paul findet den Pullover schön. Er probiert ___ an.',
          options: ['ihn', 'ihm', 'er'],
          answerIndex: 0,
          explanationFr: 'anprobieren prend l’accusatif ; der Pullover → ihn.',
          explanationEn: 'anprobieren takes accusative: ihn.',
        },
        {
          prompt: 'Das Gegenteil von „krank“ ist:',
          options: ['gesund', 'müde', 'kalt'],
          answerIndex: 0,
          explanationFr: 'gesund = en bonne santé.',
          explanationEn: 'gesund = healthy.',
        },
        {
          prompt: 'Ich habe 39 Grad ___.',
          options: ['Fieber', 'Husten', 'Kopf'],
          answerIndex: 0,
          explanationFr: '39 °C de température = Fieber.',
          explanationEn: '39 °C means fever (Fieber).',
        },
      ],
    },

    // =========================================================================
    // MODULE 8 — REISEN, VERKEHR UND WOCHENENDE (+ FINAL A1 EXAM AFTER M8)
    // =========================================================================
    {
      id: 8,
      code: 'a1p_m8',
      phase: 'A1.2',
      duration: '8 Std.',
      titleDe: 'Reisen, Verkehr und Wochenende',
      titleFr: 'Voyages, transports et week-end',
      titleEn: 'Travel, Transport & Weekend',
      chapters: [
        'Lektion 1: Am Bahnhof — Nach Hamburg mit Umsteigen',
        'Lektion 2: Mein Wochenende in Kribi',
        'Lektion 3: Urlaub in Zürich — Eine Postkarte',
      ],
      objectivesList: [
        'Ich kann Verkehrsmittel nennen und Infos am Bahnhof (Abfahrt, Gleis, Verspätung, Umsteigen) verstehen.',
        'Ich kann eine Fahrkarte kaufen und ein Hotelzimmer buchen.',
        'Ich kann im Perfekt mit „haben“ und „sein“ über gestern oder das Wochenende erzählen.',
        'Ich kann mit „war“ und „hatte“ (Präteritum) über die Vergangenheit sprechen.',
        'Ich kann Zeitausdrücke der Vergangenheit (gestern, letzte Woche, vor zwei Tagen) benutzen.',
        'Ich kann eine kurze Urlaubspostkarte oder Nachricht schreiben.',
      ],
      objectiveFr:
        'Parler des transports et voyages, acheter un billet de train et raconter au passé avec le Perfekt (haben/sein) et Präteritum (war/hatte).',
      objectiveEn:
        'Navigate stations/travel, book a ticket/room, narrate past weekends in Perfekt (with haben & sein) and Präteritum (war/hatte).',
      objectiveDe:
        'Am Bahnhof zurechtkommen, Fahrkarten/Zimmer buchen und über die Vergangenheit im Perfekt (haben/sein) und Präteritum (war/hatte) sprechen.',
      explanationDe:
        'Im Perfekt steht haben oder sein auf Position 2 und das Partizip II ganz am Ende! Bewegungsverben (fahren, fliegen, gehen, kommen, abfahren, ankommen) und „bleiben“ nehmen „sein“. Bei „sein“ und „haben“ benutzt man im Alltag direkt „war“ und „hatte“.',
      explanationFr:
        'Au Perfekt, haben/sein est en Position 2 et le Partizip II tout à la fin ! Les verbes de mouvement (fahren, fliegen, gehen, kommen, umsteigen…) + bleiben utilisent « sein ». Pas de ge- pour -ieren (fotografiert) et be-/ver- (besucht). Pour être/avoir au passé, dites « war » et « hatte ».',
      grammarFocus: 'Perfekt mit haben & sein · Präteritum war/hatte · Zeitausdrücke (gestern, vor…)',
      grammarRule: 'Ich habe gebucht / gegessen / besucht. · Ich bin gefahren / angekommen / geblieben. · Gestern war ich krank.',
      examples: [
        {
          de: 'Letztes Wochenende bin ich mit dem Bus nach Kribi gefahren und habe Fisch gegessen.',
          fr: 'Le week-end dernier je suis allé(e) à Kribi en bus et j’ai mangé du poisson.',
          en: 'Last weekend I went to Kribi by bus and ate fish.',
        },
        {
          de: 'Der Zug hat 15 Minuten Verspätung, aber ich bin gut angekommen.',
          fr: 'Le train a 15 minutes de retard, mais je suis bien arrivé(e).',
          en: 'The train is 15 minutes late, but I arrived safely.',
        },
        {
          de: 'Vorgestern war ich müde und hatte keine Zeit für Sport.',
          fr: 'Avant-hier j’étais fatigué(e) et je n’avais pas de temps pour le sport.',
          en: 'The day before yesterday I was tired and had no time for sports.',
        },
      ],
      keyVocab: [
        { de: 'der Zug / das Gleis / der Bahnhof', fr: 'le train / le quai / la gare', en: 'train / platform / station' },
        { de: 'die Abfahrt / die Ankunft / die Verspätung', fr: 'le départ / l’arrivée / le retard', en: 'departure / arrival / delay' },
        { de: 'umsteigen / einsteigen', fr: 'changer de train / monter', en: 'to transfer / board' },
        { de: 'buchen / fotografieren / besuchen', fr: 'réserver / photographier / visiter', en: 'book / photograph / visit' },
        { de: 'gestern / vorgestern / letzte Woche', fr: 'hier / avant-hier / la semaine dernière', en: 'yesterday / day before / last week' },
        { de: 'die Postkarte / das Gepäck', fr: 'la carte postale / les bagages', en: 'postcard / luggage' },
      ],
      grammarDeepDive: [
        {
          title: '1. Das Perfekt mit haben',
          ruleFr:
            'haben (Pos. 2) + Partizip II (tout à la fin !). Réguliers : ge- + radical + -t (gemacht, gebucht). Exceptions SANS ge- : verbes en -ieren (fotografiert, studiert) et be-/ver- (besucht, bezahlt). Irréguliers fréquents : gegessen, getrunken, gesehen, geschlafen.',
          ruleEn:
            'haben in Pos. 2 + Partizip II at the very end. Regular: ge-…-t. No ge- for -ieren or be-/ver-. Key irregulars: gegessen, getrunken, gesehen, geschlafen.',
          achtung:
            'N’oubliez pas de rejeter le participe à la fin (*Ich habe gekauft ein Ticket* → **Ich habe ein Ticket gekauft**) et ne dites jamais *gefotografiert* ni *gebesucht* !',
          memoryTrick: '« -ieren » et « be-/ver- » sont allergiques à « ge- » !',
          examples: [
            'Gestern habe ich ein Zimmer im Hotel gebucht.',
            'Wir haben am Meer viele Fotos gemacht.',
            'Am Samstag hat Aminata ihre Freunde besucht.',
          ],
        },
        {
          title: '2. Das Perfekt mit sein (Bewegung A → B)',
          ruleFr:
            'Les verbes de déplacement (fahren, fliegen, gehen, kommen, reisen, abfahren, ankommen, einsteigen, umsteigen) + **bleiben** (ist geblieben) prennent **sein**. Verbes séparables : -ge- au milieu (ab**ge**fahren, an**ge**kommen, um**ge**stiegen).',
          ruleEn:
            'Movement verbs (A→B) and bleiben take sein. Separable verbs insert -ge- after the prefix (abgefahren, angekommen).',
          achtung:
            'Jamais *« Ich habe nach Berlin gefahren »* → **Ich bin nach Berlin gefahren** ! Et coupez bien les séparables : **angekommen**, pas *geankommen*.',
          memoryTrick: 'A → B (ou bleiben) = SEIN !',
          examples: [
            'Der Zug ist um 8:15 Uhr auf Gleis 4 abgefahren.',
            'In Hannover bin ich einmal umgestiegen.',
            'Ich war krank und bin zu Hause geblieben.',
          ],
        },
        {
          title: '3. Präteritum war & hatte + Zeitausdrücke (vor + Dativ)',
          ruleFr:
            'Au passé, on dit directement **war** (ich/er war) et **hatte** (ich/er hatte). Après **vor** (il y a), les noms pluriels prennent -n : vor zwei Tage**n**.',
          ruleEn:
            'Use war and hatte directly for past states/possession. After vor (ago), plural nouns add -n: vor zwei Tagen.',
          achtung:
            'Ne dites pas *« Ich habe gewesen »* → dites **Ich war**. Et mettez le -n après vor : **vor zwei Tagen**.',
          memoryTrick: 'war ≈ was/were · hatte ≈ had.',
          examples: [
            'Gestern war das Wetter in Kribi sehr warm.',
            'Der Zug hatte 20 Minuten Verspätung.',
            'Vor einem Jahr bin ich nach Deutschland geflogen.',
          ],
        },
      ],
      extraLessons: [
        {
          title: 'Lektion 1: Am Bahnhof — Nach Hamburg mit Umsteigen',
          text: 'Samuel studiert in Hannover und möchte am Wochenende seinen Bruder in Hamburg besuchen. Am Samstagmorgen geht er zum Bahnhof und kauft eine Fahrkarte nach Hamburg. Die Frau sagt: „Der Zug fährt um 8:15 Uhr auf Gleis 4 ab. Sie müssen einmal umsteigen.“ Der erste Zug ist pünktlich, aber der zweite Zug hat 15 Minuten Verspätung. Um 10:45 Uhr kommt Samuel gut in Hamburg an.',
          ttsScript:
            'Samuel studiert in Hannover und möchte am Wochenende seinen Bruder in Hamburg besuchen. Am Samstagmorgen geht er zum Bahnhof und kauft eine Fahrkarte nach Hamburg. Die Frau sagt: Der Zug fährt um acht Uhr fünfzehn auf Gleis vier ab. Sie müssen einmal umsteigen. Der erste Zug ist pünktlich, aber der zweite Zug hat fünfzehn Minuten Verspätung. Um zehn Uhr fünfundvierzig kommt Samuel gut in Hamburg an.',
          questions: [
            { q: 'Wen möchte Samuel in Hamburg besuchen?', a: 'Seinen Bruder.' },
            { q: 'Wann und auf welchem Gleis fährt der Zug ab?', a: 'Um 8:15 Uhr auf Gleis 4.' },
            { q: 'Wie viel Verspätung hat der zweite Zug?', a: '15 Minuten.' },
          ],
        },
        {
          title: 'Lektion 2: Mein Wochenende in Kribi',
          text: 'Hallo Lukas, wie war dein Wochenende? Letztes Wochenende war ich nicht in Yaoundé. Am Samstagmorgen bin ich mit meinen Freunden mit dem Bus nach Kribi gefahren. Das Wetter war sehr warm und schön. Wir sind sofort an das Meer gegangen und haben dort frischen Fisch gegessen. Ich habe auch viele Fotos gemacht. Am Sonntag haben wir meine Großeltern besucht und am Abend sind wir wieder nach Hause gefahren. Es war ein super Ausflug!',
          ttsScript:
            'Hallo Lukas, wie war dein Wochenende? Letztes Wochenende war ich nicht in Yaoundé. Am Samstagmorgen bin ich mit meinen Freunden mit dem Bus nach Kribi gefahren. Das Wetter war sehr warm und schön. Wir sind sofort an das Meer gegangen und haben dort frischen Fisch gegessen. Ich habe auch viele Fotos gemacht. Am Sonntag haben wir meine Großeltern besucht und am Abend sind wir wieder nach Hause gefahren. Es war ein super Ausflug!',
          questions: [
            { q: 'Wie ist der Sprecher nach Kribi gefahren?', a: 'Mit dem Bus.' },
            { q: 'Was haben die Freunde am Meer gegessen?', a: 'Frischen Fisch.' },
            { q: 'Wen haben sie am Sonntag besucht?', a: 'Seine Großeltern.' },
          ],
        },
        {
          title: 'Lektion 3: Urlaub in Zürich — Eine Postkarte',
          text: 'Liebe Nadia, ich bin seit Montag im Urlaub in der Schweiz! Vorgestern bin ich mit dem Flugzeug von Douala nach Zürich geflogen. Die Reise war lang, aber gut. Ich habe ein kleines Hotel im Zentrum gebucht. Mein Zimmer ist sauber und sehr ruhig. Gestern bin ich mit dem Zug in die Berge gefahren und habe die Natur fotografiert. Heute habe ich diese Postkarte für dich gekauft. Bis nächste Woche! Viele Grüße, Nadine.',
          ttsScript:
            'Liebe Nadia, ich bin seit Montag im Urlaub in der Schweiz! Vorgestern bin ich mit dem Flugzeug von Douala nach Zürich geflogen. Die Reise war lang, aber gut. Ich habe ein kleines Hotel im Zentrum gebucht. Mein Zimmer ist sauber und sehr ruhig. Gestern bin ich mit dem Zug in die Berge gefahren und habe die Natur fotografiert. Heute habe ich diese Postkarte für dich gekauft. Bis nächste Woche! Viele Grüße, Nadine.',
          questions: [
            { q: 'Wie ist Nadine nach Zürich gereist?', a: 'Mit dem Flugzeug.' },
            { q: 'Wo ist ihr Hotel?', a: 'Im Zentrum.' },
            { q: 'Was hat Nadine gestern gemacht?', a: 'Sie ist mit dem Zug in die Berge gefahren und hat fotografiert.' },
          ],
        },
      ],
      extraListening: [
        {
          title: 'Hören 1: Am Bahnhof in Frankfurt',
          script:
            'Durchsage: Achtung am Gleis 7! Der Zug nach Stuttgart um 14 Uhr 20 hat heute 10 Minuten Verspätung. Die Abfahrt ist heute auf Gleis 9! Bitte gehen Sie zu Gleis 9. Reisender: Entschuldigung! Fährt der Zug nach Stuttgart auf Gleis 9 ab? Mitarbeiter: Ja, genau. Auf Gleis 9, nicht auf Gleis 7. Haben Sie schon eine Fahrkarte? Reisender: Nein, ich möchte eine Fahrkarte nach Stuttgart, bitte. Muss ich umsteigen? Mitarbeiter: Nein, dieser Zug fährt direkt. Die Fahrkarte kostet 38 Euro.',
          questions: [
            { q: 'Wie viel Verspätung hat der Zug nach Stuttgart?', a: '10 Minuten.' },
            { q: 'Auf welchem Gleis fährt der Zug heute ab?', a: 'Auf Gleis 9.' },
            { q: 'Was kostet die Fahrkarte?', a: '38 Euro (direkt ohne Umsteigen).' },
          ],
        },
        {
          title: 'Hören 2: Wie war dein Wochenende?',
          script:
            'Sophie: Hallo Martin! Wie war dein Wochenende? Martin: Hallo Sophie! Es war super! Am Samstag bin ich mit meiner Schwester mit dem Bus in die Berge nach Buea gefahren. Wir sind viel gewandert und ich habe zwanzig Fotos gemacht! Abends haben wir in einem kleinen Hotel geschlafen. Und du? Sophie: Ich bin zu Hause in Berlin geblieben. Ich war am Samstag müde und habe lange geschlafen. Am Sonntag habe ich gekocht und meine Freundin aus Kamerun angerufen.',
          questions: [
            { q: 'Mit wem und wohin ist Martin gefahren?', a: 'Mit seiner Schwester in die Berge nach Buea.' },
            { q: 'Wo haben sie geschlafen?', a: 'In einem kleinen Hotel.' },
            { q: 'Was hat Sophie am Samstag gemacht?', a: 'Sie ist zu Hause geblieben und hat lange geschlafen.' },
          ],
        },
      ],
      readingTitle: 'Wochenendbericht von Nadia',
      readingText:
        'Hallo Sarah, am Wochenende bin ich nach Frankfurt gefahren. Der Zug hatte 20 Minuten Verspätung, aber die Reise war gut. Am Samstag habe ich meine Freundin Amina besucht. Wir haben zusammen gekocht und viele Fotos gemacht. Am Sonntag bin ich um 18 Uhr wieder nach Hause gekommen.',
      readingQuestion: {
        prompt: 'Wann ist Nadia wieder nach Hause gekommen?',
        options: ['Am Sonntag um 18 Uhr', 'Am Samstagabend', 'Am Montagmorgen'],
        answerIndex: 0,
        explanationFr: '« Am Sonntag bin ich um 18 Uhr wieder nach Hause gekommen. »',
        explanationEn: 'On Sunday at 18:00.',
      },
      listeningPrompt:
        'Achtung auf Gleis vier! Der Zug nach Hamburg um zehn Uhr fünfzehn hat heute zwanzig Minuten Verspätung. Bitte steigen Sie auf Gleis sechs ein!',
      listeningTranslationFr:
        'Attention quai 4 ! Le train pour Hambourg de 10 h 15 a 20 minutes de retard aujourd’hui. Veuillez monter quai 6 !',
      listeningQuestion: {
        prompt: 'Auf welchem Gleis fährt der Zug heute ab?',
        options: ['Gleis 6', 'Gleis 4', 'Gleis 10'],
        answerIndex: 0,
        explanationFr: '« Bitte steigen Sie auf Gleis sechs ein! »',
        explanationEn: 'Platform 6.',
      },
      writingTaskPrompt:
        'Schreiben Sie eine kurze Urlaubsnachricht oder Postkarte (20–30 Wörter) an einen Freund: Wo sind Sie, wie sind Sie gereist und was haben Sie gestern gemacht?',
      writingModel: {
        format: 'Start Deutsch 1 Practice: Postkarte / Urlaubsnachricht (20–30 Wörter)',
        prompt: 'Schreiben Sie an Brice über Ihren Urlaub: Ort, Verkehrsmittel, Aktivität gestern.',
        modelAnswer:
          'Hallo Brice, ich bin im Urlaub in Hamburg! Ich bin mit dem Zug gefahren. Das Wetter ist kalt, aber die Stadt ist schön. Gestern habe ich das Meer gesehen. Viele Grüße, Paul',
        checklist: [
          'Urlaubsort und Verkehrsmittel genannt',
          'Aktivität in der Vergangenheit (Perfekt)',
          'Wetter, Stadt oder Hotel erwähnt',
          'Informelle Anrede und Grußformel',
          '20–30 Wörter',
        ],
      },
      speakingPrompt:
        'Erzählen Sie im Perfekt: Wo waren Sie am Wochenende? Was haben Sie gemacht, gegessen oder fotografiert?',
      speakingRoleplay: {
        title: 'Rollenspiel: Am Bahnhof — Fahrkarte kaufen',
        prompt: 'Sie möchten nach München fahren. Fragen Sie nach Abfahrt, Gleis, Umsteigen und dem Preis.',
        phrases: [
          'Wann fährt der nächste Zug nach …?',
          'Auf welchem Gleis fährt er ab?',
          'Muss ich umsteigen?',
          'Eine Fahrkarte hin und zurück, bitte.',
        ],
        modelAnswer:
          'A: Guten Tag! Wann fährt der nächste Zug nach München? B: Um 11:30 Uhr auf Gleis 5. A: Muss ich umsteigen? B: Ja, einmal in Augsburg. Eine Fahrkarte kostet 46 Euro.',
      },
      pronunciation: {
        topic: 'Wortakzent: trennbare Verben vs. be-/ver-/-ieren',
        tipFr:
          'Les préfixes séparables portent TOUJOURS l’accent tonique (ABfahren, ANkommen). Les préfixes be-/ver- ne sont JAMAIS accentués (beSUchen, beZAHlen). Les verbes en -ieren portent l’accent sur -IE- (fotograFIEren).',
        tipEn:
          'Separable prefixes are always stressed (ABfahren); be-/ver- are unstressed (beSUchen); -ieren stresses -IE-.',
        words: ['ABfahren', 'ANkommen', 'EINsteigen', 'UMsteigen', 'beSUchen', 'beZAHlen', 'verSTEhen', 'fotograFIEren', 'stuDIEren', 'telefoNIEren'],
      },
      landeskunde: {
        title: 'Bahnfahren in Deutschland, Österreich und der Schweiz',
        text: 'In Deutschland (DB), Österreich (ÖBB) und der Schweiz (SBB) fahren viele Menschen mit dem Zug, der S-Bahn oder der U-Bahn. Am Bahnhof müssen Sie immer Abfahrt, Ankunft und Gleis lesen. Für Studierende aus Kamerun gibt es oft ein günstiges Monatsticket (z. B. das Deutschlandticket). Kaufen Sie lange Zugfahrkarten früh im Internet (Sparpreis) – am Reisetag am Bahnhof sind sie viel teurer!',
      },
      moduleQuiz: [
        {
          prompt: 'Gestern ___ wir mit dem Flugzeug nach München geflogen.',
          options: ['sind', 'haben', 'waren'],
          answerIndex: 0,
          explanationFr: 'fliegen est un verbe de mouvement → Perfekt avec sein.',
          explanationEn: 'fliegen takes sein in Perfekt.',
        },
        {
          prompt: 'Am Sonntag ___ ich meine Großeltern besucht.',
          options: ['habe', 'bin', 'hatte'],
          answerIndex: 0,
          explanationFr: 'besuchen prend haben ; sans ge- (be-).',
          explanationEn: 'besuchen takes haben.',
        },
        {
          prompt: 'Wo ___ du letztes Wochenende?',
          options: ['warst', 'bist', 'hattest'],
          answerIndex: 0,
          explanationFr: 'Präteritum de sein pour du : du warst.',
          explanationEn: 'Präteritum of sein for du is warst.',
        },
        {
          prompt: 'Der Bus ist pünktlich um 8 Uhr ___.',
          options: ['abgefahren', 'geabfahren', 'abfahren'],
          answerIndex: 0,
          explanationFr: 'Chez les verbes séparables, -ge- va au milieu : abgefahren.',
          explanationEn: 'Separable Partizip II inserts -ge-: abgefahren.',
        },
        {
          prompt: 'Was ist das richtige Partizip II von „fotografieren“?',
          options: ['fotografiert', 'gefotografiert', 'fotografieren'],
          answerIndex: 0,
          explanationFr: 'Les verbes en -ieren ne prennent jamais ge-.',
          explanationEn: 'Verbs in -ieren take no ge-.',
        },
        {
          prompt: 'Ich war krank und ___ drei Tage im Bett geblieben.',
          options: ['bin', 'habe', 'war'],
          answerIndex: 0,
          explanationFr: 'bleiben forme toujours son Perfekt avec sein (ich bin geblieben).',
          explanationEn: 'bleiben always takes sein.',
        },
        {
          prompt: 'Auf welchem ___ fährt der Zug nach Berlin ab?',
          options: ['Gleis', 'Zimmer', 'Koffer'],
          answerIndex: 0,
          explanationFr: 'das Gleis = le quai / la voie.',
          explanationEn: 'das Gleis = track / platform.',
        },
        {
          prompt: 'Vor zwei ___ bin ich in Frankfurt angekommen.',
          options: ['Tagen', 'Tag', 'Tage'],
          answerIndex: 0,
          explanationFr: 'vor + datif pluriel ajoute -n : vor zwei Tagen.',
          explanationEn: 'vor + dative plural adds -n: vor zwei Tagen.',
        },
        {
          prompt: 'Ich habe ein kleines Hotel im Zentrum ___.',
          options: ['gebucht', 'getrunken', 'umgestiegen'],
          answerIndex: 0,
          explanationFr: 'buchen = réserver → gebucht.',
          explanationEn: 'buchen (to book) → gebucht.',
        },
        {
          prompt: 'Das Gegenteil von „Abfahrt“ ist:',
          options: ['Ankunft', 'Ausflug', 'Verspätung'],
          answerIndex: 0,
          explanationFr: 'Abfahrt = départ ; Ankunft = arrivée.',
          explanationEn: 'Ankunft = arrival.',
        },
      ],
    },
  ],

  // =========================================================================
  // GRAMMAR COMPENDIUM (A–H aligned with Modules 1–8)
  // =========================================================================
  grammarSections: [
    {
      id: 'A',
      code: 'A',
      titleDe: 'Pronomen, sein/heißen & W-Fragen (V2)',
      titleFr: 'A. Pronoms, sein/heißen & V2 (Module 1)',
      titleEn: 'A. Pronouns, sein/heißen & V2 Order (Module 1)',
      summaryFr: 'Conjugaison au présent (sein, heißen, sprechen e→i) et règle stricte du verbe en position 2.',
      summaryEn: 'Present tense (sein, heißen, sprechen e→i) and strict V2 verb placement.',
      points: [
        { name: 'sein & heißen', structure: 'ich bin / heiße · du bist / heißt · er ist / heißt', usageFr: 'Base des présentations', usageEn: 'Core introduction verbs', example: 'Ich bin Daniel und heiße Ngwa.' },
        { name: 'Verb auf Position 2', structure: 'W-Wort / Subjekt + Verb + Rest', usageFr: 'Verbe conjugué toujours en 2e position', usageEn: 'Conjugated verb always 2nd', example: 'Woher kommen Sie? – Jetzt wohne ich in Berlin.' },
      ],
      exercises: [
        { prompt: 'Woher ___ deine Schwester? (kommen)', options: ['kommt', 'kommst', 'kommen'], answerIndex: 0, explanationFr: '3e sg. : kommt.', explanationEn: '3rd sg. takes -t.' },
        { prompt: 'Welche Sprachen ___ du? (sprechen)', options: ['sprichst', 'sprechst', 'spricht'], answerIndex: 0, explanationFr: 'du sprichst (e → i).', explanationEn: 'Stem change e→i for du.' },
      ],
    },
    {
      id: 'B',
      code: 'B',
      titleDe: 'haben, Possessivartikel & Plural',
      titleFr: 'B. haben, possessifs & ja/nein/doch (Module 2)',
      titleEn: 'B. haben, Possessives & Plurals (Module 2)',
      summaryFr: 'Distinction sein/ihr selon le possesseur, pluriels et réponse « doch ».',
      summaryEn: 'Matching mein/dein/sein/ihr, noun plurals, and contradicting negatives with doch.',
      points: [
        { name: 'sein vs. ihr', structure: 'er → sein(e) · sie → ihr(e)', usageFr: 'Le possesseur donne le radical ; le nom donne -e', usageEn: 'Owner picks root, noun picks -e', example: 'Das ist Paul und seine Mutter.' },
        { name: 'ja / nein / doch', structure: 'Frage negativ? → Positiv = doch!', usageFr: 'Contredire une question négative', usageEn: 'Yes against a negative question', example: 'Hast du keine Zeit? – Doch, ich habe Zeit!' },
      ],
      exercises: [
        { prompt: 'Maria besucht heute ___ Vater.', options: ['ihren', 'seinen', 'ihr'], answerIndex: 0, explanationFr: 'Maria (elle) → ihr- ; Vater (acc. m.) → ihren.', explanationEn: 'Her father (acc.): ihren.' },
        { prompt: 'Kommt Samuel nicht aus Douala? – ___, er wohnt dort!', options: ['Doch', 'Ja', 'Nein'], answerIndex: 0, explanationFr: 'Réponse positive à une question négative = Doch.', explanationEn: 'Negative question contradicted → Doch.' },
      ],
    },
    {
      id: 'C',
      code: 'C',
      titleDe: 'Akkusativ & Verneinung kein/nicht',
      titleFr: 'C. Accusatif (-en) & kein / nicht (Module 3)',
      titleEn: 'C. Accusative (-en) & kein vs. nicht (Module 3)',
      summaryFr: 'Objet direct masculin (-en), négation des noms (kein) vs. adjectifs/verbes (nicht) et möchten.',
      summaryEn: 'Masculine direct objects (-en), kein vs. nicht negation, and möchten/essen/nehmen.',
      points: [
        { name: 'Akkusativ Maskulin', structure: 'der → den · ein → einen · kein → keinen', usageFr: 'Après kaufen, essen, trinken, nehmen, möchten', usageEn: 'Only masculine changes', example: 'Ich nehme einen Reis mit Fisch.' },
        { name: 'kein vs. nicht', structure: 'kein + Nomen · nicht + Adj./Verb', usageFr: 'Negation der Nomen vs. Verben', usageEn: 'Negating nouns vs. verbs/adjectives', example: 'Ich esse kein Fleisch. Das ist nicht teuer.' },
      ],
      exercises: [
        { prompt: 'Ich trinke morgens gern ___ Kaffee.', options: ['einen', 'ein', 'eine'], answerIndex: 0, explanationFr: 'der Kaffee → einen Kaffee.', explanationEn: 'Masculine accusative: einen.' },
        { prompt: 'Wir haben heute leider ___ Äpfel.', options: ['keine', 'keinen', 'nicht'], answerIndex: 0, explanationFr: 'Nom pluriel sans article → keine.', explanationEn: 'Plural noun negation → keine.' },
      ],
    },
    {
      id: 'D',
      code: 'D',
      titleDe: 'Zeit, Trennbare Verben & können/müssen',
      titleFr: 'D. Heure, verbes séparables & können/müssen (Module 4)',
      titleEn: 'D. Time, Separables & können/müssen (Module 4)',
      summaryFr: 'Prép. temporelles (um/am/im/in der Nacht), préfixes séparables en fin de phrase et Satzklammer.',
      summaryEn: 'Time prepositions, separable prefixes at sentence end, and modal verb sentence brackets.',
      points: [
        { name: 'um / am / im', structure: 'um 8 Uhr · am Montag · im Mai · in der Nacht', usageFr: 'Situer précisément dans le temps', usageEn: 'Clock, day, month, night', example: 'Am Freitag stehe ich um halb sieben (6:30) auf.' },
        { name: 'Satzklammer', structure: 'Modal (Pos. 2) + … + Infinitiv (Ende)', usageFr: 'Infinitif soudé en fin de phrase', usageEn: 'Modal + infinitive at end', example: 'Ich muss morgen um 6 Uhr aufstehen.' },
      ],
      exercises: [
        { prompt: 'Wie spät ist „halb zehn“?', options: ['9:30 Uhr', '10:30 Uhr', '9:15 Uhr'], answerIndex: 0, explanationFr: 'halb zehn = 9 h 30.', explanationEn: 'halb zehn = 9:30.' },
        { prompt: 'Der Unterricht ___ um 8 Uhr ___. (anfangen)', options: ['fängt … an', 'fangt … an', 'anfängt … -'], answerIndex: 0, explanationFr: 'anfangen → fängt … an.', explanationEn: 'a → ä + prefix at end.' },
      ],
    },
    {
      id: 'E',
      code: 'E',
      titleDe: 'Dativ (Ort), zu vs. nach, es gibt & Datum',
      titleFr: 'E. Datif lieu, zu vs. nach, es gibt & dates (Module 5)',
      titleEn: 'E. Dative Location, zu vs. nach & Dates (Module 5)',
      summaryFr: 'Localisation (in der Küche, im Zimmer), directions (nach Berlin, zum Arzt), es gibt + Akk. et ordinaux.',
      summaryEn: 'Dative location, direction prepositions, es gibt + accusative, and ordinal dates.',
      points: [
        { name: 'Dativ (Wo?)', structure: 'der/das → dem (im/am) · die → der · Pl. → den (+ -n)', usageFr: 'Après in, an, auf, bei, mit', usageEn: 'Location Dative', example: 'Das Sofa steht im Wohnzimmer, der Tisch in der Küche.' },
        { name: 'zu vs. nach', structure: 'nach + Stadt/Land · zu + Person/Ort (zum/zur)', usageFr: 'Direction', usageEn: 'Cities/countries vs. local places', example: 'Ich fliege nach Berlin und gehe zum Bahnhof.' },
      ],
      exercises: [
        { prompt: 'Paul kocht ___ Küche. (die Küche)', options: ['in der', 'in die', 'im'], answerIndex: 0, explanationFr: 'Wo? + die Küche → in der Küche.', explanationEn: 'Dative feminine: in der Küche.' },
        { prompt: 'Der Deutschkurs beginnt am ___ (1.) Oktober.', options: ['ersten', 'erste', 'eins'], answerIndex: 0, explanationFr: 'am + ordinal → -en.', explanationEn: 'am ersten.' },
      ],
    },
    {
      id: 'F',
      code: 'F',
      titleDe: 'wollen/dürfen, gern–lieber & Position 0',
      titleFr: 'F. wollen/dürfen, gern & Position 0 (Module 6)',
      titleEn: 'F. wollen/dürfen, gern & Pos. 0 Connectors (Module 6)',
      summaryFr: 'Exprimer ses goûts (gern/lieber/am liebsten), la permission et relier deux phrases (und/aber/oder/denn).',
      summaryEn: 'Likes/preferences (gern/lieber/am liebsten), permission modals, and ADUSO conjunctions.',
      points: [
        { name: 'gern – lieber – am liebsten', structure: 'Verb + gern / lieber / am liebsten', usageFr: 'Dire ce qu’on aime faire', usageEn: 'Expressing preferences', example: 'Ich koche gern, aber ich schwimme lieber.' },
        { name: 'und / aber / oder / denn', structure: 'Konjunktion (Pos. 0) + Subjekt + Verb', usageFr: 'Ordre normal après la conjonction', usageEn: 'Normal V2 word order after Pos. 0', example: 'Ich bleibe zu Hause, denn ich bin müde.' },
      ],
      exercises: [
        { prompt: 'Hier ___ man nicht laut sprechen.', options: ['darf', 'darfst', 'dürfen'], answerIndex: 0, explanationFr: 'man darf.', explanationEn: 'man + darf.' },
        { prompt: 'Ich nehme einen Schirm mit, ___ es regnet.', options: ['denn', 'aber', 'oder'], answerIndex: 0, explanationFr: 'denn = car.', explanationEn: 'denn gives the reason.' },
      ],
    },
    {
      id: 'G',
      code: 'G',
      titleDe: 'sollen, Pronomen (mir/mich) & Gesundheit',
      titleFr: 'G. sollen, pronoms Datif/Acc. & santé (Module 7)',
      titleEn: 'G. sollen, Dative/Acc. Pronouns & Health (Module 7)',
      summaryFr: 'Conseils médicaux avec sollen, mir/dir/ihm/ihr après gefallen/passen/wehtun et adjectifs invariables.',
      summaryEn: 'Medical advice with sollen, Dative pronouns after gefallen/passen/wehtun, and invariable predicate adjectives.',
      points: [
        { name: 'Dativpronomen', structure: 'mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen', usageFr: 'Avec gefallen, passen, stehen, wehtun', usageEn: 'Dative object pronouns', example: 'Das Kleid steht dir gut und gefällt mir.' },
        { name: 'sollen & Schmerzen', structure: 'du sollst · Mein Kopf tut weh / Beine tun weh', usageFr: 'Ratschläge und Beschwerden', usageEn: 'Advice & pain expressions', example: 'Du sollst viel Wasser trinken.' },
      ],
      exercises: [
        { prompt: 'Die neue Jacke gefällt ___ sehr gut!', options: ['mir', 'mich', 'ich'], answerIndex: 0, explanationFr: 'gefallen + Dativ (mir).', explanationEn: 'gefallen requires Dative mir.' },
        { prompt: 'Meine Augen ___ vom Lernen weh.', options: ['tun', 'tut', 'wehtun'], answerIndex: 0, explanationFr: 'Augen (Pluriel) → tun weh.', explanationEn: 'Plural Augen → tun weh.' },
      ],
    },
    {
      id: 'H',
      code: 'H',
      titleDe: 'Perfekt (haben/sein) & Präteritum (war/hatte)',
      titleFr: 'H. Perfekt (haben/sein) & war/hatte (Module 8)',
      titleEn: 'H. Perfekt (haben/sein) & war/hatte (Module 8)',
      summaryFr: 'Raconter au passé avec haben/sein + Partizip II en fin de phrase, war/hatte et vor + Dativ.',
      summaryEn: 'Narrating past events using Perfekt (haben/sein + Partizip II), Präteritum war/hatte, and ago (vor).',
      points: [
        { name: 'Perfekt mit haben / sein', structure: 'haben/sein (Pos. 2) + … + Partizip II (Ende)', usageFr: 'Mouvement A→B & bleiben = sein ; autres = haben', usageEn: 'Movement/bleiben take sein; most others take haben', example: 'Wir sind nach Kribi gefahren und haben Fisch gegessen.' },
        { name: 'war & hatte', structure: 'ich/er war · ich/er hatte', usageFr: 'Passé usuel de sein et haben', usageEn: 'Everyday past of sein & haben', example: 'Gestern war ich krank und hatte Fieber.' },
      ],
      exercises: [
        { prompt: 'Wir ___ am Samstag mit dem Zug nach Bonn gefahren.', options: ['sind', 'haben', 'waren'], answerIndex: 0, explanationFr: 'fahren = mouvement → sein (sind gefahren).', explanationEn: 'fahren takes sein.' },
        { prompt: 'Nadine hat die Berge ___.', options: ['fotografiert', 'gefotografiert', 'fotografieren'], answerIndex: 0, explanationFr: '-ieren sans ge-.', explanationEn: '-ieren takes no ge-.' },
      ],
    },
  ],

  // =========================================================================
  // VOCABULARY CATEGORIES (8 Themes aligned with Modules 1–8)
  // =========================================================================
  vocabCategories: [
    {
      id: 1,
      nameDe: '1. Kennenlernen, Länder & Zahlen (M1)',
      nameFr: '1. Présentations, pays & nombres 0–20 (M1)',
      nameEn: '1. Introductions, Countries & Numbers 0–20 (M1)',
      words: [
        { de: 'der Name / der Vorname / der Nachname', fr: 'le nom / prénom / nom de famille', en: 'name / first / last name', example: 'Mein Vorname ist Samuel, mein Nachname ist Ngwa.' },
        { de: 'das Land (die Länder)', fr: 'le pays', en: 'country', example: 'Mein Heimatland ist Kamerun.' },
        { de: 'die Stadt (die Städte)', fr: 'la ville', en: 'city', example: 'Douala ist eine große Stadt.' },
        { de: 'die Sprache (die Sprachen)', fr: 'la langue', en: 'language', example: 'Ich spreche Französisch, Englisch und Deutsch.' },
        { de: 'die Muttersprache', fr: 'la langue maternelle', en: 'native language', example: 'Französisch ist meine Muttersprache.' },
        { de: 'die Telefonnummer (-n)', fr: 'le numéro de téléphone', en: 'phone number', example: 'Wie ist Ihre Telefonnummer?' },
        { de: 'buchstabieren', fr: 'épeler', en: 'to spell', example: 'Können Sie Ihren Namen bitte buchstabieren?' },
        { de: 'heißen / wohnen / kommen', fr: 's’appeler / habiter / venir', en: 'to be called / live / come', example: 'Ich heiße Aminata und komme aus Yaoundé.' },
        { de: 'ein bisschen', fr: 'un peu', en: 'a little bit', example: 'Ich spreche schon ein bisschen Deutsch.' },
        { de: 'Auf Wiedersehen! / Tschüss!', fr: 'Au revoir ! (formel / informel)', en: 'Goodbye! (formal / informal)', example: 'Auf Wiedersehen, Frau Becker!' },
      ],
    },
    {
      id: 2,
      nameDe: '2. Familie, Berufe & Zahlen 20–100 (M2)',
      nameFr: '2. Famille, métiers & nombres 20–100 (M2)',
      nameEn: '2. Family, Professions & Numbers 20–100 (M2)',
      words: [
        { de: 'die Eltern (Pl.) / die Großeltern', fr: 'les parents / grands-parents', en: 'parents / grandparents', example: 'Meine Eltern wohnen in Bafoussam.' },
        { de: 'der Vater / die Mutter', fr: 'le père / la mère', en: 'father / mother', example: 'Mein Vater ist Lehrer und meine Mutter ist Ärztin.' },
        { de: 'der Bruder / die Schwester / die Geschwister', fr: 'le frère / la sœur / fratrie', en: 'brother / sister / siblings', example: 'Ich habe zwei Brüder und eine Schwester.' },
        { de: 'der Sohn / die Tochter / das Kind (-er)', fr: 'le fils / la fille / l’enfant', en: 'son / daughter / child', example: 'Unsere Tochter Sophie ist fünf Jahre alt.' },
        { de: 'der Beruf (-e)', fr: 'la profession', en: 'profession', example: 'Was sind Sie von Beruf?' },
        { de: 'der Ingenieur / die Krankenschwester / der Informatiker', fr: 'l’ingénieur / l’infirmière / l’informaticien', en: 'engineer / nurse / IT specialist', example: 'Mein Bruder arbeitet als Informatiker.' },
        { de: 'verheiratet / ledig', fr: 'marié(e) / célibataire', en: 'married / single', example: 'Ich bin ledig, aber meine Schwester ist verheiratet.' },
        { de: 'freundlich / sympathisch / nett', fr: 'aimable / sympathique / gentil', en: 'friendly / nice', example: 'Unsere Lehrerin ist sehr freundlich.' },
        { de: 'die E-Mail-Adresse (-n)', fr: 'l’adresse e-mail', en: 'email address', example: 'Meine E-Mail-Adresse ist fotso@mail.de.' },
        { de: 'doch', fr: 'si (après une question négative)', en: 'yes (contradicting a negative)', example: 'Kommst du nicht mit? – Doch!' },
      ],
    },
    {
      id: 3,
      nameDe: '3. Essen, Trinken & Einkaufen (M3)',
      nameFr: '3. Alimentation, boissons & courses (M3)',
      nameEn: '3. Food, Drinks & Shopping (M3)',
      words: [
        { de: 'das Brot / das Brötchen (-)', fr: 'le pain / petit pain', en: 'bread / bread roll', example: 'Zum Frühstück esse ich zwei Brötchen.' },
        { de: 'der Käse / das Ei (-er)', fr: 'le fromage / l’œuf', en: 'cheese / egg', example: 'Ich kaufe 300 Gramm Käse.' },
        { de: 'der Fisch / das Fleisch / das Hähnchen', fr: 'le poisson / la viande / le poulet', en: 'fish / meat / chicken', example: 'In Kribi essen wir frischen Fisch.' },
        { de: 'der Reis / die Kartoffel (-n)', fr: 'le riz / la pomme de terre', en: 'rice / potato', example: 'Ich möchte Reis mit Hähnchen.' },
        { de: 'das Obst / das Gemüse', fr: 'les fruits / les légumes', en: 'fruit / vegetables', example: 'Auf dem Markt gibt es frisches Obst.' },
        { de: 'die Tomate (-n) / der Apfel (¨-) / die Banane (-n)', fr: 'la tomate / pomme / banane', en: 'tomato / apple / banana', example: 'Zwei Kilo Tomaten kosten vier Euro.' },
        { de: 'das Mineralwasser / der Apfelsaft / der Kaffee / der Tee', fr: 'eau minérale / jus de pomme / café / thé', en: 'mineral water / apple juice / coffee / tea', example: 'Ich trinke morgens einen Tee.' },
        { de: 'der Supermarkt / die Kasse (-n)', fr: 'le supermarché / la caisse', en: 'supermarket / checkout', example: 'Ich bezahle an der Kasse.' },
        { de: 'die Flasche (-n) / das Kilo / das Gramm', fr: 'la bouteille / le kilo / le gramme', en: 'bottle / kilogram / gram', example: 'Bitte zwei Flaschen Wasser!' },
        { de: 'die Rechnung (-en) / getrennt / zusammen', fr: 'l’addition / séparé / ensemble', en: 'bill / separately / together', example: 'Zahlen bitte! – Getrennt, bitte.' },
      ],
    },
    {
      id: 4,
      nameDe: '4. Tagesablauf, Uhrzeit & Termine (M4)',
      nameFr: '4. Routine quotidienne, heure & rendez-vous (M4)',
      nameEn: '4. Daily Routine, Time & Appointments (M4)',
      words: [
        { de: 'die Uhrzeit / die Stunde (-n) / die Minute (-n)', fr: 'l’heure / heure (durée) / minute', en: 'time / hour / minute', example: 'Wie spät ist es? – Halb acht (7:30 Uhr).' },
        { de: 'der Morgen / Vormittag / Nachmittag / Abend / die Nacht', fr: 'matin / matinée / après-midi / soir / nuit', en: 'morning / forenoon / afternoon / evening / night', example: 'Am Morgen lerne ich, in der Nacht schlafe ich.' },
        { de: 'aufstehen / aufwachen', fr: 'se lever / se réveiller', en: 'to get up / wake up', example: 'Ich stehe um 6 Uhr auf.' },
        { de: 'anfangen / enden', fr: 'commencer / finir', en: 'to start / end', example: 'Der Kurs fängt um 9 Uhr an.' },
        { de: 'einkaufen / anrufen / fernsehen', fr: 'faire les courses / appeler / regarder la TV', en: 'shop / call / watch TV', example: 'Abends rufe ich meine Familie an.' },
        { de: 'die Mittagspause (-n) / der Feierabend', fr: 'la pause déjeuner / fin de travail', en: 'lunch break / end of workday', example: 'Um 16 Uhr habe ich Feierabend.' },
        { de: 'der Termin (-e) / absagen', fr: 'le rendez-vous / annuler', en: 'appointment / to cancel', example: 'Ich muss meinen Termin leider absagen.' },
        { de: 'die Öffnungszeiten (Pl.) / geöffnet / geschlossen', fr: 'horaires d’ouverture / ouvert / fermé', en: 'opening hours / open / closed', example: 'Am Sonntag ist das Büro geschlossen.' },
        { de: 'pünktlich', fr: 'à l’heure / ponctuel', en: 'on time / punctual', example: 'Bitte kommen Sie pünktlich zum Kurs!' },
        { de: 'können / müssen', fr: 'pouvoir / devoir', en: 'can / must', example: 'Ich muss morgen bis 18 Uhr arbeiten.' },
      ],
    },
    {
      id: 5,
      nameDe: '5. Wohnen, Möbel & Stadt (M5)',
      nameFr: '5. Logement, meubles & ville (M5)',
      nameEn: '5. Housing, Furniture & City (M5)',
      words: [
        { de: 'die Wohnung (-en) / die WG (-s)', fr: 'l’appartement / colocation', en: 'apartment / shared flat', example: 'Ich wohne in einer WG in Bonn.' },
        { de: 'das Wohnzimmer / das Schlafzimmer / die Küche / das Bad', fr: 'salon / chambre / cuisine / salle de bain', en: 'living room / bedroom / kitchen / bath', example: 'Wir kochen zusammen in der Küche.' },
        { de: 'der Balkon (-e) / die Miete (-n)', fr: 'le balcon / le loyer', en: 'balcony / rent', example: 'Die Miete kostet 390 Euro im Monat.' },
        { de: 'der Tisch (-e) / der Stuhl (¨-e) / der Schrank (¨-e) / das Sofa (-s)', fr: 'table / chaise / armoire / canapé', en: 'table / chair / wardrobe / sofa', example: 'Das Sofa steht im Wohnzimmer.' },
        { de: 'geradeaus / links / rechts', fr: 'tout droit / à gauche / à droite', en: 'straight / left / right', example: 'Gehen Sie geradeaus und dann links!' },
        { de: 'neben / hinter / vor / in der Nähe', fr: 'à côté / derrière / devant / à proximité', en: 'next to / behind / in front / nearby', example: 'Die Bank liegt neben dem Café.' },
        { de: 'die Post / die Bank / die Ampel / die Kreuzung', fr: 'poste / banque / feu rouge / carrefour', en: 'post office / bank / traffic light / intersection', example: 'An der Ampel gehen Sie nach rechts.' },
        { de: 'die Haltestelle (-n)', fr: 'l’arrêt (bus/tram)', en: 'transit stop', example: 'Die Haltestelle ist direkt vor dem Haus.' },
        { de: 'die Anmeldung / der Vermieter', fr: 'l’enregistrement / le propriétaire', en: 'registration / landlord', example: 'In Deutschland braucht man eine Anmeldung.' },
        { de: 'der erste / zweite / dritte … (Datum)', fr: 'le premier / deuxième / troisième …', en: 'first / second / third …', example: 'Der Kurs beginnt am ersten Mai.' },
      ],
    },
    {
      id: 6,
      nameDe: '6. Freizeit, Hobbys & Wetter (M6)',
      nameFr: '6. Loisirs, hobbys & météo (M6)',
      nameEn: '6. Free Time, Hobbies & Weather (M6)',
      words: [
        { de: 'die Freizeit / das Hobby (-s)', fr: 'le temps libre / le hobby', en: 'free time / hobby', example: 'Mein Hobby ist Musik hören.' },
        { de: 'Fußball spielen / schwimmen / tanzen / lesen', fr: 'jouer au foot / nager / danser / lire', en: 'play soccer / swim / dance / read', example: 'In meiner Freizeit spiele ich gern Fußball.' },
        { de: 'gern / lieber / am liebsten', fr: 'volontiers / de préférence / le plus', en: 'gladly / rather / best', example: 'Am liebsten koche ich mit Freunden.' },
        { de: 'das Kino / der Park / der Verein (-e)', fr: 'cinéma / parc / association-club', en: 'cinema / park / club', example: 'Am Samstag gehen wir ins Kino.' },
        { de: 'das Wetter / die Sonne / der Regen / der Schnee / der Wind', fr: 'météo / soleil / pluie / neige / vent', en: 'weather / sun / rain / snow / wind', example: 'Die Sonne scheint und es ist warm.' },
        { de: 'es regnet / es schneit / windig / heiß / kalt / warm', fr: 'il pleut / il neige / venteux / chaud / froid', en: 'it rains / snows / windy / hot / cold / warm', example: 'Im Winter schneit es manchmal.' },
        { de: 'der Frühling / der Sommer / der Herbst / der Winter', fr: 'printemps / été / automne / hiver', en: 'spring / summer / autumn / winter', example: 'Im Herbst regnet es oft in Deutschland.' },
        { de: 'der Regenschirm (-e)', fr: 'le parapluie', en: 'umbrella', example: 'Nehmen Sie heute einen Regenschirm mit!' },
        { de: 'einladen / die Party (-s) / der Geburtstag', fr: 'inviter / la fête / l’anniversaire', en: 'to invite / party / birthday', example: 'Ich lade dich zu meiner Party ein.' },
        { de: 'wollen / dürfen / denn / aber / oder', fr: 'vouloir / avoir le droit / car / mais / ou', en: 'want / allowed / because / but / or', example: 'Ich bleibe zu Hause, denn es regnet.' },
      ],
    },
    {
      id: 7,
      nameDe: '7. Kleidung, Farben, Körper & Gesundheit (M7)',
      nameFr: '7. Vêtements, couleurs, corps & santé (M7)',
      nameEn: '7. Clothes, Colors, Body & Health (M7)',
      words: [
        { de: 'das T-Shirt (-s) / das Hemd (-en) / der Pullover (-)', fr: 't-shirt / chemise / pull', en: 'T-shirt / shirt / sweater', example: 'Ich trage ein weißes Hemd.' },
        { de: 'die Hose (-n) / der Rock (¨-e) / das Kleid (-er)', fr: 'pantalon / jupe / robe', en: 'trousers / skirt / dress', example: 'Die schwarze Hose ist sehr bequem.' },
        { de: 'die Jacke (-n) / der Schuh (-e) / die Größe (-n)', fr: 'veste / chaussure / taille', en: 'jacket / shoe / size', example: 'Welche Größe haben Sie? – Größe M.' },
        { de: 'rot / blau / grün / gelb / schwarz / weiß / braun / grau', fr: 'rouge / bleu / vert / jaune / noir / blanc / marron / gris', en: 'red / blue / green / yellow / black / white / brown / grey', example: 'Meine Lieblingsfarbe ist Blau.' },
        { de: 'anprobieren / passen / stehen / gefallen / tragen', fr: 'essayer / aller (taille) / aller (style) / plaire / porter', en: 'try on / fit / suit / please / wear', example: 'Die Jacke passt mir gut und steht mir!' },
        { de: 'der Kopf / das Auge (-n) / das Ohr (-en) / der Hals', fr: 'tête / œil / oreille / gorge', en: 'head / eye / ear / throat', example: 'Ich habe Halsschmerzen.' },
        { de: 'der Rücken / der Bauch / der Arm (-e) / das Bein (-e) / der Fuß (¨-e)', fr: 'dos / ventre / bras / jambe / pied', en: 'back / stomach / arm / leg / foot', example: 'Meine Beine tun nach dem Sport weh.' },
        { de: 'der Arzt / die Ärztin / die Praxis / die Apotheke', fr: 'médecin / cabinet / pharmacie', en: 'doctor / office / pharmacy', example: 'Ich hole das Medikament in der Apotheke.' },
        { de: 'das Fieber / der Husten / der Schnupfen / der Schmerz (-en)', fr: 'fièvre / toux / rhume / douleur', en: 'fever / cough / cold / pain', example: 'Das Kind hat 39 Grad Fieber.' },
        { de: 'das Rezept / die Tablette (-n) / die Krankmeldung / die Krankenkasse', fr: 'ordonnance / comprimé / arrêt maladie / assurance maladie', en: 'prescription / tablet / sick note / health insurance', example: 'Haben Sie Ihre Karte von der Krankenkasse?' },
      ],
    },
    {
      id: 8,
      nameDe: '8. Reisen, Verkehr & Vergangenheit (M8)',
      nameFr: '8. Voyages, transports & passé (M8)',
      nameEn: '8. Travel, Transport & Past Time (M8)',
      words: [
        { de: 'der Zug (¨-e) / die S-Bahn / die U-Bahn / der Bus (-se)', fr: 'train / RER / métro / bus', en: 'train / suburban train / metro / bus', example: 'Ich fahre mit dem Zug nach Hamburg.' },
        { de: 'das Flugzeug (-e) / das Auto (-s) / das Fahrrad (¨-er) / das Schiff (-e)', fr: 'avion / voiture / vélo / bateau', en: 'plane / car / bike / ship', example: 'Er ist nach Frankfurt geflogen.' },
        { de: 'der Bahnhof (¨-e) / der Flughafen (¨-) / das Gleis (-e)', fr: 'gare / aéroport / quai', en: 'station / airport / platform', example: 'Der Zug fährt auf Gleis 4 ab.' },
        { de: 'die Fahrkarte (-n) / die Abfahrt / die Ankunft / die Verspätung', fr: 'billet / départ / arrivée / retard', en: 'ticket / departure / arrival / delay', example: 'Der Zug hat 15 Minuten Verspätung.' },
        { de: 'abfahren / ankommen / einsteigen / umsteigen', fr: 'partir / arriver / monter / changer', en: 'depart / arrive / board / transfer', example: 'In Hannover bin ich umgestiegen.' },
        { de: 'die Reise (-n) / der Urlaub / der Ausflug (¨-e)', fr: 'voyage / vacances / excursion', en: 'trip / vacation / excursion', example: 'Wir machen im August Urlaub.' },
        { de: 'das Hotel (-s) / das Zimmer (-) / buchen', fr: 'hôtel / chambre / réserver', en: 'hotel / room / to book', example: 'Ich habe ein ruhiges Zimmer gebucht.' },
        { de: 'das Gepäck / der Koffer (-) / die Postkarte (-n) / das Foto (-s)', fr: 'bagages / valise / carte postale / photo', en: 'luggage / suitcase / postcard / photo', example: 'Wir haben am Meer viele Fotos gemacht.' },
        { de: 'das Meer / der Berg (-e)', fr: 'la mer / la montagne', en: 'sea / mountain', example: 'In Kribi waren wir am Meer.' },
        { de: 'gestern / vorgestern / letzte Woche / vor zwei Tagen', fr: 'hier / avant-hier / semaine dernière / il y a 2 jours', en: 'yesterday / day before / last week / 2 days ago', example: 'Vor zwei Tagen war ich noch in Yaoundé.' },
      ],
    },
  ],

  // =========================================================================
  // REDEMITTEL (Modules 1–8 Functional Phrases)
  // =========================================================================
  redemittel: [
    {
      id: 'greet',
      titleFr: 'M1 · Saluer, se présenter & épeler',
      titleEn: 'M1 · Greeting, Introducing & Spelling',
      titleDe: 'M1 · Begrüßen & Vorstellen',
      phrases: [
        { de: 'Guten Tag! Ich heiße … und komme aus Kamerun.', fr: 'Bonjour ! Je m’appelle … et je viens du Cameroun.', en: 'Hello! My name is … and I come from Cameroon.' },
        { de: 'Wie schreibt man das? – Buchstabieren Sie bitte!', fr: 'Comment écrit-on cela ? – Épelez s’il vous plaît !', en: 'How do you spell that? – Please spell it!' },
        { de: 'Welche Sprachen sprechen Sie? – Französisch, Englisch und Deutsch.', fr: 'Quelles langues parlez-vous ? – Français, anglais et allemand.', en: 'Which languages do you speak? – French, English, and German.' },
      ],
    },
    {
      id: 'family',
      titleFr: 'M2 · Parler de la famille & réagir',
      titleEn: 'M2 · Family & ja/nein/doch',
      titleDe: 'M2 · Familie & Nachfragen',
      phrases: [
        { de: 'Ich habe zwei Brüder und eine Schwester.', fr: 'J’ai deux frères et une sœur.', en: 'I have two brothers and a sister.' },
        { de: 'Wie alt ist dein Vater? – Er ist 54 Jahre alt.', fr: 'Quel âge a ton père ? – Il a 54 ans.', en: 'How old is your father? – He is 54 years old.' },
        { de: 'Wohnst du nicht in Berlin? – Doch, ich wohne hier!', fr: 'N’habites-tu pas à Berlin ? – Si, j’habite ici !', en: 'Don’t you live in Berlin? – Yes, I do!' },
      ],
    },
    {
      id: 'shop',
      titleFr: 'M3 · Supermarché & restaurant',
      titleEn: 'M3 · Supermarket & Restaurant',
      titleDe: 'M3 · Einkaufen & Restaurant',
      phrases: [
        { de: 'Ich möchte einen Reis mit Fisch und einen Orangensaft, bitte.', fr: 'Je voudrais un riz au poisson et un jus d’orange, s’il vous plaît.', en: 'I would like rice with fish and an orange juice, please.' },
        { de: 'Was kostet ein Kilo Tomaten? – Zwei Euro zwanzig.', fr: 'Combien coûte un kilo de tomates ? – 2,20 €.', en: 'How much is a kilo of tomatoes? – 2.20 euros.' },
        { de: 'Entschuldigung, zahlen bitte! – Zusammen oder getrennt?', fr: 'Excusez-moi, l’addition s’il vous plaît ! – Ensemble ou séparé ?', en: 'Excuse me, the bill please! – Together or separate?' },
      ],
    },
    {
      id: 'time',
      titleFr: 'M4 · Heure & rendez-vous',
      titleEn: 'M4 · Clock Time & Appointments',
      titleDe: 'M4 · Uhrzeit & Termine',
      phrases: [
        { de: 'Wie spät ist es? – Es ist halb acht (7:30 Uhr).', fr: 'Quelle heure est-il ? – Il est 7 h 30.', en: 'What time is it? – It is 7:30.' },
        { de: 'Ich muss meinen Termin am Mittwoch leider absagen.', fr: 'Je dois malheureusement annuler mon rendez-vous de mercredi.', en: 'I must unfortunately cancel my Wednesday appointment.' },
        { de: 'Können Sie am Freitag um 10:30 Uhr kommen?', fr: 'Pouvez-vous venir vendredi à 10 h 30 ?', en: 'Can you come on Friday at 10:30?' },
      ],
    },
    {
      id: 'city',
      titleFr: 'M5 · Logement & demander son chemin',
      titleEn: 'M5 · Housing & Directions',
      titleDe: 'M5 · Wohnen & Wegbeschreibung',
      phrases: [
        { de: 'Entschuldigung, wie komme ich zum Bahnhof / zur Post?', fr: 'Excusez-moi, comment aller à la gare / à la poste ?', en: 'Excuse me, how do I get to the station / post office?' },
        { de: 'Gehen Sie geradeaus bis zur Ampel und dann links!', fr: 'Allez tout droit jusqu’au feu puis à gauche !', en: 'Go straight ahead to the traffic light and then left!' },
        { de: 'Die Wohnung hat drei Zimmer und kostet 580 Euro Miete.', fr: 'L’appartement a trois pièces et coûte 580 € de loyer.', en: 'The flat has three rooms and costs 580 euros rent.' },
      ],
    },
    {
      id: 'hobby',
      titleFr: 'M6 · Inviter & exprimer ses goûts',
      titleEn: 'M6 · Invitations & Preferences',
      titleDe: 'M6 · Freizeit & Einladungen',
      phrases: [
        { de: 'Ich spiele gern Fußball, aber ich schwimme lieber.', fr: 'J’aime jouer au foot, mais je préfère nager.', en: 'I like playing soccer, but I prefer swimming.' },
        { de: 'Wollen wir am Samstag zusammen ins Kino gehen?', fr: 'Voulons-nous aller ensemble au cinéma samedi ?', en: 'Shall we go to the cinema together on Saturday?' },
        { de: 'Ich bleibe zu Hause, denn es regnet stark.', fr: 'Je reste à la maison, car il pleut fort.', en: 'I am staying home because it is raining heavily.' },
      ],
    },
    {
      id: 'health',
      titleFr: 'M7 · Boutique de vêtements & chez le médecin',
      titleEn: 'M7 · Clothes Shop & Doctor',
      titleDe: 'M7 · Kleidung & Beim Arzt',
      phrases: [
        { de: 'Kann ich die Jacke in Größe M bitte anprobieren?', fr: 'Puis-je essayer la veste en taille M s’il vous plaît ?', en: 'May I try on the jacket in size M please?' },
        { de: 'Das Hemd passt mir gut und steht mir!', fr: 'La chemise me va bien (taille et style) !', en: 'The shirt fits me and looks good on me!' },
        { de: 'Mir geht es nicht gut: Mein Kopf tut weh und ich habe Fieber.', fr: 'Je ne me sens pas bien : j’ai mal à la tête et de la fièvre.', en: 'I don’t feel well: my head hurts and I have a fever.' },
      ],
    },
    {
      id: 'travel',
      titleFr: 'M8 · À la gare & raconter le passé',
      titleEn: 'M8 · At the Station & Past Stories',
      titleDe: 'M8 · Bahnhof & Vergangenheit',
      phrases: [
        { de: 'Wann fährt der nächste Zug nach München? Muss ich umsteigen?', fr: 'Quand part le prochain train pour Munich ? Dois-je changer ?', en: 'When does the next train to Munich leave? Do I have to transfer?' },
        { de: 'Eine Fahrkarte hin und zurück, bitte.', fr: 'Un billet aller-retour, s’il vous plaît.', en: 'One round-trip ticket, please.' },
        { de: 'Letztes Wochenende war ich in Kribi und habe frischen Fisch gegessen.', fr: 'Le week-end dernier j’étais à Kribi et j’ai mangé du poisson frais.', en: 'Last weekend I was in Kribi and ate fresh fish.' },
      ],
    },
  ],

  // =========================================================================
  // CORE VERBS (30 Essential A1 Verbs with Perfekt & Stem Notes)
  // =========================================================================
  coreVerbs: [
    { de: 'sein (war · ist gewesen)', fr: 'être', en: 'to be', example: 'Ich bin 23 Jahre alt. Gestern war ich müde.' },
    { de: 'haben (hatte · hat gehabt)', fr: 'avoir', en: 'to have', example: 'Ich habe eine Schwester. Vorgestern hatte ich Fieber.' },
    { de: 'heißen (hat geheißen)', fr: 's’appeler', en: 'to be called', example: 'Wie heißen Sie bitte?' },
    { de: 'kommen (ist gekommen)', fr: 'venir', en: 'to come', example: 'Ich komme aus Douala in Kamerun.' },
    { de: 'wohnen (hat gewohnt)', fr: 'habiter', en: 'to live / reside', example: 'Jetzt wohne ich in Berlin.' },
    { de: 'lernen (hat gelernt)', fr: 'apprendre', en: 'to learn', example: 'Wir lernen jeden Tag Deutsch.' },
    { de: 'sprechen (spricht · hat gesprochen)', fr: 'parler', en: 'to speak', example: 'Amina spricht Französisch, Englisch und Deutsch.' },
    { de: 'buchstabieren (hat buchstabiert)', fr: 'épeler', en: 'to spell', example: 'Bitte buchstabieren Sie Ihren Nachnamen!' },
    { de: 'kaufen (hat gekauft)', fr: 'acheter', en: 'to buy', example: 'Ich habe am Bahnhof eine Fahrkarte gekauft.' },
    { de: 'bezahlen (hat bezahlt)', fr: 'payer', en: 'to pay', example: 'Wir bezahlen an der Kasse.' },
    { de: 'essen (isst · hat gegessen)', fr: 'manger', en: 'to eat', example: 'In Kribi haben wir frischen Fisch gegessen.' },
    { de: 'trinken (hat getrunken)', fr: 'boire', en: 'to drink', example: 'Ich habe morgens einen Tee getrunken.' },
    { de: 'nehmen (nimmt · hat genommen)', fr: 'prendre', en: 'to take', example: 'Ich nehme einen Orangensaft, bitte.' },
    { de: 'möchten (mochte)', fr: 'voudrais', en: 'would like', example: 'Ich möchte gern ein Zimmer buchen.' },
    { de: 'können / müssen (kann / muss)', fr: 'pouvoir / devoir', en: 'can / must', example: 'Ich muss arbeiten und kann nicht kommen.' },
    { de: 'wollen / dürfen / sollen', fr: 'vouloir / avoir le droit / devoir (conseil)', en: 'want / allowed / should', example: 'Der Arzt sagt, du sollst viel Tee trinken.' },
    { de: 'aufstehen (ist aufgestanden)', fr: 'se lever', en: 'to get up', example: 'Ich stehe jeden Tag um 6 Uhr auf.' },
    { de: 'anfangen (fängt an · hat angefangen)', fr: 'commencer', en: 'to begin', example: 'Der Deutschkurs fängt um 9 Uhr an.' },
    { de: 'einkaufen / anrufen', fr: 'faire les courses / appeler', en: 'to shop / phone', example: 'Nach der Arbeit kaufe ich ein und rufe meine Eltern an.' },
    { de: 'gehen / fahren (ist gegangen / gefahren)', fr: 'aller (à pied / en véhicule)', en: 'to go / travel', example: 'Am Samstag bin ich mit dem Bus nach Kribi gefahren.' },
    { de: 'fliegen / reisen (ist geflogen / gereist)', fr: 'prendre l’avion / voyager', en: 'to fly / travel', example: 'Er ist von Yaoundé nach Zürich geflogen.' },
    { de: 'bleiben (ist geblieben)', fr: 'rester', en: 'to stay', example: 'Ich war krank und bin drei Tage im Bett geblieben.' },
    { de: 'abfahren / ankommen (ist …)', fr: 'partir / arriver (train/bus)', en: 'depart / arrive', example: 'Der Zug ist um 8:15 Uhr abgefahren.' },
    { de: 'einsteigen / umsteigen (ist …)', fr: 'monter / changer de train', en: 'board / transfer', example: 'In Hannover bin ich einmal umgestiegen.' },
    { de: 'anprobieren (probiert an)', fr: 'essayer (vêtement)', en: 'to try on', example: 'Kann ich diese blaue Jacke anprobieren?' },
    { de: 'passen / stehen / gefallen (+ Dat.)', fr: 'aller (taille / style) / plaire', en: 'fit / suit / please', example: 'Das Hemd passt mir gut und gefällt mir!' },
    { de: 'wehtun (tut weh + Dat.)', fr: 'faire mal', en: 'to hurt', example: 'Mein Kopf tut weh / Meine Beine tun weh.' },
    { de: 'besuchen / buchen / fotografieren', fr: 'rendre visite / réserver / photographier', en: 'visit / book / take photos', example: 'Ich habe ein Hotel gebucht und die Berge fotografiert.' },
    { de: 'kochen / machen / sehen / schlafen', fr: 'cuisiner / faire / voir / dormir', en: 'cook / do / see / sleep', example: 'Wir haben zusammen gekocht und lange geschlafen.' },
  ],

  // =========================================================================
  // FINAL EXAM QUICK MCQ REVIEW (Covers M1–M8)
  // =========================================================================
  finalExam: [
    { prompt: '1. [M1 · V2 & Verb] Woher ___ deine Eltern?', options: ['kommen', 'kommst', 'kommt'], answerIndex: 0, explanationFr: 'deine Eltern (pluriel) → kommen.', explanationEn: 'Plural takes -en.' },
    { prompt: '2. [M2 · doch] Wohnst du nicht in Yaoundé? – ___, ich wohne dort!', options: ['Doch', 'Ja', 'Nein'], answerIndex: 0, explanationFr: 'Réponse positive à une question négative = Doch.', explanationEn: 'Contradicting a negative question → Doch.' },
    { prompt: '3. [M3 · Akkusativ] Ich nehme ___ Orangensaft und ein Käsebrot.', options: ['einen', 'ein', 'eine'], answerIndex: 0, explanationFr: 'der Orangensaft (acc. masc.) → einen.', explanationEn: 'Masculine accusative: einen.' },
    { prompt: '4. [M4 · Uhrzeit] „Wir treffen uns um halb neun“ bedeutet:', options: ['8:30 Uhr', '9:30 Uhr', '8:15 Uhr'], answerIndex: 0, explanationFr: 'halb neun = 8 h 30.', explanationEn: 'halb neun = 8:30.' },
    { prompt: '5. [M4 · Trennbar] Wann ___ der Deutschkurs ___?', options: ['fängt … an', 'anfängt … -', 'fangt … an'], answerIndex: 0, explanationFr: 'anfangen → fängt … an.', explanationEn: 'Separable + a→ä: fängt … an.' },
    { prompt: '6. [M5 · Dativ Ort] Der Tisch steht ___ Küche. (die Küche)', options: ['in der', 'in die', 'im'], answerIndex: 0, explanationFr: 'Wo? + die Küche (datif fém.) → in der Küche.', explanationEn: 'Dative feminine: in der Küche.' },
    { prompt: '7. [M6 · Pos. 0] Ich bleibe heute zu Hause, ___ es regnet.', options: ['denn', 'weil', 'aber'], answerIndex: 0, explanationFr: 'denn garde l’ordre Sujet + Verbe (Pos. 0).', explanationEn: 'denn keeps V2 word order.' },
    { prompt: '8. [M7 · Dativ Pronomen] Die neue blaue Jacke gefällt ___ sehr gut!', options: ['mir', 'mich', 'ich'], answerIndex: 0, explanationFr: 'gefallen exige toujours le datif (mir).', explanationEn: 'gefallen takes Dative mir.' },
    { prompt: '9. [M7 · Gesundheit] Meine Füße ___ nach der Reise weh.', options: ['tun', 'tut', 'wehtun'], answerIndex: 0, explanationFr: 'die Füße (pluriel) → tun weh.', explanationEn: 'Plural takes tun.' },
    { prompt: '10. [M8 · Perfekt & Prät.] Letzten Samstag ___ wir nach Kribi gefahren.', options: ['sind', 'haben', 'waren'], answerIndex: 0, explanationFr: 'fahren = mouvement → Perfekt avec sein (wir sind gefahren).', explanationEn: 'fahren uses sein in Perfekt.' },
  ],
};

import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  Headphones,
  Loader2,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Target,
} from 'lucide-react';
import { getExamPaperEntry } from '../data/examPastPapers';
import {
  type ExamLessonModuleRecord,
  subscribePublishedExamLessonModules,
} from '../lib/firestoreSync';
import {
  type AppLang,
  getAppLang,
  recordTodayLessonDelta,
  subscribeLangUpdates,
} from '../lib/progressStore';
import { AudioPlayer } from './AudioPlayer';
import { syncCurrentProgressToCloud } from './AuthPanel';

type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

interface LevelEventDetail {
  level?: string;
  skill?: string;
}

interface WritingTask {
  id: string;
  examTag: string;
  minutes: number;
  minWords: number;
  title: Record<AppLang, string>;
  prompt: string;
  checklist: string[];
  placeholder: string;
}

interface SchreibenEvaluation {
  scorePercent: number;
  summary: string;
  strengths: string[];
  improvements: string[];
  correctedText: string;
}

interface RoadmapPhase {
  weeks: string;
  title: Record<AppLang, string>;
  focus: Record<AppLang, string>;
  checkpoint: Record<AppLang, string>;
  skills: string[];
}

interface LevelBlueprint {
  subtitle: Record<AppLang, string>;
  duration: Record<AppLang, string>;
  schedule: Record<AppLang, string>;
  exams: string[];
  grammarTopicCount: number;
  phases: RoadmapPhase[];
  writingTasks: WritingTask[];
}

const VALID_LEVELS = new Set<CefrLevel>(['A1', 'A2', 'B1', 'B2', 'C1']);

function normalizeLevel(raw?: string): CefrLevel {
  return raw && VALID_LEVELS.has(raw as CefrLevel) ? (raw as CefrLevel) : 'A1';
}

const BLUEPRINTS: Record<CefrLevel, LevelBlueprint> = {
  A1: {
    subtitle: {
      en: 'Foundations & Everyday Survival German',
      fr: 'Bases essentielles et allemand du quotidien',
      de: 'Grundlagen & Alltagsdeutsch für Einsteiger',
    },
    duration: { en: '8 Weeks · 64 Hours', fr: '8 semaines · 64 heures', de: '8 Wochen · 64 Stunden' },
    schedule: {
      en: 'Online 4×2h / week or Intensive 5×3h + Saturday Checkpoint',
      fr: 'En ligne 4×2h / sem. ou Intensif 5×3h + bilan du samedi',
      de: 'Online 4×2 Std./Woche oder Intensiv 5×3 Std. + Samstagstest',
    },
    exams: ['Goethe Start Deutsch 1', 'telc Deutsch A1', 'ÖSD A1'],
    grammarTopicCount: 11,
    phases: [
      {
        weeks: 'W1 – W2',
        title: {
          en: 'Core Verbs, Articles & Word Order',
          fr: 'Verbes clés, articles et ordre des mots',
          de: 'Basisverben, Artikel & Satzbau',
        },
        focus: {
          en: 'sein/haben, present tense, der/die/das, W-questions & introductions.',
          fr: 'sein/haben, présent, der/die/das, questions en W et présentations.',
          de: 'sein/haben, Präsens, der/die/das, W-Fragen und sich vorstellen.',
        },
        checkpoint: {
          en: 'Saturday Checkpoint: Self-introduction + A1 articles quiz',
          fr: 'Bilan du samedi : Présentation orale + quiz sur les articles',
          de: 'Samstagstest: Selbstvorstellung + Artikel-Quiz',
        },
        skills: ['Grammatik', 'Wortschatz', 'Aussprache'],
      },
      {
        weeks: 'W3 – W4',
        title: {
          en: 'Accusative, Negation & Daily Phrases',
          fr: 'Accusatif, négation et vie quotidienne',
          de: 'Akkusativ, Negation & Alltag',
        },
        focus: {
          en: 'kein/nicht, modal verbs (können, müssen, möchten), shopping & café.',
          fr: 'kein/nicht, verbes de modalité, courses et café.',
          de: 'kein/nicht, Modalverben, Einkaufen und Café-Dialoge.',
        },
        checkpoint: {
          en: 'Saturday Checkpoint: Listening café dialogues & short reading',
          fr: 'Bilan du samedi : Compréhension orale au café & lecture',
          de: 'Samstagstest: Hörverstehen Café & kurzer Lesetext',
        },
        skills: ['Grammatik', 'Hören', 'Lesen'],
      },
      {
        weeks: 'W5 – W6',
        title: {
          en: 'Separable Verbs, Forms & Messages',
          fr: 'Verbes séparables, formulaires et messages',
          de: 'Trennbare Verben, Formulare & Nachrichten',
        },
        focus: {
          en: 'aufstehen/einkaufen, possessives, Sprachbausteine gap-fill & A1 emails.',
          fr: 'Verbes séparables, possessifs, Sprachbausteine et e-mails A1.',
          de: 'Trennbare Verben, Possessivartikel, Sprachbausteine & E-Mails.',
        },
        checkpoint: {
          en: 'Saturday Checkpoint: Timed Formular + 30-word A1 Schreiben',
          fr: 'Bilan du samedi : Formulaire chronométré + e-mail A1',
          de: 'Samstagstest: Formular + 30-Wörter-Nachricht auf Zeit',
        },
        skills: ['Sprachbausteine', 'Schreiben', 'Sprechen'],
      },
      {
        weeks: 'W7 – W8',
        title: {
          en: 'Full Exam Simulation & Oral Prep',
          fr: 'Simulation d’examen complète & oral',
          de: 'Prüfungssimulation & Sprechtraining',
        },
        focus: {
          en: 'Full Start Deutsch 1 mock test, speaking cards & D-A-CH culture.',
          fr: 'Examen blanc Start Deutsch 1, cartes orales et culture D-A-CH.',
          de: 'Kompletter Modelltest, Sprechkarten und Landeskunde.',
        },
        checkpoint: {
          en: 'Saturday Mock Exam: Complete 65-min A1 Simulation',
          fr: 'Examen blanc du samedi : Simulation complète A1',
          de: 'Samstags-Modelltest: Komplette A1-Prüfungssimulation',
        },
        skills: ['Prüfung', 'Modelltest', 'Landeskunde'],
      },
    ],
    writingTasks: [
      {
        id: 'a1-informal',
        examTag: 'Goethe / telc A1 · ~30 words',
        minutes: 20,
        minWords: 25,
        title: {
          en: 'Task 1: Invite a friend to dinner',
          fr: 'Tâche 1 : Inviter un ami à dîner',
          de: 'Aufgabe 1: Einladung zum Abendessen (informell)',
        },
        prompt:
          'Schreiben Sie an Ihre Freundin Lena: Sie möchten am Freitag um 19 Uhr zusammen kochen. Fragen Sie, ob sie Zeit hat und was sie gern isst.',
        checklist: [
          'Anrede (Hallo Lena / Liebe Lena)',
          'Tag & Uhrzeit (Freitag, 19 Uhr)',
          'Frage nach Zeit und Essen',
          'Gruß (Viele Grüße + Name)',
        ],
        placeholder: 'Liebe Lena,\nwie geht es dir? …',
      },
      {
        id: 'a1-formal',
        examTag: 'Goethe / telc A1 · ~35 words',
        minutes: 20,
        minWords: 25,
        title: {
          en: 'Task 2: Ask a language school about an A1 course',
          fr: 'Tâche 2 : Demander des infos sur un cours A1',
          de: 'Aufgabe 2: Anfrage an die Sprachschule (formell)',
        },
        prompt:
          'Schreiben Sie an die Sprachschule „Mentor“: Sie möchten im nächsten Monat einen A1-Kurs besuchen. Fragen Sie nach den Terminen und dem Preis.',
        checklist: [
          'Sehr geehrte Damen und Herren,',
          'Höfliche Sie-Form (Sie / Ihnen)',
          'Frage zu Terminen und Preis',
          'Mit freundlichen Grüßen + Vor- und Nachname',
        ],
        placeholder: 'Sehr geehrte Damen und Herren,\nich möchte …',
      },
    ],
  },
  A2: {
    subtitle: {
      en: 'Everyday Routine, Past Events & Appointments',
      fr: 'Quotidien, passé récent et rendez-vous',
      de: 'Alltagsroutinen, Vergangenheit & Termine',
    },
    duration: { en: '8 Weeks · 64 Hours', fr: '8 semaines · 64 heures', de: '8 Wochen · 64 Stunden' },
    schedule: {
      en: 'Online 4×2h / week or Intensive 5×3h + Saturday Checkpoint',
      fr: 'En ligne 4×2h / sem. ou Intensif 5×3h + bilan du samedi',
      de: 'Online 4×2 Std./Woche oder Intensiv 5×3 Std. + Samstagstest',
    },
    exams: ['Goethe-Zertifikat A2', 'telc Deutsch A2', 'ÖSD A2'],
    grammarTopicCount: 9,
    phases: [
      {
        weeks: 'W1 – W2',
        title: {
          en: 'Perfekt Past & Dative Essentials',
          fr: 'Passé composé (Perfekt) et datif',
          de: 'Perfekt & Dativ im Alltag',
        },
        focus: {
          en: 'haben vs. sein in Perfekt, dative prepositions (mit, bei, zu, seit) & housing.',
          fr: 'haben/sein au Perfekt, prépositions du datif et logement.',
          de: 'Perfekt mit haben/sein, Dativpräpositionen & Wohnen.',
        },
        checkpoint: {
          en: 'Saturday Checkpoint: Weekend stories + Dative drill',
          fr: 'Bilan du samedi : Récit du week-end + exercice datif',
          de: 'Samstagstest: Vom Wochenende erzählen + Dativ-Training',
        },
        skills: ['Grammatik', 'Wortschatz'],
      },
      {
        weeks: 'W3 – W4',
        title: {
          en: 'Two-Way Prepositions, Clauses & Health',
          fr: 'Prépositions mixtes, subordonnées et santé',
          de: 'Wechselpräpositionen, Nebensätze & Gesundheit',
        },
        focus: {
          en: 'Wo? vs. Wohin?, weil/dass/wenn clauses, doctor & workplace dialogues.',
          fr: 'Wo/Wohin, subordonnées weil/dass/wenn et dialogues chez le médecin.',
          de: 'Wo/Wohin, weil/dass/wenn und Arzttermine.',
        },
        checkpoint: {
          en: 'Saturday Checkpoint: Listening announcements & housing ads',
          fr: 'Bilan du samedi : Annonces audio & lecture d’annonces',
          de: 'Samstagstest: Durchsagen hören & Wohnungsanzeigen lesen',
        },
        skills: ['Hören', 'Lesen', 'Grammatik'],
      },
      {
        weeks: 'W5 – W6',
        title: {
          en: 'Comparisons, Adjectives & Semi-Formal Emails',
          fr: 'Comparatifs, adjectifs et e-mails A2',
          de: 'Komparation, Adjektive & E-Mails',
        },
        focus: {
          en: 'Komparativ/Superlativ, adjective endings, Sprachbausteine & cancellation emails.',
          fr: 'Comparatif, terminaisons d’adjectifs, Sprachbausteine et e-mails.',
          de: 'Steigerung, Adjektivdeklination, Sprachbausteine & Absagen.',
        },
        checkpoint: {
          en: 'Saturday Checkpoint: Timed A2 Schreiben + Sprachbausteine',
          fr: 'Bilan du samedi : Expression écrite A2 + Sprachbausteine',
          de: 'Samstagstest: A2-Schreiben auf Zeit + Sprachbausteine',
        },
        skills: ['Sprachbausteine', 'Schreiben', 'Sprechen'],
      },
      {
        weeks: 'W7 – W8',
        title: {
          en: 'A2 Exam Readiness & Mock Tests',
          fr: 'Préparation finale A2 & examens blancs',
          de: 'A2-Prüfungstraining & Modelltest',
        },
        focus: {
          en: 'Planning together (Teil 3 speaking), official clock times & full A2 quiz.',
          fr: 'Planifier ensemble (oral), heures officielles et examen blanc A2.',
          de: 'Gemeinsam etwas planen, Uhrzeiten & kompletter A2-Test.',
        },
        checkpoint: {
          en: 'Saturday Mock Exam: Complete A2 Diagnostic Simulation',
          fr: 'Examen blanc du samedi : Simulation complète A2',
          de: 'Samstags-Modelltest: Komplette A2-Diagnose',
        },
        skills: ['Prüfung', 'Modelltest', 'Landeskunde'],
      },
    ],
    writingTasks: [
      {
        id: 'a2-trip',
        examTag: 'Goethe / telc A2 · ~45 words',
        minutes: 25,
        minWords: 35,
        title: {
          en: 'Task 1: Tell a friend about your weekend trip',
          fr: 'Tâche 1 : Raconter son week-end à un ami',
          de: 'Aufgabe 1: Bericht über das Wochenende',
        },
        prompt:
          'Schreiben Sie an Ihren Freund Karim: Sie waren am Wochenende in einer anderen Stadt. Schreiben Sie: Wie sind Sie gefahren? Was haben Sie gemacht? Wann treffen Sie sich nächste Woche?',
        checklist: [
          'Perfekt verwenden (bin gefahren, habe besucht)',
          'Alle 3 Leitpunkte beantworten',
          'Persönliche Anrede und Gruß',
        ],
        placeholder: 'Hallo Karim,\nam Wochenende war ich …',
      },
      {
        id: 'a2-apartment',
        examTag: 'Goethe / telc A2 · ~45 words',
        minutes: 25,
        minWords: 35,
        title: {
          en: 'Task 2: Cancel an appointment politely',
          fr: 'Tâche 2 : Annuler un rendez-vous poliment',
          de: 'Aufgabe 2: Termin verschieben (formell)',
        },
        prompt:
          'Sie haben am Donnerstag einen Termin bei Frau Keller (Beratungsstelle), aber Sie müssen arbeiten. Entschuldigen Sie sich, erklären Sie den Grund und bitten Sie um einen neuen Termin.',
        checklist: [
          'Sehr geehrte Frau Keller,',
          'Entschuldigung + Grund mit weil/denn',
          'Bitte um neuen Termin',
          'Mit freundlichen Grüßen',
        ],
        placeholder: 'Sehr geehrte Frau Keller,\nleider kann ich …',
      },
    ],
  },
  B1: {
    subtitle: {
      en: 'Independent Communication & Job / Study Readiness',
      fr: 'Autonomie linguistique & préparation pro/études',
      de: 'Selbstständige Sprachverwendung & Beruf/Studium',
    },
    duration: { en: '8 Weeks · 80 Hours', fr: '8 semaines · 80 heures', de: '8 Wochen · 80 Stunden' },
    schedule: {
      en: 'Online 4×2.5h / week or Intensive 5×3h + Saturday Mock Exam',
      fr: 'En ligne 4×2,5h / sem. ou Intensif 5×3h + examen blanc',
      de: 'Online 4×2,5 Std./Woche oder Intensiv 5×3 Std. + Samstagstest',
    },
    exams: ['telc Deutsch B1', 'Goethe-Zertifikat B1', 'ÖSD B1'],
    grammarTopicCount: 9,
    phases: [
      {
        weeks: 'W1 – W2',
        title: {
          en: 'Past Tenses, Relatives & Connected Speech',
          fr: 'Temps du passé, relatives et discours lié',
          de: 'Präteritum, Plusquamperfekt & Relativsätze',
        },
        focus: {
          en: 'Präteritum, Plusquamperfekt, relative clauses & connectors (obwohl, damit).',
          fr: 'Präteritum, Plusquamperfekt, propositions relatives et connecteurs.',
          de: 'Erzählzeiten, Relativsätze und Nebensätze (obwohl, damit, nachdem).',
        },
        checkpoint: {
          en: 'Saturday Checkpoint: Grammar + Reading Homeoffice text',
          fr: 'Bilan du samedi : Grammaire + lecture sur le télétravail',
          de: 'Samstagstest: Grammatik & Leseverstehen Homeoffice',
        },
        skills: ['Grammatik', 'Lesen', 'Wortschatz'],
      },
      {
        weeks: 'W3 – W4',
        title: {
          en: 'Genitive, Passive & Konjunktiv II',
          fr: 'Génitif, passif et subjonctif II',
          de: 'Genitiv, Passiv & Konjunktiv II',
        },
        focus: {
          en: 'wegen/trotz, Passiv Präsens, polite requests, verbs with prepositions.',
          fr: 'wegen/trotz, passif, politesse et verbes à prépositions.',
          de: 'Genitivpräpositionen, Passiv, Konjunktiv II & Verben mit Präpositionen.',
        },
        checkpoint: {
          en: 'Saturday Checkpoint: Sprachbausteine B1 + Listening dialogues',
          fr: 'Bilan du samedi : Sprachbausteine B1 + compréhension orale',
          de: 'Samstagstest: Sprachbausteine B1 + Hörverstehen',
        },
        skills: ['Sprachbausteine', 'Hören', 'Grammatik'],
      },
      {
        weeks: 'W5 – W6',
        title: {
          en: 'Complaints, Opinions & Forum Posts',
          fr: 'Réclamations, opinions et textes d’opinion',
          de: 'Beschwerden, Meinungstexte & Präsentationen',
        },
        focus: {
          en: 'Structured 80-word emails, forum arguments & 3-minute B1 presentation.',
          fr: 'E-mails de 80 mots, forums d’opinion et exposé B1 de 3 minutes.',
          de: '80-Wörter-Briefe, Forumsbeiträge & kurze Präsentation.',
        },
        checkpoint: {
          en: 'Saturday Checkpoint: Timed 30-min B1 Schreiben + AI check',
          fr: 'Bilan du samedi : Expression écrite 30 min + correction IA',
          de: 'Samstagstest: 30-Min.-Schreiben mit KI-Korrektur',
        },
        skills: ['Schreiben', 'Sprechen'],
      },
      {
        weeks: 'W7 – W8',
        title: {
          en: 'Full telc / Goethe B1 Exam Bootcamp',
          fr: 'Bootcamp complet telc / Goethe B1',
          de: 'Komplettes telc / Goethe B1 Prüfungstraining',
        },
        focus: {
          en: 'Timed Prüfung & Modelltest, partner negotiation & D-A-CH work culture.',
          fr: 'Examens blancs chronométrés, discussion en binôme et culture pro.',
          de: 'Prüfungssimulation unter Zeitdruck & Gesprächspartner.',
        },
        checkpoint: {
          en: 'Saturday Mock Exam: Pass-threshold 60%+ Verification',
          fr: 'Examen blanc du samedi : Validation seuil réussite 60 %+',
          de: 'Samstags-Modelltest: Bestehensgrenze 60 %+ prüfen',
        },
        skills: ['Prüfung', 'Modelltest', 'Landeskunde'],
      },
    ],
    writingTasks: [
      {
        id: 'b1-complaint',
        examTag: 'telc / Goethe B1 · ~80 words',
        minutes: 30,
        minWords: 70,
        title: {
          en: 'Task 1: Complaint email to an online store',
          fr: 'Tâche 1 : E-mail de réclamation (boutique en ligne)',
          de: 'Aufgabe 1: Reklamation (Online-Bestellung)',
        },
        prompt:
          'Sie haben vor zwei Wochen Kopfhörer bestellt. Sie funktionieren nicht richtig (schlechter Ton, Akku lädt nicht). Schreiben Sie an den Kundenservice: Beschreiben Sie das Problem, bitten Sie um Austausch oder Rückerstattung und nennen Sie eine Frist.',
        checklist: [
          'Formelle Anrede & Bestellbezug',
          'Klare Problembeschreibung',
          'Forderung (Umtausch oder Geld zurück) + Frist',
          'Mit freundlichen Grüßen',
        ],
        placeholder: 'Sehr geehrte Damen und Herren,\nvor zwei Wochen habe ich …',
      },
      {
        id: 'b1-forum',
        examTag: 'Goethe B1 Teil 2 · ~80 words',
        minutes: 25,
        minWords: 70,
        title: {
          en: 'Task 2: Forum opinion on working from home',
          fr: 'Tâche 2 : Avis sur un forum (télétravail)',
          de: 'Aufgabe 2: Forumsbeitrag „Homeoffice“',
        },
        prompt:
          'In einem Online-Forum diskutiert man über das Thema „Arbeit im Homeoffice“. Schreiben Sie Ihre Meinung: Nennen Sie Vorteile, mögliche Nachteile und Ihre persönliche Erfahrung oder Lösung.',
        checklist: [
          'Meinung klar formulieren (Meiner Meinung nach …)',
          'Pro- und Kontra-Argument mit Konnektoren',
          'Beispiele / eigene Erfahrung',
        ],
        placeholder: 'Das Thema Homeoffice finde ich sehr aktuell. Meiner Meinung nach …',
      },
    ],
  },
  B2: {
    subtitle: {
      en: 'Fluent Argumentation, University & Professional German',
      fr: 'Argumentation fluide, université et vie professionnelle',
      de: 'Flüssige Argumentation, Studium & Beruf',
    },
    duration: { en: '8 Weeks · 80 Hours', fr: '8 semaines · 80 heures', de: '8 Wochen · 80 Stunden' },
    schedule: {
      en: 'Online 4×2.5h / week or Intensive 5×3h + Saturday Mock Exam',
      fr: 'En ligne 4×2,5h / sem. ou Intensif 5×3h + examen blanc',
      de: 'Online 4×2,5 Std./Woche oder Intensiv 5×3 Std. + Samstagstest',
    },
    exams: ['telc Deutsch B2', 'Goethe-Zertifikat B2', 'ÖSD B2'],
    grammarTopicCount: 7,
    phases: [
      {
        weeks: 'W1 – W2',
        title: {
          en: 'Advanced Passive, Connectors & Academic Style',
          fr: 'Passif avancé, connecteurs et style soutenu',
          de: 'Passivformen, Konnektoren & Nominalstil',
        },
        focus: {
          en: 'All passive tenses, Konjunktiv I, zwar…aber / einerseits…andererseits.',
          fr: 'Tous les temps du passif, Konjunktiv I et doubles connecteurs.',
          de: 'Passiv in allen Zeiten, Konjunktiv I & zweiteilige Konnektoren.',
        },
        checkpoint: {
          en: 'Saturday Checkpoint: Grammar transformation + B2 vocabulary',
          fr: 'Bilan du samedi : Transformation grammaticale + vocabulaire B2',
          de: 'Samstagstest: Nominalisierung + B2-Wortschatz',
        },
        skills: ['Grammatik', 'Wortschatz'],
      },
      {
        weeks: 'W3 – W4',
        title: {
          en: 'Complex Reading, Listening & Sprachbausteine B2',
          fr: 'Lecture analytique, écoute et Sprachbausteine B2',
          de: 'Leseverstehen, Hörtexte & Sprachbausteine B2',
        },
        focus: {
          en: 'Editorial articles, nuanced radio interviews & B2 telc cloze gaps.',
          fr: 'Articles de fond, interviews nuancées et textes à trous B2.',
          de: 'Sachtexte, Interviews und anspruchsvolle Sprachbausteine.',
        },
        checkpoint: {
          en: 'Saturday Checkpoint: Full Lesen + Sprachbausteine B2 timed set',
          fr: 'Bilan du samedi : Épreuve chronométrée Lesen + Sprachbausteine',
          de: 'Samstagstest: Lesen + Sprachbausteine B2 auf Zeit',
        },
        skills: ['Lesen', 'Sprachbausteine', 'Hören'],
      },
      {
        weeks: 'W5 – W6',
        title: {
          en: 'Structured Essays, Reports & Debate Speaking',
          fr: 'Essais structurés, rapports et débat oral',
          de: 'Stellungnahmen, Beschwerden & Debatten',
        },
        focus: {
          en: '150-word B2 essays, formal complaints & moderated pro/contra discussions.',
          fr: 'Essais B2 de 150 mots, réclamations formelles et débats structurés.',
          de: '150-Wörter-Stellungnahme, formelle Schreiben & Diskussionen.',
        },
        checkpoint: {
          en: 'Saturday Checkpoint: Timed 40-min B2 Schreiben + AI scoring',
          fr: 'Bilan du samedi : Expression écrite B2 (40 min) + notation IA',
          de: 'Samstagstest: 40-Min.-Schreiben mit KI-Bewertung',
        },
        skills: ['Schreiben', 'Sprechen'],
      },
      {
        weeks: 'W7 – W8',
        title: {
          en: 'Full telc / Goethe B2 Simulation',
          fr: 'Simulation complète telc / Goethe B2',
          de: 'Komplette B2-Prüfungssimulation',
        },
        focus: {
          en: 'Exam strategies, modal assumptions (dürfte/muss) & full mock test.',
          fr: 'Stratégies d’examen, verbes de probabilité et test blanc.',
          de: 'Prüfungsstrategien, Vermutungen mit Modalverben & Modelltest.',
        },
        checkpoint: {
          en: 'Saturday Mock Exam: Official B2 Benchmark Simulation',
          fr: 'Examen blanc du samedi : Simulation officielle B2',
          de: 'Samstags-Modelltest: Komplette B2-Simulation',
        },
        skills: ['Prüfung', 'Modelltest', 'Landeskunde'],
      },
    ],
    writingTasks: [
      {
        id: 'b2-essay',
        examTag: 'Goethe B2 Teil 1 · ~150 words',
        minutes: 40,
        minWords: 120,
        title: {
          en: 'Task 1: Opinion Essay on AI & Digital Learning',
          fr: 'Tâche 1 : Essai argumenté sur le numérique',
          de: 'Aufgabe 1: Stellungnahme „Digitales Lernen & KI“',
        },
        prompt:
          'Verfassen Sie einen Forumsbeitrag (ca. 150 Wörter) zum Thema „Digitale Lernplattformen im Sprachunterricht“: Äußern Sie Ihre Meinung, nennen Sie Chancen und Risiken, und schlagen Sie einen sinnvollen Einsatz vor.',
        checklist: [
          'Klare Einleitung und eigene Position',
          'Konnektoren (einerseits/andererseits, dennoch, folglich)',
          'Differenzierte Argumentation mit Beispiel',
          'Schlüssiges Fazit',
        ],
        placeholder: 'Digitale Lernplattformen gewinnen zunehmend an Bedeutung. …',
      },
      {
        id: 'b2-work',
        examTag: 'telc B2 Schreiben · ~150 words',
        minutes: 35,
        minWords: 120,
        title: {
          en: 'Task 2: Formal application / inquiry for an internship',
          fr: 'Tâche 2 : Demande formelle de stage / poste',
          de: 'Aufgabe 2: Formelle Bewerbung / Anfrage',
        },
        prompt:
          'Sie haben ein Praktikumsangebot in einem internationalen Unternehmen gesehen. Schreiben Sie eine formelle E-Mail: Stellen Sie Ihre Qualifikationen vor, erklären Sie Ihre Motivation und bitten Sie um ein Gespräch.',
        checklist: [
          'Gehobenes formelles Register (Sie/Ihnen)',
          'Bezug auf die Ausschreibung & Qualifikationen',
          'Motivation und Gesprächswunsch',
        ],
        placeholder: 'Sehr geehrte Damen und Herren,\nmit großem Interesse habe ich …',
      },
    ],
  },
  C1: {
    subtitle: {
      en: 'Academic Precision, TestDaF & Hochschule Readiness',
      fr: 'Précision académique, TestDaF et études supérieures',
      de: 'Wissenschaftssprache, TestDaF & C1 Hochschule',
    },
    duration: { en: '8 Weeks · 88 Hours', fr: '8 semaines · 88 heures', de: '8 Wochen · 88 Stunden' },
    schedule: {
      en: 'Online 4×2.5h / week or Intensive 5×3h + Saturday Mock Exam',
      fr: 'En ligne 4×2,5h / sem. ou Intensif 5×3h + examen blanc',
      de: 'Online 4×2,5 Std./Woche oder Intensiv 5×3 Std. + Samstagstest',
    },
    exams: ['telc Deutsch C1 Hochschule', 'TestDaF', 'Goethe-Zertifikat C1'],
    grammarTopicCount: 7,
    phases: [
      {
        weeks: 'W1 – W2',
        title: {
          en: 'Extended Participles & Functional Verb Structures',
          fr: 'Participes étendus et locutions verbales',
          de: 'Partizipialattribute & Funktionsverbgefüge',
        },
        focus: {
          en: 'Linksattribute, in Betracht ziehen, passive alternatives & C1 academic lexis.',
          fr: 'Attributs participiaux, locutions figées et lexique universitaire.',
          de: 'Erweiterte Attribute, Funktionsverbgefüge & Passiversatzformen.',
        },
        checkpoint: {
          en: 'Saturday Checkpoint: Academic style rewrite + C1 vocabulary',
          fr: 'Bilan du samedi : Reformulation académique + lexique C1',
          de: 'Samstagstest: Umformung in Wissenschaftssprache',
        },
        skills: ['Grammatik', 'Wortschatz'],
      },
      {
        weeks: 'W3 – W4',
        title: {
          en: 'Genitive Prepositions, Modal Particles & Texts',
          fr: 'Prépositions du génitif, particules modales & textes',
          de: 'Gehobene Präpositionen, Modalpartikeln & Lesen',
        },
        focus: {
          en: 'angesichts/infolge, doch/ja/eben, scholarly texts & C1 Sprachbausteine.',
          fr: 'angesichts/infolge, particules modales et textes scientifiques.',
          de: 'Wissenschaftliche Lesetexte, Hörvorträge & Sprachbausteine C1.',
        },
        checkpoint: {
          en: 'Saturday Checkpoint: C1 Lesen + Sprachbausteine timing test',
          fr: 'Bilan du samedi : Lecture C1 + Sprachbausteine chronométré',
          de: 'Samstagstest: C1-Lesen + Sprachbausteine auf Zeit',
        },
        skills: ['Lesen', 'Sprachbausteine', 'Hören'],
      },
      {
        weeks: 'W5 – W6',
        title: {
          en: 'Academic Argumentation & Oral Defense',
          fr: 'Dissertation académique & soutenance orale',
          de: 'Wissenschaftliche Stellungnahme & Kolloquium',
        },
        focus: {
          en: '250-word structured essays, graph interpretation & C1 university debates.',
          fr: 'Essais structurés de 250 mots, analyse de données et débats C1.',
          de: 'Erörterung (250 Wörter), Grafikbeschreibung & C1-Diskussion.',
        },
        checkpoint: {
          en: 'Saturday Checkpoint: 60-min C1 Essay + AI Examiner Feedback',
          fr: 'Bilan du samedi : Dissertation C1 (60 min) + retour examinateur IA',
          de: 'Samstagstest: C1-Erörterung mit KI-Examiner-Feedback',
        },
        skills: ['Schreiben', 'Sprechen'],
      },
      {
        weeks: 'W7 – W8',
        title: {
          en: 'TestDaF / telc C1 Hochschule Mock Finals',
          fr: 'Simulation finale TestDaF / telc C1 Hochschule',
          de: 'TestDaF / telc C1 Hochschule Generalprobe',
        },
        focus: {
          en: 'Inversion conditionals, emphasis structures & complete C1 exam test.',
          fr: 'Conditionnelles inversées, mise en relief et examen blanc C1.',
          de: 'Uneingeleitete Konditionalsätze, Satzfokus & C1-Modelltest.',
        },
        checkpoint: {
          en: 'Saturday Mock Exam: Full University-Entrance C1 Simulation',
          fr: 'Examen blanc du samedi : Simulation complète C1 universitaire',
          de: 'Samstags-Modelltest: Komplette C1-Hochschulsimulation',
        },
        skills: ['Prüfung', 'Modelltest', 'Landeskunde'],
      },
    ],
    writingTasks: [
      {
        id: 'c1-academic',
        examTag: 'telc C1 Hochschule / TestDaF · ~220 words',
        minutes: 60,
        minWords: 170,
        title: {
          en: 'Task 1: Academic Essay on Remote Work & Urban Mobility',
          fr: 'Tâche 1 : Dissertation sur le télétravail et la mobilité',
          de: 'Aufgabe 1: Erörterung „Mobilitätswende & Arbeitswelt“',
        },
        prompt:
          'Nehmen Sie wissenschaftlich begründet Stellung (ca. 220 Wörter): „Führt zunehmende Digitalisierung langfristig zu nachhaltigerer Mobilität und besseren Arbeitsbedingungen?“ Wägen Sie Perspektiven ab und formulieren Sie ein differenziertes Fazit.',
        checklist: [
          'Funktionsverbgefüge / Nominalstil gezielt nutzen',
          'Kohärente Verknüpfung (angesichts, infolge, insofern als)',
          'Abgewogene Pro-/Kontra-Analyse + Fazit',
        ],
        placeholder: 'Angesichts der rasanten digitalen Transformation stellt sich die Frage, …',
      },
      {
        id: 'c1-critique',
        examTag: 'Goethe C1 Schreiben · ~200 words',
        minutes: 50,
        minWords: 160,
        title: {
          en: 'Task 2: Analytical comment on university internationalization',
          fr: 'Tâche 2 : Commentaire sur l’internationalisation universitaire',
          de: 'Aufgabe 2: Stellungnahme „Internationalisierung der Hochschulen“',
        },
        prompt:
          'Diskutieren Sie Chancen und Herausforderungen internationaler Studiengänge in Deutschland und beziehen Sie Stellung zur Rolle der deutschen Wissenschaftssprache.',
        checklist: [
          'Präzises C1-Vokabular & komplexe Syntax',
          'Passiversatzformen (lässt sich …, ist zu …)',
          'Klare These und begründete Schlussfolgerung',
        ],
        placeholder: 'Die Internationalisierung deutscher Hochschulen lässt sich …',
      },
    ],
  },
};

const UI_COPY: Record<
  AppLang,
  {
    roadmapEyebrow: string;
    roadmapTitle: (lvl: CefrLevel) => string;
    trackLabel: string;
    progressLabel: (done: number, total: number) => string;
    openSkill: string;
    quickActions: string;
    jumpGrammar: string;
    jumpSprach: string;
    jumpExam: string;
    schreibenEyebrow: string;
    schreibenTitle: (lvl: CefrLevel) => string;
    schreibenSub: string;
    timerStart: string;
    timerPause: string;
    timerReset: string;
    wordCount: (n: number, target: number) => string;
    checklistTitle: string;
    evalBtn: string;
    evalLoading: string;
    scoreLabel: (s: number) => string;
    strengthsLabel: string;
    improvementsLabel: string;
    rewriteLabel: string;
    examBarEyebrow: string;
    examBarSub: string;
  }
> = {
  en: {
    roadmapEyebrow: '8-WEEK STRUCTURED CURRICULUM · GEEK INSTITUT MODEL',
    roadmapTitle: (lvl) => `${lvl} Structured Learning Roadmap`,
    trackLabel: 'Official Exam Alignment:',
    progressLabel: (d, t) => `Core Grammar Progress: ${d} / ${t} topics mastered`,
    openSkill: 'Open module →',
    quickActions: 'Quick start this level:',
    jumpGrammar: '1. Grammatik',
    jumpSprach: '2. Sprachbausteine',
    jumpExam: '3. Mock Exam',
    schreibenEyebrow: 'TIMED DIGITAL EXAM SIMULATOR + AI CORRECTION',
    schreibenTitle: (lvl) => `${lvl} Schreiben Simulator`,
    schreibenSub:
      'Practice under official Goethe / telc exam timing, track your word count, and get instant CEFR-calibrated AI examiner feedback.',
    timerStart: 'Start timer',
    timerPause: 'Pause',
    timerReset: 'Reset',
    wordCount: (n, target) => `${n} words (target: ${target}+)`,
    checklistTitle: 'Exam criteria checklist',
    evalBtn: 'Check with AI Examiner',
    evalLoading: 'Evaluating your German text…',
    scoreLabel: (s) => `Estimated Score: ${s}%`,
    strengthsLabel: 'Strengths',
    improvementsLabel: 'Key Corrections & Tips',
    rewriteLabel: 'Natural German Version',
    examBarEyebrow: 'SATURDAY MOCK EXAM CHECKPOINT',
    examBarSub: 'Practice under real digital exam conditions (telc Digital · Goethe-Zertifikat · ÖSD).',
  },
  fr: {
    roadmapEyebrow: 'PARCOURS STRUCTURÉ EN 8 SEMAINES · MODÈLE GEEK INSTITUT',
    roadmapTitle: (lvl) => `Feuille de route structurée ${lvl}`,
    trackLabel: 'Alignement examens officiels :',
    progressLabel: (d, t) => `Grammaire clé : ${d} / ${t} notions maîtrisées`,
    openSkill: 'Ouvrir le module →',
    quickActions: 'Démarrer ce niveau :',
    jumpGrammar: '1. Grammaire',
    jumpSprach: '2. Sprachbausteine',
    jumpExam: '3. Examen blanc',
    schreibenEyebrow: 'SIMULATEUR D’EXAMEN CHRONOMÉTRÉ + CORRECTION IA',
    schreibenTitle: (lvl) => `Simulateur Schreiben ${lvl}`,
    schreibenSub:
      'Entraînez-vous avec le chronomètre officiel Goethe / telc, suivez votre nombre de mots et recevez un retour d’examinateur IA.',
    timerStart: 'Démarrer',
    timerPause: 'Pause',
    timerReset: 'Réinitialiser',
    wordCount: (n, target) => `${n} mots (objectif : ${target}+)`,
    checklistTitle: 'Critères d’évaluation',
    evalBtn: 'Corriger avec l’examinateur IA',
    evalLoading: 'Analyse de votre texte allemand…',
    scoreLabel: (s) => `Score estimé : ${s} %`,
    strengthsLabel: 'Points forts',
    improvementsLabel: 'Corrections & conseils clés',
    rewriteLabel: 'Version allemande naturelle',
    examBarEyebrow: 'BILAN EXAMEN BLANC DU SAMEDI',
    examBarSub: 'Entraînez-vous en conditions réelles d’examen numérique (telc Digital · Goethe · ÖSD).',
  },
  de: {
    roadmapEyebrow: '8-WOCHEN-LEHRPLAN · GEEK-INSTITUT-STRUKTUR',
    roadmapTitle: (lvl) => `Strukturierter ${lvl}-Lernplan`,
    trackLabel: 'Prüfungsausrichtung:',
    progressLabel: (d, t) => `Grammatik-Fortschritt: ${d} / ${t} Themen gelernt`,
    openSkill: 'Modul öffnen →',
    quickActions: 'Direkt starten:',
    jumpGrammar: '1. Grammatik',
    jumpSprach: '2. Sprachbausteine',
    jumpExam: '3. Prüfungstest',
    schreibenEyebrow: 'ZEIT-PRÜFUNGSSIMULATOR + KI-KORREKUR',
    schreibenTitle: (lvl) => `${lvl} Schreiben-Simulator`,
    schreibenSub:
      'Übe mit echtem Goethe-/telc-Zeitlimit, verfolge deine Wortanzahl und erhalte direktes CEFR-Feedback vom KI-Prüfer.',
    timerStart: 'Timer starten',
    timerPause: 'Pause',
    timerReset: 'Zurücksetzen',
    wordCount: (n, target) => `${n} Wörter (Ziel: ${target}+)`,
    checklistTitle: 'Prüfungskriterien',
    evalBtn: 'Mit KI-Prüfer korrigieren',
    evalLoading: 'Dein deutscher Text wird geprüft…',
    scoreLabel: (s) => `Geschätzte Punktzahl: ${s}%`,
    strengthsLabel: 'Stärken',
    improvementsLabel: 'Korrekturen & Tipps',
    rewriteLabel: 'Natürliche deutsche Version',
    examBarEyebrow: 'SAMSTAGS-MODELLTEST CHECKPOINT',
    examBarSub: 'Trainiere unter echten digitalen Prüfungsbedingungen (telc Digital · Goethe · ÖSD).',
  },
};

function countLearnedForLevel(level: CefrLevel, total: number): number {
  try {
    const raw = localStorage.getItem('dm_done');
    const parsed = raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    let count = 0;
    for (let i = 0; i < total; i++) {
      if (parsed[`${level}${i}`]) count++;
    }
    return count;
  } catch {
    return 0;
  }
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function StructuredLearnShell() {
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [level, setLevel] = useState<CefrLevel>(() => {
    const state = (window as Window & { __dmLevelState?: LevelEventDetail }).__dmLevelState;
    return normalizeLevel(state?.level);
  });
  const [skill, setSkill] = useState<string>(() => {
    const state = (window as Window & { __dmLevelState?: LevelEventDetail }).__dmLevelState;
    return state?.skill || 'Roadmap';
  });
  const [topicRefresh, setTopicRefresh] = useState(0);
  const [isAdmin, setIsAdmin] = useState<boolean>(() =>
    Boolean((window as Window & { __dmIsAdmin?: boolean }).__dmIsAdmin),
  );

  // Schreiben simulator state
  const [taskIdx, setTaskIdx] = useState(0);
  const [draft, setDraft] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [evalError, setEvalError] = useState('');
  const [evaluation, setEvaluation] = useState<SchreibenEvaluation | null>(null);

  // Exam timer state for Prüfung / Modelltest
  const [examSeconds, setExamSeconds] = useState(20 * 60);
  const [examTimerActive, setExamTimerActive] = useState(false);
  const [publishedModules, setPublishedModules] = useState<ExamLessonModuleRecord[]>([]);

  const blueprint = BLUEPRINTS[level];
  const copy = UI_COPY[lang];
  const activeTask = blueprint.writingTasks[taskIdx] ?? blueprint.writingTasks[0];

  useEffect(() => {
    const unsub = subscribeLangUpdates(() => setLang(getAppLang()));
    const unsubModules = subscribePublishedExamLessonModules(setPublishedModules);

    const onLevelChange = (e: Event) => {
      const detail = (e as CustomEvent<LevelEventDetail>).detail;
      const nextLv = normalizeLevel(detail?.level);
      const nextSk = detail?.skill || 'Roadmap';
      setLevel(nextLv);
      setSkill(nextSk);
      setTaskIdx(0);
      setEvaluation(null);
      setEvalError('');
      setTimerRunning(false);
      setSecondsLeft((BLUEPRINTS[nextLv].writingTasks[0]?.minutes ?? 25) * 60);
      setExamTimerActive(false);
      setExamSeconds(nextSk === 'Modelltest' ? 45 * 60 : 20 * 60);
    };

    const onTopicsSynced = () => setTopicRefresh((v) => v + 1);
    const onAdminStatus = (e: Event) => {
      const detail = (e as CustomEvent<{ isAdmin?: boolean }>).detail;
      setIsAdmin(Boolean(detail?.isAdmin));
    };

    window.addEventListener('dm-level-tab-changed', onLevelChange);
    window.addEventListener('dm-topics-synced', onTopicsSynced);
    window.addEventListener('dm-admin-status', onAdminStatus);
    return () => {
      unsub();
      unsubModules();
      window.removeEventListener('dm-level-tab-changed', onLevelChange);
      window.removeEventListener('dm-topics-synced', onTopicsSynced);
      window.removeEventListener('dm-admin-status', onAdminStatus);
    };
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    if (!examTimerActive) return;
    const id = window.setInterval(() => {
      setExamSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [examTimerActive]);

  const learnedCount = useMemo(
    () => countLearnedForLevel(level, blueprint.grammarTopicCount),
    [level, blueprint.grammarTopicCount, topicRefresh],
  );
  const progressPct = Math.round(
    (learnedCount / Math.max(1, blueprint.grammarTopicCount)) * 100,
  );

  const wordCount = useMemo(
    () => draft.trim().split(/\s+/).filter(Boolean).length,
    [draft],
  );

  const levelLessonModules = useMemo(
    () => publishedModules.filter((m) => m.cefrLevel === level),
    [publishedModules, level],
  );

  const b1OfficialAudio = useMemo(() => {
    if (level !== 'B1') return null;
    return getExamPaperEntry('goethe', 'B1').moduleMedia.hoeren.listeningPaper ?? null;
  }, [level]);

  const navigateSkill = (targetSkill: string) => {
    window.dispatchEvent(
      new CustomEvent('dm-navigate', {
        detail: { page: 'level', level, skill: targetSkill },
      }),
    );
  };

  const handleSelectTask = (idx: number) => {
    setTaskIdx(idx);
    const chosen = blueprint.writingTasks[idx];
    setSecondsLeft((chosen?.minutes ?? 25) * 60);
    setTimerRunning(false);
    setEvaluation(null);
    setEvalError('');
  };

  const handleEvaluateWriting = async () => {
    if (evaluating) return;
    const trimmed = draft.trim();
    if (trimmed.length < 10) {
      setEvalError(
        lang === 'fr'
          ? 'Écrivez au moins 10 caractères en allemand avant de corriger.'
          : lang === 'de'
            ? 'Bitte schreibe mindestens 10 Zeichen auf Deutsch.'
            : 'Please write at least 10 characters in German before checking.',
      );
      return;
    }
    setEvaluating(true);
    setEvalError('');
    try {
      const resp = await fetch('/api/schreiben/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          level,
          uiLang: lang,
          taskPrompt: activeTask.prompt,
          text: trimmed,
        }),
      });
      const data = (await resp.json()) as Partial<SchreibenEvaluation> & {
        error?: string;
      };
      if (!resp.ok || typeof data.summary !== 'string') {
        throw new Error(data.error || 'Could not evaluate writing right now.');
      }
      setEvaluation({
        scorePercent: typeof data.scorePercent === 'number' ? data.scorePercent : 75,
        summary: data.summary,
        strengths: Array.isArray(data.strengths) ? data.strengths : [],
        improvements: Array.isArray(data.improvements) ? data.improvements : [],
        correctedText: typeof data.correctedText === 'string' ? data.correctedText : '',
      });
      recordTodayLessonDelta(1);
      void syncCurrentProgressToCloud();
    } catch (err) {
      setEvalError(
        err instanceof Error ? err.message : 'Unable to evaluate right now.',
      );
    } finally {
      setEvaluating(false);
    }
  };

  if (skill === 'Roadmap') {
    return (
      <div className="space-y-4">
        <div className="rounded-[14px] border border-[var(--dm-line)] bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#0284C7] p-6 text-white shadow-[0_12px_30px_rgba(29,78,216,0.22)]">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <div className="eyebrow text-[#BAE6FD]">{copy.roadmapEyebrow}</div>
              <h2 className="serif mt-1.5 text-2xl font-bold text-white sm:text-3xl">
                {copy.roadmapTitle(level)}
              </h2>
              <p className="mt-1.5 text-sm text-[#F8FAFC]/90">{blueprint.subtitle[lang]}</p>

              <div className="mt-3.5 flex flex-wrap gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-[8px] border border-white/20 bg-white/10 px-2.5 py-1 font-semibold text-white">
                  <Calendar className="h-3.5 w-3.5 text-[#BAE6FD]" />
                  {blueprint.duration[lang]}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-[8px] border border-white/20 bg-white/10 px-2.5 py-1 font-semibold text-white">
                  <Clock className="h-3.5 w-3.5 text-[#BAE6FD]" />
                  {blueprint.schedule[lang]}
                </span>
              </div>
            </div>

            <div className="min-w-[210px] rounded-[10px] border border-white/20 bg-black/20 p-3.5">
              <div className="text-[11px] font-bold tracking-wider text-[#BAE6FD] uppercase">
                {copy.trackLabel}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {blueprint.exams.map((exam) => (
                  <span
                    key={exam}
                    className="rounded-[6px] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0F172A]"
                  >
                    {exam}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-xs font-semibold text-[#F8FAFC]">
              <span>{copy.progressLabel(learnedCount, blueprint.grammarTopicCount)}</span>
              <span className="font-display text-[#BAE6FD]">{progressPct}%</span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-[6px] bg-white/20">
              <div
                className="h-full rounded-[6px] bg-[#7DD3FC] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/15 pt-3.5 text-xs">
            <span className="font-semibold text-[#F8FAFC]">{copy.quickActions}</span>
            <button
              type="button"
              onClick={() => navigateSkill('Grammatik')}
              className="font-display rounded-[8px] bg-white px-3 py-1.5 font-semibold text-[#0F172A] transition hover:bg-[#EFF6FF]"
            >
              {copy.jumpGrammar}
            </button>
            <button
              type="button"
              onClick={() => navigateSkill('Sprachbausteine')}
              className="font-display rounded-[8px] border border-white/35 bg-white/15 px-3 py-1.5 font-semibold text-white transition hover:bg-white/25"
            >
              {copy.jumpSprach}
            </button>
            <button
              type="button"
              onClick={() => navigateSkill('Prüfung')}
              className="font-display rounded-[8px] border border-white/35 bg-transparent px-3 py-1.5 font-semibold text-white transition hover:bg-white/10"
            >
              {copy.jumpExam}
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {blueprint.phases.map((phase) => {
            const visiblePhaseSkills = phase.skills;
            return (
              <div
                key={phase.weeks}
                className="flex flex-col justify-between rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-[0_1px_0_rgba(28,26,23,0.05)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="eyebrow">{phase.weeks}</span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--dm-gold)]">
                      <Target className="h-3.5 w-3.5" />
                      {level}
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-base font-bold text-[var(--dm-ink)]">
                    {phase.title[lang]}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--dm-ink-soft)]">{phase.focus[lang]}</p>
                  <div className="mt-3 flex items-start gap-2 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-gold-soft)] px-3 py-2 text-xs font-medium text-[var(--dm-ink)]">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-[var(--dm-oxblood)]" />
                    <span>{phase.checkpoint[lang]}</span>
                  </div>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-[var(--dm-line)] pt-3">
                  {visiblePhaseSkills.map((targetSkill) => (
                    <button
                      key={targetSkill}
                      type="button"
                      onClick={() => navigateSkill(targetSkill)}
                      className="font-display inline-flex items-center gap-1 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-1 text-xs font-semibold text-[var(--dm-ink)] transition hover:border-[var(--dm-oxblood)] hover:text-[var(--dm-oxblood)]"
                    >
                      <BookOpen className="h-3 w-3" />
                      {targetSkill}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {levelLessonModules.length > 0 && (
          <div className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-[0_1px_0_rgba(28,26,23,0.05)] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--dm-oxblood)]">
              <Headphones className="h-4 w-4" aria-hidden="true" />
              <span>
                {lang === 'fr'
                  ? `Modules Audio & PDF · ${level} (${levelLessonModules.length})`
                  : lang === 'de'
                    ? `Audio- & PDF-Lernmodule · ${level} (${levelLessonModules.length})`
                    : `Audio & PDF Lesson Modules · ${level} (${levelLessonModules.length})`}
              </span>
            </div>
            <div className="space-y-3">
              {levelLessonModules.map((mod) => (
                <div
                  key={mod.id}
                  className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-display text-sm font-bold text-[var(--dm-ink)]">
                      {mod.title}
                    </div>
                    <span className="rounded-[6px] bg-[var(--dm-gold-soft)] px-2 py-0.5 text-[11px] font-bold uppercase text-[var(--dm-oxblood)]">
                      {mod.board} · {mod.skillModule}
                    </span>
                  </div>
                  {mod.description && (
                    <p className="text-xs text-[var(--dm-ink-soft)]">{mod.description}</p>
                  )}
                  {mod.audioUrl && (
                    <AudioPlayer
                      src={mod.audioUrl}
                      title={mod.audioTitle || mod.title}
                      subtitle={mod.durationLabel || undefined}
                      downloadUrl={mod.audioUrl}
                      compact
                    />
                  )}
                  {mod.pdfUrl && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-2 text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText className="h-4 w-4 shrink-0 text-[var(--dm-oxblood)]" />
                        <span className="font-semibold text-[var(--dm-ink)] truncate">
                          {mod.pdfTitle || mod.title}
                        </span>
                        {mod.pdfSizeLabel && (
                          <span className="text-[var(--dm-ink-soft)]">· {mod.pdfSizeLabel}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={mod.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-[var(--dm-oxblood)] hover:underline"
                        >
                          <span>{lang === 'fr' ? 'Ouvrir PDF' : 'Open PDF'}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                        <a
                          href={mod.pdfUrl}
                          download
                          aria-label={mod.pdfTitle || mod.title}
                          className="inline-flex items-center gap-1 text-[var(--dm-ink-soft)] hover:text-[var(--dm-oxblood)]"
                        >
                          <Download className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (skill === 'Schreiben') {
    return (
      <div className="mb-5 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-[0_1px_0_rgba(28,26,23,0.05)]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="eyebrow flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              {copy.schreibenEyebrow}
            </div>
            <h2 className="font-display mt-1 text-xl font-bold text-[var(--dm-ink)]">
              {copy.schreibenTitle(level)}
            </h2>
            <p className="mt-0.5 text-sm text-[var(--dm-ink-soft)]">{copy.schreibenSub}</p>
          </div>

          <div className="flex items-center gap-2 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2">
            <Clock className="h-4 w-4 text-[var(--dm-oxblood)]" />
            <span className="font-mono text-base font-bold text-[var(--dm-ink)]">
              {formatSeconds(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              className="rounded-[6px] bg-[var(--dm-oxblood)] p-1.5 text-white hover:bg-[var(--dm-oxblood-dark)] dark:text-[#0B1120]"
              title={timerRunning ? copy.timerPause : copy.timerStart}
            >
              {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(activeTask.minutes * 60);
              }}
              className="rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-1.5 text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]"
              title={copy.timerReset}
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {blueprint.writingTasks.map((task, i) => (
            <button
              key={task.id}
              type="button"
              onClick={() => handleSelectTask(i)}
              className={`font-display rounded-[8px] border px-3 py-2 text-left text-xs font-semibold transition ${
                i === taskIdx
                  ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white dark:text-[#0B1120]'
                  : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
              }`}
            >
              <div>{task.title[lang]}</div>
              <div
                className={`mt-0.5 text-[11px] font-medium ${
                  i === taskIdx ? 'opacity-85' : 'text-[var(--dm-ink-soft)]'
                }`}
              >
                {task.examTag} · {task.minutes} min
              </div>
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-gold-soft)] p-3.5 text-sm font-medium text-[var(--dm-ink)]">
              {activeTask.prompt}
            </div>
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={activeTask.placeholder}
              rows={7}
              className="mt-3 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-3 text-sm text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
            />
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
              <span
                className={`text-xs font-bold ${
                  wordCount >= activeTask.minWords
                    ? 'text-[var(--dm-forest)] dark:text-[#A6D3BF]'
                    : 'text-[var(--dm-ink-soft)]'
                }`}
              >
                {copy.wordCount(wordCount, activeTask.minWords)}
              </span>
              <button
                type="button"
                disabled={evaluating}
                onClick={handleEvaluateWriting}
                className="btn small disabled:opacity-60"
              >
                {evaluating ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <FileCheck2 className="h-4 w-4" />
                )}
                {evaluating ? copy.evalLoading : copy.evalBtn}
              </button>
            </div>
            {evalError ? (
              <div className="mt-2.5 rounded-[8px] border border-[var(--dm-oxblood)]/40 bg-[var(--dm-oxblood)]/10 px-3 py-2 text-xs font-semibold text-[var(--dm-oxblood)]">
                {evalError}
              </div>
            ) : null}
          </div>

          <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3.5">
            <div className="eyebrow">{copy.checklistTitle}</div>
            <ul className="mt-2.5 space-y-2 text-xs text-[var(--dm-ink-soft)]">
              {activeTask.checklist.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--dm-gold)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {evaluation ? (
          <div className="mt-4 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-forest-soft)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-sm font-bold text-[var(--dm-ink)]">
                {evaluation.summary}
              </span>
              <span className="rounded-[6px] bg-[var(--dm-oxblood)] px-3 py-1 text-xs font-bold text-white dark:text-[#0B1120]">
                {copy.scoreLabel(evaluation.scorePercent)}
              </span>
            </div>

            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {evaluation.strengths.length > 0 ? (
                <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-3">
                  <div className="text-xs font-bold text-[var(--dm-forest)] uppercase dark:text-[#A6D3BF]">
                    {copy.strengthsLabel}
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[var(--dm-ink)]">
                    {evaluation.strengths.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {evaluation.improvements.length > 0 ? (
                <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-3">
                  <div className="text-xs font-bold text-[var(--dm-oxblood)] uppercase">
                    {copy.improvementsLabel}
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[var(--dm-ink)]">
                    {evaluation.improvements.map((imp) => (
                      <li key={imp}>{imp}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <div className="mt-3 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-3">
              <div className="eyebrow">{copy.rewriteLabel}</div>
              <p className="mt-1 whitespace-pre-wrap text-sm text-[var(--dm-ink)]">
                {evaluation.correctedText}
              </p>
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  if (skill === 'Prüfung' || skill === 'Modelltest') {
    return (
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-gold-soft)] p-4">
        <div>
          <div className="eyebrow">
            {copy.examBarEyebrow} · {level}
          </div>
          <p className="mt-0.5 text-sm font-semibold text-[var(--dm-ink)]">{copy.examBarSub}</p>
        </div>
        <div className="flex items-center gap-2 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-2">
          <Clock className="h-4 w-4 text-[var(--dm-oxblood)]" />
          <span className="font-mono text-base font-bold text-[var(--dm-ink)]">
            {formatSeconds(examSeconds)}
          </span>
          <button
            type="button"
            onClick={() => setExamTimerActive((v) => !v)}
            className="rounded-[6px] bg-[var(--dm-oxblood)] p-1.5 text-white hover:bg-[var(--dm-oxblood-dark)] dark:text-[#0B1120]"
            title={examTimerActive ? copy.timerPause : copy.timerStart}
          >
            {examTimerActive ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setExamTimerActive(false);
              setExamSeconds(skill === 'Modelltest' ? 45 * 60 : 20 * 60);
            }}
            className="rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-1.5 text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]"
            title={copy.timerReset}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  }

  if (skill === 'Hören' && (levelLessonModules.length > 0 || b1OfficialAudio)) {
    const hoerenFirst = [
      ...levelLessonModules.filter((m) => m.skillModule === 'hoeren'),
      ...levelLessonModules.filter((m) => m.skillModule !== 'hoeren'),
    ];
    return (
      <div className="mb-5 rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-[0_1px_0_rgba(28,26,23,0.05)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="eyebrow flex items-center gap-1.5">
              <Headphones className="h-3.5 w-3.5" />
              {lang === 'fr'
                ? `COMPRÉHENSION ORALE · ${level}`
                : lang === 'de'
                  ? `HÖRVERSTEHEN · ${level}`
                  : `LISTENING PRACTICE · ${level}`}
            </div>
            <h2 className="font-display mt-1 text-lg font-bold text-[var(--dm-ink)]">
              {lang === 'fr'
                ? 'Lecteur audio & modules d’écoute'
                : lang === 'de'
                  ? 'Audio-Player & Hörmodule'
                  : 'Audio Player & Listening Modules'}
            </h2>
          </div>
        </div>

        {b1OfficialAudio && (
          <AudioPlayer
            src={b1OfficialAudio.audioUrl}
            title={b1OfficialAudio.audioTitle}
            subtitle={b1OfficialAudio.paperTitle}
            downloadUrl={b1OfficialAudio.audioUrl}
          />
        )}

        {hoerenFirst.map((mod) => (
          <div
            key={mod.id}
            className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-display text-sm font-bold text-[var(--dm-ink)]">
                {mod.title}
              </div>
              <span className="rounded-[6px] bg-[var(--dm-gold-soft)] px-2 py-0.5 text-[11px] font-bold uppercase text-[var(--dm-oxblood)]">
                {mod.board} · {mod.cefrLevel} · {mod.skillModule}
              </span>
            </div>
            {mod.description && (
              <p className="text-xs text-[var(--dm-ink-soft)]">{mod.description}</p>
            )}
            {mod.audioUrl && (
              <AudioPlayer
                src={mod.audioUrl}
                title={mod.audioTitle || mod.title}
                subtitle={mod.durationLabel || undefined}
                downloadUrl={mod.audioUrl}
              />
            )}
            {mod.pdfUrl && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-2 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="h-4 w-4 shrink-0 text-[var(--dm-oxblood)]" />
                  <span className="font-semibold text-[var(--dm-ink)] truncate">
                    {mod.pdfTitle || mod.title}
                  </span>
                  {mod.pdfSizeLabel && (
                    <span className="text-[var(--dm-ink-soft)]">· {mod.pdfSizeLabel}</span>
                  )}
                </div>
                <a
                  href={mod.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[var(--dm-oxblood)] hover:underline"
                >
                  <span>{lang === 'fr' ? 'Ouvrir PDF' : 'Open PDF'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  return null;
}

import {
  B2_CORE_VERBS,
  B2_FINAL_EXAM_QUESTIONS,
  B2_GRAMMAR_SECTIONS,
  B2_MODULES,
  B2_REDEMITTEL,
  B2_VOCAB_CATEGORIES,
  evaluateInternalBand,
} from './b2Curriculum';
import { PREMIUM_A1_DATA, PREMIUM_A2_DATA } from './premiumA1A2';
import { PREMIUM_B1_DATA, PREMIUM_C1_DATA } from './premiumB1C1';
import type { PremiumCourseLevelData, PremiumLevelCode } from './premiumTypes';

export const PREMIUM_LEVEL_ORDER: PremiumLevelCode[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

export const PREMIUM_B2_DATA: PremiumCourseLevelData = {
  level: 'B2',
  phaseCodes: ['B2.1', 'B2.2', 'EXAM'],
  phaseLabels: {
    fr: {
      ALL: 'Tous (20)',
      'B2.1': 'B2.1 · Modules 1–8',
      'B2.2': 'B2.2 · Modules 9–16',
      EXAM: 'Examen · Modules 17–20',
    },
    en: {
      ALL: 'All (20)',
      'B2.1': 'B2.1 · Modules 1–8',
      'B2.2': 'B2.2 · Modules 9–16',
      EXAM: 'Exam · Modules 17–20',
    },
    de: {
      ALL: 'Alle (20)',
      'B2.1': 'B2.1 · Module 1–8',
      'B2.2': 'B2.2 · Module 9–16',
      EXAM: 'Prüfung · Module 17–20',
    },
  },
  duration: {
    fr: 'Durée indicative : 16 à 24 semaines',
    en: 'Indicative pace: 16–24 weeks',
    de: 'Richtdauer: 16 bis 24 Wochen',
  },
  title: {
    fr: 'Cours Complet d’Allemand — Niveau B2',
    en: 'Complete German Course — Level B2',
    de: 'Kompletter Deutschkurs — Niveau B2',
  },
  subtitle: {
    fr: 'Programme structuré en 20 modules (B2.1, B2.2 et Préparation Examen) avec grammaire approfondie A–I, 25 thèmes lexicaux, écoute guidée et correction IA.',
    en: 'Structured 20-module curriculum (B2.1, B2.2 & Exam Prep) with deep grammar compendium A–I, 25 vocabulary themes, locked-transcript listening, and AI writing correction.',
    de: 'Strukturierter 20-Module-Kurs (B2.1, B2.2 & Prüfungsvorbereitung) mit vertiefter Grammatik A–I, 25 Wortschatzthemen, Hörtraining und KI-Schreibkorrektur.',
  },
  examDiffNote: {
    fr: 'Attention : Goethe-Zertifikat B2 (adultes) et telc Deutsch B2 ont des formats distincts. Les exercices « Gemeinsam etwas planen » relèvent de l’entraînement collaboratif général (ou type telc), et non d’une épreuve systématique du Goethe B2 adultes.',
    en: 'Important: Goethe-Zertifikat B2 (adults) and telc Deutsch B2 have separate formats. Collaborative planning ("Gemeinsam etwas planen") is general/telc-style practice and not a standard Goethe B2 adult speaking task.',
    de: 'Wichtig: Goethe-Zertifikat B2 (Erwachsene) und telc Deutsch B2 haben unterschiedliche Formate. „Gemeinsam etwas planen“ gehört zu allgemeinen/telc-nahen Übungen, nicht zum Standardformat Goethe B2 Erwachsene.',
  },
  examCards: [
    {
      badge: 'FORMAT OFFICIEL · GOETHE-ZERTIFIKAT B2 (ERWACHSENE)',
      title: 'Goethe-Zertifikat B2',
      bulletsFr: [
        'Module 17 · Lesen : 65 minutes · 5 parties (articles, commentaires, textes d’opinion, annonces, règlements).',
        'Module 18 · Hören : ~40 minutes · 4 parties (dialogues quotidiens, interview, table ronde, exposé).',
        'Module 19 · Schreiben : 75 minutes · 2 parties (contribution à un forum argumentée + message formel).',
        'Module 20 · Sprechen : ~15 minutes (paire) · 2 parties : Vortrag halten (exposé) + Diskussion führen (débat).',
      ],
      bulletsEn: [
        'Module 17 · Lesen: 65 minutes · 5 parts (articles, opinion pieces, commentary, ads, regulations).',
        'Module 18 · Hören: ~40 minutes · 4 parts (everyday dialogues, interview, panel discussion, lecture).',
        'Module 19 · Schreiben: 75 minutes · 2 parts (argumentative forum post + formal workplace message).',
        'Module 20 · Sprechen: ~15 minutes (pair) · 2 parts: Vortrag halten (talk) + Diskussion führen (debate).',
      ],
      bulletsDe: [
        'Modul 17 · Lesen: 65 Minuten · 5 Teile (Sachtexte, Kommentare, Anzeigen, Regeln).',
        'Modul 18 · Hören: ca. 40 Minuten · 4 Teile (Gespräche, Radio-Interview, Diskussion, Fachvortrag).',
        'Module 19 · Schreiben: 75 Minuten · 2 Teile (Forumsbeitrag + formelle berufliche Nachricht).',
        'Module 20 · Sprechen: ca. 15 Minuten (Paar) · 2 Teile: Vortrag halten + Diskussion führen.',
      ],
      quickModuleIds: [17, 18, 19, 20],
    },
    {
      badge: 'FORMAT DISTINCT · TELC DEUTSCH B2',
      title: 'telc Deutsch B2',
      bulletsFr: [
        'Leseverstehen + Sprachbausteine (90 min) : compréhension globale, détaillée, sélective et exercices à trous.',
        'Hörverstehen (~20 min) : compréhension globale, détaillée et informations ciblées.',
        'Schriftlicher Ausdruck (30 min) : lettre formelle (réclamation ou demande d’information structurée).',
        'Mündliche Prüfung (~15 min) : présentation brève, discussion sur un texte et Gemeinsam etwas planen.',
      ],
      bulletsEn: [
        'Reading + Sprachbausteine (90 min): global/detailed reading plus grammar and lexical cloze exercises.',
        'Listening (~20 min): global, detailed, and selective listening comprehension.',
        'Writing (30 min): formal letter (structured complaint or request for information).',
        'Speaking (~15 min): short presentation, text discussion, and Gemeinsam etwas planen.',
      ],
      bulletsDe: [
        'Leseverstehen + Sprachbausteine (90 Min.): Global-, Detail-, selektives Verstehen und Sprachbausteine.',
        'Hörverstehen (ca. 20 Min.): Global-, Detailverstehen und gezielte Einzelinformationen.',
        'Schriftlicher Ausdruck (30 Min.): formeller Brief (Beschwerde oder Informationsbitte).',
        'Mündliche Prüfung (ca. 15 Min.): Kurzpräsentation, Textdiskussion und Gemeinsam etwas planen.',
      ],
      quickModuleIds: [17, 18, 19, 20],
    },
  ],
  modules: B2_MODULES,
  grammarSections: B2_GRAMMAR_SECTIONS,
  vocabCategories: B2_VOCAB_CATEGORIES,
  redemittel: B2_REDEMITTEL,
  coreVerbs: B2_CORE_VERBS,
  finalExam: B2_FINAL_EXAM_QUESTIONS,
};

export const PREMIUM_CURRICULA: Record<PremiumLevelCode, PremiumCourseLevelData> = {
  A1: PREMIUM_A1_DATA,
  A2: PREMIUM_A2_DATA,
  B1: PREMIUM_B1_DATA,
  B2: PREMIUM_B2_DATA,
  C1: PREMIUM_C1_DATA,
};

export { evaluateInternalBand };

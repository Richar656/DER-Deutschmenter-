import type { PremiumCourseLevelData } from './premiumTypes';
import { A2_MODULES_1_TO_6 } from './premiumA2Modules1To6';
import { A2_MODULES_7_TO_12 } from './premiumA2Modules7To12';
import {
  A2_CORE_VERBS,
  A2_FINAL_EXAM,
  A2_GRAMMAR_SECTIONS,
  A2_REDEMITTEL,
  A2_VOCAB_CATEGORIES,
} from './premiumA2Exercises';

export const PREMIUM_A2_DATA: PremiumCourseLevelData = {
  level: 'A2',
  phaseCodes: ['A2.1', 'A2.2', 'EXAM'],
  phaseLabels: {
    fr: {
      ALL: 'Tous (12)',
      'A2.1': 'A2.1 · Modules 1–5',
      'A2.2': 'A2.2 · Modules 6–10',
      EXAM: 'Examen · Modules 11–12',
    },
    en: {
      ALL: 'All (12)',
      'A2.1': 'A2.1 · Modules 1–5',
      'A2.2': 'A2.2 · Modules 6–10',
      EXAM: 'Exam · Modules 11–12',
    },
    de: {
      ALL: 'Alle (12)',
      'A2.1': 'A2.1 · Module 1–5',
      'A2.2': 'A2.2 · Module 6–10',
      EXAM: 'Prüfung · Module 11–12',
    },
  },
  duration: {
    fr: 'Durée indicative : 12 modules (~75 à 90 h)',
    en: 'Indicative pace: 12 modules (~75–90 hours)',
    de: 'Richtdauer: 12 Module (ca. 75–90 Std.)',
  },
  title: {
    fr: 'Cours Complet Premium d’Allemand — Niveau A2 (Kamerun → DE/AT/CH)',
    en: 'Complete Premium German Course — Level A2 (Cameroon → DE/AT/CH)',
    de: 'Kompletter Premium-Deutschkurs — Niveau A2 (Kamerun → DE/AT/CH)',
  },
  subtitle: {
    fr: 'Programme Premium en 12 modules (A2.1, A2.2 & Examen) : 30 exercices avancés sur Perfekt, Datif et Wechselpräpositionen, subordonnées, conseils francophones, audio TTS, prononciation IPA et Landeskunde.',
    en: 'Premium 12-module A2 track (A2.1, A2.2 & Exam Prep) with 30 advanced drills on Perfekt, Dative, and Two-Way Prepositions, TTS scripts, IPA pronunciation, cultural notes, and exam simulations.',
    de: 'Kompletter Premium-Kurs A2 in 12 Modulen (A2.1, A2.2 & Prüfung): 30 Vertiefungsübungen zu Perfekt, Dativ & Wechselpräpositionen, Nebensätzen, Hörtexten, Aussprache (IPA) und Landeskunde.',
  },
  examDiffNote: {
    fr: 'Parcours interne DER Deutschmentor aligné sur le CECRL A2 (esprit Goethe-Zertifikat A2 & telc Deutsch A2). Les 3 Checkpoints (après M3, M6 et M9) et l’Examen Final valident vos acquis jusqu’au Certificat A2 (matériel d’entraînement distinct d’un diplôme officiel Goethe/telc/ÖSD).',
    en: 'Internal DER Deutschmentor practice track aligned with CEFR A2 (Goethe-Zertifikat A2 & telc Deutsch A2 spirit). Mandatory Checkpoints (after M3, M6, M9) and the Final Exam unlock your A2 Certificate (practice credential, distinct from official Goethe/telc/ÖSD diplomas).',
    de: 'Internes Training auf GER-Niveau A2 (Goethe-Zertifikat A2 & telc Deutsch A2). Pflicht-Checkpoints nach Modul 3, 6 & 9 sowie die Abschlussprüfung führen zum A2-Zertifikat (Übungsmaterial, keine offizielle Goethe-/telc-/ÖSD-Prüfung).',
  },
  examCards: [
    {
      badge: 'FORMAT OFFICIEL · GOETHE-ZERTIFIKAT A2',
      title: 'Goethe-Zertifikat A2',
      bulletsFr: [
        'Lesen (30 min) : articles courts, e-mails, programmes et petites annonces (synonymes clés).',
        'Hören (30 min) : annonces, messages vocaux, dialogues du quotidien et radio.',
        'Schreiben (30 min) : SMS (~20–30 mots) + e-mail semi-formel/formel (~30–40 mots) sur 3 points.',
        'Sprechen (~15 min) : questions personnelles, thème du quotidien et planifier ensemble (Teil 3).',
      ],
      bulletsEn: [
        'Reading (30 min): short articles, emails, schedules, and classified ads.',
        'Listening (30 min): public announcements, voicemails, daily dialogs, and radio.',
        'Writing (30 min): personal SMS (~25 words) + semi-formal email (~35 words) covering 3 prompts.',
        'Speaking (~15 min): Q&A cards, short personal topic, and collaborative planning.',
      ],
      bulletsDe: [
        'Lesen (30 Min.): kurze Artikel, E-Mails, Programme und Anzeigen.',
        'Hören (30 Min.): Durchsagen, Telefonansagen, Alltagsgespräche und Radio.',
        'Schreiben (30 Min.): SMS + halbformelle/formelle E-Mail zu 3 Leitpunkten.',
        'Sprechen (ca. 15 Min.): Fragen beantworten, über sich erzählen und gemeinsam etwas planen.',
      ],
      quickModuleIds: [11, 12],
    },
    {
      badge: 'PARCOURS TELC & VERROUILLAGE PROGRESSIF A2',
      title: 'telc Deutsch A2 & Checkpoints M3 · M6 · M9',
      bulletsFr: [
        'telc A2 : Hörverstehen (20 min), Leseverstehen (30 min), Schriftlicher Ausdruck (20 min), Mündlich (~15 min).',
        'Module N+1 débloqué après complétion des leçons et ≥ 70 % au Modultest.',
        '3 Checkpoints obligatoires (M3 Perfekt/Datif, M6 Wechselpräpositionen/Travail, M9 Indirekt/Culture).',
        '30 exercices de grammaire avancée ciblés (Sections A Perfekt, B Datif, C Wechselpräpositionen).',
      ],
      bulletsEn: [
        'telc A2: Listening (20 min), Reading (30 min), Writing (20 min), Speaking (~15 min).',
        'Module N+1 unlocks after all lessons and ≥ 70% on Modultest.',
        '3 mandatory Checkpoint Exams (after M3, M6, and M9) + 15-question Final Exam.',
        '30 targeted advanced grammar drills across Perfekt (A), Dative (B), and Two-Way Prepositions (C).',
      ],
      bulletsDe: [
        'telc A2: Hörverstehen (20 Min.), Leseverstehen (30 Min.), Schreiben (20 Min.), Mündlich (15 Min.).',
        'Modul N+1 öffnet nach Abschluss der Lektionen und ≥ 70 % im Modultest.',
        '3 Pflicht-Checkpoints (nach Modul 3, 6 & 9) + 15-teilige Abschlussprüfung.',
        '30 gezielte Vertiefungsübungen zu Perfekt (A), Dativ (B) und Wechselpräpositionen (C).',
      ],
      quickModuleIds: [3, 6, 9, 12],
    },
  ],
  modules: [...A2_MODULES_1_TO_6, ...A2_MODULES_7_TO_12],
  grammarSections: A2_GRAMMAR_SECTIONS,
  vocabCategories: A2_VOCAB_CATEGORIES,
  redemittel: A2_REDEMITTEL,
  coreVerbs: A2_CORE_VERBS,
  finalExam: A2_FINAL_EXAM,
};

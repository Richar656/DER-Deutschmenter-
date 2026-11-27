export type PremiumLevelCode = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type PremiumPhaseCode = 'PHASE1' | 'PHASE2' | 'EXAM';

export interface PremiumQuestion {
  prompt: string;
  options: string[];
  answerIndex: number;
  explanationFr: string;
  explanationEn: string;
}

export interface PremiumExample {
  de: string;
  fr: string;
  en: string;
}

export interface PremiumModule {
  id: number;
  code: string; // e.g. a1p_m1, a2p_m1, b1p_m1, b2p_m1, c1p_m1 (max 16 chars)
  phase: string; // e.g. 'A1.1', 'A1.2', 'EXAM', 'B2.1', ...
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
  examples: PremiumExample[];
  keyVocab: Array<{ de: string; fr: string; en: string }>;
  readingTitle: string;
  readingText: string;
  readingQuestion: PremiumQuestion;
  listeningPrompt: string;
  listeningTranslationFr: string;
  listeningQuestion: PremiumQuestion;
  writingTaskPrompt: string;
  speakingPrompt: string;
  moduleQuiz: PremiumQuestion[];
  duration?: string;
  objectivesList?: string[];
  grammarDeepDive?: Array<{
    title: string;
    ruleFr: string;
    ruleEn: string;
    achtung: string;
    memoryTrick: string;
    examples: string[];
  }>;
  extraLessons?: Array<{
    title: string;
    text: string;
    ttsScript: string;
    questions: Array<{ q: string; a: string }>;
  }>;
  extraListening?: Array<{
    title: string;
    script: string;
    questions: Array<{ q: string; a: string }>;
  }>;
  speakingRoleplay?: {
    title: string;
    prompt: string;
    phrases: string[];
    modelAnswer: string;
  };
  writingModel?: {
    format: string;
    prompt: string;
    modelAnswer: string;
    checklist: string[];
  };
  pronunciation?: {
    topic: string;
    tipFr: string;
    tipEn: string;
    words: string[];
  };
  landeskunde?: {
    title: string;
    text: string;
  };
}

export interface PremiumGrammarPoint {
  name: string;
  structure: string;
  usageFr: string;
  usageEn: string;
  example: string;
}

export interface PremiumGrammarSection {
  id: string;
  code: string;
  titleDe: string;
  titleFr: string;
  titleEn: string;
  summaryFr: string;
  summaryEn: string;
  points: PremiumGrammarPoint[];
  exercises?: PremiumQuestion[];
}

export interface PremiumVocabCategory {
  id: number;
  nameDe: string;
  nameFr: string;
  nameEn: string;
  words: Array<{ de: string; fr: string; en: string; example: string }>;
}

export interface PremiumRedemittelGroup {
  id: string;
  titleFr: string;
  titleEn: string;
  titleDe: string;
  phrases: Array<{ de: string; fr: string; en: string }>;
}

export interface PremiumVerbEntry {
  de: string;
  fr: string;
  en: string;
  example: string;
}

export interface PremiumExamCard {
  badge: string;
  title: string;
  bulletsFr: string[];
  bulletsEn: string[];
  bulletsDe: string[];
  quickModuleIds: number[];
}

export interface PremiumCourseLevelData {
  level: PremiumLevelCode;
  phaseCodes: [string, string, 'EXAM'];
  phaseLabels: {
    fr: Record<string, string>;
    en: Record<string, string>;
    de: Record<string, string>;
  };
  duration: { fr: string; en: string; de: string };
  title: { fr: string; en: string; de: string };
  subtitle: { fr: string; en: string; de: string };
  examDiffNote: { fr: string; en: string; de: string };
  examCards: [PremiumExamCard, PremiumExamCard];
  modules: PremiumModule[];
  grammarSections: PremiumGrammarSection[];
  vocabCategories: PremiumVocabCategory[];
  redemittel: PremiumRedemittelGroup[];
  coreVerbs: PremiumVerbEntry[];
  finalExam: PremiumQuestion[];
}

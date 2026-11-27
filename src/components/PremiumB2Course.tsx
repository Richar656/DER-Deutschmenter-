import { sendEmailVerification } from 'firebase/auth';
import { useEffect, useMemo, useState } from 'react';
import { getCheckpointsAfterModules, getLevelExams } from '../data/checkpointExams';
import { getExamPaperEntry } from '../data/examPastPapers';
import {
  PREMIUM_CURRICULA,
  PREMIUM_LEVEL_ORDER,
  evaluateInternalBand,
} from '../data/premiumCurricula';
import {
  getGrammarExerciseExplanation,
  getGrammarPointUsage,
  getGrammarSectionSummary,
  getGrammarSectionTitle,
  getModuleExplanation,
  getQuestionExplanation,
} from '../data/premiumGrammarI18n';
import type { PremiumLevelCode, PremiumModule } from '../data/premiumTypes';
import {
  type CertificateRecord,
  type CourseSettingsRecord,
  DEFAULT_COURSE_SETTINGS,
  type ExamLessonModuleRecord,
  type ExamSubmissionRecord,
  MTN_PAYMENT_DETAILS,
  type PaymentMethodType,
  STRIPE_PAYMENT_DETAILS,
  type UserModuleProgressRecord,
  createPremiumBooking,
  getLevelPriceFromSettings,
  saveModuleProgress,
  submitBookingPaymentRef,
  subscribeCourseSettings,
  subscribeOwnCertificates,
  subscribeOwnExamSubmissions,
  subscribeOwnModuleProgress,
  subscribePublishedExamLessonModules,
  syncUserActivitySummary,
} from '../lib/firestoreSync';
import { type AppLang, getAppLang, subscribeLangUpdates } from '../lib/progressStore';
import { AudioPlayer } from './AudioPlayer';
import {
  openSignInModal,
  refreshVerifiedAuthState,
  useFirebaseAuthSync,
} from './AuthPanel';
import { ExamCheckpointRunner } from './ExamCheckpointRunner';
import { LevelCertificate } from './LevelCertificate';
import {
  Download,
  ExternalLink,
  FileText,
  Headphones,
  Loader2,
  Pause,
  Play,
  Square,
  Users,
  Volume2,
} from 'lucide-react';
import {
  hasDialogueSpeakers,
  isClipActive,
  useGermanAudioState,
} from '../lib/germanAudio';
import { StudentProgressPath } from './StudentProgressPath';

type PremiumTab = 'modules' | 'progress' | 'grammar' | 'vocab' | 'exams' | 'final';
type ModuleSkillTab = 'overview' | 'reading' | 'listening' | 'talking' | 'writing' | 'quiz';
type VocabSubTab = 'dictionary' | 'flashcards' | 'redemittel' | 'verbs';

interface SchreibenEvalResult {
  scorePercent: number;
  summary: string;
  strengths: string[];
  improvements: string[];
  correctedText: string;
}

const TOPICS_STORAGE_KEY = 'dm_done';

function formatFcfa(amount: number): string {
  return `${amount.toLocaleString('fr-FR')} FCFA`;
}

function finalScoreStorageKey(level: PremiumLevelCode): string {
  return `dm_${level.toLowerCase()}_final_score`;
}

function readFinalScore(level: PremiumLevelCode): number | null {
  try {
    const raw = localStorage.getItem(finalScoreStorageKey(level));
    if (!raw) return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

function parseHashRequestedModule(): { level?: PremiumLevelCode; moduleId?: number } {
  try {
    const hash = window.location.hash || '';
    const modMatch = /^#learn-(a1|a2|b1|b2|c1)(?:-m(\d+))?/i.exec(hash);
    if (modMatch) {
      return {
        level: modMatch[1].toUpperCase() as PremiumLevelCode,
        moduleId: modMatch[2] ? Math.max(1, Number(modMatch[2])) : undefined,
      };
    }
    const premMatch = /^#premium-(a1|a2|b1|b2|c1)$/i.exec(hash);
    if (premMatch) {
      return {
        level: premMatch[1].toUpperCase() as PremiumLevelCode,
      };
    }
  } catch {
    // ignore
  }
  return {};
}

function consumePendingPremiumLevel(): PremiumLevelCode {
  try {
    const win = window as Window & { __dmPendingPremiumLevel?: string };
    const candidate = win.__dmPendingPremiumLevel as PremiumLevelCode | undefined;
    if (candidate && PREMIUM_LEVEL_ORDER.includes(candidate)) {
      delete win.__dmPendingPremiumLevel;
      return candidate;
    }
  } catch {
    // Ignore window access errors
  }
  const parsed = parseHashRequestedModule();
  if (parsed.level && PREMIUM_LEVEL_ORDER.includes(parsed.level)) {
    return parsed.level;
  }
  return 'A1';
}

interface UiCopy {
  badgePrefix: string;
  progressLabel: (done: number, total: number) => string;
  roadmapNote: (level: PremiumLevelCode, total: number) => string;
  tabs: (data: (typeof PREMIUM_CURRICULA)[PremiumLevelCode]) => Record<PremiumTab, string>;
  phaseAll: (total: number) => string;
  chapters: string;
  objectives: string;
  explanation: string;
  grammarRule: string;
  examples: string;
  vocabKey: string;
  reading: string;
  listening: string;
  listeningLock: string;
  listeningRevealBtn: string;
  listenPlay: string;
  checkAnswer: string;
  correct: string;
  tryAgain: string;
  moduleQuiz: string;
  submitQuiz: string;
  writingTitle: string;
  writingDisclaimer: string;
  writingPlaceholder: (level: PremiumLevelCode) => string;
  evaluateAi: (level: PremiumLevelCode) => string;
  evaluatingAi: string;
  speakingTitle: (level: PremiumLevelCode) => string;
  openPartner: (level: PremiumLevelCode) => string;
  markDone: string;
  markedDone: string;
  vocabSubTabs: (themesCount: number, verbsCount: number, groupsCount: number) => Record<VocabSubTab, string>;
  searchPlaceholder: string;
  allThemes: (count: number) => string;
  flipHint: string;
  prevCard: string;
  nextCard: string;
  shuffle: string;
  finalTitle: (level: PremiumLevelCode) => string;
  finalDesc: (level: PremiumLevelCode) => string;
  gradeExam: string;
  resetExam: string;
  certTitle: (level: PremiumLevelCode) => string;
  certSubtitle: (level: PremiumLevelCode, phases: [string, string, 'EXAM']) => string;
  certDisclaimer: (level: PremiumLevelCode) => string;
  rubricCriteria: (level: PremiumLevelCode) => string[];
}

const UI_COPY: Record<AppLang, UiCopy> = {
  fr: {
    badgePrefix: 'DER DEUTSCHMENTOR · PREMIUM',
    progressLabel: (d, t) => `${d} / ${t} modules terminés (${Math.round((d / Math.max(1, t)) * 100)} %)`,
    roadmapNote: (lv, total) => `Programme actif ${lv} (${total} modules) · Parcours complet A1 à C1 disponible`,
    tabs: (d) => ({
      modules: `1. Modules (${d.phaseCodes[0]} · ${d.phaseCodes[1]})`,
      progress: '2. Mon parcours & Notes',
      grammar: `3. Grammaire (${d.grammarSections[0]?.code ?? 'A'}–${d.grammarSections[d.grammarSections.length - 1]?.code ?? 'G'})`,
      vocab: '4. Vocabulaire & Verbes',
      exams: `5. Checkpoints & Formats`,
      final: '6. Examen Final & Certificat',
    }),
    phaseAll: (t) => `Tous (${t})`,
    chapters: 'Chapitres du module',
    objectives: 'Objectifs d’apprentissage (Lernziele)',
    explanation: 'Explication pédagogique & grammaire',
    grammarRule: 'Structure grammaticale clé',
    examples: 'Exemples en contexte (avec audio)',
    vocabKey: 'Vocabulaire clé du module',
    reading: 'Compréhension écrite (Leseverstehen)',
    listening: 'Compréhension orale (Hörverstehen)',
    listeningLock:
      'La transcription allemande et la traduction restent masquées jusqu’à ce que vous soumettiez votre réponse pour développer votre écoute réelle.',
    listeningRevealBtn: 'Afficher la transcription et la traduction',
    listenPlay: 'Écouter l’audio',
    checkAnswer: 'Vérifier la réponse',
    correct: 'Exact !',
    tryAgain: 'Pas tout à fait — réécoutez ou relisez l’indice ci-dessous.',
    moduleQuiz: 'Modultest (Évaluation rapide)',
    submitQuiz: 'Corriger le Modultest',
    writingTitle: 'Schreiben & Grille interne (100 pts)',
    writingDisclaimer:
      'Grille pédagogique interne DER Deutschmentor (4 × 25 pts = 100 pts) — distincte du barème officiel du Goethe-Institut.',
    writingPlaceholder: (lv) =>
      `Rédigez votre réponse structurée niveau ${lv} en allemand ici (min. 10 caractères pour l’évaluation IA)...`,
    evaluateAi: (lv) => `Corriger avec l’Examinateur IA ${lv}`,
    evaluatingAi: 'Évaluation IA en cours...',
    speakingTitle: (lv) => `Sprechen & Gesprächspartner ${lv}`,
    openPartner: (lv) => `Ouvrir Gesprächspartner ${lv} →`,
    markDone: 'Marquer ce module comme terminé',
    markedDone: 'Module terminé ✓',
    vocabSubTabs: (themes, verbs, groups) => ({
      dictionary: `Dictionnaire (${themes} thèmes)`,
      flashcards: 'Cartes mémoire (Flashcards)',
      redemittel: `Redemittel (${groups} fonctions)`,
      verbs: `${verbs} Verbes essentiels`,
    }),
    searchPlaceholder: 'Rechercher un mot allemand, français ou anglais...',
    allThemes: (count) => `Tous les thèmes (${count})`,
    flipHint: 'Cliquez sur la carte pour voir la traduction et l’exemple',
    prevCard: '← Précédente',
    nextCard: 'Suivante →',
    shuffle: 'Mélanger',
    finalTitle: (lv) => `Abschlusstest ${lv} — Évaluation finale du cours`,
    finalDesc: (lv) =>
      `Testez votre maîtrise globale de la grammaire ${lv}, du lexique, des Redemittel et des formats d’examen selon les seuils internes DER Deutschmentor.`,
    gradeExam: 'Corriger l’Abschlusstest',
    resetExam: 'Recommencer le test',
    certTitle: (lv) => `Certificat interne de progression — Niveau ${lv}`,
    certSubtitle: (lv, ph) => `DER Deutschmentor · Programme structuré ${ph[0]} + ${ph[1]} + Examen (${lv})`,
    certDisclaimer: (lv) =>
      `Attestation pédagogique interne de progression sur DER Deutschmentor. Ce document ne remplace pas un diplôme officiel Goethe-Zertifikat ${lv} ou telc Deutsch ${lv}.`,
    rubricCriteria: (lv) => [
      'Contenu et respect de la consigne (Aufgabenbewältigung) — / 25 pts',
      'Cohérence, connecteurs et structure — / 25 pts',
      `Richesse et précision du vocabulaire ${lv} — / 25 pts`,
      'Correction grammaticale et registre — / 25 pts',
    ],
  },
  en: {
    badgePrefix: 'DER DEUTSCHMENTOR · PREMIUM',
    progressLabel: (d, t) => `${d} / ${t} modules completed (${Math.round((d / Math.max(1, t)) * 100)}%)`,
    roadmapNote: (lv, total) => `Active track ${lv} (${total} modules) · Complete A1–C1 suite unlocked`,
    tabs: (d) => ({
      modules: `1. Modules (${d.phaseCodes[0]} · ${d.phaseCodes[1]})`,
      progress: '2. Progress & History',
      grammar: `3. Grammar (${d.grammarSections[0]?.code ?? 'A'}–${d.grammarSections[d.grammarSections.length - 1]?.code ?? 'G'})`,
      vocab: '4. Vocabulary & Verbs',
      exams: `5. Checkpoints & Formats`,
      final: '6. Final Exam & Certificate',
    }),
    phaseAll: (t) => `All (${t})`,
    chapters: 'Module chapters',
    objectives: 'Learning objectives (Lernziele)',
    explanation: 'Pedagogical & Grammar Explanation',
    grammarRule: 'Core grammar pattern',
    examples: 'Contextual examples (with audio)',
    vocabKey: 'Key module vocabulary',
    reading: 'Reading comprehension (Leseverstehen)',
    listening: 'Listening comprehension (Hörverstehen)',
    listeningLock:
      'German transcript and translation remain hidden until you submit an answer so you practice real listening first.',
    listeningRevealBtn: 'Reveal transcript & translation',
    listenPlay: 'Play audio',
    checkAnswer: 'Check answer',
    correct: 'Correct!',
    tryAgain: 'Not quite — replay the audio or check the explanation.',
    moduleQuiz: 'Module Quiz',
    submitQuiz: 'Grade Module Quiz',
    writingTitle: 'Schreiben & Internal Rubric (100 pts)',
    writingDisclaimer:
      'Internal DER Deutschmentor rubric (4 × 25 pts = 100 pts) — distinct from official Goethe-Institut pass thresholds.',
    writingPlaceholder: (lv) =>
      `Write your structured ${lv} German response here (min. 10 chars for AI grading)...`,
    evaluateAi: (lv) => `Evaluate with AI ${lv} Examiner`,
    evaluatingAi: 'Evaluating with AI...',
    speakingTitle: (lv) => `Sprechen & Gesprächspartner ${lv}`,
    openPartner: (lv) => `Open ${lv} Speaking Partner →`,
    markDone: 'Mark module as completed',
    markedDone: 'Module completed ✓',
    vocabSubTabs: (themes, verbs, groups) => ({
      dictionary: `Dictionary (${themes} themes)`,
      flashcards: 'Flashcards',
      redemittel: `Redemittel (${groups} functions)`,
      verbs: `${verbs} Core Verbs`,
    }),
    searchPlaceholder: 'Search German, French, or English terms...',
    allThemes: (count) => `All ${count} themes`,
    flipHint: 'Click card to reveal translation & German example',
    prevCard: '← Previous',
    nextCard: 'Next →',
    shuffle: 'Shuffle',
    finalTitle: (lv) => `Abschlusstest ${lv} — Final Course Evaluation`,
    finalDesc: (lv) =>
      `Assess your overall mastery of ${lv} grammar, core vocabulary, Redemittel, and exam format under internal DER Deutschmentor scoring bands.`,
    gradeExam: 'Grade Final Test',
    resetExam: 'Retake Test',
    certTitle: (lv) => `Internal ${lv} Progression Certificate`,
    certSubtitle: (lv, ph) => `DER Deutschmentor · Structured ${ph[0]} + ${ph[1]} + Exam Track (${lv})`,
    certDisclaimer: (lv) =>
      `Internal DER Deutschmentor completion record. This is not an official Goethe-Zertifikat ${lv} or telc Deutsch ${lv} diploma.`,
    rubricCriteria: (lv) => [
      'Content & task fulfillment (Aufgabenbewältigung) — / 25 pts',
      'Coherence, connectors & structure — / 25 pts',
      `${lv} lexical range & precision — / 25 pts`,
      'Grammar accuracy & register — / 25 pts',
    ],
  },
  de: {
    badgePrefix: 'DER DEUTSCHMENTOR · PREMIUM',
    progressLabel: (d, t) => `${d} / ${t} Module abgeschlossen (${Math.round((d / Math.max(1, t)) * 100)} %)`,
    roadmapNote: (lv, total) => `Aktiver Kurs ${lv} (${total} Module) · Gesamtes A1–C1-Programm verfügbar`,
    tabs: (d) => ({
      modules: `1. Module (${d.phaseCodes[0]} · ${d.phaseCodes[1]})`,
      progress: '2. Lernpfad & Verlauf',
      grammar: `3. Grammatik (${d.grammarSections[0]?.code ?? 'A'}–${d.grammarSections[d.grammarSections.length - 1]?.code ?? 'G'})`,
      vocab: '4. Wortschatz & Verben',
      exams: `5. Checkpoints & Formate`,
      final: '6. Abschlussprüfung & Zertifikat',
    }),
    phaseAll: (t) => `Alle (${t})`,
    chapters: 'Modulthemen & Kapitel',
    objectives: 'Lernziele',
    explanation: 'Pädagogische & Grammatikerklärung',
    grammarRule: 'Zentrale Grammatikstruktur',
    examples: 'Beispiele im Kontext (mit Audio)',
    vocabKey: 'Schlüsselwortschatz des Moduls',
    reading: 'Leseverstehen',
    listening: 'Hörverstehen',
    listeningLock:
      'Transkript und Übersetzung bleiben verborgen, bis du deine Antwort geprüft hast – für echtes Hörtraining.',
    listeningRevealBtn: 'Transkript & Übersetzung einblenden',
    listenPlay: 'Audio abspielen',
    checkAnswer: 'Antwort prüfen',
    correct: 'Richtig!',
    tryAgain: 'Noch nicht ganz – höre noch einmal zu und prüfe die Erklärung.',
    moduleQuiz: 'Modultest',
    submitQuiz: 'Modultest auswerten',
    writingTitle: 'Schreiben & Interne Bewertung (100 Pkt.)',
    writingDisclaimer:
      'Internes Bewertungsraster von DER Deutschmentor (4 × 25 Pkt. = 100 Pkt.) – unabhängig von offiziellen Goethe-Bestehensgrenzen.',
    writingPlaceholder: (lv) =>
      `Schreibe deinen strukturierten ${lv}-Text hier (mind. 10 Zeichen für KI-Feedback)...`,
    evaluateAi: (lv) => `Vom KI-${lv}-Prüfer korrigieren lassen`,
    evaluatingAi: 'KI bewertet gerade...',
    speakingTitle: (lv) => `Sprechen & Gesprächspartner ${lv}`,
    openPartner: (lv) => `Gesprächspartner ${lv} öffnen →`,
    markDone: 'Modul als abgeschlossen markieren',
    markedDone: 'Modul abgeschlossen ✓',
    vocabSubTabs: (themes, verbs, groups) => ({
      dictionary: `Wörterbuch (${themes} Themen)`,
      flashcards: 'Lernkarten (Flashcards)',
      redemittel: `Redemittel (${groups} Funktionen)`,
      verbs: `${verbs} Kernverben`,
    }),
    searchPlaceholder: 'Deutsches, französisches oder englisches Wort suchen...',
    allThemes: (count) => `Alle ${count} Themen`,
    flipHint: 'Karte anklicken, um Übersetzung und Beispiel anzuzeigen',
    prevCard: '← Zurück',
    nextCard: 'Weiter →',
    shuffle: 'Mischen',
    finalTitle: (lv) => `Abschlusstest ${lv} — Gesamtauswertung`,
    finalDesc: (lv) =>
      `Überprüfe deine Beherrschung von ${lv}-Grammatik, Kernwortschatz, Redemitteln und Prüfungsformat nach dem internen Punktesystem.`,
    gradeExam: 'Abschlusstest auswerten',
    resetExam: 'Test neu starten',
    certTitle: (lv) => `Internes ${lv}-Fortschrittszertifikat`,
    certSubtitle: (lv, ph) => `DER Deutschmentor · Komplettkurs ${ph[0]} + ${ph[1]} + Prüfung (${lv})`,
    certDisclaimer: (lv) =>
      `Interner Lernnachweis von DER Deutschmentor. Dieses Dokument ersetzt kein offizielles Goethe-Zertifikat ${lv} oder telc Deutsch ${lv}.`,
    rubricCriteria: (lv) => [
      'Inhalt & Aufgabenbewältigung — / 25 Pkt.',
      'Kohärenz, Konnektoren & Aufbau — / 25 Pkt.',
      `${lv}-Wortschatz & Ausdruck — / 25 Pkt.`,
      'Grammatische Korrektheit & Stil — / 25 Pkt.',
    ],
  },
};

function readDoneMap(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(TOPICS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

function readStudentName(): string {
  if (typeof document === 'undefined') return 'Student';
  const input = document.getElementById('studentName') as HTMLInputElement | null;
  const val = input?.value?.trim();
  return val || 'Student';
}

export function PremiumB2Course() {
  const {
    user,
    authReady,
    isAdmin,
    hasPremiumAccess,
    premiumGrant,
    ownBookings,
    unlockedLevels,
  } = useFirebaseAuthSync();
  const [adminInspector, setAdminInspector] = useState(false);
  const [bookingBusy, setBookingBusy] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [bookingCopied, setBookingCopied] = useState<'license' | 'mtn' | null>(null);
  const [bookingPayMethod, setBookingPayMethod] = useState<PaymentMethodType>('MTN_MOMO');
  const [txIdInput, setTxIdInput] = useState('');
  const [txBusy, setTxBusy] = useState(false);
  const [stripeEnabled, setStripeEnabled] = useState<boolean | null>(null);
  const [stripeBusy, setStripeBusy] = useState(false);
  const [stripeFallbackUrl, setStripeFallbackUrl] = useState('');
  const [stripeNotice, setStripeNotice] = useState('');
  const [verifyMsg, setVerifyMsg] = useState('');
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [grammarLang, setGrammarLang] = useState<AppLang>(() => getAppLang());
  const [activeLevel, setActiveLevel] = useState<PremiumLevelCode>(() => consumePendingPremiumLevel());
  const [activeTab, setActiveTab] = useState<PremiumTab>('modules');
  const [phaseFilter, setPhaseFilter] = useState<string>('ALL');
  const [doneMap, setDoneMap] = useState<Record<string, boolean>>(() => readDoneMap());
  const [selectedModuleId, setSelectedModuleId] = useState<number>(1);
  const [studentDisplayName, setStudentDisplayName] = useState<string>(() => readStudentName());

  const [courseSettings, setCourseSettings] = useState<CourseSettingsRecord>(DEFAULT_COURSE_SETTINGS);
  const [publishedExamMediaModules, setPublishedExamMediaModules] = useState<ExamLessonModuleRecord[]>([]);
  const [moduleProgressMap, setModuleProgressMap] = useState<Record<string, UserModuleProgressRecord>>({});
  const [examSubmissions, setExamSubmissions] = useState<ExamSubmissionRecord[]>([]);
  const [ownCertificates, setOwnCertificates] = useState<CertificateRecord[]>([]);
  const [activeCheckpointKey, setActiveCheckpointKey] = useState<string>('');
  const [lockNotice, setLockNotice] = useState<string>('');
  const { audioState, playAudio, stopAudio } = useGermanAudioState();

  // Module interactive state
  const [activeModuleSkill, setActiveModuleSkill] = useState<ModuleSkillTab>('overview');
  const [readingChoice, setReadingChoice] = useState<number | null>(null);
  const [readingChecked, setReadingChecked] = useState(false);

  const [listeningChoice, setListeningChoice] = useState<number | null>(null);
  const [listeningChecked, setListeningChecked] = useState(false);
  const [transcriptUnlocked, setTranscriptUnlocked] = useState(false);

  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizGraded, setQuizGraded] = useState(false);

  const [writingChecks, setWritingChecks] = useState<boolean[]>([false, false, false, false]);
  const [writingDraft, setWritingDraft] = useState('');
  const [writingEvalLoading, setWritingEvalLoading] = useState(false);
  const [writingEvalError, setWritingEvalError] = useState('');
  const [writingEvalResult, setWritingEvalResult] = useState<SchreibenEvalResult | null>(null);
  const [showExtraLessonAnswers, setShowExtraLessonAnswers] = useState<Record<number, boolean>>({});
  const [extraLessonInputs, setExtraLessonInputs] = useState<Record<string, string>>({});
  const [revealedExtraListening, setRevealedExtraListening] = useState<Record<number, boolean>>({});
  const [extraListeningInputs, setExtraListeningInputs] = useState<Record<string, string>>({});
  const [showWritingModel, setShowWritingModel] = useState(false);
  const [showSpeakingModel, setShowSpeakingModel] = useState(false);

  // Grammar tab state
  const [activeGrammarId, setActiveGrammarId] = useState<string>('A');
  const [grammarAnswers, setGrammarAnswers] = useState<Record<number, number>>({});
  const [grammarGraded, setGrammarGraded] = useState(false);

  // Vocabulary tab state
  const [vocabSubTab, setVocabSubTab] = useState<VocabSubTab>('dictionary');
  const [vocabQuery, setVocabQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | 'ALL'>('ALL');
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  // Final exam state
  const [finalAnswers, setFinalAnswers] = useState<Record<number, number>>({});
  const [finalGraded, setFinalGraded] = useState(false);
  const [savedFinalScore, setSavedFinalScore] = useState<number | null>(() => readFinalScore(activeLevel));

  const resetLessonWorkspaceState = () => {
    setActiveModuleSkill('overview');
    setReadingChoice(null);
    setReadingChecked(false);
    setListeningChoice(null);
    setListeningChecked(false);
    setTranscriptUnlocked(false);
    setQuizAnswers({});
    setQuizGraded(false);
    setWritingChecks([false, false, false, false]);
    setWritingDraft('');
    setWritingEvalError('');
    setWritingEvalResult(null);
    setShowExtraLessonAnswers({});
    setExtraLessonInputs({});
    setRevealedExtraListening({});
    setExtraListeningInputs({});
    setShowWritingModel(false);
    setShowSpeakingModel(false);
  };

  const selectLevel = (nextLevel: PremiumLevelCode) => {
    setActiveLevel(nextLevel);
    setPhaseFilter('ALL');
    setSelectedModuleId(1);
    setActiveGrammarId('A');
    setGrammarAnswers({});
    setGrammarGraded(false);
    setSelectedCategoryId('ALL');
    setVocabQuery('');
    setFlashcardIndex(0);
    setFlashcardFlipped(false);
    setFinalAnswers({});
    setFinalGraded(false);
    setLockNotice('');
    setSavedFinalScore(readFinalScore(nextLevel));
    resetLessonWorkspaceState();
  };

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('dm-premium-active-level', { detail: { level: activeLevel } }),
    );
    try {
      if (/^#premium/i.test(window.location.hash || '')) {
        window.history.replaceState(null, '', `#premium-${activeLevel.toLowerCase()}`);
      }
    } catch {
      // ignore
    }
  }, [activeLevel]);

  useEffect(() => {
    return subscribeCourseSettings(setCourseSettings);
  }, []);

  useEffect(() => {
    return subscribePublishedExamLessonModules(setPublishedExamMediaModules);
  }, []);

  useEffect(() => {
    if (!user || !user.emailVerified) {
      setModuleProgressMap({});
      setExamSubmissions([]);
      setOwnCertificates([]);
      return;
    }
    const unsubMods = subscribeOwnModuleProgress(user, setModuleProgressMap);
    const unsubExams = subscribeOwnExamSubmissions(user, setExamSubmissions);
    const unsubCerts = subscribeOwnCertificates(user, setOwnCertificates);
    return () => {
      unsubMods();
      unsubExams();
      unsubCerts();
    };
  }, [user]);

  useEffect(() => {
    const unsubLang = subscribeLangUpdates(() => {
      const next = getAppLang();
      setLang(next);
      setGrammarLang(next);
    });
    const onTopicsSynced = () => setDoneMap(readDoneMap());
    const onProfileSynced = () => setStudentDisplayName(readStudentName());
    const onLevelSelect = (e: Event) => {
      const detail = (e as CustomEvent<{ level?: string; moduleId?: number }>).detail;
      const candidate = detail?.level as PremiumLevelCode | undefined;
      if (candidate && PREMIUM_LEVEL_ORDER.includes(candidate)) {
        selectLevel(candidate);
        setActiveTab('modules');
      }
    };
    window.addEventListener('dm-topics-synced', onTopicsSynced);
    window.addEventListener('dm-profile-name-synced', onProfileSynced);
    window.addEventListener('storage', onTopicsSynced);
    window.addEventListener('dm-premium-level-select', onLevelSelect);
    return () => {
      unsubLang();
      window.removeEventListener('dm-topics-synced', onTopicsSynced);
      window.removeEventListener('dm-profile-name-synced', onProfileSynced);
      window.removeEventListener('storage', onTopicsSynced);
      window.removeEventListener('dm-premium-level-select', onLevelSelect);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/stripe/config')
      .then((r) => (r.ok ? r.json() : { enabled: false }))
      .then((d: { enabled?: boolean }) => {
        if (!cancelled) setStripeEnabled(Boolean(d.enabled));
      })
      .catch(() => {
        if (!cancelled) setStripeEnabled(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!user || !user.emailVerified || typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get('stripe_session_id');
    const bookingIdParam = params.get('stripe_booking_id') || '';
    const levelParam = params.get('stripe_level') as PremiumLevelCode | null;
    const canceled = params.get('stripe_canceled');

    const cleanUrl = (lv: string) => {
      try {
        window.history.replaceState(null, '', `${window.location.pathname}#premium-${lv.toLowerCase()}`);
      } catch {
        // ignore
      }
    };

    if (canceled) {
      const targetLv = levelParam && PREMIUM_LEVEL_ORDER.includes(levelParam) ? levelParam : activeLevel;
      selectLevel(targetLv);
      setBookingPayMethod('STRIPE');
      setStripeNotice(
        lang === 'fr'
          ? 'Paiement par carte annulé. Vous pouvez réessayer par carte (Stripe) ou choisir MTN MoMo.'
          : lang === 'de'
            ? 'Kartenzahlung abgebrochen. Du kannst erneut mit Karte (Stripe) oder MTN MoMo zahlen.'
            : 'Card payment canceled. You can retry with Stripe or switch to MTN MoMo.',
      );
      cleanUrl(targetLv);
      return;
    }

    if (!sessionId) return;

    let aborted = false;
    (async () => {
      try {
        const token = await user.getIdToken();
        const resp = await fetch('/api/stripe/verify-session', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ sessionId }),
        });
        const data = (await resp.json()) as {
          paid?: boolean;
          paymentIntentId?: string;
          bookingId?: string;
          cefrLevel?: string;
          error?: string;
        };
        if (aborted) return;
        const targetLv =
          (data.cefrLevel && PREMIUM_LEVEL_ORDER.includes(data.cefrLevel as PremiumLevelCode)
            ? (data.cefrLevel as PremiumLevelCode)
            : levelParam && PREMIUM_LEVEL_ORDER.includes(levelParam)
              ? levelParam
              : activeLevel);
        selectLevel(targetLv);
        setBookingPayMethod('STRIPE');

        if (resp.ok && data.paid) {
          const targetBookingId = data.bookingId || bookingIdParam;
          const refVal = `stripe:${data.paymentIntentId || sessionId}`.slice(0, 80);
          if (targetBookingId) {
            await submitBookingPaymentRef(user, targetBookingId, 'STRIPE', refVal);
          }
          setStripeNotice(
            lang === 'fr'
              ? `Paiement par carte (Stripe) vérifié ✓ (${refVal}). Votre licence est enregistrée pour activation immédiate.`
              : lang === 'de'
                ? `Kartenzahlung (Stripe) bestätigt ✓ (${refVal}). Deine Lizenz ist zur Aktivierung gespeichert.`
                : `Card payment (Stripe) verified ✓ (${refVal}). Your license is recorded for activation.`,
          );
          window.dispatchEvent(
            new CustomEvent('dm-show-toast', {
              detail:
                lang === 'fr'
                  ? 'Paiement Stripe vérifié ✓'
                  : lang === 'de'
                    ? 'Stripe-Zahlung bestätigt ✓'
                    : 'Stripe payment verified ✓',
            }),
          );
        } else {
          setBookingError(data.error || 'Stripe payment verification pending.');
        }
        cleanUrl(targetLv);
      } catch (err) {
        if (!aborted) {
          setBookingError(err instanceof Error ? err.message : 'Unable to verify Stripe payment.');
        }
      }
    })();

    return () => {
      aborted = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const curriculum = PREMIUM_CURRICULA[activeLevel];
  const copy = UI_COPY[lang];
  const levelExams = useMemo(() => getLevelExams(activeLevel), [activeLevel]);
  const checkpointAfterIds = useMemo(() => getCheckpointsAfterModules(activeLevel), [activeLevel]);
  const levelCert = useMemo(
    () =>
      ownCertificates.find(
        (c) => c.level === activeLevel && c.examType === 'final' && c.passed,
      ) ??
      ownCertificates.find((c) => c.level === activeLevel && c.examType === 'final') ??
      null,
    [ownCertificates, activeLevel],
  );

  // Previous level Final Exam pass also unlocks the next sequential level when authenticated
  const prevLevelIdx = PREMIUM_LEVEL_ORDER.indexOf(activeLevel) - 1;
  const prevLevelCode = prevLevelIdx >= 0 ? PREMIUM_LEVEL_ORDER[prevLevelIdx] : null;
  const unlockedViaPrevFinal =
    Boolean(prevLevelCode) &&
    (ownCertificates.some(
      (c) => c.level === prevLevelCode && c.examType === 'final' && c.passed,
    ) ||
      examSubmissions.some(
        (s) =>
          s.level === prevLevelCode &&
          s.examType === 'final' &&
          s.passed &&
          s.transferredToStudent,
      ));

  const levelAccessGranted =
    isAdmin ||
    unlockedLevels.includes(activeLevel) ||
    unlockedViaPrevFinal ||
    (hasPremiumAccess &&
      (!premiumGrant ||
        premiumGrant.cefrLevel === 'ALL' ||
        premiumGrant.cefrLevel === activeLevel));

  const pendingForLevel = ownBookings.find(
    (b) => b.cefrLevel === activeLevel && (b.status === 'pending' || b.status === 'paid'),
  );
  const rejectedForLevel = ownBookings.find(
    (b) => b.cefrLevel === activeLevel && b.status === 'rejected',
  );
  const otherPendingBookings = ownBookings.filter(
    (b) => (b.status === 'pending' || b.status === 'paid') && b.cefrLevel !== activeLevel,
  );

  const handleStartStripeCheckout = async (bookingRecord?: {
    id: string;
    cefrLevel: PremiumLevelCode;
    licenseCode: string;
  }) => {
    if (!user || !user.emailVerified || stripeBusy) return;
    setBookingError('');
    setStripeNotice('');
    setStripeFallbackUrl('');
    setStripeBusy(true);
    try {
      let targetBooking = bookingRecord;
      if (!targetBooking) {
        const price = getLevelPriceFromSettings(courseSettings, activeLevel);
        const created = await createPremiumBooking(user, activeLevel, price, 'STRIPE');
        targetBooking = {
          id: created.id,
          cefrLevel: created.cefrLevel,
          licenseCode: created.licenseCode,
        };
      }
      const token = await user.getIdToken();
      const resp = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          cefrLevel: targetBooking.cefrLevel,
          bookingId: targetBooking.id,
          licenseCode: targetBooking.licenseCode,
          uiLang: lang,
        }),
      });
      const data = (await resp.json()) as { url?: string; error?: string };
      if (!resp.ok || !data.url) {
        throw new Error(data.error || 'Could not start Stripe Checkout.');
      }
      setStripeFallbackUrl(data.url);
      try {
        if (window.top && window.top !== window) {
          window.top.location.href = data.url;
        } else {
          window.location.href = data.url;
        }
      } catch {
        window.location.href = data.url;
      }
    } catch (err) {
      setBookingError(err instanceof Error ? err.message : 'Stripe Checkout unavailable.');
    } finally {
      setStripeBusy(false);
    }
  };

  const handleBookSection = async (preferredMethod: PaymentMethodType = bookingPayMethod) => {
    if (!user || !user.emailVerified || bookingBusy) return;
    setBookingError('');
    setBookingPayMethod(preferredMethod);
    setBookingBusy(true);
    try {
      const price = getLevelPriceFromSettings(courseSettings, activeLevel);
      const created = await createPremiumBooking(user, activeLevel, price, preferredMethod);
      window.dispatchEvent(
        new CustomEvent('dm-show-toast', {
          detail:
            lang === 'fr'
              ? `Section ${created.cefrLevel} réservée · Licence ${created.licenseCode}`
              : lang === 'de'
                ? `Bereich ${created.cefrLevel} gebucht · Lizenz ${created.licenseCode}`
                : `Section ${created.cefrLevel} booked · License ${created.licenseCode}`,
        }),
      );
      if (preferredMethod === 'STRIPE') {
        setBookingBusy(false);
        await handleStartStripeCheckout({
          id: created.id,
          cefrLevel: created.cefrLevel,
          licenseCode: created.licenseCode,
        });
        return;
      }
    } catch (err) {
      setBookingError(err instanceof Error ? err.message : 'Booking failed.');
    } finally {
      setBookingBusy(false);
    }
  };

  const handleSavePaymentRef = async (bookingId: string) => {
    if (!user || !user.emailVerified || txBusy || !txIdInput.trim()) return;
    setTxBusy(true);
    try {
      await submitBookingPaymentRef(user, bookingId, bookingPayMethod, txIdInput);
      setTxIdInput('');
      window.dispatchEvent(
        new CustomEvent('dm-show-toast', {
          detail:
            lang === 'fr'
              ? 'Référence de paiement enregistrée pour vérification admin ✓'
              : lang === 'de'
                ? 'Zahlungsreferenz für Admin-Prüfung gespeichert ✓'
                : 'Payment reference saved for admin verification ✓',
        }),
      );
    } catch (err) {
      setBookingError(err instanceof Error ? err.message : 'Could not save reference');
    } finally {
      setTxBusy(false);
    }
  };

  const handleCopyValue = async (kind: 'license' | 'mtn', val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setBookingCopied(kind);
      window.setTimeout(() => {
        setBookingCopied((prev) => (prev === kind ? null : prev));
      }, 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const isModuleCompletedStrict = (mod: PremiumModule): boolean => {
    const rec = moduleProgressMap[mod.code];
    if (!rec) return false;
    return rec.allLessonsDone && rec.exerciseScorePct >= courseSettings.modulePassMarkPct;
  };

  const getModuleLockReason = (modId: number): string | null => {
    if (!levelAccessGranted) {
      return lang === 'fr'
        ? 'Activez ce niveau Premium pour débloquer les modules.'
        : lang === 'de'
          ? 'Schalte dieses Premium-Niveau frei, um die Module zu öffnen.'
          : 'Activate this Premium level to unlock modules.';
    }
    if (isAdmin) return null;
    if (modId <= 1) return null;

    const prevMod = curriculum.modules.find((m) => m.id === modId - 1);
    if (prevMod && !isModuleCompletedStrict(prevMod)) {
      return lang === 'fr'
        ? 'Terminez d’abord le module précédent'
        : lang === 'de'
          ? 'Schließe zuerst das vorherige Modul ab'
          : 'Terminez d’abord le module précédent (Finish the previous module first)';
    }
    // While exams are Admin-only, do not block non-admin students on Checkpoint exams
    return null;
  };

  const isModuleUnlocked = (modId: number) => getModuleLockReason(modId) === null;

  const completedCount = useMemo(
    () => curriculum.modules.filter((m) => isModuleCompletedStrict(m)).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [curriculum.modules, moduleProgressMap, courseSettings.modulePassMarkPct],
  );
  const progressPct = Math.round((completedCount / Math.max(1, curriculum.modules.length)) * 100);

  const filteredModules = useMemo(() => {
    if (phaseFilter === 'ALL') return curriculum.modules;
    return curriculum.modules.filter((m) => m.phase === phaseFilter);
  }, [curriculum.modules, phaseFilter]);

  const currentModule: PremiumModule = useMemo(
    () => curriculum.modules.find((m) => m.id === selectedModuleId) ?? curriculum.modules[0],
    [curriculum.modules, selectedModuleId],
  );

  // Enforce lock rule at logic / URL hash level — cannot open a locked module by changing hash!
  useEffect(() => {
    const checkHashAndLock = () => {
      const parsed = parseHashRequestedModule();
      if (parsed.level && parsed.level !== activeLevel && PREMIUM_LEVEL_ORDER.includes(parsed.level)) {
        selectLevel(parsed.level);
        return;
      }
      if (parsed.moduleId) {
        const reason = getModuleLockReason(parsed.moduleId);
        if (reason) {
          setLockNotice(reason);
          const highestUnlocked =
            [...curriculum.modules].reverse().find((m) => isModuleUnlocked(m.id))?.id ?? 1;
          setSelectedModuleId(highestUnlocked);
          try {
            window.history.replaceState(null, '', `#learn-${activeLevel.toLowerCase()}-m${highestUnlocked}`);
          } catch {
            // ignore
          }
        } else {
          setSelectedModuleId(parsed.moduleId);
          setLockNotice('');
        }
      } else if (!isModuleUnlocked(selectedModuleId)) {
        const highestUnlocked =
          [...curriculum.modules].reverse().find((m) => isModuleUnlocked(m.id))?.id ?? 1;
        setSelectedModuleId(highestUnlocked);
      }
    };
    checkHashAndLock();
    window.addEventListener('hashchange', checkHashAndLock);
    return () => window.removeEventListener('hashchange', checkHashAndLock);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLevel, levelAccessGranted, isAdmin, moduleProgressMap, examSubmissions, courseSettings.modulePassMarkPct]);

  const isGrammarUnlocked = (gramId: string) =>
    levelAccessGranted || gramId === 'A' || gramId === 'B';
  const showAdminKeys = isAdmin && adminInspector;

  const openModule = (modId: number) => {
    const reason = getModuleLockReason(modId);
    if (reason) {
      setLockNotice(reason);
      window.dispatchEvent(new CustomEvent('dm-show-toast', { detail: `🔒 ${reason}` }));
      return;
    }
    setLockNotice('');
    setSelectedModuleId(modId);
    resetLessonWorkspaceState();
    setActiveTab('modules');
    try {
      window.history.replaceState(null, '', `#learn-${activeLevel.toLowerCase()}-m${modId}`);
    } catch {
      // ignore
    }
  };

  const persistModuleStepProgress = async (
    mod: PremiumModule,
    nextLessonsDone: string[],
    nextQuizPct?: number,
  ) => {
    const requiredKeys = [
      ...mod.chapters.map((_, i) => `ch_${i}`),
      'reading',
      'listening',
    ];
    const allLessonsDone = requiredKeys.every((k) => nextLessonsDone.includes(k));
    const existingRec = moduleProgressMap[mod.code];
    const scorePct =
      typeof nextQuizPct === 'number'
        ? Math.max(existingRec?.exerciseScorePct ?? 0, nextQuizPct)
        : existingRec?.exerciseScorePct ?? 0;
    const completed = allLessonsDone && scorePct >= courseSettings.modulePassMarkPct;

    if (user && user.emailVerified) {
      await saveModuleProgress(user, {
        level: activeLevel,
        moduleId: mod.id,
        moduleCode: mod.code,
        lessonsDone: nextLessonsDone,
        allLessonsDone,
        exerciseScorePct: scorePct,
        completed,
      });
      if (completed) {
        const nextDoneCount = curriculum.modules.filter((m) =>
          m.code === mod.code ? true : isModuleCompletedStrict(m),
        ).length;
        const nextPct = Math.round((nextDoneCount / Math.max(1, curriculum.modules.length)) * 100);
        await syncUserActivitySummary(user, {
          currentLevel: activeLevel,
          currentModule: Math.min(curriculum.modules.length, mod.id + 1),
          progressPct: nextPct,
          streakDays: 1,
          timeSpentMinutes: Math.max(15, nextDoneCount * 20),
        });
      }
    }

    if (completed) {
      const next = { ...readDoneMap(), [mod.code]: true };
      try {
        localStorage.setItem(TOPICS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      setDoneMap(next);
      window.dispatchEvent(new CustomEvent('dm-topics-synced', { detail: next }));
    }
  };

  const toggleLessonItem = (mod: PremiumModule, lessonKey: string) => {
    const cur = moduleProgressMap[mod.code]?.lessonsDone ?? [];
    const next = cur.includes(lessonKey)
      ? cur.filter((k) => k !== lessonKey)
      : [...cur, lessonKey];
    void persistModuleStepProgress(mod, next);
  };

  const markAllLessonsDone = (mod: PremiumModule) => {
    const allKeys = [...mod.chapters.map((_, i) => `ch_${i}`), 'reading', 'listening'];
    void persistModuleStepProgress(mod, allKeys);
  };

  const toggleModuleDone = (mod: PremiumModule) => {
    const rec = moduleProgressMap[mod.code];
    if (!rec?.allLessonsDone || rec.exerciseScorePct < courseSettings.modulePassMarkPct) {
      const msg =
        lang === 'fr'
          ? `Validez toutes les leçons et obtenez au moins ${courseSettings.modulePassMarkPct}% au Modultest.`
          : lang === 'de'
            ? `Schließe alle Lektionen ab und erreiche mind. ${courseSettings.modulePassMarkPct}% im Modultest.`
            : `Complete all lessons and score at least ${courseSettings.modulePassMarkPct}% on the quiz first.`;
      window.dispatchEvent(new CustomEvent('dm-show-toast', { detail: msg }));
      return;
    }
    void persistModuleStepProgress(mod, rec.lessonsDone, rec.exerciseScorePct);
  };

  const handleEvaluateWriting = async () => {
    const trimmed = writingDraft.trim();
    if (trimmed.length < 10) {
      setWritingEvalError(
        lang === 'fr'
          ? 'Veuillez rédiger au moins 10 caractères en allemand avant l’évaluation.'
          : lang === 'de'
            ? 'Bitte schreibe mindestens 10 Zeichen auf Deutsch.'
            : 'Please write at least 10 characters in German first.',
      );
      return;
    }
    setWritingEvalLoading(true);
    setWritingEvalError('');
    try {
      const resp = await fetch('/api/schreiben/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          level: activeLevel,
          uiLang: lang,
          taskPrompt: currentModule.writingTaskPrompt,
          text: trimmed,
        }),
      });
      const data = (await resp.json()) as Partial<SchreibenEvalResult> & { error?: string };
      if (!resp.ok || typeof data.summary !== 'string') {
        throw new Error(data.error || 'Could not evaluate writing right now.');
      }
      setWritingEvalResult({
        scorePercent: typeof data.scorePercent === 'number' ? data.scorePercent : 70,
        summary: data.summary,
        strengths: Array.isArray(data.strengths) ? data.strengths : [],
        improvements: Array.isArray(data.improvements) ? data.improvements : [],
        correctedText: typeof data.correctedText === 'string' ? data.correctedText : '',
      });
    } catch (err) {
      setWritingEvalError(err instanceof Error ? err.message : 'Evaluation failed.');
    } finally {
      setWritingEvalLoading(false);
    }
  };

  const moduleQuizScore = useMemo(() => {
    if (!quizGraded || currentModule.moduleQuiz.length === 0) return null;
    const correct = currentModule.moduleQuiz.filter(
      (q, idx) => quizAnswers[idx] === q.answerIndex,
    ).length;
    return Math.round((correct / currentModule.moduleQuiz.length) * 100);
  }, [quizGraded, currentModule, quizAnswers]);

  const activeGrammarSection = useMemo(
    () =>
      curriculum.grammarSections.find((s) => s.id === activeGrammarId) ??
      curriculum.grammarSections[0],
    [curriculum.grammarSections, activeGrammarId],
  );

  const filteredVocabCategories = useMemo(() => {
    const q = vocabQuery.trim().toLowerCase();
    return curriculum.vocabCategories
      .filter((c) => selectedCategoryId === 'ALL' || c.id === selectedCategoryId)
      .map((cat) => {
        if (!q) return cat;
        const words = cat.words.filter(
          (w) =>
            w.de.toLowerCase().includes(q) ||
            w.fr.toLowerCase().includes(q) ||
            w.en.toLowerCase().includes(q) ||
            w.example.toLowerCase().includes(q),
        );
        return { ...cat, words };
      })
      .filter((cat) => cat.words.length > 0);
  }, [curriculum.vocabCategories, vocabQuery, selectedCategoryId]);

  const flashcardDeck = useMemo(() => {
    const base = curriculum.vocabCategories
      .filter(
        (c) =>
          (levelAccessGranted || c.id <= 4) &&
          (selectedCategoryId === 'ALL' || c.id === selectedCategoryId),
      )
      .flatMap((c) =>
        c.words.map((w) => ({
          ...w,
          categoryLabel: lang === 'fr' ? c.nameFr : lang === 'de' ? c.nameDe : c.nameEn,
        })),
      );
    if (shuffleSeed === 0) return base;
    const copyDeck = [...base];
    for (let i = copyDeck.length - 1; i > 0; i--) {
      const j = (i * 7 + shuffleSeed * 13) % (i + 1);
      [copyDeck[i], copyDeck[j]] = [copyDeck[j], copyDeck[i]];
    }
    return copyDeck;
  }, [curriculum.vocabCategories, selectedCategoryId, lang, shuffleSeed, levelAccessGranted]);

  const activeFlashcard =
    flashcardDeck.length > 0 ? flashcardDeck[flashcardIndex % flashcardDeck.length] : null;

  const finalScorePct = useMemo(() => {
    if (!finalGraded) return savedFinalScore;
    const correct = curriculum.finalExam.filter(
      (q, idx) => finalAnswers[idx] === q.answerIndex,
    ).length;
    return Math.round((correct / Math.max(1, curriculum.finalExam.length)) * 100);
  }, [finalGraded, finalAnswers, savedFinalScore, curriculum.finalExam]);

  const handleGradeFinal = () => {
    const correct = curriculum.finalExam.filter(
      (q, idx) => finalAnswers[idx] === q.answerIndex,
    ).length;
    const pct = Math.round((correct / Math.max(1, curriculum.finalExam.length)) * 100);
    setFinalGraded(true);
    setSavedFinalScore(pct);
    try {
      localStorage.setItem(finalScoreStorageKey(activeLevel), String(pct));
    } catch {
      // Ignore storage error
    }
  };

  const manualRubricPts = writingChecks.filter(Boolean).length * 25;

  const bandToneClass = (tone: 'emerald' | 'blue' | 'amber' | 'rose') => {
    if (tone === 'emerald')
      return 'bg-[var(--dm-forest-soft)] border-[var(--dm-forest)]/30 text-[var(--dm-ink)]';
    if (tone === 'blue')
      return 'bg-[var(--dm-paper)] border-[var(--dm-line)] text-[var(--dm-ink)]';
    if (tone === 'amber')
      return 'bg-[var(--dm-gold-soft)] border-[var(--dm-gold)]/40 text-[var(--dm-ink)]';
    return 'bg-[#FEE2E2] dark:bg-[#451A1A] border-[#DC2626]/40 text-[#B91C1C] dark:text-[#FCA5A5]';
  };

  const tabLabels = copy.tabs(curriculum);
  const vocabLabels = copy.vocabSubTabs(
    curriculum.vocabCategories.length,
    curriculum.coreVerbs.length,
    curriculum.redemittel.length,
  );
  const totalModulesCount = curriculum.modules.length;
  const totalSuiteModulesCount = PREMIUM_LEVEL_ORDER.reduce(
    (sum, lv) => sum + PREMIUM_CURRICULA[lv].modules.length,
    0,
  );
  const maxGramCode =
    curriculum.grammarSections[curriculum.grammarSections.length - 1]?.code ?? 'G';

  return (
    <div className="space-y-6">
      {/* CEFR Level Switcher Bar (A1 – C1) */}
      <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-4 shadow-[0_1px_0_rgba(28,26,23,0.05)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-display text-[11px] font-bold uppercase tracking-[1.5px] text-[var(--dm-oxblood)]">
              {lang === 'fr'
                ? 'CURSUS PREMIUM A1 – C1'
                : lang === 'de'
                  ? 'PREMIUM-LEHRPLAN A1 – C1'
                  : 'PREMIUM CURRICULUM A1 – C1'}
            </div>
            <div className="font-display mt-0.5 text-sm font-bold text-[var(--dm-ink)]">
              {lang === 'fr'
                ? `Sélectionnez votre niveau CECRL (${totalSuiteModulesCount} modules structurés)`
                : lang === 'de'
                  ? `Wähle dein GER-Niveau (${totalSuiteModulesCount} strukturierte Module)`
                  : `Select your CEFR level (${totalSuiteModulesCount} structured modules across 5 levels)`}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {PREMIUM_LEVEL_ORDER.map((lv) => {
              const lvData = PREMIUM_CURRICULA[lv];
              const lvDone = lvData.modules.filter((m) => isModuleCompletedStrict(m)).length;
              const lvExamScore = lv === activeLevel ? finalScorePct : readFinalScore(lv);
              const isCurrent = lv === activeLevel;
              const lvPrevIdx = PREMIUM_LEVEL_ORDER.indexOf(lv) - 1;
              const lvPrevCode = lvPrevIdx >= 0 ? PREMIUM_LEVEL_ORDER[lvPrevIdx] : null;
              const lvViaFinal =
                Boolean(lvPrevCode) &&
                (ownCertificates.some(
                  (c) => c.level === lvPrevCode && c.examType === 'final' && c.passed,
                ) ||
                  examSubmissions.some(
                    (s) =>
                      s.level === lvPrevCode &&
                      s.examType === 'final' &&
                      s.passed &&
                      s.transferredToStudent,
                  ));
              const lvUnlocked =
                isAdmin ||
                unlockedLevels.includes(lv) ||
                lvViaFinal ||
                (hasPremiumAccess &&
                  (!premiumGrant ||
                    premiumGrant.cefrLevel === 'ALL' ||
                    premiumGrant.cefrLevel === lv));
              const lvPriceStr = formatFcfa(getLevelPriceFromSettings(courseSettings, lv));
              return (
                <button
                  key={lv}
                  type="button"
                  onClick={() => selectLevel(lv)}
                  className={`font-display rounded-[8px] border px-3.5 py-2 text-left text-xs font-semibold transition ${
                    isCurrent
                      ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white dark:text-[#0B1120]'
                      : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold">
                    <span>{lv}</span>
                    {!lvUnlocked && <span className="text-[10px] opacity-80">🔒</span>}
                    {lvExamScore !== null && (
                      <span
                        className={`text-[10px] font-bold ${
                          isCurrent
                            ? 'text-white/95 dark:text-[#0B1120]'
                            : 'text-[var(--dm-forest)] dark:text-[#A6D3BF]'
                        }`}
                      >
                        · {lvExamScore}%
                      </span>
                    )}
                  </div>
                  <div
                    className={`mt-0.5 text-[10px] ${
                      isCurrent ? 'text-white/85 dark:text-[#0B1120]/80' : 'text-[var(--dm-ink-soft)]'
                    }`}
                  >
                    {lvDone}/{lvData.modules.length} mod. · {lvPriceStr}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* All-Levels A1–C1 Suite Overview Strip */}
        {(() => {
          const suiteTotals = PREMIUM_LEVEL_ORDER.reduce(
            (acc, lv) => {
              const lvData = PREMIUM_CURRICULA[lv];
              acc.totalMods += lvData.modules.length;
              acc.doneMods += lvData.modules.filter((m) => isModuleCompletedStrict(m)).length;
              acc.totalWords += lvData.vocabCategories.reduce((s, c) => s + c.words.length, 0);
              return acc;
            },
            { totalMods: 0, doneMods: 0, totalWords: 0 },
          );
          const suitePct = Math.round(
            (suiteTotals.doneMods / Math.max(1, suiteTotals.totalMods)) * 100,
          );
          return (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--dm-line)] pt-3 text-[11px] text-[var(--dm-ink-soft)]">
              <span>
                {lang === 'fr'
                  ? `Suite globale A1–C1 : ${suiteTotals.doneMods} / ${suiteTotals.totalMods} modules validés (${suitePct} %) · ${suiteTotals.totalWords} mots thématiques`
                  : lang === 'de'
                    ? `Gesamtübersicht A1–C1: ${suiteTotals.doneMods} / ${suiteTotals.totalMods} Module erledigt (${suitePct} %) · ${suiteTotals.totalWords} Themenwörter`
                    : `Global A1–C1 Suite: ${suiteTotals.doneMods} / ${suiteTotals.totalMods} modules completed (${suitePct}%) · ${suiteTotals.totalWords} thematic words`}
              </span>
              <span className="font-display font-bold text-[var(--dm-oxblood)]">
                {activeLevel} · {curriculum.vocabCategories.reduce((s, c) => s + c.words.length, 0)}{' '}
                {lang === 'fr' ? 'mots' : lang === 'de' ? 'Wörter' : 'words'} ·{' '}
                {curriculum.finalExam.length}{' '}
                {lang === 'fr' ? 'questions finales' : lang === 'de' ? 'Testfragen' : 'exam Qs'}
              </span>
            </div>
          );
        })()}
      </div>

      {/* Royal Blue Hero Band for Selected Level */}
      <div className="rounded-[10px] border border-[var(--dm-line)] bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#0284C7] p-6 text-[#F8FAFC] shadow-[0_1px_0_rgba(15,23,42,0.05)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="font-display text-[11px] font-bold uppercase tracking-[1.6px] text-[#BAE6FD]">
              {copy.badgePrefix} {activeLevel}
            </div>
            <h2 className="serif mt-1.5 text-[28px] leading-tight font-medium tracking-tight text-white">
              {curriculum.title[lang]}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#E0F2FE]">
              {curriculum.subtitle[lang]}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <div className="font-display rounded-[8px] border border-white/25 bg-white/15 px-4 py-1.5 text-xs font-extrabold text-white">
              Premium {activeLevel} · {formatFcfa(getLevelPriceFromSettings(courseSettings, activeLevel))}
            </div>
            <div className="font-display rounded-[8px] border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#F8FAFC]">
              {curriculum.duration[lang]}
            </div>
          </div>
        </div>

        {/* Overall Level Progress Bar */}
        <div className="mt-5 rounded-[10px] border border-white/15 bg-black/20 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#F8FAFC]">
            <span>{copy.progressLabel(completedCount, totalModulesCount)}</span>
            <span className="text-[#BAE6FD]">{copy.roadmapNote(activeLevel, totalModulesCount)}</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-[6px] bg-white/15">
            <div
              className="h-full rounded-[6px] bg-[#7DD3FC] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Role & Access Banner */}
      {isAdmin ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-forest-soft)] px-5 py-3.5 text-xs">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-display inline-flex items-center gap-1.5 rounded-[6px] bg-[var(--dm-forest)] px-2.5 py-1 text-[11px] font-bold text-[#F8F6F1]">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="square" aria-hidden="true"><path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3z" /></svg>
              ADMIN ACCESS ACTIVE
            </span>
            <span className="font-semibold text-[var(--dm-ink)]">
              {lang === 'fr'
                ? `Accès administrateur complet A1–C1 débloqué pour ${user?.email || 'Admin'} (${activeLevel} : ${totalModulesCount} modules, Grammaire A–${maxGramCode}).`
                : lang === 'de'
                  ? `Vollständiger Admin-Zugang A1–C1 für ${user?.email || 'Admin'} aktiv (${activeLevel}: ${totalModulesCount} Module, Grammatik A–${maxGramCode}).`
                  : `Full A1–C1 Admin access active for ${user?.email || 'Admin'} (${activeLevel}: ${totalModulesCount} modules, Grammar A–${maxGramCode}).`}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setAdminInspector((v) => !v)}
              className={`font-display rounded-[8px] border px-3 py-1.5 text-xs font-semibold transition ${
                adminInspector
                  ? 'border-[var(--dm-ink)] bg-[var(--dm-ink)] text-[var(--dm-paper)]'
                  : 'border-[var(--dm-line)] bg-[var(--dm-paper-raised)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
              }`}
            >
              {adminInspector
                ? lang === 'fr'
                  ? '✓ Inspecteur Admin (Corrigés visibles)'
                  : lang === 'de'
                    ? '✓ Admin-Inspektor aktiv'
                    : '✓ Admin Inspector On'
                : lang === 'fr'
                  ? 'Inspecteur Admin (Voir corrigés)'
                  : lang === 'de'
                    ? 'Admin-Inspektor (Lösungen)'
                    : 'Admin Inspector (Answer Keys)'}
            </button>
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent('dm-navigate', { detail: { page: 'admin' } }))
              }
              className="font-display rounded-[8px] bg-[var(--dm-oxblood)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--dm-oxblood-dark)]"
            >
              {lang === 'fr'
                ? 'Gérer les accès & Admin IA →'
                : lang === 'de'
                  ? 'Zugänge & Admin-KI →'
                  : 'Manage Access & Admin AI →'}
            </button>
          </div>
        </div>
      ) : levelAccessGranted ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-forest-soft)] px-5 py-3 text-xs">
          <span className="font-semibold text-[var(--dm-ink)]">
            ✓{' '}
            {lang === 'fr'
              ? `Accès Premium ${activeLevel} activé — Tous les modules, explications et exercices sont débloqués !`
              : lang === 'de'
                ? `Premium-Zugang ${activeLevel} aktiviert — Alle Module, Erklärungen und Übungen sind freigeschaltet!`
                : `Premium ${activeLevel} Activated — All modules, grammar explanations & vocabulary are unlocked!`}
          </span>
        </div>
      ) : !authReady ? (
        <div className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 text-xs font-semibold text-[var(--dm-ink-soft)]">
          {lang === 'fr' ? 'Chargement de votre compte…' : lang === 'de' ? 'Konto wird geladen…' : 'Checking your account session…'}
        </div>
      ) : !user ? (
        <div className="rounded-[12px] border-2 border-[var(--dm-oxblood)]/45 bg-[var(--dm-paper-raised)] p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <div className="eyebrow">
                {lang === 'fr'
                  ? 'ÉTAPE 1 SUR 4 · CONNEXION REQUISE'
                  : lang === 'de'
                    ? 'SCHRITT 1 VON 4 · ANMELDUNG ERFORDERLICH'
                    : 'STEP 1 OF 4 · SIGN IN REQUIRED'}
              </div>
              <h3 className="font-display mt-1 text-xl font-extrabold text-[var(--dm-ink)]">
                {lang === 'fr'
                  ? `Connectez-vous d’abord pour réserver Premium ${activeLevel} (${formatFcfa(getLevelPriceFromSettings(courseSettings, activeLevel))})`
                  : lang === 'de'
                    ? `Melde dich zuerst an, um Premium ${activeLevel} (${formatFcfa(getLevelPriceFromSettings(courseSettings, activeLevel))}) zu buchen`
                    : `Sign in first to book & start Premium ${activeLevel} (${formatFcfa(getLevelPriceFromSettings(courseSettings, activeLevel))})`}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--dm-ink-soft)]">
                {lang === 'fr'
                  ? '1) Connectez-vous avec Google ou e-mail → 2) Réservez la section → 3) Payez par MTN MoMo (680105840 · Severin Noubouossie) ou Carte Bancaire (Stripe) → 4) Confirmez votre licence pour l’activation.'
                  : lang === 'de'
                    ? '1) Mit Google oder E-Mail anmelden → 2) Bereich buchen → 3) Per MTN MoMo (680105840 · Severin Noubouossie) oder Bankkarte (Stripe) zahlen → 4) Lizenz aktivieren lassen.'
                    : '1) Sign in with Google or email → 2) Book your section → 3) Pay via MTN MoMo (680105840 · Severin Noubouossie) or Bank Card (Stripe) → 4) Confirm your license for activation.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openSignInModal()}
              className="btn shrink-0"
            >
              {lang === 'fr'
                ? 'Se connecter / Créer un compte →'
                : lang === 'de'
                  ? 'Jetzt anmelden / Konto erstellen →'
                  : 'Sign In / Create Account →'}
            </button>
          </div>
        </div>
      ) : !user.emailVerified ? (
        <div className="rounded-[12px] border-2 border-[var(--dm-gold)]/60 bg-[var(--dm-gold-soft)] p-5 text-sm text-[var(--dm-ink)]">
          <div className="font-display text-base font-bold">
            {lang === 'fr'
              ? 'Vérifiez votre adresse e-mail pour continuer la réservation'
              : lang === 'de'
                ? 'Bitte bestätige deine E-Mail-Adresse für die Buchung'
                : 'Verify your email address before booking'}
          </div>
          <p className="mt-1 text-xs text-[var(--dm-ink-soft)]">
            {lang === 'fr'
              ? `Un lien de confirmation a été envoyé à ${user.email}. Cliquez dessus puis actualisez ci-dessous.`
              : lang === 'de'
                ? `Ein Bestätigungslink wurde an ${user.email} gesendet. Klicke darauf und aktualisiere unten.`
                : `A verification link was sent to ${user.email}. Confirm your inbox, then click Refresh below.`}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={async () => {
                try {
                  await sendEmailVerification(user);
                  setVerifyMsg(
                    lang === 'fr'
                      ? 'E-mail de vérification renvoyé.'
                      : lang === 'de'
                        ? 'Bestätigungs-E-Mail erneut gesendet.'
                        : 'Verification email sent.',
                  );
                } catch (err) {
                  setVerifyMsg(err instanceof Error ? err.message : 'Could not resend email.');
                }
              }}
              className="btn small"
            >
              {lang === 'fr'
                ? 'Renvoyer l’e-mail'
                : lang === 'de'
                  ? 'E-Mail erneut senden'
                  : 'Resend Verification Email'}
            </button>
            <button
              type="button"
              onClick={async () => {
                const ok = await refreshVerifiedAuthState();
                if (!ok) {
                  setVerifyMsg(
                    lang === 'fr'
                      ? 'E-mail non encore vérifié. Vérifiez votre boîte de réception.'
                      : lang === 'de'
                        ? 'Noch nicht bestätigt. Bitte Postfach prüfen.'
                        : 'Email not verified yet. Please check your inbox.',
                  );
                }
              }}
              className="btn outline small"
            >
              {lang === 'fr'
                ? 'J’ai vérifié — Actualiser ✓'
                : lang === 'de'
                  ? 'Bestätigt — Aktualisieren ✓'
                  : 'I Have Verified — Refresh ✓'}
            </button>
          </div>
          {verifyMsg && <p className="mt-2 text-xs font-bold">{verifyMsg}</p>}
        </div>
      ) : pendingForLevel ? (
        <div className="rounded-[12px] border-2 border-[var(--dm-oxblood)] bg-[var(--dm-paper-raised)] p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center rounded-[6px] bg-[var(--dm-gold-soft)] px-2.5 py-1 text-[11px] font-extrabold text-[var(--dm-oxblood)]">
                {pendingForLevel.status === 'paid'
                  ? lang === 'fr'
                    ? 'PAIEMENT DÉCLARÉ — EN ATTENTE D’ACTIVATION'
                    : lang === 'de'
                      ? 'ZAHLUNG GEMELDET — AKTIVIERUNG LÄUFT'
                      : 'PAYMENT SUBMITTED — PENDING ACTIVATION'
                  : lang === 'fr'
                    ? 'EN ATTENTE DE CONFIRMATION ADMIN'
                    : lang === 'de'
                      ? 'WARTET AUF ADMIN-AKTIVIERUNG'
                      : 'PENDING ADMIN ACTIVATION'}
              </span>
              <h3 className="font-display mt-2 text-xl font-extrabold text-[var(--dm-ink)]">
                {lang === 'fr'
                  ? `Section ${pendingForLevel.cefrLevel} réservée — Effectuez le paiement et envoyez votre licence`
                  : lang === 'de'
                    ? `Bereich ${pendingForLevel.cefrLevel} gebucht — Bezahlen & Lizenz senden`
                    : `Section ${pendingForLevel.cefrLevel} Booked — Pay & Send Your License`}
              </h3>
            </div>
            <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-4 py-2 text-right">
              <div className="text-[11px] font-bold uppercase text-[var(--dm-ink-soft)]">
                {lang === 'fr' ? 'Montant à payer' : lang === 'de' ? 'Betrag' : 'Amount Due'}
              </div>
              <div className="font-display text-lg font-extrabold text-[var(--dm-oxblood)]">
                {pendingForLevel.amountFcfa.toLocaleString('fr-FR')} FCFA
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {/* Payment Method Choice: MTN MoMo OR Carte Bancaire (Stripe) */}
            <div className="rounded-[10px] border border-[var(--dm-gold)]/55 bg-[var(--dm-gold-soft)] p-4 text-[var(--dm-ink)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-[11px] font-extrabold uppercase tracking-[1px] text-[var(--dm-oxblood)]">
                  {lang === 'fr'
                    ? 'Moyen de paiement'
                    : lang === 'de'
                      ? 'Zahlungsmethode'
                      : 'Payment Method'}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['MTN_MOMO', 'STRIPE'] as PaymentMethodType[]).map((mKey) => (
                    <button
                      key={mKey}
                      type="button"
                      onClick={() => {
                        setBookingPayMethod(mKey);
                        setBookingError('');
                      }}
                      className={`rounded-[6px] border px-2.5 py-1 text-[11px] font-bold transition ${
                        bookingPayMethod === mKey
                          ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white'
                          : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                      }`}
                    >
                      {mKey === 'MTN_MOMO'
                        ? 'MTN MoMo'
                        : lang === 'fr'
                          ? 'Carte Bancaire (Stripe)'
                          : lang === 'de'
                            ? 'Bankkarte (Stripe)'
                            : 'Bank Card (Stripe)'}
                    </button>
                  ))}
                </div>
              </div>

              {bookingPayMethod === 'STRIPE' ? (
                <div className="mt-3 space-y-3">
                  <div>
                    <div className="font-display text-base font-extrabold text-[var(--dm-ink)]">
                      {STRIPE_PAYMENT_DETAILS.providerLabel}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-[var(--dm-ink-soft)]">
                      {STRIPE_PAYMENT_DETAILS.acceptedCards}
                    </div>
                    <div className="mt-1 text-xs font-bold text-[var(--dm-oxblood)]">
                      {lang === 'fr'
                        ? `Montant : ${pendingForLevel.amountFcfa.toLocaleString('fr-FR')} FCFA`
                        : lang === 'de'
                          ? `Betrag: ${pendingForLevel.amountFcfa.toLocaleString('fr-FR')} FCFA`
                          : `Amount: ${pendingForLevel.amountFcfa.toLocaleString('fr-FR')} FCFA`}
                    </div>
                  </div>

                  {pendingForLevel.paymentMethod === 'STRIPE' &&
                  pendingForLevel.transactionId.startsWith('stripe:') ? (
                    <div className="rounded-[8px] border border-[var(--dm-forest)]/45 bg-[var(--dm-forest-soft)] p-3 text-xs font-semibold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
                      ✓{' '}
                      {lang === 'fr'
                        ? `Paiement par carte (Stripe) vérifié (${pendingForLevel.transactionId}). Envoyez votre licence sur WhatsApp pour finaliser l’activation.`
                        : lang === 'de'
                          ? `Kartenzahlung (Stripe) bestätigt (${pendingForLevel.transactionId}).`
                          : `Card payment (Stripe) verified (${pendingForLevel.transactionId}).`}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <button
                        type="button"
                        disabled={stripeBusy}
                        onClick={() =>
                          void handleStartStripeCheckout({
                            id: pendingForLevel.id,
                            cefrLevel: pendingForLevel.cefrLevel,
                            licenseCode: pendingForLevel.licenseCode,
                          })
                        }
                        className="btn w-full justify-center disabled:opacity-60"
                      >
                        {stripeBusy
                          ? '…'
                          : lang === 'fr'
                            ? `Payer ${pendingForLevel.amountFcfa.toLocaleString('fr-FR')} FCFA par Carte (Stripe) →`
                            : lang === 'de'
                              ? `${pendingForLevel.amountFcfa.toLocaleString('fr-FR')} FCFA per Karte (Stripe) zahlen →`
                              : `Pay ${pendingForLevel.amountFcfa.toLocaleString('fr-FR')} FCFA by Card (Stripe) →`}
                      </button>
                      {stripeEnabled === false && (
                        <p className="text-[11px] font-medium text-[var(--dm-ink-soft)]">
                          {lang === 'fr'
                            ? 'Note : l’administrateur doit renseigner STRIPE_SECRET_KEY dans Settings > Secrets pour activer le tunnel Stripe. MTN MoMo est actif immédiatement.'
                            : lang === 'de'
                              ? 'Hinweis: Für Stripe muss STRIPE_SECRET_KEY unter Settings > Secrets hinterlegt sein. MTN MoMo ist sofort aktiv.'
                              : 'Note: STRIPE_SECRET_KEY must be set in Settings > Secrets to open live Stripe Checkout. MTN MoMo is active right now.'}
                        </p>
                      )}
                    </div>
                  )}

                  {stripeFallbackUrl && (
                    <a
                      href={stripeFallbackUrl}
                      target="_top"
                      rel="noopener noreferrer"
                      className="btn outline small w-full justify-center"
                    >
                      {lang === 'fr'
                        ? 'Ouvrir la page de paiement Stripe →'
                        : lang === 'de'
                          ? 'Stripe-Zahlungsseite öffnen →'
                          : 'Open Stripe Checkout Page →'}
                    </a>
                  )}
                </div>
              ) : (
                <>
                  <div className="font-display mt-3 text-lg font-extrabold">
                    MTN: {MTN_PAYMENT_DETAILS.numberRaw}{' '}
                    <span className="text-xs font-semibold opacity-75">
                      (+237 {MTN_PAYMENT_DETAILS.numberDisplay})
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-semibold">
                    {lang === 'fr' ? 'Nom :' : lang === 'de' ? 'Name:' : 'Name:'}{' '}
                    <span className="text-[var(--dm-oxblood)]">
                      {MTN_PAYMENT_DETAILS.accountName}
                    </span>
                  </div>
                  <div className="mt-1 text-xs opacity-85">
                    {lang === 'fr'
                      ? `Montant exact : ${pendingForLevel.amountFcfa.toLocaleString('fr-FR')} FCFA`
                      : lang === 'de'
                        ? `Genauer Betrag: ${pendingForLevel.amountFcfa.toLocaleString('fr-FR')} FCFA`
                        : `Exact Amount: ${pendingForLevel.amountFcfa.toLocaleString('fr-FR')} FCFA`}
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleCopyValue('mtn', MTN_PAYMENT_DETAILS.numberRaw)}
                    className="btn outline small mt-3"
                  >
                    {bookingCopied === 'mtn'
                      ? lang === 'fr'
                        ? 'Numéro copié ✓'
                        : lang === 'de'
                          ? 'Kopiert ✓'
                          : 'Number Copied ✓'
                      : lang === 'fr'
                        ? 'Copier 680105840'
                        : lang === 'de'
                          ? '680105840 kopieren'
                          : 'Copy 680105840'}
                  </button>

                  <div className="mt-4 space-y-2 border-t border-[var(--dm-gold)]/30 pt-3">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={txIdInput}
                        onChange={(e) => setTxIdInput(e.target.value)}
                        placeholder={
                          lang === 'fr'
                            ? 'ID Transaction MoMo (optionnel)'
                            : lang === 'de'
                              ? 'MoMo-Transaktions-ID (optional)'
                              : 'MoMo Transaction ID (optional)'
                        }
                        className="flex-1 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2.5 py-1.5 text-xs text-[var(--dm-ink)]"
                      />
                      <button
                        type="button"
                        disabled={txBusy || !txIdInput.trim()}
                        onClick={() => void handleSavePaymentRef(pendingForLevel.id)}
                        className="font-display rounded-[8px] bg-[var(--dm-forest)] px-3 py-1.5 text-[11px] font-semibold text-white disabled:opacity-40"
                      >
                        {txBusy ? '…' : lang === 'fr' ? 'Enregistrer' : lang === 'de' ? 'Speichern' : 'Save Ref'}
                      </button>
                    </div>
                  </div>
                </>
              )}

              {pendingForLevel.transactionId && (
                <div className="mt-2 text-[11px] font-semibold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
                  ✓ Ref: {pendingForLevel.transactionId} ({pendingForLevel.paymentMethod})
                </div>
              )}
              {stripeNotice && (
                <div className="mt-2 rounded-[8px] border border-[var(--dm-forest)]/40 bg-[var(--dm-forest-soft)] px-3 py-2 text-xs font-semibold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
                  {stripeNotice}
                </div>
              )}
              {bookingError && (
                <div className="mt-2 rounded-[8px] border border-[var(--dm-oxblood)]/40 bg-[var(--dm-oxblood)]/10 px-3 py-2 text-xs font-semibold text-[var(--dm-oxblood)]">
                  {bookingError}
                </div>
              )}
            </div>

            {/* Generated License Code */}
            <div className="rounded-[10px] border border-[var(--dm-oxblood)]/35 bg-[var(--dm-paper)] p-4 text-[var(--dm-ink)]">
              <div className="text-[11px] font-extrabold uppercase tracking-[1px] text-[var(--dm-oxblood)]">
                {lang === 'fr'
                  ? 'Votre code licence à envoyer sur WhatsApp'
                  : lang === 'de'
                    ? 'Dein Lizenzcode für WhatsApp'
                    : 'Your Personal License Code'}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <code className="rounded-[8px] border border-[var(--dm-oxblood)]/30 bg-[var(--dm-paper-raised)] px-3 py-1.5 font-mono text-base font-extrabold tracking-wide text-[var(--dm-ink)]">
                  {pendingForLevel.licenseCode}
                </code>
                <button
                  type="button"
                  onClick={() => void handleCopyValue('license', pendingForLevel.licenseCode)}
                  className="btn outline small"
                >
                  {bookingCopied === 'license'
                    ? lang === 'fr'
                      ? 'Licence copiée ✓'
                      : lang === 'de'
                        ? 'Kopiert ✓'
                        : 'License Copied ✓'
                    : lang === 'fr'
                      ? 'Copier la licence'
                      : lang === 'de'
                        ? 'Lizenz kopieren'
                        : 'Copy License'}
                </button>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--dm-ink-soft)]">
                {bookingPayMethod === 'STRIPE'
                  ? lang === 'fr'
                    ? 'Après votre paiement par Carte Bancaire (Stripe), la référence est enregistrée automatiquement. Vous pouvez aussi envoyer ce code licence sur WhatsApp pour activation rapide.'
                    : lang === 'de'
                      ? 'Nach der Kartenzahlung (Stripe) wird deine Referenz automatisch gespeichert. Sende diesen Lizenzcode bei Bedarf auch über WhatsApp.'
                      : 'After paying by Bank Card (Stripe), your reference is recorded automatically. You can also send this license code on WhatsApp for quick activation.'
                  : lang === 'fr'
                    ? 'Après paiement sur MTN MoMo (680105840 · Severin Noubouossie), envoyez cette licence à l’administrateur sur WhatsApp. Dès que l’admin confirme le paiement et active la licence, votre accès Premium démarre automatiquement.'
                    : lang === 'de'
                      ? 'Sende diesen Lizenzcode nach der MTN-Zahlung per WhatsApp an den Admin. Sobald der Admin deine Zahlung bestätigt und die Lizenz aktiviert, startet dein Premium-Zugang automatisch.'
                      : 'After paying via MTN MoMo (680105840 · Severin Noubouossie), send this license to the admin on WhatsApp. Once the admin confirms payment and activates your license, your Premium course starts automatically.'}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <a
              href={`https://wa.me/${MTN_PAYMENT_DETAILS.whatsappIntl}?text=${encodeURIComponent(
                `Bonjour DER Deutschmentor,\nJ'ai réservé et payé la section Premium ${pendingForLevel.cefrLevel} (${pendingForLevel.amountFcfa.toLocaleString()} FCFA) par ${bookingPayMethod === 'STRIPE' ? 'Carte Bancaire (Stripe)' : 'MTN MoMo (680105840 - Severin Noubouossie)'}.\nNom : ${pendingForLevel.userName}\nEmail : ${pendingForLevel.userEmail}\nLicence : ${pendingForLevel.licenseCode}${pendingForLevel.transactionId ? `\nRéf transaction : ${pendingForLevel.transactionId}` : ''}\nMerci d'activer mon offre.`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              style={{ backgroundColor: '#25D366', color: '#0D2618' }}
            >
              {lang === 'fr'
                ? `Envoyer la licence (${pendingForLevel.licenseCode}) sur WhatsApp →`
                : lang === 'de'
                  ? `Lizenz (${pendingForLevel.licenseCode}) auf WhatsApp senden →`
                  : `Send License (${pendingForLevel.licenseCode}) on WhatsApp →`}
            </a>
            <span className="text-xs font-semibold text-[var(--dm-ink-soft)]">
              {lang === 'fr'
                ? 'L’administrateur reçoit un rappel toutes les 5 min jusqu’à l’activation.'
                : lang === 'de'
                  ? 'Admin wird alle 5 Min. bis zur Aktivierung benachrichtigt.'
                  : 'Admin receives pending alerts every 5 min until activated.'}
            </span>
          </div>
        </div>
      ) : (
        <div className="rounded-[12px] border-2 border-[var(--dm-oxblood)]/45 bg-[var(--dm-paper-raised)] p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <div className="eyebrow">
                {lang === 'fr'
                  ? `ÉTAPE 2 · RÉSERVER LA SECTION PREMIUM ${activeLevel}`
                  : lang === 'de'
                    ? `SCHRITT 2 · PREMIUM-BEREICH ${activeLevel} BUCHEN`
                    : `STEP 2 · BOOK PREMIUM ${activeLevel} SECTION`}
              </div>
              <h3 className="font-display mt-1 text-xl font-extrabold text-[var(--dm-ink)]">
                {lang === 'fr'
                  ? `Réserver Premium ${activeLevel} — ${formatFcfa(getLevelPriceFromSettings(courseSettings, activeLevel))}`
                  : lang === 'de'
                    ? `Premium ${activeLevel} buchen — ${formatFcfa(getLevelPriceFromSettings(courseSettings, activeLevel))}`
                    : `Book Premium ${activeLevel} — ${formatFcfa(getLevelPriceFromSettings(courseSettings, activeLevel))}`}
              </h3>
              <p className="mt-1 text-sm text-[var(--dm-ink-soft)]">
                {lang === 'fr'
                  ? `Connecté en tant que ${user.displayName || user.email}. Choisissez votre moyen de paiement : MTN Mobile Money (680105840 · Severin Noubouossie) ou Carte Bancaire (Stripe).`
                  : lang === 'de'
                    ? `Angemeldet als ${user.displayName || user.email}. Wähle deine Zahlungsart: MTN Mobile Money (680105840 · Severin Noubouossie) oder Bankkarte (Stripe).`
                    : `Signed in as ${user.displayName || user.email}. Choose your payment method: MTN Mobile Money (680105840 · Severin Noubouossie) or Bank Card (Stripe).`}
              </p>
              {rejectedForLevel && (
                <p className="mt-2 text-xs font-bold text-[var(--dm-oxblood)]">
                  {lang === 'fr'
                    ? `Dernière demande (${rejectedForLevel.licenseCode}) refusée : ${rejectedForLevel.adminNote || 'Paiement non confirmé'}. Vous pouvez créer une nouvelle réservation.`
                    : lang === 'de'
                      ? `Letzte Anfrage (${rejectedForLevel.licenseCode}) abgelehnt: ${rejectedForLevel.adminNote || 'Zahlung nicht bestätigt'}. Du kannst neu buchen.`
                      : `Previous request (${rejectedForLevel.licenseCode}) was rejected: ${rejectedForLevel.adminNote || 'Payment not confirmed'}. You can book again below.`}
                </p>
              )}
              {otherPendingBookings.length > 0 && (
                <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[var(--dm-ink-soft)]">
                    {lang === 'fr'
                      ? 'Réservation(s) en attente :'
                      : lang === 'de'
                        ? 'Offene Buchung(en):'
                        : 'Your other pending booking(s):'}
                  </span>
                  {otherPendingBookings.map((ob) => (
                    <button
                      key={ob.id}
                      type="button"
                      onClick={() => selectLevel(ob.cefrLevel)}
                      className="rounded-[6px] border border-[var(--dm-oxblood)]/40 bg-[var(--dm-gold-soft)] px-2.5 py-1 font-bold text-[var(--dm-oxblood)]"
                    >
                      {ob.cefrLevel} ({ob.licenseCode})
                    </button>
                  ))}
                </div>
              )}
              {stripeNotice && (
                <div className="mt-2 rounded-[8px] border border-[var(--dm-gold)]/50 bg-[var(--dm-gold-soft)] px-3 py-2 text-xs font-semibold text-[var(--dm-ink)]">
                  {stripeNotice}
                </div>
              )}
              {bookingError && (
                <div className="mt-2 rounded-[8px] border border-[var(--dm-oxblood)]/40 bg-[var(--dm-oxblood)]/10 px-3 py-2 text-xs font-semibold text-[var(--dm-oxblood)]">
                  {bookingError}
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                disabled={bookingBusy || stripeBusy}
                onClick={() => void handleBookSection('MTN_MOMO')}
                className="btn shrink-0 disabled:opacity-60"
              >
                {bookingBusy && bookingPayMethod === 'MTN_MOMO'
                  ? '…'
                  : lang === 'fr'
                    ? `Réserver & Payer par MTN MoMo →`
                    : lang === 'de'
                      ? `Per MTN MoMo buchen →`
                      : `Book & Pay via MTN MoMo →`}
              </button>
              <button
                type="button"
                disabled={bookingBusy || stripeBusy}
                onClick={() => void handleBookSection('STRIPE')}
                className="btn outline shrink-0 disabled:opacity-60"
              >
                {stripeBusy || (bookingBusy && bookingPayMethod === 'STRIPE')
                  ? '…'
                  : lang === 'fr'
                    ? `Carte Bancaire (Stripe) →`
                    : lang === 'de'
                      ? `Bankkarte (Stripe) →`
                      : `Bank Card (Stripe) →`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Visible Checkpoints & Final Exam Preview for All Students (even before level activation) */}
      {!levelAccessGranted && (
        <div className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-[0_1px_0_rgba(28,26,23,0.05)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="eyebrow">
                {lang === 'fr'
                  ? `EXAMENS DU NIVEAU ${activeLevel} · CHECKPOINTS & EXAMEN FINAL`
                  : lang === 'de'
                    ? `PRÜFUNGEN ${activeLevel} · CHECKPOINTS & ABSCHLUSSPRÜFUNG`
                    : `${activeLevel} ASSESSMENTS · CHECKPOINTS & FINAL EXAM`}
              </div>
              <h3 className="font-display mt-1 text-lg font-extrabold text-[var(--dm-ink)]">
                {lang === 'fr'
                  ? `Checkpoints intermédiaires & Examen Final 4 compétences (${activeLevel})`
                  : lang === 'de'
                    ? `Zwischen-Checkpoints & 4-teilige Abschlussprüfung (${activeLevel})`
                    : `Module Checkpoints & 4-Skill Final Exam (${activeLevel})`}
              </h3>
            </div>
            <span className="rounded-[6px] border border-[var(--dm-oxblood)]/35 bg-[var(--dm-gold-soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--dm-oxblood)]">
              {lang === 'fr'
                ? 'Correction IA Admin · Certificat · E-mail'
                : lang === 'de'
                  ? 'Admin-KI-Korrektur · Zertifikat · E-Mail'
                  : 'Admin AI Review · Certificate · Email'}
            </span>
          </div>
          <p className="mt-1.5 text-xs text-[var(--dm-ink-soft)]">
            {lang === 'fr'
              ? `Chaque Checkpoint et l’Examen Final testent Lesen, Hören, Schreiben et Sprechen (100 pts, seuil ${courseSettings.examPassMark} %). Après vérification Admin, votre certificat officiel de résultat (ou de niveau) vous est transféré et envoyé par e-mail.`
              : lang === 'de'
                ? `Jeder Checkpoint und die Abschlussprüfung testen Lesen, Hören, Schreiben und Sprechen (100 Pkt., Bestehen ab ${courseSettings.examPassMark} %). Nach Admin-Prüfung erhalten Sie Ihr Ergebnis- oder Niveauzertifikat per E-Mail.`
                : `Every Checkpoint and the Final Exam test Lesen, Hören, Schreiben, and Sprechen (100 pts, pass ≥ ${courseSettings.examPassMark}%). After Admin verification, your official Result or Level Certificate is transferred and emailed to you.`}
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {levelExams.map((ex) => {
              const isFinal = ex.examType === 'final';
              const exTitle = lang === 'fr' ? ex.titleFr : lang === 'de' ? ex.titleDe : ex.titleEn;
              return (
                <div
                  key={ex.key}
                  className={`rounded-[10px] border p-4 ${
                    isFinal
                      ? 'border-[var(--dm-oxblood)]/45 bg-[var(--dm-gold-soft)]'
                      : 'border-[var(--dm-line)] bg-[var(--dm-paper)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-[11px] font-bold uppercase tracking-wider text-[var(--dm-oxblood)]">
                      {isFinal
                        ? lang === 'fr'
                          ? 'EXAMEN FINAL · CERTIFICAT DE NIVEAU'
                          : lang === 'de'
                            ? 'ABSCHLUSSPRÜFUNG · ZERTIFIKAT'
                            : 'FINAL EXAM · LEVEL CERTIFICATE'
                        : lang === 'fr'
                          ? `CHECKPOINT ${ex.checkpointNumber} · APRÈS MODULE ${ex.afterModuleId}`
                          : lang === 'de'
                            ? `CHECKPOINT ${ex.checkpointNumber} · NACH MODUL ${ex.afterModuleId}`
                            : `CHECKPOINT ${ex.checkpointNumber} · AFTER MODULE ${ex.afterModuleId}`}
                    </span>
                    <span className="text-xs font-bold text-[var(--dm-ink-soft)]">
                      🔒 {isFinal ? '100 pts' : `M${ex.afterModuleId}`}
                    </span>
                  </div>
                  <div className="font-display mt-1 text-sm font-bold text-[var(--dm-ink)]">
                    {exTitle}
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5 text-[11px] font-semibold text-[var(--dm-ink-soft)]">
                    <span className="rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2 py-0.5">
                      Lesen 25
                    </span>
                    <span className="rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2 py-0.5">
                      Hören 25
                    </span>
                    <span className="rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2 py-0.5">
                      Schreiben 25
                    </span>
                    <span className="rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2 py-0.5">
                      Sprechen 25
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Workspace Tabs (Unlocked after Admin License Activation) */}
      {levelAccessGranted && (
        <>
      <div className="flex flex-wrap gap-2">
        {(Object.keys(tabLabels) as PremiumTab[]).map((tabKey) => {
            const active = activeTab === tabKey;
            return (
              <button
                key={tabKey}
                type="button"
                onClick={() => setActiveTab(tabKey)}
                className={`font-display rounded-[8px] border px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white dark:text-[#0B1120]'
                    : 'border-[var(--dm-line)] bg-[var(--dm-paper-raised)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                }`}
              >
                {tabLabels[tabKey]}
              </button>
            );
          })}
      </div>

      {/* TAB 1: MODULES & LESSON WORKSPACE */}
      {activeTab === 'modules' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Module Navigator */}
          <div className="space-y-3 lg:col-span-4">
            <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-4 shadow-[0_1px_0_rgba(28,26,23,0.05)]">
              <div className="flex flex-wrap gap-1.5">
                {(['ALL', ...curriculum.phaseCodes] as string[]).map((ph) => {
                  const label =
                    ph === 'ALL'
                      ? copy.phaseAll(totalModulesCount)
                      : curriculum.phaseLabels[lang][ph] ?? ph;
                  return (
                    <button
                      key={ph}
                      type="button"
                      onClick={() => setPhaseFilter(ph)}
                      className={`font-display rounded-[8px] px-2.5 py-1.5 text-[11px] font-semibold transition ${
                        phaseFilter === ph
                          ? 'bg-[var(--dm-oxblood)] text-white dark:text-[#0B1120]'
                          : 'bg-[var(--dm-paper)] text-[var(--dm-ink-soft)] hover:text-[var(--dm-ink)]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {lockNotice && (
                <div
                  role="alert"
                  className="mt-3 rounded-[8px] border border-[var(--dm-oxblood)]/45 bg-[var(--dm-gold-soft)] px-3 py-2 text-xs font-bold text-[var(--dm-oxblood)]"
                >
                  🔒 {lockNotice}
                </div>
              )}

              <div className="mt-3 max-h-[680px] space-y-2 overflow-y-auto pr-1">
                {filteredModules.map((mod) => {
                  const isSelected = mod.id === currentModule.id;
                  const isDone = isModuleCompletedStrict(mod);
                  const unlocked = isModuleUnlocked(mod.id);
                  const modRec = moduleProgressMap[mod.code];
                  const hasCheckpointAfter = checkpointAfterIds.includes(mod.id);
                  const cpSpec = hasCheckpointAfter
                    ? levelExams.find((e) => e.examType === 'checkpoint' && e.afterModuleId === mod.id)
                    : undefined;
                  const cpPassed =
                    cpSpec &&
                    examSubmissions.some(
                      (s) =>
                        s.level === cpSpec.level &&
                        s.examType === cpSpec.examType &&
                        s.checkpointNumber === cpSpec.checkpointNumber &&
                        s.passed &&
                        s.transferredToStudent,
                    );
                  return (
                    <div key={mod.code} className="space-y-1.5">
                      <button
                        type="button"
                        onClick={() => openModule(mod.id)}
                        className={`w-full rounded-[10px] border p-3 text-left transition ${
                          !unlocked
                            ? 'border-[var(--dm-line)] bg-[var(--dm-paper)] opacity-75'
                            : isSelected
                              ? 'border-[var(--dm-oxblood)] bg-[var(--dm-gold-soft)]'
                              : 'border-[var(--dm-line)] bg-[var(--dm-paper-raised)] hover:border-[var(--dm-oxblood)]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-[11px] font-bold text-[var(--dm-oxblood)]">
                            M{mod.id} · {mod.phase === 'EXAM' ? 'Examen' : mod.phase}
                          </span>
                          <div className="flex items-center gap-2 text-[10px] font-bold">
                            {modRec && modRec.exerciseScorePct > 0 && (
                              <span className="text-[var(--dm-ink-soft)]">
                                {modRec.exerciseScorePct}%
                              </span>
                            )}
                            {!unlocked && (
                              <span className="text-[var(--dm-oxblood)]">🔒</span>
                            )}
                            {isDone && (
                              <span className="text-[var(--dm-forest)] dark:text-[#A6D3BF]">
                                ✓ OK
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="font-display mt-1 text-sm font-semibold text-[var(--dm-ink)]">
                          {mod.titleDe}
                        </div>
                        <div className="text-xs text-[var(--dm-ink-soft)]">
                          {!unlocked
                            ? lang === 'fr'
                              ? 'Terminez d’abord le module précédent'
                              : lang === 'de'
                                ? 'Zuerst vorheriges Modul abschließen'
                                : 'Terminez d’abord le module précédent'
                            : lang === 'fr'
                              ? mod.titleFr
                              : lang === 'en'
                                ? mod.titleEn
                                : mod.grammarFocus}
                        </div>
                      </button>

                      {cpSpec && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveCheckpointKey(cpSpec.key);
                            setActiveTab('exams');
                          }}
                          className={`flex w-full items-center justify-between rounded-[8px] border px-3 py-1.5 text-left text-[11px] font-bold transition ${
                            cpPassed
                              ? 'border-[var(--dm-forest)]/40 bg-[var(--dm-forest-soft)] text-[var(--dm-forest)] dark:text-[#A6D3BF]'
                              : 'border-[var(--dm-gold)]/50 bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)] hover:border-[var(--dm-oxblood)]'
                          }`}
                        >
                          <span>
                            ⚑{' '}
                            {lang === 'fr'
                              ? cpSpec.titleFr
                              : lang === 'de'
                                ? cpSpec.titleDe
                                : cpSpec.titleEn}
                          </span>
                          <span>{cpPassed ? '✓' : !isAdmin && !isDone ? '🔒' : '→'}</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Active Module Lesson Workspace */}
          <div className="space-y-5 lg:col-span-8">
            {!isModuleUnlocked(currentModule.id) ? (
              <div className="rounded-[10px] border border-[var(--dm-oxblood)]/35 bg-[var(--dm-paper-raised)] p-8 text-center shadow-[0_1px_0_rgba(28,26,23,0.05)]">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-[10px] bg-[var(--dm-gold-soft)] text-xl">
                  🔒
                </div>
                <h3 className="font-display mt-3 text-lg font-bold text-[var(--dm-ink)]">
                  {activeLevel} Module {currentModule.id} — {currentModule.titleDe}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm font-semibold text-[var(--dm-oxblood)]">
                  {getModuleLockReason(currentModule.id)}
                </p>
                <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[var(--dm-ink-soft)]">
                  {lang === 'fr'
                    ? `Règle de progression : toutes les leçons du module précédent doivent être validées et le quiz doit atteindre au moins ${courseSettings.modulePassMarkPct} %.`
                    : lang === 'de'
                      ? `Lernregel: Alle Lektionen des vorherigen Moduls müssen abgeschlossen und das Quiz mit mind. ${courseSettings.modulePassMarkPct} % bestanden sein.`
                      : `Progression rule: all lessons of the previous module must be checked off and exercises must reach at least ${courseSettings.modulePassMarkPct}%.`}
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const highest =
                        [...curriculum.modules].reverse().find((m) => isModuleUnlocked(m.id))?.id ?? 1;
                      openModule(highest);
                    }}
                    className="font-display rounded-[8px] bg-[var(--dm-oxblood)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--dm-oxblood-dark)]"
                  >
                    {lang === 'fr' ? 'Aller au module disponible →' : lang === 'de' ? 'Zum freien Modul →' : 'Go to Unlocked Module →'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('progress')}
                    className="font-display rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-4 py-2 text-xs font-semibold text-[var(--dm-ink)]"
                  >
                    {lang === 'fr' ? 'Voir mon parcours' : lang === 'de' ? 'Lernpfad ansehen' : 'View Progress Path'}
                  </button>
                </div>
              </div>
            ) : (
              <>
                {(() => {
                  const modLessonsDone = moduleProgressMap[currentModule.code]?.lessonsDone ?? [];
                  const modQuizPct = moduleProgressMap[currentModule.code]?.exerciseScorePct ?? 0;
                  const skillSteps: { id: ModuleSkillTab; label: string; done?: boolean }[] = [
                    {
                      id: 'overview',
                      label:
                        lang === 'fr'
                          ? '1. Aperçu & Grammaire'
                          : lang === 'de'
                            ? '1. Überblick & Grammatik'
                            : '1. Overview & Grammar',
                      done:
                        currentModule.chapters.length > 0 &&
                        currentModule.chapters.every((_, i) => modLessonsDone.includes(`ch_${i}`)),
                    },
                    {
                      id: 'reading',
                      label:
                        lang === 'fr'
                          ? '2. Lecture & Leçons'
                          : lang === 'de'
                            ? '2. Lesen & Lektionen'
                            : '2. Reading & Lessons',
                      done: modLessonsDone.includes('reading'),
                    },
                    {
                      id: 'listening',
                      label:
                        lang === 'fr'
                          ? '3. Écoute'
                          : lang === 'de'
                            ? '3. Hören'
                            : '3. Listening',
                      done: modLessonsDone.includes('listening'),
                    },
                    {
                      id: 'talking',
                      label:
                        lang === 'fr'
                          ? '4. Parler & Prononciation'
                          : lang === 'de'
                            ? '4. Sprechen & Aussprache'
                            : '4. Talking & Pronunciation',
                    },
                    {
                      id: 'writing',
                      label:
                        lang === 'fr'
                          ? '5. Écrire & Culture'
                          : lang === 'de'
                            ? '5. Schreiben & Kultur'
                            : '5. Writing & Culture',
                    },
                    {
                      id: 'quiz',
                      label:
                        lang === 'fr'
                          ? '6. Quiz du module'
                          : lang === 'de'
                            ? '6. Modulquiz'
                            : '6. Module Quiz',
                      done: modQuizPct >= courseSettings.modulePassMarkPct,
                    },
                  ];
                  const curStepIdx = skillSteps.findIndex((s) => s.id === activeModuleSkill);
                  const prevStep = curStepIdx > 0 ? skillSteps[curStepIdx - 1] : null;
                  const nextStep =
                    curStepIdx >= 0 && curStepIdx < skillSteps.length - 1
                      ? skillSteps[curStepIdx + 1]
                      : null;
                  const nextModObj = curriculum.modules.find((m) => m.id === currentModule.id + 1);

                  return (
                    <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 sm:p-6 shadow-[0_1px_0_rgba(28,26,23,0.05)]">
                      {/* Module Header */}
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--dm-line)] pb-4">
                        <div>
                          <div className="font-display text-[11px] font-bold uppercase tracking-[1.4px] text-[var(--dm-oxblood)]">
                            {activeLevel} · Module {currentModule.id} / {totalModulesCount} ·{' '}
                            {currentModule.phase === 'EXAM' ? 'Préparation Examen' : currentModule.phase}
                            {currentModule.duration ? ` · ⏱ ${currentModule.duration}` : ''}
                          </div>
                          <h3 className="font-display mt-1 text-xl font-bold text-[var(--dm-ink)]">
                            {currentModule.titleDe}
                          </h3>
                          <div className="text-sm text-[var(--dm-ink-soft)]">
                            {lang === 'fr' ? currentModule.titleFr : currentModule.titleEn}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleModuleDone(currentModule)}
                          className={`font-display shrink-0 whitespace-nowrap rounded-[8px] px-4 py-2 text-xs font-semibold transition ${
                            isModuleCompletedStrict(currentModule)
                              ? 'bg-[var(--dm-forest)] text-white'
                              : 'border border-[var(--dm-oxblood)] bg-[var(--dm-paper-raised)] text-[var(--dm-oxblood)] hover:bg-[var(--dm-gold-soft)]'
                          }`}
                        >
                          {isModuleCompletedStrict(currentModule) ? copy.markedDone : copy.markDone}
                        </button>
                      </div>

                      {/* Focused Skill Sub-Tabs (One section at a time so nothing feels packed) */}
                      <div
                        className="mt-4 flex flex-wrap gap-2 border-b border-[var(--dm-line)] pb-4"
                        role="tablist"
                        aria-label="Module Skills"
                      >
                        {skillSteps.map((st) => {
                          const isAct = activeModuleSkill === st.id;
                          return (
                            <button
                              key={st.id}
                              type="button"
                              role="tab"
                              aria-selected={isAct}
                              onClick={() => setActiveModuleSkill(st.id)}
                              className={`font-display inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[8px] border px-3 py-2 text-xs font-semibold transition ${
                                isAct
                                  ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white dark:text-[#0B1120]'
                                  : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                              }`}
                            >
                              <span>{st.label}</span>
                              {st.done && (
                                <span
                                  className={
                                    isAct
                                      ? 'text-white/90'
                                      : 'text-[var(--dm-forest)] dark:text-[#A6D3BF]'
                                  }
                                >
                                  ✓
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* SKILL 1: OVERVIEW, GRAMMAR & VOCAB */}
                      {activeModuleSkill === 'overview' && (
                        <div className="mt-5 space-y-5">
                          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4">
                              <div className="flex items-center justify-between gap-2">
                                <div className="font-display text-xs font-bold uppercase tracking-wide text-[var(--dm-oxblood)]">
                                  {copy.chapters}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => markAllLessonsDone(currentModule)}
                                  className="text-[11px] font-bold text-[var(--dm-forest)] underline dark:text-[#A6D3BF]"
                                >
                                  {lang === 'fr' ? 'Tout valider ✓' : lang === 'de' ? 'Alle abhaken ✓' : 'Check all ✓'}
                                </button>
                              </div>
                              <ul className="mt-2.5 space-y-1.5 text-xs text-[var(--dm-ink)]">
                                {currentModule.chapters.map((ch, idx) => {
                                  const key = `ch_${idx}`;
                                  const checked = modLessonsDone.includes(key);
                                  return (
                                    <li key={key}>
                                      <label className="flex cursor-pointer items-start gap-2 rounded-[6px] px-1.5 py-1 hover:bg-[var(--dm-paper-raised)]">
                                        <input
                                          type="checkbox"
                                          checked={checked}
                                          onChange={() => toggleLessonItem(currentModule, key)}
                                          className="mt-0.5 accent-[var(--dm-forest)]"
                                        />
                                        <span className={checked ? 'line-through opacity-75' : ''}>
                                          {ch}
                                        </span>
                                      </label>
                                    </li>
                                  );
                                })}
                                <li>
                                  <label className="flex cursor-pointer items-start gap-2 rounded-[6px] px-1.5 py-1 hover:bg-[var(--dm-paper-raised)]">
                                    <input
                                      type="checkbox"
                                      checked={modLessonsDone.includes('reading')}
                                      onChange={() => toggleLessonItem(currentModule, 'reading')}
                                      className="mt-0.5 accent-[var(--dm-forest)]"
                                    />
                                    <span className={modLessonsDone.includes('reading') ? 'line-through opacity-75' : ''}>
                                      {copy.reading}
                                    </span>
                                  </label>
                                </li>
                                <li>
                                  <label className="flex cursor-pointer items-start gap-2 rounded-[6px] px-1.5 py-1 hover:bg-[var(--dm-paper-raised)]">
                                    <input
                                      type="checkbox"
                                      checked={modLessonsDone.includes('listening')}
                                      onChange={() => toggleLessonItem(currentModule, 'listening')}
                                      className="mt-0.5 accent-[var(--dm-forest)]"
                                    />
                                    <span className={modLessonsDone.includes('listening') ? 'line-through opacity-75' : ''}>
                                      {copy.listening}
                                    </span>
                                  </label>
                                </li>
                              </ul>
                              <div className="mt-2 text-[11px] font-semibold text-[var(--dm-ink-soft)]">
                                {lang === 'fr'
                                  ? `Seuil Modultest requis : ${courseSettings.modulePassMarkPct} %`
                                  : lang === 'de'
                                    ? `Erforderlicher Modultest: ${courseSettings.modulePassMarkPct} %`
                                    : `Required Modultest score: ${courseSettings.modulePassMarkPct}%`}
                              </div>
                            </div>

                            <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4">
                              <div className="font-display text-xs font-bold uppercase tracking-wide text-[var(--dm-oxblood)]">
                                {copy.objectives}
                              </div>
                              <p className="mt-2 text-xs leading-relaxed text-[var(--dm-ink)]">
                                <strong>DE:</strong> {currentModule.objectiveDe}
                              </p>
                              <p className="mt-1.5 text-xs leading-relaxed text-[var(--dm-ink-soft)]">
                                <strong>{lang === 'en' ? 'EN:' : 'FR:'}</strong>{' '}
                                {lang === 'en' ? currentModule.objectiveEn : currentModule.objectiveFr}
                              </p>
                              {currentModule.objectivesList && currentModule.objectivesList.length > 0 && (
                                <ul className="mt-2.5 space-y-1 border-t border-[var(--dm-line)] pt-2 text-[11px] text-[var(--dm-ink)]">
                                  {currentModule.objectivesList.map((objItem, oIdx) => (
                                    <li key={oIdx} className="flex items-start gap-1.5">
                                      <span className="mt-0.5 font-bold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
                                        ✓
                                      </span>
                                      <span>{objItem}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </div>

                          {/* Explanation & Grammar Focus */}
                          <div className="rounded-[10px] border border-[var(--dm-line)] p-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="font-display text-xs font-bold uppercase tracking-wide text-[var(--dm-oxblood)]">
                                {copy.explanation}
                              </div>
                              <div className="flex items-center gap-1" role="group" aria-label="Explanation language">
                                {(['fr', 'en', 'de'] as const).map((code) => (
                                  <button
                                    key={code}
                                    type="button"
                                    onClick={() => setGrammarLang(code)}
                                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase transition ${
                                      grammarLang === code
                                        ? 'bg-[var(--dm-oxblood)] text-white'
                                        : 'border border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink-soft)] hover:border-[var(--dm-oxblood)]'
                                    }`}
                                  >
                                    {code}
                                  </button>
                                ))}
                              </div>
                            </div>
                            <p className="mt-2.5 text-sm leading-relaxed text-[var(--dm-ink)]">
                              {getModuleExplanation(currentModule, grammarLang)}
                            </p>
                            {grammarLang !== 'de' && (
                              <p className="mt-2 text-xs leading-relaxed text-[var(--dm-ink-soft)]">
                                <strong>DE:</strong> {currentModule.explanationDe}
                              </p>
                            )}

                            <div className="mt-4 rounded-[10px] border border-[var(--dm-gold)]/35 bg-[var(--dm-gold-soft)] p-3.5">
                              <div className="font-display text-xs font-bold text-[var(--dm-ink)]">
                                {copy.grammarRule}: {currentModule.grammarFocus}
                              </div>
                              <div className="mt-1 text-sm font-medium text-[var(--dm-ink-soft)]">
                                {currentModule.grammarRule}
                              </div>
                            </div>

                            {currentModule.grammarDeepDive && currentModule.grammarDeepDive.length > 0 && (
                              <div className="mt-4 space-y-3 border-t border-[var(--dm-line)] pt-4">
                                <div className="font-display text-[11px] font-bold uppercase tracking-[1.2px] text-[var(--dm-oxblood)]">
                                  {grammarLang === 'fr'
                                    ? 'Grammaire détaillée & Pièges francophones'
                                    : grammarLang === 'de'
                                      ? 'Grammatik im Detail & Stolpersteine'
                                      : 'Detailed Grammar & Francophone Pitfalls'}
                                </div>
                                {currentModule.grammarDeepDive.map((gd, gdIdx) => (
                                  <div
                                    key={gdIdx}
                                    className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3.5 space-y-2"
                                  >
                                    <div className="font-display text-xs font-bold text-[var(--dm-ink)]">
                                      {gd.title}
                                    </div>
                                    <p className="text-xs leading-relaxed text-[var(--dm-ink)]">
                                      {grammarLang === 'en' ? gd.ruleEn : gd.ruleFr}
                                    </p>
                                    <div className="rounded-[8px] border border-amber-500/40 bg-[#FFFBEB] px-3 py-2 text-xs text-[var(--dm-ink)] dark:bg-[#422006]">
                                      <span className="font-bold text-[#B45309] dark:text-[#FCD34D]">⚠️ Achtung: </span>
                                      {gd.achtung}
                                    </div>
                                    <div className="rounded-[8px] border border-[var(--dm-forest)]/30 bg-[var(--dm-forest-soft)] px-3 py-2 text-xs text-[var(--dm-ink)]">
                                      <span className="font-bold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
                                        💡 {grammarLang === 'en' ? 'Memory Trick: ' : 'Astuce : '}
                                      </span>
                                      {gd.memoryTrick}
                                    </div>
                                    {gd.examples.length > 0 && (
                                      <div className="flex flex-wrap gap-1.5 pt-1">
                                        {gd.examples.map((gdEx, exIdx) => (
                                          <button
                                            key={exIdx}
                                            type="button"
                                            onClick={() =>
                                              playAudio(gdEx, { level: activeLevel, mode: 'vocab' })
                                            }
                                            className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2.5 py-1 text-left text-[11px] font-medium text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]"
                                          >
                                            <Volume2 className="h-3.5 w-3.5 shrink-0 text-[var(--dm-oxblood)]" />
                                            <span>{gdEx}</span>
                                          </button>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Examples with Audio */}
                          <div>
                            <div className="font-display text-xs font-bold uppercase tracking-wide text-[var(--dm-oxblood)]">
                              {copy.examples}
                            </div>
                            <div className="mt-2 space-y-2.5">
                              {currentModule.examples.map((ex, i) => (
                                <div
                                  key={i}
                                  className="flex items-start justify-between gap-3 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3"
                                >
                                  <div>
                                    <div className="text-sm font-semibold text-[var(--dm-ink)]">{ex.de}</div>
                                    <div className="mt-0.5 text-xs text-[var(--dm-ink-soft)]">
                                      {lang === 'en' ? ex.en : ex.fr}
                                    </div>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      playAudio(ex.de, { level: activeLevel, mode: 'vocab' })
                                    }
                                    aria-label="Audio"
                                    className="inline-flex shrink-0 items-center justify-center rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2.5 py-1 text-xs font-semibold text-[var(--dm-oxblood)] hover:border-[var(--dm-oxblood)]"
                                  >
                                    <Volume2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Module Key Vocabulary */}
                          <div>
                            <div className="font-display text-xs font-bold uppercase tracking-wide text-[var(--dm-oxblood)]">
                              {copy.vocabKey}
                            </div>
                            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {currentModule.keyVocab.map((kv) => (
                                <div
                                  key={kv.de}
                                  className="flex items-center justify-between gap-2 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-xs"
                                >
                                  <div>
                                    <div className="font-bold text-[var(--dm-ink)]">{kv.de}</div>
                                    <div className="text-[var(--dm-ink-soft)]">
                                      {lang === 'en' ? kv.en : kv.fr}
                                    </div>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      playAudio(kv.de, { level: activeLevel, mode: 'vocab' })
                                    }
                                    aria-label="Audio"
                                    className="inline-flex items-center justify-center rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2 py-1 text-[var(--dm-oxblood)]"
                                  >
                                    <Volume2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Uploaded Audio & PDF Study Materials for this CEFR Level */}
                          {(() => {
                            const levelMediaModules = publishedExamMediaModules.filter(
                              (m) => m.cefrLevel === activeLevel,
                            );
                            if (levelMediaModules.length === 0) return null;
                            return (
                              <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-3">
                                <div className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wide text-[var(--dm-oxblood)]">
                                  <Headphones className="h-4 w-4" />
                                  <span>
                                    {lang === 'fr'
                                      ? `Ressources Audio MP3 & PDF (${activeLevel})`
                                      : lang === 'de'
                                        ? `MP3-Audio & PDF-Materialien (${activeLevel})`
                                        : `Lesson Audio & PDF Materials (${activeLevel})`}
                                  </span>
                                </div>
                                <div className="space-y-2.5">
                                  {levelMediaModules.map((mod) => (
                                    <div
                                      key={mod.id}
                                      className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-3 space-y-2"
                                    >
                                      <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="font-display text-xs font-bold text-[var(--dm-ink)]">
                                          {mod.title}
                                        </div>
                                        <span className="rounded bg-[var(--dm-gold-soft)] px-2 py-0.5 text-[10px] font-bold uppercase text-[var(--dm-oxblood)]">
                                          {mod.board} · {mod.skillModule}
                                        </span>
                                      </div>
                                      {mod.description && (
                                        <p className="text-[11px] text-[var(--dm-ink-soft)]">
                                          {mod.description}
                                        </p>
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
                                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-1.5 text-xs">
                                          <span className="flex items-center gap-1.5 font-semibold text-[var(--dm-ink)] truncate">
                                            <FileText className="h-3.5 w-3.5 shrink-0 text-[var(--dm-oxblood)]" />
                                            <span className="truncate">{mod.pdfTitle || mod.title}</span>
                                          </span>
                                          <div className="flex items-center gap-2">
                                            <a
                                              href={mod.pdfUrl}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="inline-flex items-center gap-1 font-bold text-[var(--dm-oxblood)] hover:underline"
                                            >
                                              <span>{lang === 'fr' ? 'Ouvrir PDF' : 'Open PDF'}</span>
                                              <ExternalLink className="h-3 w-3" />
                                            </a>
                                            <a
                                              href={mod.pdfUrl}
                                              download
                                              aria-label={mod.pdfTitle || mod.title}
                                              className="text-[var(--dm-ink-soft)] hover:text-[var(--dm-oxblood)]"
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
                            );
                          })()}
                        </div>
                      )}

                      {/* SKILL 2: READING & GUIDED LESSONS */}
                      {activeModuleSkill === 'reading' && (
                        <div className="mt-5 space-y-5">
                          <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-5">
                            <div className="font-display text-xs font-bold uppercase tracking-wide text-[var(--dm-oxblood)]">
                              {copy.reading}
                            </div>
                            <h4 className="font-display mt-1 text-base font-bold text-[var(--dm-ink)]">
                              {currentModule.readingTitle}
                            </h4>
                            <p className="mt-2.5 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-4 text-sm leading-relaxed text-[var(--dm-ink)]">
                              {currentModule.readingText}
                            </p>
                            <p className="mt-4 text-xs font-bold text-[var(--dm-ink)]">
                              {currentModule.readingQuestion.prompt}
                            </p>
                            <div className="mt-2 space-y-2">
                              {currentModule.readingQuestion.options.map((opt, idx) => {
                                const selected = readingChoice === idx;
                                const isRight =
                                  (readingChecked || showAdminKeys) &&
                                  idx === currentModule.readingQuestion.answerIndex;
                                const isWrong =
                                  readingChecked &&
                                  selected &&
                                  idx !== currentModule.readingQuestion.answerIndex;
                                return (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() => {
                                      setReadingChoice(idx);
                                      setReadingChecked(false);
                                    }}
                                    className={`block w-full rounded-[8px] border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                                      isRight
                                        ? 'border-[var(--dm-forest)] bg-[var(--dm-forest-soft)] text-[var(--dm-ink)]'
                                        : isWrong
                                          ? 'border-[#DC2626] bg-[#FEE2E2] text-[#B91C1C] dark:bg-[#451A1A] dark:text-[#FCA5A5]'
                                          : selected
                                            ? 'border-[var(--dm-oxblood)] bg-[var(--dm-gold-soft)] text-[var(--dm-ink)]'
                                            : 'border-[var(--dm-line)] bg-[var(--dm-paper-raised)] text-[var(--dm-ink)]'
                                    }`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                            <button
                              type="button"
                              disabled={readingChoice === null}
                              onClick={() => {
                                setReadingChecked(true);
                                const existing = moduleProgressMap[currentModule.code]?.lessonsDone ?? [];
                                if (!existing.includes('reading')) {
                                  void persistModuleStepProgress(currentModule, [...existing, 'reading']);
                                }
                              }}
                              className="font-display mt-3 rounded-[8px] bg-[var(--dm-oxblood)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--dm-oxblood-dark)] disabled:opacity-40 dark:text-[#0B1120]"
                            >
                              {copy.checkAnswer}
                            </button>
                            {readingChecked && (
                              <div className="mt-2.5 text-xs text-[var(--dm-ink-soft)]">
                                <strong
                                  className={
                                    readingChoice === currentModule.readingQuestion.answerIndex
                                      ? 'text-[var(--dm-forest)] dark:text-[#78c6a3]'
                                      : 'text-[var(--dm-oxblood)]'
                                  }
                                >
                                  {readingChoice === currentModule.readingQuestion.answerIndex
                                    ? copy.correct
                                    : copy.tryAgain}
                                </strong>{' '}
                                {getQuestionExplanation(currentModule.readingQuestion, grammarLang)}
                              </div>
                            )}
                          </div>

                          {currentModule.extraLessons && currentModule.extraLessons.length > 0 && (
                            <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-5">
                              <div className="font-display text-xs font-bold uppercase tracking-wide text-[var(--dm-oxblood)]">
                                {lang === 'fr'
                                  ? 'Lektionen · Dialogues & Textes guidés'
                                  : lang === 'de'
                                    ? 'Lektionen · Dialoge & Lesetexte'
                                    : 'Lessons · Guided Texts & Dialogues'}
                              </div>
                              <div className="mt-3 space-y-4">
                                {currentModule.extraLessons.map((lesson, lIdx) => {
                                  const allLessonAnswered = lesson.questions.every(
                                    (_, qIdx) => (extraLessonInputs[`${lIdx}-${qIdx}`] || '').trim().length > 0,
                                  );
                                  const answersShown = Boolean(
                                    (showExtraLessonAnswers[lIdx] && allLessonAnswered) || showAdminKeys,
                                  );
                                  return (
                                    <div
                                      key={lIdx}
                                      className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-4"
                                    >
                                      <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="flex flex-wrap items-center gap-2">
                                          <h4 className="font-display text-sm font-bold text-[var(--dm-ink)]">
                                            {lesson.title}
                                          </h4>
                                          {hasDialogueSpeakers(lesson.ttsScript || lesson.text) && (
                                            <span className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--dm-forest)]/30 bg-[var(--dm-forest-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
                                              <Users className="h-3 w-3" />
                                              {lang === 'fr' ? '2 voix' : lang === 'de' ? '2 Sprecher' : '2 speakers'}
                                            </span>
                                          )}
                                        </div>
                                        {(() => {
                                          const script = lesson.ttsScript || lesson.text;
                                          const active = isClipActive(audioState, script, activeLevel, 'listening');
                                          const loading = active && audioState.status === 'loading';
                                          const playing = active && audioState.status === 'playing';
                                          return (
                                            <div className="flex items-center gap-1.5">
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  playAudio(script, {
                                                    level: activeLevel,
                                                    rate: 0.98,
                                                    mode: 'listening',
                                                  })
                                                }
                                                className="font-display inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--dm-oxblood)] px-3 py-1 text-xs font-semibold text-white hover:bg-[var(--dm-oxblood-dark)] dark:text-[#0B1120]"
                                              >
                                                {loading ? (
                                                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                                ) : playing ? (
                                                  <Pause className="h-3.5 w-3.5" />
                                                ) : (
                                                  <Play className="h-3.5 w-3.5" />
                                                )}
                                                {loading
                                                  ? lang === 'fr'
                                                    ? 'Chargement…'
                                                    : lang === 'de'
                                                      ? 'Lädt…'
                                                      : 'Loading…'
                                                  : playing
                                                    ? 'Pause'
                                                    : lang === 'fr'
                                                      ? 'Écouter'
                                                      : lang === 'de'
                                                        ? 'Anhören'
                                                        : 'Listen'}
                                              </button>
                                              {active && (audioState.status === 'playing' || audioState.status === 'paused') && (
                                                <button
                                                  type="button"
                                                  onClick={stopAudio}
                                                  aria-label="Stop audio"
                                                  className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-1 text-[var(--dm-ink-soft)] hover:border-[var(--dm-oxblood)] hover:text-[var(--dm-oxblood)]"
                                                >
                                                  <Square className="h-3.5 w-3.5" />
                                                </button>
                                              )}
                                            </div>
                                          );
                                        })()}
                                      </div>
                                      <p className="mt-2 text-xs leading-relaxed text-[var(--dm-ink)]">
                                        {lesson.text}
                                      </p>
                                      {lesson.questions.length > 0 && (
                                        <div className="mt-3 border-t border-[var(--dm-line)] pt-2.5">
                                          <div className="flex flex-wrap items-center justify-between gap-2">
                                            <span className="font-display text-[11px] font-bold uppercase tracking-wide text-[var(--dm-ink-soft)]">
                                              {lang === 'fr'
                                                ? 'Questions de compréhension'
                                                : lang === 'de'
                                                  ? 'Verständnisfragen'
                                                  : 'Comprehension Check'}
                                            </span>
                                            <button
                                              type="button"
                                              disabled={!allLessonAnswered && !showAdminKeys}
                                              onClick={() =>
                                                setShowExtraLessonAnswers((prev) => ({
                                                  ...prev,
                                                  [lIdx]: !prev[lIdx],
                                                }))
                                              }
                                              className="text-[11px] font-bold text-[var(--dm-oxblood)] underline disabled:cursor-not-allowed disabled:opacity-45 disabled:no-underline"
                                            >
                                              {answersShown
                                                ? lang === 'fr'
                                                  ? 'Masquer les réponses'
                                                  : lang === 'de'
                                                    ? 'Antworten ausblenden'
                                                    : 'Hide Answers'
                                                : lang === 'fr'
                                                  ? 'Terminer & afficher les réponses'
                                                  : lang === 'de'
                                                    ? 'Abschließen & Antworten zeigen'
                                                    : 'Finish & Show Answers'}
                                            </button>
                                          </div>
                                          {!allLessonAnswered && !showAdminKeys && (
                                            <p className="mt-1 text-[11px] text-[var(--dm-ink-soft)]">
                                              {lang === 'fr'
                                                ? 'Écrivez votre réponse à chaque question pour débloquer le corrigé.'
                                                : lang === 'de'
                                                  ? 'Beantworte zuerst alle Fragen, um die Lösungen freizuschalten.'
                                                  : 'Answer all questions below to unlock the answer key.'}
                                            </p>
                                          )}
                                          <ul className="mt-2 space-y-2 text-xs">
                                            {lesson.questions.map((lq, qIdx) => {
                                              const key = `${lIdx}-${qIdx}`;
                                              return (
                                                <li key={qIdx} className="text-[var(--dm-ink)]">
                                                  <div className="font-semibold">
                                                    {qIdx + 1}. {lq.q}
                                                  </div>
                                                  <input
                                                    type="text"
                                                    value={extraLessonInputs[key] || ''}
                                                    onChange={(e) => {
                                                      const val = e.target.value;
                                                      setExtraLessonInputs((prev) => ({ ...prev, [key]: val }));
                                                      if (!val.trim()) {
                                                        setShowExtraLessonAnswers((prev) => ({
                                                          ...prev,
                                                          [lIdx]: false,
                                                        }));
                                                      }
                                                    }}
                                                    placeholder={
                                                      lang === 'fr'
                                                        ? 'Votre réponse…'
                                                        : lang === 'de'
                                                          ? 'Deine Antwort…'
                                                          : 'Your answer…'
                                                    }
                                                    className="mt-1 w-full rounded-[7px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-1.5 text-xs text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
                                                  />
                                                  {answersShown && (
                                                    <div className="mt-1 font-semibold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
                                                      → {lq.a}
                                                    </div>
                                                  )}
                                                </li>
                                              );
                                            })}
                                          </ul>
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* SKILL 3: LISTENING */}
                      {activeModuleSkill === 'listening' && (
                        <div className="mt-5 space-y-5">
                          <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <div className="font-display text-xs font-bold uppercase tracking-wide text-[var(--dm-oxblood)]">
                                  {copy.listening}
                                </div>
                                {hasDialogueSpeakers(currentModule.listeningPrompt) && (
                                  <span className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--dm-forest)]/30 bg-[var(--dm-forest-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
                                    <Users className="h-3 w-3" />
                                    {lang === 'fr' ? '2 voix' : lang === 'de' ? '2 Sprecher' : '2 speakers'}
                                  </span>
                                )}
                              </div>
                              {(() => {
                                const active = isClipActive(
                                  audioState,
                                  currentModule.listeningPrompt,
                                  activeLevel,
                                  'listening',
                                );
                                const isLoading = active && audioState.status === 'loading';
                                const isPlayingNormal =
                                  active && audioState.status === 'playing' && audioState.rate >= 0.9;
                                const isPausedNormal =
                                  active && audioState.status === 'paused' && audioState.rate >= 0.9;
                                const isPlayingSlow =
                                  active && audioState.status === 'playing' && audioState.rate < 0.9;
                                return (
                                  <div className="flex flex-wrap items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        playAudio(currentModule.listeningPrompt, {
                                          level: activeLevel,
                                          rate: 0.98,
                                          mode: 'listening',
                                        })
                                      }
                                      className="font-display inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--dm-oxblood)] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[var(--dm-oxblood-dark)] dark:text-[#0B1120]"
                                    >
                                      {isLoading ? (
                                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                      ) : isPlayingNormal ? (
                                        <Pause className="h-3.5 w-3.5" />
                                      ) : (
                                        <Play className="h-3.5 w-3.5" />
                                      )}
                                      {isLoading
                                        ? lang === 'fr'
                                          ? 'Chargement…'
                                          : lang === 'de'
                                            ? 'Lädt…'
                                            : 'Loading…'
                                        : isPlayingNormal
                                          ? 'Pause'
                                          : isPausedNormal
                                            ? lang === 'fr'
                                              ? 'Reprendre'
                                              : lang === 'de'
                                                ? 'Weiter'
                                                : 'Resume'
                                            : copy.listenPlay}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        playAudio(currentModule.listeningPrompt, {
                                          level: activeLevel,
                                          rate: 0.78,
                                          mode: 'listening',
                                        })
                                      }
                                      className={`font-display inline-flex items-center gap-1 rounded-[8px] border px-2.5 py-1.5 text-xs font-semibold ${
                                        isPlayingSlow
                                          ? 'border-[var(--dm-oxblood)] bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)]'
                                          : 'border-[var(--dm-line)] bg-[var(--dm-paper-raised)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                                      }`}
                                    >
                                      {isPlayingSlow ? <Pause className="h-3 w-3" /> : null}
                                      {lang === 'fr' ? 'Lent (0.8×)' : lang === 'de' ? 'Langsam (0.8×)' : 'Slow (0.8×)'}
                                    </button>
                                    {active && (audioState.status === 'playing' || audioState.status === 'paused') && (
                                      <button
                                        type="button"
                                        onClick={stopAudio}
                                        aria-label="Stop audio"
                                        className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-1.5 text-[var(--dm-ink-soft)] hover:border-[var(--dm-oxblood)] hover:text-[var(--dm-oxblood)]"
                                      >
                                        <Square className="h-3.5 w-3.5" />
                                      </button>
                                    )}
                                  </div>
                                );
                              })()}
                            </div>

                            <div className="mt-3 rounded-[10px] border border-[var(--dm-gold)]/35 bg-[var(--dm-gold-soft)] p-3.5 text-xs text-[var(--dm-ink)]">
                              {!transcriptUnlocked ? (
                                <div>
                                  <p>{copy.listeningLock}</p>
                                  {(listeningChecked || showAdminKeys) && (
                                    <button
                                      type="button"
                                      onClick={() => setTranscriptUnlocked(true)}
                                      className="mt-1.5 font-semibold text-[var(--dm-oxblood)] underline"
                                    >
                                      {copy.listeningRevealBtn}
                                    </button>
                                  )}
                                </div>
                              ) : (
                                <div className="space-y-1">
                                  <div className="font-semibold text-[var(--dm-ink)]">
                                    DE: {currentModule.listeningPrompt}
                                  </div>
                                  <div className="text-[var(--dm-ink-soft)]">
                                    FR: {currentModule.listeningTranslationFr}
                                  </div>
                                </div>
                              )}
                            </div>

                            <p className="mt-4 text-xs font-bold text-[var(--dm-ink)]">
                              {currentModule.listeningQuestion.prompt}
                            </p>
                            <div className="mt-2 space-y-2">
                              {currentModule.listeningQuestion.options.map((opt, idx) => {
                                const selected = listeningChoice === idx;
                                const isRight =
                                  (listeningChecked || showAdminKeys) &&
                                  idx === currentModule.listeningQuestion.answerIndex;
                                const isWrong =
                                  listeningChecked &&
                                  selected &&
                                  idx !== currentModule.listeningQuestion.answerIndex;
                                return (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() => {
                                      setListeningChoice(idx);
                                      setListeningChecked(false);
                                    }}
                                    className={`block w-full rounded-[8px] border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                                      isRight
                                        ? 'border-[var(--dm-forest)] bg-[var(--dm-forest-soft)] text-[var(--dm-ink)]'
                                        : isWrong
                                          ? 'border-[#DC2626] bg-[#FEE2E2] text-[#B91C1C] dark:bg-[#451A1A] dark:text-[#FCA5A5]'
                                          : selected
                                            ? 'border-[var(--dm-oxblood)] bg-[var(--dm-gold-soft)] text-[var(--dm-ink)]'
                                            : 'border-[var(--dm-line)] bg-[var(--dm-paper-raised)] text-[var(--dm-ink)]'
                                    }`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                            <button
                              type="button"
                              disabled={listeningChoice === null}
                              onClick={() => {
                                setListeningChecked(true);
                                const existing = moduleProgressMap[currentModule.code]?.lessonsDone ?? [];
                                if (!existing.includes('listening')) {
                                  void persistModuleStepProgress(currentModule, [...existing, 'listening']);
                                }
                              }}
                              className="font-display mt-3 rounded-[8px] bg-[var(--dm-oxblood)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--dm-oxblood-dark)] disabled:opacity-40 dark:text-[#0B1120]"
                            >
                              {copy.checkAnswer}
                            </button>
                            {listeningChecked && (
                              <div className="mt-2.5 text-xs text-[var(--dm-ink-soft)]">
                                <strong
                                  className={
                                    listeningChoice === currentModule.listeningQuestion.answerIndex
                                      ? 'text-[var(--dm-forest)] dark:text-[#78c6a3]'
                                      : 'text-[var(--dm-oxblood)]'
                                  }
                                >
                                  {listeningChoice === currentModule.listeningQuestion.answerIndex
                                    ? copy.correct
                                    : copy.tryAgain}
                                </strong>{' '}
                                {getQuestionExplanation(currentModule.listeningQuestion, grammarLang)}
                              </div>
                            )}
                          </div>

                          {currentModule.extraListening && currentModule.extraListening.length > 0 && (
                            <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-5">
                              <div className="font-display text-xs font-bold uppercase tracking-wide text-[var(--dm-oxblood)]">
                                {lang === 'fr'
                                  ? 'Hören Extra · Exercices d’écoute complémentaires'
                                  : lang === 'de'
                                    ? 'Hören Extra · Zusätzliches Hörtraining'
                                    : 'Extra Listening Practice'}
                              </div>
                              <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                                {currentModule.extraListening.map((el, elIdx) => {
                                  const allListeningAnswered = el.questions.every(
                                    (_, qIdx) => (extraListeningInputs[`${elIdx}-${qIdx}`] || '').trim().length > 0,
                                  );
                                  const revealed = Boolean(
                                    (revealedExtraListening[elIdx] && allListeningAnswered) || showAdminKeys,
                                  );
                                  return (
                                    <div
                                      key={elIdx}
                                      className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-4"
                                    >
                                      <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="flex flex-wrap items-center gap-2">
                                          <h4 className="font-display text-sm font-bold text-[var(--dm-ink)]">
                                            {el.title}
                                          </h4>
                                          {hasDialogueSpeakers(el.script) && (
                                            <span className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--dm-forest)]/30 bg-[var(--dm-forest-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
                                              <Users className="h-3 w-3" />
                                              {lang === 'fr' ? '2 voix' : lang === 'de' ? '2 Sprecher' : '2 speakers'}
                                            </span>
                                          )}
                                        </div>
                                        {(() => {
                                          const active = isClipActive(audioState, el.script, activeLevel, 'listening');
                                          const isLoading = active && audioState.status === 'loading';
                                          const isPlayingNormal =
                                            active && audioState.status === 'playing' && audioState.rate >= 0.9;
                                          const isPausedNormal =
                                            active && audioState.status === 'paused' && audioState.rate >= 0.9;
                                          const isPlayingSlow =
                                            active && audioState.status === 'playing' && audioState.rate < 0.9;
                                          return (
                                            <div className="flex flex-wrap items-center gap-1.5">
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  playAudio(el.script, {
                                                    level: activeLevel,
                                                    rate: 0.98,
                                                    mode: 'listening',
                                                  })
                                                }
                                                className="font-display inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--dm-oxblood)] px-3 py-1 text-xs font-semibold text-white hover:bg-[var(--dm-oxblood-dark)] dark:text-[#0B1120]"
                                              >
                                                {isLoading ? (
                                                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                                ) : isPlayingNormal ? (
                                                  <Pause className="h-3.5 w-3.5" />
                                                ) : (
                                                  <Play className="h-3.5 w-3.5" />
                                                )}
                                                {isLoading
                                                  ? lang === 'fr'
                                                    ? 'Chargement…'
                                                    : lang === 'de'
                                                      ? 'Lädt…'
                                                      : 'Loading…'
                                                  : isPlayingNormal
                                                    ? 'Pause'
                                                    : isPausedNormal
                                                      ? lang === 'fr'
                                                        ? 'Reprendre'
                                                        : lang === 'de'
                                                          ? 'Weiter'
                                                          : 'Resume'
                                                      : lang === 'fr'
                                                        ? 'Écouter'
                                                        : lang === 'de'
                                                          ? 'Anhören'
                                                          : 'Listen'}
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  playAudio(el.script, {
                                                    level: activeLevel,
                                                    rate: 0.78,
                                                    mode: 'listening',
                                                  })
                                                }
                                                className={`font-display inline-flex items-center gap-1 rounded-[8px] border px-2 py-1 text-[11px] font-semibold ${
                                                  isPlayingSlow
                                                    ? 'border-[var(--dm-oxblood)] bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)]'
                                                    : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                                                }`}
                                              >
                                                {isPlayingSlow ? <Pause className="h-3 w-3" /> : null}
                                                0.8×
                                              </button>
                                              {active && (audioState.status === 'playing' || audioState.status === 'paused') && (
                                                <button
                                                  type="button"
                                                  onClick={stopAudio}
                                                  aria-label="Stop audio"
                                                  className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-1 text-[var(--dm-ink-soft)] hover:border-[var(--dm-oxblood)] hover:text-[var(--dm-oxblood)]"
                                                >
                                                  <Square className="h-3.5 w-3.5" />
                                                </button>
                                              )}
                                            </div>
                                          );
                                        })()}
                                      </div>
                                      <ul className="mt-3 space-y-2 text-xs">
                                        {el.questions.map((eq, qIdx) => {
                                          const key = `${elIdx}-${qIdx}`;
                                          return (
                                            <li key={qIdx} className="text-[var(--dm-ink)]">
                                              <div className="font-semibold">
                                                {qIdx + 1}. {eq.q}
                                              </div>
                                              <input
                                                type="text"
                                                value={extraListeningInputs[key] || ''}
                                                onChange={(e) => {
                                                  const val = e.target.value;
                                                  setExtraListeningInputs((prev) => ({ ...prev, [key]: val }));
                                                  if (!val.trim()) {
                                                    setRevealedExtraListening((prev) => ({
                                                      ...prev,
                                                      [elIdx]: false,
                                                    }));
                                                  }
                                                }}
                                                placeholder={
                                                  lang === 'fr'
                                                    ? 'Votre réponse après écoute…'
                                                    : lang === 'de'
                                                      ? 'Deine Antwort nach dem Hören…'
                                                      : 'Your answer after listening…'
                                                }
                                                className="mt-1 w-full rounded-[7px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-1.5 text-xs text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
                                              />
                                              {revealed && (
                                                <div className="mt-1 font-semibold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
                                                  → {eq.a}
                                                </div>
                                              )}
                                            </li>
                                          );
                                        })}
                                      </ul>
                                      <div className="mt-3 border-t border-[var(--dm-line)] pt-2">
                                        {!allListeningAnswered && !showAdminKeys && (
                                          <p className="mb-1.5 text-[11px] text-[var(--dm-ink-soft)]">
                                            {lang === 'fr'
                                              ? '🔒 Terminez toutes les questions ci-dessus pour débloquer la transcription et les réponses.'
                                              : lang === 'de'
                                                ? '🔒 Beantworte zuerst alle Fragen oben, um Transkript und Antworten freizuschalten.'
                                                : '🔒 Answer all listening questions above to unlock the transcript and answers.'}
                                          </p>
                                        )}
                                        <button
                                          type="button"
                                          disabled={!allListeningAnswered && !showAdminKeys}
                                          onClick={() =>
                                            setRevealedExtraListening((prev) => ({
                                              ...prev,
                                              [elIdx]: !prev[elIdx],
                                            }))
                                          }
                                          className="text-[11px] font-bold text-[var(--dm-oxblood)] underline disabled:cursor-not-allowed disabled:opacity-45 disabled:no-underline"
                                        >
                                          {revealed
                                            ? lang === 'fr'
                                              ? 'Masquer transcription & réponses'
                                              : lang === 'de'
                                                ? 'Transkript & Antworten verbergen'
                                                : 'Hide Transcript & Answers'
                                            : lang === 'fr'
                                              ? 'Terminer & voir transcription + réponses'
                                              : lang === 'de'
                                                ? 'Abschließen & Transkript + Antworten zeigen'
                                                : 'Finish & Reveal Transcript + Answers'}
                                        </button>
                                        {revealed && (
                                          <p className="mt-2 rounded-[8px] border border-[var(--dm-gold)]/35 bg-[var(--dm-gold-soft)] p-2.5 text-[11px] leading-relaxed text-[var(--dm-ink)]">
                                            {el.script}
                                          </p>
                                        )}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* MP3 Audio Tracks & Study Files inside Listening Lesson View */}
                          {(() => {
                            const listeningModules = publishedExamMediaModules.filter(
                              (m) => m.cefrLevel === activeLevel && m.audioUrl,
                            );
                            const b1OfficialListening =
                              activeLevel === 'B1'
                                ? getExamPaperEntry('goethe', 'B1').moduleMedia.hoeren.listeningPaper
                                : undefined;
                            if (listeningModules.length === 0 && !b1OfficialListening) return null;
                            return (
                              <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-5 space-y-3">
                                <div className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wide text-[var(--dm-oxblood)]">
                                  <Headphones className="h-4 w-4" />
                                  <span>
                                    {lang === 'fr'
                                      ? `Pistes Audio MP3 & Documents (${activeLevel})`
                                      : lang === 'de'
                                        ? `MP3-Hördateien & Unterlagen (${activeLevel})`
                                        : `Lesson Audio Tracks (${activeLevel})`}
                                  </span>
                                </div>
                                {b1OfficialListening && (
                                  <AudioPlayer
                                    src={b1OfficialListening.audioUrl}
                                    title={b1OfficialListening.audioTitle}
                                    subtitle={b1OfficialListening.paperTitle}
                                    downloadUrl={b1OfficialListening.audioUrl}
                                  />
                                )}
                                {listeningModules.map((mod) => (
                                  <div key={mod.id} className="space-y-2">
                                    <AudioPlayer
                                      src={mod.audioUrl}
                                      title={mod.audioTitle || mod.title}
                                      subtitle={mod.durationLabel || mod.description || undefined}
                                      downloadUrl={mod.audioUrl}
                                    />
                                    {mod.pdfUrl && (
                                      <div className="flex items-center justify-between gap-2 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-2 text-xs">
                                        <span className="flex items-center gap-1.5 font-semibold text-[var(--dm-ink)] truncate">
                                          <FileText className="h-3.5 w-3.5 shrink-0 text-[var(--dm-oxblood)]" />
                                          <span className="truncate">{mod.pdfTitle || mod.title}</span>
                                        </span>
                                        <a
                                          href={mod.pdfUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1 font-bold text-[var(--dm-oxblood)] hover:underline"
                                        >
                                          <span>{lang === 'fr' ? 'Ouvrir PDF' : 'Open PDF'}</span>
                                          <ExternalLink className="h-3 w-3" />
                                        </a>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            );
                          })()}
                        </div>
                      )}

                      {/* SKILL 4: TALKING & PRONUNCIATION */}
                      {activeModuleSkill === 'talking' && (
                        <div className="mt-5 space-y-5">
                          <div className="flex flex-col justify-between rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-forest-soft)] p-5">
                            <div>
                              <h4 className="font-display text-base font-bold text-[var(--dm-ink)]">
                                {copy.speakingTitle(activeLevel)}
                              </h4>
                              <p className="mt-2 text-sm leading-relaxed text-[var(--dm-ink)]">
                                {currentModule.speakingPrompt}
                              </p>

                              {currentModule.speakingRoleplay && (
                                <div className="mt-4 space-y-2.5 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-4 text-xs">
                                  <div className="font-display text-sm font-bold text-[var(--dm-oxblood)]">
                                    {currentModule.speakingRoleplay.title}
                                  </div>
                                  <p className="text-[var(--dm-ink-soft)]">
                                    {currentModule.speakingRoleplay.prompt}
                                  </p>
                                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                                    {currentModule.speakingRoleplay.phrases.map((phrase, pIdx) => (
                                      <button
                                        key={pIdx}
                                        type="button"
                                        onClick={() =>
                                          playAudio(phrase, { level: activeLevel, mode: 'vocab' })
                                        }
                                        className="flex items-start gap-2 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-left text-xs text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]"
                                      >
                                        <Volume2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--dm-oxblood)]" />
                                        <span>{phrase}</span>
                                      </button>
                                    ))}
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => setShowSpeakingModel((prev) => !prev)}
                                    className="text-xs font-bold text-[var(--dm-oxblood)] underline"
                                  >
                                    {showSpeakingModel
                                      ? lang === 'fr'
                                        ? 'Masquer le dialogue modèle'
                                        : lang === 'de'
                                          ? 'Musterdialog verbergen'
                                          : 'Hide Sample Dialogue'
                                      : lang === 'fr'
                                        ? 'Voir le dialogue modèle'
                                        : lang === 'de'
                                          ? 'Musterdialog zeigen'
                                          : 'Show Sample Dialogue'}
                                  </button>
                                  {(showSpeakingModel || showAdminKeys) && (
                                    <p className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3 text-xs leading-relaxed text-[var(--dm-ink)]">
                                      {currentModule.speakingRoleplay.modelAnswer}
                                    </p>
                                  )}
                                </div>
                              )}
                            </div>
                            <div className="mt-4">
                              <button
                                type="button"
                                onClick={() =>
                                  window.dispatchEvent(
                                    new CustomEvent('dm-navigate', {
                                      detail: { page: 'level', level: activeLevel, skill: 'Sprechen' },
                                    }),
                                  )
                                }
                                className="font-display rounded-[8px] bg-[var(--dm-forest)] px-4 py-2.5 text-xs font-semibold text-white hover:opacity-90"
                              >
                                {copy.openPartner(activeLevel)}
                              </button>
                            </div>
                          </div>

                          {currentModule.pronunciation && (
                            <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-5">
                              <div className="font-display text-xs font-bold uppercase tracking-wide text-[var(--dm-oxblood)]">
                                {lang === 'fr'
                                  ? 'Aussprache · Prononciation'
                                  : lang === 'de'
                                    ? 'Aussprache & Phonetik'
                                    : 'Pronunciation & Phonetics'}
                              </div>
                              <h4 className="font-display mt-1 text-sm font-bold text-[var(--dm-ink)]">
                                {currentModule.pronunciation.topic}
                              </h4>
                              <p className="mt-2 text-xs leading-relaxed text-[var(--dm-ink-soft)]">
                                {grammarLang === 'en'
                                  ? currentModule.pronunciation.tipEn
                                  : currentModule.pronunciation.tipFr}
                              </p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {currentModule.pronunciation.words.map((word) => (
                                  <button
                                    key={word}
                                    type="button"
                                    onClick={() =>
                                      playAudio(word, { level: activeLevel, mode: 'vocab' })
                                    }
                                    className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-1.5 text-xs font-semibold text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]"
                                  >
                                    <Volume2 className="h-3.5 w-3.5 text-[var(--dm-oxblood)]" />
                                    <span>{word}</span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* SKILL 5: WRITING & LANDESKUNDE */}
                      {activeModuleSkill === 'writing' && (
                        <div className="mt-5 space-y-5">
                          <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h4 className="font-display text-base font-bold text-[var(--dm-ink)]">
                                {copy.writingTitle}
                              </h4>
                              <span className="font-display text-xs font-bold text-[var(--dm-oxblood)]">
                                Auto-Check: {manualRubricPts} / 100 pts
                              </span>
                            </div>
                            <p className="mt-1 text-[11px] text-[var(--dm-ink-soft)]">
                              {copy.writingDisclaimer}
                            </p>
                            <p className="mt-2.5 rounded-[10px] border border-[var(--dm-gold)]/35 bg-[var(--dm-gold-soft)] p-3.5 text-xs font-medium text-[var(--dm-ink)]">
                              {currentModule.writingTaskPrompt}
                            </p>

                            {currentModule.writingModel && (
                              <div className="mt-3 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-3">
                                <div className="font-display text-[11px] font-bold uppercase tracking-wide text-[var(--dm-oxblood)]">
                                  {currentModule.writingModel.format}
                                </div>
                                <ul className="mt-1.5 flex flex-wrap gap-2 text-[11px] text-[var(--dm-ink)]">
                                  {currentModule.writingModel.checklist.map((item, cIdx) => (
                                    <li
                                      key={cIdx}
                                      className="rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2 py-0.5"
                                    >
                                      ✓ {item}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                              {copy.rubricCriteria(activeLevel).map((crit, idx) => (
                                <label
                                  key={idx}
                                  className="flex cursor-pointer items-start gap-2 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-2 text-xs text-[var(--dm-ink)]"
                                >
                                  <input
                                    type="checkbox"
                                    checked={writingChecks[idx] ?? false}
                                    onChange={() =>
                                      setWritingChecks((prev) => prev.map((v, i) => (i === idx ? !v : v)))
                                    }
                                    className="mt-0.5 accent-[var(--dm-oxblood)]"
                                  />
                                  <span>{crit}</span>
                                </label>
                              ))}
                            </div>

                            <textarea
                              value={writingDraft}
                              onChange={(e) => setWritingDraft(e.target.value)}
                              rows={6}
                              placeholder={copy.writingPlaceholder(activeLevel)}
                              className="mt-3 w-full rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-3 text-sm text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
                            />
                            <div className="mt-2 flex flex-wrap items-center gap-3">
                              <button
                                type="button"
                                disabled={writingEvalLoading}
                                onClick={handleEvaluateWriting}
                                className="font-display rounded-[8px] bg-[var(--dm-oxblood)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--dm-oxblood-dark)] disabled:opacity-50 dark:text-[#0B1120]"
                              >
                                {writingEvalLoading ? copy.evaluatingAi : copy.evaluateAi(activeLevel)}
                              </button>
                              {currentModule.writingModel && (() => {
                                const draftWords = writingDraft.trim().split(/\s+/).filter(Boolean).length;
                                const canRevealModel = Boolean(writingEvalResult) || draftWords >= 12 || showAdminKeys;
                                return (
                                  <button
                                    type="button"
                                    disabled={!canRevealModel}
                                    onClick={() => setShowWritingModel((prev) => !prev)}
                                    title={
                                      canRevealModel
                                        ? undefined
                                        : lang === 'fr'
                                          ? 'Rédigez au moins 12 mots ou évaluez votre texte d’abord'
                                          : lang === 'de'
                                            ? 'Schreibe zuerst mindestens 12 Wörter oder lass deinen Text bewerten'
                                            : 'Write at least 12 words or evaluate your draft first'
                                    }
                                    className="font-display rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3.5 py-2 text-xs font-semibold text-[var(--dm-oxblood)] hover:border-[var(--dm-oxblood)] disabled:cursor-not-allowed disabled:opacity-45"
                                  >
                                    {showWritingModel
                                      ? lang === 'fr'
                                        ? 'Masquer le modèle'
                                        : lang === 'de'
                                          ? 'Mustertext verbergen'
                                          : 'Hide Sample'
                                      : lang === 'fr'
                                        ? 'Voir le modèle'
                                        : lang === 'de'
                                          ? 'Musterlösung zeigen'
                                          : 'Show Sample'}
                                  </button>
                                );
                              })()}
                              {writingEvalError && (
                                <span className="text-xs font-semibold text-[var(--dm-oxblood)]">
                                  {writingEvalError}
                                </span>
                              )}
                            </div>

                            {currentModule.writingModel && !writingEvalResult && writingDraft.trim().split(/\s+/).filter(Boolean).length < 12 && !showAdminKeys && (
                              <p className="mt-1.5 text-[11px] text-[var(--dm-ink-soft)]">
                                {lang === 'fr'
                                  ? '🔒 Terminez votre rédaction (min. 12 mots ou évaluation IA) pour débloquer l’exemple indicatif.'
                                  : lang === 'de'
                                    ? '🔒 Beende zuerst deinen Text (mind. 12 Wörter oder KI-Bewertung), um die Musterlösung zu sehen.'
                                    : '🔒 Finish writing your draft (at least 12 words or AI evaluation) to unlock the model answer.'}
                              </p>
                            )}

                            {currentModule.writingModel &&
                              ((showWritingModel && (Boolean(writingEvalResult) || writingDraft.trim().split(/\s+/).filter(Boolean).length >= 12)) ||
                                showAdminKeys) && (
                              <div className="mt-3 rounded-[10px] border border-[var(--dm-forest)]/30 bg-[var(--dm-forest-soft)] p-3 text-xs text-[var(--dm-ink)]">
                                <div className="font-display font-bold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
                                  {lang === 'fr'
                                    ? 'Exemple indicatif :'
                                    : lang === 'de'
                                      ? 'Musterlösung:'
                                      : 'Model Answer:'}
                                </div>
                                <p className="mt-1 whitespace-pre-wrap leading-relaxed">
                                  {currentModule.writingModel.modelAnswer}
                                </p>
                              </div>
                            )}

                            {writingEvalResult && (
                              <div className="mt-4 space-y-2 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-4 text-xs">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="font-display font-bold text-[var(--dm-ink)]">
                                    AI Assessment · {writingEvalResult.scorePercent}%
                                  </span>
                                  <span className="font-semibold text-[var(--dm-forest)] dark:text-[#78c6a3]">
                                    {lang === 'fr'
                                      ? evaluateInternalBand(writingEvalResult.scorePercent).bandFr
                                      : lang === 'de'
                                        ? evaluateInternalBand(writingEvalResult.scorePercent).bandDe
                                        : evaluateInternalBand(writingEvalResult.scorePercent).bandEn}
                                  </span>
                                </div>
                                <p className="text-[var(--dm-ink)]">{writingEvalResult.summary}</p>
                                {writingEvalResult.correctedText && (
                                  <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3">
                                    <div className="font-bold text-[var(--dm-oxblood)]">
                                      {lang === 'fr'
                                        ? 'Version corrigée :'
                                        : lang === 'en'
                                          ? 'Corrected Version:'
                                          : 'Korrigierte Version:'}
                                    </div>
                                    <p className="mt-1 whitespace-pre-wrap text-[var(--dm-ink)]">
                                      {writingEvalResult.correctedText}
                                    </p>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>

                          {currentModule.landeskunde && (
                            <div className="rounded-[10px] border border-[var(--dm-gold)]/40 bg-[var(--dm-gold-soft)] p-5">
                              <div className="font-display text-xs font-bold uppercase tracking-wide text-[var(--dm-oxblood)]">
                                🌍 Landeskunde · Kamerun ↔ DE/AT/CH
                              </div>
                              <h4 className="font-display mt-1 text-sm font-bold text-[var(--dm-ink)]">
                                {currentModule.landeskunde.title}
                              </h4>
                              <p className="mt-2 text-xs leading-relaxed text-[var(--dm-ink)]">
                                {currentModule.landeskunde.text}
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* SKILL 6: MODULE QUIZ */}
                      {activeModuleSkill === 'quiz' && (
                        <div className="mt-5 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-5">
                          <div className="font-display text-xs font-bold uppercase tracking-wide text-[var(--dm-oxblood)]">
                            {copy.moduleQuiz}
                          </div>
                          <div className="mt-3 space-y-4">
                            {currentModule.moduleQuiz.map((q, qIdx) => (
                              <div
                                key={qIdx}
                                className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-3.5"
                              >
                                <p className="text-xs font-bold text-[var(--dm-ink)]">{q.prompt}</p>
                                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                                  {q.options.map((opt, oIdx) => {
                                    const selected = quizAnswers[qIdx] === oIdx;
                                    const isRight = (quizGraded || showAdminKeys) && oIdx === q.answerIndex;
                                    const isWrong = quizGraded && selected && oIdx !== q.answerIndex;
                                    return (
                                      <button
                                        key={oIdx}
                                        type="button"
                                        onClick={() => {
                                          setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
                                          setQuizGraded(false);
                                        }}
                                        className={`rounded-[8px] border px-3 py-2 text-left text-xs font-medium transition ${
                                          isRight
                                            ? 'border-[var(--dm-forest)] bg-[var(--dm-forest-soft)] text-[var(--dm-ink)]'
                                            : isWrong
                                              ? 'border-[#DC2626] bg-[#FEE2E2] text-[#B91C1C] dark:bg-[#451A1A] dark:text-[#FCA5A5]'
                                              : selected
                                                ? 'border-[var(--dm-oxblood)] bg-[var(--dm-gold-soft)] text-[var(--dm-ink)]'
                                                : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)]'
                                        }`}
                                      >
                                        {opt}
                                      </button>
                                    );
                                  })}
                                </div>
                                {quizGraded && (
                                  <p className="mt-2 text-xs text-[var(--dm-ink-soft)]">
                                    {getQuestionExplanation(q, grammarLang)}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                          <div className="mt-4 flex flex-wrap items-center gap-3">
                            {(() => {
                              const allQuizAnswered = currentModule.moduleQuiz.every(
                                (_, idx) => quizAnswers[idx] !== undefined,
                              );
                              return (
                                <>
                                  <button
                                    type="button"
                                    disabled={!allQuizAnswered}
                                    onClick={() => {
                                      setQuizGraded(true);
                                      if (currentModule.moduleQuiz.length > 0) {
                                        const correct = currentModule.moduleQuiz.filter(
                                          (q, idx) => quizAnswers[idx] === q.answerIndex,
                                        ).length;
                                        const pct = Math.round(
                                          (correct / currentModule.moduleQuiz.length) * 100,
                                        );
                                        const existingLessons =
                                          moduleProgressMap[currentModule.code]?.lessonsDone ?? [];
                                        void persistModuleStepProgress(currentModule, existingLessons, pct);
                                      }
                                    }}
                                    className="font-display rounded-[8px] bg-[var(--dm-oxblood)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--dm-oxblood-dark)] disabled:cursor-not-allowed disabled:opacity-45 dark:text-[#0B1120]"
                                  >
                                    {copy.submitQuiz}
                                  </button>
                                  {!allQuizAnswered && (
                                    <span className="text-[11px] font-medium text-[var(--dm-ink-soft)]">
                                      {lang === 'fr'
                                        ? 'Répondez à toutes les questions pour voir les réponses.'
                                        : lang === 'de'
                                          ? 'Beantworte alle Fragen, um die Lösungen zu sehen.'
                                          : 'Answer all questions to reveal the answers.'}
                                    </span>
                                  )}
                                </>
                              );
                            })()}
                            {moduleQuizScore !== null && (
                              <div
                                className={`rounded-[8px] border px-3 py-1.5 text-xs font-bold ${bandToneClass(
                                  evaluateInternalBand(moduleQuizScore).tone,
                                )}`}
                              >
                                {moduleQuizScore}% —{' '}
                                {lang === 'fr'
                                  ? evaluateInternalBand(moduleQuizScore).bandFr
                                  : lang === 'de'
                                    ? evaluateInternalBand(moduleQuizScore).bandDe
                                    : evaluateInternalBand(moduleQuizScore).bandEn}
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Clean Step-by-Step Previous / Next Footer */}
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--dm-line)] pt-4">
                        <div>
                          {prevStep && (
                            <button
                              type="button"
                              onClick={() => setActiveModuleSkill(prevStep.id)}
                              className="font-display rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3.5 py-2 text-xs font-semibold text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]"
                            >
                              ← {prevStep.label}
                            </button>
                          )}
                        </div>
                        <div>
                          {nextStep ? (
                            <button
                              type="button"
                              onClick={() => setActiveModuleSkill(nextStep.id)}
                              className="font-display rounded-[8px] bg-[var(--dm-oxblood)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--dm-oxblood-dark)] dark:text-[#0B1120]"
                            >
                              {nextStep.label} →
                            </button>
                          ) : (
                            nextModObj &&
                            isModuleUnlocked(nextModObj.id) && (
                              <button
                                type="button"
                                onClick={() => openModule(nextModObj.id)}
                                className="font-display rounded-[8px] bg-[var(--dm-forest)] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
                              >
                                {lang === 'fr'
                                  ? `Module suivant (M${nextModObj.id}) →`
                                  : lang === 'de'
                                    ? `Nächstes Modul (M${nextModObj.id}) →`
                                    : `Next Module (M${nextModObj.id}) →`}
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: GRAMMAR COMPENDIUM */}
      {activeTab === 'grammar' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            {curriculum.grammarSections.map((sec) => {
              const active = sec.id === activeGrammarSection.id;
              const unlocked = isGrammarUnlocked(sec.id);
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    setActiveGrammarId(sec.id);
                    setGrammarAnswers({});
                    setGrammarGraded(false);
                  }}
                  className={`w-full rounded-[10px] border p-3.5 text-left transition ${
                    active
                      ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white'
                      : 'border-[var(--dm-line)] bg-[var(--dm-paper-raised)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold">
                      {getGrammarSectionTitle(sec, grammarLang)}
                    </span>
                    {!unlocked && (
                      <span
                        className={`text-[10px] font-bold ${
                          active ? 'text-white/95' : 'text-[var(--dm-gold)]'
                        }`}
                      >
                        🔒 Pro
                      </span>
                    )}
                  </div>
                  <div
                    className={`mt-1 text-xs ${
                      active ? 'text-white/85' : 'text-[var(--dm-ink-soft)]'
                    }`}
                  >
                    {getGrammarSectionSummary(activeLevel, sec, grammarLang)}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-6 shadow-[0_1px_0_rgba(28,26,23,0.05)] lg:col-span-8">
            {!isGrammarUnlocked(activeGrammarSection.id) ? (
              <div className="py-8 text-center">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-[10px] bg-[var(--dm-gold-soft)] text-xl">
                  🔒
                </div>
                <h3 className="font-display mt-3 text-lg font-bold text-[var(--dm-ink)]">
                  {getGrammarSectionTitle(activeGrammarSection, grammarLang)} ({activeLevel})
                </h3>
                <p className="mx-auto mt-2 max-w-md text-xs text-[var(--dm-ink-soft)]">
                  {lang === 'fr'
                    ? `Les chapitres grammaticaux C à ${maxGramCode} (${activeLevel}) sont réservés aux administrateurs vérifiés et aux comptes autorisés.`
                    : lang === 'de'
                      ? `Grammatikkapitel C–${maxGramCode} (${activeLevel}) sind für verifizierte Admins und freigeschaltete Konten reserviert.`
                      : `Grammar chapters C–${maxGramCode} (${activeLevel}) are unlocked for verified Admins and authorized accounts.`}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent('dm-navigate', { detail: { page: 'profile' } }),
                    )
                  }
                  className="font-display mt-4 rounded-[8px] bg-[var(--dm-oxblood)] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1120]"
                >
                  {lang === 'fr' ? 'Connexion Admin / Compte →' : lang === 'de' ? 'Admin- / Konto-Anmeldung →' : 'Sign In (Admin / Account) →'}
                </button>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-display text-xs font-bold uppercase tracking-wider text-[var(--dm-oxblood)]">
                    {grammarLang === 'fr'
                      ? `Grammaire ${activeLevel} · Section ${activeGrammarSection.code}`
                      : grammarLang === 'de'
                        ? `Grammatik ${activeLevel} · Abschnitt ${activeGrammarSection.code}`
                        : `Grammar ${activeLevel} · Section ${activeGrammarSection.code}`}
                  </div>
                  <div className="flex items-center gap-1" role="group" aria-label="Grammar explanation language">
                    <span className="mr-1 text-[11px] font-semibold text-[var(--dm-ink-soft)]">
                      {grammarLang === 'fr' ? 'Traduire :' : grammarLang === 'de' ? 'Sprache:' : 'Translate:'}
                    </span>
                    {(['fr', 'en', 'de'] as const).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setGrammarLang(code)}
                        className={`rounded-[6px] px-2.5 py-0.5 text-[11px] font-bold uppercase transition ${
                          grammarLang === code
                            ? 'bg-[var(--dm-oxblood)] text-white'
                            : 'border border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink-soft)] hover:border-[var(--dm-oxblood)]'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>
                <h3 className="font-display mt-1 text-xl font-bold text-[var(--dm-ink)]">
                  {getGrammarSectionTitle(activeGrammarSection, grammarLang)}
                </h3>
                <p className="mt-1 text-xs text-[var(--dm-ink-soft)]">
                  {getGrammarSectionSummary(activeLevel, activeGrammarSection, grammarLang)}
                </p>

                <div className="mt-4 space-y-3">
                  {activeGrammarSection.points.map((pt, i) => (
                    <div
                      key={i}
                      className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[var(--dm-ink)]">
                          {pt.name}
                        </span>
                        <span className="font-display text-[11px] font-bold text-[var(--dm-oxblood)]">
                          {pt.structure}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--dm-ink-soft)]">
                        {getGrammarPointUsage(
                          activeLevel,
                          activeGrammarSection.id,
                          i,
                          pt,
                          grammarLang,
                        )}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-2">
                        <span className="text-xs font-semibold text-[var(--dm-ink)]">
                          „{pt.example}“
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            playAudio(pt.example, { level: activeLevel, mode: 'vocab' })
                          }
                          aria-label="Audio"
                          className="inline-flex items-center justify-center rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2 py-0.5 text-xs font-semibold text-[var(--dm-oxblood)]"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {activeGrammarSection.exercises && activeGrammarSection.exercises.length > 0 && (
                  <div className="mt-6 border-t border-[var(--dm-line)] pt-5">
                    <div className="font-display text-xs font-bold uppercase tracking-wider text-[var(--dm-oxblood)]">
                      {lang === 'fr'
                        ? 'Exercices interactifs (Grammatik-Training)'
                        : lang === 'de'
                          ? 'Interaktive Grammatik-Übungen'
                          : 'Interactive Grammar Practice'}
                    </div>
                    <div className="mt-3 space-y-3">
                      {activeGrammarSection.exercises.map((q, qIdx) => (
                        <div
                          key={qIdx}
                          className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3.5"
                        >
                          <p className="text-xs font-bold text-[var(--dm-ink)]">{q.prompt}</p>
                          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                            {q.options.map((opt, oIdx) => {
                              const selected = grammarAnswers[qIdx] === oIdx;
                              const isRight =
                                (grammarGraded || showAdminKeys) && oIdx === q.answerIndex;
                              const isWrong =
                                grammarGraded && selected && oIdx !== q.answerIndex;
                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  onClick={() => {
                                    setGrammarAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
                                    setGrammarGraded(false);
                                  }}
                                  className={`rounded-[8px] border px-3 py-2 text-left text-xs font-medium transition ${
                                    isRight
                                      ? 'border-[var(--dm-forest)] bg-[var(--dm-forest-soft)] text-[var(--dm-ink)]'
                                      : isWrong
                                        ? 'border-[#DC2626] bg-[#FEE2E2] text-[#B91C1C] dark:bg-[#451A1A] dark:text-[#FCA5A5]'
                                        : selected
                                          ? 'border-[var(--dm-oxblood)] bg-[var(--dm-gold-soft)] text-[var(--dm-ink)]'
                                          : 'border-[var(--dm-line)] bg-[var(--dm-paper-raised)] text-[var(--dm-ink)]'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {grammarGraded && (
                            <p className="mt-2 text-xs text-[var(--dm-ink-soft)]">
                              {getGrammarExerciseExplanation(
                                activeLevel,
                                activeGrammarSection.id,
                                qIdx,
                                q,
                                grammarLang,
                              )}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {(() => {
                        const allGrammarAnswered = activeGrammarSection.exercises.every(
                          (_, idx) => grammarAnswers[idx] !== undefined,
                        );
                        return (
                          <>
                            <button
                              type="button"
                              disabled={!allGrammarAnswered}
                              onClick={() => setGrammarGraded(true)}
                              className="font-display rounded-[8px] bg-[var(--dm-oxblood)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--dm-oxblood-dark)] disabled:cursor-not-allowed disabled:opacity-45 dark:text-[#0B1120]"
                            >
                              {copy.checkAnswer}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setGrammarAnswers({});
                                setGrammarGraded(false);
                              }}
                              className="font-display rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-xs font-semibold text-[var(--dm-ink-soft)]"
                            >
                              {copy.resetExam}
                            </button>
                            {!allGrammarAnswered && (
                              <span className="text-[11px] font-medium text-[var(--dm-ink-soft)]">
                                {lang === 'fr'
                                  ? 'Complétez toutes les questions pour voir le corrigé.'
                                  : lang === 'de'
                                    ? 'Beantworte alle Aufgaben, um die Antworten zu zeigen.'
                                    : 'Complete all questions to see the answers.'}
                              </span>
                            )}
                          </>
                        );
                      })()}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: VOCABULARY, FLASHCARDS, REDEMITTEL & CORE VERBS */}
      {activeTab === 'vocab' && (
        <div className="space-y-4 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-[0_1px_0_rgba(28,26,23,0.05)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--dm-line)] pb-4">
            <div className="flex flex-wrap gap-2">
              {(Object.keys(vocabLabels) as VocabSubTab[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setVocabSubTab(st)}
                  className={`font-display rounded-[8px] px-3 py-1.5 text-xs font-semibold transition ${
                    vocabSubTab === st
                      ? 'bg-[var(--dm-oxblood)] text-white dark:text-[#0B1120]'
                      : 'border border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                  }`}
                >
                  {vocabLabels[st]}
                </button>
              ))}
            </div>

            {(vocabSubTab === 'dictionary' || vocabSubTab === 'flashcards') && (
              <div className="flex flex-wrap items-center gap-2">
                {vocabSubTab === 'dictionary' && (
                  <input
                    type="search"
                    value={vocabQuery}
                    onChange={(e) => setVocabQuery(e.target.value)}
                    placeholder={copy.searchPlaceholder}
                    className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-1.5 text-xs text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
                  />
                )}
                <select
                  value={selectedCategoryId}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSelectedCategoryId(val === 'ALL' ? 'ALL' : Number(val));
                    setFlashcardIndex(0);
                    setFlashcardFlipped(false);
                  }}
                  className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-1.5 text-xs font-semibold text-[var(--dm-ink)]"
                >
                  <option value="ALL">
                    {copy.allThemes(curriculum.vocabCategories.length)}
                  </option>
                  {curriculum.vocabCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {lang === 'fr' ? c.nameFr : lang === 'de' ? c.nameDe : c.nameEn}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {vocabSubTab === 'dictionary' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredVocabCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-display text-sm font-bold text-[var(--dm-ink)]">
                      {lang === 'fr' ? cat.nameFr : lang === 'de' ? cat.nameDe : cat.nameEn}
                    </div>
                    {!levelAccessGranted && cat.id > 4 && (
                      <span className="text-[10px] font-bold text-[var(--dm-gold)]">🔒 Pro</span>
                    )}
                  </div>
                  {!levelAccessGranted && cat.id > 4 ? (
                    <p className="mt-2 text-xs text-[var(--dm-ink-soft)]">
                      {lang === 'fr'
                        ? `Thème complet disponible avec un compte Admin ou Premium ${activeLevel}.`
                        : `Full vocabulary theme unlocked for Admin / Premium ${activeLevel} accounts.`}
                    </p>
                  ) : (
                    <div className="mt-2.5 space-y-2">
                      {cat.words.map((w) => (
                        <div
                          key={w.de}
                          className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[var(--dm-ink)]">{w.de}</span>
                            <button
                              type="button"
                              onClick={() =>
                                playAudio(`${w.de}. ${w.example}`, {
                                  level: activeLevel,
                                  mode: 'vocab',
                                })
                              }
                              aria-label="Audio"
                              className="inline-flex items-center justify-center rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2 py-0.5 text-[11px] font-semibold text-[var(--dm-oxblood)]"
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <div className="text-[11px] font-semibold text-[var(--dm-oxblood)]">
                            FR: {w.fr} · EN: {w.en}
                          </div>
                          <div className="mt-0.5 text-[11px] text-[var(--dm-ink-soft)]">
                            {w.example}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {vocabSubTab === 'flashcards' && activeFlashcard && (
            <div className="mx-auto max-w-xl space-y-4 py-4">
              <div
                onClick={() => setFlashcardFlipped((f) => !f)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFlashcardFlipped((f) => !f);
                  }
                }}
                className="cursor-pointer rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-gold-soft)] p-8 text-center transition hover:border-[var(--dm-oxblood)]"
              >
                <div className="font-display text-[11px] font-bold uppercase tracking-wider text-[var(--dm-oxblood)]">
                  {activeFlashcard.categoryLabel} · {(flashcardIndex % flashcardDeck.length) + 1} /{' '}
                  {flashcardDeck.length}
                </div>
                <div className="serif mt-3 text-3xl font-medium text-[var(--dm-ink)]">
                  {activeFlashcard.de}
                </div>
                {flashcardFlipped ? (
                  <div className="mt-4 space-y-1.5 border-t border-[var(--dm-gold)]/30 pt-4">
                    <div className="text-sm font-bold text-[var(--dm-oxblood)]">
                      FR : {activeFlashcard.fr}
                    </div>
                    <div className="text-xs font-semibold text-[var(--dm-ink-soft)]">
                      EN : {activeFlashcard.en}
                    </div>
                    <p className="mt-2 text-xs text-[var(--dm-ink)]">{activeFlashcard.example}</p>
                  </div>
                ) : (
                  <p className="mt-4 text-xs text-[var(--dm-ink-soft)]">{copy.flipHint}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFlashcardIndex(
                      (i) => (i - 1 + flashcardDeck.length) % flashcardDeck.length,
                    );
                    setFlashcardFlipped(false);
                  }}
                  className="font-display rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-4 py-2 text-xs font-semibold text-[var(--dm-ink)]"
                >
                  {copy.prevCard}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    playAudio(`${activeFlashcard.de}. ${activeFlashcard.example}`, {
                      level: activeLevel,
                      mode: 'vocab',
                    })
                  }
                  className="font-display inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--dm-oxblood)] bg-[var(--dm-gold-soft)] px-4 py-2 text-xs font-semibold text-[var(--dm-oxblood)]"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Audio
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFlashcardIndex((i) => (i + 1) % flashcardDeck.length);
                    setFlashcardFlipped(false);
                  }}
                  className="font-display rounded-[8px] bg-[var(--dm-oxblood)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--dm-oxblood-dark)] dark:text-[#0B1120]"
                >
                  {copy.nextCard}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShuffleSeed((s) => s + 1);
                    setFlashcardIndex(0);
                    setFlashcardFlipped(false);
                  }}
                  className="font-display rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3.5 py-2 text-xs font-semibold text-[var(--dm-ink-soft)]"
                >
                  🔀 {copy.shuffle}
                </button>
              </div>
            </div>
          )}

          {vocabSubTab === 'redemittel' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {curriculum.redemittel.map((grp) => (
                <div
                  key={grp.id}
                  className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4"
                >
                  <div className="font-display text-sm font-bold text-[var(--dm-ink)]">
                    {lang === 'fr' ? grp.titleFr : lang === 'en' ? grp.titleEn : grp.titleDe}
                  </div>
                  <div className="mt-2.5 space-y-2">
                    {grp.phrases.map((ph) => (
                      <div
                        key={ph.de}
                        className="flex items-start justify-between gap-2 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-2.5"
                      >
                        <div>
                          <div className="text-xs font-bold text-[var(--dm-ink)]">{ph.de}</div>
                          <div className="text-[11px] text-[var(--dm-ink-soft)]">
                            {lang === 'en' ? ph.en : ph.fr}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            playAudio(ph.de, { level: activeLevel, mode: 'vocab' })
                          }
                          aria-label="Audio"
                          className="inline-flex items-center justify-center rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2 py-1 text-xs font-semibold text-[var(--dm-oxblood)]"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {vocabSubTab === 'verbs' && (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {curriculum.coreVerbs.map((v) => (
                <div
                  key={v.de}
                  className="flex items-start justify-between gap-2 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3.5"
                >
                  <div>
                    <div className="font-display text-sm font-bold text-[var(--dm-ink)]">{v.de}</div>
                    <div className="text-xs font-semibold text-[var(--dm-oxblood)]">
                      FR: {v.fr} · EN: {v.en}
                    </div>
                    <div className="mt-1 text-xs text-[var(--dm-ink-soft)]">{v.example}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      playAudio(v.example, { level: activeLevel, mode: 'vocab' })
                    }
                    aria-label="Audio"
                    className="inline-flex items-center justify-center rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2.5 py-1 text-xs font-semibold text-[var(--dm-oxblood)] hover:border-[var(--dm-oxblood)]"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: STUDENT PROGRESS PATH & HISTORY */}
      {activeTab === 'progress' && (
        <StudentProgressPath
          level={activeLevel}
          lang={lang}
          modules={curriculum.modules}
          moduleProgressMap={moduleProgressMap}
          isModuleCompleted={isModuleCompletedStrict}
          isModuleUnlocked={(m) => isModuleUnlocked(m.id)}
          examSpecs={levelExams}
          submissions={examSubmissions}
          certificate={levelCert}
          certificates={ownCertificates}
          isAdmin={isAdmin}
          onOpenModule={(id) => openModule(id)}
          onOpenExam={(key) => {
            const spec = levelExams.find((e) => e.key === key);
            if (spec?.examType === 'final') {
              setActiveTab('final');
            } else {
              setActiveCheckpointKey(key);
              setActiveTab('exams');
            }
          }}
        />
      )}

      {/* TAB 5: CHECKPOINT EXAMS (4 SKILLS + ADMIN AI) & GOETHE/TELC COMPARISON */}
      {activeTab === 'exams' && (
        <div className="space-y-6">
          {(() => {
            const checkpoints = levelExams.filter((e) => e.examType === 'checkpoint');
            const selectedSpec =
              checkpoints.find((c) => c.key === activeCheckpointKey) ?? checkpoints[0];
            if (!selectedSpec) return null;
            const reqMod = curriculum.modules.find((m) => m.id === selectedSpec.afterModuleId);
            const hasSubmission = examSubmissions.some(
              (s) =>
                s.level === selectedSpec.level &&
                s.examType === selectedSpec.examType &&
                s.checkpointNumber === selectedSpec.checkpointNumber,
            );
            const cpUnlocked =
              isAdmin || hasSubmission || (reqMod ? isModuleCompletedStrict(reqMod) : true);
            return (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-4">
                  <span className="font-display mr-2 text-xs font-bold uppercase tracking-wider text-[var(--dm-oxblood)]">
                    {lang === 'fr'
                      ? 'Examens Checkpoints :'
                      : lang === 'de'
                        ? 'Zwischenprüfungen:'
                        : 'Checkpoint Exams:'}
                  </span>
                  {checkpoints.map((cp) => {
                    const reqM = curriculum.modules.find((m) => m.id === cp.afterModuleId);
                    const unlocked = isAdmin || (reqM ? isModuleCompletedStrict(reqM) : true);
                    const passed = examSubmissions.some(
                      (s) =>
                        s.level === cp.level &&
                        s.examType === cp.examType &&
                        s.checkpointNumber === cp.checkpointNumber &&
                        s.passed &&
                        s.transferredToStudent,
                    );
                    const active = selectedSpec.key === cp.key;
                    const cpLabel =
                      lang === 'fr' ? cp.titleFr : lang === 'de' ? cp.titleDe : cp.titleEn;
                    return (
                      <button
                        key={cp.key}
                        type="button"
                        onClick={() => setActiveCheckpointKey(cp.key)}
                        className={`font-display rounded-[8px] border px-3 py-1.5 text-xs font-semibold transition ${
                          active
                            ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white dark:text-[#0B1120]'
                            : passed
                              ? 'border-[var(--dm-forest)]/40 bg-[var(--dm-forest-soft)] text-[var(--dm-forest)]'
                              : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)]'
                        }`}
                      >
                        {cpLabel} {passed ? '✓' : !unlocked ? '🔒' : ''}
                      </button>
                    );
                  })}
                </div>

                {!cpUnlocked ? (
                  <div className="rounded-[10px] border border-[var(--dm-oxblood)]/35 bg-[var(--dm-paper-raised)] p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="font-display inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--dm-oxblood)]/35 bg-[var(--dm-gold-soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--dm-oxblood)]">
                          🔒{' '}
                          {lang === 'fr'
                            ? `Checkpoint ${selectedSpec.checkpointNumber} · Aperçu visible`
                            : lang === 'de'
                              ? `Checkpoint ${selectedSpec.checkpointNumber} · Vorschau`
                              : `Checkpoint ${selectedSpec.checkpointNumber} · Preview`}
                        </span>
                        <h4 className="font-display mt-2 text-lg font-bold text-[var(--dm-ink)]">
                          {lang === 'fr'
                            ? selectedSpec.titleFr
                            : lang === 'de'
                              ? selectedSpec.titleDe
                              : selectedSpec.titleEn}
                        </h4>
                        <p className="mt-1 text-xs font-semibold text-[var(--dm-oxblood)]">
                          {lang === 'fr'
                            ? `Condition d’accès : terminez d’abord le Module ${selectedSpec.afterModuleId} (toutes les leçons + ≥ ${courseSettings.modulePassMarkPct} % au quiz).`
                            : lang === 'de'
                              ? `Zugangsvoraussetzung: Schließe zuerst Modul ${selectedSpec.afterModuleId} (alle Lektionen + ≥ ${courseSettings.modulePassMarkPct} % im Quiz) ab.`
                              : `Requirement: Complete Module ${selectedSpec.afterModuleId} (all lessons + ≥ ${courseSettings.modulePassMarkPct}% quiz) to start this Checkpoint.`}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openModule(selectedSpec.afterModuleId)}
                        className="btn small shrink-0"
                      >
                        {lang === 'fr'
                          ? `Aller au Module ${selectedSpec.afterModuleId} →`
                          : lang === 'de'
                            ? `Zu Modul ${selectedSpec.afterModuleId} →`
                            : `Go to Module ${selectedSpec.afterModuleId} →`}
                      </button>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs sm:grid-cols-4">
                      <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-2.5">
                        <div className="font-bold text-[var(--dm-ink)]">Lesen</div>
                        <div className="text-[11px] text-[var(--dm-ink-soft)]">25 pts · QCM</div>
                      </div>
                      <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-2.5">
                        <div className="font-bold text-[var(--dm-ink)]">Hören</div>
                        <div className="text-[11px] text-[var(--dm-ink-soft)]">25 pts · Audio</div>
                      </div>
                      <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-2.5">
                        <div className="font-bold text-[var(--dm-ink)]">Schreiben</div>
                        <div className="text-[11px] text-[var(--dm-ink-soft)]">25 pts · Admin IA</div>
                      </div>
                      <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-2.5">
                        <div className="font-bold text-[var(--dm-ink)]">Sprechen</div>
                        <div className="text-[11px] text-[var(--dm-ink-soft)]">25 pts · Admin IA</div>
                      </div>
                    </div>
                    <p className="mt-3 text-[11px] text-[var(--dm-ink-soft)]">
                      {lang === 'fr'
                        ? `Seuil de réussite : ${courseSettings.examPassMark} %. Après vérification par l’Admin, vous recevez votre Certificat de Résultat et vos corrections détaillées par e-mail.`
                        : lang === 'de'
                          ? `Bestehensgrenze: ${courseSettings.examPassMark} %. Nach Admin-Prüfung erhalten Sie Ihr Ergebnis-Zertifikat und die Korrektur per E-Mail.`
                          : `Pass mark: ${courseSettings.examPassMark}%. After Admin verification, you receive your Result Certificate and full AI corrections by email.`}
                    </p>
                  </div>
                ) : (
                  <ExamCheckpointRunner
                    spec={selectedSpec}
                    user={user}
                    isAdmin={isAdmin}
                    lang={lang}
                    settings={courseSettings}
                    submissions={examSubmissions}
                    certificate={levelCert}
                    certificates={ownCertificates}
                    onUnlockNext={() => {
                      const nextId = selectedSpec.afterModuleId + 1;
                      if (nextId <= totalModulesCount) openModule(nextId);
                    }}
                  />
                )}
              </div>
            );
          })()}

          <div className="rounded-[10px] border border-[var(--dm-gold)]/45 bg-[var(--dm-gold-soft)] p-4 text-xs font-semibold text-[var(--dm-ink)]">
            {curriculum.examDiffNote[lang]}
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {curriculum.examCards.map((card, cardIdx) => {
              const bullets =
                lang === 'fr' ? card.bulletsFr : lang === 'de' ? card.bulletsDe : card.bulletsEn;
              return (
                <div
                  key={card.title}
                  className={`rounded-[10px] border bg-[var(--dm-paper-raised)] p-6 shadow-[0_1px_0_rgba(28,26,23,0.05)] ${
                    cardIdx === 0 ? 'border-[var(--dm-oxblood)]' : 'border-[var(--dm-line)]'
                  }`}
                >
                  <div className="font-display text-[11px] font-bold uppercase tracking-wider text-[var(--dm-oxblood)]">
                    {card.badge}
                  </div>
                  <h3 className="font-display mt-1.5 text-lg font-bold text-[var(--dm-ink)]">
                    {card.title}
                  </h3>
                  <ul className="mt-3 list-disc space-y-2 pl-4 text-xs text-[var(--dm-ink)]">
                    {bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                  {cardIdx === 0 ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {card.quickModuleIds.map((mId) => (
                        <button
                          key={mId}
                          type="button"
                          onClick={() => openModule(mId)}
                          className="font-display rounded-[8px] bg-[var(--dm-oxblood)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--dm-oxblood-dark)] dark:text-[#0B1120]"
                        >
                          {lang === 'fr'
                            ? `Ouvrir Module ${mId}`
                            : lang === 'de'
                              ? `Modul ${mId} öffnen`
                              : `Open Module ${mId}`}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-4 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3 text-xs text-[var(--dm-ink-soft)]">
                      {lang === 'fr' ? (
                        <>
                          Barème interne DER Deutschmentor : <strong>80–100 %</strong> Très bonne
                          maîtrise · <strong>70–79 %</strong> Bon niveau · <strong>60–69 %</strong>{' '}
                          À renforcer · <strong>0–59 %</strong> Insuffisant.
                        </>
                      ) : lang === 'de' ? (
                        <>
                          Interne Bewertung DER Deutschmentor: <strong>80–100 %</strong> Sehr gut ·{' '}
                          <strong>70–79 %</strong> Gut · <strong>60–69 %</strong> Ausbaufähig ·{' '}
                          <strong>0–59 %</strong> Nicht bestanden.
                        </>
                      ) : (
                        <>
                          DER Deutschmentor internal bands: <strong>80–100%</strong> Distinction ·{' '}
                          <strong>70–79%</strong> Solid pass · <strong>60–69%</strong> Borderline ·{' '}
                          <strong>0–59%</strong> Needs review.
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 6: FINAL 4-SKILL EXAM & CERTIFIKAT DE FIN DE NIVEAU */}
      {activeTab === 'final' && levelAccessGranted && (
        <div className="space-y-6">
          {(() => {
            const finalSpec = levelExams.find((e) => e.examType === 'final');
            const lastModule = curriculum.modules[curriculum.modules.length - 1];
            const lastCheckpointId = checkpointAfterIds[checkpointAfterIds.length - 1];
            const lastCpPassed =
              !lastCheckpointId ||
              examSubmissions.some(
                (s) =>
                  s.level === activeLevel &&
                  s.examType === 'checkpoint' &&
                  s.afterModuleId === lastCheckpointId &&
                  s.passed &&
                  s.transferredToStudent,
              );
            const hasFinalSubmission = examSubmissions.some(
              (s) => s.level === activeLevel && s.examType === 'final',
            );
            const readyForFinal =
              isAdmin ||
              hasFinalSubmission ||
              ((lastModule ? isModuleCompletedStrict(lastModule) : true) && lastCpPassed);

            return (
              <>
                {!readyForFinal ? (
                  <div className="rounded-[10px] border border-[var(--dm-oxblood)]/35 bg-[var(--dm-paper-raised)] p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="font-display inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--dm-oxblood)]/35 bg-[var(--dm-gold-soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--dm-oxblood)]">
                          🔒{' '}
                          {lang === 'fr'
                            ? `Examen Final ${activeLevel} · Aperçu visible`
                            : lang === 'de'
                              ? `Abschlussprüfung ${activeLevel} · Vorschau`
                              : `Final Exam ${activeLevel} · Preview`}
                        </span>
                        <h3 className="font-display mt-2 text-lg font-bold text-[var(--dm-ink)]">
                          {finalSpec
                            ? lang === 'fr'
                              ? finalSpec.titleFr
                              : lang === 'de'
                                ? finalSpec.titleDe
                                : finalSpec.titleEn
                            : copy.finalTitle(activeLevel)}
                        </h3>
                        <p className="mt-1 max-w-2xl text-xs text-[var(--dm-ink-soft)]">
                          {lang === 'fr'
                            ? `Terminez tous les modules (jusqu’au Module ${totalModulesCount}) et réussissez les examens Checkpoints pour débloquer l’Examen Final 4 compétences et le Certificat de fin de niveau DER Deutschmentor.`
                            : lang === 'de'
                              ? `Schließe alle Module (bis Modul ${totalModulesCount}) und Zwischenprüfungen ab, um die Abschlussprüfung freizuschalten.`
                              : `Complete all modules (through Module ${totalModulesCount}) and checkpoint exams to unlock the 4-skill Final Exam and certificate.`}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveTab('exams')}
                          className="btn outline small"
                        >
                          {lang === 'fr' ? 'Voir Checkpoints →' : lang === 'de' ? 'Checkpoints →' : 'View Checkpoints →'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveTab('progress')}
                          className="btn small"
                        >
                          {lang === 'fr' ? 'Voir mon parcours →' : lang === 'de' ? 'Zum Lernpfad →' : 'View Progress Roadmap →'}
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs sm:grid-cols-4">
                      <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-2.5">
                        <div className="font-bold text-[var(--dm-ink)]">Lesen</div>
                        <div className="text-[11px] text-[var(--dm-ink-soft)]">25 pts · QCM</div>
                      </div>
                      <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-2.5">
                        <div className="font-bold text-[var(--dm-ink)]">Hören</div>
                        <div className="text-[11px] text-[var(--dm-ink-soft)]">25 pts · Audio</div>
                      </div>
                      <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-2.5">
                        <div className="font-bold text-[var(--dm-ink)]">Schreiben</div>
                        <div className="text-[11px] text-[var(--dm-ink-soft)]">25 pts · Admin IA</div>
                      </div>
                      <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-2.5">
                        <div className="font-bold text-[var(--dm-ink)]">Sprechen</div>
                        <div className="text-[11px] text-[var(--dm-ink-soft)]">25 pts · Admin IA</div>
                      </div>
                    </div>

                    <p className="mt-3 text-[11px] text-[var(--dm-ink-soft)]">
                      {lang === 'fr'
                        ? `Notation /100 pts (seuil ${courseSettings.examPassMark} %). Après vérification Admin, votre Certificat officiel et vos résultats détaillés vous sont envoyés par e-mail.`
                        : lang === 'de'
                          ? `Bewertung /100 Pkt. (ab ${courseSettings.examPassMark} %). Nach Admin-Prüfung werden Ihr offizielles Zertifikat und die Ergebnisse per E-Mail zugesandt.`
                          : `Scored out of 100 pts (pass ≥ ${courseSettings.examPassMark}%). After Admin verification, your official Certificate and detailed results are sent by email.`}
                    </p>
                  </div>
                ) : (
                  finalSpec && (
                    <ExamCheckpointRunner
                      spec={finalSpec}
                      user={user}
                      isAdmin={isAdmin}
                      lang={lang}
                      settings={courseSettings}
                      submissions={examSubmissions}
                      certificate={levelCert}
                      certificates={ownCertificates}
                      onUnlockNext={() => {
                        const nextIdx = PREMIUM_LEVEL_ORDER.indexOf(activeLevel) + 1;
                        if (nextIdx < PREMIUM_LEVEL_ORDER.length) {
                          selectLevel(PREMIUM_LEVEL_ORDER[nextIdx]);
                        }
                      }}
                    />
                  )
                )}

                {levelCert && (
                  <LevelCertificate
                    certificate={levelCert}
                    lang={lang}
                    submission={
                      examSubmissions.find((s) => s.id === levelCert.submissionId) ?? null
                    }
                  />
                )}
              </>
            );
          })()}

          {/* Quick Review Quiz (Self-Check) */}
          <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-6 shadow-[0_1px_0_rgba(28,26,23,0.05)]">
            <h3 className="font-display text-lg font-bold text-[var(--dm-ink)]">
              {copy.finalTitle(activeLevel)} — {lang === 'fr' ? 'Révision rapide QCM' : lang === 'de' ? 'Schnelltest' : 'Quick MCQ Practice'}
            </h3>
            <p className="mt-1 text-xs text-[var(--dm-ink-soft)]">{copy.finalDesc(activeLevel)}</p>

            <div className="mt-5 space-y-5">
              {curriculum.finalExam.map((q, qIdx) => (
                <div key={qIdx} className="rounded-[10px] border border-[var(--dm-line)] p-4">
                  <p className="text-sm font-semibold text-[var(--dm-ink)]">{q.prompt}</p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {q.options.map((opt, oIdx) => {
                      const selected = finalAnswers[qIdx] === oIdx;
                      const isRight = (finalGraded || showAdminKeys) && oIdx === q.answerIndex;
                      const isWrong = finalGraded && selected && oIdx !== q.answerIndex;
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => {
                            setFinalAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
                            setFinalGraded(false);
                          }}
                          className={`rounded-[8px] border px-3 py-2 text-left text-xs font-medium transition ${
                            isRight
                              ? 'border-[var(--dm-forest)] bg-[var(--dm-forest-soft)] text-[var(--dm-ink)]'
                              : isWrong
                                ? 'border-[#DC2626] bg-[#FEE2E2] text-[#B91C1C] dark:bg-[#451A1A] dark:text-[#FCA5A5]'
                                : selected
                                  ? 'border-[var(--dm-oxblood)] bg-[var(--dm-gold-soft)] text-[var(--dm-ink)]'
                                  : 'border-[var(--dm-line)] bg-[var(--dm-paper-raised)] text-[var(--dm-ink)]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {finalGraded && (
                    <div className="mt-2 text-xs text-[var(--dm-ink-soft)]">
                      {getQuestionExplanation(q, grammarLang)}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={!curriculum.finalExam.every((_, idx) => finalAnswers[idx] !== undefined)}
                onClick={handleGradeFinal}
                className="font-display rounded-[8px] bg-[var(--dm-oxblood)] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[var(--dm-oxblood-dark)] disabled:cursor-not-allowed disabled:opacity-45 dark:text-[#0B1120]"
              >
                {copy.gradeExam}
              </button>
              <button
                type="button"
                onClick={() => {
                  setFinalAnswers({});
                  setFinalGraded(false);
                }}
                className="font-display rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-4 py-2.5 text-xs font-semibold text-[var(--dm-ink)]"
              >
                {copy.resetExam}
              </button>

              {finalScorePct !== null && (
                <div
                  className={`rounded-[8px] border px-4 py-2 text-xs font-bold ${bandToneClass(
                    evaluateInternalBand(finalScorePct).tone,
                  )}`}
                >
                  {finalScorePct}% —{' '}
                  {lang === 'fr'
                    ? evaluateInternalBand(finalScorePct).bandFr
                    : lang === 'de'
                      ? evaluateInternalBand(finalScorePct).bandDe
                      : evaluateInternalBand(finalScorePct).bandEn}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
}

export const PremiumCourses = PremiumB2Course;

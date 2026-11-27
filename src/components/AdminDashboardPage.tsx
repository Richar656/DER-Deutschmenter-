import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Award,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  Headphones,
  Loader2,
  Lock,
  Mail,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings,
  Sparkles,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { PREMIUM_LEVEL_ORDER } from '../data/premiumCurricula';
import { type PremiumLevelCode } from '../data/premiumTypes';
import {
  type AdminStudentDetail,
  type AdminStudentRow,
  type AppDownloadRecord,
  type CourseSettingsRecord,
  DEFAULT_COURSE_SETTINGS,
  type ExamLessonModuleRecord,
  type ExamModuleBoard,
  type ExamModuleSkill,
  type ExamSubmissionRecord,
  type PremiumBookingRecord,
  acknowledgeAppDownloadFirestore,
  activateBookingByLicense,
  activateBookingRecordAdmin,
  createExamLessonModuleAdmin,
  deleteExamLessonModuleAdmin,
  fetchAllStudentsForAdmin,
  fetchCertificateById,
  fetchStudentDetailAdmin,
  markBookingPaidAdmin,
  recordExamEmailResultAdmin,
  rejectBookingById,
  saveCourseSettings,
  subscribeAllBookingsForAdmin,
  subscribeAllExamLessonModulesAdmin,
  subscribeAllExamSubmissionsAdmin,
  subscribeAppDownloadsForAdmin,
  subscribeCourseSettings,
  updateExamLessonModuleAdmin,
  updateExamSubmissionAdmin,
  updateStudentAdminRecord,
} from '../lib/firestoreSync';
import { type AppLang, getAppLang, subscribeLangUpdates } from '../lib/progressStore';
import { AdminAssistant } from './AdminAssistant';
import { AudioPlayer } from './AudioPlayer';
import { useFirebaseAuthSync } from './AuthPanel';

type AdminTab = 'overview' | 'students' | 'payments' | 'exams' | 'modules' | 'settings' | 'ai';

function safeCsvCell(value: unknown): string {
  let str = String(value ?? '');
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

function downloadCsv(filename: string, headers: string[], rows: unknown[][]): void {
  const lines = [
    headers.map(safeCsvCell).join(','),
    ...rows.map((r) => r.map(safeCsvCell).join(',')),
  ];
  const blob = new Blob([`\uFEFF${lines.join('\r\n')}`], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function fmtDate(ms: number, lang: AppLang): string {
  if (!ms) return '—';
  return new Date(ms).toLocaleDateString(
    lang === 'de' ? 'de-DE' : lang === 'fr' ? 'fr-FR' : 'en-GB',
    { year: 'numeric', month: 'short', day: 'numeric' },
  );
}

const COPY = {
  fr: {
    title: 'Espace Administration DER Deutschmentor',
    subtitle: 'Pilotage complet des étudiants, validations Mobile Money, corrections d’examens et paramètres du programme.',
    deniedTitle: 'Accès administrateur strictement réservé',
    deniedDesc: 'Cette section est protégée et invisible pour les comptes non-administrateurs.',
    tabs: {
      overview: 'Tableau de bord',
      students: 'Étudiants',
      payments: 'Paiements & Premium',
      exams: 'Examens & Copies',
      modules: 'Modules & Médias',
      settings: 'Paramètres & Tarifs',
      ai: 'Assistant IA',
    },
    kpiTotal: 'Étudiants inscrits',
    kpiPremium: 'Comptes Premium',
    kpiFree: 'Comptes Gratuits',
    kpiNewWeek: 'Inscriptions (7 jours)',
    kpiPassed: 'Examens réussis',
    kpiFailed: 'Examens échoués',
    refreshBtn: 'Actualiser',
    emptyStudents: 'Aucun étudiant enregistré pour le moment.',
    emptyPayments: 'Aucune transaction ou réservation enregistrée.',
    emptyExams: 'Aucun examen soumis pour le moment.',
    exportCsv: 'Exporter CSV',
  },
  en: {
    title: 'DER Deutschmentor Admin Console',
    subtitle: 'Full oversight of registered students, Mobile Money activations, checkpoint/final exam grading, and course rules.',
    deniedTitle: 'Administrator Access Required',
    deniedDesc: 'This area is protected by a strict role check and hidden from standard accounts.',
    tabs: {
      overview: 'Dashboard',
      students: 'Students',
      payments: 'Payments & Premium',
      exams: 'Exam Grading',
      modules: 'Exam Media & Modules',
      settings: 'Settings & Pricing',
      ai: 'Admin AI',
    },
    kpiTotal: 'Registered Students',
    kpiPremium: 'Premium Students',
    kpiFree: 'Free Students',
    kpiNewWeek: 'New This Week',
    kpiPassed: 'Exams Passed',
    kpiFailed: 'Exams Failed',
    refreshBtn: 'Refresh',
    emptyStudents: 'No registered students yet.',
    emptyPayments: 'No payments or bookings recorded yet.',
    emptyExams: 'No exam submissions yet.',
    exportCsv: 'Export CSV',
  },
  de: {
    title: 'DER Deutschmentor Admin-Zentrale',
    subtitle: 'Verwaltung aller Lernenden, Mobile-Money-Freischaltungen, Prüfungskorrekturen und Kurseinstellungen.',
    deniedTitle: 'Admin-Zugang erforderlich',
    deniedDesc: 'Dieser Bereich ist durch eine Rollenprüfung geschützt.',
    tabs: {
      overview: 'Übersicht',
      students: 'Lernende',
      payments: 'Zahlungen & Premium',
      exams: 'Prüfungen',
      modules: 'Prüfungsmedien & Module',
      settings: 'Einstellungen & Preise',
      ai: 'Admin-KI',
    },
    kpiTotal: 'Registrierte Lernende',
    kpiPremium: 'Premium-Lernende',
    kpiFree: 'Kostenlose Konten',
    kpiNewWeek: 'Neu diese Woche',
    kpiPassed: 'Bestandene Prüfungen',
    kpiFailed: 'Nicht bestandene Prüfungen',
    refreshBtn: 'Aktualisieren',
    emptyStudents: 'Noch keine Lernenden registriert.',
    emptyPayments: 'Noch keine Zahlungen erfasst.',
    emptyExams: 'Noch keine Prüfungsabgaben.',
    exportCsv: 'CSV exportieren',
  },
};

export function AdminDashboardPage() {
  const { user, authReady, isAdmin } = useFirebaseAuthSync();
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [tab, setTab] = useState<AdminTab>('overview');

  const [students, setStudents] = useState<AdminStudentRow[]>([]);
  const [studentsLoading, setStudentsLoading] = useState(false);
  const [bookings, setBookings] = useState<PremiumBookingRecord[]>([]);
  const [submissions, setSubmissions] = useState<ExamSubmissionRecord[]>([]);
  const [firestoreDownloads, setFirestoreDownloads] = useState<AppDownloadRecord[]>([]);
  const [serverDownloads, setServerDownloads] = useState<AppDownloadRecord[]>([]);
  const [settings, setSettings] = useState<CourseSettingsRecord>(DEFAULT_COURSE_SETTINGS);

  // Student filters
  const [searchQ, setSearchQ] = useState('');
  const [planFilter, setPlanFilter] = useState<'ALL' | 'free' | 'premium'>('ALL');
  const [levelFilter, setLevelFilter] = useState<'ALL' | PremiumLevelCode>('ALL');
  const [activityFilter, setActivityFilter] = useState<'ALL' | 'active' | 'inactive'>('ALL');

  // Student detail modal/drawer
  const [selectedDetail, setSelectedDetail] = useState<AdminStudentDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [editPlan, setEditPlan] = useState<'free' | 'premium'>('free');
  const [editLevels, setEditLevels] = useState<PremiumLevelCode[]>([]);
  const [editNote, setEditNote] = useState('');
  const [saveDetailBusy, setSaveDetailBusy] = useState(false);

  // Payments quick license activation
  const [licenseInput, setLicenseInput] = useState('');
  const [paymentBusyId, setPaymentBusyId] = useState<string | null>(null);
  const [paymentMsg, setPaymentMsg] = useState('');

  // Exam grading state
  const [examFilter, setExamFilter] = useState<'ALL' | 'pending_review' | 'failed' | 'passed'>('ALL');
  const [gradingId, setGradingId] = useState<string | null>(null);
  const [gradeDraft, setGradeDraft] = useState({
    readingScore: 0,
    listeningScore: 0,
    writingScore: 0,
    speakingScore: 0,
    writingCommentsText: '',
    writingAdvice: '',
    speakingCommentsText: '',
    speakingAdvice: '',
    adminComment: '',
  });
  const [gradeBusy, setGradeBusy] = useState(false);
  const [aiGenBusy, setAiGenBusy] = useState(false);
  const [aiGenError, setAiGenError] = useState('');
  const [emailConfig, setEmailConfig] = useState<{ configured: boolean; provider: string } | null>(
    null,
  );
  const [emailBusyId, setEmailBusyId] = useState<string | null>(null);
  const [emailFallbackMap, setEmailFallbackMap] = useState<
    Record<string, { subject: string; textBody: string; recipient: string; reason: string }>
  >({});
  const [copiedEmailId, setCopiedEmailId] = useState<string | null>(null);

  // Settings form state
  const [settingsDraft, setSettingsDraft] = useState<Omit<CourseSettingsRecord, 'updatedAtMs'>>({
    ...DEFAULT_COURSE_SETTINGS,
  });
  const [settingsBusy, setSettingsBusy] = useState(false);
  const [settingsSavedMsg, setSettingsSavedMsg] = useState('');

  // Exam Media & Lesson Module Manager state
  const [lessonModules, setLessonModules] = useState<ExamLessonModuleRecord[]>([]);
  const [moduleForm, setModuleForm] = useState<{
    title: string;
    description: string;
    board: ExamModuleBoard;
    cefrLevel: PremiumLevelCode;
    skillModule: ExamModuleSkill;
    audioUrl: string;
    audioTitle: string;
    durationLabel: string;
    pdfUrl: string;
    pdfTitle: string;
    pdfSizeLabel: string;
    published: boolean;
  }>({
    title: '',
    description: '',
    board: 'goethe',
    cefrLevel: 'B1',
    skillModule: 'hoeren',
    audioUrl: '',
    audioTitle: '',
    durationLabel: '',
    pdfUrl: '',
    pdfTitle: '',
    pdfSizeLabel: '',
    published: true,
  });
  const [uploadingKind, setUploadingKind] = useState<'audio' | 'pdf' | null>(null);
  const [moduleBusy, setModuleBusy] = useState(false);
  const [moduleFormError, setModuleFormError] = useState('');
  const [moduleFormSuccess, setModuleFormSuccess] = useState('');
  const [moduleListFilterBoard, setModuleListFilterBoard] = useState<'ALL' | ExamModuleBoard>('ALL');
  const [moduleListFilterLevel, setModuleListFilterLevel] = useState<'ALL' | PremiumLevelCode>('ALL');

  useEffect(() => {
    return subscribeLangUpdates(() => setLang(getAppLang()));
  }, []);

  const loadStudents = useCallback(async () => {
    if (!user || !isAdmin) return;
    setStudentsLoading(true);
    try {
      const rows = await fetchAllStudentsForAdmin(user);
      setStudents(rows);
    } catch (err) {
      console.error('Failed to fetch students:', err);
    } finally {
      setStudentsLoading(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    const unsubSettings = subscribeCourseSettings((s) => {
      setSettings(s);
      setSettingsDraft({
        modulePassMarkPct: s.modulePassMarkPct,
        examPassMark: s.examPassMark,
        retryDelayHours: s.retryDelayHours,
        priceA1: s.priceA1,
        priceA2: s.priceA2,
        priceB1: s.priceB1,
        priceB2: s.priceB2,
        priceC1: s.priceC1,
        livePriceA1A2: s.livePriceA1A2,
        livePriceB1B2: s.livePriceB1B2,
      });
    });
    return () => unsubSettings();
  }, []);

  useEffect(() => {
    if (!authReady || !user || !isAdmin) {
      setStudents([]);
      setBookings([]);
      setSubmissions([]);
      setLessonModules([]);
      setFirestoreDownloads([]);
      setServerDownloads([]);
      setEmailConfig(null);
      return;
    }
    void loadStudents();
    const unsubBookings = subscribeAllBookingsForAdmin(user, setBookings);
    const unsubExams = subscribeAllExamSubmissionsAdmin(user, setSubmissions);
    const unsubLessonModules = subscribeAllExamLessonModulesAdmin(user, setLessonModules);
    const unsubDownloads = subscribeAppDownloadsForAdmin(user, setFirestoreDownloads);
    let cancelled = false;

    const loadServerDownloads = () => {
      user
        .getIdToken()
        .then((token) =>
          fetch('/api/admin/app-downloads', {
            headers: { Authorization: `Bearer ${token}` },
          }),
        )
        .then((r) => (r.ok ? r.json() : null))
        .then((data: { downloads?: AppDownloadRecord[] } | null) => {
          if (!cancelled && data && Array.isArray(data.downloads)) {
            setServerDownloads(data.downloads);
          }
        })
        .catch(() => undefined);
    };
    loadServerDownloads();
    const dlPollTimer = window.setInterval(loadServerDownloads, 30000);
    window.addEventListener('dm-app-downloads-ack', loadServerDownloads);

    user
      .getIdToken()
      .then((token) =>
        fetch('/api/admin/email-config', {
          headers: { Authorization: `Bearer ${token}` },
        }),
      )
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { configured?: boolean; provider?: string } | null) => {
        if (!cancelled && data) {
          setEmailConfig({
            configured: Boolean(data.configured),
            provider: data.provider || 'none',
          });
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
      window.clearInterval(dlPollTimer);
      window.removeEventListener('dm-app-downloads-ack', loadServerDownloads);
      unsubBookings();
      unsubExams();
      unsubLessonModules();
      unsubDownloads();
    };
  }, [authReady, user, isAdmin, loadStudents]);

  const mergedDownloads = useMemo(() => {
    const map = new Map<string, AppDownloadRecord>();
    for (const d of serverDownloads) {
      map.set(d.id, d);
    }
    for (const d of firestoreDownloads) {
      const prev = map.get(d.id);
      map.set(d.id, {
        ...d,
        acknowledgedByAdmin: Boolean(d.acknowledgedByAdmin || prev?.acknowledgedByAdmin),
        createdAtMs: d.createdAtMs || prev?.createdAtMs || 0,
      });
    }
    return Array.from(map.values()).sort((a, b) => b.createdAtMs - a.createdAtMs);
  }, [serverDownloads, firestoreDownloads]);

  const t = COPY[lang];

  const nowMs = Date.now();
  const weekAgoMs = nowMs - 7 * 86400000;

  const kpis = useMemo(() => {
    const totalStudents = students.length;
    const premiumCount = students.filter((s) => s.plan === 'premium').length;
    const freeCount = Math.max(0, totalStudents - premiumCount);
    const newThisWeek = students.filter((s) => s.createdAtMs >= weekAgoMs).length;
    const examsPassed = submissions.filter((s) => s.passed).length;
    const examsFailed = submissions.filter(
      (s) => !s.passed && s.status !== 'pending_review',
    ).length;
    const pendingPayments = bookings.filter(
      (b) => b.status === 'pending' || b.status === 'paid',
    ).length;
    const pendingExams = submissions.filter((s) => s.status === 'pending_review').length;
    const totalDownloads = mergedDownloads.length;
    const unackDownloads = mergedDownloads.filter((d) => !d.acknowledgedByAdmin).length;
    return {
      totalStudents,
      premiumCount,
      freeCount,
      newThisWeek,
      examsPassed,
      examsFailed,
      pendingPayments,
      pendingExams,
      totalDownloads,
      unackDownloads,
    };
  }, [students, submissions, bookings, mergedDownloads, weekAgoMs]);

  const filteredStudents = useMemo(() => {
    const q = searchQ.trim().toLowerCase();
    return students.filter((s) => {
      if (planFilter !== 'ALL' && s.plan !== planFilter) return false;
      if (levelFilter !== 'ALL' && s.currentLevel !== levelFilter) return false;
      if (activityFilter === 'active' && (s.lastActivityAtMs || s.createdAtMs) < weekAgoMs) {
        return false;
      }
      if (activityFilter === 'inactive' && (s.lastActivityAtMs || s.createdAtMs) >= weekAgoMs) {
        return false;
      }
      if (!q) return true;
      return (
        s.displayName.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.phone.toLowerCase().includes(q)
      );
    });
  }, [students, searchQ, planFilter, levelFilter, activityFilter, weekAgoMs]);

  const filteredExams = useMemo(() => {
    return submissions.filter((s) => {
      if (examFilter === 'pending_review') return s.status === 'pending_review';
      if (examFilter === 'passed') return s.passed;
      if (examFilter === 'failed') return !s.passed && s.status !== 'pending_review';
      return true;
    });
  }, [submissions, examFilter]);

  if (!authReady) {
    return (
      <div className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-6 text-sm text-[var(--dm-ink-soft)]">
        …
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="rounded-[12px] border-2 border-[var(--dm-oxblood)]/45 bg-[var(--dm-paper-raised)] p-8 text-center">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-[10px] bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)]">
          <Lock className="h-6 w-6" />
        </div>
        <h2 className="serif mt-3 text-xl font-bold text-[var(--dm-ink)]">{t.deniedTitle}</h2>
        <p className="mt-1 text-sm text-[var(--dm-ink-soft)]">{t.deniedDesc}</p>
      </div>
    );
  }

  const openStudentDetail = async (row: AdminStudentRow) => {
    setDetailLoading(true);
    setEditPlan(row.plan);
    setEditLevels([...row.unlockedLevels]);
    setEditNote(row.adminNote || '');
    try {
      const detail = await fetchStudentDetailAdmin(user, row);
      setSelectedDetail(detail);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleSaveStudentDetail = async () => {
    if (!selectedDetail || saveDetailBusy) return;
    setSaveDetailBusy(true);
    try {
      await updateStudentAdminRecord(user, selectedDetail.profile.uid, selectedDetail.profile.email, {
        plan: editPlan,
        unlockedLevels: editLevels,
        adminNote: editNote,
      });
      await loadStudents();
      setSelectedDetail((prev) =>
        prev
          ? {
              ...prev,
              profile: {
                ...prev.profile,
                plan: editPlan,
                unlockedLevels: editPlan === 'free' ? [] : editLevels,
                adminNote: editNote,
              },
            }
          : null,
      );
      window.dispatchEvent(
        new CustomEvent('dm-show-toast', {
          detail: lang === 'fr' ? 'Fiche étudiant mise à jour ✓' : 'Student record updated ✓',
        }),
      );
    } finally {
      setSaveDetailBusy(false);
    }
  };

  const handleExportStudentsCsv = () => {
    downloadCsv(
      `der-deutschmentor-students-${new Date().toISOString().slice(0, 10)}.csv`,
      [
        'UID',
        'Name',
        'Email',
        'Phone',
        'Registration Date',
        'Plan',
        'Unlocked Levels',
        'Current Level',
        'Current Module',
        'Progress %',
        'Streak (days)',
        'Time Spent (min)',
        'Last Activity',
      ],
      filteredStudents.map((s) => [
        s.uid,
        s.displayName,
        s.email,
        s.phone,
        fmtDate(s.createdAtMs, 'en'),
        s.plan,
        s.unlockedLevels.join(' '),
        s.currentLevel,
        s.currentModule,
        s.progressPct,
        s.streakDays,
        s.timeSpentMinutes,
        fmtDate(s.lastActivityAtMs || s.createdAtMs, 'en'),
      ]),
    );
  };

  const handleExportPaymentsCsv = () => {
    downloadCsv(
      `der-deutschmentor-payments-${new Date().toISOString().slice(0, 10)}.csv`,
      [
        'Booking ID',
        'Student Name',
        'Student Email',
        'Level',
        'Amount FCFA',
        'Method',
        'Transaction ID',
        'License Code',
        'Status',
        'Date',
        'Admin Note',
      ],
      bookings.map((b) => [
        b.id,
        b.userName,
        b.userEmail,
        b.cefrLevel,
        b.amountFcfa,
        b.paymentMethod,
        b.transactionId,
        b.licenseCode,
        b.status,
        fmtDate(b.createdAtMs, 'en'),
        b.adminNote,
      ]),
    );
  };

  const splitCommentLines = (raw: string): string[] =>
    raw
      .split(/\r?\n/)
      .map((line) => line.replace(/^[-•*]\s*/, '').trim())
      .filter(Boolean)
      .slice(0, 6);

  const startGrading = (sub: ExamSubmissionRecord) => {
    setGradingId(sub.id);
    setAiGenError('');
    setGradeDraft({
      readingScore: sub.readingScore,
      listeningScore: sub.listeningScore,
      writingScore: sub.writingScore >= 0 ? sub.writingScore : 0,
      speakingScore: sub.speakingScore >= 0 ? sub.speakingScore : 0,
      writingCommentsText: sub.writingComments.join('\n'),
      writingAdvice: sub.writingAdvice || '',
      speakingCommentsText: sub.speakingComments.join('\n'),
      speakingAdvice: sub.speakingAdvice || '',
      adminComment: sub.adminComment || '',
    });
  };

  const handleGenerateAiCorrection = async (sub: ExamSubmissionRecord) => {
    if (aiGenBusy) return;
    setAiGenBusy(true);
    setAiGenError('');
    try {
      const token = await user.getIdToken();
      const resp = await fetch('/api/admin/exams/generate-correction', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          level: sub.level,
          uiLang: lang,
          examType: sub.examType,
          checkpointNumber: sub.checkpointNumber,
          examTitle: sub.examTitle,
          studentName: sub.userName,
          readingScore: gradeDraft.readingScore,
          listeningScore: gradeDraft.listeningScore,
          writingPrompt: sub.writingPrompt,
          writingText: sub.writingText,
          speakingPrompt: sub.speakingPrompt,
          speakingTranscript: sub.speakingTranscript,
          speakingAudioDataUrl: sub.speakingAudioDataUrl,
        }),
      });
      const data = (await resp.json()) as {
        writingScore?: number;
        writingComments?: string[];
        writingAdvice?: string;
        speakingScore?: number;
        speakingComments?: string[];
        speakingAdvice?: string;
        overallCorrectionSummary?: string;
        error?: string;
      };
      if (!resp.ok) {
        throw new Error(data.error || 'Failed to generate AI correction.');
      }
      setGradeDraft((prev) => ({
        ...prev,
        writingScore:
          typeof data.writingScore === 'number' ? data.writingScore : prev.writingScore,
        writingCommentsText: Array.isArray(data.writingComments)
          ? data.writingComments.join('\n')
          : prev.writingCommentsText,
        writingAdvice:
          typeof data.writingAdvice === 'string' ? data.writingAdvice : prev.writingAdvice,
        speakingScore:
          typeof data.speakingScore === 'number' ? data.speakingScore : prev.speakingScore,
        speakingCommentsText: Array.isArray(data.speakingComments)
          ? data.speakingComments.join('\n')
          : prev.speakingCommentsText,
        speakingAdvice:
          typeof data.speakingAdvice === 'string' ? data.speakingAdvice : prev.speakingAdvice,
        adminComment:
          typeof data.overallCorrectionSummary === 'string' && data.overallCorrectionSummary.trim()
            ? data.overallCorrectionSummary.trim()
            : prev.adminComment,
      }));
      window.dispatchEvent(
        new CustomEvent('dm-show-toast', {
          detail:
            lang === 'fr'
              ? 'Correction & notes générées par l’Admin IA ✓ Vérifiez puis transférez.'
              : 'Admin AI correction & marks generated ✓ Review and transfer.',
        }),
      );
    } catch (err) {
      setAiGenError(err instanceof Error ? err.message : 'Admin AI error');
    } finally {
      setAiGenBusy(false);
    }
  };

  const sendExamEmailHelper = async (
    sub: ExamSubmissionRecord,
    payload: {
      readingScore: number;
      listeningScore: number;
      writingScore: number;
      speakingScore: number;
      totalScore: number;
      passed: boolean;
      writingComments: string[];
      writingAdvice: string;
      speakingComments: string[];
      speakingAdvice: string;
      adminComment: string;
      certNumber: string;
    },
  ): Promise<boolean> => {
    setEmailBusyId(sub.id);
    try {
      const token = await user.getIdToken();
      const resp = await fetch('/api/admin/exams/send-result-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          toEmail: sub.userEmail,
          studentName: sub.userName,
          level: sub.level,
          examType: sub.examType,
          checkpointNumber: sub.checkpointNumber,
          examTitle: sub.examTitle,
          uiLang: lang,
          readingScore: payload.readingScore,
          listeningScore: payload.listeningScore,
          writingScore: payload.writingScore,
          speakingScore: payload.speakingScore,
          totalScore: payload.totalScore,
          passed: payload.passed,
          examPassMark: settings.examPassMark,
          writingComments: payload.writingComments,
          writingAdvice: payload.writingAdvice,
          speakingComments: payload.speakingComments,
          speakingAdvice: payload.speakingAdvice,
          adminComment: payload.adminComment,
          certNumber: payload.certNumber,
        }),
      });
      const data = (await resp.json()) as {
        sent?: boolean;
        configured?: boolean;
        recipient?: string;
        subject?: string;
        textBody?: string;
        reason?: string;
        error?: string;
      };
      const wasSent = Boolean(resp.ok && data.sent);
      const reason = data.reason || data.error || 'Email could not be delivered automatically.';
      await recordExamEmailResultAdmin(user, sub.id, {
        sent: wasSent,
        recipient: sub.userEmail,
        error: wasSent ? '' : reason,
      });

      if (wasSent) {
        setEmailFallbackMap((prev) => {
          const next = { ...prev };
          delete next[sub.id];
          return next;
        });
        return true;
      }

      if (data.textBody || data.subject) {
        setEmailFallbackMap((prev) => ({
          ...prev,
          [sub.id]: {
            subject: data.subject || `DER Deutschmentor Result - ${sub.examTitle}`,
            textBody: data.textBody || '',
            recipient: data.recipient || sub.userEmail,
            reason,
          },
        }));
      }
      return false;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Email request failed';
      await recordExamEmailResultAdmin(user, sub.id, {
        sent: false,
        recipient: sub.userEmail,
        error: msg,
      }).catch(() => undefined);
      return false;
    } finally {
      setEmailBusyId(null);
    }
  };

  const handleSaveGrade = async (sub: ExamSubmissionRecord, sendEmailAfter = true) => {
    if (gradeBusy) return;
    setGradeBusy(true);
    try {
      const writingComments = splitCommentLines(gradeDraft.writingCommentsText);
      const speakingComments = splitCommentLines(gradeDraft.speakingCommentsText);
      const result = await updateExamSubmissionAdmin(user, sub, {
        readingScore: gradeDraft.readingScore,
        listeningScore: gradeDraft.listeningScore,
        writingScore: gradeDraft.writingScore,
        speakingScore: gradeDraft.speakingScore,
        examPassMark: settings.examPassMark,
        writingComments,
        writingAdvice: gradeDraft.writingAdvice,
        speakingComments,
        speakingAdvice: gradeDraft.speakingAdvice,
        adminComment: gradeDraft.adminComment,
      });

      let emailOk = false;
      if (sendEmailAfter && sub.userEmail) {
        emailOk = await sendExamEmailHelper(sub, {
          readingScore: gradeDraft.readingScore,
          listeningScore: gradeDraft.listeningScore,
          writingScore: gradeDraft.writingScore,
          speakingScore: gradeDraft.speakingScore,
          totalScore: result.totalScore,
          passed: result.passed,
          writingComments,
          writingAdvice: gradeDraft.writingAdvice,
          speakingComments,
          speakingAdvice: gradeDraft.speakingAdvice,
          adminComment: gradeDraft.adminComment,
          certNumber: result.certificate.certNumber,
        });
      }

      if (!sendEmailAfter || emailOk) {
        setGradingId(null);
      }

      window.dispatchEvent(
        new CustomEvent('dm-show-toast', {
          detail:
            sendEmailAfter && emailOk
              ? lang === 'fr'
                ? `Certificat (${result.certificate.certNumber}) transféré & e-mail envoyé ✓`
                : `Certificate (${result.certificate.certNumber}) transferred & email sent ✓`
              : sendEmailAfter
                ? lang === 'fr'
                  ? `Certificat (${result.certificate.certNumber}) transféré ✓ (E-mail manuel prêt ci-dessous)`
                  : `Certificate (${result.certificate.certNumber}) transferred ✓ (Manual email fallback below)`
                : lang === 'fr'
                  ? `Note enregistrée & certificat (${result.certificate.certNumber}) transféré ✓`
                  : `Verified & certificate (${result.certificate.certNumber}) transferred ✓`,
        }),
      );
    } finally {
      setGradeBusy(false);
    }
  };

  const handleResendExamEmail = async (sub: ExamSubmissionRecord) => {
    if (emailBusyId || !sub.userEmail) return;
    let certNumber = sub.certificateId;
    if (sub.certificateId) {
      const certRec = await fetchCertificateById(sub.certificateId);
      if (certRec?.certNumber) certNumber = certRec.certNumber;
    }
    const emailOk = await sendExamEmailHelper(sub, {
      readingScore: sub.readingScore,
      listeningScore: sub.listeningScore,
      writingScore: Math.max(0, sub.writingScore),
      speakingScore: Math.max(0, sub.speakingScore),
      totalScore: sub.totalScore,
      passed: sub.passed,
      writingComments: sub.writingComments,
      writingAdvice: sub.writingAdvice,
      speakingComments: sub.speakingComments,
      speakingAdvice: sub.speakingAdvice,
      adminComment: sub.adminComment,
      certNumber,
    });
    window.dispatchEvent(
      new CustomEvent('dm-show-toast', {
        detail: emailOk
          ? lang === 'fr'
            ? `E-mail envoyé à ${sub.userEmail} ✓`
            : `Result email sent to ${sub.userEmail} ✓`
          : lang === 'fr'
            ? 'Envoi auto indisponible — utilisez la copie manuelle ci-dessous.'
            : 'Auto-send unavailable — manual email ready below.',
      }),
    );
  };

  const handleCopyFallbackEmail = async (subId: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedEmailId(subId);
      window.setTimeout(() => {
        setCopiedEmailId((prev) => (prev === subId ? null : prev));
      }, 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-6">
      {/* Admin Header */}
      <div className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="eyebrow">ADMIN · {user.email}</div>
            <h1 className="serif mt-1 text-2xl font-bold text-[var(--dm-ink)] sm:text-3xl">
              {t.title}
            </h1>
            <p className="mt-1 text-sm text-[var(--dm-ink-soft)]">{t.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => void loadStudents()}
            className="btn outline small flex items-center gap-1.5"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${studentsLoading ? 'animate-spin' : ''}`} />
            {t.refreshBtn}
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--dm-line)] pt-4">
          {(
            [
              { id: 'overview', icon: BarChart3, label: t.tabs.overview },
              {
                id: 'students',
                icon: Users,
                label: `${t.tabs.students} (${students.length})`,
              },
              {
                id: 'payments',
                icon: CreditCard,
                label: `${t.tabs.payments}${kpis.pendingPayments > 0 ? ` (${kpis.pendingPayments})` : ''}`,
              },
              {
                id: 'exams',
                icon: ClipboardCheck,
                label: `${t.tabs.exams}${kpis.pendingExams > 0 ? ` (${kpis.pendingExams})` : ''}`,
              },
              {
                id: 'modules',
                icon: Headphones,
                label: `${t.tabs.modules} (${lessonModules.length})`,
              },
              { id: 'settings', icon: Settings, label: t.tabs.settings },
              { id: 'ai', icon: Sparkles, label: t.tabs.ai },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`font-display inline-flex items-center gap-2 rounded-[8px] border px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white'
                    : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: DASHBOARD KPIs */}
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: t.kpiTotal, value: kpis.totalStudents, tone: 'var(--dm-ink)' },
              { label: t.kpiPremium, value: kpis.premiumCount, tone: 'var(--dm-forest)' },
              { label: t.kpiFree, value: kpis.freeCount, tone: 'var(--dm-ink-soft)' },
              { label: t.kpiNewWeek, value: kpis.newThisWeek, tone: 'var(--dm-gold)' },
              { label: t.kpiPassed, value: kpis.examsPassed, tone: 'var(--dm-forest)' },
              { label: t.kpiFailed, value: kpis.examsFailed, tone: 'var(--dm-oxblood)' },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-sm"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--dm-ink-soft)]">
                  {card.label}
                </div>
                <div
                  className="font-display mt-2 text-3xl font-extrabold"
                  style={{ color: card.tone }}
                >
                  {card.value}
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[var(--dm-ink)]">
                  {lang === 'fr' ? 'Paiements en attente' : 'Pending Payments'}
                </h3>
                <span className="rounded-[6px] bg-[var(--dm-gold-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--dm-oxblood)]">
                  {kpis.pendingPayments}
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--dm-ink-soft)]">
                {kpis.pendingPayments === 0
                  ? t.emptyPayments
                  : lang === 'fr'
                    ? 'Vérifiez le paiement MTN MoMo / Stripe puis cliquez « Marquer payé » ou « Activer ».'
                    : 'Verify MTN MoMo / Stripe payment then click Mark as Paid or Activate.'}
              </p>
              <button
                type="button"
                onClick={() => setTab('payments')}
                className="btn outline small mt-3"
              >
                {t.tabs.payments} →
              </button>
            </div>

            <div className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[var(--dm-ink)]">
                  {lang === 'fr' ? 'Copies en attente de correction' : 'Exams Pending Review'}
                </h3>
                <span className="rounded-[6px] bg-[var(--dm-gold-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--dm-oxblood)]">
                  {kpis.pendingExams}
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--dm-ink-soft)]">
                {kpis.pendingExams === 0
                  ? lang === 'fr'
                    ? 'Aucune copie en attente manuelle.'
                    : 'No pending manual exam reviews.'
                  : lang === 'fr'
                    ? 'Lisez le texte Schreiben, écoutez l’audio Sprechen et attribuez une note.'
                    : 'Inspect Schreiben text, listen to Sprechen audio, and enter final marks.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setExamFilter('pending_review');
                  setTab('exams');
                }}
                className="btn outline small mt-3"
              >
                {t.tabs.exams} →
              </button>
            </div>
          </div>

          {/* App Downloads & Install Alerts */}
          <div className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Download className="h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" />
                  <h3 className="font-display text-base font-bold text-[var(--dm-ink)]">
                    {lang === 'fr'
                      ? 'Téléchargements de l’application'
                      : lang === 'de'
                        ? 'App-Downloads & Installationen'
                        : 'App Downloads & Installs'}
                  </h3>
                  <span className="rounded-[6px] bg-[var(--dm-surface-soft)] px-2 py-0.5 text-xs font-bold tabular-nums text-[var(--dm-ink)]">
                    {kpis.totalDownloads}
                  </span>
                  {kpis.unackDownloads > 0 && (
                    <span className="rounded-[6px] bg-[#DBEAFE] px-2 py-0.5 text-xs font-bold tabular-nums text-[#1D4ED8]">
                      {kpis.unackDownloads}{' '}
                      {lang === 'fr' ? 'nouveau(x)' : lang === 'de' ? 'neu' : 'new'}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-[var(--dm-ink-soft)]">
                  {lang === 'fr'
                    ? 'Notification en direct dès qu’un visiteur ou étudiant installe ou télécharge l’appli.'
                    : lang === 'de'
                      ? 'Live-Benachrichtigung, sobald jemand die App installiert oder herunterlädt.'
                      : 'Live alerts whenever any visitor or learner installs or starts downloading the app.'}
                </p>
              </div>
              {kpis.unackDownloads > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const pendingItems = mergedDownloads.filter((d) => !d.acknowledgedByAdmin);
                    const ids = pendingItems.map((d) => d.id);
                    setServerDownloads((prev) =>
                      prev.map((d) =>
                        ids.includes(d.id) ? { ...d, acknowledgedByAdmin: true } : d,
                      ),
                    );
                    void user
                      .getIdToken()
                      .then((token) =>
                        fetch('/api/admin/app-downloads/ack', {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json',
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify({ all: true }),
                        }),
                      )
                      .catch(() => undefined);
                    for (const item of pendingItems) {
                      if (
                        item.userId !== 'guest' &&
                        firestoreDownloads.some((f) => f.id === item.id)
                      ) {
                        void acknowledgeAppDownloadFirestore(user, item.id).catch(() => undefined);
                      }
                    }
                    window.dispatchEvent(new CustomEvent('dm-app-downloads-ack'));
                  }}
                  className="btn outline small whitespace-nowrap"
                >
                  <Check className="h-3.5 w-3.5" />
                  {lang === 'fr' ? 'Tout marquer vu' : lang === 'de' ? 'Alle gelesen' : 'Mark all seen'}
                </button>
              )}
            </div>

            {mergedDownloads.length === 0 ? (
              <p className="mt-3 text-xs text-[var(--dm-ink-soft)]">
                {lang === 'fr'
                  ? 'Aucun téléchargement enregistré pour le moment.'
                  : lang === 'de'
                    ? 'Noch keine App-Downloads erfasst.'
                    : 'No app downloads recorded yet.'}
              </p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--dm-line)] text-[11px] uppercase tracking-wider text-[var(--dm-ink-soft)]">
                      <th className="py-2 pr-3">{lang === 'fr' ? 'Utilisateur' : 'User'}</th>
                      <th className="py-2 pr-3">{lang === 'fr' ? 'Action' : 'Event'}</th>
                      <th className="py-2 pr-3">{lang === 'fr' ? 'Plateforme' : 'Platform'}</th>
                      <th className="py-2 pr-3">{lang === 'fr' ? 'Source' : 'Source'}</th>
                      <th className="py-2 pr-3">{lang === 'fr' ? 'Date' : 'When'}</th>
                      <th className="py-2 text-right">{lang === 'fr' ? 'Statut' : 'Status'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--dm-line)]/60">
                    {mergedDownloads.slice(0, 20).map((dl) => (
                      <tr key={dl.id}>
                        <td className="py-2.5 pr-3">
                          <div className="font-semibold text-[var(--dm-ink)]">{dl.userName}</div>
                          <div className="text-[11px] text-[var(--dm-ink-soft)]">
                            {dl.userEmail || (lang === 'fr' ? 'Visiteur invité' : 'Guest visitor')}
                          </div>
                        </td>
                        <td className="py-2.5 pr-3 font-semibold text-[var(--dm-ink)]">
                          {dl.eventType === 'pwa_installed'
                            ? lang === 'fr'
                              ? 'Appli installée'
                              : lang === 'de'
                                ? 'App installiert'
                                : 'App Installed'
                            : lang === 'fr'
                              ? 'Téléchargement lancé'
                              : lang === 'de'
                                ? 'Download gestartet'
                                : 'Download Started'}
                        </td>
                        <td className="py-2.5 pr-3 uppercase text-[var(--dm-ink-soft)]">
                          {dl.platform}
                        </td>
                        <td className="py-2.5 pr-3 text-[var(--dm-ink-soft)]">{dl.source}</td>
                        <td className="py-2.5 pr-3 tabular-nums text-[var(--dm-ink-soft)]">
                          {dl.createdAtMs
                            ? `${fmtDate(dl.createdAtMs, lang)} ${new Date(dl.createdAtMs).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}`
                            : '—'}
                        </td>
                        <td className="py-2.5 text-right">
                          {dl.acknowledgedByAdmin ? (
                            <span className="text-[11px] font-semibold text-[var(--dm-forest)]">
                              {lang === 'fr' ? 'Vu' : 'Seen'}
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setServerDownloads((prev) =>
                                  prev.map((d) =>
                                    d.id === dl.id ? { ...d, acknowledgedByAdmin: true } : d,
                                  ),
                                );
                                void user
                                  .getIdToken()
                                  .then((token) =>
                                    fetch('/api/admin/app-downloads/ack', {
                                      method: 'POST',
                                      headers: {
                                        'Content-Type': 'application/json',
                                        Authorization: `Bearer ${token}`,
                                      },
                                      body: JSON.stringify({ ids: [dl.id] }),
                                    }),
                                  )
                                  .catch(() => undefined);
                                if (
                                  dl.userId !== 'guest' &&
                                  firestoreDownloads.some((f) => f.id === dl.id)
                                ) {
                                  void acknowledgeAppDownloadFirestore(user, dl.id).catch(
                                    () => undefined,
                                  );
                                }
                                window.dispatchEvent(new CustomEvent('dm-app-downloads-ack'));
                              }}
                              className="btn outline small whitespace-nowrap"
                              style={{ padding: '4px 10px', fontSize: '11px' }}
                            >
                              {lang === 'fr' ? 'Marquer vu' : 'Mark seen'}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: STUDENTS TABLE + DETAIL */}
      {tab === 'students' && (
        <div className="space-y-5">
          <div className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-1 flex-wrap items-center gap-2">
                <div className="relative min-w-[220px] flex-1">
                  <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[var(--dm-ink-soft)]" />
                  <input
                    type="search"
                    value={searchQ}
                    onChange={(e) => setSearchQ(e.target.value)}
                    placeholder={lang === 'fr' ? 'Nom, e-mail ou téléphone…' : 'Search name, email, or phone…'}
                    className="w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] py-2 pr-3 pl-9 text-xs text-[var(--dm-ink)]"
                  />
                </div>
                <select
                  value={planFilter}
                  onChange={(e) => setPlanFilter(e.target.value as 'ALL' | 'free' | 'premium')}
                  className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-2 text-xs font-semibold text-[var(--dm-ink)]"
                >
                  <option value="ALL">{lang === 'fr' ? 'Tous plans' : 'All plans'}</option>
                  <option value="free">Free</option>
                  <option value="premium">Premium</option>
                </select>
                <select
                  value={levelFilter}
                  onChange={(e) => setLevelFilter(e.target.value as 'ALL' | PremiumLevelCode)}
                  className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-2 text-xs font-semibold text-[var(--dm-ink)]"
                >
                  <option value="ALL">{lang === 'fr' ? 'Tous niveaux' : 'All levels'}</option>
                  {PREMIUM_LEVEL_ORDER.map((lv) => (
                    <option key={lv} value={lv}>
                      {lv}
                    </option>
                  ))}
                </select>
                <select
                  value={activityFilter}
                  onChange={(e) => setActivityFilter(e.target.value as 'ALL' | 'active' | 'inactive')}
                  className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-2 text-xs font-semibold text-[var(--dm-ink)]"
                >
                  <option value="ALL">{lang === 'fr' ? 'Toute activité' : 'All activity'}</option>
                  <option value="active">{lang === 'fr' ? 'Actif (≤ 7j)' : 'Active (≤ 7d)'}</option>
                  <option value="inactive">{lang === 'fr' ? 'Inactif (> 7j)' : 'Inactive (> 7d)'}</option>
                </select>
              </div>
              <button
                type="button"
                onClick={handleExportStudentsCsv}
                disabled={filteredStudents.length === 0}
                className="btn outline small flex items-center gap-1.5 disabled:opacity-40"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                {t.exportCsv}
              </button>
            </div>

            {filteredStudents.length === 0 ? (
              <p className="mt-6 text-center text-sm text-[var(--dm-ink-soft)]">
                {t.emptyStudents}
              </p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[780px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--dm-line)] text-[11px] uppercase text-[var(--dm-ink-soft)]">
                      <th className="py-2 pr-3">{lang === 'fr' ? 'Étudiant' : 'Student'}</th>
                      <th className="py-2 pr-3">{lang === 'fr' ? 'Contact' : 'Email / Phone'}</th>
                      <th className="py-2 pr-3">{lang === 'fr' ? 'Inscription' : 'Joined'}</th>
                      <th className="py-2 pr-3">Plan</th>
                      <th className="py-2 pr-3">{lang === 'fr' ? 'Niveau / Mod.' : 'Level / Mod.'}</th>
                      <th className="py-2 pr-3">{lang === 'fr' ? 'Dernière activité' : 'Last Active'}</th>
                      <th className="py-2 pr-3">{lang === 'fr' ? 'Progrès' : 'Progress'}</th>
                      <th className="py-2 text-right">{lang === 'fr' ? 'Action' : 'Action'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map((s) => (
                      <tr key={s.uid} className="border-b border-[var(--dm-line)]/60">
                        <td className="py-2.5 pr-3 font-semibold text-[var(--dm-ink)]">
                          {s.displayName}
                          {s.role === 'admin' && (
                            <span className="ml-1.5 rounded bg-[var(--dm-oxblood)] px-1.5 py-0.5 text-[10px] font-bold text-white">
                              ADMIN
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 pr-3 text-[var(--dm-ink-soft)]">
                          <div>{s.email || '—'}</div>
                          {s.phone && <div className="text-[11px]">{s.phone}</div>}
                        </td>
                        <td className="py-2.5 pr-3 text-[var(--dm-ink-soft)]">
                          {fmtDate(s.createdAtMs, lang)}
                        </td>
                        <td className="py-2.5 pr-3">
                          <span
                            className={`rounded-[6px] px-2 py-0.5 text-[11px] font-bold ${
                              s.plan === 'premium'
                                ? 'bg-[var(--dm-forest-soft)] text-[var(--dm-forest)]'
                                : 'bg-[var(--dm-paper)] text-[var(--dm-ink-soft)] border border-[var(--dm-line)]'
                            }`}
                          >
                            {s.plan === 'premium'
                              ? `Premium (${s.unlockedLevels.join(',') || '—'})`
                              : 'Free'}
                          </span>
                        </td>
                        <td className="py-2.5 pr-3 font-semibold text-[var(--dm-ink)]">
                          {s.currentLevel} · M{s.currentModule}
                        </td>
                        <td className="py-2.5 pr-3 text-[var(--dm-ink-soft)]">
                          {fmtDate(s.lastActivityAtMs || s.createdAtMs, lang)}
                        </td>
                        <td className="py-2.5 pr-3 font-bold text-[var(--dm-oxblood)]">
                          {s.progressPct}%
                        </td>
                        <td className="py-2.5 text-right">
                          <button
                            type="button"
                            onClick={() => void openStudentDetail(s)}
                            className="btn outline small"
                          >
                            {lang === 'fr' ? 'Fiche détail' : 'Details'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Student Detail Panel */}
          {detailLoading && (
            <div className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 text-xs">
              …
            </div>
          )}
          {selectedDetail && !detailLoading && (
            <div className="rounded-[12px] border-2 border-[var(--dm-oxblood)] bg-[var(--dm-paper-raised)] p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--dm-line)] pb-4">
                <div>
                  <div className="eyebrow">FICHE ÉTUDIANT</div>
                  <h2 className="serif text-xl font-bold text-[var(--dm-ink)]">
                    {selectedDetail.profile.displayName}
                  </h2>
                  <p className="text-xs text-[var(--dm-ink-soft)]">
                    {selectedDetail.profile.email || '—'} ·{' '}
                    {selectedDetail.profile.phone || 'No phone'} · Streak:{' '}
                    <strong>{selectedDetail.profile.streakDays} j</strong> · Temps:{' '}
                    <strong>{selectedDetail.profile.timeSpentMinutes} min</strong>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedDetail(null)}
                  className="rounded-[8px] border border-[var(--dm-line)] p-1.5 text-[var(--dm-ink-soft)] hover:text-[var(--dm-ink)]"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 grid gap-6 lg:grid-cols-2">
                {/* Plan & Levels Manual Manager */}
                <div className="space-y-3 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4">
                  <h3 className="font-display text-sm font-bold text-[var(--dm-ink)]">
                    {lang === 'fr'
                      ? 'Gestion manuelle du plan & niveaux payés'
                      : 'Manual Plan & Level Access'}
                  </h3>
                  <div className="flex gap-2">
                    {(['free', 'premium'] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setEditPlan(p)}
                        className={`rounded-[8px] border px-3 py-1.5 text-xs font-bold uppercase ${
                          editPlan === p
                            ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white'
                            : 'border-[var(--dm-line)] bg-[var(--dm-paper-raised)] text-[var(--dm-ink)]'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                  {editPlan === 'premium' && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {PREMIUM_LEVEL_ORDER.map((lv) => {
                        const checked = editLevels.includes(lv);
                        return (
                          <label
                            key={lv}
                            className="flex cursor-pointer items-center gap-1.5 rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2.5 py-1 text-xs font-bold"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                setEditLevels((prev) =>
                                  checked ? prev.filter((x) => x !== lv) : [...prev, lv],
                                )
                              }
                            />
                            {lv}
                          </label>
                        );
                      })}
                    </div>
                  )}
                  <div>
                    <label className="text-[11px] font-bold uppercase text-[var(--dm-ink-soft)]">
                      {lang === 'fr' ? 'Notes du formateur / Admin' : 'Admin Notes'}
                    </label>
                    <textarea
                      rows={3}
                      value={editNote}
                      onChange={(e) => setEditNote(e.target.value)}
                      className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-2.5 text-xs text-[var(--dm-ink)]"
                    />
                  </div>
                  <button
                    type="button"
                    disabled={saveDetailBusy}
                    onClick={() => void handleSaveStudentDetail()}
                    className="btn small disabled:opacity-50"
                  >
                    {saveDetailBusy
                      ? '…'
                      : lang === 'fr'
                        ? 'Enregistrer le statut & notes'
                        : 'Save Student Status & Notes'}
                  </button>
                </div>

                {/* Module & Exam History */}
                <div className="space-y-3 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4">
                  <h3 className="font-display text-sm font-bold text-[var(--dm-ink)]">
                    {lang === 'fr'
                      ? `Progression Modules (${selectedDetail.modules.length}) & Examens (${selectedDetail.exams.length})`
                      : `Module Progress (${selectedDetail.modules.length}) & Exams (${selectedDetail.exams.length})`}
                  </h3>
                  {selectedDetail.modules.length === 0 ? (
                    <p className="text-xs text-[var(--dm-ink-soft)]">
                      {lang === 'fr' ? 'Aucun module démarré.' : 'No modules started yet.'}
                    </p>
                  ) : (
                    <div className="max-h-40 space-y-1.5 overflow-y-auto pr-1 text-xs">
                      {selectedDetail.modules.map((m) => (
                        <div
                          key={m.moduleCode}
                          className="flex items-center justify-between rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2.5 py-1.5"
                        >
                          <span className="font-semibold">
                            {m.level} M{m.moduleId}
                          </span>
                          <span>
                            Quiz: <strong>{m.exerciseScorePct}%</strong> ·{' '}
                            {m.completed ? '✓' : 'En cours'}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                  {selectedDetail.exams.length > 0 && (
                    <div className="max-h-44 space-y-1.5 overflow-y-auto pt-2 text-xs">
                      {selectedDetail.exams.map((ex) => (
                        <div
                          key={ex.id}
                          className="rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2.5 py-1.5"
                        >
                          <div className="flex justify-between gap-2 font-bold">
                            <span>
                              {ex.level}{' '}
                              {ex.examType === 'final'
                                ? 'Final'
                                : `Checkpoint M${ex.afterModuleId}`}
                            </span>
                            <span>
                              {ex.status === 'pending_review'
                                ? 'En attente'
                                : `${ex.totalScore}/100 (${ex.passed ? 'OK' : 'KO'})`}
                            </span>
                          </div>
                          <div className="mt-0.5 flex flex-wrap gap-2 text-[10px] text-[var(--dm-ink-soft)]">
                            {ex.transferredToStudent && <span>✓ Transféré</span>}
                            {ex.emailStatus === 'sent' && <span>✉ E-mail envoyé</span>}
                            {ex.certificateId && <span>🏆 Certificat</span>}
                          </div>
                          {ex.writingAdvice && (
                            <p className="mt-0.5 text-[11px] text-[var(--dm-ink-soft)]">
                              IA: {ex.writingAdvice}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  {selectedDetail.certificates.length > 0 && (
                    <div className="space-y-1 pt-2 text-[11px]">
                      <div className="font-bold uppercase text-[var(--dm-ink-soft)]">
                        {lang === 'fr'
                          ? `Certificats transférés (${selectedDetail.certificates.length})`
                          : `Transferred Certificates (${selectedDetail.certificates.length})`}
                      </div>
                      {selectedDetail.certificates.map((cert) => (
                        <div
                          key={cert.id}
                          className="flex items-center justify-between rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2.5 py-1"
                        >
                          <span className="font-semibold">
                            {cert.examTitle} · {cert.score}/100
                          </span>
                          <code className="font-mono text-[10px] text-[var(--dm-oxblood)]">
                            {cert.certNumber}
                          </code>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: PAYMENTS & PREMIUM ACTIVATION */}
      {tab === 'payments' && (
        <div className="space-y-5">
          <div className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="serif text-xl font-bold text-[var(--dm-ink)]">
                {lang === 'fr' ? 'Liste des paiements & licences' : 'Payments & License Queue'}
              </h2>
              <button
                type="button"
                onClick={handleExportPaymentsCsv}
                disabled={bookings.length === 0}
                className="btn outline small flex items-center gap-1.5 disabled:opacity-40"
              >
                <Download className="h-3.5 w-3.5" />
                {t.exportCsv}
              </button>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!licenseInput.trim()) return;
                setPaymentMsg('');
                try {
                  const res = await activateBookingByLicense(user, licenseInput, 'Activated in Admin');
                  setLicenseInput('');
                  setPaymentMsg(`✓ ${res.licenseCode} activée pour ${res.userEmail}`);
                } catch (err) {
                  setPaymentMsg(err instanceof Error ? err.message : 'Activation error');
                }
              }}
              className="mt-4 flex flex-wrap gap-2"
            >
              <input
                type="text"
                value={licenseInput}
                onChange={(e) => setLicenseInput(e.target.value.toUpperCase())}
                placeholder="DM-A1-XXXX-XXXX"
                className="min-w-[220px] flex-1 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 font-mono text-xs font-bold uppercase text-[var(--dm-ink)]"
              />
              <button type="submit" className="btn small">
                {lang === 'fr' ? 'Activer par code licence ✓' : 'Activate by License ✓'}
              </button>
            </form>
            {paymentMsg && (
              <p className="mt-2 text-xs font-bold text-[var(--dm-oxblood)]">{paymentMsg}</p>
            )}

            {bookings.length === 0 ? (
              <p className="mt-6 text-center text-sm text-[var(--dm-ink-soft)]">
                {t.emptyPayments}
              </p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[820px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--dm-line)] text-[11px] uppercase text-[var(--dm-ink-soft)]">
                      <th className="py-2 pr-3">{lang === 'fr' ? 'Étudiant' : 'Student'}</th>
                      <th className="py-2 pr-3">{lang === 'fr' ? 'Niveau' : 'Level'}</th>
                      <th className="py-2 pr-3">{lang === 'fr' ? 'Montant' : 'Amount'}</th>
                      <th className="py-2 pr-3">{lang === 'fr' ? 'Méthode / ID' : 'Method / Tx ID'}</th>
                      <th className="py-2 pr-3">{lang === 'fr' ? 'Licence' : 'License'}</th>
                      <th className="py-2 pr-3">Date</th>
                      <th className="py-2 pr-3">{lang === 'fr' ? 'Statut' : 'Status'}</th>
                      <th className="py-2 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((b) => (
                      <tr key={b.id} className="border-b border-[var(--dm-line)]/60">
                        <td className="py-2.5 pr-3">
                          <div className="font-semibold text-[var(--dm-ink)]">{b.userName}</div>
                          <div className="text-[11px] text-[var(--dm-ink-soft)]">{b.userEmail}</div>
                        </td>
                        <td className="py-2.5 pr-3 font-bold text-[var(--dm-oxblood)]">
                          {b.cefrLevel}
                        </td>
                        <td className="py-2.5 pr-3 font-semibold">
                          {b.amountFcfa.toLocaleString('fr-FR')} FCFA
                        </td>
                        <td className="py-2.5 pr-3 text-[var(--dm-ink-soft)]">
                          <div>
                            {b.paymentMethod === 'STRIPE'
                              ? 'Carte Bancaire (Stripe)'
                              : b.paymentMethod === 'ORANGE_MONEY'
                                ? 'Orange Money'
                                : 'MTN MoMo'}
                          </div>
                          {b.transactionId && (
                            <code className="text-[11px] font-bold">{b.transactionId}</code>
                          )}
                        </td>
                        <td className="py-2.5 pr-3">
                          <code className="rounded bg-[var(--dm-paper)] px-1.5 py-0.5 font-mono font-bold">
                            {b.licenseCode}
                          </code>
                        </td>
                        <td className="py-2.5 pr-3 text-[var(--dm-ink-soft)]">
                          {fmtDate(b.createdAtMs, lang)}
                        </td>
                        <td className="py-2.5 pr-3">
                          <span
                            className={`rounded-[6px] px-2 py-0.5 text-[10px] font-bold uppercase ${
                              b.status === 'activated'
                                ? 'bg-[var(--dm-forest-soft)] text-[var(--dm-forest)]'
                                : b.status === 'paid'
                                  ? 'bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)]'
                                  : b.status === 'rejected'
                                    ? 'bg-[#FEE2E2] text-[#B91C1C] dark:bg-[#451A1A] dark:text-[#FCA5A5]'
                                    : 'border border-[var(--dm-gold)] bg-[var(--dm-gold-soft)] text-[var(--dm-ink)]'
                            }`}
                          >
                            {b.status === 'paid'
                              ? lang === 'fr'
                                ? 'Payé'
                                : 'Paid'
                              : b.status === 'pending'
                                ? lang === 'fr'
                                  ? 'En attente'
                                  : 'Pending'
                                : b.status}
                          </span>
                        </td>
                        <td className="py-2.5 text-right">
                          <div className="flex justify-end gap-1.5">
                            {b.status === 'pending' && (
                              <button
                                type="button"
                                disabled={paymentBusyId === b.id}
                                onClick={async () => {
                                  setPaymentBusyId(b.id);
                                  try {
                                    await markBookingPaidAdmin(user, b.id);
                                  } finally {
                                    setPaymentBusyId(null);
                                  }
                                }}
                                className="btn outline small"
                              >
                                {lang === 'fr' ? 'Marquer payé' : 'Mark as paid'}
                              </button>
                            )}
                            {(b.status === 'pending' || b.status === 'paid') && (
                              <>
                                <button
                                  type="button"
                                  disabled={paymentBusyId === b.id}
                                  onClick={async () => {
                                    setPaymentBusyId(b.id);
                                    try {
                                      await activateBookingRecordAdmin(user, b);
                                    } finally {
                                      setPaymentBusyId(null);
                                    }
                                  }}
                                  className="btn small"
                                >
                                  {lang === 'fr' ? 'Activer' : 'Activate'}
                                </button>
                                <button
                                  type="button"
                                  disabled={paymentBusyId === b.id}
                                  onClick={async () => {
                                    setPaymentBusyId(b.id);
                                    try {
                                      await rejectBookingById(user, b.id, 'Rejected by admin');
                                    } finally {
                                      setPaymentBusyId(null);
                                    }
                                  }}
                                  className="rounded-[8px] border border-[var(--dm-oxblood)]/40 px-2 py-1 text-[11px] font-bold text-[var(--dm-oxblood)]"
                                >
                                  ×
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: EXAM SUBMISSIONS, ADMIN AI CORRECTION, CERTIFICATE TRANSFER & EMAIL */}
      {tab === 'exams' && (
        <div className="space-y-4">
          {emailConfig && !emailConfig.configured && (
            <div className="flex flex-wrap items-start gap-2.5 rounded-[12px] border border-[var(--dm-gold)] bg-[var(--dm-gold-soft)] px-4 py-3 text-xs text-[var(--dm-ink)]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--dm-oxblood)]" />
              <div>
                <strong className="font-bold text-[var(--dm-oxblood)]">
                  {lang === 'fr'
                    ? 'Envoi automatique d’e-mails non configuré sur le serveur'
                    : lang === 'de'
                      ? 'Automatischer E-Mail-Versand noch nicht konfiguriert'
                      : 'Automatic Email Delivery Not Configured Yet'}
                </strong>
                <p className="mt-0.5 text-[11px] text-[var(--dm-ink-soft)]">
                  {lang === 'fr'
                    ? 'Ajoutez RESEND_API_KEY (ou SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM) dans Settings > Secrets pour envoyer automatiquement les résultats. En attendant, un modèle prêt à copier / mailto s’affiche lors de la validation.'
                    : 'Add RESEND_API_KEY (or SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM) in Settings > Secrets for automatic emails. Meanwhile, a ready-to-copy / mailto fallback appears after verification.'}
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-4">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'ALL', label: lang === 'fr' ? 'Tous' : 'All' },
                  {
                    id: 'pending_review',
                    label: lang === 'fr' ? 'Correction en attente' : 'Pending Review',
                  },
                  { id: 'failed', label: lang === 'fr' ? 'Échoués' : 'Failed' },
                  { id: 'passed', label: lang === 'fr' ? 'Réussis' : 'Passed' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setExamFilter(f.id)}
                  className={`rounded-[8px] border px-3 py-1.5 text-xs font-bold ${
                    examFilter === f.id
                      ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white'
                      : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            {emailConfig && (
              <span
                className={`rounded-[6px] px-2.5 py-1 text-[11px] font-bold ${
                  emailConfig.configured
                    ? 'bg-[var(--dm-forest-soft)] text-[var(--dm-forest)]'
                    : 'border border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink-soft)]'
                }`}
              >
                {emailConfig.configured
                  ? `Mail: ${emailConfig.provider.toUpperCase()} ✓`
                  : 'Mail: Manual Fallback'}
              </span>
            )}
          </div>

          {filteredExams.length === 0 ? (
            <div className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-8 text-center text-sm text-[var(--dm-ink-soft)]">
              {t.emptyExams}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredExams.map((sub) => {
                const editing = gradingId === sub.id;
                const fallbackInfo = emailFallbackMap[sub.id];
                const isVerified = sub.status !== 'pending_review' && sub.transferredToStudent;
                const draftTotal =
                  gradeDraft.readingScore +
                  gradeDraft.listeningScore +
                  gradeDraft.writingScore +
                  gradeDraft.speakingScore;

                return (
                  <div
                    key={sub.id}
                    className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-[6px] bg-[var(--dm-oxblood)] px-2 py-0.5 text-[11px] font-bold text-white">
                            {sub.level} ·{' '}
                            {sub.examType === 'final'
                              ? 'EXAMEN FINAL'
                              : `Checkpoint #${sub.checkpointNumber} (M${sub.afterModuleId})`}
                          </span>
                          <span className="font-display font-bold text-[var(--dm-ink)]">
                            {sub.userName}
                          </span>
                          <span className="text-xs text-[var(--dm-ink-soft)]">
                            ({sub.userEmail}) · {fmtDate(sub.createdAtMs, lang)}
                          </span>
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[var(--dm-ink-soft)]">
                          <span>
                            Lesen: <strong>{sub.readingScore}/25</strong> · Hören:{' '}
                            <strong>{sub.listeningScore}/25</strong> · Schreiben:{' '}
                            <strong>{sub.writingScore >= 0 ? `${sub.writingScore}/25` : '—'}</strong>{' '}
                            · Sprechen:{' '}
                            <strong>
                              {sub.speakingScore >= 0 ? `${sub.speakingScore}/25` : '—'}
                            </strong>{' '}
                            · Total:{' '}
                            <strong className="text-[var(--dm-oxblood)]">
                              {sub.status === 'pending_review'
                                ? lang === 'fr'
                                  ? 'En attente'
                                  : 'Pending'
                                : `${sub.totalScore}/100 (${sub.passed ? 'Réussi ✓' : 'À renforcer'})`}
                            </strong>
                          </span>
                        </div>

                        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                          <span
                            className={`rounded-[6px] px-2 py-0.5 ${
                              isVerified
                                ? 'bg-[var(--dm-forest-soft)] text-[var(--dm-forest)]'
                                : 'bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)]'
                            }`}
                          >
                            {isVerified
                              ? lang === 'fr'
                                ? 'Vérifié & Transféré ✓'
                                : 'Verified & Transferred ✓'
                              : lang === 'fr'
                                ? 'En attente de vérification Admin'
                                : 'Pending Admin Verification'}
                          </span>
                          {sub.certificateId && (
                            <span className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2 py-0.5 text-[var(--dm-ink)]">
                              <Award className="h-3 w-3 text-[var(--dm-oxblood)]" />
                              {lang === 'fr' ? 'Certificat délivré' : 'Certificate Issued'}
                            </span>
                          )}
                          {isVerified && (
                            <span
                              className={`inline-flex items-center gap-1 rounded-[6px] px-2 py-0.5 ${
                                sub.emailStatus === 'sent'
                                  ? 'bg-[var(--dm-forest-soft)] text-[var(--dm-forest)]'
                                  : sub.emailStatus === 'failed'
                                    ? 'bg-[#FEE2E2] text-[#B91C1C] dark:bg-[#451A1A] dark:text-[#FCA5A5]'
                                    : 'border border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink-soft)]'
                              }`}
                            >
                              <Mail className="h-3 w-3" />
                              {sub.emailStatus === 'sent'
                                ? lang === 'fr'
                                  ? 'E-mail envoyé ✓'
                                  : 'Email Sent ✓'
                                : sub.emailStatus === 'failed'
                                  ? lang === 'fr'
                                    ? 'E-mail non envoyé'
                                    : 'Email Pending / Failed'
                                  : lang === 'fr'
                                    ? 'E-mail non envoyé'
                                    : 'Email Not Sent'}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {isVerified && sub.userEmail && (
                          <button
                            type="button"
                            disabled={emailBusyId === sub.id}
                            onClick={() => void handleResendExamEmail(sub)}
                            className="btn outline small flex items-center gap-1.5"
                          >
                            {emailBusyId === sub.id ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Mail className="h-3.5 w-3.5" />
                            )}
                            {sub.emailStatus === 'sent'
                              ? lang === 'fr'
                                ? 'Renvoyer e-mail'
                                : 'Resend Email'
                              : lang === 'fr'
                                ? 'Envoyer par e-mail'
                                : 'Send Result Email'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => (editing ? setGradingId(null) : startGrading(sub))}
                          className="btn outline small"
                        >
                          {editing
                            ? lang === 'fr'
                              ? 'Fermer'
                              : 'Close'
                            : lang === 'fr'
                              ? 'Corriger IA & Vérifier'
                              : 'AI Grade & Verify'}
                        </button>
                      </div>
                    </div>

                    {fallbackInfo && (
                      <div className="mt-3 rounded-[10px] border border-[var(--dm-gold)] bg-[var(--dm-gold-soft)] p-3.5 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <strong className="text-[var(--dm-oxblood)]">
                            {lang === 'fr'
                              ? 'Envoi automatique indisponible — Copiez ou envoyez via votre messagerie :'
                              : 'Auto-send unavailable — Copy or open in your mail client:'}
                          </strong>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                void handleCopyFallbackEmail(sub.id, fallbackInfo.textBody)
                              }
                              className="btn outline small flex items-center gap-1"
                            >
                              {copiedEmailId === sub.id ? (
                                <Check className="h-3.5 w-3.5 text-[var(--dm-forest)]" />
                              ) : (
                                <Copy className="h-3.5 w-3.5" />
                              )}
                              {copiedEmailId === sub.id
                                ? lang === 'fr'
                                  ? 'Copié ✓'
                                  : 'Copied ✓'
                                : lang === 'fr'
                                  ? 'Copier le texte e-mail'
                                  : 'Copy Email Text'}
                            </button>
                            <a
                              href={`mailto:${encodeURIComponent(fallbackInfo.recipient)}?subject=${encodeURIComponent(fallbackInfo.subject)}&body=${encodeURIComponent(fallbackInfo.textBody.slice(0, 1600))}`}
                              className="btn small flex items-center gap-1"
                            >
                              <Send className="h-3.5 w-3.5" />
                              mailto:
                            </a>
                          </div>
                        </div>
                        <p className="mt-1 text-[11px] text-[var(--dm-ink-soft)]">
                          {fallbackInfo.reason}
                        </p>
                      </div>
                    )}

                    {editing && (
                      <div className="mt-4 space-y-4 border-t border-[var(--dm-line)] pt-4">
                        {/* Admin AI Generate Result & Correction */}
                        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[var(--dm-oxblood)]/35 bg-[var(--dm-paper)] p-3.5">
                          <div className="text-xs">
                            <div className="font-display font-bold text-[var(--dm-oxblood)]">
                              {lang === 'fr'
                                ? 'Étape 1 · Admin IA : Générer le résultat & la correction détaillée'
                                : 'Step 1 · Admin AI: Generate Result & Detailed Correction'}
                            </div>
                            <div className="text-[11px] text-[var(--dm-ink-soft)]">
                              {lang === 'fr'
                                ? 'Analyse le texte Schreiben et l’audio/transcription Sprechen, puis pré-remplit les notes et corrections.'
                                : 'Evaluates Schreiben text & Sprechen audio/transcript, then populates marks and corrections for review.'}
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={aiGenBusy}
                            onClick={() => void handleGenerateAiCorrection(sub)}
                            className="btn small flex items-center gap-1.5 disabled:opacity-60"
                          >
                            {aiGenBusy ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Sparkles className="h-3.5 w-3.5" />
                            )}
                            {aiGenBusy
                              ? lang === 'fr'
                                ? 'Génération IA…'
                                : 'Generating AI…'
                              : lang === 'fr'
                                ? 'Admin IA : Générer Résultat & Correction'
                                : 'Admin AI: Generate Result & Correction'}
                          </button>
                        </div>

                        {aiGenError && (
                          <div className="rounded-[8px] border border-[var(--dm-oxblood)]/40 bg-[#FEE2E2] px-3 py-2 text-xs font-semibold text-[#B91C1C]">
                            {aiGenError}
                          </div>
                        )}

                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3.5 text-xs space-y-2">
                            <div className="font-bold uppercase text-[var(--dm-oxblood)]">
                              Schreiben (Consigne & Texte étudiant)
                            </div>
                            {sub.writingPrompt && (
                              <p className="rounded bg-[var(--dm-paper-raised)] p-2 text-[11px] text-[var(--dm-ink-soft)]">
                                {sub.writingPrompt}
                              </p>
                            )}
                            <p className="whitespace-pre-wrap leading-relaxed text-[var(--dm-ink)]">
                              {sub.writingText || '—'}
                            </p>
                          </div>

                          <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3.5 text-xs space-y-2">
                            <div className="font-bold uppercase text-[var(--dm-oxblood)]">
                              Sprechen (Consigne, Audio & Transcription)
                            </div>
                            {sub.speakingPrompt && (
                              <p className="rounded bg-[var(--dm-paper-raised)] p-2 text-[11px] text-[var(--dm-ink-soft)]">
                                {sub.speakingPrompt}
                              </p>
                            )}
                            {sub.speakingAudioDataUrl ? (
                              <audio
                                controls
                                src={sub.speakingAudioDataUrl}
                                className="w-full"
                              />
                            ) : (
                              <p className="text-[11px] text-[var(--dm-ink-soft)]">
                                Aucun enregistrement audio joint.
                              </p>
                            )}
                            {sub.speakingTranscript && (
                              <p className="whitespace-pre-wrap text-[var(--dm-ink)]">
                                {sub.speakingTranscript}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-4">
                          {(
                            [
                              ['readingScore', 'Lesen /25'],
                              ['listeningScore', 'Hören /25'],
                              ['writingScore', 'Schreiben /25'],
                              ['speakingScore', 'Sprechen /25'],
                            ] as const
                          ).map(([key, label]) => (
                            <label key={key} className="text-xs font-bold text-[var(--dm-ink)]">
                              {label}
                              <input
                                type="number"
                                min={0}
                                max={25}
                                value={gradeDraft[key]}
                                onChange={(e) =>
                                  setGradeDraft((prev) => ({
                                    ...prev,
                                    [key]: Math.max(0, Math.min(25, Number(e.target.value) || 0)),
                                  }))
                                }
                                className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-1.5 text-sm"
                              />
                            </label>
                          ))}
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <label className="block text-xs font-bold text-[var(--dm-ink)]">
                              {lang === 'fr'
                                ? 'Corrections Schreiben (1 par ligne)'
                                : 'Schreiben Corrections (1 per line)'}
                              <textarea
                                rows={3}
                                value={gradeDraft.writingCommentsText}
                                onChange={(e) =>
                                  setGradeDraft((prev) => ({
                                    ...prev,
                                    writingCommentsText: e.target.value,
                                  }))
                                }
                                className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-2.5 text-xs font-normal"
                              />
                            </label>
                            <label className="block text-xs font-bold text-[var(--dm-ink)]">
                              {lang === 'fr' ? 'Conseil Schreiben' : 'Schreiben Advice'}
                              <input
                                type="text"
                                value={gradeDraft.writingAdvice}
                                onChange={(e) =>
                                  setGradeDraft((prev) => ({
                                    ...prev,
                                    writingAdvice: e.target.value,
                                  }))
                                }
                                className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-1.5 text-xs font-normal"
                              />
                            </label>
                          </div>

                          <div className="space-y-2">
                            <label className="block text-xs font-bold text-[var(--dm-ink)]">
                              {lang === 'fr'
                                ? 'Corrections Sprechen (1 par ligne)'
                                : 'Sprechen Corrections (1 per line)'}
                              <textarea
                                rows={3}
                                value={gradeDraft.speakingCommentsText}
                                onChange={(e) =>
                                  setGradeDraft((prev) => ({
                                    ...prev,
                                    speakingCommentsText: e.target.value,
                                  }))
                                }
                                className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-2.5 text-xs font-normal"
                              />
                            </label>
                            <label className="block text-xs font-bold text-[var(--dm-ink)]">
                              {lang === 'fr' ? 'Conseil Sprechen' : 'Sprechen Advice'}
                              <input
                                type="text"
                                value={gradeDraft.speakingAdvice}
                                onChange={(e) =>
                                  setGradeDraft((prev) => ({
                                    ...prev,
                                    speakingAdvice: e.target.value,
                                  }))
                                }
                                className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-1.5 text-xs font-normal"
                              />
                            </label>
                          </div>
                        </div>

                        <div>
                          <label className="text-xs font-bold text-[var(--dm-ink)]">
                            {lang === 'fr'
                              ? 'Synthèse & Commentaire officiel (envoyé par e-mail & visible étudiant)'
                              : 'Official Examiner Summary & Admin Note (emailed & shown to student)'}
                          </label>
                          <textarea
                            rows={2}
                            value={gradeDraft.adminComment}
                            onChange={(e) =>
                              setGradeDraft((prev) => ({ ...prev, adminComment: e.target.value }))
                            }
                            className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-2.5 text-xs"
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--dm-line)] pt-3">
                          <div className="text-xs font-bold text-[var(--dm-ink)]">
                            Total calculé :{' '}
                            <span className="text-[var(--dm-oxblood)]">{draftTotal} / 100</span>{' '}
                            (Seuil : {settings.examPassMark} ·{' '}
                            {draftTotal >= settings.examPassMark
                              ? sub.examType === 'final'
                                ? 'Certificat de niveau'
                                : 'Certificat de résultat (Réussi)'
                              : 'Certificat de résultat (À renforcer)'}
                            )
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              disabled={gradeBusy || aiGenBusy}
                              onClick={() => void handleSaveGrade(sub, false)}
                              className="btn outline small disabled:opacity-50"
                            >
                              {lang === 'fr'
                                ? 'Vérifier & Transférer Certificat seul'
                                : 'Verify & Transfer Certificate Only'}
                            </button>
                            <button
                              type="button"
                              disabled={gradeBusy || aiGenBusy}
                              onClick={() => void handleSaveGrade(sub, true)}
                              className="btn small flex items-center gap-1.5 disabled:opacity-50"
                            >
                              {gradeBusy ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <CheckCircle2 className="h-3.5 w-3.5" />
                              )}
                              {gradeBusy
                                ? '…'
                                : lang === 'fr'
                                  ? 'Vérifier, Transférer Certificat & Envoyer E-mail ✓'
                                  : 'Verify, Transfer Certificate & Send Email ✓'}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: EXAM MEDIA & LESSON MODULES */}
      {tab === 'modules' && (
        <div className="space-y-6">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (moduleBusy) return;
              setModuleFormError('');
              setModuleFormSuccess('');
              if (!moduleForm.title.trim()) {
                setModuleFormError(
                  lang === 'fr'
                    ? 'Veuillez saisir un titre de module.'
                    : 'Please enter a module title.',
                );
                return;
              }
              if (!moduleForm.audioUrl.trim() && !moduleForm.pdfUrl.trim()) {
                setModuleFormError(
                  lang === 'fr'
                    ? 'Ajoutez au moins un fichier audio MP3 ou un document PDF.'
                    : 'Please upload or provide at least one MP3 audio file or PDF document.',
                );
                return;
              }
              setModuleBusy(true);
              try {
                await createExamLessonModuleAdmin(user, moduleForm);
                setModuleForm((prev) => ({
                  ...prev,
                  title: '',
                  description: '',
                  audioUrl: '',
                  audioTitle: '',
                  durationLabel: '',
                  pdfUrl: '',
                  pdfTitle: '',
                  pdfSizeLabel: '',
                }));
                setModuleFormSuccess(
                  lang === 'fr'
                    ? 'Module de leçon enregistré et synchronisé ✓'
                    : lang === 'de'
                      ? 'Lernmodul gespeichert und synchronisiert ✓'
                      : 'Lesson module saved and synced ✓',
                );
              } catch (err) {
                setModuleFormError(
                  err instanceof Error ? err.message : 'Failed to create lesson module.',
                );
              } finally {
                setModuleBusy(false);
              }
            }}
            className="space-y-5 rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--dm-line)] pb-4">
              <div>
                <div className="eyebrow">
                  {lang === 'fr'
                    ? 'MÉDIATHÈQUE EXAMENS & MODULES'
                    : lang === 'de'
                      ? 'PRÜFUNGSMEDIEN & LERNMODULE'
                      : 'EXAM MEDIA & LESSON MODULES'}
                </div>
                <h2 className="serif mt-1 text-xl font-bold text-[var(--dm-ink)]">
                  {lang === 'fr'
                    ? 'Ajouter un fichier MP3, un PDF et créer un module de leçon'
                    : lang === 'de'
                      ? 'MP3-Audiodateien & PDF-Dokumente hochladen'
                      : 'Upload MP3 Audio, PDF Documents & Create Lesson Modules'}
                </h2>
                <p className="mt-1 text-xs text-[var(--dm-ink-soft)]">
                  {lang === 'fr'
                    ? 'Les modules publiés apparaissent automatiquement dans Examens et dans les modules de cours (A1–C1).'
                    : 'Published modules automatically appear in the Exams directory and inside the student lesson modules (A1–C1).'}
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className="text-xs font-bold text-[var(--dm-ink)] sm:col-span-2">
                {lang === 'fr' ? 'Titre du module *' : 'Module Title *'}
                <input
                  type="text"
                  required
                  maxLength={140}
                  value={moduleForm.title}
                  onChange={(e) => setModuleForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder={
                    lang === 'fr'
                      ? 'ex. Goethe B1 · Hören Teil 1 Entraînement'
                      : 'e.g. Goethe B1 · Listening Practice Set 2'
                  }
                  className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-sm font-normal"
                />
              </label>

              <label className="text-xs font-bold text-[var(--dm-ink)]">
                {lang === 'fr' ? 'Organisme' : 'Exam Board'}
                <select
                  value={moduleForm.board}
                  onChange={(e) =>
                    setModuleForm((p) => ({ ...p, board: e.target.value as ExamModuleBoard }))
                  }
                  className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-sm font-semibold"
                >
                  <option value="goethe">Goethe-Institut</option>
                  <option value="telc">telc Deutsch</option>
                  <option value="osd">ÖSD</option>
                </select>
              </label>

              <div className="grid grid-cols-2 gap-2">
                <label className="text-xs font-bold text-[var(--dm-ink)]">
                  {lang === 'fr' ? 'Niveau' : 'Level'}
                  <select
                    value={moduleForm.cefrLevel}
                    onChange={(e) =>
                      setModuleForm((p) => ({
                        ...p,
                        cefrLevel: e.target.value as PremiumLevelCode,
                      }))
                    }
                    className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-2 text-sm font-semibold"
                  >
                    {PREMIUM_LEVEL_ORDER.map((lv) => (
                      <option key={lv} value={lv}>
                        {lv}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-xs font-bold text-[var(--dm-ink)]">
                  {lang === 'fr' ? 'Compétence' : 'Skill'}
                  <select
                    value={moduleForm.skillModule}
                    onChange={(e) =>
                      setModuleForm((p) => ({
                        ...p,
                        skillModule: e.target.value as ExamModuleSkill,
                      }))
                    }
                    className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-2 text-sm font-semibold"
                  >
                    <option value="hoeren">2. Hören</option>
                    <option value="lesen">1. Lesen</option>
                    <option value="schreiben">3. Schreiben</option>
                    <option value="sprechen">4. Sprechen</option>
                  </select>
                </label>
              </div>
            </div>

            <label className="block text-xs font-bold text-[var(--dm-ink)]">
              {lang === 'fr' ? 'Description / consignes (optionnel)' : 'Description / Study Notes (optional)'}
              <textarea
                rows={2}
                maxLength={600}
                value={moduleForm.description}
                onChange={(e) => setModuleForm((p) => ({ ...p, description: e.target.value }))}
                placeholder={
                  lang === 'fr'
                    ? 'Courte note pédagogique sur cette piste audio ou ce PDF…'
                    : 'Short study instructions or summary for students…'
                }
                className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-2.5 text-xs font-normal"
              />
            </label>

            <div className="grid gap-4 md:grid-cols-2">
              {/* MP3 Upload & Fields */}
              <div className="space-y-3 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase text-[var(--dm-oxblood)]">
                    <Headphones className="h-4 w-4" />
                    <span>{lang === 'fr' ? 'Piste Audio (MP3)' : 'Audio Track (MP3)'}</span>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-[7px] bg-[var(--dm-oxblood)] px-3 py-1.5 text-xs font-bold text-white hover:bg-[var(--dm-oxblood-dark)]">
                    {uploadingKind === 'audio' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Upload className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {uploadingKind === 'audio'
                        ? lang === 'fr'
                          ? 'Envoi…'
                          : 'Uploading…'
                        : lang === 'fr'
                          ? 'Téléverser MP3'
                          : 'Upload MP3'}
                    </span>
                    <input
                      type="file"
                      accept=".mp3,audio/mpeg"
                      className="sr-only"
                      disabled={uploadingKind !== null}
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        e.target.value = '';
                        if (!file) return;
                        setModuleFormError('');
                        setModuleFormSuccess('');
                        if (file.size > 25 * 1024 * 1024) {
                          setModuleFormError('MP3 file exceeds 25 MB limit.');
                          return;
                        }
                        setUploadingKind('audio');
                        try {
                          const token = await user.getIdToken();
                          const resp = await fetch(
                            `/api/admin/exams/upload?kind=audio&filename=${encodeURIComponent(file.name)}`,
                            {
                              method: 'POST',
                              headers: {
                                Authorization: `Bearer ${token}`,
                                'Content-Type': 'application/octet-stream',
                              },
                              body: file,
                            },
                          );
                          const data = (await resp.json()) as {
                            url?: string;
                            sizeLabel?: string;
                            error?: string;
                          };
                          if (!resp.ok || !data.url) {
                            throw new Error(data.error || 'MP3 upload failed.');
                          }
                          const cleanTitle = file.name.replace(/\.mp3$/i, '');
                          setModuleForm((p) => ({
                            ...p,
                            audioUrl: data.url || '',
                            audioTitle: p.audioTitle || cleanTitle,
                            title: p.title || cleanTitle,
                          }));
                        } catch (err) {
                          setModuleFormError(
                            err instanceof Error ? err.message : 'MP3 upload failed.',
                          );
                        } finally {
                          setUploadingKind(null);
                        }
                      }}
                    />
                  </label>
                </div>

                <label className="block text-xs font-bold text-[var(--dm-ink)]">
                  {lang === 'fr' ? 'Chemin / URL Audio' : 'Audio File Path / URL'}
                  <input
                    type="text"
                    maxLength={500}
                    value={moduleForm.audioUrl}
                    onChange={(e) => setModuleForm((p) => ({ ...p, audioUrl: e.target.value }))}
                    placeholder="/uploads/exams/audio/...mp3"
                    className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2.5 py-1.5 text-xs font-mono font-normal"
                  />
                </label>

                <div className="grid grid-cols-2 gap-2">
                  <label className="block text-xs font-bold text-[var(--dm-ink)]">
                    {lang === 'fr' ? 'Nom de la piste' : 'Audio Title'}
                    <input
                      type="text"
                      maxLength={160}
                      value={moduleForm.audioTitle}
                      onChange={(e) => setModuleForm((p) => ({ ...p, audioTitle: e.target.value }))}
                      placeholder="Hören Teil 1"
                      className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2.5 py-1.5 text-xs font-normal"
                    />
                  </label>
                  <label className="block text-xs font-bold text-[var(--dm-ink)]">
                    {lang === 'fr' ? 'Durée (ex. 12:30)' : 'Duration (e.g. 12:30)'}
                    <input
                      type="text"
                      maxLength={40}
                      value={moduleForm.durationLabel}
                      onChange={(e) =>
                        setModuleForm((p) => ({ ...p, durationLabel: e.target.value }))
                      }
                      placeholder="12:30 min"
                      className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2.5 py-1.5 text-xs font-normal"
                    />
                  </label>
                </div>

                {moduleForm.audioUrl.trim() && (
                  <AudioPlayer
                    src={moduleForm.audioUrl.trim()}
                    title={moduleForm.audioTitle || moduleForm.title || 'Audio Preview'}
                    subtitle={moduleForm.durationLabel || undefined}
                    compact
                  />
                )}
              </div>

              {/* PDF Upload & Fields */}
              <div className="space-y-3 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase text-[var(--dm-oxblood)]">
                    <FileText className="h-4 w-4" />
                    <span>{lang === 'fr' ? 'Document PDF' : 'PDF Document'}</span>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-[7px] bg-[var(--dm-oxblood)] px-3 py-1.5 text-xs font-bold text-white hover:bg-[var(--dm-oxblood-dark)]">
                    {uploadingKind === 'pdf' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Upload className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {uploadingKind === 'pdf'
                        ? lang === 'fr'
                          ? 'Envoi…'
                          : 'Uploading…'
                        : lang === 'fr'
                          ? 'Téléverser PDF'
                          : 'Upload PDF'}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      className="sr-only"
                      disabled={uploadingKind !== null}
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        e.target.value = '';
                        if (!file) return;
                        setModuleFormError('');
                        setModuleFormSuccess('');
                        if (file.size > 25 * 1024 * 1024) {
                          setModuleFormError('PDF file exceeds 25 MB limit.');
                          return;
                        }
                        setUploadingKind('pdf');
                        try {
                          const token = await user.getIdToken();
                          const resp = await fetch(
                            `/api/admin/exams/upload?kind=pdf&filename=${encodeURIComponent(file.name)}`,
                            {
                              method: 'POST',
                              headers: {
                                Authorization: `Bearer ${token}`,
                                'Content-Type': 'application/octet-stream',
                              },
                              body: file,
                            },
                          );
                          const data = (await resp.json()) as {
                            url?: string;
                            sizeLabel?: string;
                            error?: string;
                          };
                          if (!resp.ok || !data.url) {
                            throw new Error(data.error || 'PDF upload failed.');
                          }
                          const cleanTitle = file.name.replace(/\.pdf$/i, '');
                          setModuleForm((p) => ({
                            ...p,
                            pdfUrl: data.url || '',
                            pdfTitle: p.pdfTitle || cleanTitle,
                            pdfSizeLabel: data.sizeLabel || p.pdfSizeLabel,
                            title: p.title || cleanTitle,
                          }));
                        } catch (err) {
                          setModuleFormError(
                            err instanceof Error ? err.message : 'PDF upload failed.',
                          );
                        } finally {
                          setUploadingKind(null);
                        }
                      }}
                    />
                  </label>
                </div>

                <label className="block text-xs font-bold text-[var(--dm-ink)]">
                  {lang === 'fr' ? 'Chemin / URL PDF' : 'PDF File Path / URL'}
                  <input
                    type="text"
                    maxLength={500}
                    value={moduleForm.pdfUrl}
                    onChange={(e) => setModuleForm((p) => ({ ...p, pdfUrl: e.target.value }))}
                    placeholder="/uploads/exams/pdf/...pdf"
                    className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2.5 py-1.5 text-xs font-mono font-normal"
                  />
                </label>

                <div className="grid grid-cols-2 gap-2">
                  <label className="block text-xs font-bold text-[var(--dm-ink)]">
                    {lang === 'fr' ? 'Nom du PDF' : 'PDF Title'}
                    <input
                      type="text"
                      maxLength={160}
                      value={moduleForm.pdfTitle}
                      onChange={(e) => setModuleForm((p) => ({ ...p, pdfTitle: e.target.value }))}
                      placeholder="Aufgabenblatt B1"
                      className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2.5 py-1.5 text-xs font-normal"
                    />
                  </label>
                  <label className="block text-xs font-bold text-[var(--dm-ink)]">
                    {lang === 'fr' ? 'Taille (ex. 2.1 MB)' : 'File Size Label'}
                    <input
                      type="text"
                      maxLength={40}
                      value={moduleForm.pdfSizeLabel}
                      onChange={(e) =>
                        setModuleForm((p) => ({ ...p, pdfSizeLabel: e.target.value }))
                      }
                      placeholder="2.1 MB"
                      className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2.5 py-1.5 text-xs font-normal"
                    />
                  </label>
                </div>
              </div>
            </div>

            {moduleFormError && (
              <div className="rounded-[8px] border border-[var(--dm-oxblood)]/40 bg-[#FEE2E2] px-3 py-2 text-xs font-semibold text-[#B91C1C]">
                {moduleFormError}
              </div>
            )}
            {moduleFormSuccess && (
              <div className="rounded-[8px] border border-[var(--dm-forest)]/40 bg-[var(--dm-forest-soft)] px-3 py-2 text-xs font-semibold text-[var(--dm-forest)]">
                {moduleFormSuccess}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--dm-line)] pt-4">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-[var(--dm-ink)]">
                <input
                  type="checkbox"
                  checked={moduleForm.published}
                  onChange={(e) => setModuleForm((p) => ({ ...p, published: e.target.checked }))}
                  className="accent-[var(--dm-forest)]"
                />
                <span>
                  {lang === 'fr'
                    ? 'Publier immédiatement pour les étudiants'
                    : 'Publish immediately for learners'}
                </span>
              </label>

              <button
                type="submit"
                disabled={moduleBusy || uploadingKind !== null}
                className="btn small flex items-center gap-1.5 disabled:opacity-50"
              >
                {moduleBusy ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Plus className="h-3.5 w-3.5" />
                )}
                <span>
                  {lang === 'fr' ? 'Créer le module de leçon ✓' : 'Create Lesson Module ✓'}
                </span>
              </button>
            </div>
          </form>

          {/* Saved Modules Catalog */}
          <div className="space-y-3 rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="serif text-lg font-bold text-[var(--dm-ink)]">
                {lang === 'fr'
                  ? `Modules enregistrés (${lessonModules.length})`
                  : `Saved Lesson Modules (${lessonModules.length})`}
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={moduleListFilterBoard}
                  onChange={(e) =>
                    setModuleListFilterBoard(e.target.value as 'ALL' | ExamModuleBoard)
                  }
                  className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-1.5 text-xs font-semibold"
                >
                  <option value="ALL">{lang === 'fr' ? 'Tous organismes' : 'All boards'}</option>
                  <option value="goethe">Goethe</option>
                  <option value="telc">telc</option>
                  <option value="osd">ÖSD</option>
                </select>
                <select
                  value={moduleListFilterLevel}
                  onChange={(e) =>
                    setModuleListFilterLevel(e.target.value as 'ALL' | PremiumLevelCode)
                  }
                  className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-1.5 text-xs font-semibold"
                >
                  <option value="ALL">{lang === 'fr' ? 'Tous niveaux' : 'All levels'}</option>
                  {PREMIUM_LEVEL_ORDER.map((lv) => (
                    <option key={lv} value={lv}>
                      {lv}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {(() => {
              const visibleModules = lessonModules.filter((m) => {
                if (moduleListFilterBoard !== 'ALL' && m.board !== moduleListFilterBoard) {
                  return false;
                }
                if (moduleListFilterLevel !== 'ALL' && m.cefrLevel !== moduleListFilterLevel) {
                  return false;
                }
                return true;
              });

              if (visibleModules.length === 0) {
                return (
                  <div className="rounded-[10px] border border-dashed border-[var(--dm-line)] bg-[var(--dm-paper)] p-6 text-center text-xs text-[var(--dm-ink-soft)]">
                    {lang === 'fr'
                      ? 'Aucun module ajouté pour ces critères. Utilisez le formulaire ci-dessus pour téléverser un MP3 ou un PDF.'
                      : 'No lesson modules saved yet for this filter. Use the form above to upload an MP3 or PDF.'}
                  </div>
                );
              }

              return (
                <div className="space-y-3">
                  {visibleModules.map((mod) => (
                    <div
                      key={mod.id}
                      className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                            <span className="rounded-[6px] bg-[var(--dm-oxblood)] px-2 py-0.5 text-white uppercase">
                              {mod.board} · {mod.cefrLevel} · {mod.skillModule}
                            </span>
                            <span
                              className={`rounded-[6px] px-2 py-0.5 ${
                                mod.published
                                  ? 'bg-[var(--dm-forest-soft)] text-[var(--dm-forest)]'
                                  : 'border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] text-[var(--dm-ink-soft)]'
                              }`}
                            >
                              {mod.published
                                ? lang === 'fr'
                                  ? 'Publié ✓'
                                  : 'Published ✓'
                                : lang === 'fr'
                                  ? 'Brouillon'
                                  : 'Draft'}
                            </span>
                          </div>
                          <div className="font-display text-sm font-bold text-[var(--dm-ink)]">
                            {mod.title}
                          </div>
                          {mod.description && (
                            <p className="text-xs text-[var(--dm-ink-soft)]">{mod.description}</p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              void updateExamLessonModuleAdmin(user, mod.id, {
                                published: !mod.published,
                              })
                            }
                            className="btn outline small"
                          >
                            {mod.published
                              ? lang === 'fr'
                                ? 'Dépublier'
                                : 'Unpublish'
                              : lang === 'fr'
                                ? 'Publier'
                                : 'Publish'}
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteExamLessonModuleAdmin(user, mod.id)}
                            aria-label="Delete module"
                            className="inline-flex min-h-[34px] items-center gap-1 rounded-[8px] border border-[#FCA5A5] bg-[#FEE2E2] px-2.5 py-1 text-xs font-bold text-[#B91C1C] hover:bg-[#FECACA]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>{lang === 'fr' ? 'Supprimer' : 'Delete'}</span>
                          </button>
                        </div>
                      </div>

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
                              <span className="text-[var(--dm-ink-soft)]">
                                · {mod.pdfSizeLabel}
                              </span>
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
            })()}
          </div>
        </div>
      )}

      {/* TAB 6: CONTENT SETTINGS & PRICING */}
      {tab === 'settings' && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (settingsBusy) return;
            setSettingsBusy(true);
            setSettingsSavedMsg('');
            try {
              await saveCourseSettings(user, settingsDraft);
              setSettingsSavedMsg(
                lang === 'fr' ? 'Paramètres sauvegardés ✓' : 'Settings saved ✓',
              );
            } finally {
              setSettingsBusy(false);
            }
          }}
          className="space-y-5 rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-6 shadow-sm"
        >
          <h2 className="serif text-xl font-bold text-[var(--dm-ink)]">
            {lang === 'fr'
              ? 'Paramètres pédagogiques & tarifs (FCFA)'
              : 'Course Pass Marks, Retry Delay & Pricing (FCFA)'}
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="text-xs font-bold text-[var(--dm-ink)]">
              {lang === 'fr' ? 'Seuil réussite module (%)' : 'Module Pass Mark (%)'}
              <input
                type="number"
                min={40}
                max={100}
                value={settingsDraft.modulePassMarkPct}
                onChange={(e) =>
                  setSettingsDraft((p) => ({
                    ...p,
                    modulePassMarkPct: Number(e.target.value) || 70,
                  }))
                }
                className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-sm"
              />
            </label>
            <label className="text-xs font-bold text-[var(--dm-ink)]">
              {lang === 'fr' ? 'Seuil réussite examens (/100)' : 'Checkpoint/Final Pass Mark (/100)'}
              <input
                type="number"
                min={40}
                max={100}
                value={settingsDraft.examPassMark}
                onChange={(e) =>
                  setSettingsDraft((p) => ({
                    ...p,
                    examPassMark: Number(e.target.value) || 60,
                  }))
                }
                className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-sm"
              />
            </label>
            <label className="text-xs font-bold text-[var(--dm-ink)]">
              {lang === 'fr' ? 'Délai avant nouvelle tentative (heures)' : 'Exam Retry Delay (hours)'}
              <input
                type="number"
                min={0}
                max={168}
                value={settingsDraft.retryDelayHours}
                onChange={(e) =>
                  setSettingsDraft((p) => ({
                    ...p,
                    retryDelayHours: Number(e.target.value) || 24,
                  }))
                }
                className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-sm"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {(
              [
                ['priceA1', 'App Premium A1 (FCFA)'],
                ['priceA2', 'App Premium A2 (FCFA)'],
                ['priceB1', 'App Premium B1 (FCFA)'],
                ['priceB2', 'App Premium B2 (FCFA)'],
                ['priceC1', 'App Premium C1 (FCFA)'],
              ] as const
            ).map(([k, label]) => (
              <label key={k} className="text-xs font-bold text-[var(--dm-ink)]">
                {label}
                <input
                  type="number"
                  min={0}
                  step={500}
                  value={settingsDraft[k]}
                  onChange={(e) =>
                    setSettingsDraft((p) => ({ ...p, [k]: Number(e.target.value) || 0 }))
                  }
                  className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-sm"
                />
              </label>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-bold text-[var(--dm-ink)]">
              {lang === 'fr'
                ? 'Cours en ligne avec formateur A1 & A2 (FCFA)'
                : 'Live Class w/ Teacher A1 & A2 (FCFA)'}
              <input
                type="number"
                min={0}
                step={1000}
                value={settingsDraft.livePriceA1A2}
                onChange={(e) =>
                  setSettingsDraft((p) => ({
                    ...p,
                    livePriceA1A2: Number(e.target.value) || 60000,
                  }))
                }
                className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-sm"
              />
            </label>
            <label className="text-xs font-bold text-[var(--dm-ink)]">
              {lang === 'fr'
                ? 'Cours en ligne avec formateur B1 & B2 (FCFA)'
                : 'Live Class w/ Teacher B1 & B2 (FCFA)'}
              <input
                type="number"
                min={0}
                step={1000}
                value={settingsDraft.livePriceB1B2}
                onChange={(e) =>
                  setSettingsDraft((p) => ({
                    ...p,
                    livePriceB1B2: Number(e.target.value) || 70000,
                  }))
                }
                className="mt-1 w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-sm"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" disabled={settingsBusy} className="btn small">
              {settingsBusy
                ? '…'
                : lang === 'fr'
                  ? 'Enregistrer les paramètres ✓'
                  : 'Save Settings ✓'}
            </button>
            {settingsSavedMsg && (
              <span className="text-xs font-bold text-[var(--dm-forest)]">{settingsSavedMsg}</span>
            )}
          </div>
        </form>
      )}

      {/* TAB 7: ADMIN AI ASSISTANT & GRANTS */}
      {tab === 'ai' && <AdminAssistant />}
    </div>
  );
}

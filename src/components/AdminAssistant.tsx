import { useEffect, useRef, useState } from 'react';
import {
  type AdminDraftCategory,
  type AdminDraftLevel,
  type AdminDraftRecord,
  type PremiumBookingRecord,
  type PremiumGrantRecord,
  type PremiumRoleTag,
  activateBookingByLicense,
  deleteAdminDraft,
  deletePremiumGrant,
  fetchAdminDrafts,
  fetchAllPremiumGrants,
  rejectBookingById,
  saveAdminDraft,
  subscribeAllBookingsForAdmin,
  upsertPremiumGrant,
} from '../lib/firestoreSync';
import {
  type AppLang,
  getAppLang,
  subscribeLangUpdates,
} from '../lib/progressStore';
import { useFirebaseAuthSync } from './AuthPanel';

interface AdminMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  suggestedTitle?: string;
  category?: AdminDraftCategory;
  cefrLevel?: AdminDraftLevel;
  saved?: boolean;
}

interface AdminStrings {
  restrictedTitle: string;
  restrictedBody: string;
  eyebrow: string;
  pageTitle: string;
  pageIntro: string;
  verifiedBadge: string;
  taskLabel: string;
  levelLabel: string;
  tasks: Record<AdminDraftCategory, string>;
  quickPromptsTitle: string;
  quickPrompts: Array<{
    label: string;
    category: AdminDraftCategory;
    level: AdminDraftLevel;
    prompt: string;
  }>;
  emptyState: string;
  inputPlaceholder: string;
  sendBtn: string;
  sendingBtn: string;
  clearBtn: string;
  copyBtn: string;
  copiedToast: string;
  saveBtn: string;
  savedBadge: string;
  savedToast: string;
  libraryTitle: string;
  libraryEmpty: string;
  loadDraftBtn: string;
  deleteDraftBtn: string;
}

const ADMIN_I18N: Record<AppLang, AdminStrings> = {
  en: {
    restrictedTitle: 'Admin access required',
    restrictedBody:
      'This AI Assistant workspace is restricted to verified DER Deutschmentor administrators.',
    eyebrow: 'ADMIN WORKSPACE · PROTECTED',
    pageTitle: 'Admin AI Assistant',
    pageIntro:
      'Generate A1–C1 German lessons, grammar explanations, Goethe/telc/ÖSD exam tasks, and multilingual student announcements.',
    verifiedBadge: 'Verified Admin',
    taskLabel: 'Task focus',
    levelLabel: 'CEFR Level',
    tasks: {
      lesson: 'Lesson Plan',
      grammar: 'Grammar & Quiz',
      exam: 'Exam Prep',
      announcement: 'Announcement',
      general: 'General Admin',
    },
    quickPromptsTitle: 'Quick templates',
    quickPrompts: [
      {
        label: 'A2 Grammar Drill',
        category: 'grammar',
        level: 'A2',
        prompt:
          'Create a concise A2 grammar explanation for Perfekt with sein vs. haben, include 4 clear example sentences, and 4 multiple-choice quiz questions with answers.',
      },
      {
        label: 'B1 Goethe Schreiben',
        category: 'exam',
        level: 'B1',
        prompt:
          'Design a realistic Goethe-Zertifikat B1 Schreiben Teil 2 practice task (forum opinion post) with grading checklist and a sample model response.',
      },
      {
        label: 'C1 Speaking Debate',
        category: 'lesson',
        level: 'C1',
        prompt:
          'Outline a 20-minute C1 speaking lesson on remote work and productivity in Germany, including 6 advanced Redemittel phrases and discussion questions.',
      },
      {
        label: 'Weekly Student Note',
        category: 'announcement',
        level: 'ALL',
        prompt:
          'Write a motivating weekly study announcement for DER Deutschmentor learners in English, French, and German encouraging daily 10-minute practice.',
      },
    ],
    emptyState:
      'Ask the Admin Assistant to draft curriculum content, exam exercises, vocabulary sets, or student announcements.',
    inputPlaceholder:
      'Describe the German lesson, exam task, or admin content you want to draft…',
    sendBtn: 'Ask Assistant',
    sendingBtn: 'Generating…',
    clearBtn: 'New thread',
    copyBtn: 'Copy',
    copiedToast: 'Copied to clipboard.',
    saveBtn: 'Save to Admin Library',
    savedBadge: 'Saved',
    savedToast: 'Draft saved to Firestore Admin Library.',
    libraryTitle: 'Saved Admin Library',
    libraryEmpty: 'No saved drafts yet. Generate a response and click "Save to Admin Library".',
    loadDraftBtn: 'Load',
    deleteDraftBtn: 'Delete',
  },
  fr: {
    restrictedTitle: 'Accès administrateur requis',
    restrictedBody:
      'Cet assistant IA est strictement réservé aux administrateurs vérifiés de DER Deutschmentor.',
    eyebrow: 'ESPACE ADMIN · PROTÉGÉ',
    pageTitle: 'Assistant IA Admin',
    pageIntro:
      'Créez des leçons d’allemand A1–C1, des exercices de grammaire, des sujets Goethe/telc/ÖSD et des annonces multilingues.',
    verifiedBadge: 'Admin vérifié',
    taskLabel: 'Type de tâche',
    levelLabel: 'Niveau CECRL',
    tasks: {
      lesson: 'Plan de cours',
      grammar: 'Grammaire & Quiz',
      exam: 'Prépa Examen',
      announcement: 'Annonce',
      general: 'Admin général',
    },
    quickPromptsTitle: 'Modèles rapides',
    quickPrompts: [
      {
        label: 'Exercice Grammaire A2',
        category: 'grammar',
        level: 'A2',
        prompt:
          'Crée une explication claire du Perfekt avec sein et haben (niveau A2), avec 4 phrases d’exemple et un quiz de 4 questions avec corrigé.',
      },
      {
        label: 'Goethe B1 Schreiben',
        category: 'exam',
        level: 'B1',
        prompt:
          'Conçois un sujet d’entraînement Goethe-Zertifikat B1 Schreiben Teil 2 (avis sur un forum) avec critères d’évaluation et exemple de corrigé.',
      },
      {
        label: 'Débat Oral C1',
        category: 'lesson',
        level: 'C1',
        prompt:
          'Prépare un plan de cours oral C1 de 20 minutes sur le télétravail en Allemagne avec 6 expressions avancées (Redemittel) et questions de débat.',
      },
      {
        label: 'Message hebdo apprenants',
        category: 'announcement',
        level: 'ALL',
        prompt:
          'Rédige une annonce motivante de la semaine pour les apprenants de DER Deutschmentor en français, anglais et allemand.',
      },
    ],
    emptyState:
      'Demandez à l’Assistant Admin de rédiger des leçons, des sujets d’examen, des listes de vocabulaire ou des annonces.',
    inputPlaceholder:
      'Décrivez la leçon, l’exercice ou le contenu admin à générer…',
    sendBtn: 'Demander',
    sendingBtn: 'Génération…',
    clearBtn: 'Nouveau fil',
    copyBtn: 'Copier',
    copiedToast: 'Copié dans le presse-papiers.',
    saveBtn: 'Enregistrer',
    savedBadge: 'Enregistré',
    savedToast: 'Brouillon enregistré dans Firestore.',
    libraryTitle: 'Bibliothèque Admin enregistrée',
    libraryEmpty: 'Aucun brouillon enregistré pour le moment.',
    loadDraftBtn: 'Charger',
    deleteDraftBtn: 'Supprimer',
  },
  de: {
    restrictedTitle: 'Admin-Zugang erforderlich',
    restrictedBody:
      'Dieser KI-Assistent ist ausschließlich für verifizierte Administratorinnen und Administratoren von DER Deutschmentor zugänglich.',
    eyebrow: 'ADMIN-BEREICH · GESCHÜTZT',
    pageTitle: 'Admin KI-Assistent',
    pageIntro:
      'Erstelle A1–C1-Unterrichtsentwürfe, Grammatikübungen, Goethe-/telc-/ÖSD-Prüfungsaufgaben und mehrsprachige Ankündigungen.',
    verifiedBadge: 'Verifizierter Admin',
    taskLabel: 'Aufgabentyp',
    levelLabel: 'Niveau',
    tasks: {
      lesson: 'Unterrichtsplan',
      grammar: 'Grammatik & Quiz',
      exam: 'Prüfungstraining',
      announcement: 'Ankündigung',
      general: 'Allgemein',
    },
    quickPromptsTitle: 'Schnellvorlagen',
    quickPrompts: [
      {
        label: 'A2-Grammatikübung',
        category: 'grammar',
        level: 'A2',
        prompt:
          'Erstelle eine kompakte A2-Erklärung zum Perfekt mit sein vs. haben, inklusive 4 Beispielsätzen und 4 Multiple-Choice-Fragen mit Lösung.',
      },
      {
        label: 'Goethe B1 Schreiben',
        category: 'exam',
        level: 'B1',
        prompt:
          'Entwirf eine realistische Goethe-Zertifikat B1 Schreiben Teil 2 Aufgabe (Forumsbeitrag) mit Checkliste und Musterlösung.',
      },
      {
        label: 'C1-Sprechdiskussion',
        category: 'lesson',
        level: 'C1',
        prompt:
          'Plane eine 20-minütige C1-Sprecheinheit über die Arbeitswelt der Zukunft mit 6 gehobenen Redemitteln und Diskussionsfragen.',
      },
      {
        label: 'Wöchentliche Lernnotiz',
        category: 'announcement',
        level: 'ALL',
        prompt:
          'Schreibe eine motivierende Wochennachricht für DER-Deutschmentor-Lernende auf Deutsch, Englisch und Französisch.',
      },
    ],
    emptyState:
      'Bitte den Admin-Assistenten um neue Lektionen, Prüfungsaufgaben, Wortschatzlisten oder Lernenden-Ankündigungen.',
    inputPlaceholder:
      'Beschreibe die Lektion, Prüfungsaufgabe oder Admin-Aufgabe…',
    sendBtn: 'Assistent fragen',
    sendingBtn: 'Wird erstellt…',
    clearBtn: 'Neuer Chat',
    copyBtn: 'Kopieren',
    copiedToast: 'In die Zwischenablage kopiert.',
    saveBtn: 'In Bibliothek speichern',
    savedBadge: 'Gespeichert',
    savedToast: 'Entwurf in Firestore gespeichert.',
    libraryTitle: 'Gespeicherte Admin-Bibliothek',
    libraryEmpty: 'Noch keine Entwürfe gespeichert.',
    loadDraftBtn: 'Öffnen',
    deleteDraftBtn: 'Löschen',
  },
};

export function AdminAssistant() {
  const { user, authReady, isAdmin } = useFirebaseAuthSync();
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [taskType, setTaskType] = useState<AdminDraftCategory>('lesson');
  const [cefrLevel, setCefrLevel] = useState<AdminDraftLevel>('A1');
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [drafts, setDrafts] = useState<AdminDraftRecord[]>([]);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [grants, setGrants] = useState<PremiumGrantRecord[]>([]);
  const [bookings, setBookings] = useState<PremiumBookingRecord[]>([]);
  const [licenseInput, setLicenseInput] = useState('');
  const [licenseNote, setLicenseNote] = useState('');
  const [licenseBusy, setLicenseBusy] = useState(false);
  const [licenseError, setLicenseError] = useState('');
  const [licenseSuccess, setLicenseSuccess] = useState('');
  const [notifPerm, setNotifPerm] = useState<string>(() =>
    typeof window !== 'undefined' && 'Notification' in window
      ? Notification.permission
      : 'unsupported',
  );
  const [grantEmail, setGrantEmail] = useState('');
  const [grantRole, setGrantRole] = useState<PremiumRoleTag>('instructor');
  const [grantLevel, setGrantLevel] = useState<AdminDraftLevel>('ALL');
  const [grantNote, setGrantNote] = useState('');
  const [grantBusy, setGrantBusy] = useState(false);
  const [grantError, setGrantError] = useState('');
  const chatRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return subscribeLangUpdates(() => setLang(getAppLang()));
  }, []);

  useEffect(() => {
    if (!user || !isAdmin) {
      setDrafts([]);
      setGrants([]);
      setBookings([]);
      return;
    }
    let cancelled = false;
    void fetchAdminDrafts(user)
      .then((list) => {
        if (!cancelled) setDrafts(list);
      })
      .catch((err) => {
        console.error('Failed to load admin drafts:', err);
      });
    void fetchAllPremiumGrants(user)
      .then((list) => {
        if (!cancelled) setGrants(list);
      })
      .catch((err) => {
        console.error('Failed to load premium grants:', err);
      });
    const unsubBookings = subscribeAllBookingsForAdmin(user, (list) => {
      if (!cancelled) setBookings(list);
    });
    return () => {
      cancelled = true;
      unsubBookings();
    };
  }, [user, isAdmin]);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const t = ADMIN_I18N[lang];

  if (!authReady) {
    return null;
  }

  if (!user || !isAdmin) {
    return (
      <div className="card max-w-[720px]">
        <h3 className="font-display text-base font-bold text-[var(--dm-ink)]">{t.restrictedTitle}</h3>
        <p className="mt-1 text-sm text-[var(--dm-ink-soft)]">{t.restrictedBody}</p>
      </div>
    );
  }

  async function submitPrompt(overridePrompt?: string, overrideCat?: AdminDraftCategory, overrideLvl?: AdminDraftLevel) {
    const cleanPrompt = (overridePrompt ?? prompt).trim();
    if (!cleanPrompt || loading || !user) return;

    const activeCategory = overrideCat ?? taskType;
    const activeLevel = overrideLvl ?? cefrLevel;

    setErrorMsg('');
    setLoading(true);
    if (!overridePrompt) setPrompt('');

    const userMsg: AdminMessage = {
      id: `adm-u-${Date.now()}`,
      role: 'user',
      text: cleanPrompt,
    };
    const historyPayload = messages.map((m) => ({
      role: m.role,
      text: m.text,
    }));
    setMessages((prev) => [...prev, userMsg]);

    try {
      const idToken = await user.getIdToken();
      const res = await fetch('/api/admin/assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          taskType: activeCategory,
          cefrLevel: activeLevel,
          uiLang: lang,
          prompt: cleanPrompt,
          history: historyPayload,
        }),
      });

      const data = (await res.json()) as {
        error?: string;
        reply?: string;
        suggestedTitle?: string;
        category?: AdminDraftCategory;
        cefrLevel?: AdminDraftLevel;
      };

      if (!res.ok || !data.reply) {
        setErrorMsg(data.error || 'Could not reach the Admin AI Assistant.');
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `adm-m-${Date.now()}`,
          role: 'model',
          text: data.reply!,
          suggestedTitle: data.suggestedTitle || `${activeLevel} ${activeCategory}`,
          category: data.category || activeCategory,
          cefrLevel: data.cefrLevel || activeLevel,
        },
      ]);
    } catch {
      setErrorMsg('Network error contacting Admin AI Assistant.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveMessage(msg: AdminMessage) {
    if (!user || msg.saved || savingId === msg.id) return;
    setSavingId(msg.id);
    try {
      const created = await saveAdminDraft(user, {
        title: msg.suggestedTitle || `${cefrLevel} ${taskType}`,
        category: msg.category || taskType,
        cefrLevel: msg.cefrLevel || cefrLevel,
        content: msg.text,
      });
      setDrafts((prev) => [created, ...prev]);
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, saved: true } : m)),
      );
      window.dispatchEvent(new CustomEvent('dm-show-toast', { detail: t.savedToast }));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save draft.');
    } finally {
      setSavingId(null);
    }
  }

  async function handleCopy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      window.dispatchEvent(new CustomEvent('dm-show-toast', { detail: t.copiedToast }));
    } catch {
      // Ignore clipboard API failure
    }
  }

  async function handleActivateLicense(codeOverride?: string) {
    if (!user || licenseBusy) return;
    const targetCode = (codeOverride ?? licenseInput).trim().toUpperCase();
    if (!targetCode) return;
    setLicenseError('');
    setLicenseSuccess('');
    setLicenseBusy(true);
    try {
      const activated = await activateBookingByLicense(user, targetCode, licenseNote);
      setLicenseInput('');
      setLicenseNote('');
      const msg =
        lang === 'fr'
          ? `Offre ${activated.cefrLevel} activée pour ${activated.userName} (${activated.userEmail}) · Licence ${activated.licenseCode}`
          : lang === 'de'
            ? `Angebot ${activated.cefrLevel} für ${activated.userName} (${activated.userEmail}) aktiviert · Lizenz ${activated.licenseCode}`
            : `${activated.cefrLevel} offer activated for ${activated.userName} (${activated.userEmail}) · License ${activated.licenseCode}`;
      setLicenseSuccess(msg);
      window.dispatchEvent(new CustomEvent('dm-show-toast', { detail: msg }));
      const refreshedGrants = await fetchAllPremiumGrants(user);
      setGrants(refreshedGrants);
    } catch (err) {
      setLicenseError(err instanceof Error ? err.message : 'Failed to activate license.');
    } finally {
      setLicenseBusy(false);
    }
  }

  const pendingBookings = bookings.filter((b) => b.status === 'pending');
  const recentProcessedBookings = bookings.filter((b) => b.status !== 'pending').slice(0, 10);

  return (
    <div className="space-y-5">
      {/* Pending Bookings & License Activation Workspace */}
      <div className="rounded-[12px] border-2 border-[var(--dm-oxblood)]/45 bg-[var(--dm-paper-raised)] p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="eyebrow">
              {lang === 'fr'
                ? 'ACTIVATION LICENCES & PAIEMENTS MTN · RAPPEL 5 MIN'
                : lang === 'de'
                  ? 'LIZENZ-AKTIVIERUNG & MTN-ZAHLUNGEN · 5-MIN-ALARM'
                  : 'LICENSE ACTIVATION & MTN PAYMENTS · 5-MIN ALERTS'}
            </div>
            <h2 className="font-display mt-1 text-xl font-bold text-[var(--dm-ink)]">
              {lang === 'fr'
                ? 'Réservations Premium & Activation par Licence'
                : lang === 'de'
                  ? 'Premium-Buchungen & Lizenz-Aktivierung'
                  : 'Premium Bookings & License Activation'}
            </h2>
            <p className="mt-0.5 text-xs text-[var(--dm-ink-soft)]">
              {lang === 'fr'
                ? 'Après confirmation du paiement MTN MoMo (680105840 · Severin Noubouossie) ou Carte Bancaire (Stripe), validez la licence ci-dessous pour activer l’offre de l’étudiant.'
                : lang === 'de'
                  ? 'Nach Bestätigung der MTN-MoMo-Zahlung (680105840 · Severin Noubouossie) oder Bankkarte (Stripe) aktiviere die Lizenz unten für den Lernenden.'
                  : 'After confirming MTN MoMo (680105840 · Severin Noubouossie) or Bank Card (Stripe) payment, activate the student license below.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-[8px] border px-3 py-1 text-xs font-extrabold ${
                pendingBookings.length > 0
                  ? 'border-[var(--dm-gold)] bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)]'
                  : 'border-[var(--dm-line)] bg-[var(--dm-forest-soft)] text-[var(--dm-forest)] dark:text-[#A6D3BF]'
              }`}
            >
              {pendingBookings.length > 0
                ? lang === 'fr'
                  ? `${pendingBookings.length} en attente`
                  : lang === 'de'
                    ? `${pendingBookings.length} offen`
                    : `${pendingBookings.length} pending`
                : lang === 'fr'
                  ? 'Aucune en attente'
                  : lang === 'de'
                    ? 'Keine offen'
                    : '0 pending'}
            </span>
            {notifPerm === 'default' && (
              <button
                type="button"
                onClick={async () => {
                  const res = await Notification.requestPermission();
                  setNotifPerm(res);
                }}
                className="btn outline small"
              >
                {lang === 'fr'
                  ? 'Activer alertes bureau (5 min)'
                  : lang === 'de'
                    ? 'Desktop-Benachrichtigung (5 Min.)'
                    : 'Enable 5-min Desktop Alerts'}
              </button>
            )}
          </div>
        </div>

        {/* Enter License Code sent on WhatsApp */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleActivateLicense();
          }}
          className="mt-4 grid grid-cols-1 gap-2 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3.5 md:grid-cols-12"
        >
          <input
            type="text"
            required
            value={licenseInput}
            onChange={(e) => setLicenseInput(e.target.value.toUpperCase())}
            placeholder="DM-A1-XXXX-XXXX"
            maxLength={24}
            className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-2 font-mono text-xs font-bold uppercase text-[var(--dm-ink)] md:col-span-5"
          />
          <input
            type="text"
            value={licenseNote}
            onChange={(e) => setLicenseNote(e.target.value)}
            maxLength={200}
            placeholder={
              lang === 'fr'
                ? 'Note confirmation (ex. ID MoMo)'
                : lang === 'de'
                  ? 'Notiz (z. B. MoMo-ID)'
                  : 'Confirmation note (optional)'
            }
            className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-2 text-xs text-[var(--dm-ink)] md:col-span-4"
          />
          <button
            type="submit"
            disabled={licenseBusy || !licenseInput.trim()}
            className="btn small md:col-span-3 disabled:opacity-50"
          >
            {licenseBusy
              ? '…'
              : lang === 'fr'
                ? 'Activer la licence ✓'
                : lang === 'de'
                  ? 'Lizenz aktivieren ✓'
                  : 'Activate License ✓'}
          </button>
        </form>

        {licenseError && (
          <div className="mt-2 rounded-[8px] border border-[var(--dm-oxblood)]/40 bg-[var(--dm-oxblood)]/10 px-3 py-2 text-xs font-semibold text-[var(--dm-oxblood)]">
            {licenseError}
          </div>
        )}
        {licenseSuccess && (
          <div className="mt-2 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-forest-soft)] px-3 py-2 text-xs font-semibold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
            ✓ {licenseSuccess}
          </div>
        )}

        {/* Pending Queue */}
        <div className="mt-4">
          <h3 className="font-display text-sm font-bold text-[var(--dm-ink)]">
            {lang === 'fr'
              ? `Demandes en attente de confirmation (${pendingBookings.length})`
              : lang === 'de'
                ? `Ausstehende Buchungen (${pendingBookings.length})`
                : `Pending Payment & Activation Queue (${pendingBookings.length})`}
          </h3>
          {pendingBookings.length === 0 ? (
            <p className="mt-1 text-xs text-[var(--dm-ink-soft)]">
              {lang === 'fr'
                ? 'Toutes les réservations ont été traitées. Les nouvelles réservations déclenchent une alerte toutes les 5 minutes.'
                : lang === 'de'
                  ? 'Keine offenen Buchungen. Neue Buchungen lösen alle 5 Minuten eine Erinnerung aus.'
                  : 'No pending bookings right now. New client bookings trigger a reminder every 5 minutes until activated.'}
            </p>
          ) : (
            <div className="mt-2.5 space-y-2">
              {pendingBookings.map((b) => (
                <div
                  key={b.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[var(--dm-gold)]/60 bg-[var(--dm-paper)] px-3.5 py-3 text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-[6px] bg-[var(--dm-oxblood)] px-2 py-0.5 font-display text-[11px] font-bold text-white">
                        {b.cefrLevel} · {b.amountFcfa.toLocaleString()} FCFA
                      </span>
                      <code className="rounded bg-[var(--dm-paper-raised)] px-2 py-0.5 font-mono font-bold text-[var(--dm-ink)]">
                        {b.licenseCode}
                      </code>
                      <span className="font-display font-bold text-[var(--dm-ink)]">{b.userName}</span>
                      <span className="text-[var(--dm-ink-soft)]">({b.userEmail})</span>
                    </div>
                    <div className="text-[11px] text-[var(--dm-ink-soft)]">
                      {b.paymentMethod === 'STRIPE'
                        ? 'Carte Bancaire (Stripe)'
                        : b.paymentMethod === 'ORANGE_MONEY'
                          ? 'Orange Money'
                          : 'MTN MoMo'}{' '}
                      ·{' '}
                      {b.createdAtMs ? new Date(b.createdAtMs).toLocaleString() : 'Just now'}
                      {' · '}
                      {lang === 'fr'
                        ? `Rappel #${b.reminderCount}`
                        : lang === 'de'
                          ? `Erinnerung #${b.reminderCount}`
                          : `Alert #${b.reminderCount}`}
                      {b.lastNotifiedAtMs
                        ? ` (${new Date(b.lastNotifiedAtMs).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })})`
                        : ''}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      disabled={licenseBusy}
                      onClick={() => void handleActivateLicense(b.licenseCode)}
                      className="btn small disabled:opacity-50"
                    >
                      {lang === 'fr'
                        ? 'Confirmer paiement & Activer ✓'
                        : lang === 'de'
                          ? 'Zahlung bestätigen & Aktivieren ✓'
                          : 'Confirm Payment & Activate ✓'}
                    </button>
                    <button
                      type="button"
                      disabled={licenseBusy}
                      onClick={async () => {
                        if (!user) return;
                        await rejectBookingById(user, b.id, 'Payment not confirmed');
                      }}
                      className="rounded-[8px] border border-[var(--dm-oxblood)]/40 bg-[var(--dm-oxblood)]/10 px-2.5 py-1.5 text-xs font-semibold text-[var(--dm-oxblood)]"
                    >
                      {lang === 'fr' ? 'Refuser' : lang === 'de' ? 'Ablehnen' : 'Reject'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {recentProcessedBookings.length > 0 && (
          <details className="mt-4">
            <summary className="font-display cursor-pointer text-xs font-bold text-[var(--dm-ink-soft)] hover:text-[var(--dm-ink)]">
              {lang === 'fr'
                ? `Historique récent (${recentProcessedBookings.length})`
                : lang === 'de'
                  ? `Letzte Aktivierungen (${recentProcessedBookings.length})`
                  : `Recent Processed Licenses (${recentProcessedBookings.length})`}
            </summary>
            <div className="mt-2 space-y-1.5">
              {recentProcessedBookings.map((b) => (
                <div
                  key={b.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-xs"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-[6px] px-2 py-0.5 text-[10px] font-bold uppercase ${
                        b.status === 'activated'
                          ? 'bg-[var(--dm-forest-soft)] text-[var(--dm-forest)] dark:text-[#A6D3BF]'
                          : 'bg-[#FEE2E2] text-[#991B1B]'
                      }`}
                    >
                      {b.status}
                    </span>
                    <code className="font-mono font-bold text-[var(--dm-ink)]">{b.licenseCode}</code>
                    <span className="font-semibold text-[var(--dm-ink)]">{b.userEmail}</span>
                    <span className="text-[var(--dm-ink-soft)]">
                      {b.cefrLevel} ({b.amountFcfa.toLocaleString()} FCFA)
                    </span>
                  </div>
                  {b.adminNote && (
                    <span className="text-[11px] text-[var(--dm-ink-soft)]">{b.adminNote}</span>
                  )}
                </div>
              ))}
            </div>
          </details>
        )}
      </div>

      <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-[0_1px_0_rgba(28,26,23,0.05)]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="eyebrow">{t.eyebrow}</div>
            <h2 className="font-display mt-1 text-xl font-bold text-[var(--dm-ink)]">{t.pageTitle}</h2>
            <p className="mt-0.5 text-sm text-[var(--dm-ink-soft)]">{t.pageIntro}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent('dm-navigate', { detail: { page: 'premium' } }))
              }
              className="btn small"
            >
              {lang === 'fr' ? 'Ouvrir Premium A1–C1' : lang === 'de' ? 'Premium A1–C1 öffnen' : 'Open Premium A1–C1'}
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-forest-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="square" aria-hidden="true"><path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3z" /></svg>
              {t.verifiedBadge} · {user.email}
            </span>
          </div>
        </div>

        {/* Category & CEFR selectors */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--dm-line)] pb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-[var(--dm-ink-soft)]">{t.taskLabel}:</span>
            {(Object.keys(t.tasks) as AdminDraftCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setTaskType(cat)}
                className={`font-display rounded-[8px] border px-2.5 py-1 text-xs font-semibold transition ${
                  taskType === cat
                    ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white dark:text-[#0B1120]'
                    : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                }`}
              >
                {t.tasks[cat]}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-[var(--dm-ink-soft)]">{t.levelLabel}:</span>
            {(['A1', 'A2', 'B1', 'B2', 'C1', 'ALL'] as AdminDraftLevel[]).map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setCefrLevel(lv)}
                className={`font-display rounded-[8px] border px-2.5 py-1 text-xs font-semibold transition ${
                  cefrLevel === lv
                    ? 'border-[var(--dm-oxblood)] bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)]'
                    : 'border-[var(--dm-line)] bg-[var(--dm-paper-raised)] text-[var(--dm-ink-soft)] hover:border-[var(--dm-oxblood)]'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>

        {/* Quick prompts */}
        <div className="mt-3">
          <div className="mb-1.5 text-xs font-semibold text-[var(--dm-ink-soft)]">{t.quickPromptsTitle}</div>
          <div className="flex flex-wrap gap-2">
            {t.quickPrompts.map((qp) => (
              <button
                key={qp.label}
                type="button"
                disabled={loading}
                onClick={() => {
                  setTaskType(qp.category);
                  setCefrLevel(qp.level);
                  void submitPrompt(qp.prompt, qp.category, qp.level);
                }}
                className="font-display rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-gold-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--dm-ink)] transition hover:border-[var(--dm-oxblood)] disabled:opacity-50"
              >
                ✦ {qp.label}
              </button>
            ))}
            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMessages([]);
                  setErrorMsg('');
                }}
                className="btn outline small ml-auto"
              >
                {t.clearBtn}
              </button>
            )}
          </div>
        </div>

        {/* Chat stream */}
        <div
          ref={chatRef}
          className="mt-3 max-h-[380px] space-y-3 overflow-y-auto rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3.5"
        >
          {messages.length === 0 && !loading && (
            <p className="py-6 text-center text-sm text-[var(--dm-ink-soft)]">{t.emptyState}</p>
          )}

          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[92%] rounded-[10px] px-4 py-3 text-sm ${
                    isUser
                      ? 'bg-[#1D4ED8] text-white'
                      : 'border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] text-[var(--dm-ink)]'
                  }`}
                >
                  {!isUser && msg.suggestedTitle && (
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--dm-line)] pb-1.5">
                      <span className="font-display text-xs font-bold text-[var(--dm-ink)]">
                        {msg.suggestedTitle}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => void handleCopy(msg.text)}
                          className="rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2 py-0.5 text-[11px] font-semibold text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]"
                        >
                          {t.copyBtn}
                        </button>
                        <button
                          type="button"
                          disabled={msg.saved || savingId === msg.id}
                          onClick={() => void handleSaveMessage(msg)}
                          className={`rounded-[6px] px-2.5 py-0.5 text-[11px] font-semibold ${
                            msg.saved
                              ? 'border border-[var(--dm-line)] bg-[var(--dm-forest-soft)] text-[var(--dm-forest)] dark:text-[#A6D3BF]'
                              : 'bg-[var(--dm-oxblood)] text-white hover:bg-[var(--dm-oxblood-dark)] dark:text-[#0B1120]'
                          }`}
                        >
                          {msg.saved ? `✓ ${t.savedBadge}` : t.saveBtn}
                        </button>
                      </div>
                    </div>
                  )}
                  <div className="whitespace-pre-wrap leading-relaxed">{msg.text}</div>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex items-start">
              <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-4 py-2.5 text-xs font-semibold text-[var(--dm-ink-soft)]">
                {t.sendingBtn}
              </div>
            </div>
          )}
        </div>

        {errorMsg && (
          <div className="mt-3 rounded-[8px] border border-[var(--dm-oxblood)]/40 bg-[var(--dm-oxblood)]/10 px-3 py-2 text-xs font-semibold text-[var(--dm-oxblood)]">
            {errorMsg}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void submitPrompt();
          }}
          className="mt-3 flex flex-wrap items-end gap-2"
        >
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={t.inputPlaceholder}
            maxLength={3000}
            rows={2}
            disabled={loading}
            className="min-w-[240px] flex-1 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3.5 py-2.5 text-sm text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !prompt.trim()}
            className="btn small disabled:opacity-50"
          >
            {loading ? t.sendingBtn : t.sendBtn}
          </button>
        </form>
      </div>

      {/* Saved Firestore Admin Drafts Library */}
      <div className="card">
        <h3 className="font-display text-base font-bold text-[var(--dm-ink)]">{t.libraryTitle}</h3>
        {drafts.length === 0 ? (
          <p className="mt-1 text-sm text-[var(--dm-ink-soft)]">{t.libraryEmpty}</p>
        ) : (
          <div className="mt-3 space-y-2.5">
            {drafts.map((d) => (
              <div
                key={d.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3.5 py-2.5"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-gold-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--dm-oxblood)]">
                      {d.cefrLevel}
                    </span>
                    <span className="font-display text-sm font-bold text-[var(--dm-ink)]">{d.title}</span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-[var(--dm-ink-soft)]">{d.content}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setMessages((prev) => [
                        ...prev,
                        {
                          id: `loaded-${d.id}-${Date.now()}`,
                          role: 'model',
                          text: d.content,
                          suggestedTitle: d.title,
                          category: d.category,
                          cefrLevel: d.cefrLevel,
                          saved: true,
                        },
                      ]);
                    }}
                    className="btn outline small"
                  >
                    {t.loadDraftBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopy(d.content)}
                    className="btn outline small"
                  >
                    {t.copyBtn}
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!user) return;
                      await deleteAdminDraft(user, d.id);
                      setDrafts((prev) => prev.filter((item) => item.id !== d.id));
                    }}
                    className="rounded-[8px] border border-[var(--dm-oxblood)]/40 bg-[var(--dm-oxblood)]/10 px-2.5 py-1.5 text-xs font-semibold text-[var(--dm-oxblood)]"
                  >
                    {t.deleteDraftBtn}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Premium Course Access Manager */}
      <div className="card">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-bold text-[var(--dm-ink)]">
              {lang === 'fr'
                ? 'Accès aux Cours Premium A1–C1 (Admins, Formateurs & Apprenants)'
                : lang === 'de'
                  ? 'Premium-Kurszugang (A1–C1) verwalten'
                  : 'Premium Courses A1–C1 Access Manager'}
            </h3>
            <p className="mt-0.5 text-xs text-[var(--dm-ink-soft)]">
              {lang === 'fr'
                ? 'Les administrateurs vérifiés ont automatiquement un accès complet. Accordez ou révoquez ici l’accès aux cours Premium par e-mail.'
                : lang === 'de'
                  ? 'Verifizierte Admins haben automatisch Vollzugriff. Verwalte hier den Zugang für weitere Lehrkräfte und Lernende.'
                  : 'Verified admins automatically have full Premium access. Grant or revoke Premium course access for instructors, co-admins, or learners below.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent('dm-navigate', { detail: { page: 'premium' } }))
            }
            className="btn small outline"
          >
            {lang === 'fr' ? 'Ouvrir Premium A1–C1' : lang === 'de' ? 'Zu Premium A1–C1' : 'Go to Premium A1–C1'}
          </button>
        </div>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!user || grantBusy) return;
            setGrantError('');
            setGrantBusy(true);
            try {
              const saved = await upsertPremiumGrant(user, {
                targetEmail: grantEmail,
                cefrLevel: grantLevel,
                roleTag: grantRole,
                active: true,
                note: grantNote,
              });
              setGrants((prev) => [saved, ...prev.filter((g) => g.id !== saved.id)]);
              setGrantEmail('');
              setGrantNote('');
              window.dispatchEvent(
                new CustomEvent('dm-show-toast', {
                  detail:
                    lang === 'fr'
                      ? `Accès Premium activé pour ${saved.targetEmail}`
                      : lang === 'de'
                        ? `Premium-Zugang für ${saved.targetEmail} aktiviert`
                        : `Premium access granted to ${saved.targetEmail}`,
                }),
              );
            } catch (err) {
              setGrantError(err instanceof Error ? err.message : 'Failed to save access grant.');
            } finally {
              setGrantBusy(false);
            }
          }}
          className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-12"
        >
          <input
            type="email"
            required
            value={grantEmail}
            onChange={(e) => setGrantEmail(e.target.value)}
            placeholder="email@example.com"
            className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-2 text-xs text-[var(--dm-ink)] md:col-span-4"
          />
          <select
            value={grantRole}
            onChange={(e) => setGrantRole(e.target.value as PremiumRoleTag)}
            className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-2 text-xs font-semibold text-[var(--dm-ink)] md:col-span-2"
          >
            <option value="admin">Admin</option>
            <option value="instructor">Instructor</option>
            <option value="learner">Learner</option>
          </select>
          <select
            value={grantLevel}
            onChange={(e) => setGrantLevel(e.target.value as AdminDraftLevel)}
            className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-2 text-xs font-semibold text-[var(--dm-ink)] md:col-span-2"
          >
            <option value="ALL">ALL (A1–C1)</option>
            <option value="A1">A1</option>
            <option value="A2">A2</option>
            <option value="B1">B1</option>
            <option value="B2">B2</option>
            <option value="C1">C1</option>
          </select>
          <input
            type="text"
            value={grantNote}
            onChange={(e) => setGrantNote(e.target.value)}
            maxLength={200}
            placeholder={lang === 'fr' ? 'Note (optionnel)' : 'Note (optional)'}
            className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-2 text-xs text-[var(--dm-ink)] md:col-span-2"
          />
          <button
            type="submit"
            disabled={grantBusy || !grantEmail.trim()}
            className="btn small md:col-span-2 disabled:opacity-50"
          >
            {grantBusy ? '…' : lang === 'fr' ? '+ Accorder' : lang === 'de' ? '+ Freigeben' : '+ Grant'}
          </button>
        </form>

        {grantError && (
          <div className="mt-2 rounded-[8px] border border-[var(--dm-oxblood)]/40 bg-[var(--dm-oxblood)]/10 px-3 py-1.5 text-xs font-semibold text-[var(--dm-oxblood)]">
            {grantError}
          </div>
        )}

        {grants.length > 0 && (
          <div className="mt-3 space-y-2">
            {grants.map((g) => (
              <div
                key={g.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3.5 py-2 text-xs"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-[6px] border border-[var(--dm-line)] px-2 py-0.5 text-[10px] font-bold uppercase ${
                      g.active
                        ? 'bg-[var(--dm-forest-soft)] text-[var(--dm-forest)] dark:text-[#A6D3BF]'
                        : 'bg-[var(--dm-gold-soft)] text-[var(--dm-gold)]'
                    }`}
                  >
                    {g.active ? 'Active' : 'Paused'}
                  </span>
                  <span className="font-display font-bold text-[var(--dm-ink)]">{g.targetEmail}</span>
                  <span className="rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-gold-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--dm-oxblood)]">
                    {g.roleTag} · {g.cefrLevel}
                  </span>
                  {g.note && <span className="text-[var(--dm-ink-soft)]">— {g.note}</span>}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={async () => {
                      if (!user) return;
                      const updated = await upsertPremiumGrant(user, {
                        targetEmail: g.targetEmail,
                        cefrLevel: g.cefrLevel,
                        roleTag: g.roleTag,
                        active: !g.active,
                        note: g.note,
                      });
                      setGrants((prev) => prev.map((item) => (item.id === g.id ? updated : item)));
                    }}
                    className="btn outline small"
                  >
                    {g.active ? 'Pause' : 'Activate'}
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!user) return;
                      await deletePremiumGrant(user, g.id);
                      setGrants((prev) => prev.filter((item) => item.id !== g.id));
                    }}
                    className="rounded-[8px] border border-[var(--dm-oxblood)]/40 bg-[var(--dm-oxblood)]/10 px-2.5 py-1.5 text-xs font-semibold text-[var(--dm-oxblood)]"
                  >
                    {t.deleteDraftBtn}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

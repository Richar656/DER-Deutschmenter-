import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Loader2,
  MessageSquare,
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  Send,
  Volume2,
  Square,
} from 'lucide-react';
import type {
  CefrLevel,
  SpeakingExamPaper,
  SpeakingExamPart,
} from '../data/examPastPapers';
import { playGermanAudio, stopGermanAudio, useGermanAudioState } from '../lib/germanAudio';
import type { AppLang } from '../lib/progressStore';

interface SpeakingPaperViewerProps {
  paper: SpeakingExamPaper;
  paperKey: string;
  level: CefrLevel;
  lang: AppLang;
}

interface PartnerTurn {
  role: 'user' | 'model';
  text: string;
  translation?: string;
  correction?: string;
  improvedGerman?: string;
  suggestedResponses?: string[];
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}
interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}
interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}
interface SpeechRecognitionInstanceLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}
type SpeechRecognitionCtor = new () => SpeechRecognitionInstanceLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

function formatTimer(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const VIEWER_COPY: Record<
  AppLang,
  {
    allParts: string;
    openCandidatePdf: string;
    clearNotes: string;
    timerStart: string;
    timerPause: string;
    timerReset: string;
    timesUp: string;
    chooseTopicLabel: string;
    slideNotesHeading: string;
    slideNotesPlaceholder: string;
    partNotesHeading: string;
    partNotesPlaceholder: string;
    planningChecklistHint: string;
    phrasesHeading: string;
    showSample: string;
    hideSample: string;
    listenSample: string;
    stopAudio: string;
    practiceHeading: string;
    startPartner: string;
    startingPartner: string;
    resetPartner: string;
    partnerPlaceholder: string;
    sendReply: string;
    micStart: string;
    micStop: string;
    tipLabel: string;
    betterGermanLabel: string;
    ideasLabel: string;
    listenPhrase: string;
    notedSlidesUnit: string;
  }
> = {
  en: {
    allParts: 'All parts',
    openCandidatePdf: 'Open Kandidatenblätter PDF',
    clearNotes: 'Clear notes',
    timerStart: 'Start timer',
    timerPause: 'Pause',
    timerReset: 'Reset',
    timesUp: 'Time reached',
    chooseTopicLabel: 'Choose one topic (Thema 1 or Thema 2):',
    slideNotesHeading: 'Notizen & Ideen',
    slideNotesPlaceholder: 'Jot down keywords in German for this slide…',
    partNotesHeading: 'Preparation Notes',
    partNotesPlaceholder: 'Write key ideas, phrases, or follow-up questions here…',
    planningChecklistHint: 'Tick off each bullet point as you cover it:',
    phrasesHeading: 'Useful Exam Phrases (Redemittel)',
    showSample: 'Show model response',
    hideSample: 'Hide model response',
    listenSample: 'Listen (B1)',
    stopAudio: 'Stop',
    practiceHeading: 'Interactive Partner Practice (Gesprächspartner)',
    startPartner: 'Start roleplay',
    startingPartner: 'Connecting…',
    resetPartner: 'Restart',
    partnerPlaceholder: 'Type or dictate your German response…',
    sendReply: 'Send',
    micStart: 'Dictate',
    micStop: 'Stop mic',
    tipLabel: 'Tip',
    betterGermanLabel: 'More natural',
    ideasLabel: 'Quick ideas',
    listenPhrase: 'Listen',
    notedSlidesUnit: 'notes saved',
  },
  fr: {
    allParts: 'Toutes les parties',
    openCandidatePdf: 'Ouvrir le PDF Kandidatenblätter',
    clearNotes: 'Effacer les notes',
    timerStart: 'Lancer le chrono',
    timerPause: 'Pause',
    timerReset: 'Réinitialiser',
    timesUp: 'Temps écoulé',
    chooseTopicLabel: 'Choisissez un sujet (Thema 1 ou Thema 2) :',
    slideNotesHeading: 'Notizen & Ideen',
    slideNotesPlaceholder: 'Notez vos mots-clés en allemand pour cette diapositive…',
    partNotesHeading: 'Notes de préparation',
    partNotesPlaceholder: 'Notez ici vos idées, phrases clés ou questions…',
    planningChecklistHint: 'Cochez chaque point abordé pendant votre prise de parole :',
    phrasesHeading: 'Expressions utiles (Redemittel)',
    showSample: 'Voir le modèle',
    hideSample: 'Masquer le modèle',
    listenSample: 'Écouter (B1)',
    stopAudio: 'Arrêter',
    practiceHeading: 'Simulation interactive (Gesprächspartner)',
    startPartner: 'Démarrer le dialogue',
    startingPartner: 'Connexion…',
    resetPartner: 'Recommencer',
    partnerPlaceholder: 'Écrivez ou dictez votre réponse en allemand…',
    sendReply: 'Envoyer',
    micStart: 'Dicter',
    micStop: 'Arrêter',
    tipLabel: 'Conseil',
    betterGermanLabel: 'Plus naturel',
    ideasLabel: 'Idées de réponse',
    listenPhrase: 'Écouter',
    notedSlidesUnit: 'notes enregistrées',
  },
  de: {
    allParts: 'Alle Teile',
    openCandidatePdf: 'Kandidatenblätter (PDF) öffnen',
    clearNotes: 'Notizen löschen',
    timerStart: 'Timer starten',
    timerPause: 'Pause',
    timerReset: 'Zurücksetzen',
    timesUp: 'Zeit abgelaufen',
    chooseTopicLabel: 'Wählen Sie ein Thema (Thema 1 oder Thema 2) aus:',
    slideNotesHeading: 'Notizen & Ideen',
    slideNotesPlaceholder: 'Stichwörter für diese Folie notieren…',
    partNotesHeading: 'Eigene Notizen',
    partNotesPlaceholder: 'Notieren Sie Stichpunkte, Ideen oder Rückfragen…',
    planningChecklistHint: 'Haken Sie jeden besprochenen Punkt ab:',
    phrasesHeading: 'Nützliche Redemittel',
    showSample: 'Musterbeispiel anzeigen',
    hideSample: 'Musterbeispiel ausblenden',
    listenSample: 'Anhören (B1)',
    stopAudio: 'Stopp',
    practiceHeading: 'Interaktives Prüfungstraining (Gesprächspartner)',
    startPartner: 'Gespräch starten',
    startingPartner: 'Wird gestartet…',
    resetPartner: 'Neu starten',
    partnerPlaceholder: 'Auf Deutsch antworten oder einsprechen…',
    sendReply: 'Senden',
    micStart: 'Sprechen',
    micStop: 'Mikro aus',
    tipLabel: 'Hinweis',
    betterGermanLabel: 'Besser',
    ideasLabel: 'Antwortideen',
    listenPhrase: 'Anhören',
    notedSlidesUnit: 'Notizen',
  },
};

export function SpeakingPaperViewer({
  paper,
  paperKey,
  level,
  lang,
}: SpeakingPaperViewerProps) {
  const copy = VIEWER_COPY[lang];
  const storageKey = `dm_exam_speaking_${paperKey}`;
  const { audioState } = useGermanAudioState();

  const [activeTab, setActiveTab] = useState<string>(paper.parts[0]?.id ?? 'all');
  const [selectedTopics, setSelectedTopics] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [checkedPoints, setCheckedPoints] = useState<Record<string, boolean[]>>({});
  const [sampleVisible, setSampleVisible] = useState<Record<string, boolean>>({});
  const [timers, setTimers] = useState<Record<string, { remaining: number; running: boolean }>>({});

  const [conversations, setConversations] = useState<Record<string, PartnerTurn[]>>({});
  const [partnerInputs, setPartnerInputs] = useState<Record<string, string>>({});
  const [partnerLoading, setPartnerLoading] = useState<Record<string, boolean>>({});
  const [partnerErrors, setPartnerErrors] = useState<Record<string, string>>({});
  const [listeningPartId, setListeningPartId] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstanceLike | null>(null);
  const micSupported = Boolean(getSpeechRecognitionCtor());

  useEffect(() => {
    setActiveTab(paper.parts[0]?.id ?? 'all');
    const initialTimers: Record<string, { remaining: number; running: boolean }> = {};
    const initialTopics: Record<string, string> = {};
    for (const part of paper.parts) {
      initialTimers[part.id] = { remaining: part.durationSeconds, running: false };
      if (part.topics && part.topics.length > 0) {
        initialTopics[part.id] = part.topics[0].id;
      }
    }
    setTimers(initialTimers);
    setSelectedTopics(initialTopics);
    setSampleVisible({});
    setCheckedPoints({});
    setConversations({});
    setPartnerInputs({});
    setPartnerLoading({});
    setPartnerErrors({});

    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, string>;
        setNotes(parsed && typeof parsed === 'object' ? parsed : {});
      } else {
        setNotes({});
      }
    } catch {
      setNotes({});
    }
  }, [paperKey, paper, storageKey]);

  useEffect(() => {
    const hasRunning = Object.values(timers).some((t) => t.running && t.remaining > 0);
    if (!hasRunning) return;
    const id = window.setInterval(() => {
      setTimers((prev) => {
        const next: typeof prev = {};
        let changed = false;
        for (const [k, val] of Object.entries(prev)) {
          if (val.running && val.remaining > 0) {
            const rem = val.remaining - 1;
            next[k] = { remaining: rem, running: rem > 0 };
            changed = true;
          } else {
            next[k] = val;
          }
        }
        return changed ? next : prev;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timers]);

  useEffect(() => {
    return () => {
      stopGermanAudio();
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore mic stop errors on unmount
      }
    };
  }, []);

  const updateNote = (noteKey: string, value: string) => {
    setNotes((prev) => {
      const next = { ...prev, [noteKey]: value };
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const clearAllNotes = () => {
    setNotes({});
    setCheckedPoints({});
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Ignore storage errors
    }
  };

  const togglePoint = (partId: string, idx: number, total: number) => {
    setCheckedPoints((prev) => {
      const base = prev[partId] ? [...prev[partId]] : Array.from({ length: total }, () => false);
      base[idx] = !base[idx];
      return { ...prev, [partId]: base };
    });
  };

  const toggleTimer = (partId: string, fallbackSeconds: number) => {
    setTimers((prev) => {
      const cur = prev[partId] ?? { remaining: fallbackSeconds, running: false };
      if (cur.remaining <= 0) {
        return { ...prev, [partId]: { remaining: fallbackSeconds, running: true } };
      }
      return { ...prev, [partId]: { ...cur, running: !cur.running } };
    });
  };

  const resetTimer = (partId: string, durationSeconds: number) => {
    setTimers((prev) => ({
      ...prev,
      [partId]: { remaining: durationSeconds, running: false },
    }));
  };

  const buildScenarioForPart = (part: SpeakingExamPart) => {
    if (part.topics && part.topics.length > 0) {
      const chosenId = selectedTopics[part.id] ?? part.topics[0].id;
      const topic = part.topics.find((t) => t.id === chosenId) ?? part.topics[0];
      return topic.partnerFollowUpScenario;
    }
    return part.practiceScenario;
  };

  const startRoleplay = async (part: SpeakingExamPart) => {
    const scenario = buildScenarioForPart(part);
    setPartnerLoading((prev) => ({ ...prev, [part.id]: true }));
    setPartnerErrors((prev) => ({ ...prev, [part.id]: '' }));
    try {
      const resp = await fetch('/api/speaking/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'start',
          level,
          uiLang: lang,
          scenario,
          history: [],
        }),
      });
      const data = (await resp.json()) as {
        reply?: string;
        translation?: string;
        suggestedResponses?: string[];
        error?: string;
      };
      if (!resp.ok || !data.reply) {
        throw new Error(data.error || 'Unable to start speaking practice.');
      }
      setConversations((prev) => ({
        ...prev,
        [part.id]: [
          {
            role: 'model',
            text: data.reply!,
            translation: data.translation,
            suggestedResponses: data.suggestedResponses,
          },
        ],
      }));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to start speaking practice.';
      setPartnerErrors((prev) => ({ ...prev, [part.id]: msg }));
    } finally {
      setPartnerLoading((prev) => ({ ...prev, [part.id]: false }));
    }
  };

  const sendRoleplayReply = async (part: SpeakingExamPart, overrideMessage?: string) => {
    const rawMsg = (overrideMessage ?? partnerInputs[part.id] ?? '').trim();
    if (!rawMsg) return;

    const existingTurns = conversations[part.id] ?? [];
    const nextTurns: PartnerTurn[] = [...existingTurns, { role: 'user', text: rawMsg }];
    setConversations((prev) => ({ ...prev, [part.id]: nextTurns }));
    if (!overrideMessage) {
      setPartnerInputs((prev) => ({ ...prev, [part.id]: '' }));
    }
    setPartnerLoading((prev) => ({ ...prev, [part.id]: true }));
    setPartnerErrors((prev) => ({ ...prev, [part.id]: '' }));

    try {
      const resp = await fetch('/api/speaking/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'reply',
          level,
          uiLang: lang,
          scenario: buildScenarioForPart(part),
          message: rawMsg,
          history: existingTurns.map((t) => ({ role: t.role, text: t.text })),
        }),
      });
      const data = (await resp.json()) as {
        reply?: string;
        translation?: string;
        correction?: string;
        improvedGerman?: string;
        suggestedResponses?: string[];
        error?: string;
      };
      if (!resp.ok || !data.reply) {
        throw new Error(data.error || 'Unable to get partner response.');
      }
      setConversations((prev) => ({
        ...prev,
        [part.id]: [
          ...nextTurns,
          {
            role: 'model',
            text: data.reply!,
            translation: data.translation,
            correction: data.correction,
            improvedGerman: data.improvedGerman,
            suggestedResponses: data.suggestedResponses,
          },
        ],
      }));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to get partner response.';
      setPartnerErrors((prev) => ({ ...prev, [part.id]: msg }));
    } finally {
      setPartnerLoading((prev) => ({ ...prev, [part.id]: false }));
    }
  };

  const toggleMicForPart = (partId: string) => {
    if (listeningPartId === partId) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore stop errors
      }
      setListeningPartId(null);
      return;
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) return;
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore stop errors
    }

    const rec = new Ctor();
    rec.lang = 'de-DE';
    rec.interimResults = true;
    rec.continuous = false;
    rec.onresult = (event) => {
      let transcript = '';
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript + ' ';
      }
      setPartnerInputs((prev) => ({ ...prev, [partId]: transcript.trim() }));
    };
    rec.onerror = () => setListeningPartId(null);
    rec.onend = () => setListeningPartId(null);
    recognitionRef.current = rec;
    setListeningPartId(partId);
    rec.start();
  };

  const savedNotesCount = useMemo(
    () => Object.values(notes).filter((v) => v.trim().length > 0).length,
    [notes],
  );

  const visibleParts =
    activeTab === 'all' ? paper.parts : paper.parts.filter((part) => part.id === activeTab);

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-[var(--dm-ink)]">
              {paper.paperTitle}
            </h3>
            <p className="mt-0.5 text-xs sm:text-sm text-[var(--dm-ink-soft)] tabular-nums">
              {paper.totalDurationLabel} · {savedNotesCount} {copy.notedSlidesUnit}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {paper.candidateSheetPdfUrl && (
              <a
                href={paper.candidateSheetPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-xs sm:text-sm font-semibold text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)] no-underline! whitespace-nowrap"
              >
                <FileText className="h-4 w-4 text-[var(--dm-oxblood)]" aria-hidden="true" />
                <span>{copy.openCandidatePdf}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={clearAllNotes}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-xs sm:text-sm font-semibold text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)] cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{copy.clearNotes}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label={paper.paperTitle}>
          {paper.parts.map((part) => {
            const isActive = activeTab === part.id;
            return (
              <button
                key={part.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(part.id)}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white'
                    : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                }`}
              >
                <span>{part.partTitle}</span>
                <span
                  className={`text-[11px] font-semibold ${
                    isActive ? 'text-white/85' : 'text-[var(--dm-ink-soft)]'
                  }`}
                >
                  {part.subtitle}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            onClick={() => setActiveTab('all')}
            className={`inline-flex min-h-[38px] items-center rounded-lg border px-3 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'all'
                ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white'
                : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
            }`}
          >
            {copy.allParts}
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {visibleParts.map((part) => {
          const timerState = timers[part.id] ?? {
            remaining: part.durationSeconds,
            running: false,
          };
          const selectedTopicId =
            selectedTopics[part.id] ?? (part.topics?.[0]?.id ?? '');
          const activeTopic = part.topics?.find((t) => t.id === selectedTopicId) ?? part.topics?.[0];
          const sampleText = activeTopic
            ? activeTopic.samplePresentation
            : (part.sampleTranscript ?? '');
          const isSampleShown = Boolean(sampleVisible[part.id]);
          const cleanSample = sampleText.replace(/\s+/g, ' ').trim();
          const isAudioActive = Boolean(cleanSample) && audioState.activeText === cleanSample;
          const isAudioLoading = isAudioActive && audioState.status === 'loading';
          const isAudioPlaying = isAudioActive && audioState.status === 'playing';
          const turns = conversations[part.id] ?? [];
          const isPartnerLoading = Boolean(partnerLoading[part.id]);
          const partnerErr = partnerErrors[part.id] ?? '';
          const partInput = partnerInputs[part.id] ?? '';
          const pointChecks = checkedPoints[part.id] ?? [];

          return (
            <section
              key={part.id}
              className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] p-4 sm:p-6 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--dm-line)] pb-4">
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <h4 className="font-display text-xl font-extrabold text-[var(--dm-ink)]">
                      {part.partTitle} · {part.subtitle}
                    </h4>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--dm-ink-soft)]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{part.durationLabel}</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-1.5">
                  <span
                    className={`font-mono text-sm font-bold tabular-nums px-1 ${
                      timerState.remaining === 0
                        ? 'text-[var(--dm-oxblood)]'
                        : 'text-[var(--dm-ink)]'
                    }`}
                  >
                    {timerState.remaining === 0 ? copy.timesUp : formatTimer(timerState.remaining)}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleTimer(part.id, part.durationSeconds)}
                    className="inline-flex min-h-[32px] items-center gap-1 rounded-md bg-[var(--dm-oxblood)] px-2.5 py-1 text-xs font-bold text-white hover:bg-[var(--dm-oxblood-dark)] cursor-pointer whitespace-nowrap"
                  >
                    {timerState.running ? (
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{timerState.running ? copy.timerPause : copy.timerStart}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => resetTimer(part.id, part.durationSeconds)}
                    aria-label={`${copy.timerReset} ${part.partTitle}`}
                    className="inline-flex min-h-[32px] items-center justify-center rounded-md border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] px-2 py-1 text-xs font-semibold text-[var(--dm-ink-soft)] hover:text-[var(--dm-ink)] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <div className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-3 text-sm leading-relaxed text-[var(--dm-ink)]">
                    <div className="space-y-1.5 italic">
                      {part.leadInstructions.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>

                    {part.planningPoints && part.planningPoints.length > 0 && (
                      <div className="rounded-lg border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] p-4 space-y-2.5">
                        {part.planningCardTitle && (
                          <div className="font-display text-base font-extrabold text-[var(--dm-ink)]">
                            {part.planningCardTitle}
                          </div>
                        )}
                        <div className="text-xs text-[var(--dm-ink-soft)]">
                          {copy.planningChecklistHint}
                        </div>
                        <div className="space-y-2">
                          {part.planningPoints.map((pt, idx) => {
                            const checked = Boolean(pointChecks[idx]);
                            return (
                              <label
                                key={idx}
                                className="flex items-start gap-2.5 text-sm font-medium text-[var(--dm-ink)] cursor-pointer select-none"
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() =>
                                    togglePoint(part.id, idx, part.planningPoints!.length)
                                  }
                                  className="mt-1 h-4 w-4 rounded border-[var(--dm-line)] accent-[var(--dm-oxblood)] cursor-pointer"
                                />
                                <span className={checked ? 'line-through opacity-70' : ''}>
                                  {pt}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {part.topics && part.topics.length > 0 && activeTopic && (
                      <div className="space-y-4 pt-1">
                        <div className="space-y-2">
                          <div className="text-xs font-bold uppercase tracking-wider text-[var(--dm-oxblood)]">
                            {copy.chooseTopicLabel}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {part.topics.map((topic) => {
                              const isChosen = topic.id === activeTopic.id;
                              return (
                                <button
                                  key={topic.id}
                                  type="button"
                                  onClick={() =>
                                    setSelectedTopics((prev) => ({
                                      ...prev,
                                      [part.id]: topic.id,
                                    }))
                                  }
                                  className={`rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                                    isChosen
                                      ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white'
                                      : 'border-[var(--dm-line)] bg-[var(--dm-surface-soft)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                                  }`}
                                >
                                  <div className="text-xs font-bold uppercase tracking-wider opacity-85">
                                    {topic.label}
                                  </div>
                                  <div className="mt-0.5 font-display text-sm font-extrabold">
                                    {topic.title}
                                  </div>
                                  <div
                                    className={`mt-1 text-xs italic ${
                                      isChosen ? 'text-white/85' : 'text-[var(--dm-ink-soft)]'
                                    }`}
                                  >
                                    {topic.quote}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="space-y-3">
                          {activeTopic.slides.map((slide) => {
                            const slideNoteKey = `${part.id}-${activeTopic.id}-slide-${slide.slideNumber}`;
                            return (
                              <div
                                key={slide.slideNumber}
                                className="grid grid-cols-1 md:grid-cols-12 gap-3 rounded-lg border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] p-3"
                              >
                                <div className="md:col-span-6 space-y-2">
                                  <div className="text-xs text-[var(--dm-ink-soft)] leading-relaxed">
                                    {slide.instruction}
                                  </div>
                                  <div className="rounded-lg border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3 space-y-1">
                                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[var(--dm-oxblood)]">
                                      <span>Folie {slide.slideNumber}</span>
                                      <span className="truncate text-[var(--dm-ink-soft)]">
                                        {slide.headerTheme}
                                      </span>
                                    </div>
                                    {slide.quote && (
                                      <div className="text-xs italic text-[var(--dm-ink-soft)]">
                                        {slide.quote}
                                      </div>
                                    )}
                                    <div className="font-display text-sm font-bold text-[var(--dm-ink)]">
                                      {slide.slideTitle}
                                    </div>
                                  </div>
                                </div>

                                <div className="md:col-span-6 flex flex-col">
                                  <label
                                    htmlFor={slideNoteKey}
                                    className="text-[11px] font-bold uppercase tracking-wider text-[var(--dm-ink-soft)] mb-1"
                                  >
                                    {copy.slideNotesHeading} · Folie {slide.slideNumber}
                                  </label>
                                  <textarea
                                    id={slideNoteKey}
                                    rows={4}
                                    value={notes[slideNoteKey] ?? ''}
                                    onChange={(e) => updateNote(slideNoteKey, e.target.value)}
                                    placeholder={copy.slideNotesPlaceholder}
                                    className="w-full flex-1 rounded-lg border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-xs sm:text-sm text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {part.partnerTasks && part.partnerTasks.length > 0 && (
                      <div className="space-y-3 pt-1">
                        {part.partnerTasks.map((block, idx) => (
                          <div
                            key={idx}
                            className="rounded-lg border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] p-3.5 space-y-1.5"
                          >
                            <div className="font-display text-sm font-extrabold text-[var(--dm-ink)]">
                              {block.heading}
                            </div>
                            <ul className="space-y-1 text-xs sm:text-sm text-[var(--dm-ink)]">
                              {block.bullets.map((b, j) => (
                                <li key={j}>{b}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}

                    {!part.topics && (
                      <div className="pt-1 space-y-1.5">
                        <label
                          htmlFor={`${part.id}-notes`}
                          className="block text-xs font-bold uppercase tracking-wider text-[var(--dm-ink-soft)]"
                        >
                          {copy.partNotesHeading}
                        </label>
                        <textarea
                          id={`${part.id}-notes`}
                          rows={4}
                          value={notes[`${part.id}-notes`] ?? ''}
                          onChange={(e) => updateNote(`${part.id}-notes`, e.target.value)}
                          placeholder={copy.partNotesPlaceholder}
                          className="w-full rounded-lg border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] px-3 py-2 text-xs sm:text-sm text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
                        />
                      </div>
                    )}
                  </div>

                  <div className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setSampleVisible((prev) => ({ ...prev, [part.id]: !prev[part.id] }))
                        }
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] px-3 py-1.5 text-xs sm:text-sm font-semibold text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)] cursor-pointer whitespace-nowrap"
                      >
                        {isSampleShown ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>{isSampleShown ? copy.hideSample : copy.showSample}</span>
                      </button>

                      {sampleText && (
                        <button
                          type="button"
                          onClick={() => {
                            if (isAudioPlaying || isAudioLoading) {
                              stopGermanAudio();
                            } else {
                              void playGermanAudio(sampleText, {
                                level,
                                mode: 'listening',
                              });
                            }
                          }}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[var(--dm-oxblood)] px-3 py-1.5 text-xs sm:text-sm font-bold text-white hover:bg-[var(--dm-oxblood-dark)] cursor-pointer whitespace-nowrap"
                        >
                          {isAudioLoading ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          ) : isAudioPlaying ? (
                            <Square className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Volume2 className="h-4 w-4" aria-hidden="true" />
                          )}
                          <span>
                            {isAudioPlaying || isAudioLoading ? copy.stopAudio : copy.listenSample}
                          </span>
                        </button>
                      )}
                    </div>

                    {isSampleShown && sampleText && (
                      <div className="rounded-lg border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] p-3.5 space-y-1.5">
                        <div className="text-xs font-bold uppercase tracking-wider text-[var(--dm-oxblood)]">
                          {activeTopic ? `${part.sampleTitle} · ${activeTopic.label}` : part.sampleTitle}
                        </div>
                        <p className="whitespace-pre-line text-xs sm:text-sm leading-relaxed text-[var(--dm-ink)]">
                          {sampleText}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-[var(--dm-oxblood)]">
                      {copy.phrasesHeading}
                    </div>
                    <div className="space-y-3">
                      {part.usefulPhrases.map((grp, idx) => (
                        <div key={idx} className="space-y-1.5">
                          <div className="text-xs font-bold text-[var(--dm-ink)]">
                            {grp.groupTitle}
                          </div>
                          <ul className="space-y-1.5">
                            {grp.phrases.map((phrase, pIdx) => {
                              const cleanPhrase = phrase.replace(/\s+/g, ' ').trim();
                              const phraseActive =
                                Boolean(cleanPhrase) && audioState.activeText === cleanPhrase;
                              const phraseLoading = phraseActive && audioState.status === 'loading';
                              const phrasePlaying = phraseActive && audioState.status === 'playing';
                              return (
                                <li
                                  key={pIdx}
                                  className="flex items-start justify-between gap-2 rounded-lg border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] px-2.5 py-2 text-xs text-[var(--dm-ink)]"
                                >
                                  <span className="leading-relaxed">{phrase}</span>
                                  <button
                                    type="button"
                                    aria-label={`${copy.listenPhrase}: ${phrase}`}
                                    onClick={() => {
                                      if (phrasePlaying || phraseLoading) {
                                        stopGermanAudio();
                                      } else {
                                        void playGermanAudio(phrase, {
                                          level,
                                          mode: 'listening',
                                        });
                                      }
                                    }}
                                    className="shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-oxblood)] hover:border-[var(--dm-oxblood)] cursor-pointer"
                                  >
                                    {phraseLoading ? (
                                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                                    ) : phrasePlaying ? (
                                      <Square className="h-3 w-3" aria-hidden="true" />
                                    ) : (
                                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                                    )}
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-sm font-bold text-[var(--dm-ink)]">
                        <MessageSquare
                          className="h-4 w-4 text-[var(--dm-oxblood)]"
                          aria-hidden="true"
                        />
                        <span>{copy.practiceHeading}</span>
                      </div>
                      <button
                        type="button"
                        disabled={isPartnerLoading}
                        onClick={() => void startRoleplay(part)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[var(--dm-oxblood)] px-3 py-1.5 text-xs font-bold text-white hover:bg-[var(--dm-oxblood-dark)] disabled:opacity-60 cursor-pointer whitespace-nowrap"
                      >
                        {isPartnerLoading && turns.length === 0 ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                        ) : (
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {isPartnerLoading && turns.length === 0
                            ? copy.startingPartner
                            : turns.length > 0
                              ? copy.resetPartner
                              : copy.startPartner}
                        </span>
                      </button>
                    </div>

                    {turns.length > 0 && (
                      <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                        {turns.map((turn, tIdx) => (
                          <div
                            key={tIdx}
                            className={`rounded-lg border p-3 text-xs sm:text-sm space-y-1.5 ${
                              turn.role === 'user'
                                ? 'border-[var(--dm-oxblood)]/30 bg-[var(--dm-surface-soft)] ml-4'
                                : 'border-[var(--dm-line)] bg-[var(--dm-surface-soft)] mr-2'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-medium text-[var(--dm-ink)] leading-relaxed">
                                {turn.text}
                              </p>
                              {turn.role === 'model' && (() => {
                                const cleanTurn = turn.text.replace(/\s+/g, ' ').trim();
                                const turnActive =
                                  Boolean(cleanTurn) && audioState.activeText === cleanTurn;
                                const turnLoading = turnActive && audioState.status === 'loading';
                                const turnPlaying = turnActive && audioState.status === 'playing';
                                return (
                                  <button
                                    type="button"
                                    aria-label={copy.listenPhrase}
                                    onClick={() => {
                                      if (turnPlaying || turnLoading) {
                                        stopGermanAudio();
                                      } else {
                                        void playGermanAudio(turn.text, {
                                          level,
                                          mode: 'listening',
                                        });
                                      }
                                    }}
                                    className="shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-oxblood)] hover:border-[var(--dm-oxblood)] cursor-pointer"
                                  >
                                    {turnLoading ? (
                                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                                    ) : turnPlaying ? (
                                      <Square className="h-3 w-3" aria-hidden="true" />
                                    ) : (
                                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                                    )}
                                  </button>
                                );
                              })()}
                            </div>

                            {turn.translation && (
                              <p className="text-xs text-[var(--dm-ink-soft)]">{turn.translation}</p>
                            )}

                            {turn.correction && (
                              <div className="rounded border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-1.5 text-xs text-[var(--dm-ink)]">
                                <span className="font-bold text-[var(--dm-oxblood)]">
                                  {copy.tipLabel}:{' '}
                                </span>
                                <span>{turn.correction}</span>
                                {turn.improvedGerman && (
                                  <div className="mt-0.5 text-[var(--dm-ink-soft)]">
                                    <span className="font-semibold text-[var(--dm-ink)]">
                                      {copy.betterGermanLabel}:{' '}
                                    </span>
                                    <span>{turn.improvedGerman}</span>
                                  </div>
                                )}
                              </div>
                            )}

                            {turn.suggestedResponses &&
                              turn.suggestedResponses.length > 0 &&
                              tIdx === turns.length - 1 && (
                                <div className="pt-1 space-y-1">
                                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--dm-ink-soft)]">
                                    {copy.ideasLabel}
                                  </div>
                                  <div className="flex flex-wrap gap-1.5">
                                    {turn.suggestedResponses.map((idea, iIdx) => (
                                      <button
                                        key={iIdx}
                                        type="button"
                                        disabled={isPartnerLoading}
                                        onClick={() => void sendRoleplayReply(part, idea)}
                                        className="rounded-md border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-1 text-left text-xs text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)] cursor-pointer"
                                      >
                                        {idea}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              )}
                          </div>
                        ))}
                      </div>
                    )}

                    {turns.length > 0 && (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          void sendRoleplayReply(part);
                        }}
                        className="flex flex-wrap items-center gap-2 pt-1"
                      >
                        <input
                          type="text"
                          value={partInput}
                          onChange={(e) =>
                            setPartnerInputs((prev) => ({ ...prev, [part.id]: e.target.value }))
                          }
                          placeholder={copy.partnerPlaceholder}
                          className="min-w-[180px] flex-1 rounded-lg border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] px-3 py-2 text-xs sm:text-sm text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
                        />
                        {micSupported && (
                          <button
                            type="button"
                            onClick={() => toggleMicForPart(part.id)}
                            className={`inline-flex min-h-[38px] items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap ${
                              listeningPartId === part.id
                                ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white'
                                : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                            }`}
                          >
                            {listeningPartId === part.id ? (
                              <MicOff className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>
                              {listeningPartId === part.id ? copy.micStop : copy.micStart}
                            </span>
                          </button>
                        )}
                        <button
                          type="submit"
                          disabled={isPartnerLoading || !partInput.trim()}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[var(--dm-oxblood)] px-3 py-1.5 text-xs font-bold text-white hover:bg-[var(--dm-oxblood-dark)] disabled:opacity-50 cursor-pointer whitespace-nowrap"
                        >
                          {isPartnerLoading ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          ) : (
                            <Send className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{copy.sendReply}</span>
                        </button>
                      </form>
                    )}

                    {partnerErr && (
                      <div className="rounded-lg border border-red-600/30 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                        {partnerErr}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Image as ImageIcon,
  Loader2,
  PenLine,
  RotateCcw,
} from 'lucide-react';
import type { CefrLevel, WritingExamPaper, WritingExamPart } from '../data/examPastPapers';
import type { AppLang } from '../lib/progressStore';

interface WritingPaperViewerProps {
  paper: WritingExamPaper;
  paperKey: string;
  level: CefrLevel;
  lang: AppLang;
}

interface SchreibenEvalResult {
  scorePercent: number;
  summary: string;
  strengths: string[];
  improvements: string[];
  correctedText: string;
}

const VIEWER_COPY: Record<
  AppLang,
  {
    allTasks: string;
    draftedLabel: string;
    wordsUnit: string;
    targetPrefix: string;
    targetReached: string;
    keepWriting: string;
    resetDraft: string;
    resetAll: string;
    evaluateBtn: string;
    evaluatingBtn: string;
    showSample: string;
    hideSample: string;
    sampleHeading: string;
    showTaskSheet: string;
    hideTaskSheet: string;
    openAnswerSheetPdf: string;
    criteriaHeading: string;
    draftHeading: string;
    draftPlaceholder: (targetLabel: string) => string;
    minCharsError: string;
    evalScoreLabel: string;
    strengthsLabel: string;
    improvementsLabel: string;
    correctedLabel: string;
  }
> = {
  en: {
    allTasks: 'All tasks',
    draftedLabel: 'drafted',
    wordsUnit: 'words',
    targetPrefix: 'Target:',
    targetReached: 'Target length reached',
    keepWriting: 'Keep writing',
    resetDraft: 'Clear draft',
    resetAll: 'Clear all',
    evaluateBtn: 'Check with Examiner',
    evaluatingBtn: 'Evaluating…',
    showSample: 'Show sample solution',
    hideSample: 'Hide sample solution',
    sampleHeading: 'Model Solution (Musterlösung)',
    showTaskSheet: 'View original task sheet',
    hideTaskSheet: 'Hide original task sheet',
    openAnswerSheetPdf: 'Open Antwortbogen PDF',
    criteriaHeading: 'Goethe / ÖSD Assessment Criteria',
    draftHeading: 'Antwortbogen Draft',
    draftPlaceholder: (t) => `Write your response in German here (${t})…`,
    minCharsError: 'Please write at least 10 characters in German before submitting.',
    evalScoreLabel: 'Estimated Score',
    strengthsLabel: 'Strengths',
    improvementsLabel: 'Improvements',
    correctedLabel: 'Corrected Version',
  },
  fr: {
    allTasks: 'Toutes les tâches',
    draftedLabel: 'rédigée(s)',
    wordsUnit: 'mots',
    targetPrefix: 'Objectif :',
    targetReached: 'Longueur cible atteinte',
    keepWriting: 'Continuez à écrire',
    resetDraft: 'Effacer le brouillon',
    resetAll: 'Tout effacer',
    evaluateBtn: 'Corriger mon texte',
    evaluatingBtn: 'Évaluation…',
    showSample: 'Voir le corrigé type',
    hideSample: 'Masquer le corrigé type',
    sampleHeading: 'Corrigé type (Musterlösung)',
    showTaskSheet: 'Voir la feuille d’examen',
    hideTaskSheet: 'Masquer la feuille d’examen',
    openAnswerSheetPdf: 'Ouvrir l’Antwortbogen PDF',
    criteriaHeading: 'Critères d’évaluation Goethe / ÖSD',
    draftHeading: 'Brouillon Antwortbogen',
    draftPlaceholder: (t) => `Rédigez votre réponse en allemand ici (${t})…`,
    minCharsError: 'Veuillez écrire au moins 10 caractères en allemand avant de soumettre.',
    evalScoreLabel: 'Score estimé',
    strengthsLabel: 'Points forts',
    improvementsLabel: 'Pistes d’amélioration',
    correctedLabel: 'Version corrigée',
  },
  de: {
    allTasks: 'Alle Aufgaben',
    draftedLabel: 'begonnen',
    wordsUnit: 'Wörter',
    targetPrefix: 'Richtwert:',
    targetReached: 'Wortanzahl erreicht',
    keepWriting: 'Noch weiterschreiben',
    resetDraft: 'Entwurf löschen',
    resetAll: 'Alles löschen',
    evaluateBtn: 'Text prüfen lassen',
    evaluatingBtn: 'Wird bewertet…',
    showSample: 'Musterlösung anzeigen',
    hideSample: 'Musterlösung ausblenden',
    sampleHeading: 'Musterlösung',
    showTaskSheet: 'Original-Aufgabenblatt ansehen',
    hideTaskSheet: 'Aufgabenblatt ausblenden',
    openAnswerSheetPdf: 'Antwortbogen (PDF) öffnen',
    criteriaHeading: 'Bewertungskriterien (Goethe / ÖSD)',
    draftHeading: 'Antwortbogen · Entwurf',
    draftPlaceholder: (t) => `Schreiben Sie Ihren Text auf Deutsch hier (${t})…`,
    minCharsError: 'Bitte schreiben Sie mindestens 10 Zeichen auf Deutsch.',
    evalScoreLabel: 'Bewertung',
    strengthsLabel: 'Stärken',
    improvementsLabel: 'Verbesserungsvorschläge',
    correctedLabel: 'Korrigierte Fassung',
  },
};

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

function buildTaskPromptSummary(part: WritingExamPart): string {
  const segments = [
    `${part.partTitle} (${part.formatLabel}, ${part.wordTargetLabel})`,
    ...part.situationLines,
    ...(part.bulletPoints ? part.bulletPoints.map((b) => `- ${b}`) : []),
    ...(part.guestbookQuote
      ? [`Gästebuch (${part.guestbookQuote.author}): "${part.guestbookQuote.text}"`]
      : []),
    ...part.closingInstructions,
  ];
  return segments.join(' ');
}

export function WritingPaperViewer({ paper, paperKey, level, lang }: WritingPaperViewerProps) {
  const copy = VIEWER_COPY[lang];
  const storageKey = `dm_exam_writing_${paperKey}`;

  const [activeTab, setActiveTab] = useState<string>(paper.parts[0]?.id ?? 'all');
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [checkedCriteria, setCheckedCriteria] = useState<Record<string, boolean[]>>({});
  const [sampleVisible, setSampleVisible] = useState<Record<string, boolean>>({});
  const [showOriginalSheet, setShowOriginalSheet] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [evalLoading, setEvalLoading] = useState<Record<string, boolean>>({});
  const [evalErrors, setEvalErrors] = useState<Record<string, string>>({});
  const [evalResults, setEvalResults] = useState<Record<string, SchreibenEvalResult>>({});

  useEffect(() => {
    setActiveTab(paper.parts[0]?.id ?? 'all');
    setShowOriginalSheet(false);
    setImageFailed(false);
    setEvalLoading({});
    setEvalErrors({});
    setEvalResults({});
    setSampleVisible({});
    setCheckedCriteria({});
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, string>;
        setDrafts(parsed && typeof parsed === 'object' ? parsed : {});
      } else {
        setDrafts({});
      }
    } catch {
      setDrafts({});
    }
  }, [paperKey, paper, storageKey]);

  const updateDraft = (partId: string, value: string) => {
    setDrafts((prev) => {
      const next = { ...prev, [partId]: value };
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const resetPartDraft = (partId: string) => {
    updateDraft(partId, '');
    setEvalErrors((prev) => ({ ...prev, [partId]: '' }));
    setEvalResults((prev) => {
      const next = { ...prev };
      delete next[partId];
      return next;
    });
  };

  const resetAllDrafts = () => {
    setDrafts({});
    setEvalErrors({});
    setEvalResults({});
    setCheckedCriteria({});
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleCriterion = (partId: string, idx: number, total: number) => {
    setCheckedCriteria((prev) => {
      const base = prev[partId] ? [...prev[partId]] : Array.from({ length: total }, () => false);
      base[idx] = !base[idx];
      return { ...prev, [partId]: base };
    });
  };

  const handleEvaluatePart = async (part: WritingExamPart) => {
    const text = (drafts[part.id] ?? '').trim();
    if (text.length < 10) {
      setEvalErrors((prev) => ({ ...prev, [part.id]: copy.minCharsError }));
      return;
    }

    setEvalLoading((prev) => ({ ...prev, [part.id]: true }));
    setEvalErrors((prev) => ({ ...prev, [part.id]: '' }));
    try {
      const resp = await fetch('/api/schreiben/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          level,
          uiLang: lang,
          taskPrompt: buildTaskPromptSummary(part),
          text,
        }),
      });
      const data = (await resp.json()) as Partial<SchreibenEvalResult> & { error?: string };
      if (!resp.ok || typeof data.summary !== 'string' || typeof data.correctedText !== 'string') {
        throw new Error(data.error || 'Could not evaluate writing right now.');
      }
      setEvalResults((prev) => ({
        ...prev,
        [part.id]: {
          scorePercent: typeof data.scorePercent === 'number' ? data.scorePercent : 70,
          summary: data.summary!,
          strengths: Array.isArray(data.strengths) ? data.strengths : [],
          improvements: Array.isArray(data.improvements) ? data.improvements : [],
          correctedText: data.correctedText!,
        },
      }));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not evaluate writing right now.';
      setEvalErrors((prev) => ({ ...prev, [part.id]: msg }));
    } finally {
      setEvalLoading((prev) => ({ ...prev, [part.id]: false }));
    }
  };

  const totalDraftedCount = useMemo(
    () => paper.parts.filter((p) => countWords(drafts[p.id] ?? '') > 0).length,
    [paper.parts, drafts],
  );
  const totalWordCount = useMemo(
    () => paper.parts.reduce((sum, p) => sum + countWords(drafts[p.id] ?? ''), 0),
    [paper.parts, drafts],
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
              {`${paper.totalDurationLabel} · ${totalDraftedCount} / ${paper.parts.length} ${copy.draftedLabel} · ${totalWordCount} ${copy.wordsUnit}`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {paper.taskSheetImageUrl && (
              <button
                type="button"
                onClick={() => setShowOriginalSheet((v) => !v)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-xs sm:text-sm font-semibold text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)] cursor-pointer whitespace-nowrap"
              >
                <ImageIcon className="h-4 w-4 text-[var(--dm-oxblood)]" aria-hidden="true" />
                <span>{showOriginalSheet ? copy.hideTaskSheet : copy.showTaskSheet}</span>
              </button>
            )}
            {paper.answerSheetPdfUrl && (
              <a
                href={paper.answerSheetPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-xs sm:text-sm font-semibold text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)] no-underline! whitespace-nowrap"
              >
                <FileText className="h-4 w-4 text-[var(--dm-oxblood)]" aria-hidden="true" />
                <span>{copy.openAnswerSheetPdf}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={resetAllDrafts}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-xs sm:text-sm font-semibold text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)] cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{copy.resetAll}</span>
            </button>
          </div>
        </div>

        {showOriginalSheet && paper.taskSheetImageUrl && (
          <div className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3 sm:p-4">
            {imageFailed ? (
              <div className="rounded-lg border border-dashed border-[var(--dm-line)] bg-[var(--dm-surface-soft)] px-4 py-6 text-center text-xs text-[var(--dm-ink-soft)]">
                {paper.paperTitle}
              </div>
            ) : (
              <img
                src={paper.taskSheetImageUrl}
                alt={paper.paperTitle}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="mx-auto max-h-[680px] w-auto rounded-lg border border-[var(--dm-line)] object-contain"
              />
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-2" role="tablist" aria-label={paper.paperTitle}>
          {paper.parts.map((part) => {
            const words = countWords(drafts[part.id] ?? '');
            const hasEval = Boolean(evalResults[part.id]);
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
                  className={`text-[11px] font-semibold tabular-nums ${
                    isActive ? 'text-white/85' : 'text-[var(--dm-ink-soft)]'
                  }`}
                >
                  {hasEval
                    ? `${evalResults[part.id].scorePercent}%`
                    : `${words}/${part.targetWords}`}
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
            {copy.allTasks}
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {visibleParts.map((part) => {
          const draft = drafts[part.id] ?? '';
          const wordCount = countWords(draft);
          const metTarget = wordCount >= Math.max(20, Math.round(part.targetWords * 0.85));
          const isSampleShown = Boolean(sampleVisible[part.id]);
          const isLoading = Boolean(evalLoading[part.id]);
          const evalError = evalErrors[part.id] ?? '';
          const evalResult = evalResults[part.id];
          const criteriaChecks = checkedCriteria[part.id] ?? [];

          return (
            <section
              key={part.id}
              className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] p-4 sm:p-6 space-y-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--dm-line)] pb-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h4 className="font-display text-xl font-extrabold text-[var(--dm-ink)]">
                      {part.partTitle}
                    </h4>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--dm-ink-soft)]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{part.durationLabel}</span>
                    </span>
                    <span className="text-xs font-semibold text-[var(--dm-ink-soft)]">
                      {`· ${part.formatLabel} · ${part.wordTargetLabel}`}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-3 text-sm leading-relaxed text-[var(--dm-ink)]">
                    <div className="space-y-1 italic">
                      {part.situationLines.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>

                    {part.bulletPoints && part.bulletPoints.length > 0 && (
                      <ul className="space-y-1.5 pl-4 list-disc font-medium">
                        {part.bulletPoints.map((bp, i) => (
                          <li key={i}>{bp}</li>
                        ))}
                      </ul>
                    )}

                    {part.guestbookQuote && (
                      <div className="rounded-lg border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] overflow-hidden text-xs sm:text-sm">
                        <div className="border-b border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-1.5 font-mono text-xs text-[var(--dm-ink-soft)]">
                          {part.guestbookQuote.siteUrl}
                        </div>
                        <div className="border-b border-[var(--dm-line)] px-3 py-1.5 flex items-center justify-between gap-2 bg-[var(--dm-surface-soft)] font-bold text-[var(--dm-ink)]">
                          <span>{part.guestbookQuote.boardTitle}</span>
                          <span className="text-xs font-normal text-[var(--dm-ink-soft)] tabular-nums">
                            {part.guestbookQuote.timestamp}
                          </span>
                        </div>
                        <div className="p-3 space-y-1 bg-[var(--dm-paper)]">
                          <div className="font-bold text-[var(--dm-oxblood)]">
                            {part.guestbookQuote.author}
                          </div>
                          <p className="text-[var(--dm-ink)] leading-relaxed">
                            {part.guestbookQuote.text}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="space-y-1 pt-1 border-t border-[var(--dm-line)] font-semibold">
                      {part.closingInstructions.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-[var(--dm-oxblood)]">
                      {copy.criteriaHeading}
                    </div>
                    <div className="space-y-2">
                      {part.criteria.map((criterion, idx) => {
                        const checked = Boolean(criteriaChecks[idx]);
                        return (
                          <label
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--dm-ink)] cursor-pointer select-none"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                toggleCriterion(part.id, idx, part.criteria.length)
                              }
                              className="mt-0.5 h-4 w-4 rounded border-[var(--dm-line)] accent-[var(--dm-oxblood)] cursor-pointer"
                            />
                            <span className={checked ? 'line-through opacity-75' : ''}>
                              {criterion}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-sm font-bold text-[var(--dm-ink)]">
                        <PenLine className="h-4 w-4 text-[var(--dm-oxblood)]" aria-hidden="true" />
                        <span>{copy.draftHeading}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-semibold tabular-nums">
                        <span
                          className={
                            metTarget ? 'text-emerald-700 font-bold' : 'text-[var(--dm-ink-soft)]'
                          }
                        >
                          {wordCount} / ~{part.targetWords} {copy.wordsUnit}
                        </span>
                        <span aria-hidden="true" className="text-[var(--dm-ink-soft)]">
                          ·
                        </span>
                        <span className={metTarget ? 'text-emerald-700' : 'text-[var(--dm-ink-soft)]'}>
                          {metTarget ? copy.targetReached : copy.keepWriting}
                        </span>
                      </div>
                    </div>

                    <textarea
                      value={draft}
                      onChange={(e) => updateDraft(part.id, e.target.value)}
                      rows={part.targetWords <= 50 ? 6 : 10}
                      placeholder={copy.draftPlaceholder(part.wordTargetLabel)}
                      aria-label={`${part.partTitle} ${copy.draftHeading}`}
                      className="w-full rounded-lg border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] px-3.5 py-3 text-sm sm:text-[15px] leading-relaxed text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={isLoading}
                          onClick={() => void handleEvaluatePart(part)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--dm-oxblood)] px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[var(--dm-oxblood-dark)] disabled:opacity-60 cursor-pointer whitespace-nowrap"
                        >
                          {isLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          ) : (
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          )}
                          <span>{isLoading ? copy.evaluatingBtn : copy.evaluateBtn}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setSampleVisible((prev) => ({ ...prev, [part.id]: !prev[part.id] }))
                          }
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] px-3 py-2 text-xs sm:text-sm font-semibold text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)] cursor-pointer whitespace-nowrap"
                        >
                          {isSampleShown ? (
                            <EyeOff className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Eye className="h-4 w-4" aria-hidden="true" />
                          )}
                          <span>{isSampleShown ? copy.hideSample : copy.showSample}</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => resetPartDraft(part.id)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-xs font-semibold text-[var(--dm-ink-soft)] hover:text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)] cursor-pointer whitespace-nowrap"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.resetDraft}</span>
                      </button>
                    </div>

                    {evalError && (
                      <div className="rounded-lg border border-red-600/30 bg-red-50 px-3 py-2 text-xs sm:text-sm font-semibold text-red-700">
                        {evalError}
                      </div>
                    )}
                  </div>

                  {evalResult && (
                    <div className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-3 text-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--dm-line)] pb-2.5">
                        <span className="font-display text-base font-extrabold text-[var(--dm-ink)]">
                          {copy.evalScoreLabel}
                        </span>
                        <span className="font-display text-lg font-extrabold text-[var(--dm-oxblood)] tabular-nums">
                          {evalResult.scorePercent}%
                        </span>
                      </div>
                      <p className="text-[var(--dm-ink)] leading-relaxed">{evalResult.summary}</p>
                      {evalResult.strengths.length > 0 && (
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
                            {copy.strengthsLabel}
                          </div>
                          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[var(--dm-ink)]">
                            {evalResult.strengths.map((s, idx) => (
                              <li key={idx}>{s}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {evalResult.improvements.length > 0 && (
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider text-[var(--dm-oxblood)] mb-1">
                            {copy.improvementsLabel}
                          </div>
                          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[var(--dm-ink)]">
                            {evalResult.improvements.map((imp, idx) => (
                              <li key={idx}>{imp}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div className="border-t border-[var(--dm-line)] pt-3">
                        <div className="text-xs font-bold uppercase tracking-wider text-[var(--dm-ink-soft)] mb-1.5">
                          {copy.correctedLabel}
                        </div>
                        <p className="whitespace-pre-line rounded-lg border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] p-3 text-xs sm:text-sm leading-relaxed text-[var(--dm-ink)]">
                          {evalResult.correctedText}
                        </p>
                      </div>
                    </div>
                  )}

                  {isSampleShown && (
                    <div className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-[var(--dm-oxblood)]">
                        {copy.sampleHeading}
                      </div>
                      <p className="whitespace-pre-line text-xs sm:text-sm leading-relaxed text-[var(--dm-ink)]">
                        {part.sampleAnswer}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

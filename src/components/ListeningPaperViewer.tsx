import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, Headphones, RotateCcw, XCircle } from 'lucide-react';
import type {
  ListeningExamPaper,
  ListeningExamPart,
  ListeningQuestion,
} from '../data/examPastPapers';
import type { AppLang } from '../lib/progressStore';
import { AudioPlayer } from './AudioPlayer';

interface ListeningPaperViewerProps {
  paper: ListeningExamPaper;
  paperKey: string;
  lang: AppLang;
}

const VIEWER_COPY: Record<
  AppLang,
  {
    allParts: string;
    answered: string;
    scoreLabel: string;
    checkPart: string;
    checkAll: string;
    resetPart: string;
    resetAll: string;
    exampleTag: string;
    solutionLabel: string;
    downloadLabel: string;
    audioTrackHeading: (partTitle: string) => string;
  }
> = {
  en: {
    allParts: 'All parts',
    answered: 'answered',
    scoreLabel: 'Score',
    checkPart: 'Check part',
    checkAll: 'Check all answers',
    resetPart: 'Reset part',
    resetAll: 'Reset all',
    exampleTag: 'Beispiel',
    solutionLabel: 'Answer',
    downloadLabel: 'Download',
    audioTrackHeading: (partTitle) => `Audio Track · ${partTitle}`,
  },
  fr: {
    allParts: 'Toutes les parties',
    answered: 'répondu(es)',
    scoreLabel: 'Score',
    checkPart: 'Vérifier cette partie',
    checkAll: 'Tout vérifier',
    resetPart: 'Réinitialiser la partie',
    resetAll: 'Tout réinitialiser',
    exampleTag: 'Beispiel',
    solutionLabel: 'Réponse',
    downloadLabel: 'Télécharger',
    audioTrackHeading: (partTitle) => `Piste audio · ${partTitle}`,
  },
  de: {
    allParts: 'Alle Teile',
    answered: 'beantwortet',
    scoreLabel: 'Ergebnis',
    checkPart: 'Teil prüfen',
    checkAll: 'Alle prüfen',
    resetPart: 'Teil zurücksetzen',
    resetAll: 'Alles zurücksetzen',
    exampleTag: 'Beispiel',
    solutionLabel: 'Lösung',
    downloadLabel: 'Herunterladen',
    audioTrackHeading: (partTitle) => `Hörtext · ${partTitle}`,
  },
};

function getPartQuestions(part: ListeningExamPart): ListeningQuestion[] {
  const fromGroups = part.groups ? part.groups.flatMap((g) => g.questions) : [];
  const direct = part.questions ?? [];
  return [...fromGroups, ...direct];
}

export function ListeningPaperViewer({ paper, paperKey, lang }: ListeningPaperViewerProps) {
  const copy = VIEWER_COPY[lang];
  const [activeTab, setActiveTab] = useState<string>(paper.parts[0]?.id ?? 'all');
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checkedParts, setCheckedParts] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveTab(paper.parts[0]?.id ?? 'all');
    setAnswers({});
    setCheckedParts({});
  }, [paperKey, paper]);

  const allQuestions = useMemo(
    () => paper.parts.flatMap((part) => getPartQuestions(part)),
    [paper],
  );

  const totalQuestions = allQuestions.length;
  const totalAnswered = allQuestions.filter((q) => Boolean(answers[q.num])).length;
  const allPartsChecked =
    paper.parts.length > 0 && paper.parts.every((part) => Boolean(checkedParts[part.id]));
  const totalCorrect = allQuestions.filter(
    (q) => answers[q.num] && answers[q.num] === q.correctKey,
  ).length;

  const selectAnswer = (partId: string, qNum: number, key: string) => {
    if (checkedParts[partId]) return;
    setAnswers((prev) => ({ ...prev, [qNum]: key }));
  };

  const checkPart = (partId: string) => {
    setCheckedParts((prev) => ({ ...prev, [partId]: true }));
  };

  const resetPart = (part: ListeningExamPart) => {
    const qNums = new Set(getPartQuestions(part).map((q) => q.num));
    setAnswers((prev) => {
      const next: Record<number, string> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (!qNums.has(Number(k))) next[Number(k)] = v;
      }
      return next;
    });
    setCheckedParts((prev) => ({ ...prev, [part.id]: false }));
  };

  const checkAll = () => {
    const next: Record<string, boolean> = {};
    for (const part of paper.parts) next[part.id] = true;
    setCheckedParts(next);
  };

  const resetAll = () => {
    setAnswers({});
    setCheckedParts({});
  };

  const visibleParts =
    activeTab === 'all' ? paper.parts : paper.parts.filter((part) => part.id === activeTab);

  const renderQuestionRow = (partId: string, q: ListeningQuestion, isChecked: boolean) => {
    const userAns = answers[q.num];
    const isCorrect = isChecked && userAns === q.correctKey;
    const isWrong = isChecked && userAns !== q.correctKey;

    return (
      <div
        key={q.num}
        className={`rounded-lg border p-3.5 transition-colors ${
          isCorrect
            ? 'border-emerald-600/50 bg-emerald-50/70'
            : isWrong
              ? 'border-red-600/50 bg-red-50/70'
              : 'border-[var(--dm-line)] bg-[var(--dm-paper)]'
        }`}
      >
        {q.kind === 'binary' ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-sm font-medium text-[var(--dm-ink)] leading-snug">
              <span className="font-bold text-[var(--dm-oxblood)] mr-2">{q.num}</span>
              <span>{q.prompt}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {q.options.map((opt) => {
                const selected = userAns === opt.key;
                const isSol = isChecked && q.correctKey === opt.key;
                let btnClass =
                  'border-[var(--dm-line)] bg-[var(--dm-surface-soft)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]';
                if (isChecked) {
                  if (isSol) {
                    btnClass = 'border-emerald-700 bg-emerald-700 text-white';
                  } else if (selected) {
                    btnClass = 'border-red-700 bg-red-700 text-white';
                  }
                } else if (selected) {
                  btnClass = 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white';
                }
                return (
                  <button
                    key={opt.key}
                    type="button"
                    disabled={isChecked}
                    onClick={() => selectAnswer(partId, q.num, opt.key)}
                    className={`min-h-[38px] min-w-[74px] rounded-md border px-3 py-1.5 text-xs sm:text-sm font-bold transition-colors ${
                      isChecked ? 'cursor-default' : 'cursor-pointer'
                    } ${btnClass}`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="text-sm font-bold text-[var(--dm-ink)] leading-snug">
                <span className="text-[var(--dm-oxblood)] mr-2">{q.num}</span>
                <span>{q.prompt}</span>
              </div>
              {isChecked &&
                (isCorrect ? (
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
              {q.options.map((opt) => {
                const selected = userAns === opt.key;
                const isSol = isChecked && q.correctKey === opt.key;
                let optClass =
                  'border-[var(--dm-line)] bg-[var(--dm-surface-soft)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]';
                if (isChecked) {
                  if (isSol) {
                    optClass = 'border-emerald-700 bg-emerald-700 text-white font-semibold';
                  } else if (selected) {
                    optClass = 'border-red-700 bg-red-700 text-white font-semibold';
                  }
                } else if (selected) {
                  optClass = 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white font-semibold';
                }
                return (
                  <button
                    key={opt.key}
                    type="button"
                    disabled={isChecked}
                    onClick={() => selectAnswer(partId, q.num, opt.key)}
                    className={`min-h-[38px] w-full rounded-md border px-3 py-2 text-left text-xs sm:text-sm transition-colors ${
                      isChecked ? 'cursor-default' : 'cursor-pointer'
                    } ${optClass}`}
                  >
                    <span className="font-bold mr-2">{opt.key})</span>
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-[var(--dm-ink)]">
              {paper.paperTitle}
            </h3>
            <p className="mt-0.5 text-xs sm:text-sm text-[var(--dm-ink-soft)]">
              <span>{`${totalAnswered} / ${totalQuestions} ${copy.answered}`}</span>
              {allPartsChecked && (
                <span className="ml-2 font-bold text-[var(--dm-oxblood)]">
                  {`· ${copy.scoreLabel}: ${totalCorrect} / ${totalQuestions}`}
                </span>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={checkAll}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--dm-oxblood)] px-3.5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[var(--dm-oxblood-dark)] cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>{copy.checkAll}</span>
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-xs sm:text-sm font-semibold text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{copy.resetAll}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label={paper.paperTitle}>
          {paper.parts.map((part) => {
            const pQuestions = getPartQuestions(part);
            const pAnswered = pQuestions.filter((q) => Boolean(answers[q.num])).length;
            const pChecked = Boolean(checkedParts[part.id]);
            const pCorrect = pQuestions.filter((q) => answers[q.num] === q.correctKey).length;
            const isActive = activeTab === part.id;

            return (
              <button
                key={part.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(part.id)}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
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
                  {pChecked ? `${pCorrect}/${pQuestions.length}` : `${pAnswered}/${pQuestions.length}`}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            onClick={() => setActiveTab('all')}
            className={`inline-flex min-h-[38px] items-center rounded-lg border px-3 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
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
          const partQuestions = getPartQuestions(part);
          const isChecked = Boolean(checkedParts[part.id]);
          const partCorrect = partQuestions.filter((q) => answers[q.num] === q.correctKey).length;

          return (
            <section
              key={part.id}
              className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] p-4 sm:p-6 space-y-5"
            >
              {/* Teil Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--dm-line)] pb-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <h4 className="font-display text-xl font-extrabold text-[var(--dm-ink)]">
                      {part.partTitle}
                    </h4>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--dm-ink-soft)]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{part.durationLabel}</span>
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[var(--dm-ink)] leading-relaxed">
                    {part.instruction}
                  </p>
                  {part.contextLine && (
                    <p className="text-sm text-[var(--dm-ink-soft)] leading-relaxed">
                      {part.contextLine}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {isChecked && (
                    <span className="text-xs sm:text-sm font-extrabold text-[var(--dm-oxblood)] mr-1">
                      {partCorrect} / {partQuestions.length}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => checkPart(part.id)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[var(--dm-oxblood)] px-3 py-1.5 text-xs font-bold text-white hover:bg-[var(--dm-oxblood-dark)] cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.checkPart}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => resetPart(part)}
                    aria-label={`${copy.resetPart} ${part.partTitle}`}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-1.5 text-xs font-semibold text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* AUDIO ON TOP FOR EACH TEIL */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--dm-oxblood)]">
                  <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.audioTrackHeading(part.partTitle)}</span>
                </div>
                <AudioPlayer
                  key={`${paperKey}-${part.id}-${part.audioUrl ?? paper.audioUrl}`}
                  src={part.audioUrl ?? paper.audioUrl}
                  title={`${paper.audioTitle} — ${part.partTitle}`}
                  subtitle={part.durationLabel}
                  startTime={part.startSeconds}
                  endTime={part.endSeconds}
                  downloadUrl={part.audioUrl ?? paper.audioUrl}
                  downloadLabel={copy.downloadLabel}
                />
              </div>

              {/* QUESTIONS BELOW FOR EACH TEIL */}
              {part.kind === 'paired' && part.groups && (
                <div className="space-y-4">
                  {part.groups.map((grp, gIdx) => (
                    <div
                      key={`${paperKey}-${part.id}-grp-${gIdx}`}
                      className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-paper)]/60 p-3.5 sm:p-4 space-y-2.5"
                    >
                      {grp.groupTitle && (
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-extrabold text-[var(--dm-oxblood)]">
                            {grp.groupTitle}
                          </span>
                          {grp.isExample && (
                            <span className="rounded-md bg-[var(--dm-gold-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--dm-oxblood)]">
                              {copy.exampleTag}
                            </span>
                          )}
                        </div>
                      )}

                      {grp.exampleItems &&
                        grp.exampleItems.map((ex) => (
                          <div
                            key={ex.numLabel}
                            className="rounded-lg border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3 space-y-2"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="text-sm font-semibold text-[var(--dm-ink)]">
                                <span className="font-bold text-[var(--dm-oxblood)] mr-2">
                                  {ex.numLabel}
                                </span>
                                <span>{ex.prompt}</span>
                              </div>
                              <span className="rounded-md bg-[var(--dm-oxblood)] px-2.5 py-0.5 text-xs font-bold text-white">
                                {ex.answerKey}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {ex.options.map((opt) => {
                                const isAns = opt.key === ex.answerKey;
                                return (
                                  <span
                                    key={opt.key}
                                    className={`rounded-md border px-2.5 py-1 text-xs ${
                                      isAns
                                        ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)]/10 font-bold text-[var(--dm-oxblood)]'
                                        : 'border-[var(--dm-line)] bg-[var(--dm-surface-soft)] text-[var(--dm-ink-soft)]'
                                    }`}
                                  >
                                    {`${opt.key.length === 1 ? `${opt.key}) ` : ''}${opt.label}`}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        ))}

                      {grp.questions.map((q) => renderQuestionRow(part.id, q, isChecked))}
                    </div>
                  ))}
                </div>
              )}

              {part.kind === 'speaker' && part.questions && (
                <div className="space-y-3">
                  {part.speakerColumns && (
                    <div className="rounded-lg border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3.5 py-2.5 flex flex-wrap items-center gap-3 text-xs font-semibold text-[var(--dm-ink)]">
                      {part.speakerColumns.map((col) => (
                        <span key={col.key} className="inline-flex items-center gap-1.5">
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[var(--dm-oxblood)] text-[11px] font-bold text-white">
                            {col.key}
                          </span>
                          <span>{col.label}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  {part.example && (
                    <div className="rounded-lg border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3.5 flex flex-wrap items-center justify-between gap-2">
                      <div className="text-sm font-semibold text-[var(--dm-ink)]">
                        <span className="font-bold text-[var(--dm-oxblood)] mr-2">
                          {`${copy.exampleTag} ${part.example.numLabel}:`}
                        </span>
                        <span>{part.example.prompt}</span>
                      </div>
                      <span className="rounded-md bg-[var(--dm-oxblood)] px-2.5 py-1 text-xs font-bold text-white">
                        {`${part.example.answerKey} (${
                          part.speakerColumns?.find((c) => c.key === part.example!.answerKey)?.label ??
                          part.example.answerKey
                        })`}
                      </span>
                    </div>
                  )}

                  <div className="space-y-2.5">
                    {part.questions.map((q) => renderQuestionRow(part.id, q, isChecked))}
                  </div>
                </div>
              )}

              {(part.kind === 'mcq' || part.kind === 'binary') && part.questions && (
                <div className="space-y-2.5">
                  {part.questions.map((q) => renderQuestionRow(part.id, q, isChecked))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

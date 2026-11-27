import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, RotateCcw, XCircle } from 'lucide-react';
import type {
  ReadingAdItem,
  ReadingChoiceQuestion,
  ReadingExamPaper,
  ReadingExamPart,
  ReadingPassageBlock,
} from '../data/examPastPapers';
import type { AppLang } from '../lib/progressStore';

interface ReadingPaperViewerProps {
  paper: ReadingExamPaper;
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
    exampleUsedTag: string;
    solutionLabel: string;
    chooseAdLabel: string;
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
    exampleUsedTag: 'Example',
    solutionLabel: 'Answer',
    chooseAdLabel: 'Ad',
  },
  fr: {
    allParts: 'Toutes les parties',
    answered: 'répondu(es)',
    scoreLabel: 'Score',
    checkPart: 'Vérifier cette partie',
    checkAll: 'Tout vérifier',
    resetPart: 'Réinitialiser la partie',
    resetAll: 'Tout réinitialiser',
    exampleUsedTag: 'Exemple',
    solutionLabel: 'Réponse',
    chooseAdLabel: 'Annonce',
  },
  de: {
    allParts: 'Alle Teile',
    answered: 'beantwortet',
    scoreLabel: 'Ergebnis',
    checkPart: 'Teil prüfen',
    checkAll: 'Alle prüfen',
    resetPart: 'Teil zurücksetzen',
    resetAll: 'Alles zurücksetzen',
    exampleUsedTag: 'Beispiel',
    solutionLabel: 'Lösung',
    chooseAdLabel: 'Anzeige',
  },
};

function getPartQuestions(part: ReadingExamPart): ReadingChoiceQuestion[] {
  const fromSections = part.sections ? part.sections.flatMap((s) => s.questions) : [];
  const direct = part.questions ?? [];
  return [...fromSections, ...direct];
}

function PassageCard({ passage }: { passage: ReadingPassageBlock }) {
  return (
    <article className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 sm:p-5 space-y-3">
      {(passage.title || passage.subtitle || passage.meta) && (
        <header className="border-b border-[var(--dm-line)] pb-3 space-y-1">
          {passage.meta && (
            <div className="text-xs font-semibold text-[var(--dm-ink-soft)]">{passage.meta}</div>
          )}
          {passage.title && (
            <h4 className="font-display text-lg sm:text-xl font-extrabold text-[var(--dm-ink)] leading-snug">
              {passage.title}
            </h4>
          )}
          {passage.subtitle && (
            <p className="text-sm font-medium text-[var(--dm-ink-soft)] leading-relaxed">
              {passage.subtitle}
            </p>
          )}
        </header>
      )}

      <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[var(--dm-ink)]">
        {passage.paragraphs.map((p, idx) => (
          <p key={idx} className="whitespace-pre-line">
            {p.lead && (
              <span className="font-bold text-[var(--dm-oxblood)] mr-2">{p.lead}</span>
            )}
            <span>{p.text}</span>
          </p>
        ))}
      </div>

      {passage.footerNote && (
        <footer className="border-t border-[var(--dm-line)] pt-2.5 text-xs italic text-[var(--dm-ink-soft)]">
          {passage.footerNote}
        </footer>
      )}
    </article>
  );
}

function AdCard({ ad, exampleTag }: { ad: ReadingAdItem; exampleTag: string }) {
  return (
    <article
      className={`rounded-xl border p-4 space-y-2 ${
        ad.isExampleUsed
          ? 'border-[var(--dm-line)] bg-[var(--dm-surface-soft)] opacity-75'
          : 'border-[var(--dm-line)] bg-[var(--dm-paper)]'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-baseline gap-2.5 min-w-0">
          <span
            className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-display text-sm font-extrabold uppercase ${
              ad.isExampleUsed
                ? 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink-soft)] line-through'
                : 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white'
            }`}
          >
            {ad.letter}
          </span>
          <h5
            className={`font-display text-sm sm:text-base font-bold text-[var(--dm-ink)] leading-snug ${
              ad.isExampleUsed ? 'line-through' : ''
            }`}
          >
            {ad.title}
          </h5>
        </div>
        {ad.isExampleUsed && (
          <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-[var(--dm-oxblood)]">
            {exampleTag}
          </span>
        )}
      </div>

      <div className="space-y-1 text-xs sm:text-sm leading-relaxed text-[var(--dm-ink)] pl-9">
        {ad.lines.map((line, idx) => (
          <p key={idx}>{line}</p>
        ))}
        {ad.contact && (
          <p className="pt-1 font-semibold text-[var(--dm-ink-soft)] break-all">{ad.contact}</p>
        )}
      </div>
    </article>
  );
}

export function ReadingPaperViewer({ paper, paperKey, lang }: ReadingPaperViewerProps) {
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

  const resetPart = (part: ReadingExamPart) => {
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

              {part.kind !== 'matching' && part.sections && (
                <div className="space-y-6">
                  {part.sections.map((sec, secIdx) => {
                    const passageNode = sec.passage ? <PassageCard passage={sec.passage} /> : null;
                    const questionsNode = (
                      <div className="space-y-2.5">
                        {sec.example && (
                          <div className="rounded-lg border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3.5 space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="text-sm font-semibold text-[var(--dm-ink)]">
                                <span className="font-bold text-[var(--dm-oxblood)] mr-2">
                                  {`${sec.example.numLabel}:`}
                                </span>
                                <span>{sec.example.prompt}</span>
                              </div>
                              {!sec.example.options && (
                                <span className="rounded-md border border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] px-2.5 py-1 text-xs font-bold text-white">
                                  {sec.example.answerLabel}
                                </span>
                              )}
                            </div>
                            {sec.example.options && (
                              <div className="space-y-1.5 pl-1">
                                {sec.example.options.map((opt) => {
                                  const isExampleAnswer = sec.example!.answerLabel.startsWith(`${opt.key})`);
                                  return (
                                    <div
                                      key={opt.key}
                                      className={`rounded-md border px-3 py-1.5 text-xs sm:text-sm ${
                                        isExampleAnswer
                                          ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)]/10 font-bold text-[var(--dm-oxblood)]'
                                          : 'border-[var(--dm-line)] bg-[var(--dm-surface-soft)] text-[var(--dm-ink-soft)]'
                                      }`}
                                    >
                                      <span className="font-bold mr-1.5">{`${opt.key})`}</span>
                                      <span>{opt.label}</span>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        )}

                        {sec.questions.map((q) => {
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
                              {part.kind === 'binary' ? (
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                  <div className="text-sm font-medium text-[var(--dm-ink)] leading-snug">
                                    <span className="font-bold text-[var(--dm-oxblood)] mr-2">
                                      {q.num}
                                    </span>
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
                                        btnClass =
                                          'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white';
                                      }
                                      return (
                                        <button
                                          key={opt.key}
                                          type="button"
                                          disabled={isChecked}
                                          onClick={() => selectAnswer(part.id, q.num, opt.key)}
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
                                      <span className="text-[var(--dm-oxblood)] mr-2">{`${q.num}.`}</span>
                                      <span>{q.prompt}</span>
                                    </div>
                                    {isChecked &&
                                      (isCorrect ? (
                                        <CheckCircle2
                                          className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5"
                                          aria-hidden="true"
                                        />
                                      ) : (
                                        <XCircle
                                          className="h-4 w-4 shrink-0 text-red-700 mt-0.5"
                                          aria-hidden="true"
                                        />
                                      ))}
                                  </div>

                                  <div className="grid grid-cols-1 gap-1.5">
                                    {q.options.map((opt) => {
                                      const selected = userAns === opt.key;
                                      const isSol = isChecked && q.correctKey === opt.key;
                                      let optClass =
                                        'border-[var(--dm-line)] bg-[var(--dm-surface-soft)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]';
                                      if (isChecked) {
                                        if (isSol) {
                                          optClass =
                                            'border-emerald-700 bg-emerald-700 text-white font-semibold';
                                        } else if (selected) {
                                          optClass =
                                            'border-red-700 bg-red-700 text-white font-semibold';
                                        }
                                      } else if (selected) {
                                        optClass =
                                          'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white font-semibold';
                                      }
                                      return (
                                        <button
                                          key={opt.key}
                                          type="button"
                                          disabled={isChecked}
                                          onClick={() => selectAnswer(part.id, q.num, opt.key)}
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
                        })}
                      </div>
                    );

                    const orderedFirst = sec.passageFirst !== false;
                    return (
                      <div key={`${paperKey}-${part.id}-sec-${secIdx}`} className="space-y-4">
                        {orderedFirst ? (
                          <>
                            {passageNode}
                            {questionsNode}
                          </>
                        ) : (
                          <>
                            {questionsNode}
                            {passageNode}
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {part.kind === 'matching' && (
                <div className="space-y-6">
                  <div className="space-y-2.5">
                    {part.example && (
                      <div className="rounded-lg border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3.5 flex flex-wrap items-center justify-between gap-2">
                        <div className="text-sm font-semibold text-[var(--dm-ink)]">
                          <span className="font-bold text-[var(--dm-oxblood)] mr-2">
                            {`${part.example.numLabel}:`}
                          </span>
                          <span>{part.example.prompt}</span>
                        </div>
                        <span className="rounded-md border border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] px-2.5 py-1 text-xs font-bold text-white">
                          {part.example.answerLabel}
                        </span>
                      </div>
                    )}

                    {(part.questions ?? []).map((q) => {
                      const userAns = answers[q.num];
                      const isCorrect = isChecked && userAns === q.correctKey;
                      const isWrong = isChecked && userAns !== q.correctKey;

                      return (
                        <div
                          key={q.num}
                          className={`rounded-lg border p-3.5 space-y-2.5 transition-colors ${
                            isCorrect
                              ? 'border-emerald-600/50 bg-emerald-50/70'
                              : isWrong
                                ? 'border-red-600/50 bg-red-50/70'
                                : 'border-[var(--dm-line)] bg-[var(--dm-paper)]'
                          }`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="text-sm font-medium text-[var(--dm-ink)] leading-snug">
                              <span className="font-bold text-[var(--dm-oxblood)] mr-2">
                                {q.num}
                              </span>
                              <span>{q.prompt}</span>
                            </div>
                            {isChecked && (
                              <span
                                className={`text-xs font-bold shrink-0 ${
                                  isCorrect ? 'text-emerald-700' : 'text-red-700'
                                }`}
                              >
                                {copy.solutionLabel}: {q.correctKey}
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-xs font-semibold text-[var(--dm-ink-soft)] mr-1">
                              {copy.chooseAdLabel}:
                            </span>
                            {(part.matchingOptions ?? []).map((optKey) => {
                              const selected = userAns === optKey;
                              const isSol = isChecked && q.correctKey === optKey;
                              let btnClass =
                                'border-[var(--dm-line)] bg-[var(--dm-surface-soft)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]';
                              if (isChecked) {
                                if (isSol) {
                                  btnClass = 'border-emerald-700 bg-emerald-700 text-white';
                                } else if (selected) {
                                  btnClass = 'border-red-700 bg-red-700 text-white';
                                }
                              } else if (selected) {
                                btnClass =
                                  'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white';
                              }
                              return (
                                <button
                                  key={optKey}
                                  type="button"
                                  disabled={isChecked}
                                  onClick={() => selectAnswer(part.id, q.num, optKey)}
                                  className={`h-8 min-w-[34px] rounded-md border px-2 text-xs font-bold transition-colors ${
                                    isChecked ? 'cursor-default' : 'cursor-pointer'
                                  } ${btnClass}`}
                                >
                                  {optKey}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {part.ads && part.ads.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {part.ads.map((ad) => (
                        <AdCard key={ad.letter} ad={ad} exampleTag={copy.exampleUsedTag} />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

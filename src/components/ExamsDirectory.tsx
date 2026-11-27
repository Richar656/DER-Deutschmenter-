import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Headphones,
  Mic,
  PenLine,
} from 'lucide-react';
import {
  type CefrLevel,
  CEFR_LEVEL_ORDER,
  EXAM_BOARD_ORDER,
  EXAM_BOARDS,
  EXAM_LEVEL_NAMES,
  EXAM_MODULE_ORDER,
  type ExamBoardId,
  type ExamModuleAssets,
  type ExamModuleAudio,
  type ExamModuleId,
  type ExamModulePdf,
  type ListeningExamPaper,
  type ReadingExamPaper,
  type SpeakingExamPaper,
  type WritingExamPaper,
  getExamPaperEntry,
} from '../data/examPastPapers';
import {
  type ExamLessonModuleRecord,
  subscribePublishedExamLessonModules,
} from '../lib/firestoreSync';
import { type AppLang, getAppLang, subscribeLangUpdates } from '../lib/progressStore';
import { AudioPlayer } from './AudioPlayer';
import { ListeningPaperViewer } from './ListeningPaperViewer';
import { ReadingPaperViewer } from './ReadingPaperViewer';
import { SpeakingPaperViewer } from './SpeakingPaperViewer';
import { WritingPaperViewer } from './WritingPaperViewer';

function getReadingPapers(assets: Pick<ExamModuleAssets, 'readingPaper' | 'readingPapers'>): ReadingExamPaper[] {
  if (assets.readingPapers && assets.readingPapers.length > 0) return assets.readingPapers;
  return assets.readingPaper ? [assets.readingPaper] : [];
}

function getListeningPapers(
  assets: Pick<ExamModuleAssets, 'listeningPaper' | 'listeningPapers'>,
): ListeningExamPaper[] {
  if (assets.listeningPapers && assets.listeningPapers.length > 0) return assets.listeningPapers;
  return assets.listeningPaper ? [assets.listeningPaper] : [];
}

function getWritingPapers(assets: Pick<ExamModuleAssets, 'writingPaper' | 'writingPapers'>): WritingExamPaper[] {
  if (assets.writingPapers && assets.writingPapers.length > 0) return assets.writingPapers;
  return assets.writingPaper ? [assets.writingPaper] : [];
}

function getSpeakingPapers(
  assets: Pick<ExamModuleAssets, 'speakingPaper' | 'speakingPapers'>,
): SpeakingExamPaper[] {
  if (assets.speakingPapers && assets.speakingPapers.length > 0) return assets.speakingPapers;
  return assets.speakingPaper ? [assets.speakingPaper] : [];
}

function countReadingPaperQuestions(paper?: ReadingExamPaper): number {
  if (!paper) return 0;
  return paper.parts.reduce((sum, part) => {
    const secCount = part.sections
      ? part.sections.reduce((s, sec) => s + sec.questions.length, 0)
      : 0;
    const directCount = part.questions ? part.questions.length : 0;
    return sum + secCount + directCount;
  }, 0);
}

function countListeningPaperQuestions(paper?: ListeningExamPaper): number {
  if (!paper) return 0;
  return paper.parts.reduce((sum, part) => {
    const grpCount = part.groups
      ? part.groups.reduce((s, grp) => s + grp.questions.length, 0)
      : 0;
    const directCount = part.questions ? part.questions.length : 0;
    return sum + grpCount + directCount;
  }, 0);
}

function countWritingPaperTasks(paper?: WritingExamPaper): number {
  if (!paper) return 0;
  return paper.parts.length;
}

function countSpeakingPaperParts(paper?: SpeakingExamPaper): number {
  if (!paper) return 0;
  return paper.parts.length;
}

const MODULE_META: Record<
  ExamModuleId,
  {
    order: number;
    german: string;
    label: Record<AppLang, string>;
    telcReadingLabel?: Record<AppLang, string>;
  }
> = {
  lesen: {
    order: 1,
    german: 'Lesen',
    label: { en: 'Reading', fr: 'Lecture', de: 'Lesen' },
    telcReadingLabel: {
      en: 'Reading & Grammar',
      fr: 'Lecture & Sprachbausteine',
      de: 'Lesen & Sprachbausteine',
    },
  },
  hoeren: {
    order: 2,
    german: 'Hören',
    label: { en: 'Listening', fr: 'Écoute', de: 'Hören' },
  },
  schreiben: {
    order: 3,
    german: 'Schreiben',
    label: { en: 'Writing', fr: 'Écriture', de: 'Schreiben' },
  },
  sprechen: {
    order: 4,
    german: 'Sprechen',
    label: { en: 'Speaking', fr: 'Expression orale', de: 'Sprechen' },
  },
};

const UI_COPY: Record<
  AppLang,
  {
    kicker: string;
    heading: string;
    subheading: string;
    chooseBoardPrompt: string;
    chooseLevelPrompt: (boardName: string) => string;
    modulesHeading: (boardName: string, level: CefrLevel) => string;
    pdfFilesHeading: string;
    audioFilesHeading: string;
    openPdf: string;
    downloadFile: string;
    speedLabel: string;
    emptyModuleMessage: string;
    questionsUnit: string;
    tasksUnit: string;
    paperSetLabel: string;
    paperSetPrefix: string;
  }
> = {
  en: {
    kicker: 'EXAMS · GOETHE · TELC · ÖSD',
    heading: 'Exams',
    subheading: 'Select an exam board to view A1–C1 levels and their four modules.',
    chooseBoardPrompt: 'Select an exam board:',
    chooseLevelPrompt: (b) => `${b} · Choose a level (A1–C1):`,
    modulesHeading: (b, lv) => `${b} ${lv} · Modules`,
    pdfFilesHeading: 'Exam PDFs',
    audioFilesHeading: 'Audio Tracks (MP3)',
    openPdf: 'Open PDF',
    downloadFile: 'Download',
    speedLabel: 'Speed:',
    emptyModuleMessage: 'This module is currently empty. Exam PDFs and MP3 files added for this section will appear here.',
    questionsUnit: 'Questions',
    tasksUnit: 'Tasks',
    paperSetLabel: 'Exam Paper Set',
    paperSetPrefix: 'Set',
  },
  fr: {
    kicker: 'EXAMENS · GOETHE · TELC · ÖSD',
    heading: 'Examens',
    subheading: 'Sélectionnez un organisme pour afficher les niveaux A1–C1 et leurs quatre modules.',
    chooseBoardPrompt: 'Choisir un organisme :',
    chooseLevelPrompt: (b) => `${b} · Choisir un niveau (A1–C1) :`,
    modulesHeading: (b, lv) => `${b} ${lv} · Modules`,
    pdfFilesHeading: 'Documents PDF',
    audioFilesHeading: 'Pistes audio (MP3)',
    openPdf: 'Ouvrir le PDF',
    downloadFile: 'Télécharger',
    speedLabel: 'Vitesse :',
    emptyModuleMessage: 'Ce module est vide pour le moment. Les PDF et fichiers MP3 ajoutés pour cette section apparaîtront ici.',
    questionsUnit: 'Questions',
    tasksUnit: 'Tâches',
    paperSetLabel: "Série d'examen",
    paperSetPrefix: 'Série',
  },
  de: {
    kicker: 'PRÜFUNGEN · GOETHE · TELC · ÖSD',
    heading: 'Prüfungen',
    subheading: 'Wähle ein Prüfungsformat, um die Niveaus A1–C1 und die vier Module zu öffnen.',
    chooseBoardPrompt: 'Prüfungsformat wählen:',
    chooseLevelPrompt: (b) => `${b} · Niveau wählen (A1–C1):`,
    modulesHeading: (b, lv) => `${b} ${lv} · Module`,
    pdfFilesHeading: 'Prüfungs-PDFs',
    audioFilesHeading: 'Audiodateien (MP3)',
    openPdf: 'PDF öffnen',
    downloadFile: 'Herunterladen',
    speedLabel: 'Tempo:',
    emptyModuleMessage: 'Dieses Modul ist derzeit leer. Hier hinzugefügte PDF- und MP3-Dateien erscheinen direkt an dieser Stelle.',
    questionsUnit: 'Aufgaben',
    tasksUnit: 'Aufgaben',
    paperSetLabel: 'Prüfungssatz',
    paperSetPrefix: 'Satz',
  },
};

function ModuleIcon({ mod, className }: { mod: ExamModuleId; className?: string }) {
  if (mod === 'lesen') return <BookOpen className={className} aria-hidden="true" />;
  if (mod === 'hoeren') return <Headphones className={className} aria-hidden="true" />;
  if (mod === 'schreiben') return <PenLine className={className} aria-hidden="true" />;
  return <Mic className={className} aria-hidden="true" />;
}

export function ExamsDirectory() {
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [selectedBoard, setSelectedBoard] = useState<ExamBoardId | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<CefrLevel | null>(null);
  const [activeModule, setActiveModule] = useState<ExamModuleId>('lesen');
  const [selectedPaperIdx, setSelectedPaperIdx] = useState<Record<ExamModuleId, number>>({
    lesen: 0,
    hoeren: 0,
    schreiben: 0,
    sprechen: 0,
  });
  const [publishedModules, setPublishedModules] = useState<ExamLessonModuleRecord[]>([]);

  useEffect(() => {
    const syncLang = () => setLang(getAppLang());
    return subscribeLangUpdates(syncLang);
  }, []);

  useEffect(() => {
    return subscribePublishedExamLessonModules(setPublishedModules);
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (
        e as CustomEvent<{
          board?: ExamBoardId;
          level?: CefrLevel;
          module?: ExamModuleId;
        }>
      ).detail;
      if (!detail) return;
      if (detail.board && EXAM_BOARDS[detail.board]) setSelectedBoard(detail.board);
      if (detail.level && CEFR_LEVEL_ORDER.includes(detail.level)) setSelectedLevel(detail.level);
      if (detail.module && EXAM_MODULE_ORDER.includes(detail.module)) setActiveModule(detail.module);
    };
    window.addEventListener('dm-exams-select', handler);
    return () => window.removeEventListener('dm-exams-select', handler);
  }, []);

  const copy = UI_COPY[lang];
  const boardMeta = selectedBoard ? EXAM_BOARDS[selectedBoard] : null;

  const getMergedModuleMedia = useMemo(() => {
    return (board: ExamBoardId, level: CefrLevel, mod: ExamModuleId) => {
      const baseEntry = getExamPaperEntry(board, level);
      const baseAssets = baseEntry.moduleMedia[mod];
      const matchingDynamic = publishedModules.filter(
        (m) => m.board === board && m.cefrLevel === level && m.skillModule === mod,
      );
      const dynamicPdfs: ExamModulePdf[] = [];
      const dynamicAudios: ExamModuleAudio[] = [];
      for (const item of matchingDynamic) {
        if (item.pdfUrl) {
          dynamicPdfs.push({
            id: `dyn-pdf-${item.id}`,
            title: item.pdfTitle || item.title,
            url: item.pdfUrl,
            sizeLabel: item.pdfSizeLabel || undefined,
          });
        }
        if (item.audioUrl) {
          dynamicAudios.push({
            id: `dyn-audio-${item.id}`,
            title: item.audioTitle || item.title,
            url: item.audioUrl,
            durationLabel: item.durationLabel || item.description || undefined,
          });
        }
      }
      return {
        ...baseAssets,
        pdfs: [...baseAssets.pdfs, ...dynamicPdfs],
        audios: [...baseAssets.audios, ...dynamicAudios],
      };
    };
  }, [publishedModules]);

  const paper = useMemo(() => {
    if (!selectedBoard || !selectedLevel) return null;
    return getExamPaperEntry(selectedBoard, selectedLevel);
  }, [selectedBoard, selectedLevel]);

  const handleBoardClick = (boardId: ExamBoardId) => {
    if (selectedBoard === boardId) {
      setSelectedBoard(null);
      setSelectedLevel(null);
      return;
    }
    setSelectedBoard(boardId);
    setSelectedLevel(null);
    setActiveModule('lesen');
    setSelectedPaperIdx({ lesen: 0, hoeren: 0, schreiben: 0, sprechen: 0 });
  };

  const handleLevelClick = (lv: CefrLevel) => {
    if (selectedLevel === lv) {
      setSelectedLevel(null);
      return;
    }
    setSelectedLevel(lv);
    setActiveModule('lesen');
    setSelectedPaperIdx({ lesen: 0, hoeren: 0, schreiben: 0, sprechen: 0 });
  };

  const currentModuleAssets =
    selectedBoard && selectedLevel
      ? getMergedModuleMedia(selectedBoard, selectedLevel, activeModule)
      : null;

  const activeReadingList = currentModuleAssets ? getReadingPapers(currentModuleAssets) : [];
  const activeListeningList = currentModuleAssets ? getListeningPapers(currentModuleAssets) : [];
  const activeWritingList = currentModuleAssets ? getWritingPapers(currentModuleAssets) : [];
  const activeSpeakingList = currentModuleAssets ? getSpeakingPapers(currentModuleAssets) : [];

  const activePaperListLength =
    activeModule === 'lesen'
      ? activeReadingList.length
      : activeModule === 'hoeren'
        ? activeListeningList.length
        : activeModule === 'schreiben'
          ? activeWritingList.length
          : activeSpeakingList.length;

  const rawSelectedIdx = selectedPaperIdx[activeModule] ?? 0;
  const activeIdx =
    activePaperListLength > 0 ? Math.min(rawSelectedIdx, activePaperListLength - 1) : 0;

  const activeReadingPaper = activeReadingList[activeIdx];
  const activeListeningPaper = activeListeningList[activeIdx];
  const activeWritingPaper = activeWritingList[activeIdx];
  const activeSpeakingPaper = activeSpeakingList[activeIdx];

  const activePaperKey =
    paper && activeIdx > 0
      ? `${paper.board}-${paper.level}-${activeModule}-set${activeIdx}`
      : paper
        ? `${paper.board}-${paper.level}-${activeModule}`
        : activeModule;

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-paper)] p-5 sm:p-6 shadow-xs space-y-5">
        <div>
          <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--dm-oxblood)]">
            {copy.kicker}
          </div>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[var(--dm-ink)] tracking-tight">
            {copy.heading}
          </h1>
          <p className="mt-1.5 max-w-3xl text-sm text-[var(--dm-ink-soft)] leading-relaxed">
            {copy.subheading}
          </p>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[var(--dm-ink-soft)] mb-2.5">
            {copy.chooseBoardPrompt}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {EXAM_BOARD_ORDER.map((bId) => {
              const meta = EXAM_BOARDS[bId];
              const isOpen = selectedBoard === bId;
              return (
                <button
                  key={bId}
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => handleBoardClick(bId)}
                  className={`flex min-h-[76px] items-center justify-between gap-3 rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                    isOpen
                      ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white'
                      : 'border-[var(--dm-line)] bg-[var(--dm-surface-soft)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                  }`}
                >
                  <div>
                    <div className="font-display text-lg font-extrabold leading-tight">
                      {meta.fullName}
                    </div>
                    <div
                      className={`mt-1 text-xs ${
                        isOpen ? 'text-white/85' : 'text-[var(--dm-ink-soft)]'
                      }`}
                    >
                      A1 · A2 · B1 · B2 · C1
                    </div>
                  </div>
                  {isOpen ? (
                    <ChevronDown className="h-5 w-5 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="h-5 w-5 shrink-0 opacity-70" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {selectedBoard && boardMeta && (
          <div className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-bold text-[var(--dm-ink)]">
                {copy.chooseLevelPrompt(boardMeta.fullName)}
              </div>
              <span className="text-xs text-[var(--dm-ink-soft)]">
                {boardMeta.description[lang]}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {CEFR_LEVEL_ORDER.map((lv) => {
                const isSelected = selectedLevel === lv;
                const totalPdfs = EXAM_MODULE_ORDER.reduce(
                  (sum, m) => sum + getMergedModuleMedia(selectedBoard, lv, m).pdfs.length,
                  0,
                );
                const totalAudios = EXAM_MODULE_ORDER.reduce((sum, m) => {
                  const media = getMergedModuleMedia(selectedBoard, lv, m);
                  const listeningPapers = getListeningPapers(media);
                  return sum + (media.audios.length > 0 ? media.audios.length : listeningPapers.length);
                }, 0);
                const totalPaperQuestions = EXAM_MODULE_ORDER.reduce((sum, m) => {
                  const media = getMergedModuleMedia(selectedBoard, lv, m);
                  const rCount = getReadingPapers(media).reduce(
                    (s, rp) => s + countReadingPaperQuestions(rp),
                    0,
                  );
                  const lCount = getListeningPapers(media).reduce(
                    (s, lp) => s + countListeningPaperQuestions(lp),
                    0,
                  );
                  return sum + rCount + lCount;
                }, 0);
                const totalTasks = EXAM_MODULE_ORDER.reduce((sum, m) => {
                  const media = getMergedModuleMedia(selectedBoard, lv, m);
                  const wCount = getWritingPapers(media).reduce(
                    (s, wp) => s + countWritingPaperTasks(wp),
                    0,
                  );
                  const sCount = getSpeakingPapers(media).reduce(
                    (s, sp) => s + countSpeakingPaperParts(sp),
                    0,
                  );
                  return sum + wCount + sCount;
                }, 0);
                const levelParts: string[] = [];
                if (totalPaperQuestions > 0) levelParts.push(`${totalPaperQuestions} ${copy.questionsUnit}`);
                if (totalTasks > 0) levelParts.push(`${totalTasks} ${copy.tasksUnit}`);
                if (totalPdfs > 0) levelParts.push(`${totalPdfs} PDF`);
                if (totalAudios > 0) levelParts.push(`${totalAudios} Audio`);

                return (
                  <button
                    key={lv}
                    type="button"
                    aria-expanded={isSelected}
                    onClick={() => handleLevelClick(lv)}
                    className={`min-h-[68px] rounded-lg border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white'
                        : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-display text-lg font-extrabold">{lv}</span>
                      {isSelected ? (
                        <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <ChevronRight className="h-4 w-4 shrink-0 opacity-60" aria-hidden="true" />
                      )}
                    </div>
                    <div
                      className={`mt-0.5 text-xs ${
                        isSelected ? 'text-white/90' : 'text-[var(--dm-ink-soft)]'
                      }`}
                    >
                      {EXAM_LEVEL_NAMES[lv][lang]}
                    </div>
                    {levelParts.length > 0 && (
                      <div
                        className={`mt-1 text-[11px] font-semibold ${
                          isSelected ? 'text-white/85' : 'text-[var(--dm-oxblood)]'
                        }`}
                      >
                        {levelParts.join(' · ')}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {paper && boardMeta && selectedLevel && (
        <section className="rounded-xl border border-[var(--dm-line)] bg-[var(--dm-paper)] p-5 sm:p-6 shadow-xs space-y-5">
          <div className="border-b border-[var(--dm-line)] pb-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--dm-oxblood)]">
              {copy.modulesHeading(boardMeta.shortName, selectedLevel)}
            </div>
            <h2 className="mt-0.5 font-display text-xl sm:text-2xl font-extrabold text-[var(--dm-ink)]">
              {paper.title}
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5" role="tablist">
            {EXAM_MODULE_ORDER.map((mod) => {
              const modMeta = MODULE_META[mod];
              const isSelected = activeModule === mod;
              const modAssets = getMergedModuleMedia(selectedBoard!, selectedLevel!, mod);
              const isTelcReading = mod === 'lesen' && paper.board === 'telc';
              const subtitle =
                isTelcReading && modMeta.telcReadingLabel
                  ? modMeta.telcReadingLabel[lang]
                  : modMeta.label[lang];

              return (
                <button
                  key={mod}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveModule(mod)}
                  className={`flex min-h-[72px] flex-col justify-between rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white'
                      : 'border-[var(--dm-line)] bg-[var(--dm-surface-soft)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-extrabold">
                      {modMeta.order}. {modMeta.german}
                    </span>
                    <ModuleIcon className="h-4 w-4 shrink-0" mod={mod} />
                  </div>
                  <div
                    className={`mt-1 text-xs ${
                      isSelected ? 'text-white/90' : 'text-[var(--dm-ink-soft)]'
                    }`}
                  >
                    <span>{subtitle}</span>
                    {(() => {
                      const qCount =
                        getReadingPapers(modAssets).reduce(
                          (s, rp) => s + countReadingPaperQuestions(rp),
                          0,
                        ) +
                        getListeningPapers(modAssets).reduce(
                          (s, lp) => s + countListeningPaperQuestions(lp),
                          0,
                        );
                      const wCount =
                        getWritingPapers(modAssets).reduce(
                          (s, wp) => s + countWritingPaperTasks(wp),
                          0,
                        ) +
                        getSpeakingPapers(modAssets).reduce(
                          (s, sp) => s + countSpeakingPaperParts(sp),
                          0,
                        );
                      const listeningCount = getListeningPapers(modAssets).length;
                      const aCount =
                        modAssets.audios.length > 0 ? modAssets.audios.length : listeningCount;
                      const modBadges: string[] = [];
                      if (qCount > 0) modBadges.push(`${qCount} ${copy.questionsUnit}`);
                      if (wCount > 0) modBadges.push(`${wCount} ${copy.tasksUnit}`);
                      if (modAssets.pdfs.length > 0) modBadges.push(`${modAssets.pdfs.length} PDF`);
                      if (aCount > 0) modBadges.push(`${aCount} Audio`);
                      return modBadges.length > 0 ? <span>{` · ${modBadges.join(' · ')}`}</span> : null;
                    })()}
                  </div>
                </button>
              );
            })}
          </div>

          {currentModuleAssets && (
            <div className="space-y-4">
              {currentModuleAssets.pdfs.length === 0 &&
              currentModuleAssets.audios.length === 0 &&
              activeReadingList.length === 0 &&
              activeListeningList.length === 0 &&
              activeWritingList.length === 0 &&
              activeSpeakingList.length === 0 ? (
                <div className="rounded-lg border border-dashed border-[var(--dm-line)] bg-[var(--dm-surface-soft)] px-4 py-6 text-center text-sm text-[var(--dm-ink-soft)]">
                  {copy.emptyModuleMessage}
                </div>
              ) : (
                <div className="space-y-5">
                  {activePaperListLength > 1 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] px-4 py-2.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--dm-ink-soft)]">
                        {copy.paperSetLabel}
                      </span>
                      <div className="flex flex-wrap items-center gap-2" role="tablist">
                        {(activeModule === 'lesen'
                          ? activeReadingList.map((p, idx) => ({
                              label: p.setLabel || `${copy.paperSetPrefix} ${idx + 1}`,
                              meta: `${countReadingPaperQuestions(p)} ${copy.questionsUnit}`,
                            }))
                          : activeModule === 'hoeren'
                            ? activeListeningList.map((p, idx) => ({
                                label: p.setLabel || `${copy.paperSetPrefix} ${idx + 1}`,
                                meta: `${countListeningPaperQuestions(p)} ${copy.questionsUnit}`,
                              }))
                            : activeModule === 'schreiben'
                              ? activeWritingList.map((p, idx) => ({
                                  label: p.setLabel || `${copy.paperSetPrefix} ${idx + 1}`,
                                  meta: `${countWritingPaperTasks(p)} ${copy.tasksUnit}`,
                                }))
                              : activeSpeakingList.map((p, idx) => ({
                                  label: p.setLabel || `${copy.paperSetPrefix} ${idx + 1}`,
                                  meta: `${countSpeakingPaperParts(p)} ${copy.tasksUnit}`,
                                }))
                        ).map((tab, idx) => {
                          const isSetActive = activeIdx === idx;
                          return (
                            <button
                              key={`${activeModule}-set-${idx}`}
                              type="button"
                              role="tab"
                              aria-selected={isSetActive}
                              onClick={() =>
                                setSelectedPaperIdx((prev) => ({ ...prev, [activeModule]: idx }))
                              }
                              className={`inline-flex min-h-[36px] items-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-bold whitespace-nowrap tabular-nums transition-colors cursor-pointer ${
                                isSetActive
                                  ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white'
                                  : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                              }`}
                            >
                              <span>{tab.label}</span>
                              <span
                                className={isSetActive ? 'text-white/80 font-semibold' : 'text-[var(--dm-ink-soft)] font-semibold'}
                              >
                                · {tab.meta}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  {activeModule === 'lesen' && activeReadingPaper && (
                    <ReadingPaperViewer
                      key={activePaperKey}
                      paper={activeReadingPaper}
                      paperKey={activePaperKey}
                      lang={lang}
                    />
                  )}
                  {activeModule === 'hoeren' && activeListeningPaper && (
                    <ListeningPaperViewer
                      key={activePaperKey}
                      paper={activeListeningPaper}
                      paperKey={activePaperKey}
                      lang={lang}
                    />
                  )}
                  {activeModule === 'schreiben' && activeWritingPaper && (
                    <WritingPaperViewer
                      key={activePaperKey}
                      paper={activeWritingPaper}
                      paperKey={activePaperKey}
                      level={paper.level}
                      lang={lang}
                    />
                  )}
                  {activeModule === 'sprechen' && activeSpeakingPaper && (
                    <SpeakingPaperViewer
                      key={activePaperKey}
                      paper={activeSpeakingPaper}
                      paperKey={activePaperKey}
                      level={paper.level}
                      lang={lang}
                    />
                  )}
                  {currentModuleAssets.audios.length > 0 && (
                    <div className="space-y-2.5">
                      <h3 className="text-sm font-bold text-[var(--dm-ink)] flex items-center gap-2">
                        <Headphones className="h-4 w-4 text-[var(--dm-oxblood)]" aria-hidden="true" />
                        <span>
                          {copy.audioFilesHeading} ({currentModuleAssets.audios.length})
                        </span>
                      </h3>

                      <div className="space-y-2.5">
                        {currentModuleAssets.audios.map((audioItem) => (
                          <AudioPlayer
                            key={audioItem.id}
                            src={audioItem.url}
                            title={audioItem.title}
                            subtitle={audioItem.durationLabel}
                            downloadUrl={audioItem.url}
                            downloadLabel={copy.downloadFile}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {currentModuleAssets.pdfs.length > 0 && (
                    <div className="space-y-2.5">
                      <h3 className="text-sm font-bold text-[var(--dm-ink)] flex items-center gap-2">
                        <FileText className="h-4 w-4 text-[var(--dm-oxblood)]" aria-hidden="true" />
                        <span>
                          {copy.pdfFilesHeading} ({currentModuleAssets.pdfs.length})
                        </span>
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {currentModuleAssets.pdfs.map((pdf) => (
                          <div
                            key={pdf.id}
                            className="flex items-center justify-between gap-3 rounded-lg border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] p-3.5"
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-bold text-[var(--dm-ink)] truncate">
                                {pdf.title}
                              </div>
                              {pdf.sizeLabel && (
                                <div className="text-xs text-[var(--dm-ink-soft)]">
                                  PDF · {pdf.sizeLabel}
                                </div>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <a
                                href={pdf.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[36px] items-center gap-1 rounded-md bg-[var(--dm-oxblood)] px-3 py-1.5 text-xs font-bold text-white hover:bg-[var(--dm-oxblood-dark)] no-underline!"
                              >
                                <span>{copy.openPdf}</span>
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                              <a
                                href={pdf.url}
                                download
                                aria-label={`${copy.downloadFile} ${pdf.title}`}
                                className="inline-flex min-h-[36px] items-center justify-center rounded-md border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-1.5 text-xs font-semibold text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)] no-underline!"
                              >
                                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

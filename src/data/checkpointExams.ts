import { PREMIUM_CURRICULA } from './premiumCurricula';
import type { PremiumLevelCode, PremiumModule, PremiumQuestion } from './premiumTypes';

export interface ExamAudioQuestion extends PremiumQuestion {
  audioScript: string;
}

export interface CheckpointExamSpec {
  key: string;
  level: PremiumLevelCode;
  examType: 'checkpoint' | 'final';
  checkpointNumber: number;
  afterModuleId: number;
  titleFr: string;
  titleEn: string;
  titleDe: string;
  readingPassages: Array<{
    title: string;
    text: string;
    questions: PremiumQuestion[];
  }>;
  listeningItems: ExamAudioQuestion[];
  writingPrompt: string;
  speakingPrompt: string;
}

function collectQuestionsFromModules(
  mods: PremiumModule[],
  seedOffset: number,
): PremiumQuestion[] {
  const pool: PremiumQuestion[] = [];
  for (const m of mods) {
    if (m.readingQuestion) pool.push(m.readingQuestion);
    for (const q of m.moduleQuiz) {
      pool.push(q);
    }
  }
  if (pool.length === 0) return [];
  const selected: PremiumQuestion[] = [];
  const usedPrompts = new Set<string>();
  for (let i = 0; i < pool.length && selected.length < 5; i++) {
    const q = pool[(i + seedOffset) % pool.length];
    if (!usedPrompts.has(q.prompt)) {
      usedPrompts.add(q.prompt);
      selected.push(q);
    }
  }
  while (selected.length < 5 && pool.length > 0) {
    selected.push(pool[selected.length % pool.length]);
  }
  return selected;
}

function buildListeningItems(mods: PremiumModule[]): ExamAudioQuestion[] {
  const items: ExamAudioQuestion[] = [];
  for (const m of mods) {
    if (m.listeningPrompt && m.listeningQuestion) {
      items.push({
        ...m.listeningQuestion,
        audioScript: m.listeningPrompt,
      });
    }
    if (m.examples.length > 0 && items.length < 5) {
      const ex = m.examples[0];
      const q = m.moduleQuiz[0] || m.listeningQuestion;
      if (q) {
        items.push({
          prompt: `Hören & Verstehen (${m.titleDe}) : ${q.prompt}`,
          options: q.options,
          answerIndex: q.answerIndex,
          explanationFr: q.explanationFr || ex.fr,
          explanationEn: q.explanationEn || ex.en,
          audioScript: `${ex.de} ${m.listeningPrompt}`,
        });
      }
    }
  }
  let idx = 0;
  while (items.length < 5 && mods.length > 0) {
    const baseMod = mods[idx % mods.length];
    const baseQ = baseMod.listeningQuestion || baseMod.moduleQuiz[0];
    if (!baseQ) break;
    items.push({
      ...baseQ,
      prompt: `Audio ${items.length + 1} · ${baseQ.prompt}`,
      audioScript: baseMod.listeningPrompt || baseMod.explanationDe,
    });
    idx++;
  }
  return items.slice(0, 5);
}

export function getCheckpointsAfterModules(level: PremiumLevelCode): number[] {
  const total = PREMIUM_CURRICULA[level].modules.length;
  const list: number[] = [];
  for (let m = 3; m < total; m += 3) {
    list.push(m);
  }
  return list;
}

export function getLevelExams(level: PremiumLevelCode): CheckpointExamSpec[] {
  const course = PREMIUM_CURRICULA[level];
  const mods = course.modules;
  const checkpointAfterIds = getCheckpointsAfterModules(level);
  const specs: CheckpointExamSpec[] = [];

  let prevStart = 0;
  checkpointAfterIds.forEach((afterModuleId, idx) => {
    const slice = mods.slice(prevStart, afterModuleId);
    prevStart = afterModuleId;
    const focusMods = slice.length > 0 ? slice : mods.slice(0, 3);
    const readingQuestions = collectQuestionsFromModules(focusMods, idx);
    const primaryPassages = focusMods.map((m, mIdx) => ({
      title: `${m.titleDe} — ${m.readingTitle}`,
      text: m.readingText,
      questions: readingQuestions.slice(
        Math.floor((mIdx * readingQuestions.length) / focusMods.length),
        Math.floor(((mIdx + 1) * readingQuestions.length) / focusMods.length),
      ),
    }));
    // Ensure at least one question sits cleanly and total across passages == 5
    const allAssigned = primaryPassages.reduce((acc, p) => acc + p.questions.length, 0);
    if (allAssigned < readingQuestions.length && primaryPassages.length > 0) {
      primaryPassages[0].questions.push(...readingQuestions.slice(allAssigned));
    }

    const lastMod = focusMods[focusMods.length - 1];
    const cpNum = idx + 1;

    specs.push({
      key: `${level}_cp_${cpNum}`,
      level,
      examType: 'checkpoint',
      checkpointNumber: cpNum,
      afterModuleId,
      titleFr: `Examen Checkpoint ${cpNum} · ${level} (Modules ${focusMods[0].id}–${afterModuleId})`,
      titleEn: `Checkpoint Exam ${cpNum} · ${level} (Modules ${focusMods[0].id}–${afterModuleId})`,
      titleDe: `Zwischenprüfung ${cpNum} · ${level} (Module ${focusMods[0].id}–${afterModuleId})`,
      readingPassages: primaryPassages.filter((p) => p.text.trim().length > 0),
      listeningItems: buildListeningItems(focusMods),
      writingPrompt: lastMod.writingTaskPrompt,
      speakingPrompt: lastMod.speakingPrompt,
    });
  });

  // Final exam covering the entire level (with focus on the final stretch)
  const finalFocus = mods.slice(-4);
  const finalReadingQuestions = collectQuestionsFromModules(finalFocus, 2);
  const finalLast = mods[mods.length - 1];

  specs.push({
    key: `${level}_final`,
    level,
    examType: 'final',
    checkpointNumber: 0,
    afterModuleId: mods.length,
    titleFr: `Examen Final de Niveau ${level} (Modules 1–${mods.length})`,
    titleEn: `Final Level Exam ${level} (Modules 1–${mods.length})`,
    titleDe: `Abschlussprüfung Niveau ${level} (Module 1–${mods.length})`,
    readingPassages: [
      {
        title: finalFocus.map((m) => m.readingTitle).join(' · '),
        text: finalFocus.map((m) => `【${m.titleDe}】\n${m.readingText}`).join('\n\n'),
        questions: finalReadingQuestions,
      },
    ],
    listeningItems: buildListeningItems(finalFocus),
    writingPrompt: `${finalLast.writingTaskPrompt} (Niveau ${level} Abschlussprüfung)`,
    speakingPrompt: `${finalLast.speakingPrompt} (Niveau ${level} Abschlussprüfung)`,
  });

  return specs;
}

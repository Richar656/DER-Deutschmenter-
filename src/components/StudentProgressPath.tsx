import { Award, CheckCircle2, CircleDot, ClipboardCheck, Lock, Mail } from 'lucide-react';
import { type CheckpointExamSpec } from '../data/checkpointExams';
import { type PremiumLevelCode, type PremiumModule } from '../data/premiumTypes';
import {
  type CertificateRecord,
  type ExamSubmissionRecord,
  type UserModuleProgressRecord,
} from '../lib/firestoreSync';
import { type AppLang } from '../lib/progressStore';
import { LevelCertificate } from './LevelCertificate';

interface StudentProgressPathProps {
  level: PremiumLevelCode;
  lang: AppLang;
  modules: PremiumModule[];
  moduleProgressMap: Record<string, UserModuleProgressRecord>;
  isModuleCompleted: (mod: PremiumModule) => boolean;
  isModuleUnlocked: (mod: PremiumModule) => boolean;
  examSpecs: CheckpointExamSpec[];
  submissions: ExamSubmissionRecord[];
  certificate: CertificateRecord | null;
  certificates?: CertificateRecord[];
  onOpenModule: (moduleId: number) => void;
  onOpenExam: (examKey: string) => void;
  isAdmin?: boolean;
}

const COPY = {
  fr: {
    title: 'Mon parcours & progression étape par étape',
    subtitle:
      'Suivez votre avancement exact : modules validés, module actif, modules verrouillés, examens checkpoints, certificats de résultat vérifiés par l’Admin et corrections par e-mail.',
    done: 'Terminé',
    current: 'En cours',
    locked: 'Verrouillé',
    lockedReason: 'Terminez d’abord le module précédent',
    openBtn: 'Ouvrir',
    passExamBtn: 'Passer l’examen',
    viewResultBtn: 'Voir résultat',
    historyTitle: 'Historique des examens (Checkpoints & Final)',
    noHistory: 'Aucun examen soumis pour ce niveau pour le moment.',
    lastFeedbackTitle: 'Dernier feedback vérifié (Admin IA / Formateur)',
    noFeedback:
      'Soumettez un checkpoint ou examen final : après correction Admin IA et vérification, vos résultats et certificat apparaîtront ici et seront envoyés par e-mail.',
    pendingLabel: 'Vérification Admin en attente',
    passedLabel: 'Validé ✓',
    failedLabel: 'Vérifié · À renforcer',
    lessonsLabel: 'Leçons',
    quizLabel: 'Exercices',
    certsTitle: 'Certificats vérifiés & transférés',
    emailedBadge: 'E-mail envoyé',
  },
  en: {
    title: 'My Step-by-Step Progress Roadmap',
    subtitle:
      'Track your exact progress: completed modules, active module, locked modules, checkpoint exams, Admin-verified result certificates, and emailed corrections.',
    done: 'Completed',
    current: 'Current',
    locked: 'Locked',
    lockedReason: 'Complete the previous module first',
    openBtn: 'Open',
    passExamBtn: 'Take exam',
    viewResultBtn: 'View result',
    historyTitle: 'Exam Score History (Checkpoints & Final)',
    noHistory: 'No exam submissions for this level yet.',
    lastFeedbackTitle: 'Latest Verified Feedback (Admin AI / Examiner)',
    noFeedback:
      'Submit a checkpoint or final exam: after Admin AI grading and Admin verification, your results and certificate appear here and are emailed to you.',
    pendingLabel: 'Pending Admin Verification',
    passedLabel: 'Verified & Passed ✓',
    failedLabel: 'Verified · Review Advised',
    lessonsLabel: 'Lessons',
    quizLabel: 'Exercises',
    certsTitle: 'Verified & Transferred Certificates',
    emailedBadge: 'Emailed',
  },
  de: {
    title: 'Mein Schritt-für-Schritt-Lernpfad',
    subtitle:
      'Verfolge deinen genauen Fortschritt: abgeschlossene Module, aktuelles Modul, gesperrte Module, Zwischenprüfungen, vom Admin geprüfte Zertifikate und E-Mail-Korrekturen.',
    done: 'Erledigt',
    current: 'Aktiv',
    locked: 'Gesperrt',
    lockedReason: 'Schließe zuerst das vorherige Modul ab',
    openBtn: 'Öffnen',
    passExamBtn: 'Prüfung starten',
    viewResultBtn: 'Ergebnis ansehen',
    historyTitle: 'Prüfungsverlauf (Checkpoints & Abschlussprüfung)',
    noHistory: 'Noch keine Prüfungsabgaben für dieses Niveau.',
    lastFeedbackTitle: 'Letztes geprüftes Feedback (Admin-KI / Lehrkraft)',
    noFeedback:
      'Reiche eine Zwischen- oder Abschlussprüfung ein: Nach Admin-KI-Korrektur und Admin-Prüfung erscheinen Ergebnisse & Zertifikat hier und werden per E-Mail gesendet.',
    pendingLabel: 'Wartet auf Admin-Prüfung',
    passedLabel: 'Geprüft & Bestanden ✓',
    failedLabel: 'Geprüft · Wiederholen',
    lessonsLabel: 'Lektionen',
    quizLabel: 'Übungen',
    certsTitle: 'Geprüfte & übertragene Zertifikate',
    emailedBadge: 'Per E-Mail gesendet',
  },
};

export function StudentProgressPath({
  level,
  lang,
  modules,
  moduleProgressMap,
  isModuleCompleted,
  isModuleUnlocked,
  examSpecs,
  submissions,
  certificate,
  certificates,
  onOpenModule,
  onOpenExam,
  isAdmin = false,
}: StudentProgressPathProps) {
  const t = COPY[lang];
  const levelSubs = submissions.filter((s) => s.level === level);
  const verifiedSubs = levelSubs.filter(
    (s) => s.status !== 'pending_review' && s.transferredToStudent,
  );
  const latestWithFeedback =
    verifiedSubs.find(
      (s) =>
        s.writingComments.length > 0 ||
        s.speakingComments.length > 0 ||
        s.adminComment.trim().length > 0,
    ) || null;

  const allCerts = certificates ?? (certificate ? [certificate] : []);
  const levelCertificates = allCerts.filter((c) => c.level === level);

  const currentMod =
    modules.find((m) => isModuleUnlocked(m) && !isModuleCompleted(m)) || null;

  return (
    <div className="space-y-6">
      <div className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-sm">
        <h3 className="serif text-xl font-extrabold text-[var(--dm-ink)]">
          {t.title} · {level}
        </h3>
        <p className="mt-1 text-xs text-[var(--dm-ink-soft)]">{t.subtitle}</p>

        {/* Visual sequential path */}
        <div className="mt-5 space-y-2.5">
          {modules.map((mod) => {
            const done = isModuleCompleted(mod);
            const unlocked = isModuleUnlocked(mod);
            const isCurrent = currentMod?.id === mod.id;
            const prog = moduleProgressMap[mod.code];
            const checkpointAfter = examSpecs.find(
              (ex) => ex.afterModuleId === mod.id,
            );
            const cpPassed = checkpointAfter
              ? verifiedSubs.some(
                  (s) =>
                    s.examType === checkpointAfter.examType &&
                    s.checkpointNumber === checkpointAfter.checkpointNumber &&
                    s.afterModuleId === checkpointAfter.afterModuleId &&
                    s.passed,
                )
              : false;
            const cpLatest = checkpointAfter
              ? levelSubs.find(
                  (s) =>
                    s.examType === checkpointAfter.examType &&
                    s.checkpointNumber === checkpointAfter.checkpointNumber &&
                    s.afterModuleId === checkpointAfter.afterModuleId,
                )
              : null;
            const cpVerified =
              Boolean(cpLatest) &&
              cpLatest!.status !== 'pending_review' &&
              cpLatest!.transferredToStudent;
            const canOpenCheckpoint = isAdmin || done || Boolean(cpLatest);

            return (
              <div key={mod.code} className="space-y-2">
                <div
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-[10px] border p-3.5 transition ${
                    done
                      ? 'border-[var(--dm-forest)]/40 bg-[var(--dm-forest-soft)]'
                      : isCurrent
                        ? 'border-[var(--dm-oxblood)] bg-[var(--dm-gold-soft)]'
                        : 'border-[var(--dm-line)] bg-[var(--dm-paper)] opacity-85'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {done ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--dm-forest)] dark:text-[#A6D3BF]" />
                    ) : unlocked ? (
                      <CircleDot className="h-5 w-5 shrink-0 text-[var(--dm-oxblood)]" />
                    ) : (
                      <Lock className="h-5 w-5 shrink-0 text-[var(--dm-ink-soft)]" />
                    )}
                    <div>
                      <div className="font-display text-sm font-bold text-[var(--dm-ink)]">
                        M{mod.id}.{' '}
                        {lang === 'fr' ? mod.titleFr : lang === 'de' ? mod.titleDe : mod.titleEn}
                      </div>
                      <div className="mt-0.5 flex flex-wrap gap-3 text-[11px] text-[var(--dm-ink-soft)]">
                        <span>
                          {done ? t.done : unlocked ? t.current : `${t.locked} · ${t.lockedReason}`}
                        </span>
                        {prog && (
                          <>
                            <span>
                              {t.lessonsLabel}: {prog.allLessonsDone ? '✓ 100%' : `${prog.lessonsDone.length}/${mod.chapters.length + 2}`}
                            </span>
                            <span>
                              {t.quizLabel}: {prog.exerciseScorePct}%
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {unlocked ? (
                    <button
                      type="button"
                      onClick={() => onOpenModule(mod.id)}
                      className="btn small"
                    >
                      {t.openBtn}
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-2.5 py-1 text-[11px] font-semibold text-[var(--dm-ink-soft)]">
                      <Lock className="h-3 w-3" />
                      {t.locked}
                    </span>
                  )}
                </div>

                {checkpointAfter && (
                  <div
                    className={`ml-4 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border px-4 py-3 ${
                      cpPassed
                        ? 'border-[var(--dm-forest)] bg-[var(--dm-forest-soft)]'
                        : canOpenCheckpoint
                          ? 'border-[var(--dm-gold)] bg-[var(--dm-gold-soft)]'
                          : 'border-[var(--dm-line)] bg-[var(--dm-paper)] opacity-80'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {checkpointAfter.examType === 'final' ? (
                        <Award className="h-5 w-5 text-[var(--dm-gold)]" />
                      ) : (
                        <ClipboardCheck className="h-5 w-5 text-[var(--dm-oxblood)]" />
                      )}
                      <div>
                        <div className="font-display text-xs font-extrabold text-[var(--dm-ink)]">
                          {lang === 'fr'
                            ? checkpointAfter.titleFr
                            : lang === 'de'
                              ? checkpointAfter.titleDe
                              : checkpointAfter.titleEn}
                        </div>
                        <div className="text-[11px] text-[var(--dm-ink-soft)]">
                          {cpLatest
                            ? cpVerified
                              ? `${cpLatest.totalScore}/100 · ${
                                  cpLatest.passed ? t.passedLabel : t.failedLabel
                                }`
                              : t.pendingLabel
                            : canOpenCheckpoint
                              ? 'Lesen · Hören · Schreiben · Sprechen'
                              : t.lockedReason}
                        </div>
                      </div>
                    </div>

                    {canOpenCheckpoint ? (
                      <button
                        type="button"
                        onClick={() => onOpenExam(checkpointAfter.key)}
                        className="btn small"
                      >
                        {cpLatest ? t.viewResultBtn : t.passExamBtn}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenExam(checkpointAfter.key)}
                        className="btn outline small inline-flex items-center gap-1"
                      >
                        <Lock className="h-3.5 w-3.5" />
                        {lang === 'fr' ? 'Aperçu' : lang === 'de' ? 'Vorschau' : 'Preview'}
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {levelCertificates.length > 0 && (
        <div className="space-y-4">
          <h4 className="font-display text-sm font-bold text-[var(--dm-ink)]">
            {t.certsTitle} · {level} ({levelCertificates.length})
          </h4>
          {levelCertificates.map((cert) => (
            <LevelCertificate
              key={cert.id}
              certificate={cert}
              lang={lang}
              submission={levelSubs.find((s) => s.id === cert.submissionId) ?? null}
            />
          ))}
        </div>
      )}

      {/* Score History & Last Verified Feedback */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-sm">
          <h4 className="font-display text-sm font-bold text-[var(--dm-ink)]">{t.historyTitle}</h4>
          {levelSubs.length === 0 ? (
            <p className="mt-3 text-xs text-[var(--dm-ink-soft)]">{t.noHistory}</p>
          ) : (
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--dm-line)] text-[var(--dm-ink-soft)]">
                    <th className="py-2 pr-2">Exam</th>
                    <th className="py-2 px-2">L/H/S/Sp</th>
                    <th className="py-2 px-2">Total</th>
                    <th className="py-2 pl-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {levelSubs.map((sub) => {
                    const released =
                      sub.status !== 'pending_review' && sub.transferredToStudent;
                    return (
                      <tr key={sub.id} className="border-b border-[var(--dm-line)]/60">
                        <td className="py-2 pr-2 font-semibold text-[var(--dm-ink)]">
                          <div>
                            {sub.examType === 'final'
                              ? `Final ${sub.level}`
                              : `CP ${sub.checkpointNumber}`}
                          </div>
                          {released && sub.emailStatus === 'sent' && (
                            <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--dm-forest)]">
                              <Mail className="h-2.5 w-2.5" />
                              {t.emailedBadge}
                            </span>
                          )}
                        </td>
                        <td className="py-2 px-2 text-[var(--dm-ink-soft)]">
                          {released
                            ? `${sub.readingScore}/${sub.listeningScore}/${
                                sub.writingScore >= 0 ? sub.writingScore : '–'
                              }/${sub.speakingScore >= 0 ? sub.speakingScore : '–'}`
                            : '–/–/–/–'}
                        </td>
                        <td className="py-2 px-2 font-display font-bold text-[var(--dm-ink)]">
                          {released ? `${sub.totalScore}/100` : '–/100'}
                        </td>
                        <td className="py-2 pl-2">
                          <span
                            className={`rounded-[6px] px-2 py-0.5 text-[10px] font-bold ${
                              !released
                                ? 'bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)]'
                                : sub.passed
                                  ? 'bg-[var(--dm-forest-soft)] text-[var(--dm-forest)] dark:text-[#A6D3BF]'
                                  : 'bg-[var(--dm-oxblood)]/15 text-[var(--dm-oxblood)]'
                            }`}
                          >
                            {!released
                              ? t.pendingLabel
                              : sub.passed
                                ? t.passedLabel
                                : t.failedLabel}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-sm">
          <h4 className="font-display text-sm font-bold text-[var(--dm-ink)]">
            {t.lastFeedbackTitle}
          </h4>
          {!latestWithFeedback ? (
            <p className="mt-3 text-xs text-[var(--dm-ink-soft)]">{t.noFeedback}</p>
          ) : (
            <div className="mt-3 space-y-2.5 text-xs">
              {latestWithFeedback.writingComments.length > 0 && (
                <div>
                  <strong className="text-[var(--dm-oxblood)]">Schreiben:</strong>
                  <ul className="mt-1 list-disc space-y-1 pl-4 text-[var(--dm-ink-soft)]">
                    {latestWithFeedback.writingComments.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                </div>
              )}
              {latestWithFeedback.speakingComments.length > 0 && (
                <div>
                  <strong className="text-[var(--dm-forest)] dark:text-[#A6D3BF]">Sprechen:</strong>
                  <ul className="mt-1 list-disc space-y-1 pl-4 text-[var(--dm-ink-soft)]">
                    {latestWithFeedback.speakingComments.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                </div>
              )}
              {latestWithFeedback.adminComment && (
                <div className="rounded-[8px] bg-[var(--dm-gold-soft)] p-2.5 text-[var(--dm-ink)]">
                  <strong>Admin:</strong> {latestWithFeedback.adminComment}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

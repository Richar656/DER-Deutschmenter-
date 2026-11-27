import { useEffect, useRef, useState } from 'react';
import { type User } from 'firebase/auth';
import {
  Award,
  CheckCircle2,
  Clock,
  Headphones,
  Loader2,
  Mail,
  Mic,
  Pause,
  PenLine,
  Play,
  BookOpen,
  RotateCcw,
  Square,
  Users,
  AlertTriangle,
} from 'lucide-react';
import { type CheckpointExamSpec } from '../data/checkpointExams';
import {
  type CertificateRecord,
  type CourseSettingsRecord,
  createExamSubmission,
  type ExamSubmissionRecord,
} from '../lib/firestoreSync';
import {
  hasDialogueSpeakers,
  isClipActive,
  useGermanAudioState,
} from '../lib/germanAudio';
import { type AppLang } from '../lib/progressStore';
import { LevelCertificate } from './LevelCertificate';

interface ExamCheckpointRunnerProps {
  spec: CheckpointExamSpec;
  user: User | null;
  isAdmin: boolean;
  lang: AppLang;
  settings: CourseSettingsRecord;
  submissions: ExamSubmissionRecord[];
  certificate: CertificateRecord | null;
  certificates?: CertificateRecord[];
  onUnlockNext?: () => void;
}

const COPY = {
  fr: {
    subtitleCheckpoint:
      'Examen corrigé par l’Admin IA · Certificat de résultat délivré et transféré après vérification de l’Admin',
    subtitleFinal:
      'Examen final 4 compétences · Résultat & correction envoyés par e-mail + Certificat transféré après vérification de l’Admin',
    passMarkLabel: 'Note de réussite',
    readingTab: '1. Lesen (25 pts)',
    listeningTab: '2. Hören (25 pts)',
    writingTab: '3. Schreiben (25 pts)',
    speakingTab: '4. Sprechen (25 pts)',
    playAudio: 'Écouter l’audio',
    playSlow: 'Lent (0.8x)',
    answerChoices: 'Question de compréhension',
    writingPlaceholder: 'Rédigez votre réponse en allemand ici...',
    charsCount: 'caractères',
    recStart: 'Enregistrer ma réponse orale',
    recStop: 'Arrêter l’enregistrement',
    recReady: 'Audio enregistré et prêt pour l’évaluation',
    recUnsupported:
      'Microphone indisponible sur ce navigateur : écrivez votre réponse orale ci-dessous.',
    speakingTranscriptLabel: 'Transcription / points clés dits à l’oral (optionnel)',
    speakingTranscriptPlaceholder:
      'Vous pouvez aussi noter ou résumer vos phrases allemandes ici...',
    submitExam: 'Soumettre ma copie pour correction Admin IA & vérification',
    submitting: 'Envoi de votre copie pour vérification Admin...',
    pendingTitle: 'Copie transmise — En attente de correction Admin IA & vérification',
    pendingDesc:
      'Votre examen (Lesen, Hören, Schreiben, Sprechen) a bien été envoyé. Dès que l’Admin IA aura généré votre résultat et votre correction et que l’Admin l’aura vérifié, votre certificat de résultat sera transféré sur votre compte et vous recevrez le résultat complet par e-mail.',
    emailSentNotice: 'Résultat final et correction envoyés par e-mail à :',
    passedTitle: 'Examen validé & vérifié par l’Admin !',
    failedTitle: 'Copie vérifiée — Score sous le seuil, révision conseillée',
    cooldownMsg: 'Nouvelle tentative disponible dans :',
    weakSkillsLabel: 'Compétences à renforcer (< 15/25) :',
    aiFeedbackTitle: 'Correction détaillée & conseils (Admin IA / Formateur)',
    adminCommentTitle: 'Note & correction vérifiée par l’Admin',
    startFresh: 'Tenter à nouveau',
    mustCompleteAuth: 'Connectez-vous avec un compte vérifié pour passer cet examen.',
    audioTooLarge:
      'Enregistrement un peu long : gardez la réponse sous 40 secondes pour la sauvegarde.',
    continueNextBtn: 'Continuer vers les modules débloqués',
  },
  en: {
    subtitleCheckpoint:
      'Graded by Admin AI · Verified Result Certificate issued & transferred after Admin review',
    subtitleFinal:
      'Four-skill final exam · Result & correction emailed + Certificate transferred after Admin verification',
    passMarkLabel: 'Pass mark',
    readingTab: '1. Lesen (25 pts)',
    listeningTab: '2. Hören (25 pts)',
    writingTab: '3. Schreiben (25 pts)',
    speakingTab: '4. Sprechen (25 pts)',
    playAudio: 'Play audio',
    playSlow: 'Slow (0.8x)',
    answerChoices: 'Comprehension question',
    writingPlaceholder: 'Write your German response here...',
    charsCount: 'characters',
    recStart: 'Record spoken answer',
    recStop: 'Stop recording',
    recReady: 'Audio recorded and ready for evaluation',
    recUnsupported:
      'Microphone unavailable in this browser: write what you would say below.',
    speakingTranscriptLabel: 'Spoken transcript / key sentences (optional)',
    speakingTranscriptPlaceholder: 'Optional notes or spoken transcript in German...',
    submitExam: 'Submit Exam for Admin AI Grading & Verification',
    submitting: 'Submitting your exam for Admin verification...',
    pendingTitle: 'Submitted — Awaiting Admin AI Correction & Verification',
    pendingDesc:
      'Your four-skill exam copy has been safely submitted. Once Admin AI generates your result and detailed correction and Admin verifies it, your Result Certificate will be transferred to your account and your full result will be sent by email.',
    emailSentNotice: 'Final result and correction sent by email to:',
    passedTitle: 'Exam Verified & Passed!',
    failedTitle: 'Verified & Graded — Below pass mark, review recommended',
    cooldownMsg: 'Next retry available in:',
    weakSkillsLabel: 'Weak skills to review (< 15/25):',
    aiFeedbackTitle: 'Detailed Corrections & Advice (Admin AI / Examiner)',
    adminCommentTitle: 'Verified Instructor / Admin Note',
    startFresh: 'Start new attempt',
    mustCompleteAuth: 'Please sign in with a verified email account to take this exam.',
    audioTooLarge: 'Recording exceeded size limit; please keep answers under 40 seconds.',
    continueNextBtn: 'Continue to unlocked modules',
  },
  de: {
    subtitleCheckpoint:
      'Prüfung mit Admin-KI-Korrektur · Ergebniszertifikat wird nach Admin-Freigabe übertragen',
    subtitleFinal:
      'Vierteilige Abschlussprüfung · Ergebnis & Korrektur per E-Mail + Zertifikat nach Admin-Prüfung',
    passMarkLabel: 'Bestehensgrenze',
    readingTab: '1. Lesen (25 Pkt.)',
    listeningTab: '2. Hören (25 Pkt.)',
    writingTab: '3. Schreiben (25 Pkt.)',
    speakingTab: '4. Sprechen (25 Pkt.)',
    playAudio: 'Audio abspielen',
    playSlow: 'Langsam (0.8x)',
    answerChoices: 'Verständnisfrage',
    writingPlaceholder: 'Schreibe deine Antwort auf Deutsch hier...',
    charsCount: 'Zeichen',
    recStart: 'Mündliche Antwort aufnehmen',
    recStop: 'Aufnahme stoppen',
    recReady: 'Audio aufgenommen und bereit zur Bewertung',
    recUnsupported:
      'Mikrofon nicht verfügbar: Gib deine mündlichen Sätze unten ein.',
    speakingTranscriptLabel: 'Gesprochener Text / Notizen (optional)',
    speakingTranscriptPlaceholder: 'Optionale Notizen oder Sätze auf Deutsch...',
    submitExam: 'Prüfung zur Admin-KI-Korrektur & Prüfung abgeben',
    submitting: 'Prüfung wird zur Admin-Prüfung eingereicht...',
    pendingTitle: 'Eingereicht — Wartet auf Admin-KI-Korrektur & Freigabe',
    pendingDesc:
      'Deine Prüfung wurde gespeichert. Sobald die Admin-KI dein Ergebnis und die Korrektur erstellt und der Admin alles geprüft hat, wird dein Ergebniszertifikat übertragen und dein Ergebnis per E-Mail gesendet.',
    emailSentNotice: 'Ergebnis & Korrektur per E-Mail gesendet an:',
    passedTitle: 'Prüfung vom Admin geprüft & bestanden!',
    failedTitle: 'Geprüft — Noch nicht bestanden, Wiederholung empfohlen',
    cooldownMsg: 'Nächster Versuch möglich in:',
    weakSkillsLabel: 'Kompetenzen zum Üben (< 15/25):',
    aiFeedbackTitle: 'Korrekturen & Tipps (Admin-KI / Lehrkraft)',
    adminCommentTitle: 'Geprüfter Hinweis des Admins',
    startFresh: 'Neuen Versuch starten',
    mustCompleteAuth: 'Bitte melde dich mit einer bestätigten E-Mail-Adresse an.',
    audioTooLarge: 'Aufnahme zu groß; bitte unter 40 Sekunden bleiben.',
    continueNextBtn: 'Weiter zu den freigeschalteten Modulen',
  },
};

export function ExamCheckpointRunner({
  spec,
  user,
  isAdmin,
  lang,
  settings,
  submissions,
  certificate,
  certificates,
  onUnlockNext,
}: ExamCheckpointRunnerProps) {
  const t = COPY[lang];
  const { audioState, playAudio, stopAudio } = useGermanAudioState();

  const matchingAttempts = submissions.filter(
    (s) =>
      s.level === spec.level &&
      s.examType === spec.examType &&
      s.checkpointNumber === spec.checkpointNumber &&
      s.afterModuleId === spec.afterModuleId,
  );
  const passedAttempt = matchingAttempts.find((s) => s.passed && s.transferredToStudent) || null;
  const latestAttempt = matchingAttempts[0] || null;

  const allCerts = certificates ?? (certificate ? [certificate] : []);
  const matchingCert =
    allCerts.find(
      (c) =>
        c.level === spec.level &&
        c.examType === spec.examType &&
        (spec.examType === 'final' || c.checkpointNumber === spec.checkpointNumber),
    ) ||
    (spec.examType === 'final' ? certificate : null);

  const cooldownMs = Math.max(0, settings.retryDelayHours) * 3600 * 1000;
  const retryUnlockAt =
    latestAttempt &&
    !latestAttempt.passed &&
    latestAttempt.transferredToStudent &&
    latestAttempt.status !== 'pending_review'
      ? (latestAttempt.releasedAtMs || latestAttempt.updatedAtMs || latestAttempt.createdAtMs) +
        cooldownMs
      : 0;
  const [nowMs, setNowMs] = useState(() => Date.now());
  const inCooldown = !isAdmin && !passedAttempt && retryUnlockAt > nowMs;

  useEffect(() => {
    if (!inCooldown) return;
    const id = window.setInterval(() => setNowMs(Date.now()), 30000);
    return () => window.clearInterval(id);
  }, [inCooldown]);

  const readingQuestions = spec.readingPassages.flatMap((p) => p.questions);
  const [readingAnswers, setReadingAnswers] = useState<Record<number, number>>({});
  const [listeningAnswers, setListeningAnswers] = useState<Record<number, number>>({});
  const [writingText, setWritingText] = useState('');
  const [speakingTranscript, setSpeakingTranscript] = useState('');
  const [recording, setRecording] = useState(false);
  const [recSeconds, setRecSeconds] = useState(0);
  const [audioDataUrl, setAudioDataUrl] = useState('');
  const [audioMime, setAudioMime] = useState('audio/webm');
  const [recError, setRecError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [showAttemptForm, setShowAttemptForm] = useState(() => !latestAttempt);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setReadingAnswers({});
    setListeningAnswers({});
    setWritingText('');
    setSpeakingTranscript('');
    setAudioDataUrl('');
    setRecError('');
    setSubmitError('');
    setShowAttemptForm(!latestAttempt);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spec.key]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  async function startRecording() {
    setRecError('');
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setRecError(t.recUnsupported);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferredMime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : MediaRecorder.isTypeSupported('audio/webm')
          ? 'audio/webm'
          : '';
      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime, audioBitsPerSecond: 16000 })
        : new MediaRecorder(stream, { audioBitsPerSecond: 16000 });
      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        if (timerRef.current) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setRecording(false);
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = () => {
          const res = typeof reader.result === 'string' ? reader.result : '';
          if (res.length > 440000) {
            setRecError(t.audioTooLarge);
            return;
          }
          setAudioMime((recorder.mimeType || 'audio/webm').split(';')[0]);
          setAudioDataUrl(res);
        };
        reader.readAsDataURL(blob);
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecording(true);
      setRecSeconds(0);
      timerRef.current = window.setInterval(() => {
        setRecSeconds((prev) => {
          if (prev + 1 >= 40) {
            try {
              recorder.stop();
            } catch {
              // ignore
            }
            return 40;
          }
          return prev + 1;
        });
      }, 1000);
    } catch {
      setRecError(t.recUnsupported);
    }
  }

  function stopRecording() {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  }

  function computeObjectiveScore(
    questions: Array<{ answerIndex: number }>,
    answers: Record<number, number>,
  ): number {
    if (questions.length === 0) return 25;
    let correct = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.answerIndex) correct++;
    });
    return Math.round((correct / questions.length) * 25);
  }

  async function handleSubmitExam() {
    if (!user || !user.emailVerified) {
      setSubmitError(t.mustCompleteAuth);
      return;
    }
    setSubmitError('');
    setSubmitting(true);

    const readingScore = computeObjectiveScore(readingQuestions, readingAnswers);
    const listeningScore = computeObjectiveScore(spec.listeningItems, listeningAnswers);
    const title = lang === 'fr' ? spec.titleFr : lang === 'de' ? spec.titleDe : spec.titleEn;

    try {
      await createExamSubmission(user, {
        level: spec.level,
        examType: spec.examType,
        examTitle: title,
        checkpointNumber: spec.checkpointNumber,
        afterModuleId: spec.afterModuleId,
        readingScore,
        listeningScore,
        writingPrompt: spec.writingPrompt,
        writingText,
        speakingPrompt: spec.speakingPrompt,
        speakingTranscript,
        speakingAudioDataUrl: audioDataUrl,
      });
      setShowAttemptForm(false);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Submission error');
    } finally {
      setSubmitting(false);
    }
  }

  const formatCooldownRemaining = () => {
    const diff = Math.max(0, retryUnlockAt - nowMs);
    const hrs = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    return `${hrs}h ${mins}m`;
  };

  const title = lang === 'fr' ? spec.titleFr : lang === 'de' ? spec.titleDe : spec.titleEn;
  const activeReview = passedAttempt || latestAttempt;
  const isVerifiedReleased =
    Boolean(activeReview) &&
    activeReview!.status !== 'pending_review' &&
    activeReview!.transferredToStudent;
  const weakSkills =
    activeReview && isVerifiedReleased
      ? [
          activeReview.readingScore < 15 ? 'Lesen' : '',
          activeReview.listeningScore < 15 ? 'Hören' : '',
          activeReview.writingScore >= 0 && activeReview.writingScore < 15 ? 'Schreiben' : '',
          activeReview.speakingScore >= 0 && activeReview.speakingScore < 15 ? 'Sprechen' : '',
        ].filter(Boolean)
      : [];

  return (
    <div className="space-y-5 rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--dm-line)] pb-4">
        <div>
          <div className="font-display text-xs font-bold tracking-wider text-[var(--dm-oxblood)] uppercase">
            {spec.examType === 'final' ? `FINAL EXAM · ${spec.level}` : `CHECKPOINT ${spec.checkpointNumber} · ${spec.level}`}
          </div>
          <h3 className="serif mt-1 text-xl font-extrabold text-[var(--dm-ink)]">{title}</h3>
          <p className="mt-1 text-xs text-[var(--dm-ink-soft)]">
            {spec.examType === 'final' ? t.subtitleFinal : t.subtitleCheckpoint}
          </p>
        </div>
        <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-1.5 text-xs font-bold text-[var(--dm-ink)]">
          {t.passMarkLabel}: <span className="text-[var(--dm-oxblood)]">{settings.examPassMark}/100</span>
        </div>
      </div>

      {isVerifiedReleased && matchingCert && (
        <LevelCertificate certificate={matchingCert} lang={lang} submission={activeReview} />
      )}

      {activeReview && !showAttemptForm && (
        <div className="space-y-4">
          {!isVerifiedReleased ? (
            <div className="rounded-[10px] border border-[var(--dm-gold)] bg-[var(--dm-gold-soft)] p-4">
              <div className="flex items-center gap-2 font-display text-sm font-bold text-[var(--dm-oxblood)]">
                <Clock className="h-4 w-4" />
                {t.pendingTitle}
              </div>
              <p className="mt-1 text-xs text-[var(--dm-ink)]">{t.pendingDesc}</p>
            </div>
          ) : (
            <div
              className={`rounded-[10px] border p-4 ${
                activeReview.passed
                  ? 'border-[var(--dm-forest)] bg-[var(--dm-forest-soft)]'
                  : 'border-[var(--dm-oxblood)]/40 bg-[var(--dm-oxblood)]/10'
              }`}
            >
              {activeReview.emailStatus === 'sent' && activeReview.emailRecipient && (
                <div className="mb-3 flex items-center gap-2 rounded-[8px] border border-[var(--dm-forest)]/40 bg-[var(--dm-paper-raised)] px-3 py-2 text-xs font-semibold text-[var(--dm-forest)]">
                  <Mail className="h-4 w-4 shrink-0" />
                  <span>
                    {t.emailSentNotice} <strong>{activeReview.emailRecipient}</strong>
                  </span>
                </div>
              )}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-display text-base font-extrabold text-[var(--dm-ink)]">
                  {activeReview.passed ? (
                    <CheckCircle2 className="h-5 w-5 text-[var(--dm-forest)] dark:text-[#A6D3BF]" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-[var(--dm-oxblood)]" />
                  )}
                  <span>{activeReview.passed ? t.passedTitle : t.failedTitle}</span>
                </div>
                <div className="font-display text-xl font-extrabold text-[var(--dm-ink)]">
                  {activeReview.totalScore} / 100
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-2.5 text-xs">
                  <div className="text-[var(--dm-ink-soft)]">Lesen</div>
                  <div className="font-display text-sm font-bold text-[var(--dm-ink)]">
                    {activeReview.readingScore} / 25
                  </div>
                </div>
                <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-2.5 text-xs">
                  <div className="text-[var(--dm-ink-soft)]">Hören</div>
                  <div className="font-display text-sm font-bold text-[var(--dm-ink)]">
                    {activeReview.listeningScore} / 25
                  </div>
                </div>
                <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-2.5 text-xs">
                  <div className="text-[var(--dm-ink-soft)]">Schreiben</div>
                  <div className="font-display text-sm font-bold text-[var(--dm-ink)]">
                    {activeReview.writingScore >= 0 ? `${activeReview.writingScore} / 25` : '—'}
                  </div>
                </div>
                <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-2.5 text-xs">
                  <div className="text-[var(--dm-ink-soft)]">Sprechen</div>
                  <div className="font-display text-sm font-bold text-[var(--dm-ink)]">
                    {activeReview.speakingScore >= 0 ? `${activeReview.speakingScore} / 25` : '—'}
                  </div>
                </div>
              </div>

              {!activeReview.passed && weakSkills.length > 0 && (
                <p className="mt-3 text-xs font-semibold text-[var(--dm-oxblood)]">
                  {t.weakSkillsLabel} {weakSkills.join(', ')}
                </p>
              )}

              {inCooldown && (
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--dm-oxblood)]/40 bg-[var(--dm-paper-raised)] px-3 py-1 text-xs font-bold text-[var(--dm-oxblood)]">
                  <Clock className="h-3.5 w-3.5" />
                  {t.cooldownMsg} {formatCooldownRemaining()}
                </div>
              )}
            </div>
          )}

          {isVerifiedReleased &&
            (activeReview.writingComments.length > 0 ||
              activeReview.speakingComments.length > 0 ||
              activeReview.adminComment) && (
            <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-3">
              <div className="font-display text-xs font-bold tracking-wider text-[var(--dm-oxblood)] uppercase">
                {t.aiFeedbackTitle}
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <div className="text-xs font-bold text-[var(--dm-ink)]">Schreiben</div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[var(--dm-ink-soft)]">
                    {activeReview.writingComments.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                  {activeReview.writingAdvice && (
                    <p className="mt-2 rounded-[6px] bg-[var(--dm-paper-raised)] p-2 text-xs font-medium text-[var(--dm-ink)]">
                      {activeReview.writingAdvice}
                    </p>
                  )}
                </div>
                <div>
                  <div className="text-xs font-bold text-[var(--dm-ink)]">Sprechen</div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[var(--dm-ink-soft)]">
                    {activeReview.speakingComments.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                  {activeReview.speakingAdvice && (
                    <p className="mt-2 rounded-[6px] bg-[var(--dm-paper-raised)] p-2 text-xs font-medium text-[var(--dm-ink)]">
                      {activeReview.speakingAdvice}
                    </p>
                  )}
                </div>
              </div>
              {activeReview.adminComment && (
                <div className="rounded-[8px] border border-[var(--dm-gold)]/50 bg-[var(--dm-gold-soft)] p-3 text-xs text-[var(--dm-ink)]">
                  <strong className="block text-[var(--dm-oxblood)]">{t.adminCommentTitle}:</strong>
                  {activeReview.adminComment}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            {isVerifiedReleased && activeReview.passed && onUnlockNext && (
              <button type="button" onClick={onUnlockNext} className="btn flex items-center gap-2">
                <Award className="h-4 w-4" />
                {t.continueNextBtn}
              </button>
            )}
            {(!activeReview.passed && !inCooldown && isVerifiedReleased) ||
            isAdmin ? (
              <button
                type="button"
                onClick={() => setShowAttemptForm(true)}
                className="btn outline small flex items-center gap-1.5"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {t.startFresh}
              </button>
            ) : null}
          </div>
        </div>
      )}

      {showAttemptForm && (
        <div className="space-y-6">
          {/* PART 1: LESEN */}
          <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-4">
            <div className="flex items-center gap-2 font-display text-sm font-bold text-[var(--dm-oxblood)]">
              <BookOpen className="h-4 w-4" />
              {t.readingTab}
            </div>
            {(() => {
              let runningIdx = 0;
              return spec.readingPassages.map((passage, pIdx) => (
                <div key={pIdx} className="space-y-3 border-b border-[var(--dm-line)] pb-4 last:border-b-0 last:pb-0">
                  <h4 className="font-display text-sm font-bold text-[var(--dm-ink)]">
                    {passage.title}
                  </h4>
                  <p className="whitespace-pre-line rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-3 text-xs leading-relaxed text-[var(--dm-ink)]">
                    {passage.text}
                  </p>
                  {passage.questions.map((q) => {
                    const qIndex = runningIdx++;
                    return (
                      <div key={qIndex} className="space-y-1.5">
                        <div className="text-xs font-semibold text-[var(--dm-ink)]">
                          Q{qIndex + 1}. {q.prompt}
                        </div>
                        <div className="grid gap-1.5 sm:grid-cols-2">
                          {q.options.map((opt, optIdx) => (
                            <label
                              key={optIdx}
                              className={`flex cursor-pointer items-center gap-2 rounded-[8px] border px-3 py-2 text-xs transition ${
                                readingAnswers[qIndex] === optIdx
                                  ? 'border-[var(--dm-oxblood)] bg-[var(--dm-gold-soft)] font-semibold'
                                  : 'border-[var(--dm-line)] bg-[var(--dm-paper-raised)]'
                              }`}
                            >
                              <input
                                type="radio"
                                name={`read_q_${spec.key}_${qIndex}`}
                                checked={readingAnswers[qIndex] === optIdx}
                                onChange={() =>
                                  setReadingAnswers((prev) => ({ ...prev, [qIndex]: optIdx }))
                                }
                              />
                              <span>{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ));
            })()}
          </div>

          {/* PART 2: HÖREN */}
          <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-4">
            <div className="flex items-center gap-2 font-display text-sm font-bold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
              <Headphones className="h-4 w-4" />
              {t.listeningTab}
            </div>
            {spec.listeningItems.map((item, idx) => {
              const clipActive = isClipActive(audioState, item.audioScript, spec.level, 'listening');
              const isLoading = clipActive && audioState.status === 'loading';
              const isPlayingNormal =
                clipActive && audioState.status === 'playing' && audioState.rate >= 0.9;
              const isPausedNormal =
                clipActive && audioState.status === 'paused' && audioState.rate >= 0.9;
              const isPlayingSlow =
                clipActive && audioState.status === 'playing' && audioState.rate < 0.9;
              const isDialogue = hasDialogueSpeakers(item.audioScript);

              return (
                <div
                  key={idx}
                  className="space-y-2 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-[var(--dm-ink)]">
                        Audio {idx + 1} · {item.prompt}
                      </span>
                      {isDialogue && (
                        <span className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--dm-forest)]/30 bg-[var(--dm-forest-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
                          <Users className="h-3 w-3" />
                          {lang === 'fr' ? '2 voix' : lang === 'de' ? '2 Sprecher' : '2 speakers'}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          playAudio(item.audioScript, {
                            level: spec.level,
                            rate: 0.98,
                            mode: 'listening',
                          })
                        }
                        className="btn small flex items-center gap-1.5"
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
                            ? lang === 'fr'
                              ? 'Pause'
                              : lang === 'de'
                                ? 'Pause'
                                : 'Pause'
                            : isPausedNormal
                              ? lang === 'fr'
                                ? 'Reprendre'
                                : lang === 'de'
                                  ? 'Weiter'
                                  : 'Resume'
                              : t.playAudio}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          playAudio(item.audioScript, {
                            level: spec.level,
                            rate: 0.78,
                            mode: 'listening',
                          })
                        }
                        className={`btn outline small flex items-center gap-1 ${
                          isPlayingSlow ? 'border-[var(--dm-oxblood)] text-[var(--dm-oxblood)]' : ''
                        }`}
                      >
                        {isPlayingSlow ? <Pause className="h-3 w-3" /> : null}
                        {t.playSlow}
                      </button>
                      {clipActive && (audioState.status === 'playing' || audioState.status === 'paused') && (
                        <button
                          type="button"
                          onClick={stopAudio}
                          aria-label="Stop audio"
                          className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-1.5 text-[var(--dm-ink-soft)] hover:border-[var(--dm-oxblood)] hover:text-[var(--dm-oxblood)]"
                        >
                          <Square className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {item.options.map((opt, optIdx) => (
                    <label
                      key={optIdx}
                      className={`flex cursor-pointer items-center gap-2 rounded-[8px] border px-3 py-2 text-xs transition ${
                        listeningAnswers[idx] === optIdx
                          ? 'border-[var(--dm-forest)] bg-[var(--dm-forest-soft)] font-semibold'
                          : 'border-[var(--dm-line)] bg-[var(--dm-paper)]'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`listen_q_${spec.key}_${idx}`}
                        checked={listeningAnswers[idx] === optIdx}
                        onChange={() =>
                          setListeningAnswers((prev) => ({ ...prev, [idx]: optIdx }))
                        }
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
              );
            })}
          </div>

          {/* PART 3: SCHREIBEN */}
          <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-3">
            <div className="flex items-center gap-2 font-display text-sm font-bold text-[var(--dm-oxblood)]">
              <PenLine className="h-4 w-4" />
              {t.writingTab}
            </div>
            <p className="text-xs font-semibold text-[var(--dm-ink)]">{spec.writingPrompt}</p>
            <textarea
              rows={5}
              maxLength={4000}
              value={writingText}
              onChange={(e) => setWritingText(e.target.value)}
              placeholder={t.writingPlaceholder}
              className="w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-3 text-sm text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
            />
            <div className="text-right text-[11px] text-[var(--dm-ink-soft)]">
              {writingText.length} / 4000 {t.charsCount}
            </div>
          </div>

          {/* PART 4: SPRECHEN */}
          <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4 space-y-3">
            <div className="flex items-center gap-2 font-display text-sm font-bold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
              <Mic className="h-4 w-4" />
              {t.speakingTab}
            </div>
            <p className="text-xs font-semibold text-[var(--dm-ink)]">{spec.speakingPrompt}</p>

            <div className="flex flex-wrap items-center gap-3">
              {!recording ? (
                <button
                  type="button"
                  onClick={startRecording}
                  className="btn small flex items-center gap-2"
                >
                  <Mic className="h-4 w-4" />
                  {t.recStart}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopRecording}
                  className="btn small flex items-center gap-2 bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white"
                >
                  <Square className="h-3.5 w-3.5" />
                  {t.recStop} ({recSeconds}s / 40s)
                </button>
              )}
              {audioDataUrl && (
                <span className="text-xs font-semibold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
                  ✓ {t.recReady}
                </span>
              )}
            </div>

            {recError && <p className="text-xs font-semibold text-[var(--dm-oxblood)]">{recError}</p>}

            {audioDataUrl && (
              <audio controls src={audioDataUrl} className="w-full max-w-md" />
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--dm-ink-soft)]">
                {t.speakingTranscriptLabel}
              </label>
              <textarea
                rows={2}
                maxLength={4000}
                value={speakingTranscript}
                onChange={(e) => setSpeakingTranscript(e.target.value)}
                placeholder={t.speakingTranscriptPlaceholder}
                className="w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-2.5 text-xs text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
              />
            </div>
          </div>

          {submitError && (
            <div className="rounded-[8px] border border-[var(--dm-oxblood)]/40 bg-[var(--dm-oxblood)]/10 px-3 py-2 text-xs font-semibold text-[var(--dm-oxblood)]">
              {submitError}
            </div>
          )}

          <button
            type="button"
            disabled={submitting || recording}
            onClick={handleSubmitExam}
            className="btn flex w-full items-center justify-center gap-2 py-3 disabled:opacity-60 sm:w-auto"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {submitting ? t.submitting : t.submitExam}
          </button>
        </div>
      )}
    </div>
  );
}

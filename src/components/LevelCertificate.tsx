import { Award, Download, Printer, ShieldAlert } from 'lucide-react';
import { downloadCertificatePdf } from '../lib/certificatePdf';
import { type CertificateRecord, type ExamSubmissionRecord } from '../lib/firestoreSync';
import { type AppLang } from '../lib/progressStore';

interface LevelCertificateProps {
  certificate: CertificateRecord;
  lang: AppLang;
  submission?: ExamSubmissionRecord | null;
}

const CERT_COPY = {
  fr: {
    headingLevel: 'Certificat de fin de niveau DER Deutschmentor',
    subLevel: 'Attestation pédagogique de réussite complète du parcours Premium',
    headingResult: 'Certificat de résultat d’examen — DER Deutschmentor',
    subResult: 'Attestation officielle interne vérifiée et transférée par l’administration',
    awardedTo: 'Décerné à',
    completedTextLevel:
      'pour avoir validé l’ensemble des modules, examens checkpoints et l’examen final quatre compétences (Lesen, Hören, Schreiben, Sprechen) du niveau',
    completedTextResult:
      'pour avoir complété et soumis l’examen quatre compétences (Lesen, Hören, Schreiben, Sprechen) avec vérification et correction de l’administration :',
    scoreLabel: 'Score vérifié',
    dateLabel: 'Date d’émission',
    numberLabel: 'Référence',
    verifiedBadge: 'Vérifié & transféré par l’Admin',
    passedStatus: 'Réussi / Validé',
    reviewedStatus: 'Corrigé & certifié',
    signerTitle: 'Direction Pédagogique & Validation Officielle',
    disclaimer:
      'Document pédagogique interne DER Deutschmentor. Il atteste vos résultats vérifiés sur la plateforme et ne remplace pas un diplôme officiel Goethe-Zertifikat, telc ou ÖSD.',
    downloadBtn: 'Télécharger en PDF',
    printBtn: 'Imprimer',
  },
  en: {
    headingLevel: 'Certificat de fin de niveau DER Deutschmentor',
    subLevel: 'Certificate of Completion — DER Deutschmentor Premium Track',
    headingResult: 'Verified Exam Result Certificate — DER Deutschmentor',
    subResult: 'Official internal exam result record verified & transferred by Admin',
    awardedTo: 'Awarded to',
    completedTextLevel:
      'for completing every required module, checkpoint exam, and the four-skill final exam (Lesen, Hören, Schreiben, Sprechen) at CEFR level',
    completedTextResult:
      'for completing and submitting the four-skill evaluation (Lesen, Hören, Schreiben, Sprechen) verified and corrected by Admin for:',
    scoreLabel: 'Verified Score',
    dateLabel: 'Issue Date',
    numberLabel: 'Certificate ID',
    verifiedBadge: 'Admin Verified & Transferred',
    passedStatus: 'Passed / Validated',
    reviewedStatus: 'Graded & Certified',
    signerTitle: 'Lead Instructor & Academic Verification',
    disclaimer:
      'Internal DER Deutschmentor record: certifies your admin-verified platform result. It is not an official Goethe-Zertifikat, telc, or ÖSD diploma.',
    downloadBtn: 'Download PDF',
    printBtn: 'Print',
  },
  de: {
    headingLevel: 'Certificat de fin de niveau DER Deutschmentor',
    subLevel: 'Abschlussbescheinigung für den strukturierten Premium-Deutschkurs',
    headingResult: 'Verifiziertes Prüfungs-Ergebniszertifikat — DER Deutschmentor',
    subResult: 'Offizielle interne Ergebnisbescheinigung nach Admin-Prüfung übertragen',
    awardedTo: 'Verliehen an',
    completedTextLevel:
      'für den erfolgreichen Abschluss aller Module, Zwischenprüfungen und der vierteiligen Abschlussprüfung (Lesen, Hören, Schreiben, Sprechen) auf dem Niveau',
    completedTextResult:
      'für das Ablegen der vierteiligen Prüfung (Lesen, Hören, Schreiben, Sprechen) mit offizieller KI-/Admin-Korrektur für:',
    scoreLabel: 'Geprüfte Punktzahl',
    dateLabel: 'Ausstellungsdatum',
    numberLabel: 'Zertifikats-Nr.',
    verifiedBadge: 'Vom Admin verifiziert & übertragen',
    passedStatus: 'Bestanden / Validiert',
    reviewedStatus: 'Geprüft & zertifiziert',
    signerTitle: 'Kursleitung & Akademische Prüfung',
    disclaimer:
      'Internes DER Deutschmentor Dokument: bescheinigt dein vom Admin geprüftes Ergebnis und ersetzt kein offizielles Goethe-, telc- oder ÖSD-Zertifikat.',
    downloadBtn: 'Als PDF herunterladen',
    printBtn: 'Drucken',
  },
};

export function LevelCertificate({ certificate, lang, submission }: LevelCertificateProps) {
  const t = CERT_COPY[lang];
  const isLevelCert = certificate.certType === 'level' && certificate.examType === 'final' && certificate.passed;
  const heading = isLevelCert ? t.headingLevel : t.headingResult;
  const sub = isLevelCert ? t.subLevel : t.subResult;
  const dateStr = certificate.issuedAtMs
    ? new Date(certificate.issuedAtMs).toLocaleDateString(
        lang === 'de' ? 'de-DE' : lang === 'fr' ? 'fr-FR' : 'en-GB',
        { year: 'numeric', month: 'long', day: 'numeric' },
      )
    : new Date().toLocaleDateString();

  const hasSkillBreakdown =
    Boolean(submission) &&
    submission!.readingScore >= 0 &&
    submission!.listeningScore >= 0 &&
    submission!.writingScore >= 0 &&
    submission!.speakingScore >= 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-bold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
          <Award className="h-5 w-5 text-[var(--dm-gold)]" />
          <span>{heading}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => downloadCertificatePdf(certificate, lang, submission)}
            className="btn small flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            {t.downloadBtn}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn outline small flex items-center gap-2"
          >
            <Printer className="h-4 w-4" />
            {t.printBtn}
          </button>
        </div>
      </div>

      <div
        id="dm-certificate-print"
        className="relative overflow-hidden rounded-[12px] border-2 border-[#1D4ED8] bg-white p-6 text-[#0F172A] shadow-lg sm:p-10"
      >
        <div className="pointer-events-none absolute inset-3 rounded-[8px] border border-[#1D4ED8]/25" />

        <div className="relative z-10 text-center">
          <div className="font-display text-xs font-bold tracking-[0.22em] text-[#1D4ED8] uppercase">
            DER Deutschmentor · {t.verifiedBadge}
          </div>
          <h2 className="serif mt-2 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-1 text-xs font-medium text-[#475569]">{sub}</p>

          <div className="mx-auto my-6 h-0.5 w-24 bg-[#0284C7]" />

          <p className="text-xs font-semibold tracking-wider text-[#475569] uppercase">
            {t.awardedTo}
          </p>
          <div className="serif mt-1.5 text-2xl font-extrabold text-[#1D4ED8] sm:text-4xl">
            {certificate.studentName}
          </div>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#334155]">
            {isLevelCert ? t.completedTextLevel : t.completedTextResult}{' '}
            <span className="inline-block rounded-[6px] border border-[#0284C7] bg-[#EFF6FF] px-2.5 py-0.5 font-display font-bold text-[#1D4ED8]">
              {isLevelCert
                ? `CEFR ${certificate.level}`
                : `${certificate.examTitle || `Checkpoint ${certificate.checkpointNumber}`} (CEFR ${certificate.level})`}
            </span>
          </p>

          <div className="mx-auto mt-7 max-w-lg rounded-[10px] border border-[#DBE4F0] bg-[#F8FAFC] p-4 text-left">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <div className="text-[11px] font-semibold text-[#475569]">{t.scoreLabel}</div>
                <div
                  className={`font-display mt-0.5 text-lg font-extrabold ${
                    certificate.passed ? 'text-[#059669]' : 'text-[#1D4ED8]'
                  }`}
                >
                  {certificate.score} / 100
                </div>
                <div className="text-[10px] font-bold uppercase text-[#475569]">
                  {certificate.passed ? t.passedStatus : t.reviewedStatus}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[#475569]">{t.dateLabel}</div>
                <div className="font-display mt-0.5 text-sm font-bold text-[#0F172A]">{dateStr}</div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[#475569]">{t.numberLabel}</div>
                <div className="font-display mt-0.5 text-xs font-bold text-[#1D4ED8]">
                  {certificate.certNumber}
                </div>
              </div>
            </div>
            {hasSkillBreakdown && submission && (
              <div className="mt-3 flex flex-wrap items-center justify-center gap-3 border-t border-[#DBE4F0] pt-2.5 text-xs font-bold text-[#1E3A8A]">
                <span>Lesen: {submission.readingScore}/25</span>
                <span>Hören: {submission.listeningScore}/25</span>
                <span>Schreiben: {submission.writingScore}/25</span>
                <span>Sprechen: {submission.speakingScore}/25</span>
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-[#DBE4F0] pt-5 text-left">
            <div>
              <div className="serif text-base font-bold text-[#0F172A]">Formateur Principal DER DEUTSCHMENTOR</div>
              <div className="text-xs text-[#475569]">{t.signerTitle}</div>
            </div>
            <div className="flex max-w-md items-start gap-2 rounded-[8px] border border-[#DBE4F0] bg-[#EFF6FF] px-3 py-2 text-[11px] leading-snug text-[#475569]">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
              <span>{t.disclaimer}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

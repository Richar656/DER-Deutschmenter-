import { Award, CheckCircle2, Clock, Download, Eye, FileText, ShieldCheck, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { type PremiumLevelCode } from '../data/premiumTypes';
import { downloadCertificatePdf } from '../lib/certificatePdf';
import {
  type CertificateRecord,
  type ExamSubmissionRecord,
  subscribeOwnCertificates,
  subscribeOwnExamSubmissions,
} from '../lib/firestoreSync';
import { type AppLang, getAppLang, subscribeLangUpdates } from '../lib/progressStore';
import { useFirebaseAuthSync } from './AuthPanel';
import { LevelCertificate } from './LevelCertificate';
import { openPrivacyPolicyModal } from './PrivacyPolicyModal';

const COPY: Record<
  AppLang,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    verifyEmailTitle: string;
    verifyEmailDesc: string;
    emptyTitle: string;
    emptyDesc: string;
    goPremiumBtn: string;
    allLevels: string;
    pendingBadge: (n: number) => string;
    typeLevel: string;
    typeResult: string;
    passed: string;
    certified: string;
    scoreLabel: string;
    issuedLabel: string;
    certIdLabel: string;
    viewBtn: string;
    closeBtn: string;
    downloadPdfBtn: string;
    skillsSummary: (r: number, l: number, w: number, s: number) => string;
    privacyLink: string;
  }
> = {
  en: {
    eyebrow: 'CERTIFICATES',
    title: 'My Verified Exam Certificates',
    subtitle:
      'View and download PDF certificates for every Checkpoint and Final Exam verified by your instructor.',
    verifyEmailTitle: 'Verify your email to access cloud certificates',
    verifyEmailDesc:
      'Click the verification link sent to your inbox so your verified exam result certificates can sync here.',
    emptyTitle: 'No verified certificates yet',
    emptyDesc:
      'Once you complete a Checkpoint or Final Exam and Admin verifies your writing and speaking, your official PDF Result or Level Certificate will appear right here.',
    goPremiumBtn: 'Open Courses & Checkpoints →',
    allLevels: 'All levels',
    pendingBadge: (n) =>
      `${n} submitted exam${n === 1 ? '' : 's'} awaiting Admin verification`,
    typeLevel: 'Level Certificate',
    typeResult: 'Exam Result Certificate',
    passed: 'Passed',
    certified: 'Verified Result',
    scoreLabel: 'Score',
    issuedLabel: 'Issued',
    certIdLabel: 'Certificate ID',
    viewBtn: 'View',
    closeBtn: 'Close Preview',
    downloadPdfBtn: 'Download PDF',
    skillsSummary: (r, l, w, s) =>
      `Lesen ${r}/25 · Hören ${l}/25 · Schreiben ${w}/25 · Sprechen ${s}/25`,
    privacyLink: 'Data & Certificate Privacy Policy',
  },
  fr: {
    eyebrow: 'CERTIFICATS',
    title: 'Mes certificats d’examen vérifiés',
    subtitle:
      'Consultez et téléchargez en PDF vos certificats pour chaque Checkpoint et Examen Final vérifié par l’administration.',
    verifyEmailTitle: 'Vérifiez votre e-mail pour afficher vos certificats',
    verifyEmailDesc:
      'Cliquez sur le lien reçu par e-mail afin de synchroniser vos certificats vérifiés.',
    emptyTitle: 'Aucun certificat vérifié pour le moment',
    emptyDesc:
      'Dès qu’un examen Checkpoint ou Final est corrigé et validé par l’Admin, votre certificat officiel de résultat (ou de niveau) téléchargeable en PDF apparaît ici.',
    goPremiumBtn: 'Ouvrir Cours & Checkpoints →',
    allLevels: 'Tous les niveaux',
    pendingBadge: (n) =>
      `${n} examen${n === 1 ? '' : 's'} en attente de vérification Admin`,
    typeLevel: 'Certificat de Niveau',
    typeResult: 'Certificat de Résultat',
    passed: 'Réussi',
    certified: 'Résultat vérifié',
    scoreLabel: 'Score',
    issuedLabel: 'Émis le',
    certIdLabel: 'Référence',
    viewBtn: 'Afficher',
    closeBtn: 'Fermer l’aperçu',
    downloadPdfBtn: 'Télécharger PDF',
    skillsSummary: (r, l, w, s) =>
      `Lesen ${r}/25 · Hören ${l}/25 · Schreiben ${w}/25 · Sprechen ${s}/25`,
    privacyLink: 'Confidentialité des données & certificats',
  },
  de: {
    eyebrow: 'ZERTIFIKATE',
    title: 'Meine verifizierten Prüfungszertifikate',
    subtitle:
      'Sieh dir alle vom Admin geprüften Ergebnis- und Niveauzertifikate an und lade sie direkt als PDF herunter.',
    verifyEmailTitle: 'E-Mail bestätigen, um Zertifikate zu laden',
    verifyEmailDesc:
      'Bestätige deine E-Mail-Adresse über den gesendeten Link, um deine Cloud-Zertifikate anzuzeigen.',
    emptyTitle: 'Noch keine verifizierten Zertifikate',
    emptyDesc:
      'Sobald eine Zwischenprüfung oder Abschlussprüfung vom Admin geprüft und freigegeben wurde, erscheint dein PDF-Zertifikat automatisch hier.',
    goPremiumBtn: 'Kurse & Checkpoints öffnen →',
    allLevels: 'Alle Niveaus',
    pendingBadge: (n) =>
      `${n} abgegebene Prüfung${n === 1 ? '' : 'en'} warten auf Admin-Prüfung`,
    typeLevel: 'Niveau-Zertifikat',
    typeResult: 'Ergebnis-Zertifikat',
    passed: 'Bestanden',
    certified: 'Geprüftes Ergebnis',
    scoreLabel: 'Ergebnis',
    issuedLabel: 'Ausgestellt',
    certIdLabel: 'Zertifikats-Nr.',
    viewBtn: 'Ansehen',
    closeBtn: 'Vorschau schließen',
    downloadPdfBtn: 'PDF herunterladen',
    skillsSummary: (r, l, w, s) =>
      `Lesen ${r}/25 · Hören ${l}/25 · Schreiben ${w}/25 · Sprechen ${s}/25`,
    privacyLink: 'Datenschutz für Prüfungen & Zertifikate',
  },
};

export function StudentCertificatesSection() {
  const { user, authReady } = useFirebaseAuthSync();
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [submissions, setSubmissions] = useState<ExamSubmissionRecord[]>([]);
  const [levelFilter, setLevelFilter] = useState<'ALL' | PremiumLevelCode>('ALL');
  const [previewCertId, setPreviewCertId] = useState<string | null>(null);

  useEffect(() => {
    return subscribeLangUpdates(() => {
      setLang(getAppLang());
    });
  }, []);

  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) {
      setCertificates([]);
      setSubmissions([]);
      return;
    }
    const unsubCerts = subscribeOwnCertificates(user, setCertificates);
    const unsubSubs = subscribeOwnExamSubmissions(user, setSubmissions);
    return () => {
      unsubCerts();
      unsubSubs();
    };
  }, [authReady, user]);

  const submissionById = useMemo(() => {
    const map = new Map<string, ExamSubmissionRecord>();
    for (const sub of submissions) {
      map.set(sub.id, sub);
    }
    return map;
  }, [submissions]);

  const pendingCount = useMemo(
    () =>
      submissions.filter(
        (s) => s.status === 'pending_review' || !s.transferredToStudent,
      ).length,
    [submissions],
  );

  const availableLevels = useMemo(() => {
    const set = new Set<PremiumLevelCode>();
    for (const c of certificates) set.add(c.level);
    return (['A1', 'A2', 'B1', 'B2', 'C1'] as PremiumLevelCode[]).filter((lv) =>
      set.has(lv),
    );
  }, [certificates]);

  const visibleCertificates = useMemo(() => {
    if (levelFilter === 'ALL') return certificates;
    return certificates.filter((c) => c.level === levelFilter);
  }, [certificates, levelFilter]);

  const activePreviewCert = useMemo(
    () => certificates.find((c) => c.id === previewCertId) ?? null,
    [certificates, previewCertId],
  );

  const activePreviewSub = activePreviewCert
    ? submissionById.get(activePreviewCert.submissionId) ?? null
    : null;

  if (!authReady || !user) return null;

  const t = COPY[lang];

  return (
    <section
      id="student-certificates-section"
      aria-labelledby="student-certificates-heading"
      className="card mt-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="eyebrow flex items-center gap-1.5">
            <Award className="h-3.5 w-3.5" />
            {t.eyebrow}
          </div>
          <h3
            id="student-certificates-heading"
            className="font-display mt-1 text-lg font-bold text-[var(--dm-ink)]"
          >
            {t.title}
          </h3>
          <p className="mt-0.5 text-sm text-[var(--dm-ink-soft)]">{t.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {pendingCount > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--dm-oxblood)]/30 bg-[var(--dm-gold-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--dm-oxblood)]">
              <Clock className="h-3.5 w-3.5" />
              {t.pendingBadge(pendingCount)}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-1.5 text-xs font-bold text-[var(--dm-ink)]">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--dm-forest)]" />
            {certificates.length}
          </span>
        </div>
      </div>

      {!user.emailVerified ? (
        <div className="mt-4 rounded-[10px] border border-[var(--dm-oxblood)]/30 bg-[var(--dm-gold-soft)] p-4 text-xs">
          <div className="font-display font-bold text-[var(--dm-oxblood)]">
            {t.verifyEmailTitle}
          </div>
          <p className="mt-1 text-[var(--dm-ink)]">{t.verifyEmailDesc}</p>
        </div>
      ) : certificates.length === 0 ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-dashed border-[var(--dm-line)] bg-[var(--dm-paper)] p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)]">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-sm font-bold text-[var(--dm-ink)]">
                {t.emptyTitle}
              </div>
              <p className="mt-0.5 max-w-xl text-xs text-[var(--dm-ink-soft)]">
                {t.emptyDesc}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent('dm-navigate', { detail: { page: 'premium' } }),
              )
            }
            className="btn small outline shrink-0"
          >
            {t.goPremiumBtn}
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {availableLevels.length > 1 && (
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setLevelFilter('ALL')}
                className={`font-display rounded-[8px] border px-3 py-1 text-xs font-semibold transition ${
                  levelFilter === 'ALL'
                    ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white dark:text-[#0B1120]'
                    : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                }`}
              >
                {t.allLevels} ({certificates.length})
              </button>
              {availableLevels.map((lv) => (
                <button
                  key={lv}
                  type="button"
                  onClick={() => setLevelFilter(lv)}
                  className={`font-display rounded-[8px] border px-3 py-1 text-xs font-semibold transition ${
                    levelFilter === lv
                      ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white dark:text-[#0B1120]'
                      : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                  }`}
                >
                  {lv}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {visibleCertificates.map((cert) => {
              const isLevelCert =
                cert.certType === 'level' &&
                cert.examType === 'final' &&
                cert.passed;
              const sub = submissionById.get(cert.submissionId);
              const dateStr = cert.issuedAtMs
                ? new Date(cert.issuedAtMs).toLocaleDateString(
                    lang === 'de' ? 'de-DE' : lang === 'fr' ? 'fr-FR' : 'en-GB',
                    { year: 'numeric', month: 'short', day: 'numeric' },
                  )
                : '';
              const isPreviewOpen = previewCertId === cert.id;

              return (
                <article
                  key={cert.id}
                  className={`flex flex-col justify-between rounded-[12px] border p-4 transition ${
                    isLevelCert
                      ? 'border-[var(--dm-oxblood)]/45 bg-[var(--dm-gold-soft)]/55'
                      : 'border-[var(--dm-line)] bg-[var(--dm-paper)]'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-display rounded-[6px] bg-[var(--dm-oxblood)] px-2 py-0.5 text-[11px] font-extrabold text-white dark:text-[#0B1120]">
                          {cert.level}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--dm-oxblood)]">
                          {isLevelCert ? t.typeLevel : t.typeResult}
                        </span>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 rounded-[6px] px-2 py-0.5 text-[11px] font-bold ${
                          cert.passed
                            ? 'bg-[var(--dm-forest-soft)] text-[var(--dm-forest)] dark:text-[#A6D3BF]'
                            : 'bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)]'
                        }`}
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        {cert.passed ? t.passed : t.certified}
                      </span>
                    </div>

                    <h4 className="font-display mt-2 text-sm font-extrabold text-[var(--dm-ink)]">
                      {cert.examTitle}
                    </h4>

                    <div className="mt-2.5 grid grid-cols-3 gap-2 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-2.5 text-xs">
                      <div>
                        <div className="text-[10px] font-semibold text-[var(--dm-ink-soft)]">
                          {t.scoreLabel}
                        </div>
                        <div className="font-display font-extrabold text-[var(--dm-ink)]">
                          {cert.score}/100
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] font-semibold text-[var(--dm-ink-soft)]">
                          {t.issuedLabel}
                        </div>
                        <div className="font-semibold text-[var(--dm-ink)]">
                          {dateStr || '—'}
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] font-semibold text-[var(--dm-ink-soft)]">
                          {t.certIdLabel}
                        </div>
                        <div className="truncate font-mono text-[11px] font-bold text-[var(--dm-oxblood)]">
                          {cert.certNumber}
                        </div>
                      </div>
                    </div>

                    {sub &&
                      sub.readingScore >= 0 &&
                      sub.listeningScore >= 0 &&
                      sub.writingScore >= 0 &&
                      sub.speakingScore >= 0 && (
                        <div className="mt-2 text-[11px] font-medium text-[var(--dm-ink-soft)]">
                          {t.skillsSummary(
                            sub.readingScore,
                            sub.listeningScore,
                            sub.writingScore,
                            sub.speakingScore,
                          )}
                        </div>
                      )}
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[var(--dm-line)] pt-3">
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewCertId(isPreviewOpen ? null : cert.id)
                      }
                      className="btn outline small inline-flex items-center gap-1.5"
                    >
                      {isPreviewOpen ? (
                        <X className="h-3.5 w-3.5" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" />
                      )}
                      {isPreviewOpen ? t.closeBtn : t.viewBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadCertificatePdf(cert, lang, sub)}
                      className="btn small inline-flex items-center gap-1.5"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {t.downloadPdfBtn}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {activePreviewCert && (
            <div className="mt-4 rounded-[12px] border-2 border-[var(--dm-oxblood)]/35 bg-[var(--dm-paper)] p-4 sm:p-5">
              <div className="mb-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => setPreviewCertId(null)}
                  className="btn outline small inline-flex items-center gap-1"
                >
                  <X className="h-3.5 w-3.5" />
                  {t.closeBtn}
                </button>
              </div>
              <LevelCertificate
                certificate={activePreviewCert}
                lang={lang}
                submission={activePreviewSub}
              />
            </div>
          )}
        </div>
      )}

      <div className="mt-4 flex justify-end border-t border-[var(--dm-line)] pt-3">
        <button
          type="button"
          onClick={openPrivacyPolicyModal}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--dm-ink-soft)] underline-offset-4 transition hover:text-[var(--dm-oxblood)] hover:underline"
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          {t.privacyLink}
        </button>
      </div>
    </section>
  );
}

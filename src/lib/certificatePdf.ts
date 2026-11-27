import { jsPDF } from 'jspdf';
import { type CertificateRecord, type ExamSubmissionRecord } from './firestoreSync';
import { type AppLang } from './progressStore';

function sanitizePdfText(value: string): string {
  return String(value ?? '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2192/g, '->')
    .replace(/\u2265/g, '>=')
    .replace(/\u2264/g, '<=')
    .replace(/\u2713/g, 'OK')
    .replace(/\u00A0/g, ' ')
    .replace(/[^\x20-\x7E\xA1-\xFF]/g, '');
}

const PDF_COPY: Record<
  AppLang,
  {
    verifiedTop: string;
    headingLevel: string;
    subLevel: string;
    headingResult: string;
    subResult: string;
    awardedTo: string;
    completedLevel: string;
    completedResult: string;
    scoreLabel: string;
    dateLabel: string;
    numberLabel: string;
    passedStatus: string;
    reviewedStatus: string;
    skillsLabel: string;
    adminNoteLabel: string;
    signerTitle: string;
    disclaimer: string;
  }
> = {
  fr: {
    verifiedTop: 'DER DEUTSCHMENTOR · VERIFIE & TRANSFERE PAR L’ADMINISTRATION',
    headingLevel: 'Certificat de fin de niveau DER Deutschmentor',
    subLevel: 'Attestation pédagogique de réussite complète du parcours Premium',
    headingResult: 'Certificat de résultat d’examen - DER Deutschmentor',
    subResult: 'Attestation officielle interne vérifiée et transférée par l’administration',
    awardedTo: 'DECERNE A',
    completedLevel:
      'pour avoir validé l’ensemble des modules, examens checkpoints et l’examen final quatre compétences (Lesen, Hören, Schreiben, Sprechen) du niveau :',
    completedResult:
      'pour avoir complété et soumis l’examen quatre compétences (Lesen, Hören, Schreiben, Sprechen) avec vérification et correction de l’administration pour :',
    scoreLabel: 'SCORE VERIFIE',
    dateLabel: "DATE D'EMISSION",
    numberLabel: 'REFERENCE CERTIFICAT',
    passedStatus: 'REUSSI / VALIDE',
    reviewedStatus: 'CORRIGE & CERTIFIE',
    skillsLabel: 'Détail par compétence',
    adminNoteLabel: 'Remarque de vérification',
    signerTitle: 'Direction Pédagogique & Validation Officielle',
    disclaimer:
      'Document pédagogique interne DER Deutschmentor. Il atteste vos résultats vérifiés sur la plateforme et ne remplace pas un diplôme officiel Goethe-Zertifikat, telc ou ÖSD.',
  },
  en: {
    verifiedTop: 'DER DEUTSCHMENTOR · ADMIN VERIFIED & TRANSFERRED',
    headingLevel: 'Certificat de fin de niveau DER Deutschmentor',
    subLevel: 'Certificate of Completion - DER Deutschmentor Premium Track',
    headingResult: 'Verified Exam Result Certificate - DER Deutschmentor',
    subResult: 'Official internal exam result record verified & transferred by Admin',
    awardedTo: 'AWARDED TO',
    completedLevel:
      'for completing every required module, checkpoint exam, and the four-skill final exam (Lesen, Hören, Schreiben, Sprechen) at CEFR level:',
    completedResult:
      'for completing and submitting the four-skill evaluation (Lesen, Hören, Schreiben, Sprechen) verified and corrected by Admin for:',
    scoreLabel: 'VERIFIED SCORE',
    dateLabel: 'ISSUE DATE',
    numberLabel: 'CERTIFICATE ID',
    passedStatus: 'PASSED / VALIDATED',
    reviewedStatus: 'GRADED & CERTIFIED',
    skillsLabel: 'Four-Skill Breakdown',
    adminNoteLabel: 'Admin Verification Note',
    signerTitle: 'Lead Instructor & Academic Verification',
    disclaimer:
      'Internal DER Deutschmentor record: certifies your admin-verified platform result. It is not an official Goethe-Zertifikat, telc, or ÖSD diploma.',
  },
  de: {
    verifiedTop: 'DER DEUTSCHMENTOR · VOM ADMIN VERIFIZIERT & UEBERTRAGEN',
    headingLevel: 'Certificat de fin de niveau DER Deutschmentor',
    subLevel: 'Abschlussbescheinigung für den strukturierten Premium-Deutschkurs',
    headingResult: 'Verifiziertes Prüfungs-Ergebniszertifikat - DER Deutschmentor',
    subResult: 'Offizielle interne Ergebnisbescheinigung nach Admin-Prüfung übertragen',
    awardedTo: 'VERLIEHEN AN',
    completedLevel:
      'für den erfolgreichen Abschluss aller Module, Zwischenprüfungen und der vierteiligen Abschlussprüfung (Lesen, Hören, Schreiben, Sprechen) auf Niveau:',
    completedResult:
      'für das Ablegen der vierteiligen Prüfung (Lesen, Hören, Schreiben, Sprechen) mit offizieller KI-/Admin-Korrektur für:',
    scoreLabel: 'GEPRUEFTE PUNKTZAHL',
    dateLabel: 'AUSSTELLUNGSDATUM',
    numberLabel: 'ZERTIFIKATS-NR.',
    passedStatus: 'BESTANDEN / VALIDIERT',
    reviewedStatus: 'GEPRUEFT & ZERTIFIZIERT',
    skillsLabel: 'Ergebnis nach Fertigkeit',
    adminNoteLabel: 'Hinweis der Kursleitung',
    signerTitle: 'Kursleitung & Akademische Prüfung',
    disclaimer:
      'Internes DER Deutschmentor Dokument: bescheinigt dein vom Admin geprüftes Ergebnis und ersetzt kein offizielles Goethe-, telc- oder ÖSD-Zertifikat.',
  },
};

export function downloadCertificatePdf(
  certificate: CertificateRecord,
  lang: AppLang,
  submission?: ExamSubmissionRecord | null,
): void {
  const t = PDF_COPY[lang];
  const isLevelCert =
    certificate.certType === 'level' && certificate.examType === 'final' && certificate.passed;

  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const pageW = doc.internal.pageSize.getWidth(); // 297mm
  const pageH = doc.internal.pageSize.getHeight(); // 210mm
  const cx = pageW / 2;

  // Clean white sheet
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageW, pageH, 'F');

  // Top decorative accent band
  doc.setFillColor(29, 78, 216); // #1D4ED8
  doc.rect(10, 10, pageW - 20, 3.2, 'F');

  // Double certificate border
  doc.setDrawColor(29, 78, 216);
  doc.setLineWidth(0.9);
  doc.roundedRect(10, 10, pageW - 20, pageH - 20, 3, 3, 'S');

  doc.setDrawColor(147, 197, 253); // #93C5FD
  doc.setLineWidth(0.35);
  doc.roundedRect(14, 14, pageW - 28, pageH - 28, 2, 2, 'S');

  // Brand monogram badge
  doc.setFillColor(29, 78, 216);
  doc.roundedRect(22, 20, 13, 13, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(255, 255, 255);
  doc.text('DM', 28.5, 28.2, { align: 'center' });

  // Verified kicker
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(29, 78, 216);
  doc.text(sanitizePdfText(t.verifiedTop), cx, 26, { align: 'center', charSpace: 0.6 });

  // Main certificate heading
  const heading = isLevelCert ? t.headingLevel : t.headingResult;
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(15, 23, 42);
  doc.text(sanitizePdfText(heading), cx, 39, { align: 'center', maxWidth: pageW - 60 });

  // Subtitle
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text(sanitizePdfText(isLevelCert ? t.subLevel : t.subResult), cx, 47, { align: 'center' });

  // Divider bar
  doc.setFillColor(2, 132, 199); // #0284C7
  doc.rect(cx - 20, 52, 40, 0.9, 'F');

  // Awarded to
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(sanitizePdfText(t.awardedTo), cx, 62, { align: 'center', charSpace: 0.8 });

  // Student name
  doc.setFont('times', 'bold');
  doc.setFontSize(28);
  doc.setTextColor(29, 78, 216);
  doc.text(sanitizePdfText(certificate.studentName || 'Student'), cx, 75, {
    align: 'center',
    maxWidth: pageW - 60,
  });

  // Achievement description
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(51, 65, 85);
  const descLines = doc.splitTextToSize(
    sanitizePdfText(isLevelCert ? t.completedLevel : t.completedResult),
    190,
  );
  doc.text(descLines, cx, 84, { align: 'center' });

  const pillY = 84 + descLines.length * 5.2 + 2;
  const badgeText = sanitizePdfText(
    isLevelCert
      ? `CEFR ${certificate.level}`
      : `${certificate.examTitle || `Checkpoint ${certificate.checkpointNumber}`} (CEFR ${certificate.level})`,
  );
  const pillW = Math.min(pageW - 60, Math.max(66, doc.getTextWidth(badgeText) + 18));
  doc.setFillColor(239, 246, 255); // #EFF6FF
  doc.setDrawColor(2, 132, 199);
  doc.setLineWidth(0.4);
  doc.roundedRect(cx - pillW / 2, pillY, pillW, 9.5, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(29, 78, 216);
  doc.text(badgeText, cx, pillY + 6.4, { align: 'center' });

  // Metrics summary card
  const boxY = pillY + 15;
  const boxW = 216;
  const boxX = cx - boxW / 2;
  const hasSkills =
    submission &&
    submission.readingScore >= 0 &&
    submission.listeningScore >= 0 &&
    submission.writingScore >= 0 &&
    submission.speakingScore >= 0;
  const boxH = hasSkills ? 34 : 24;

  doc.setFillColor(248, 250, 252); // #F8FAFC
  doc.setDrawColor(219, 228, 240); // #DBE4F0
  doc.setLineWidth(0.4);
  doc.roundedRect(boxX, boxY, boxW, boxH, 2.5, 2.5, 'FD');

  const dateStr = certificate.issuedAtMs
    ? new Date(certificate.issuedAtMs).toLocaleDateString(
        lang === 'de' ? 'de-DE' : lang === 'fr' ? 'fr-FR' : 'en-GB',
        { year: 'numeric', month: 'long', day: 'numeric' },
      )
    : new Date().toLocaleDateString();

  // 3 columns inside box
  const col1X = boxX + 8;
  const col2X = boxX + 78;
  const col3X = boxX + 144;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  doc.text(sanitizePdfText(t.scoreLabel), col1X, boxY + 6.5);
  doc.text(sanitizePdfText(t.dateLabel), col2X, boxY + 6.5);
  doc.text(sanitizePdfText(t.numberLabel), col3X, boxY + 6.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  if (certificate.passed) {
    doc.setTextColor(5, 150, 105); // #059669
  } else {
    doc.setTextColor(29, 78, 216);
  }
  doc.text(`${certificate.score} / 100`, col1X, boxY + 13.5);

  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    sanitizePdfText(certificate.passed ? t.passedStatus : t.reviewedStatus),
    col1X,
    boxY + 18.5,
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text(sanitizePdfText(dateStr), col2X, boxY + 13.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(29, 78, 216);
  doc.text(sanitizePdfText(certificate.certNumber), col3X, boxY + 13.5);

  if (hasSkills && submission) {
    doc.setDrawColor(219, 228, 240);
    doc.line(boxX + 6, boxY + 22, boxX + boxW - 6, boxY + 22);
    const skillText = `${t.skillsLabel}: Lesen ${submission.readingScore}/25  |  Hören ${submission.listeningScore}/25  |  Schreiben ${submission.writingScore}/25  |  Sprechen ${submission.speakingScore}/25`;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(30, 58, 138);
    doc.text(sanitizePdfText(skillText), cx, boxY + 29, { align: 'center' });
  }

  // Optional Admin comment summary
  const noteY = boxY + boxH + 6;
  if (submission?.adminComment?.trim() && noteY < 164) {
    const noteText = sanitizePdfText(
      `${t.adminNoteLabel}: ${submission.adminComment.trim().slice(0, 180)}`,
    );
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(noteText, cx, noteY, { align: 'center', maxWidth: 220 });
  }

  // Footer signature & disclaimer
  const footerLineY = pageH - 36;
  doc.setDrawColor(219, 228, 240);
  doc.setLineWidth(0.35);
  doc.line(22, footerLineY, pageW - 22, footerLineY);

  doc.setFont('times', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('Formateur Principal DER DEUTSCHMENTOR', 24, footerLineY + 8);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(sanitizePdfText(t.signerTitle), 24, footerLineY + 13.5);

  doc.setFillColor(239, 246, 255);
  doc.setDrawColor(219, 228, 240);
  doc.roundedRect(pageW - 154, footerLineY + 3, 130, 15, 1.8, 1.8, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  const discLines = doc.splitTextToSize(sanitizePdfText(t.disclaimer), 122);
  doc.text(discLines, pageW - 150, footerLineY + 8);

  const safeFile = (certificate.certNumber || `${certificate.level}-${certificate.id}`)
    .replace(/[^a-zA-Z0-9_-]/g, '-');
  doc.save(`DER-Deutschmentor-${safeFile}.pdf`);
}

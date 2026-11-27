import { Award, Database, FileCheck2, Lock, Mail, ShieldCheck, UserCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { type AppLang, getAppLang, subscribeLangUpdates } from '../lib/progressStore';

interface PolicySection {
  title: string;
  items: string[];
}

interface PolicyStrings {
  kicker: string;
  title: string;
  updated: string;
  intro: string;
  closeLabel: string;
  sections: {
    account: PolicySection;
    exams: PolicySection;
    certificates: PolicySection;
    payments: PolicySection;
    security: PolicySection;
    rights: PolicySection;
  };
  contactBannerTitle: string;
  contactBannerText: string;
}

const POLICY_I18N: Record<AppLang, PolicyStrings> = {
  en: {
    kicker: 'DATA PROTECTION & COMPLIANCE',
    title: 'Privacy Policy — DER Deutschmentor',
    updated: 'Last updated: November 2026',
    intro:
      'DER Deutschmentor is committed to protecting your personal information, learning progress, exam submissions, and verified certificates in accordance with standard data protection principles (including GDPR-aligned transparency, data minimization, and purpose limitation).',
    closeLabel: 'Close',
    sections: {
      account: {
        title: '1. Student Account & Profile Data',
        items: [
          'When you sign in with Google or email/password via Firebase Authentication, we store your user ID, display name, preferred language (EN/FR/DE), and selected CEFR study goal.',
          'Contact PII (email address and optional WhatsApp/phone number) is isolated in a private subcollection accessible only to your verified account and authorized platform administrators.',
          'Email verification is required before cloud synchronization is enabled.',
        ],
      },
      exams: {
        title: '2. Exam Submissions, Audio & AI Evaluation',
        items: [
          'Checkpoint and Final Exam responses—including Lesen/Hören answers, Schreiben essays, Sprechen transcripts, and optional oral audio recordings—are stored in Cloud Firestore under your verified user ID.',
          'Your writing and speaking responses may be processed with Gemini AI solely to generate structured pedagogical corrections and rubric feedback for instructor review.',
          'Unverified draft scores are never treated as final; official grades are released only after review and verification by the Lead Instructor / Admin.',
        ],
      },
      certificates: {
        title: '3. Verified Certificates & Email Delivery',
        items: [
          'Once verified by Admin, your Result Certificate (Checkpoints/exams) or Level Certificate (passed Final Exams) is recorded with a unique certificate reference ID, score out of 100, and issue date.',
          'Official exam result summaries and certificate notifications are sent to your registered email address upon verification.',
          'PDF certificate downloads from your Student Dashboard are generated directly in your browser without exposing your records to third parties.',
        ],
      },
      payments: {
        title: '4. Course Bookings & Payment Processing',
        items: [
          'Premium level bookings store your selected CEFR level, booking status, generated license code, and optional payment reference.',
          'Bank card payments are handled directly by Stripe; DER Deutschmentor never stores raw card numbers or CVV codes.',
        ],
      },
      security: {
        title: '5. Storage, Security & Access Controls',
        items: [
          'All application traffic uses encrypted HTTPS/TLS connections, and persistent records are hosted on Google Cloud Firestore.',
          'Strict Firestore Security Rules enforce owner-only access to personal profiles, daily study logs, exam attempts, and certificates, while restricting grading and activation to verified Admin accounts.',
          'We do not sell, rent, or share student data with third-party advertisers.',
        ],
      },
      rights: {
        title: '6. Your Rights & Data Retention',
        items: [
          'Access & Portability: You can view your exam history, feedback, and download your verified certificates as PDF documents at any time in your Student Dashboard.',
          'Correction & Deletion: You may update your display name and study goal in your profile or request correction/deletion of your account and exam records.',
          'Data is retained only as long as necessary to provide course access, maintain verifiable certificate records, and meet legal obligations.',
        ],
      },
    },
    contactBannerTitle: 'Data Protection Contact',
    contactBannerText:
      'For any privacy, access, or deletion request, contact the DER Deutschmentor administration at njirichardngwa66@gmail.com or via WhatsApp at +237 680 10 58 40.',
  },
  fr: {
    kicker: 'PROTECTION DES DONNÉES & CONFORMITÉ',
    title: 'Politique de confidentialité — DER Deutschmentor',
    updated: 'Dernière mise à jour : Novembre 2026',
    intro:
      'DER Deutschmentor s’engage à protéger vos données personnelles, votre progression pédagogique, vos copies d’examen et vos certificats vérifiés conformément aux standards de protection des données (transparence, minimisation et limitation des finalités alignées sur le RGPD).',
    closeLabel: 'Fermer',
    sections: {
      account: {
        title: '1. Données de compte et profil étudiant',
        items: [
          'Lors de la connexion via Google ou e-mail/mot de passe (Firebase Authentication), nous enregistrons votre identifiant, nom affiché, langue préférée (FR/EN/DE) et objectif CECRL.',
          'Vos informations de contact (adresse e-mail et numéro WhatsApp optionnel) sont isolées dans une sous-collection privée accessible uniquement à votre compte vérifié et à l’administration autorisée.',
          'La vérification de votre adresse e-mail est exigée avant toute synchronisation dans le cloud.',
        ],
      },
      exams: {
        title: '2. Copies d’examen, audio et évaluation IA',
        items: [
          'Vos soumissions aux Checkpoints et à l’Examen Final (réponses Lesen/Hören, textes Schreiben, transcriptions et enregistrements Sprechen) sont stockées dans Cloud Firestore sous votre identifiant vérifié.',
          'Vos productions écrites et orales peuvent être analysées par l’IA Gemini uniquement pour préparer des corrections pédagogiques soumises au contrôle de l’administrateur.',
          'Les résultats officiels et certificats ne sont validés et transférés à l’étudiant qu’après vérification par le Formateur Principal / Admin.',
        ],
      },
      certificates: {
        title: '3. Certificats vérifiés et envoi par e-mail',
        items: [
          'Après validation Admin, votre Certificat de Résultat (Checkpoints/épreuves) ou Certificat de Niveau (Examen Final réussi) est enregistré avec sa référence unique, sa note sur 100 et sa date d’émission.',
          'Les résultats détaillés et la confirmation de certificat sont envoyés à votre adresse e-mail enregistrée après vérification.',
          'Le téléchargement PDF depuis votre tableau de bord étudiant est généré localement dans votre navigateur.',
        ],
      },
      payments: {
        title: '4. Réservations Premium et paiements',
        items: [
          'Les demandes d’activation conservent le niveau choisi, le statut de la réservation, le code licence et la référence de transaction éventuelle.',
          'Les paiements par carte bancaire sont traités directement par Stripe ; DER Deutschmentor ne stocke jamais vos numéros de carte bancaire.',
        ],
      },
      security: {
        title: '5. Stockage, sécurité et contrôle d’accès',
        items: [
          'Toutes les communications sont chiffrées via HTTPS/TLS et les données persistantes sont hébergées sur Google Cloud Firestore.',
          'Des règles de sécurité strictes (Firestore Security Rules) limitent l’accès à vos profils, copies et certificats à vous-même et à l’administrateur vérifié.',
          'Vos données ne sont ni vendues, ni louées, ni transmises à des tiers publicitaires.',
        ],
      },
      rights: {
        title: '6. Vos droits et conservation des données',
        items: [
          'Accès et portabilité : vous pouvez consulter vos résultats vérifiés et télécharger vos certificats en PDF à tout moment depuis votre tableau de bord.',
          'Rectification et suppression : vous pouvez modifier votre nom ou objectif dans votre profil, ou demander la rectification/suppression de votre compte et de vos données.',
          'Les données sont conservées uniquement le temps nécessaire au suivi pédagogique, à l’authenticité des certificats émis et aux obligations légales.',
        ],
      },
    },
    contactBannerTitle: 'Contact Protection des Données',
    contactBannerText:
      'Pour toute demande d’accès, de rectification ou de suppression de données, contactez l’administration DER Deutschmentor par e-mail à njirichardngwa66@gmail.com ou sur WhatsApp au +237 680 10 58 40.',
  },
  de: {
    kicker: 'DATENSCHUTZ & COMPLIANCE',
    title: 'Datenschutzerklärung — DER Deutschmentor',
    updated: 'Stand: November 2026',
    intro:
      'DER Deutschmentor schützt deine persönlichen Daten, Lernfortschritte, Prüfungsergebnisse und verifizierten Zertifikate gemäß gängigen Datenschutzstandards (DSGVO-orientierte Transparenz, Datenminimierung und Zweckbindung).',
    closeLabel: 'Schließen',
    sections: {
      account: {
        title: '1. Konto- und Profildaten',
        items: [
          'Bei der Anmeldung über Google oder E-Mail/Passwort (Firebase Authentication) speichern wir Benutzer-ID, Anzeigename, bevorzugte Sprache (DE/EN/FR) und Lernziel.',
          'Kontaktdaten (E-Mail-Adresse und optionale WhatsApp-Nummer) werden in einer geschützten Unterkollektion gespeichert und sind nur für dich und autorisierte Admins einsehbar.',
          'Vor der Cloud-Synchronisierung ist eine E-Mail-Verifizierung erforderlich.',
        ],
      },
      exams: {
        title: '2. Prüfungsabgaben, Audio & KI-Auswertung',
        items: [
          'Abgaben zu Checkpoints und Abschlussprüfungen (Lesen/Hören, Schreiben-Texte, Sprechen-Transkripte und optionale Audioaufnahmen) werden in Cloud Firestore gespeichert.',
          'Schriftliche und mündliche Beiträge können zur Erstellung strukturierter Korrekturvorschläge über Gemini KI verarbeitet und anschließend vom Admin geprüft werden.',
          'Offizielle Ergebnisse werden erst nach Prüfung und Freigabe durch die Kursleitung veröffentlicht.',
        ],
      },
      certificates: {
        title: '3. Verifizierte Zertifikate & E-Mail-Versand',
        items: [
          'Nach Admin-Freigabe wird dein Ergebnis- oder Niveauzertifikat mit eindeutiger Zertifikatsnummer, Punktzahl (/100) und Ausstellungsdatum gespeichert.',
          'Geprüfte Ergebnisse und Zertifikatshinweise werden per E-Mail an deine registrierte Adresse gesendet.',
          'Der PDF-Download im Lernenden-Dashboard wird direkt in deinem Browser erzeugt.',
        ],
      },
      payments: {
        title: '4. Buchungen & Zahlungsabwicklung',
        items: [
          'Bei Premium-Buchungen werden das gewählte GER-Niveau, der Status, der Lizenzcode und ggf. die Zahlungsreferenz gespeichert.',
          'Kartenzahlungen laufen direkt über Stripe; DER Deutschmentor speichert keine Kreditkartendaten.',
        ],
      },
      security: {
        title: '5. Speicherung, Sicherheit & Zugriffsrechte',
        items: [
          'Sämtliche Verbindungen sind per HTTPS/TLS verschlüsselt; Daten liegen in Google Cloud Firestore.',
          'Strenge Firestore-Sicherheitsregeln beschränken den Zugriff auf deine Daten ausschließlich auf dich und verifizierte Administratoren.',
          'Es erfolgt keine Weitergabe oder kein Verkauf von Daten zu Werbezwecken.',
        ],
      },
      rights: {
        title: '6. Deine Rechte & Speicherdauer',
        items: [
          'Auskunft & Übertragbarkeit: Du kannst deine Ergebnisse jederzeit einsehen und verifizierte Zertifikate als PDF herunterladen.',
          'Berichtigung & Löschung: Du kannst Profildaten selbst aktualisieren oder die Löschung deines Kontos beantragen.',
          'Daten werden nur so lange gespeichert, wie es für Kurszugang, Zertifikatsnachweise und gesetzliche Pflichten nötig ist.',
        ],
      },
    },
    contactBannerTitle: 'Datenschutz-Kontakt',
    contactBannerText:
      'Bei Fragen zum Datenschutz oder Löschanträgen kontaktiere uns unter njirichardngwa66@gmail.com oder per WhatsApp unter +237 680 10 58 40.',
  },
};

export function openPrivacyPolicyModal(): void {
  window.dispatchEvent(new CustomEvent('dm-open-privacy'));
}

export function PrivacyPolicyModal() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<AppLang>(() => getAppLang());

  useEffect(() => {
    const unsubLang = subscribeLangUpdates(() => setLang(getAppLang()));
    const onOpen = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('dm-open-privacy', onOpen);
    document.addEventListener('keydown', onKey);
    return () => {
      unsubLang();
      window.removeEventListener('dm-open-privacy', onOpen);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  if (!open) return null;

  const t = POLICY_I18N[lang];
  const sectionRows = [
    { icon: UserCheck, data: t.sections.account },
    { icon: FileCheck2, data: t.sections.exams },
    { icon: Award, data: t.sections.certificates },
    { icon: Database, data: t.sections.payments },
    { icon: Lock, data: t.sections.security },
    { icon: ShieldCheck, data: t.sections.rights },
  ];

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[16px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-6 text-[var(--dm-ink)] shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--dm-line)] pb-4">
          <div>
            <div className="eyebrow flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" />
              {t.kicker}
            </div>
            <h2
              id="privacy-modal-title"
              className="serif mt-1 text-2xl font-bold text-[var(--dm-ink)]"
            >
              {t.title}
            </h2>
            <div className="mt-1 text-xs font-semibold text-[var(--dm-ink-soft)]">
              {t.updated}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.closeLabel}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)] transition hover:border-[var(--dm-oxblood)] hover:text-[var(--dm-oxblood)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[var(--dm-ink-soft)]">
          {t.intro}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {sectionRows.map(({ icon: Icon, data }) => (
            <section
              key={data.title}
              className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)]">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="font-display text-sm font-bold text-[var(--dm-ink)]">
                  {data.title}
                </h3>
              </div>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--dm-ink-soft)]">
                {data.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[var(--dm-oxblood)]/30 bg-[var(--dm-gold-soft)] p-4">
          <div className="flex items-start gap-2.5">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--dm-oxblood)]" />
            <div>
              <div className="font-display text-xs font-bold text-[var(--dm-oxblood)]">
                {t.contactBannerTitle}
              </div>
              <p className="mt-0.5 text-xs text-[var(--dm-ink)]">
                {t.contactBannerText}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="btn small shrink-0"
          >
            {t.closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

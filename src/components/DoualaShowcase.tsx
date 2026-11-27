import { useEffect, useState } from 'react';
import {
  type CourseSettingsRecord,
  DEFAULT_COURSE_SETTINGS,
  subscribeCourseSettings,
} from '../lib/firestoreSync';
import { type AppLang, getAppLang, subscribeLangUpdates } from '../lib/progressStore';
import { StoreDownloadBadges } from './PWAInstallUI';

const COPY: Record<
  AppLang,
  {
    principlesTitle: string;
    principles: Array<{ title: string; desc: string }>;
    numbersFacts: Array<{ num: string; label: string }>;
    welcomePrefix: string;
    welcomeBrand: string;
    welcomeLead: string;
    welcomeBody: string;
    welcomeCta: string;
    whyTitle: string;
    whySub: string;
    whyItems: string[];
    promisesTitle: string;
    promisesSub: string;
    promises: string[];
    communityTitle: string;
    classroomSlot: string;
    trainerEyebrow: string;
    trainerName: string;
    trainerBio: string;
    testimonialsTitle: string;
    testimonials: Array<{ quote: string; author: string }>;
    cityLine: string;
    whatsappBtn: string;
    payKicker: string;
    payTitle: string;
    payIntro: string;
    steps: Array<{ title: string; desc: string }>;
    accountLabel: string;
    copyBtn: string;
    copiedBtn: string;
    recapTitle: string;
    recapItems: string[];
    noteText: string;
    whatsappProof: string;
    faqItems: Array<{ q: string; a: string }>;
  }
> = {
  fr: {
    principlesTitle: 'Nos principes clés',
    principles: [
      {
        title: 'Discipline',
        desc: 'Nous prenons notre travail au sérieux et nous avançons avec régularité, cours après cours.',
      },
      {
        title: 'Travail',
        desc: 'Des efforts intelligents et une pratique régulière sont la clé de chaque progrès.',
      },
      {
        title: 'Réussite',
        desc: 'Les résultats viennent de la discipline et du travail sérieux, et ils ouvrent de vraies portes.',
      },
    ],
    numbersFacts: [
      { num: '5', label: 'Niveaux d’allemand, de A1 à C1' },
      { num: '10', label: 'Semaines de formation en ligne' },
      { num: '3', label: 'Examens préparés : Goethe, telc, ÖSD' },
      { num: '2', label: 'Formules : En ligne direct & Premium A1–C1' },
    ],
    welcomePrefix: 'Bienvenue chez ',
    welcomeBrand: 'DER Deutschmentor',
    welcomeLead:
      'Plateforme de formation spécialisée en allemand : cours en ligne en direct avec DER Deutschmentor et programmes Premium A1 à C1 pour réussir vos études, votre carrière en Allemagne et vos examens Goethe, telc, ÖSD et TestDaF.',
    welcomeBody:
      'Vous suivez vos cours en ligne directement avec DER Deutschmentor ou à votre rythme dans l’espace Premium (A1 à C1) avec feuille de route, audios et simulateur IA d’écrit et d’oral. (Cours en présentiel à Douala : pas encore disponibles.)',
    welcomeCta: 'Découvrir nos cours',
    whyTitle: 'Pourquoi choisir DER Deutschmentor ?',
    whySub:
      'Un accompagnement exigeant et direct en ligne pour maîtriser l’allemand, réussir vos examens et concrétiser votre projet en Allemagne.',
    whyItems: [
      'Cours Premium structurés de A1 à C1',
      'Préparation Goethe, telc, ÖSD & TestDaF',
      'Cours en ligne en direct avec DER Deutschmentor',
      'Cours en présentiel : pas encore disponibles',
      'Simulateur oral et correction Schreiben',
      'Équipe joignable directement sur WhatsApp',
    ],
    promisesTitle: 'Ce que vous avez en plus',
    promisesSub: 'Des avantages concrets inclus avec vos cours en ligne et votre formule Premium.',
    promises: [
      'Feedback du professeur si vous êtes en Premium',
      'Préparation à l’examen gratuite si vous suivez les cours en ligne',
      'Documents de travail gratuits',
      'Correction IA de vos exercices et productions',
    ],
    communityTitle: 'Cours en ligne avec votre formateur',
    classroomSlot: 'Cours en présentiel (Douala) : pas encore disponibles',
    trainerEyebrow: 'Votre formateur',
    trainerName: 'DER DEUTSCHMENTOR',
    trainerBio:
      'Formateur et fondateur de DER Deutschmentor. Spécialisé dans l’enseignement progressif de l’allemand de A1 à C1, l’accompagnement en ligne étape par étape et la préparation pratique aux examens Goethe, telc, ÖSD et TestDaF.',
    testimonialsTitle: 'Ce que disent nos étudiants',
    testimonials: [
      {
        quote:
          'Les cours sont clairs et bien expliqués. Le formateur prend le temps de répondre aux questions, et je me sens plus à l’aise pour parler allemand.',
        author: 'Sara, niveau A1',
      },
      {
        quote:
          'J’aime la méthode : on avance étape par étape avec des exercices pratiques. Je progresse régulièrement et je suis plus confiant pour la suite.',
        author: 'Paul, niveau A2',
      },
      {
        quote:
          'Un suivi sérieux et une bonne ambiance. Les explications de grammaire m’ont beaucoup aidé, et j’ai envie de continuer jusqu’au niveau suivant.',
        author: 'Frank, niveau B1',
      },
    ],
    cityLine: 'Cours en ligne en direct avec DER Deutschmentor · WhatsApp : +237 680 10 58 40 (Présentiel : pas encore disponible)',
    whatsappBtn: 'Contacter sur WhatsApp',
    payKicker: 'Paiement MTN & Stripe · Licence',
    payTitle: 'Comment réserver et payer ?',
    payIntro:
      'Connectez-vous d’abord, réservez votre section Premium (A1 à C1) pour obtenir votre code licence, payez par MTN Mobile Money ou par Carte Bancaire (Stripe), puis confirmez votre licence pour activation.',
    steps: [
      {
        title: '1. Connectez-vous',
        desc: 'Créez un compte ou connectez-vous avec Google / e-mail avant de réserver votre section Premium.',
      },
      {
        title: '2. Réservez & obtenez la licence',
        desc: 'Choisissez votre niveau (A1 à C1) et générez votre code licence personnel.',
      },
      {
        title: '3. Payez par MTN MoMo ou Carte (Stripe)',
        desc: 'Réglez sur MTN 680105840 (Severin Noubouossie) ou directement par carte Visa / Mastercard via Stripe.',
      },
      {
        title: '4. Confirmation & activation',
        desc: 'Votre référence Stripe ou votre preuve WhatsApp permet à l’admin d’activer votre accès immédiatement.',
      },
    ],
    accountLabel: 'Nom du compte :',
    copyBtn: 'Copier le numéro',
    copiedBtn: 'Copié ✓',
    recapTitle: 'Tarifs officiels (Premium A1–C1 & En ligne direct)',
    recapItems: [
      'Cours Premium (accès appli par niveau) : A1 5 000 FCFA · A2 6 000 FCFA · B1 7 000 FCFA · B2 8 000 FCFA · C1 10 000 FCFA',
      'Cours en ligne (en direct avec DER Deutschmentor) : sur inscription directe · Préparation examens gratuite avec les cours en ligne (25 000 FCFA séparément)',
      'Cours en présentiel (Douala) : Pas encore disponible',
    ],
    noteText:
      'Deux moyens de paiement sont disponibles : MTN Mobile Money (680105840 — Severin Noubouossie) et Carte Bancaire (Visa / Mastercard via Stripe). Conservez votre reçu et votre code licence.',
    whatsappProof: 'Envoyer ma licence & preuve sur WhatsApp',
    faqItems: [
      {
        q: 'Comment puis-je payer ?',
        a: 'Par MTN Mobile Money au 680105840 (Nom : Severin Noubouossie) ou par Carte Bancaire (Visa / Mastercard via Stripe) directement lors de la réservation.',
      },
      {
        q: 'Quand mon accès Premium démarre-t-il ?',
        a: 'Dès confirmation de votre paiement (Stripe ou preuve MoMo sur WhatsApp) et activation de votre licence par l’administrateur.',
      },
    ],
  },
  en: {
    principlesTitle: 'Our core principles',
    principles: [
      {
        title: 'Discipline',
        desc: 'We take our work seriously and keep going, class after class.',
      },
      {
        title: 'Work',
        desc: 'Smart effort and steady practice are what make progress.',
      },
      {
        title: 'Success',
        desc: 'Results come from discipline and hard work, and they open real doors.',
      },
    ],
    numbersFacts: [
      { num: '5', label: 'German levels, from A1 to C1' },
      { num: '10', label: 'Weeks of structured online study' },
      { num: '3', label: 'Exams prepared: Goethe, telc, ÖSD' },
      { num: '2', label: 'Tracks: Direct online & Premium A1–C1' },
    ],
    welcomePrefix: 'Welcome to ',
    welcomeBrand: 'DER Deutschmentor',
    welcomeLead:
      'Your dedicated German training platform: take direct live online classes with DER Deutschmentor or unlock our structured A1–C1 Premium app courses to prepare for university studies, work in Germany, and Goethe, telc, ÖSD & TestDaF exams.',
    welcomeBody:
      'Learn directly online with DER Deutschmentor or follow your self-paced Premium A1–C1 roadmap with guided grammar, listening drills, and AI Schreiben & Sprechen practice. (In-person classes: not yet available.)',
    welcomeCta: 'Our Courses',
    whyTitle: 'Why choose DER Deutschmentor?',
    whySub:
      'Focused, direct online coaching to master German, pass your certification exams, and turn your Germany plans into reality.',
    whyItems: [
      'Structured Premium A1 to C1 courses',
      'Goethe, telc, ÖSD & TestDaF preparation',
      'Live online classes direct with DER Deutschmentor',
      'In-person classes: not yet available',
      'AI writing & speaking simulator',
      'Direct guidance on WhatsApp',
    ],
    promisesTitle: 'What else you get',
    promisesSub: 'Practical learning benefits included with your online courses and Premium tracks.',
    promises: [
      'Instructor feedback included when you enroll in Premium',
      'Free exam preparation included with online courses',
      'Free study worksheets & materials',
      'AI-powered writing & exercise correction',
    ],
    communityTitle: 'Live Online Coaching with Your Instructor',
    classroomSlot: 'In-person courses (Douala): Not yet available',
    trainerEyebrow: 'Your trainer',
    trainerName: 'DER DEUTSCHMENTOR',
    trainerBio:
      'German language instructor and founder of DER Deutschmentor. Dedicated to step-by-step online German coaching from A1 to C1, clear grammar explanations, and practical preparation for Goethe, telc, ÖSD and TestDaF exams.',
    testimonialsTitle: 'What our students say',
    testimonials: [
      {
        quote:
          'The lessons are clear and well explained. The instructor takes time to answer questions, and I feel much more comfortable speaking German.',
        author: 'Sara, Level A1',
      },
      {
        quote:
          'I really like the method: we progress step by step with practical exercises. I improve steadily and feel more confident for the next stage.',
        author: 'Paul, Level A2',
      },
      {
        quote:
          'Serious follow-up and a great atmosphere. The grammar explanations helped me a lot, and I am eager to continue to the next level.',
        author: 'Frank, Level B1',
      },
    ],
    cityLine: 'Direct online classes with DER Deutschmentor · +237 680 10 58 40 (In-person: not yet available)',
    whatsappBtn: 'Message on WhatsApp',
    payKicker: 'MTN & Stripe Payment · License',
    payTitle: 'How to book & pay (Premium A1–C1)',
    payIntro:
      'Sign in first, book your Premium section (A1–C1) to generate your personal license code, pay via MTN Mobile Money or Bank Card (Stripe), and confirm your license for activation.',
    steps: [
      {
        title: '1. Sign in first',
        desc: 'Sign in with Google or email before booking your Premium section.',
      },
      {
        title: '2. Book & get license',
        desc: 'Select your CEFR level (A1–C1) to receive your personal license code.',
      },
      {
        title: '3. Pay via MTN MoMo or Card (Stripe)',
        desc: 'Send via MTN 680105840 (Severin Noubouossie) or pay securely by Visa / Mastercard through Stripe.',
      },
      {
        title: '4. Confirmation & activation',
        desc: 'Your Stripe payment reference or WhatsApp proof lets the admin activate your course right away.',
      },
    ],
    accountLabel: 'Account name:',
    copyBtn: 'Copy number',
    copiedBtn: 'Copied ✓',
    recapTitle: 'Official pricing recap',
    recapItems: [
      'Premium Courses (per app level): A1 5,000 FCFA · A2 6,000 FCFA · B1 7,000 FCFA · B2 8,000 FCFA · C1 10,000 FCFA',
      'Online Courses (direct with DER Deutschmentor): Live coaching via direct booking · Free exam preparation with online courses (25,000 FCFA standalone)',
      'In-person Courses (Douala): Not yet available',
    ],
    noteText:
      'Two payment methods are available: MTN Mobile Money (680105840 — Severin Noubouossie) and Bank Card (Visa / Mastercard via Stripe). Keep your receipt and license code.',
    whatsappProof: 'Send license & proof on WhatsApp',
    faqItems: [
      {
        q: 'How can I pay?',
        a: 'Pay via MTN Mobile Money at 680105840 (Account name: Severin Noubouossie) or by Bank Card (Visa / Mastercard via Stripe) directly during booking.',
      },
      {
        q: 'When does my Premium access start?',
        a: 'As soon as your payment (Stripe or MoMo proof on WhatsApp) is confirmed and the admin activates your license.',
      },
    ],
  },
  de: {
    principlesTitle: 'Unsere Grundprinzipien',
    principles: [
      {
        title: 'Disziplin',
        desc: 'Wir nehmen unsere Arbeit ernst und bleiben Unterricht für Unterricht konsequent dran.',
      },
      {
        title: 'Arbeit',
        desc: 'Kluger Einsatz und stetiges Üben sind das, was echten Fortschritt ausmacht.',
      },
      {
        title: 'Erfolg',
        desc: 'Ergebnisse entstehen durch Disziplin und harte Arbeit – und öffnen echte Türen.',
      },
    ],
    numbersFacts: [
      { num: '5', label: 'Deutschniveaus von A1 bis C1' },
      { num: '10', label: 'Lernwochen pro Online-Kurs' },
      { num: '3', label: 'Prüfungen: Goethe, telc, ÖSD' },
      { num: '2', label: 'Formate: Online direkt & Premium A1–C1' },
    ],
    welcomePrefix: 'Willkommen bei ',
    welcomeBrand: 'DER Deutschmentor',
    welcomeLead:
      'Deine Online-Plattform für Deutsch als Fremdsprache: direkter Live-Online-Unterricht mit DER Deutschmentor sowie strukturierte Premium-Kurse von A1 bis C1 für Studium, Beruf in Deutschland und Goethe-, telc-, ÖSD- & TestDaF-Prüfungen.',
    welcomeBody:
      'Lerne direkt online mit DER Deutschmentor oder flexibel im Premium-Bereich (A1–C1) mit Wochenplan, Hörtraining und KI-Schreib- & Sprechtrainer. (Präsenzkurse vor Ort: noch nicht verfügbar.)',
    welcomeCta: 'Kurse entdecken',
    whyTitle: 'Warum DER Deutschmentor wählen?',
    whySub:
      'Gezieltes, direktes Online-Coaching, um sicher Deutsch zu lernen, Prüfungen zu bestehen und deine Ziele in Deutschland zu erreichen.',
    whyItems: [
      'Strukturierte Premium-Kurse von A1 bis C1',
      'Prüfungstraining Goethe, telc, ÖSD & TestDaF',
      'Direkter Online-Unterricht mit DER Deutschmentor',
      'Präsenzkurse: noch nicht verfügbar',
      'KI-Schreib- und Sprechtrainer',
      'Direkter Kontakt über WhatsApp',
    ],
    promisesTitle: 'Was du zusätzlich erhältst',
    promisesSub: 'Konkrete Vorteile in unseren Online-Kursen und im Premium-Bereich.',
    promises: [
      'Persönliches Lehrkraft-Feedback im Premium-Kurs',
      'Kostenlose Prüfungsvorbereitung bei Online-Kursen inklusive',
      'Kostenlose Arbeitsblätter & Lernmaterialien',
      'KI-Korrektur für deine Texte und Übungen',
    ],
    communityTitle: 'Direkter Online-Unterricht mit deiner Lehrkraft',
    classroomSlot: 'Präsenzkurse (Douala): Noch nicht verfügbar',
    trainerEyebrow: 'Deine Lehrkraft',
    trainerName: 'DER DEUTSCHMENTOR',
    trainerBio:
      'Deutschlehrkraft und Gründer von DER Deutschmentor. Spezialisiert auf schrittweises Online-Deutschtraining von A1 bis C1, verständliche Grammatikerklärungen sowie praxisnahe Vorbereitung auf Goethe-, telc-, ÖSD- und TestDaF-Prüfungen.',
    testimonialsTitle: 'Was unsere Lernenden sagen',
    testimonials: [
      {
        quote:
          'Der Unterricht ist klar und verständlich erklärt. Die Lehrkraft nimmt sich Zeit für Fragen, und ich fühle mich beim Deutschsprechen viel wohler.',
        author: 'Sara, Niveau A1',
      },
      {
        quote:
          'Mir gefällt die Methode: Wir gehen Schritt für Schritt mit praktischen Übungen voran. Ich mache regelmäßige Fortschritte und bin zuversichtlich für alles Weitere.',
        author: 'Paul, Niveau A2',
      },
      {
        quote:
          'Eine verlässliche Begleitung und eine tolle Lernatmosphäre. Die Grammatikerklärungen haben mir sehr geholfen, und ich möchte bis zum nächsten Niveau weitermachen.',
        author: 'Frank, Niveau B1',
      },
    ],
    cityLine: 'Direkter Online-Unterricht mit DER Deutschmentor · +237 680 10 58 40 (Präsenz: noch nicht verfügbar)',
    whatsappBtn: 'Auf WhatsApp schreiben',
    payKicker: 'MTN & Stripe Zahlung · Lizenz',
    payTitle: 'Wie buche und bezahle ich?',
    payIntro:
      'Melde dich zuerst an, buche deinen Premium-Bereich (A1–C1) für deinen persönlichen Lizenzcode, bezahle per MTN Mobile Money oder Bankkarte (Stripe) und lasse deine Lizenz aktivieren.',
    steps: [
      {
        title: '1. Zuerst anmelden',
        desc: 'Melde dich mit Google oder E-Mail an, bevor du deinen Premium-Kurs buchst.',
      },
      {
        title: '2. Buchen & Lizenz erhalten',
        desc: 'Wähle dein Niveau (A1–C1) und erhalte deinen persönlichen Lizenzcode.',
      },
      {
        title: '3. Per MTN MoMo oder Karte (Stripe) zahlen',
        desc: 'Sende per MTN an 680105840 (Severin Noubouossie) oder bezahle sicher per Visa / Mastercard über Stripe.',
      },
      {
        title: '4. Bestätigung & Aktivierung',
        desc: 'Nach Stripe-Bestätigung oder WhatsApp-Nachweis schaltet der Admin deinen Zugang sofort frei.',
      },
    ],
    accountLabel: 'Kontoinhaber:',
    copyBtn: 'Nummer kopieren',
    copiedBtn: 'Kopiert ✓',
    recapTitle: 'Gebührenübersicht',
    recapItems: [
      'Premium-Kurse (App-Zugang je Niveau): A1 5.000 FCFA · A2 6.000 FCFA · B1 7.000 FCFA · B2 8.000 FCFA · C1 10.000 FCFA',
      'Online-Kurse (direkt mit DER Deutschmentor): Live-Begleitung per Direktbuchung · Kostenlose Prüfungsvorbereitung im Online-Kurs (einzeln: 25.000 FCFA)',
      'Präsenzkurse (Douala): Noch nicht verfügbar',
    ],
    noteText:
      'Zwei Zahlungsarten stehen bereit: MTN Mobile Money (680105840 — Severin Noubouossie) und Bankkarte (Visa / Mastercard über Stripe). Bewahre deinen Beleg und Lizenzcode auf.',
    whatsappProof: 'Lizenz & Nachweis auf WhatsApp senden',
    faqItems: [
      {
        q: 'Wie kann ich bezahlen?',
        a: 'Per MTN Mobile Money an 680105840 (Kontoinhaber: Severin Noubouossie) oder direkt per Bankkarte (Visa / Mastercard über Stripe) bei der Buchung.',
      },
      {
        q: 'Wann startet mein Premium-Zugang?',
        a: 'Sobald deine Zahlung (Stripe oder MoMo-Nachweis per WhatsApp) bestätigt ist und der Admin deine Lizenz aktiviert hat.',
      },
    ],
  },
};

function CheckCircleIcon() {
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--dm-forest)] text-white">
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </span>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.4-6-11a6 6 0 1 1 12 0c0 5.6-6 11-6 11z" />
      <circle cx="12" cy="10" r="2" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l2-5.3A8.5 8.5 0 1 1 21 11.5z" />
    </svg>
  );
}

export function DoualaShowcase() {
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [welcomeBroken, setWelcomeBroken] = useState(false);
  const [portraitBroken, setPortraitBroken] = useState(false);
  const [insetBroken, setInsetBroken] = useState(false);
  const [trainerBroken, setTrainerBroken] = useState(false);

  useEffect(() => {
    return subscribeLangUpdates(() => setLang(getAppLang()));
  }, []);

  const t = COPY[lang];
  const indentClasses = ['', 'lg:ml-6', '', 'lg:ml-6', '', 'lg:ml-6'];

  return (
    <div className="space-y-20 pt-8">
      {/* 1. OUR CORE PRINCIPLES (Leitbild: Oxblood, Forest Green, Gold cards + watermark icon) */}
      <section id="sec-principles" aria-labelledby="douala-principles-title" className="relative overflow-hidden py-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 h-56 w-56 rounded-full bg-[var(--dm-gold-soft)]/70 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 bottom-0 h-60 w-60 rounded-full bg-[var(--dm-forest-soft)]/70 blur-3xl"
        />

        <div className="relative text-center">
          <h2
            id="douala-principles-title"
            className="serif text-3xl font-bold tracking-tight text-[var(--dm-ink)] sm:text-4xl"
          >
            {t.principlesTitle}
          </h2>
        </div>

        <div className="relative mt-10 grid gap-6 md:grid-cols-3">
          {t.principles.map((card, idx) => {
            const bgGradients = [
              'linear-gradient(135deg, #1D4ED8 0%, #1E3A8A 100%)',
              'linear-gradient(135deg, #0369A1 0%, #0284C7 100%)',
              'linear-gradient(135deg, #0F172A 0%, #1E40AF 100%)',
            ];
            return (
              <article
                key={card.title}
                className="relative overflow-hidden rounded-[14px] px-7 pb-8 pt-12 text-center text-white shadow-[0_18px_38px_rgba(15,23,42,0.16)]"
                style={{ background: bgGradients[idx % bgGradients.length] }}
              >
                <span aria-hidden="true" className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-white/15" />
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-5 -left-5 h-16 w-16 rounded-full bg-white/15" />
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-2 h-14 w-14 -translate-x-1/2 opacity-20"
                >
                  {idx === 0 && (
                    <path d="M24 8v28M14 36h20M12 18h24M12 18l-4 9h8l-4-9zM36 18l-4 9h8l-4-9z" />
                  )}
                  {idx === 1 && <path d="M14 34L30 18M24 12l12 12-4 4-12-12zM10 38l8-8" />}
                  {idx === 2 && (
                    <>
                      <path d="M16 10h16v10a8 8 0 0 1-16 0V10zM24 28v8M18 36h12" />
                      <path d="M16 14h-4a3 3 0 0 0 0 6h4M32 14h4a3 3 0 0 1 0 6h-4" />
                    </>
                  )}
                </svg>
                <h3 className="font-display relative text-xl font-extrabold text-white">{card.title}</h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-white/95">{card.desc}</p>
              </article>
            );
          })}
        </div>

        {/* 2. DOUBLE-FRAMED ROYAL-TO-AZURE BLUE NUMBERS BAND */}
        <div
          id="sec-numbers"
          className="mt-12 rounded-[28px] border border-[var(--dm-line)] bg-[var(--dm-gold-soft)] p-4 sm:p-5"
        >
          <div
            className="relative overflow-hidden rounded-[22px] px-7 py-11 text-white sm:px-10 sm:py-14"
            style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 50%, #1D4ED8 100%)' }}
          >
            <svg
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 w-full opacity-15"
            >
              <path
                d="M0,48 C280,115 560,0 860,65 C1020,98 1120,75 1200,48 L1200,120 L0,120 Z"
                fill="#0284C7"
              />
            </svg>
            <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {t.numbersFacts.map((fact) => (
                <div key={fact.label} className="flex items-center gap-4">
                  <span className="font-display text-5xl font-extrabold leading-none tracking-tight text-[#7DD3FC]">
                    {fact.num}
                  </span>
                  <span className="text-sm font-semibold leading-snug text-white/95">
                    {fact.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. WELCOME SECTION (2-col photo left, title with oxblood curve + gold left border on right) */}
      <section id="sec-welcome" aria-labelledby="douala-welcome-title" className="py-4">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] shadow-[0_14px_34px_rgba(28,26,23,0.08)]">
              {!welcomeBroken ? (
                <img
                  src="/assets/aistudio/Woman_selecting_library_book_23b495c5_5a8de167.jpg"
                  alt="Apprentissage structuré de l'allemand chez DER Deutschmentor"
                  referrerPolicy="no-referrer"
                  onError={() => setWelcomeBroken(true)}
                  className="aspect-[16/10] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[16/10] items-center justify-center bg-[var(--dm-surface-soft)] text-sm font-semibold text-[var(--dm-ink-soft)]">
                  DER Deutschmentor
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2
              id="douala-welcome-title"
              className="serif text-3xl font-bold tracking-tight text-[var(--dm-ink)] sm:text-4xl"
            >
              {t.welcomePrefix}
              <span className="relative inline-block">
                {t.welcomeBrand}
                <svg
                  viewBox="0 0 180 14"
                  fill="none"
                  aria-hidden="true"
                  className="absolute -bottom-2 left-0 h-3 w-full text-[var(--dm-oxblood)]"
                >
                  <path
                    d="M3 10 Q 90 1 177 8"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-6 border-l-[3px] border-[var(--dm-gold)] pl-4 text-sm font-semibold leading-relaxed text-[var(--dm-ink)] sm:text-base">
              {t.welcomeLead}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-[var(--dm-ink-soft)]">
              {t.welcomeBody}
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent('dm-navigate', { detail: { page: 'courses' } }))
                }
                className="btn pill-cta"
              >
                <span>{t.welcomeCta}</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE SECTION (Left portrait + overlapping circle inset, right staggered pill checks) */}
      <section id="sec-why" aria-labelledby="douala-why-title" className="py-4">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="relative mx-auto w-full max-w-[400px] pb-10 pr-6 lg:col-span-5">
            <div className="overflow-hidden rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] shadow-[0_18px_40px_rgba(15,23,42,0.1)]">
              {!portraitBroken ? (
                <img
                  src="/assets/aistudio/Woman_holding_books_smiling_434606f7_d81be1ca.jpg"
                  alt="Étudiante tenant des manuels d'allemand DER Deutschmentor"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitBroken(true)}
                  className="aspect-[3/4] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[3/4] items-center justify-center bg-[var(--dm-surface-soft)] text-xs font-semibold text-[var(--dm-ink-soft)]">
                  PHOTO PORTRAIT [À REMPLACER]
                </div>
              )}
            </div>

            {/* Overlapping Circular Portrait */}
            <div className="absolute bottom-0 right-0 h-32 w-32 overflow-hidden rounded-full border-4 border-[var(--dm-paper-raised)] bg-[var(--dm-paper-raised)] shadow-[0_12px_28px_rgba(28,26,23,0.18)]">
              {!insetBroken ? (
                <img
                  src="/assets/aistudio/University_campaign_portrait_sub__dbca813d_9ef8d143.jpg"
                  alt="Préparation d'allemand à Douala"
                  referrerPolicy="no-referrer"
                  onError={() => setInsetBroken(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[var(--dm-surface-soft)] text-[10px] font-semibold">
                  PHOTO 2
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2
              id="douala-why-title"
              className="serif text-3xl font-bold tracking-tight text-[var(--dm-ink)] sm:text-4xl"
            >
              {t.whyTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--dm-ink-soft)] sm:text-base">
              {t.whySub}
            </p>

            <div className="mt-7 grid gap-3.5">
              {t.whyItems.map((label, idx) => (
                <div
                  key={label}
                  className={`flex items-center gap-3.5 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] px-5 py-3.5 text-sm font-bold text-[var(--dm-ink)] shadow-[0_1px_2px_rgba(28,26,23,0.04)] ${indentClasses[idx] ?? ''}`}
                >
                  <CheckCircleIcon />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONCRETE PROMISES + CLASSROOM & TESTIMONIALS */}
      <section aria-labelledby="douala-promises-title" className="border-t border-[var(--dm-line)] pt-12">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2
              id="douala-promises-title"
              className="serif text-2xl font-bold text-[var(--dm-ink)]"
            >
              {t.promisesTitle}
            </h2>
            <p className="mt-1 text-sm text-[var(--dm-ink-soft)]">{t.promisesSub}</p>

            <div className="mt-4 grid gap-3">
              {t.promises.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-4 shadow-sm"
                >
                  <span className="font-display text-xl font-extrabold leading-none text-[var(--dm-oxblood)]">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-semibold text-[var(--dm-ink)]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <h2 className="serif text-2xl font-bold text-[var(--dm-ink)]">
              {t.communityTitle}
            </h2>

            <div className="grid gap-5 rounded-[14px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-4 shadow-sm sm:grid-cols-2 sm:items-center">
              <div className="overflow-hidden rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-surface-soft)]">
                {!trainerBroken ? (
                  <img
                    src="/assets/aistudio/Student_working_online_with_teacher_e8ef6762_c8ca990e.jpg"
                    alt="Étudiante suivant un cours d'allemand en ligne avec DER DEUTSCHMENTOR"
                    referrerPolicy="no-referrer"
                    onError={() => setTrainerBroken(true)}
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center p-3 text-center text-xs font-semibold text-[var(--dm-ink-soft)]">
                    DER DEUTSCHMENTOR · Online Coaching
                  </div>
                )}
              </div>
              <div>
                <div className="eyebrow">{t.trainerEyebrow}</div>
                <h3 className="font-display mt-1 text-lg font-extrabold text-[var(--dm-ink)]">
                  {t.trainerName}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--dm-ink-soft)] sm:text-sm">
                  {t.trainerBio}
                </p>
                <div className="mt-3 inline-flex items-center rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--dm-ink-soft)]">
                  {t.classroomSlot}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[var(--dm-gold)]/50 bg-[var(--dm-gold-soft)] px-4 py-3 text-sm font-semibold text-[var(--dm-ink)]">
              <span className="inline-flex items-center gap-2">
                <PinIcon />
                <span>{t.cityLine}</span>
              </span>
              <a
                href="https://wa.me/237680105840"
                target="_blank"
                rel="noopener noreferrer"
                className="btn small"
                style={{ backgroundColor: '#25D366', color: '#0D2618' }}
              >
                <WhatsAppIcon />
                <span>{t.whatsappBtn}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="font-display mb-3 text-lg font-bold text-[var(--dm-ink)]">
            {t.testimonialsTitle}
          </h3>
          <div className="grid gap-4 md:grid-cols-3">
            {t.testimonials.map((item) => (
              <blockquote
                key={item.author}
                className="flex flex-col justify-between rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 text-sm text-[var(--dm-ink-soft)] shadow-sm"
              >
                <p className="italic leading-relaxed text-[var(--dm-ink)]">« {item.quote} »</p>
                <footer className="mt-4 text-xs font-bold text-[var(--dm-oxblood)]">
                  {item.author}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PLAY STORE & APPLE APP STORE INSTALL BADGES */}
      <StoreDownloadBadges />
    </div>
  );
}

export function DoualaPaymentSection() {
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [copiedKey, setCopiedKey] = useState<'mtn' | 'orange' | null>(null);
  const [settings, setSettings] = useState<CourseSettingsRecord>(DEFAULT_COURSE_SETTINGS);

  useEffect(() => {
    const uLang = subscribeLangUpdates(() => setLang(getAppLang()));
    const uSet = subscribeCourseSettings((next) => setSettings(next));
    return () => {
      uLang();
      uSet();
    };
  }, []);

  const t = COPY[lang];
  const mtnNumber = '680105840';
  const mtnDisplay = '+237 680 10 58 40 (680105840)';
  const accountName = 'Severin Noubouossie';

  const handleCopy = async (kind: 'mtn' | 'orange', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(kind);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === kind ? null : prev));
      }, 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <section
      id="paiement"
      aria-labelledby="douala-pay-title"
      className="mt-12 border-t border-[var(--dm-line)] pt-10"
    >
      <div className="mb-6">
        <div className="eyebrow">{t.payKicker}</div>
        <h2
          id="douala-pay-title"
          className="font-display mt-1 text-2xl font-extrabold text-[var(--dm-ink)] sm:text-3xl"
        >
          {t.payTitle}
        </h2>
        <p className="mt-1 text-sm text-[var(--dm-ink-soft)]">{t.payIntro}</p>
      </div>

      {/* 4 Steps */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.steps.map((step, idx) => (
          <div
            key={step.title}
            className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-sm"
          >
            <span className="font-display text-2xl font-extrabold leading-none text-[var(--dm-oxblood)]">
              0{idx + 1}
            </span>
            <h3 className="font-display mt-2 text-base font-bold text-[var(--dm-ink)]">
              {step.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--dm-ink-soft)]">{step.desc}</p>
          </div>
        ))}
      </div>

      {/* Active Payment Methods: MTN Mobile Money & Carte Bancaire (Stripe) */}
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-[12px] border-2 border-[var(--dm-gold)] bg-[var(--dm-paper-raised)] p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="eyebrow">MTN Mobile Money (Cameroon)</div>
            <span className="rounded-[6px] bg-[var(--dm-gold-soft)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--dm-oxblood)]">
              {lang === 'fr' ? 'Moyen actif' : lang === 'de' ? 'Aktiv' : 'Active method'}
            </span>
          </div>
          <div className="font-display mt-2 text-xl font-extrabold text-[var(--dm-ink)]">
            {mtnDisplay}
          </div>
          <div className="mt-1 text-sm font-semibold text-[var(--dm-ink)]">
            {t.accountLabel} <span className="text-[var(--dm-oxblood)]">{accountName}</span>
          </div>
          <button
            type="button"
            onClick={() => handleCopy('mtn', mtnNumber)}
            className="btn outline small mt-3"
          >
            {copiedKey === 'mtn' ? t.copiedBtn : t.copyBtn}
          </button>
        </div>

        <div className="rounded-[12px] border-2 border-[var(--dm-oxblood)]/45 bg-[var(--dm-paper-raised)] p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="eyebrow">
              {lang === 'fr'
                ? 'Carte Bancaire (Stripe)'
                : lang === 'de'
                  ? 'Bankkarte (Stripe)'
                  : 'Bank Card (Stripe)'}
            </div>
            <span className="rounded-[6px] bg-[var(--dm-forest-soft)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
              Visa · Mastercard
            </span>
          </div>
          <div className="font-display mt-2 text-xl font-extrabold text-[var(--dm-ink)]">
            {lang === 'fr'
              ? 'Paiement sécurisé par carte'
              : lang === 'de'
                ? 'Sichere Kartenzahlung'
                : 'Secure Card Checkout'}
          </div>
          <p className="mt-1 text-sm font-medium text-[var(--dm-ink-soft)]">
            {lang === 'fr'
              ? 'Visa, Mastercard, Apple Pay / Google Pay directement lors de la réservation de votre niveau Premium.'
              : lang === 'de'
                ? 'Visa, Mastercard, Apple Pay / Google Pay direkt bei der Buchung deines Premium-Niveaus.'
                : 'Visa, Mastercard, Apple Pay / Google Pay directly when booking your Premium level.'}
          </p>
        </div>
      </div>

      {/* Dynamic Pricing Recap box */}
      <div className="mt-5 rounded-[12px] border border-[var(--dm-gold)]/50 bg-[var(--dm-gold-soft)] p-5 text-[var(--dm-ink)]">
        <h3 className="font-display text-base font-extrabold">{t.recapTitle}</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          <li>
            {lang === 'fr'
              ? `Cours Premium (appli par niveau) : A1 ${settings.priceA1.toLocaleString()} · A2 ${settings.priceA2.toLocaleString()} · B1 ${settings.priceB1.toLocaleString()} · B2 ${settings.priceB2.toLocaleString()} · C1 ${settings.priceC1.toLocaleString()} FCFA`
              : lang === 'de'
                ? `Premium-App-Kurse: A1 ${settings.priceA1.toLocaleString()} · A2 ${settings.priceA2.toLocaleString()} · B1 ${settings.priceB1.toLocaleString()} · B2 ${settings.priceB2.toLocaleString()} · C1 ${settings.priceC1.toLocaleString()} FCFA`
                : `Premium Courses (app levels): A1 ${settings.priceA1.toLocaleString()} · A2 ${settings.priceA2.toLocaleString()} · B1 ${settings.priceB1.toLocaleString()} · B2 ${settings.priceB2.toLocaleString()} · C1 ${settings.priceC1.toLocaleString()} FCFA`}
          </li>
          <li>
            {lang === 'fr'
              ? `Cours en ligne en direct avec le formateur : ${settings.livePriceA1A2.toLocaleString()} FCFA (A1 & A2) · ${settings.livePriceB1B2.toLocaleString()} FCFA (B1 & B2) — préparation aux examens offerte`
              : lang === 'de'
                ? `Live-Unterricht mit Lehrkraft: ${settings.livePriceA1A2.toLocaleString()} FCFA (A1 & A2) · ${settings.livePriceB1B2.toLocaleString()} FCFA (B1 & B2) — Prüfungsvorbereitung gratis`
                : `Live online classes with the teacher: ${settings.livePriceA1A2.toLocaleString()} FCFA (A1 & A2) · ${settings.livePriceB1B2.toLocaleString()} FCFA (B1 & B2) — free exam prep included`}
          </li>
          <li>{t.recapItems[2]}</li>
        </ul>
      </div>

      {/* Soft Note box */}
      <div className="mt-4 rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] p-4 text-sm font-medium text-[var(--dm-ink)]">
        {t.noteText}
      </div>

      {/* WhatsApp CTA */}
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <a
          className="btn"
          style={{ backgroundColor: '#25D366', color: '#0D2618' }}
          href="https://wa.me/237680105840?text=Bonjour%20Der%20Deutschmentor%20%F0%9F%87%A9%F0%9F%87%AA%2C%20voici%20ma%20licence%20et%20ma%20preuve%20de%20paiement%20MTN.%0ANom%20%3A%20%0ANiveau%20%3A%20%0ALicence%20%3A%20%0AMontant%20%3A%20%0AID%20de%20transaction%20%3A%20"
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          <span>{t.whatsappProof}</span>
        </a>
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--dm-ink-soft)]">
          <PinIcon />
          <span>{t.cityLine}</span>
        </span>
      </div>

      {/* 2 FAQ items */}
      <div className="mt-6 grid gap-3">
        {t.faqItems.map((item) => (
          <details
            key={item.q}
            className="rounded-[12px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-4 shadow-sm"
          >
            <summary className="font-display cursor-pointer text-sm font-bold text-[var(--dm-ink)]">
              {item.q}
            </summary>
            <p className="mt-2 text-sm text-[var(--dm-ink-soft)]">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

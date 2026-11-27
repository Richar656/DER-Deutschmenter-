import { useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileCheck2,
  Languages,
  MessageSquare,
  Volume2,
  X,
} from 'lucide-react';
import { type AppLang, getAppLang, subscribeLangUpdates } from '../lib/progressStore';
import { playGermanAudio } from '../lib/germanAudio';

interface IntroStep {
  id: string;
  badge: Record<AppLang, string>;
  title: Record<AppLang, string>;
  description: Record<AppLang, string>;
  germanSample: string;
  ctaLabel: Record<AppLang, string>;
  target: { page: string; level?: string; skill?: string };
}

const STEPS: IntroStep[] = [
  {
    id: 'roadmap',
    badge: {
      en: 'Step 1 · Structured A1–C1 Path',
      fr: 'Étape 1 · Parcours structuré A1–C1',
      de: 'Schritt 1 · Strukturierter A1–C1-Pfad',
    },
    title: {
      en: '8-Week CEFR Roadmaps & Exam Alignment',
      fr: 'Feuilles de route CECR en 8 semaines',
      de: '8-Wochen-Lehrpläne für A1 bis C1',
    },
    description: {
      en: 'Follow bi-weekly study phases from A1 to C1 covering Grammatik, Wortschatz, Lesen, Sprachbausteine, Hören, and Saturday Mock Exam checkpoints aligned with Goethe, telc, TestDaF & ÖSD.',
      fr: 'Suivez des phases de 2 semaines de A1 à C1 couvrant grammaire, vocabulaire, lecture, Sprachbausteine, écoute et examens blancs du samedi alignés sur Goethe, telc, TestDaF & ÖSD.',
      de: 'Lerne in strukturierten 2-Wochen-Phasen von A1 bis C1 mit Grammatik, Wortschatz, Lesen, Sprachbausteine, Hören und Samstags-Modelltests (Goethe, telc, TestDaF & ÖSD).',
    },
    germanSample: 'Willkommen bei DER Deutschmentor. Wir lernen Schritt für Schritt von A1 bis C1.',
    ctaLabel: {
      en: 'Open 8-Week Roadmap',
      fr: 'Ouvrir la feuille de route',
      de: '8-Wochen-Plan öffnen',
    },
    target: { page: 'level', level: 'A1', skill: 'Roadmap' },
  },
  {
    id: 'speaking',
    badge: {
      en: 'Step 2 · Interactive Conversation',
      fr: 'Étape 2 · Conversation interactive',
      de: 'Schritt 2 · Gesprächspartner A1–C1',
    },
    title: {
      en: 'Practice Real Dialogues with Gesprächspartner',
      fr: 'Pratiquez de vrais dialogues avec Gesprächspartner',
      de: 'Echte Dialoge mit dem KI-Gesprächspartner üben',
    },
    description: {
      en: 'Pick everyday or academic scenarios at your CEFR level, listen to German audio replies, receive gentle grammar corrections, and use suggested answers when you need ideas.',
      fr: 'Choisissez des scénarios adaptés à votre niveau, écoutez l’audio allemand, recevez des corrections bienveillantes et utilisez des idées de réponses.',
      de: 'Wähle Alltagssituationen oder Prüfungsthemen für dein Niveau, höre deutsche Antworten an und erhalte direktes Grammatik-Feedback.',
    },
    germanSample: 'Hallo! Möchtest du heute ein Gespräch im Café oder ein Vorstellungsgespräch üben?',
    ctaLabel: {
      en: 'Try Gesprächspartner',
      fr: 'Essayer Gesprächspartner',
      de: 'Gesprächspartner testen',
    },
    target: { page: 'level', level: 'A1', skill: 'Sprechen' },
  },
  {
    id: 'writing',
    badge: {
      en: 'Step 3 · Timed Exam Writing',
      fr: 'Étape 3 · Rédaction chronométrée',
      de: 'Schritt 3 · Zeit-Schreibsimulator',
    },
    title: {
      en: 'Timed Schreiben Simulator & AI Examiner Feedback',
      fr: 'Simulateur Schreiben & correction par l’examinateur IA',
      de: 'Schreiben auf Zeit mit KI-Prüfer-Feedback',
    },
    description: {
      en: 'Draft emails, forum opinions, or academic essays with a live exam countdown timer and word target, then review estimated score, strengths, and a natural German rewrite.',
      fr: 'Rédigez e-mails, avis ou essais avec chronomètre d’examen et compteur de mots, puis obtenez score estimé, points forts et version allemande naturelle.',
      de: 'Schreibe Briefe, Stellungnahmen oder Erörterungen mit Prüfungstimer und Wortzähler und erhalte Bewertung, Tipps sowie eine natürliche Korrektur.',
    },
    germanSample: 'Sehr geehrte Damen und Herren, vielen Dank für Ihre schnelle Antwort.',
    ctaLabel: {
      en: 'Open Schreiben Simulator',
      fr: 'Ouvrir le simulateur Schreiben',
      de: 'Schreiben-Simulator öffnen',
    },
    target: { page: 'level', level: 'B1', skill: 'Schreiben' },
  },
  {
    id: 'lang',
    badge: {
      en: 'Step 4 · Multilingual & Cloud Synced',
      fr: 'Étape 4 · Multilingue & synchronisé',
      de: 'Schritt 4 · Mehrsprachig & synchronisiert',
    },
    title: {
      en: 'Switch EN / FR / DE Anytime & Sync Progress',
      fr: 'Changez EN / FR / DE à tout moment & synchronisez',
      de: 'EN / FR / DE jederzeit wechseln & Fortschritt sichern',
    },
    description: {
      en: 'Track your 7-day learning chart, get a 5-minute study nudge at 6 PM if you have not hit your daily goal, and sign in with Google or Email to keep your progress across devices.',
      fr: 'Suivez votre graphique sur 7 jours, recevez une suggestion de 5 minutes à 18 h et connectez-vous via Google ou e-mail pour synchroniser vos progrès.',
      de: 'Verfolge deine 7-Tage-Statistik, erhalte um 18 Uhr eine 5-Minuten-Lernempfehlung und sichere deinen Lernstand per Google oder E-Mail.',
    },
    germanSample: 'Deutsch lernen. Ziele erreichen. Zukunft gestalten.',
    ctaLabel: {
      en: 'Explore My Courses',
      fr: 'Voir mes cours',
      de: 'Meine Kurse öffnen',
    },
    target: { page: 'courses' },
  },
];

const LABELS: Record<
  AppLang,
  {
    header: string;
    hide: string;
    show: string;
    listen: string;
    stepOf: (cur: number, total: number) => string;
  }
> = {
  en: {
    header: 'App Introduction · How DER Deutschmentor Works',
    hide: 'Hide guide',
    show: 'Show App Introduction',
    listen: 'Hear German sample',
    stepOf: (c, t) => `${c} / ${t}`,
  },
  fr: {
    header: 'Présentation de l’app · Comment fonctionne DER Deutschmentor',
    hide: 'Masquer le guide',
    show: 'Afficher la présentation',
    listen: 'Écouter l’exemple allemand',
    stepOf: (c, t) => `${c} / ${t}`,
  },
  de: {
    header: 'App-Einführung · So funktioniert DER Deutschmentor',
    hide: 'Ausblenden',
    show: 'App-Einführung anzeigen',
    listen: 'Deutsches Beispiel anhören',
    stepOf: (c, t) => `${c} / ${t}`,
  },
};

const STORAGE_KEY = 'dm_intro_collapsed';

export function AppIntroduction() {
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [stepIdx, setStepIdx] = useState(0);
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    return subscribeLangUpdates(() => setLang(getAppLang()));
  }, []);

  const toggleCollapsed = (next: boolean) => {
    setCollapsed(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
    } catch {
      // ignore storage failures
    }
  };

  const labels = LABELS[lang];
  const step = STEPS[stepIdx] ?? STEPS[0];

  const speakGerman = (text: string) => {
    void playGermanAudio(text, { level: 'A1', rate: 0.94, mode: 'listening' });
  };

  const renderIcon = (id: string) => {
    if (id === 'roadmap') return <BookOpen className="h-4 w-4 text-[var(--dm-oxblood)]" />;
    if (id === 'speaking') return <MessageSquare className="h-4 w-4 text-[var(--dm-oxblood)]" />;
    if (id === 'writing') return <FileCheck2 className="h-4 w-4 text-[var(--dm-oxblood)]" />;
    return <Languages className="h-4 w-4 text-[var(--dm-oxblood)]" />;
  };

  if (collapsed) {
    return (
      <div className="mt-5 flex justify-end">
        <button
          type="button"
          onClick={() => toggleCollapsed(false)}
          className="btn outline small"
        >
          <Compass className="h-3.5 w-3.5 text-[var(--dm-oxblood)]" />
          {labels.show}
        </button>
      </div>
    );
  }

  return (
    <section className="mt-5 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-[0_1px_0_rgba(28,26,23,0.05)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--dm-line)] pb-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-gold-soft)]">
            <Compass className="h-4 w-4 text-[var(--dm-oxblood)]" />
          </span>
          <span className="eyebrow text-[var(--dm-oxblood)]">{labels.header}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="text-xs font-semibold text-[var(--dm-ink-soft)]">
            {labels.stepOf(stepIdx + 1, STEPS.length)}
          </span>
          <button
            type="button"
            onClick={() => toggleCollapsed(true)}
            className="btn outline small"
            title={labels.hide}
          >
            <X className="h-3.5 w-3.5" />
            {labels.hide}
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-5 md:grid-cols-[1.35fr_0.65fr] md:items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[var(--dm-oxblood)]">
            {renderIcon(step.id)}
            <span>{step.badge[lang]}</span>
          </div>
          <h2 className="font-display mt-1.5 text-xl font-bold text-[var(--dm-ink)]">
            {step.title[lang]}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--dm-ink-soft)]">
            {step.description[lang]}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent('dm-navigate', { detail: step.target }),
                )
              }
              className="btn small"
            >
              {step.ctaLabel[lang]}
            </button>
            <button
              type="button"
              onClick={() => speakGerman(step.germanSample)}
              className="btn outline small"
            >
              <Volume2 className="h-3.5 w-3.5 text-[var(--dm-oxblood)]" />
              {labels.listen}
            </button>
          </div>
        </div>

        <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-gold-soft)] p-4">
          <div className="eyebrow">Deutsch Beispiel</div>
          <p className="serif mt-1.5 text-base font-medium italic text-[var(--dm-ink)]">
            „{step.germanSample}“
          </p>
          <div className="mt-4 flex items-center justify-between border-t border-[var(--dm-line)] pt-3">
            <div className="flex gap-1.5">
              {STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={s.title[lang]}
                  onClick={() => setStepIdx(idx)}
                  className={`h-2 rounded-[4px] transition-all ${
                    idx === stepIdx
                      ? 'w-6 bg-[var(--dm-oxblood)]'
                      : 'w-2.5 bg-[var(--dm-line)] hover:bg-[var(--dm-ink-soft)]'
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                aria-label="Previous"
                onClick={() =>
                  setStepIdx((i) => (i - 1 + STEPS.length) % STEPS.length)
                }
                className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-1.5 text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={() => setStepIdx((i) => (i + 1) % STEPS.length)}
                className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-1.5 text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

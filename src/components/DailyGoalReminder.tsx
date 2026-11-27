import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  type AppLang,
  DAILY_GOAL,
  getAppLang,
  getTodayDateKey,
  getWeeklyLessonData,
  subscribeLangUpdates,
  subscribeProgressUpdates,
} from '../lib/progressStore';

const DISMISSED_DATE_KEY = 'dm_reminder_dismissed_date';
const NOTIFIED_DATE_KEY = 'dm_reminder_notified_date';
const TOPICS_STORAGE_KEY = 'dm_done';
const REMINDER_HOUR = 18; // 6:00 PM local time

export interface StudySessionSuggestion {
  id: string;
  durationMinutes: 5;
  page: 'vocabulary' | 'practice' | 'level' | 'courses';
  level?: 'A1' | 'A2' | 'B1';
  skill?: 'Grammatik' | 'Sprechen' | 'Schreiben' | 'Hören';
  badge: Record<AppLang, string>;
  title: Record<AppLang, string>;
  description: Record<AppLang, string>;
}

const SESSION_SUGGESTIONS: StudySessionSuggestion[] = [
  {
    id: 'vocab-sprint',
    durationMinutes: 5,
    page: 'vocabulary',
    badge: {
      en: '5-MIN VOCABULARY',
      fr: 'VOCABULAIRE · 5 MIN',
      de: '5-MIN-WORTSCHATZ',
    },
    title: {
      en: 'Everyday German Flashcards (5 words)',
      fr: 'Cartes de vocabulaire du quotidien (5 mots)',
      de: 'Alltagswortschatz-Karten (5 Wörter)',
    },
    description: {
      en: 'Review core nouns like das Haus, der Apfel, and die Schule with audio and example sentences.',
      fr: 'Révisez des noms essentiels comme das Haus, der Apfel et die Schule avec des phrases d’exemple.',
      de: 'Wiederhole wichtige Nomen wie das Haus, der Apfel und die Schule mit Beispielsätzen.',
    },
  },
  {
    id: 'grammar-quiz',
    durationMinutes: 5,
    page: 'practice',
    badge: {
      en: '5-MIN QUIZ',
      fr: 'QUIZ · 5 MIN',
      de: '5-MIN-QUIZ',
    },
    title: {
      en: 'Quick A1 Articles & Plurals Check',
      fr: 'Quiz rapide : articles A1 et pluriels',
      de: 'Kurzer Check: A1-Artikel & Plural',
    },
    description: {
      en: 'Answer 5 rapid questions on der, die, das and verb endings to earn points toward today’s goal.',
      fr: 'Répondez à 5 questions rapides sur der, die, das et les verbes pour avancer vers votre objectif.',
      de: 'Beantworte 5 kurze Fragen zu der, die, das und Verbendungen für dein Tagesziel.',
    },
  },
  {
    id: 'speaking-cafe',
    durationMinutes: 5,
    page: 'level',
    level: 'A1',
    skill: 'Sprechen',
    badge: {
      en: '5-MIN SPEAKING',
      fr: 'ORAL · 5 MIN',
      de: '5-MIN-SPRECHEN',
    },
    title: {
      en: 'A1 Dialogue: Ordering in a Café',
      fr: 'Dialogue A1 : commander au café',
      de: 'A1-Dialog: Im Café bestellen',
    },
    description: {
      en: 'Listen to short German lines and speak roles A and B aloud to build speaking confidence.',
      fr: 'Écoutez de courtes phrases en allemand et répétez les rôles A et B à voix haute.',
      de: 'Höre dir kurze Sätze an und sprich die Rollen A und B laut mit.',
    },
  },
  {
    id: 'grammar-a1-focus',
    durationMinutes: 5,
    page: 'level',
    level: 'A1',
    skill: 'Grammatik',
    badge: {
      en: '5-MIN GRAMMAR',
      fr: 'GRAMMAIRE · 5 MIN',
      de: '5-MIN-GRAMMATIK',
    },
    title: {
      en: 'Master One A1 Grammar Rule',
      fr: 'Maîtriser une règle de grammaire A1',
      de: 'Eine A1-Grammatikregel festigen',
    },
    description: {
      en: 'Read one concise rule, try the 3 quick practice prompts, and mark the topic as learned.',
      fr: 'Lisez une règle concise, faites les 3 exercices rapides et marquez le sujet comme appris.',
      de: 'Lies eine kompakte Regel, löse 3 kurze Übungen und markiere das Thema als gelernt.',
    },
  },
  {
    id: 'writing-note',
    durationMinutes: 5,
    page: 'level',
    level: 'A1',
    skill: 'Schreiben',
    badge: {
      en: '5-MIN WRITING',
      fr: 'ÉCRIT · 5 MIN',
      de: '5-MIN-SCHREIBEN',
    },
    title: {
      en: 'Short Informal Message (Schreiben A1)',
      fr: 'Message court informel (Schreiben A1)',
      de: 'Kurze informelle Nachricht (Schreiben A1)',
    },
    description: {
      en: 'Practice the 5-part German message structure and complete the quick informell/formell check.',
      fr: 'Pratiquez la structure en 5 parties d’un message allemand et le quiz informel/formel.',
      de: 'Übe den 5-teiligen Aufbau einer deutschen Nachricht mit dem Kurzquiz.',
    },
  },
];

const UNLEARNED_GRAMMAR_SUGGESTIONS: Array<{
  topicKey: string;
  level: 'A1' | 'A2';
  titles: Record<AppLang, string>;
}> = [
  {
    topicKey: 'A10',
    level: 'A1',
    titles: {
      en: '5-Min A1 Rule: sein & haben (to be, to have)',
      fr: 'Règle A1 (5 min) : sein & haben (être, avoir)',
      de: '5-Min-A1-Regel: sein & haben',
    },
  },
  {
    topicKey: 'A11',
    level: 'A1',
    titles: {
      en: '5-Min A1 Rule: Present Tense Endings',
      fr: 'Règle A1 (5 min) : terminaisons au présent',
      de: '5-Min-A1-Regel: Präsens-Endungen',
    },
  },
  {
    topicKey: 'A12',
    level: 'A1',
    titles: {
      en: '5-Min A1 Rule: Nouns, Articles & Plurals',
      fr: 'Règle A1 (5 min) : noms, articles et pluriels',
      de: '5-Min-A1-Regel: Nomen, Artikel & Plural',
    },
  },
  {
    topicKey: 'A20',
    level: 'A2',
    titles: {
      en: '5-Min A2 Rule: Perfekt (Spoken Past)',
      fr: 'Règle A2 (5 min) : le Perfekt (passé parlé)',
      de: '5-Min-A2-Regel: Perfekt (gesprochene Vergangenheit)',
    },
  },
];

interface ReminderStrings {
  eyebrow: string;
  headline: (done: number, goal: number) => string;
  subline: string;
  startBtn: string;
  swapBtn: string;
  dismissBtn: string;
  enableNotifBtn: string;
  notifEnabled: string;
  notifDenied: string;
  notifBody: (title: string) => string;
}

const REMINDER_I18N: Record<AppLang, ReminderStrings> = {
  en: {
    eyebrow: '6:00 PM STUDY CHECK-IN',
    headline: (done, goal) =>
      `Still time to hit today’s goal (${done}/${goal} lessons completed)`,
    subline:
      'Keep your daily streak going with this quick, focused 5-minute session:',
    startBtn: 'Start 5-min session →',
    swapBtn: 'Another 5-min idea',
    dismissBtn: 'Dismiss for today',
    enableNotifBtn: 'Enable 6 PM browser alerts',
    notifEnabled: 'Daily 6 PM browser notifications enabled.',
    notifDenied: 'Browser notifications are blocked in your browser settings.',
    notifBody: (title) => `Recommended 5-min study session: ${title}`,
  },
  fr: {
    eyebrow: 'RAPPEL DE 18 H',
    headline: (done, goal) =>
      `Il est encore temps d’atteindre l’objectif du jour (${done}/${goal} leçons)`,
    subline:
      'Préservez votre série quotidienne avec cette courte session ciblée de 5 minutes :',
    startBtn: 'Démarrer (5 min) →',
    swapBtn: 'Autre idée (5 min)',
    dismissBtn: 'Ignorer aujourd’hui',
    enableNotifBtn: 'Activer l’alerte navigateur à 18 h',
    notifEnabled: 'Notifications quotidiennes à 18 h activées.',
    notifDenied: 'Les notifications sont bloquées dans les paramètres du navigateur.',
    notifBody: (title) => `Session recommandée (5 min) : ${title}`,
  },
  de: {
    eyebrow: '18-UHR-LERNERINNERUNG',
    headline: (done, goal) =>
      `Noch Zeit für dein Tagesziel (${done}/${goal} Lektionen abgeschlossen)`,
    subline:
      'Halte deine Lernserie mit dieser kurzen, gezielten 5-Minuten-Einheit am Laufen:',
    startBtn: '5-Min-Einheit starten →',
    swapBtn: 'Andere 5-Min-Idee',
    dismissBtn: 'Heute ausblenden',
    enableNotifBtn: '18-Uhr-Benachrichtigung aktivieren',
    notifEnabled: 'Tägliche 18-Uhr-Benachrichtigungen aktiviert.',
    notifDenied: 'Browser-Benachrichtigungen sind in deinen Einstellungen blockiert.',
    notifBody: (title) => `Empfohlene 5-Minuten-Einheit: ${title}`,
  },
};

function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore private browsing or quota errors
  }
}

function getPreferredSessionIndex(lang: AppLang): number {
  const goalEl = document.getElementById('goal') as HTMLSelectElement | null;
  const goalText = (goalEl?.value || '').toLowerCase();
  if (goalText.includes('speak') || goalText.includes('orale') || goalText.includes('sprechen')) {
    return 2; // speaking-cafe
  }
  if (goalText.includes('goethe') || goalText.includes('telc') || goalText.includes('ösd')) {
    return 1; // grammar-quiz
  }
  const day = new Date().getDate();
  void lang;
  return day % SESSION_SUGGESTIONS.length;
}

function resolveDailySuggestion(
  offset: number,
  lang: AppLang,
): StudySessionSuggestion {
  const baseIdx = getPreferredSessionIndex(lang);
  const idx = (baseIdx + offset) % SESSION_SUGGESTIONS.length;
  const chosen = SESSION_SUGGESTIONS[idx];

  if (chosen.id === 'grammar-a1-focus') {
    try {
      const doneRaw = readStorage(TOPICS_STORAGE_KEY);
      const doneMap = (doneRaw ? JSON.parse(doneRaw) : {}) as Record<string, boolean>;
      const nextTopic = UNLEARNED_GRAMMAR_SUGGESTIONS.find((t) => !doneMap[t.topicKey]);
      if (nextTopic) {
        return {
          ...chosen,
          level: nextTopic.level,
          title: nextTopic.titles,
        };
      }
    } catch {
      // Fall back to default grammar suggestion
    }
  }

  return chosen;
}

function getNotificationPermissionState(): NotificationPermission | 'unsupported' {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

export function DailyGoalReminder() {
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [todayLessons, setTodayLessons] = useState<number>(() => {
    const data = getWeeklyLessonData(getAppLang());
    return data[data.length - 1]?.lessons ?? 0;
  });
  const [now, setNow] = useState<Date>(() => new Date());
  const [dismissedDate, setDismissedDate] = useState<string | null>(() =>
    readStorage(DISMISSED_DATE_KEY),
  );
  const [suggestionOffset, setSuggestionOffset] = useState(0);
  const [notifPermission, setNotifPermission] = useState<NotificationPermission | 'unsupported'>(
    () => getNotificationPermissionState(),
  );

  const todayKey = getTodayDateKey();
  const isAfter6PM = now.getHours() >= REMINDER_HOUR;
  const goalMet = todayLessons >= DAILY_GOAL;
  const isDismissedToday = dismissedDate === todayKey;
  const shouldShowAlert = isAfter6PM && !goalMet && !isDismissedToday;

  const suggestion = useMemo(
    () => resolveDailySuggestion(suggestionOffset, lang),
    [suggestionOffset, lang],
  );

  const t = REMINDER_I18N[lang];

  const triggerDailyNotificationIfNeeded = useCallback(
    (currentNow: Date, lessonsCount: number, currentLang: AppLang) => {
      if (currentNow.getHours() < REMINDER_HOUR) return;
      if (lessonsCount >= DAILY_GOAL) return;

      const key = getTodayDateKey();
      if (readStorage(DISMISSED_DATE_KEY) === key) return;
      if (readStorage(NOTIFIED_DATE_KEY) === key) return;

      const strings = REMINDER_I18N[currentLang];
      const activeSuggestion = resolveDailySuggestion(0, currentLang);
      const titleText = activeSuggestion.title[currentLang];

      writeStorage(NOTIFIED_DATE_KEY, key);

      window.dispatchEvent(
        new CustomEvent('dm-show-toast', {
          detail: `${strings.eyebrow}: ${titleText}`,
        }),
      );

      if (
        typeof window !== 'undefined' &&
        'Notification' in window &&
        Notification.permission === 'granted'
      ) {
        try {
          new Notification('DER Deutschmentor', {
            body: strings.notifBody(titleText),
          });
        } catch {
          // Ignore environments where Notification constructor is restricted
        }
      }
    },
    [],
  );

  useEffect(() => {
    const syncLessons = () => {
      const currentLang = getAppLang();
      const weekly = getWeeklyLessonData(currentLang);
      const count = weekly[weekly.length - 1]?.lessons ?? 0;
      setTodayLessons(count);
      return count;
    };

    const unsubProgress = subscribeProgressUpdates(() => {
      syncLessons();
    });
    const unsubLang = subscribeLangUpdates(() => {
      setLang(getAppLang());
      syncLessons();
    });

    // Check immediately if already past 6 PM
    triggerDailyNotificationIfNeeded(new Date(), syncLessons(), getAppLang());

    // Schedule exact wakeup at 18:00:00 today if before 6 PM, plus a 60s clock tick
    const current = new Date();
    let sixPmTimer: number | undefined;
    if (current.getHours() < REMINDER_HOUR) {
      const target = new Date(current);
      target.setHours(REMINDER_HOUR, 0, 1, 0);
      const delayMs = Math.max(1000, target.getTime() - current.getTime());
      sixPmTimer = window.setTimeout(() => {
        const firedAt = new Date();
        setNow(firedAt);
        triggerDailyNotificationIfNeeded(firedAt, syncLessons(), getAppLang());
      }, delayMs);
    }

    const intervalId = window.setInterval(() => {
      const tickNow = new Date();
      setNow(tickNow);
      triggerDailyNotificationIfNeeded(tickNow, syncLessons(), getAppLang());
    }, 60_000);

    return () => {
      unsubProgress();
      unsubLang();
      if (sixPmTimer !== undefined) window.clearTimeout(sixPmTimer);
      window.clearInterval(intervalId);
    };
  }, [triggerDailyNotificationIfNeeded]);

  async function handleEnableNotifications() {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    try {
      const perm = await Notification.requestPermission();
      setNotifPermission(perm);
      if (perm === 'granted') {
        window.dispatchEvent(new CustomEvent('dm-show-toast', { detail: t.notifEnabled }));
      } else if (perm === 'denied') {
        window.dispatchEvent(new CustomEvent('dm-show-toast', { detail: t.notifDenied }));
      }
    } catch {
      // Ignore permission prompt errors inside restricted iframes
    }
  }

  function handleStartSession() {
    window.dispatchEvent(
      new CustomEvent('dm-navigate', {
        detail: {
          page: suggestion.page,
          level: suggestion.level,
          skill: suggestion.skill,
        },
      }),
    );
  }

  function handleDismissToday() {
    writeStorage(DISMISSED_DATE_KEY, todayKey);
    setDismissedDate(todayKey);
  }

  if (!shouldShowAlert) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label={t.eyebrow}
      className="mt-5 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-gold-soft)] p-5 shadow-[0_1px_0_rgba(28,26,23,0.05)]"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="eyebrow inline-flex items-center gap-1.5">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="square" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
              {t.eyebrow}
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wide text-[var(--dm-gold)]">
              · {suggestion.badge[lang]}
            </span>
          </div>

          <h3 className="font-display mt-1.5 text-base font-bold text-[var(--dm-ink)]">
            {t.headline(todayLessons, DAILY_GOAL)}
          </h3>
          <p className="mt-1 text-xs text-[var(--dm-ink-soft)]">{t.subline}</p>

          <div className="mt-3 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3.5 py-2.5">
            <div className="font-display text-sm font-bold text-[var(--dm-ink)]">
              {suggestion.title[lang]}
            </div>
            <div className="mt-0.5 text-xs text-[var(--dm-ink-soft)]">
              {suggestion.description[lang]}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-stretch gap-2 sm:items-end">
          <button
            type="button"
            className="btn small"
            onClick={handleStartSession}
          >
            {t.startBtn}
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn outline small"
              onClick={() => setSuggestionOffset((prev) => prev + 1)}
            >
              {t.swapBtn}
            </button>
            <button
              type="button"
              className="rounded-[8px] px-2.5 py-1.5 text-xs font-semibold text-[var(--dm-ink-soft)] hover:bg-[var(--dm-paper-raised)] hover:text-[var(--dm-ink)]"
              onClick={handleDismissToday}
            >
              {t.dismissBtn}
            </button>
          </div>

          {notifPermission === 'default' && (
            <button
              type="button"
              onClick={handleEnableNotifications}
              className="inline-flex items-center gap-1.5 text-left text-[11px] font-semibold text-[var(--dm-oxblood)] hover:underline sm:text-right"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="square" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg>
              <span>{t.enableNotifBtn}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  type AppLang,
  DAILY_GOAL,
  type DailyLessonPoint,
  getActiveStreak,
  getAppLang,
  getWeeklyLessonData,
  getWeeklyTotal,
  recordTodayLessonDelta,
  subscribeLangUpdates,
  subscribeProgressUpdates,
  syncDashboardCounters,
} from '../lib/progressStore';
import { syncCurrentProgressToCloud } from './AuthPanel';

interface ChartStrings {
  eyebrow: string;
  title: string;
  lessonSingular: string;
  lessonPlural: string;
  last7Days: string;
  activeDays: string;
  dayStreak: string;
  weeklyGoal: string;
  logLesson: string;
  logLessonTitle: string;
  undoTitle: string;
  today: string;
  goalMet: string;
  goalShort: string;
  legendGoalMet: string;
  legendInProgress: string;
  legendToday: string;
  autoHint: string;
  enable6pmAlerts: string;
  alertsEnabledToast: string;
  alertsBlockedToast: string;
}

const CHART_I18N: Record<AppLang, ChartStrings> = {
  en: {
    eyebrow: 'WEEKLY PROGRESS',
    title: 'Completed lessons per day',
    lessonSingular: 'lesson',
    lessonPlural: 'lessons',
    last7Days: 'completed over the last 7 days',
    activeDays: 'active days',
    dayStreak: 'day streak',
    weeklyGoal: 'Weekly goal',
    logLesson: '+ Log lesson',
    logLessonTitle: 'Log a completed lesson for today',
    undoTitle: 'Undo one lesson logged today',
    today: 'Today',
    goalMet: 'Goal met',
    goalShort: 'Goal',
    legendGoalMet: 'Daily goal met',
    legendInProgress: 'In progress',
    legendToday: 'Today',
    autoHint: 'Completing grammar topics or quizzes updates today’s count automatically.',
    enable6pmAlerts: 'Enable 6 PM study reminder',
    alertsEnabledToast: 'Daily 6:00 PM study reminders enabled.',
    alertsBlockedToast: 'Notifications are blocked in your browser settings.',
  },
  fr: {
    eyebrow: 'PROGRESSION HEBDOMADAIRE',
    title: 'Leçons terminées par jour',
    lessonSingular: 'leçon',
    lessonPlural: 'leçons',
    last7Days: 'terminées sur les 7 derniers jours',
    activeDays: 'jours actifs',
    dayStreak: 'jours de série',
    weeklyGoal: 'Objectif semaine',
    logLesson: '+ Ajouter une leçon',
    logLessonTitle: 'Enregistrer une leçon terminée aujourd’hui',
    undoTitle: 'Annuler une leçon enregistrée aujourd’hui',
    today: 'Aujourd’hui',
    goalMet: 'Objectif atteint',
    goalShort: 'Objectif',
    legendGoalMet: 'Objectif quotidien atteint',
    legendInProgress: 'En cours',
    legendToday: 'Aujourd’hui',
    autoHint: 'Terminer des sujets de grammaire ou des quiz met à jour le total du jour.',
    enable6pmAlerts: 'Activer le rappel à 18 h',
    alertsEnabledToast: 'Rappels quotidiens à 18 h activés.',
    alertsBlockedToast: 'Les notifications sont bloquées dans votre navigateur.',
  },
  de: {
    eyebrow: 'WOCHENFORTSCHRITT',
    title: 'Abgeschlossene Lektionen pro Tag',
    lessonSingular: 'Lektion',
    lessonPlural: 'Lektionen',
    last7Days: 'in den letzten 7 Tagen abgeschlossen',
    activeDays: 'aktive Tage',
    dayStreak: 'Tage Serie',
    weeklyGoal: 'Wochenziel',
    logLesson: '+ Lektion eintragen',
    logLessonTitle: 'Eine abgeschlossene Lektion für heute eintragen',
    undoTitle: 'Eine heute eingetragene Lektion rückgängig machen',
    today: 'Heute',
    goalMet: 'Ziel erreicht',
    goalShort: 'Ziel',
    legendGoalMet: 'Tagesziel erreicht',
    legendInProgress: 'In Arbeit',
    legendToday: 'Heute',
    autoHint: 'Abgeschlossene Grammatikthemen oder Quizze aktualisieren den Tageswert automatisch.',
    enable6pmAlerts: '18-Uhr-Erinnerung aktivieren',
    alertsEnabledToast: 'Tägliche 18-Uhr-Lernerinnerungen aktiviert.',
    alertsBlockedToast: 'Benachrichtigungen sind im Browser blockiert.',
  },
};

interface ChartTooltipProps {
  active?: boolean;
  payload?: ReadonlyArray<{ payload?: DailyLessonPoint }>;
  t: ChartStrings;
}

function LessonTooltip({ active, payload, t }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }
  const point = payload[0]?.payload;
  if (!point) {
    return null;
  }

  const metGoal = point.lessons >= DAILY_GOAL;

  return (
    <div className="rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3.5 py-2.5 shadow-[0_1px_0_rgba(28,26,23,0.05)]">
      <div className="text-xs font-semibold text-[var(--dm-ink-soft)]">
        {point.fullDateLabel}
        {point.isToday ? ` · ${t.today}` : ''}
      </div>
      <div className="mt-1 flex items-center gap-2">
        <span className="font-display text-base font-bold text-[var(--dm-ink)]">
          {point.lessons} {point.lessons === 1 ? t.lessonSingular : t.lessonPlural}
        </span>
        <span
          className={`rounded-[6px] border border-[var(--dm-line)] px-2 py-0.5 text-[11px] font-semibold ${
            metGoal
              ? 'bg-[var(--dm-forest-soft)] text-[var(--dm-forest)] dark:text-[#A6D3BF]'
              : 'bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)]'
          }`}
        >
          {metGoal ? t.goalMet : `${t.goalShort}: ${DAILY_GOAL}`}
        </span>
      </div>
    </div>
  );
}

function readIsDarkTheme(): boolean {
  if (typeof document === 'undefined') return false;
  return document.documentElement.getAttribute('data-theme') === 'dark';
}

export function WeeklyProgressChart() {
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [data, setData] = useState<DailyLessonPoint[]>(() => getWeeklyLessonData(getAppLang()));
  const [isDark, setIsDark] = useState<boolean>(() => readIsDarkTheme());
  const [notifPerm, setNotifPerm] = useState<NotificationPermission | 'unsupported'>(() =>
    typeof window !== 'undefined' && 'Notification' in window
      ? Notification.permission
      : 'unsupported',
  );

  useEffect(() => {
    syncDashboardCounters(data);
    const unsubProgress = subscribeProgressUpdates(() => {
      const currentLang = getAppLang();
      const next = getWeeklyLessonData(currentLang);
      setData(next);
      syncDashboardCounters(next);
    });
    const unsubLang = subscribeLangUpdates(() => {
      const currentLang = getAppLang();
      setLang(currentLang);
      setData(getWeeklyLessonData(currentLang));
    });
    const onTheme = () => setIsDark(readIsDarkTheme());
    window.addEventListener('dm-theme-changed', onTheme);
    return () => {
      unsubProgress();
      unsubLang();
      window.removeEventListener('dm-theme-changed', onTheme);
    };
  }, []);

  const t = CHART_I18N[lang];
  const weeklyTotal = getWeeklyTotal(data);
  const weeklyGoal = DAILY_GOAL * 7;
  const goalPct = Math.min(100, Math.round((weeklyTotal / weeklyGoal) * 100));
  const activeDays = data.filter((d) => d.lessons > 0).length;
  const streak = getActiveStreak(data);
  const todayLessons = data[data.length - 1]?.lessons ?? 0;
  const maxLessons = Math.max(3, ...data.map((d) => d.lessons + 1));

  const colors = isDark
    ? {
        grid: '#334155',
        tick: '#CBD5E1',
        cursor: '#1E293B',
        goalMet: '#34D399',
        today: '#38BDF8',
        inProgress: '#60A5FA',
        empty: '#1E293B',
      }
    : {
        grid: '#DBE4F0',
        tick: '#475569',
        cursor: '#EFF6FF',
        goalMet: '#059669',
        today: '#1D4ED8',
        inProgress: '#60A5FA',
        empty: '#DBE4F0',
      };

  return (
    <div className="card mt-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="eyebrow">{t.eyebrow}</div>
          <h3 className="font-display mt-1 text-lg font-bold text-[var(--dm-ink)]">
            {t.title}
          </h3>
          <p className="mt-0.5 text-sm text-[var(--dm-ink-soft)]">
            {weeklyTotal} {weeklyTotal === 1 ? t.lessonSingular : t.lessonPlural} {t.last7Days} · {activeDays}/7 {t.activeDays}
            {streak > 0 ? ` · ${streak} ${t.dayStreak}` : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-2 text-right">
            <div className="text-[11px] font-semibold text-[var(--dm-ink-soft)]">
              {t.weeklyGoal} ({weeklyTotal}/{weeklyGoal})
            </div>
            <div className="mt-1 flex items-center gap-2">
              <div className="h-2 w-24 overflow-hidden rounded-[6px] bg-[var(--dm-line)]">
                <div
                  className="h-full rounded-[6px] transition-all duration-300"
                  style={{ width: `${goalPct}%`, backgroundColor: colors.goalMet }}
                />
              </div>
              <span className="font-display text-xs font-bold text-[var(--dm-ink)]">{goalPct}%</span>
            </div>
          </div>

          <button
            type="button"
            className="btn small"
            onClick={() => {
              setData(recordTodayLessonDelta(1));
              void syncCurrentProgressToCloud();
            }}
            title={t.logLessonTitle}
          >
            {t.logLesson}
          </button>
          {todayLessons > 0 && (
            <button
              type="button"
              className="btn outline small"
              onClick={() => {
                setData(recordTodayLessonDelta(-1));
                void syncCurrentProgressToCloud();
              }}
              title={t.undoTitle}
              aria-label={t.undoTitle}
            >
              −1
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 12, left: -20, bottom: 0 }}
            barCategoryGap="24%"
          >
            <CartesianGrid
              stroke={colors.grid}
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="dayLabel"
              axisLine={false}
              tickLine={false}
              tick={{ fill: colors.tick, fontSize: 12, fontWeight: 600 }}
              dy={6}
            />
            <YAxis
              allowDecimals={false}
              domain={[0, maxLessons]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: colors.tick, fontSize: 12 }}
            />
            <Tooltip
              content={<LessonTooltip t={t} />}
              cursor={{ fill: colors.cursor, opacity: 0.45 }}
            />
            <ReferenceLine
              y={DAILY_GOAL}
              stroke={colors.goalMet}
              strokeDasharray="4 4"
              strokeOpacity={0.7}
            />
            <Bar dataKey="lessons" radius={[6, 6, 0, 0]} maxBarSize={44}>
              {data.map((entry) => {
                let fill = colors.empty;
                if (entry.lessons >= DAILY_GOAL) {
                  fill = colors.goalMet;
                } else if (entry.lessons > 0) {
                  fill = entry.isToday ? colors.today : colors.inProgress;
                }
                return <Cell key={entry.dateKey} fill={fill} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--dm-line)] pt-3 text-xs text-[var(--dm-ink-soft)]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-[2px]"
              style={{ backgroundColor: colors.goalMet }}
            />
            {t.legendGoalMet} ({DAILY_GOAL}+ {t.lessonPlural})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-[2px]"
              style={{ backgroundColor: colors.inProgress }}
            />
            {t.legendInProgress}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-[2px]"
              style={{ backgroundColor: colors.today }}
            />
            {t.legendToday}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span>{t.autoHint}</span>
          {notifPerm === 'default' && (
            <button
              type="button"
              onClick={async () => {
                if (typeof window === 'undefined' || !('Notification' in window)) return;
                try {
                  const perm = await Notification.requestPermission();
                  setNotifPerm(perm);
                  if (perm === 'granted') {
                    window.dispatchEvent(
                      new CustomEvent('dm-show-toast', { detail: t.alertsEnabledToast }),
                    );
                  } else if (perm === 'denied') {
                    window.dispatchEvent(
                      new CustomEvent('dm-show-toast', { detail: t.alertsBlockedToast }),
                    );
                  }
                } catch {
                  // Ignore notification permission errors in restricted environments
                }
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--dm-oxblood)] hover:underline"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="square" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg>
              <span>{t.enable6pmAlerts}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export type AppLang = 'en' | 'fr' | 'de';

export interface DailyLessonPoint {
  dateKey: string;
  dayLabel: string;
  fullDateLabel: string;
  lessons: number;
  isToday: boolean;
}

const STORAGE_KEY = 'dm_daily_lessons';
const TOPICS_STORAGE_KEY = 'dm_done';
const LANG_STORAGE_KEY = 'dm_lang';
const EVENT_NAME = 'dm-progress-updated';
const LANG_EVENT_NAME = 'dm-lang-changed';
const TOPICS_EVENT_NAME = 'dm-topics-synced';
export const DAILY_GOAL = 2;

const LOCALE_MAP: Record<AppLang, string> = {
  en: 'en-US',
  fr: 'fr-FR',
  de: 'de-DE',
};

const TODAY_LABEL: Record<AppLang, string> = {
  en: 'Today',
  fr: 'Aujourd’hui',
  de: 'Heute',
};

export function getAppLang(): AppLang {
  try {
    const raw = localStorage.getItem(LANG_STORAGE_KEY);
    if (raw === 'en' || raw === 'fr' || raw === 'de') {
      return raw;
    }
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

export function setAppLang(lang: AppLang): void {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new CustomEvent(LANG_EVENT_NAME, { detail: lang }));
}

export function subscribeLangUpdates(listener: () => void): () => void {
  window.addEventListener(LANG_EVENT_NAME, listener);
  window.addEventListener('storage', listener);
  return () => {
    window.removeEventListener(LANG_EVENT_NAME, listener);
    window.removeEventListener('storage', listener);
  };
}

export function toLocalDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayDateKey(): string {
  return toLocalDateKey(new Date());
}

function getPastDates(days: number): Date[] {
  const result: Date[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    result.push(d);
  }
  return result;
}

function seedDefaultMap(): Record<string, number> {
  const samplePattern = [1, 0, 0, 2, 1, 2, 1];
  const dates = getPastDates(7);
  const map: Record<string, number> = {};
  dates.forEach((d, idx) => {
    map[toLocalDateKey(d)] = samplePattern[idx] ?? 0;
  });
  return map;
}

export function loadLessonMap(): Record<string, number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = seedDefaultMap();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') {
      return seedDefaultMap();
    }
    const clean: Record<string, number> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'number' && Number.isFinite(v) && v >= 0) {
        clean[k] = Math.floor(v);
      }
    }
    return clean;
  } catch {
    return seedDefaultMap();
  }
}

function saveLessonMap(map: Record<string, number>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function mergeCloudDailyLessons(cloudMap: Record<string, number>): void {
  const localMap = loadLessonMap();
  const merged: Record<string, number> = { ...localMap };
  for (const [dateKey, count] of Object.entries(cloudMap)) {
    if (typeof count === 'number' && Number.isFinite(count) && count >= 0) {
      merged[dateKey] = Math.max(merged[dateKey] ?? 0, Math.floor(count));
    }
  }
  saveLessonMap(merged);
  syncDashboardCounters(getWeeklyLessonData());
  window.dispatchEvent(new CustomEvent(EVENT_NAME));
}

export function mergeCloudLearnedTopics(cloudTopics: Record<string, boolean>): void {
  try {
    const raw = localStorage.getItem(TOPICS_STORAGE_KEY);
    const localTopics = (raw ? JSON.parse(raw) : {}) as Record<string, boolean>;
    const merged: Record<string, boolean> = { ...localTopics };
    for (const [topicKey, learned] of Object.entries(cloudTopics)) {
      if (typeof learned === 'boolean') {
        merged[topicKey] = learned;
      }
    }
    localStorage.setItem(TOPICS_STORAGE_KEY, JSON.stringify(merged));
    window.dispatchEvent(new CustomEvent(TOPICS_EVENT_NAME, { detail: merged }));
  } catch {
    // Ignore storage errors
  }
}

export function getWeeklyLessonData(lang: AppLang = getAppLang()): DailyLessonPoint[] {
  const map = loadLessonMap();
  const dates = getPastDates(7);
  const todayKey = toLocalDateKey(dates[dates.length - 1]);
  const locale = LOCALE_MAP[lang];
  const dayFmt = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  const fullFmt = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return dates.map((d) => {
    const dateKey = toLocalDateKey(d);
    return {
      dateKey,
      dayLabel: dateKey === todayKey ? TODAY_LABEL[lang] : dayFmt.format(d),
      fullDateLabel: fullFmt.format(d),
      lessons: map[dateKey] ?? 0,
      isToday: dateKey === todayKey,
    };
  });
}

export function getWeeklyTotal(data: DailyLessonPoint[]): number {
  return data.reduce((sum, d) => sum + d.lessons, 0);
}

export function getActiveStreak(data: DailyLessonPoint[]): number {
  let streak = 0;
  for (let i = data.length - 1; i >= 0; i--) {
    if (data[i].lessons > 0) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export function recordTodayLessonDelta(delta: number): DailyLessonPoint[] {
  const map = loadLessonMap();
  const todayKey = getTodayDateKey();
  const current = map[todayKey] ?? 0;
  const nextVal = Math.max(0, Math.min(200, current + delta));
  map[todayKey] = nextVal;
  saveLessonMap(map);
  const updated = getWeeklyLessonData();
  syncDashboardCounters(updated);
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { dateKey: todayKey, lessons: nextVal } }));
  return updated;
}

export function syncDashboardCounters(data?: DailyLessonPoint[]): void {
  const points = data ?? getWeeklyLessonData();
  const weeklyTotal = getWeeklyTotal(points);
  const lessonsEl = document.getElementById('lessonsDone');
  if (lessonsEl) {
    lessonsEl.textContent = String(weeklyTotal);
  }
}

export function subscribeProgressUpdates(listener: () => void): () => void {
  window.addEventListener(EVENT_NAME, listener);
  window.addEventListener('storage', listener);
  return () => {
    window.removeEventListener(EVENT_NAME, listener);
    window.removeEventListener('storage', listener);
  };
}

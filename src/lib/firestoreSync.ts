import { type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import { type PremiumLevelCode } from '../data/premiumTypes';
import { db, handleFirestoreError, OperationType } from './firebase';
import { type AppLang } from './progressStore';

const DEFAULT_GOAL = 'Learn German from A1 to C1';
const DATE_KEY_RE = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;
const TOPIC_KEY_RE = /^[a-zA-Z0-9_-]{2,16}$/;

function clampString(value: string, maxLen: number, fallback: string): string {
  const trimmed = value.trim();
  if (!trimmed) return fallback;
  return trimmed.slice(0, maxLen);
}

function sanitizeLang(lang: string): AppLang {
  if (lang === 'fr' || lang === 'de' || lang === 'en') {
    return lang;
  }
  return 'en';
}

export interface CloudUserProfile {
  uid: string;
  displayName: string;
  goal: string;
  preferredLang: AppLang;
  phone: string;
  role: 'student' | 'admin';
  plan: 'free' | 'premium';
  unlockedLevels: PremiumLevelCode[];
  currentLevel: PremiumLevelCode;
  currentModule: number;
  progressPct: number;
  streakDays: number;
  timeSpentMinutes: number;
  adminNote: string;
  createdAtMs: number;
  lastActivityAtMs: number;
}

const VALID_CEFR_SET = new Set<PremiumLevelCode>(['A1', 'A2', 'B1', 'B2', 'C1']);

function parseLevelArray(raw: unknown): PremiumLevelCode[] {
  if (!Array.isArray(raw)) return [];
  const out: PremiumLevelCode[] = [];
  for (const item of raw) {
    if (typeof item === 'string' && VALID_CEFR_SET.has(item as PremiumLevelCode)) {
      const code = item as PremiumLevelCode;
      if (!out.includes(code)) out.push(code);
    }
  }
  return out;
}

function parseUserProfileDoc(
  uid: string,
  data: Record<string, unknown>,
  fallbackName: string,
  fallbackLang: AppLang,
): CloudUserProfile {
  const curLv =
    typeof data.currentLevel === 'string' && VALID_CEFR_SET.has(data.currentLevel as PremiumLevelCode)
      ? (data.currentLevel as PremiumLevelCode)
      : 'A1';
  const curMod =
    typeof data.currentModule === 'number' && Number.isFinite(data.currentModule)
      ? Math.max(1, Math.min(30, Math.floor(data.currentModule)))
      : 1;
  const pct =
    typeof data.progressPct === 'number' && Number.isFinite(data.progressPct)
      ? Math.max(0, Math.min(100, Math.floor(data.progressPct)))
      : 0;
  const streak =
    typeof data.streakDays === 'number' && Number.isFinite(data.streakDays)
      ? Math.max(0, Math.floor(data.streakDays))
      : 0;
  const mins =
    typeof data.timeSpentMinutes === 'number' && Number.isFinite(data.timeSpentMinutes)
      ? Math.max(0, Math.floor(data.timeSpentMinutes))
      : 0;

  return {
    uid,
    displayName:
      typeof data.displayName === 'string' && data.displayName
        ? data.displayName
        : fallbackName,
    goal: typeof data.goal === 'string' && data.goal ? data.goal : DEFAULT_GOAL,
    preferredLang: sanitizeLang(String(data.preferredLang || fallbackLang)),
    phone: typeof data.phone === 'string' ? data.phone : '',
    role: data.role === 'admin' ? 'admin' : 'student',
    plan: data.plan === 'premium' ? 'premium' : 'free',
    unlockedLevels: parseLevelArray(data.unlockedLevels),
    currentLevel: curLv,
    currentModule: curMod,
    progressPct: pct,
    streakDays: streak,
    timeSpentMinutes: mins,
    adminNote: typeof data.adminNote === 'string' ? data.adminNote : '',
    createdAtMs: toMillisSafe(data.createdAt),
    lastActivityAtMs: toMillisSafe(data.lastActivityAt) || toMillisSafe(data.updatedAt),
  };
}

export async function ensureUserDocuments(
  user: User,
  preferredLang: AppLang,
  goal = DEFAULT_GOAL,
  phone = '',
): Promise<CloudUserProfile | null> {
  if (!user.emailVerified) {
    return null;
  }

  const userPath = `users/${user.uid}`;
  const privatePath = `users/${user.uid}/private/info`;
  const userRef = doc(db, 'users', user.uid);
  const privateRef = doc(db, 'users', user.uid, 'private', 'info');

  let existingSnap;
  try {
    existingSnap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  const fallbackName = clampString(
    user.displayName || (user.email ? user.email.split('@')[0] : 'Student') || 'Student',
    80,
    'Student',
  );

  if (existingSnap.exists()) {
    const data = existingSnap.data() as Record<string, unknown>;
    const cleanPhone = phone.trim().slice(0, 32);
    try {
      const updatePayload: Record<string, unknown> = {
        lastActivityAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (cleanPhone && cleanPhone !== data.phone) {
        updatePayload.phone = cleanPhone;
      }
      await updateDoc(userRef, updatePayload);
    } catch {
      // Non-fatal activity touch
    }
    return parseUserProfileDoc(user.uid, data, fallbackName, preferredLang);
  }

  const safeGoal = clampString(goal, 120, DEFAULT_GOAL);
  const safeLang = sanitizeLang(preferredLang);
  const safeEmail = clampString(user.email || 'unknown@user', 254, 'unknown@user');
  const safePhone = phone.trim().slice(0, 32);
  const safeProvider = clampString(
    user.providerData[0]?.providerId || 'password',
    40,
    'password',
  );

  const batch = writeBatch(db);
  batch.set(userRef, {
    uid: user.uid,
    displayName: fallbackName,
    goal: safeGoal,
    preferredLang: safeLang,
    phone: safePhone,
    role: 'student',
    plan: 'free',
    unlockedLevels: [],
    currentLevel: 'A1',
    currentModule: 1,
    progressPct: 0,
    streakDays: 0,
    timeSpentMinutes: 0,
    lastActivityAt: serverTimestamp(),
    adminNote: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  batch.set(privateRef, {
    userId: user.uid,
    email: safeEmail,
    phone: safePhone,
    provider: safeProvider,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${userPath} & ${privatePath}`);
  }

  const now = Date.now();
  return {
    uid: user.uid,
    displayName: fallbackName,
    goal: safeGoal,
    preferredLang: safeLang,
    phone: safePhone,
    role: 'student',
    plan: 'free',
    unlockedLevels: [],
    currentLevel: 'A1',
    currentModule: 1,
    progressPct: 0,
    streakDays: 0,
    timeSpentMinutes: 0,
    adminNote: '',
    createdAtMs: now,
    lastActivityAtMs: now,
  };
}

export async function updateCloudProfile(
  user: User,
  displayName: string,
  goal: string,
  preferredLang: AppLang,
  phone?: string,
): Promise<void> {
  if (!user.emailVerified) return;

  const userPath = `users/${user.uid}`;
  const userRef = doc(db, 'users', user.uid);
  const patch: Record<string, unknown> = {
    displayName: clampString(displayName, 80, 'Student'),
    goal: clampString(goal, 120, DEFAULT_GOAL),
    preferredLang: sanitizeLang(preferredLang),
    lastActivityAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (typeof phone === 'string') {
    patch.phone = phone.trim().slice(0, 32);
  }
  try {
    await updateDoc(userRef, patch);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
}

export async function syncUserActivitySummary(
  user: User,
  summary: {
    currentLevel: PremiumLevelCode;
    currentModule: number;
    progressPct: number;
    streakDays: number;
    timeSpentMinutes: number;
  },
): Promise<void> {
  if (!user.emailVerified) return;
  const userRef = doc(db, 'users', user.uid);
  try {
    await updateDoc(userRef, {
      currentLevel: VALID_CEFR_SET.has(summary.currentLevel) ? summary.currentLevel : 'A1',
      currentModule: Math.max(1, Math.min(30, Math.floor(summary.currentModule))),
      progressPct: Math.max(0, Math.min(100, Math.floor(summary.progressPct))),
      streakDays: Math.max(0, Math.min(3650, Math.floor(summary.streakDays))),
      timeSpentMinutes: Math.max(0, Math.min(100000, Math.floor(summary.timeSpentMinutes))),
      lastActivityAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch {
    // Profile may still be initializing on first login
  }
}

export async function syncDailyLessonToCloud(
  user: User,
  dateKey: string,
  lessons: number,
): Promise<void> {
  if (!user.emailVerified || !DATE_KEY_RE.test(dateKey)) return;

  const safeLessons = Math.max(0, Math.min(200, Math.floor(lessons)));
  const docPath = `users/${user.uid}/dailyLessons/${dateKey}`;
  const ref = doc(db, 'users', user.uid, 'dailyLessons', dateKey);
  try {
    await setDoc(ref, {
      userId: user.uid,
      dateKey,
      lessons: safeLessons,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export async function syncLearnedTopicToCloud(
  user: User,
  topicKey: string,
  learned: boolean,
): Promise<void> {
  if (!user.emailVerified || !TOPIC_KEY_RE.test(topicKey)) return;

  const docPath = `users/${user.uid}/learnedTopics/${topicKey}`;
  const ref = doc(db, 'users', user.uid, 'learnedTopics', topicKey);
  try {
    await setDoc(ref, {
      userId: user.uid,
      topicKey,
      learned: Boolean(learned),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export async function loadCloudProgress(user: User): Promise<{
  dailyLessons: Record<string, number>;
  learnedTopics: Record<string, boolean>;
} | null> {
  if (!user.emailVerified) return null;

  const dailyPath = `users/${user.uid}/dailyLessons`;
  const topicsPath = `users/${user.uid}/learnedTopics`;

  let dailySnap;
  try {
    dailySnap = await getDocs(
      query(collection(db, 'users', user.uid, 'dailyLessons'), where('userId', '==', user.uid)),
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, dailyPath);
  }

  let topicsSnap;
  try {
    topicsSnap = await getDocs(
      query(collection(db, 'users', user.uid, 'learnedTopics'), where('userId', '==', user.uid)),
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, topicsPath);
  }

  const dailyLessons: Record<string, number> = {};
  dailySnap.forEach((docSnap) => {
    const data = docSnap.data();
    if (
      typeof data.dateKey === 'string' &&
      DATE_KEY_RE.test(data.dateKey) &&
      typeof data.lessons === 'number' &&
      Number.isFinite(data.lessons)
    ) {
      dailyLessons[data.dateKey] = Math.max(0, Math.min(200, Math.floor(data.lessons)));
    }
  });

  const learnedTopics: Record<string, boolean> = {};
  topicsSnap.forEach((docSnap) => {
    const data = docSnap.data();
    if (typeof data.topicKey === 'string' && typeof data.learned === 'boolean') {
      learnedTopics[data.topicKey] = data.learned;
    }
  });

  return { dailyLessons, learnedTopics };
}

export type AdminDraftCategory = 'lesson' | 'grammar' | 'exam' | 'announcement' | 'general';
export type AdminDraftLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'ALL';

export interface AdminDraftRecord {
  id: string;
  title: string;
  category: AdminDraftCategory;
  cefrLevel: AdminDraftLevel;
  content: string;
  updatedAtMs: number;
}

const ADMIN_CATEGORIES = new Set<AdminDraftCategory>([
  'lesson',
  'grammar',
  'exam',
  'announcement',
  'general',
]);
const ADMIN_LEVELS = new Set<AdminDraftLevel>(['A1', 'A2', 'B1', 'B2', 'C1', 'ALL']);
const SAFE_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;

export async function fetchAdminDrafts(user: User): Promise<AdminDraftRecord[]> {
  if (!user.emailVerified) return [];
  const draftsPath = 'adminDrafts';
  let snap;
  try {
    snap = await getDocs(
      query(collection(db, 'adminDrafts'), where('authorUid', '==', user.uid)),
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, draftsPath);
  }

  const items: AdminDraftRecord[] = [];
  snap.forEach((docSnap) => {
    const data = docSnap.data();
    if (typeof data.title !== 'string' || typeof data.content !== 'string') return;
    const category = ADMIN_CATEGORIES.has(data.category as AdminDraftCategory)
      ? (data.category as AdminDraftCategory)
      : 'general';
    const cefrLevel = ADMIN_LEVELS.has(data.cefrLevel as AdminDraftLevel)
      ? (data.cefrLevel as AdminDraftLevel)
      : 'ALL';
    const ts = data.updatedAt as { toMillis?: () => number } | undefined;
    items.push({
      id: docSnap.id,
      title: data.title,
      category,
      cefrLevel,
      content: data.content,
      updatedAtMs: typeof ts?.toMillis === 'function' ? ts.toMillis() : 0,
    });
  });

  items.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  return items;
}

export async function saveAdminDraft(
  user: User,
  input: {
    title: string;
    category: AdminDraftCategory;
    cefrLevel: AdminDraftLevel;
    content: string;
  },
): Promise<AdminDraftRecord> {
  if (!user.emailVerified || !user.email) {
    throw new Error('Verified admin account required.');
  }

  const draftId = `draft_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const safeTitle = clampString(input.title, 120, 'Admin Draft');
  const safeCategory: AdminDraftCategory = ADMIN_CATEGORIES.has(input.category)
    ? input.category
    : 'general';
  const safeLevel: AdminDraftLevel = ADMIN_LEVELS.has(input.cefrLevel)
    ? input.cefrLevel
    : 'ALL';
  const safeContent = clampString(input.content, 12000, '-');
  const draftPath = `adminDrafts/${draftId}`;

  try {
    await setDoc(doc(db, 'adminDrafts', draftId), {
      authorUid: user.uid,
      authorEmail: clampString(user.email, 254, user.email),
      title: safeTitle,
      category: safeCategory,
      cefrLevel: safeLevel,
      content: safeContent,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, draftPath);
  }

  return {
    id: draftId,
    title: safeTitle,
    category: safeCategory,
    cefrLevel: safeLevel,
    content: safeContent,
    updatedAtMs: Date.now(),
  };
}

export async function deleteAdminDraft(user: User, draftId: string): Promise<void> {
  if (!user.emailVerified || !SAFE_ID_RE.test(draftId)) return;
  const draftPath = `adminDrafts/${draftId}`;
  try {
    await deleteDoc(doc(db, 'adminDrafts', draftId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, draftPath);
  }
}

export type PremiumRoleTag = 'admin' | 'instructor' | 'learner';

export interface PremiumGrantRecord {
  id: string;
  targetEmail: string;
  cefrLevel: AdminDraftLevel;
  roleTag: PremiumRoleTag;
  active: boolean;
  note: string;
  updatedAtMs: number;
}

const PREMIUM_ROLES = new Set<PremiumRoleTag>(['admin', 'instructor', 'learner']);

async function makeGrantDocId(normalizedEmail: string): Promise<string> {
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const encoded = new TextEncoder().encode(normalizedEmail);
      const hashBuf = await crypto.subtle.digest('SHA-256', encoded);
      const hex = Array.from(new Uint8Array(hashBuf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
      return `grant_${hex.slice(0, 48)}`;
    }
  } catch {
    // Fall back to deterministic safe slug
  }
  const safe = normalizedEmail.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 96);
  return `grant_${safe || 'user'}`;
}

function parseGrantDoc(id: string, data: Record<string, unknown>): PremiumGrantRecord | null {
  if (typeof data.targetEmail !== 'string' || typeof data.active !== 'boolean') {
    return null;
  }
  const cefrLevel = ADMIN_LEVELS.has(data.cefrLevel as AdminDraftLevel)
    ? (data.cefrLevel as AdminDraftLevel)
    : 'ALL';
  const roleTag = PREMIUM_ROLES.has(data.roleTag as PremiumRoleTag)
    ? (data.roleTag as PremiumRoleTag)
    : 'learner';
  const ts = data.updatedAt as { toMillis?: () => number } | undefined;
  return {
    id,
    targetEmail: data.targetEmail,
    cefrLevel,
    roleTag,
    active: data.active,
    note: typeof data.note === 'string' ? data.note : '',
    updatedAtMs: typeof ts?.toMillis === 'function' ? ts.toMillis() : 0,
  };
}

export async function checkOwnPremiumGrant(user: User): Promise<PremiumGrantRecord | null> {
  if (!user.emailVerified || !user.email) return null;
  const normalizedEmail = user.email.trim().toLowerCase();
  const grantsPath = 'premiumGrants';
  try {
    const snap = await getDocs(
      query(collection(db, 'premiumGrants'), where('targetEmail', '==', normalizedEmail)),
    );
    for (const docSnap of snap.docs) {
      const parsed = parseGrantDoc(docSnap.id, docSnap.data() as Record<string, unknown>);
      if (parsed && parsed.active) {
        return parsed;
      }
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, grantsPath);
  }
}

export async function fetchAllPremiumGrants(user: User): Promise<PremiumGrantRecord[]> {
  if (!user.emailVerified) return [];
  const grantsPath = 'premiumGrants';
  let snap;
  try {
    snap = await getDocs(collection(db, 'premiumGrants'));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, grantsPath);
  }
  const list: PremiumGrantRecord[] = [];
  snap.forEach((docSnap) => {
    const parsed = parseGrantDoc(docSnap.id, docSnap.data() as Record<string, unknown>);
    if (parsed) list.push(parsed);
  });
  list.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  return list;
}

export async function upsertPremiumGrant(
  user: User,
  input: {
    targetEmail: string;
    cefrLevel: AdminDraftLevel;
    roleTag: PremiumRoleTag;
    active: boolean;
    note: string;
  },
): Promise<PremiumGrantRecord> {
  if (!user.emailVerified || !user.email) {
    throw new Error('Verified admin account required.');
  }
  const normalizedTarget = input.targetEmail.trim().toLowerCase().slice(0, 254);
  if (normalizedTarget.length < 3 || !normalizedTarget.includes('@')) {
    throw new Error('Please enter a valid email address.');
  }
  const safeLevel: AdminDraftLevel = ADMIN_LEVELS.has(input.cefrLevel) ? input.cefrLevel : 'ALL';
  const safeRole: PremiumRoleTag = PREMIUM_ROLES.has(input.roleTag) ? input.roleTag : 'learner';
  const safeNote = input.note.trim().slice(0, 200);
  const grantId = await makeGrantDocId(normalizedTarget);
  const grantPath = `premiumGrants/${grantId}`;
  const grantRef = doc(db, 'premiumGrants', grantId);

  let existsAlready = false;
  try {
    const existingSnap = await getDoc(grantRef);
    existsAlready = existingSnap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, grantPath);
  }

  if (existsAlready) {
    try {
      await updateDoc(grantRef, {
        cefrLevel: safeLevel,
        roleTag: safeRole,
        active: Boolean(input.active),
        note: safeNote,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, grantPath);
    }
  } else {
    try {
      await setDoc(grantRef, {
        targetEmail: normalizedTarget,
        grantedByUid: user.uid,
        grantedByEmail: clampString(user.email, 254, user.email),
        cefrLevel: safeLevel,
        roleTag: safeRole,
        active: Boolean(input.active),
        note: safeNote,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, grantPath);
    }
  }

  return {
    id: grantId,
    targetEmail: normalizedTarget,
    cefrLevel: safeLevel,
    roleTag: safeRole,
    active: Boolean(input.active),
    note: safeNote,
    updatedAtMs: Date.now(),
  };
}

export async function deletePremiumGrant(user: User, grantId: string): Promise<void> {
  if (!user.emailVerified || !SAFE_ID_RE.test(grantId)) return;
  const grantPath = `premiumGrants/${grantId}`;
  try {
    await deleteDoc(doc(db, 'premiumGrants', grantId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, grantPath);
  }
}

export const MTN_PAYMENT_DETAILS = {
  method: 'MTN_MOMO' as const,
  providerLabel: 'MTN Mobile Money',
  numberDisplay: '680 10 58 40',
  numberRaw: '680105840',
  whatsappIntl: '237680105840',
  accountName: 'Severin Noubouossie',
};

export const STRIPE_PAYMENT_DETAILS = {
  method: 'STRIPE' as const,
  providerLabel: 'Carte Bancaire (Stripe)',
  acceptedCards: 'Visa · Mastercard · Apple Pay / Google Pay',
};

export const ADMIN_REMINDER_INTERVAL_MS = 5 * 60 * 1000;

export const PREMIUM_LEVEL_PRICES_FCFA: Record<PremiumLevelCode, number> = {
  A1: 5000,
  A2: 6000,
  B1: 7000,
  B2: 8000,
  C1: 10000,
};

export type PaymentMethodType = 'MTN_MOMO' | 'ORANGE_MONEY' | 'STRIPE';
export type PremiumBookingStatus = 'pending' | 'paid' | 'activated' | 'rejected';

export interface PremiumBookingRecord {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  cefrLevel: PremiumLevelCode;
  amountFcfa: number;
  paymentMethod: PaymentMethodType;
  transactionId: string;
  licenseCode: string;
  status: PremiumBookingStatus;
  adminNote: string;
  activatedByUid: string;
  lastNotifiedAtMs: number;
  reminderCount: number;
  createdAtMs: number;
  updatedAtMs: number;
}

const BOOKING_LEVELS = new Set<PremiumLevelCode>(['A1', 'A2', 'B1', 'B2', 'C1']);
const BOOKING_STATUSES = new Set<PremiumBookingStatus>(['pending', 'paid', 'activated', 'rejected']);
const PAYMENT_METHODS = new Set<PaymentMethodType>(['MTN_MOMO', 'ORANGE_MONEY', 'STRIPE']);
const LICENSE_RE = /^DM-(A1|A2|B1|B2|C1)-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
const LICENSE_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

export function generateLicenseCode(level: PremiumLevelCode): string {
  const safeLevel: PremiumLevelCode = BOOKING_LEVELS.has(level) ? level : 'A1';
  const randChunk = (len: number) => {
    let out = '';
    const arr = new Uint8Array(len);
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      crypto.getRandomValues(arr);
    } else {
      for (let i = 0; i < len; i++) arr[i] = Math.floor(Math.random() * 256);
    }
    for (let i = 0; i < len; i++) {
      out += LICENSE_ALPHABET[arr[i] % LICENSE_ALPHABET.length];
    }
    return out;
  };
  return `DM-${safeLevel}-${randChunk(4)}-${randChunk(4)}`;
}

function toMillisSafe(value: unknown): number {
  const ts = value as { toMillis?: () => number } | undefined;
  return typeof ts?.toMillis === 'function' ? ts.toMillis() : 0;
}

function parseBookingDoc(
  id: string,
  data: Record<string, unknown>,
): PremiumBookingRecord | null {
  if (
    typeof data.userId !== 'string' ||
    typeof data.userEmail !== 'string' ||
    typeof data.licenseCode !== 'string' ||
    !BOOKING_LEVELS.has(data.cefrLevel as PremiumLevelCode) ||
    !BOOKING_STATUSES.has(data.status as PremiumBookingStatus)
  ) {
    return null;
  }
  const cefrLevel = data.cefrLevel as PremiumLevelCode;
  const paymentMethod: PaymentMethodType = PAYMENT_METHODS.has(
    data.paymentMethod as PaymentMethodType,
  )
    ? (data.paymentMethod as PaymentMethodType)
    : 'MTN_MOMO';
  return {
    id,
    userId: data.userId,
    userEmail: data.userEmail,
    userName: typeof data.userName === 'string' && data.userName ? data.userName : data.userEmail,
    cefrLevel,
    amountFcfa:
      typeof data.amountFcfa === 'number' && Number.isFinite(data.amountFcfa)
        ? data.amountFcfa
        : PREMIUM_LEVEL_PRICES_FCFA[cefrLevel],
    paymentMethod,
    transactionId: typeof data.transactionId === 'string' ? data.transactionId : '',
    licenseCode: data.licenseCode,
    status: data.status as PremiumBookingStatus,
    adminNote: typeof data.adminNote === 'string' ? data.adminNote : '',
    activatedByUid: typeof data.activatedByUid === 'string' ? data.activatedByUid : '',
    lastNotifiedAtMs: toMillisSafe(data.lastNotifiedAt),
    reminderCount:
      typeof data.reminderCount === 'number' && Number.isFinite(data.reminderCount)
        ? Math.max(0, Math.floor(data.reminderCount))
        : 0,
    createdAtMs: toMillisSafe(data.createdAt),
    updatedAtMs: toMillisSafe(data.updatedAt),
  };
}

export async function createPremiumBooking(
  user: User,
  cefrLevel: PremiumLevelCode,
  amountFcfaOverride?: number,
  paymentMethod: PaymentMethodType = 'MTN_MOMO',
): Promise<PremiumBookingRecord> {
  if (!user.emailVerified || !user.email) {
    throw new Error('Please sign in with a verified email before booking.');
  }
  const safeLevel: PremiumLevelCode = BOOKING_LEVELS.has(cefrLevel) ? cefrLevel : 'A1';
  const amountFcfa =
    typeof amountFcfaOverride === 'number' && Number.isFinite(amountFcfaOverride) && amountFcfaOverride >= 0
      ? Math.min(500000, Math.round(amountFcfaOverride))
      : PREMIUM_LEVEL_PRICES_FCFA[safeLevel];
  const safeMethod: PaymentMethodType = PAYMENT_METHODS.has(paymentMethod)
    ? paymentMethod
    : 'MTN_MOMO';
  const normalizedEmail = user.email.trim().toLowerCase().slice(0, 254);
  const rawName = user.displayName || normalizedEmail.split('@')[0] || 'Student';
  const safeName = clampString(rawName, 80, 'Student');
  const licenseCode = generateLicenseCode(safeLevel);
  const bookingId = `bk_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const bookingPath = `premiumBookings/${bookingId}`;

  try {
    await setDoc(doc(db, 'premiumBookings', bookingId), {
      userId: user.uid,
      userEmail: normalizedEmail,
      userName: safeName,
      cefrLevel: safeLevel,
      amountFcfa,
      paymentMethod: safeMethod,
      transactionId: '',
      licenseCode,
      status: 'pending',
      adminNote: '',
      activatedByUid: '',
      lastNotifiedAt: serverTimestamp(),
      reminderCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, bookingPath);
  }

  const now = Date.now();
  return {
    id: bookingId,
    userId: user.uid,
    userEmail: normalizedEmail,
    userName: safeName,
    cefrLevel: safeLevel,
    amountFcfa,
    paymentMethod: safeMethod,
    transactionId: '',
    licenseCode,
    status: 'pending',
    adminNote: '',
    activatedByUid: '',
    lastNotifiedAtMs: now,
    reminderCount: 0,
    createdAtMs: now,
    updatedAtMs: now,
  };
}

export async function submitBookingPaymentRef(
  user: User,
  bookingId: string,
  paymentMethod: PaymentMethodType,
  transactionId: string,
): Promise<void> {
  if (!user.emailVerified || !SAFE_ID_RE.test(bookingId)) return;
  const safeMethod: PaymentMethodType = PAYMENT_METHODS.has(paymentMethod)
    ? paymentMethod
    : 'MTN_MOMO';
  const safeTx = transactionId.trim().slice(0, 80);
  try {
    await updateDoc(doc(db, 'premiumBookings', bookingId), {
      paymentMethod: safeMethod,
      transactionId: safeTx,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `premiumBookings/${bookingId}`);
  }
}

export function subscribeOwnBookings(
  user: User,
  onUpdate: (bookings: PremiumBookingRecord[]) => void,
): Unsubscribe {
  if (!user.emailVerified) {
    onUpdate([]);
    return () => undefined;
  }
  const q = query(
    collection(db, 'premiumBookings'),
    where('userId', '==', user.uid),
  );
  return onSnapshot(
    q,
    (snap) => {
      const list: PremiumBookingRecord[] = [];
      snap.forEach((docSnap) => {
        const parsed = parseBookingDoc(
          docSnap.id,
          docSnap.data() as Record<string, unknown>,
        );
        if (parsed) list.push(parsed);
      });
      list.sort((a, b) => (b.createdAtMs || b.updatedAtMs) - (a.createdAtMs || a.updatedAtMs));
      onUpdate(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'premiumBookings');
    },
  );
}

export function subscribeOwnPremiumGrant(
  user: User,
  onUpdate: (grant: PremiumGrantRecord | null) => void,
): Unsubscribe {
  if (!user.emailVerified || !user.email) {
    onUpdate(null);
    return () => undefined;
  }
  const normalizedEmail = user.email.trim().toLowerCase();
  const q = query(
    collection(db, 'premiumGrants'),
    where('targetEmail', '==', normalizedEmail),
  );
  return onSnapshot(
    q,
    (snap) => {
      let activeGrant: PremiumGrantRecord | null = null;
      for (const docSnap of snap.docs) {
        const parsed = parseGrantDoc(
          docSnap.id,
          docSnap.data() as Record<string, unknown>,
        );
        if (parsed && parsed.active) {
          activeGrant = parsed;
          break;
        }
      }
      onUpdate(activeGrant);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'premiumGrants');
    },
  );
}

export function subscribeAllBookingsForAdmin(
  user: User,
  onUpdate: (bookings: PremiumBookingRecord[]) => void,
): Unsubscribe {
  if (!user.emailVerified) {
    onUpdate([]);
    return () => undefined;
  }
  const q = collection(db, 'premiumBookings');
  return onSnapshot(
    q,
    (snap) => {
      const list: PremiumBookingRecord[] = [];
      snap.forEach((docSnap) => {
        const parsed = parseBookingDoc(
          docSnap.id,
          docSnap.data() as Record<string, unknown>,
        );
        if (parsed) list.push(parsed);
      });
      list.sort((a, b) => {
        if (a.status === 'pending' && b.status !== 'pending') return -1;
        if (a.status !== 'pending' && b.status === 'pending') return 1;
        return (b.createdAtMs || b.updatedAtMs) - (a.createdAtMs || a.updatedAtMs);
      });
      onUpdate(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'premiumBookings');
    },
  );
}

export async function pingPendingBookingsNotified(
  adminUser: User,
  pendingBookings: PremiumBookingRecord[],
): Promise<void> {
  if (!adminUser.emailVerified || pendingBookings.length === 0) return;

  const batch = writeBatch(db);
  let count = 0;
  for (const b of pendingBookings.slice(0, 40)) {
    if (b.status !== 'pending' || !SAFE_ID_RE.test(b.id)) continue;
    batch.update(doc(db, 'premiumBookings', b.id), {
      lastNotifiedAt: serverTimestamp(),
      reminderCount: b.reminderCount + 1,
      updatedAt: serverTimestamp(),
    });
    count++;
  }
  if (count === 0) return;

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, 'premiumBookings');
  }
}

export async function findBookingByLicense(
  adminUser: User,
  rawLicense: string,
): Promise<PremiumBookingRecord | null> {
  if (!adminUser.emailVerified) return null;
  const code = rawLicense.trim().toUpperCase();
  if (!LICENSE_RE.test(code)) {
    throw new Error('Invalid license format. Expected DM-A1-XXXX-XXXX.');
  }
  let snap;
  try {
    snap = await getDocs(
      query(collection(db, 'premiumBookings'), where('licenseCode', '==', code)),
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'premiumBookings');
  }
  for (const docSnap of snap.docs) {
    const parsed = parseBookingDoc(
      docSnap.id,
      docSnap.data() as Record<string, unknown>,
    );
    if (parsed) return parsed;
  }
  return null;
}

export async function markBookingPaidAdmin(
  adminUser: User,
  bookingId: string,
  adminNote = '',
): Promise<void> {
  if (!adminUser.emailVerified || !SAFE_ID_RE.test(bookingId)) {
    throw new Error('Verified admin account and valid booking ID required.');
  }
  const safeNote = clampString(adminNote || 'Payment marked as paid by admin', 200, 'Paid');
  try {
    await updateDoc(doc(db, 'premiumBookings', bookingId), {
      status: 'paid',
      adminNote: safeNote,
      activatedByUid: adminUser.uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `premiumBookings/${bookingId}`);
  }
}

export async function activateBookingRecordAdmin(
  adminUser: User,
  booking: PremiumBookingRecord,
  adminNote = '',
): Promise<PremiumBookingRecord> {
  if (!adminUser.emailVerified || !adminUser.email) {
    throw new Error('Verified admin account required.');
  }
  const safeNote = clampString(
    adminNote || `Paid & activated via license ${booking.licenseCode}`,
    200,
    `License ${booking.licenseCode}`,
  );
  const bookingPath = `premiumBookings/${booking.id}`;
  const bookingRef = doc(db, 'premiumBookings', booking.id);
  const grantId = await makeGrantDocId(booking.userEmail.trim().toLowerCase());
  const grantRef = doc(db, 'premiumGrants', grantId);

  let existingGrantSnap;
  try {
    existingGrantSnap = await getDoc(grantRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `premiumGrants/${grantId}`);
  }

  let existingUserSnap = null;
  const userRef = SAFE_ID_RE.test(booking.userId) ? doc(db, 'users', booking.userId) : null;
  if (userRef) {
    try {
      existingUserSnap = await getDoc(userRef);
    } catch {
      existingUserSnap = null;
    }
  }

  const batch = writeBatch(db);
  batch.update(bookingRef, {
    status: 'activated',
    adminNote: safeNote,
    activatedByUid: adminUser.uid,
    updatedAt: serverTimestamp(),
  });

  if (existingGrantSnap.exists()) {
    const existingData = existingGrantSnap.data() as Record<string, unknown>;
    const existingLevel = ADMIN_LEVELS.has(existingData.cefrLevel as AdminDraftLevel)
      ? (existingData.cefrLevel as AdminDraftLevel)
      : booking.cefrLevel;
    batch.update(grantRef, {
      cefrLevel: existingLevel === 'ALL' ? 'ALL' : booking.cefrLevel,
      roleTag:
        existingData.roleTag === 'admin' || existingData.roleTag === 'instructor'
          ? existingData.roleTag
          : 'learner',
      active: true,
      note: safeNote,
      updatedAt: serverTimestamp(),
    });
  } else {
    batch.set(grantRef, {
      targetEmail: booking.userEmail.trim().toLowerCase(),
      grantedByUid: adminUser.uid,
      grantedByEmail: clampString(adminUser.email, 254, adminUser.email),
      cefrLevel: booking.cefrLevel,
      roleTag: 'learner',
      active: true,
      note: safeNote,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  if (userRef && existingUserSnap?.exists()) {
    const uData = existingUserSnap.data() as Record<string, unknown>;
    const unlocked = parseLevelArray(uData.unlockedLevels);
    if (!unlocked.includes(booking.cefrLevel)) unlocked.push(booking.cefrLevel);
    batch.update(userRef, {
      plan: 'premium',
      unlockedLevels: unlocked,
      updatedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, bookingPath);
  }

  return {
    ...booking,
    status: 'activated',
    adminNote: safeNote,
    activatedByUid: adminUser.uid,
    updatedAtMs: Date.now(),
  };
}

export async function activateBookingByLicense(
  adminUser: User,
  rawLicense: string,
  adminNote = '',
): Promise<PremiumBookingRecord> {
  if (!adminUser.emailVerified || !adminUser.email) {
    throw new Error('Verified admin account required.');
  }
  const booking = await findBookingByLicense(adminUser, rawLicense);
  if (!booking) {
    throw new Error(`No booking found for license "${rawLicense.trim().toUpperCase()}".`);
  }
  return activateBookingRecordAdmin(adminUser, booking, adminNote);
}

export async function rejectBookingById(
  adminUser: User,
  bookingId: string,
  adminNote = '',
): Promise<void> {
  if (!adminUser.emailVerified || !SAFE_ID_RE.test(bookingId)) {
    throw new Error('Verified admin account and valid booking ID required.');
  }
  const safeNote = adminNote.trim().slice(0, 200);
  const bookingPath = `premiumBookings/${bookingId}`;
  try {
    await updateDoc(doc(db, 'premiumBookings', bookingId), {
      status: 'rejected',
      adminNote: safeNote,
      activatedByUid: adminUser.uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, bookingPath);
  }
}

export async function deletePremiumBookingAdmin(
  adminUser: User,
  bookingId: string,
): Promise<void> {
  if (!adminUser.emailVerified || !SAFE_ID_RE.test(bookingId)) return;
  const bookingPath = `premiumBookings/${bookingId}`;
  try {
    await deleteDoc(doc(db, 'premiumBookings', bookingId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, bookingPath);
  }
}

/* ============================================================
   COURSE SETTINGS (ADMIN CONFIGURABLE)
   ============================================================ */

export interface CourseSettingsRecord {
  modulePassMarkPct: number;
  examPassMark: number;
  retryDelayHours: number;
  priceA1: number;
  priceA2: number;
  priceB1: number;
  priceB2: number;
  priceC1: number;
  livePriceA1A2: number;
  livePriceB1B2: number;
  updatedAtMs: number;
}

export const DEFAULT_COURSE_SETTINGS: CourseSettingsRecord = {
  modulePassMarkPct: 70,
  examPassMark: 60,
  retryDelayHours: 24,
  priceA1: 5000,
  priceA2: 6000,
  priceB1: 7000,
  priceB2: 8000,
  priceC1: 10000,
  livePriceA1A2: 60000,
  livePriceB1B2: 70000,
  updatedAtMs: 0,
};

function clampIntSetting(raw: unknown, min: number, max: number, fallback: number): number {
  if (typeof raw !== 'number' || !Number.isFinite(raw)) return fallback;
  return Math.max(min, Math.min(max, Math.round(raw)));
}

function parseCourseSettings(data?: Record<string, unknown>): CourseSettingsRecord {
  if (!data) return { ...DEFAULT_COURSE_SETTINGS };
  return {
    modulePassMarkPct: clampIntSetting(data.modulePassMarkPct, 40, 100, DEFAULT_COURSE_SETTINGS.modulePassMarkPct),
    examPassMark: clampIntSetting(data.examPassMark, 40, 100, DEFAULT_COURSE_SETTINGS.examPassMark),
    retryDelayHours: clampIntSetting(data.retryDelayHours, 0, 168, DEFAULT_COURSE_SETTINGS.retryDelayHours),
    priceA1: clampIntSetting(data.priceA1, 0, 500000, DEFAULT_COURSE_SETTINGS.priceA1),
    priceA2: clampIntSetting(data.priceA2, 0, 500000, DEFAULT_COURSE_SETTINGS.priceA2),
    priceB1: clampIntSetting(data.priceB1, 0, 500000, DEFAULT_COURSE_SETTINGS.priceB1),
    priceB2: clampIntSetting(data.priceB2, 0, 500000, DEFAULT_COURSE_SETTINGS.priceB2),
    priceC1: clampIntSetting(data.priceC1, 0, 500000, DEFAULT_COURSE_SETTINGS.priceC1),
    livePriceA1A2: clampIntSetting(data.livePriceA1A2, 0, 1000000, DEFAULT_COURSE_SETTINGS.livePriceA1A2),
    livePriceB1B2: clampIntSetting(data.livePriceB1B2, 0, 1000000, DEFAULT_COURSE_SETTINGS.livePriceB1B2),
    updatedAtMs: toMillisSafe(data.updatedAt),
  };
}

export function getLevelPriceFromSettings(
  settings: CourseSettingsRecord,
  level: PremiumLevelCode,
): number {
  switch (level) {
    case 'A1':
      return settings.priceA1;
    case 'A2':
      return settings.priceA2;
    case 'B1':
      return settings.priceB1;
    case 'B2':
      return settings.priceB2;
    case 'C1':
      return settings.priceC1;
  }
}

export function subscribeCourseSettings(
  onUpdate: (settings: CourseSettingsRecord) => void,
): Unsubscribe {
  const ref = doc(db, 'courseSettings', 'global');
  return onSnapshot(
    ref,
    (snap) => {
      const parsed = snap.exists()
        ? parseCourseSettings(snap.data() as Record<string, unknown>)
        : { ...DEFAULT_COURSE_SETTINGS };
      onUpdate(parsed);
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('dm-settings-updated', { detail: parsed }));
      }
    },
    () => {
      onUpdate({ ...DEFAULT_COURSE_SETTINGS });
    },
  );
}

export async function saveCourseSettings(
  adminUser: User,
  settings: Omit<CourseSettingsRecord, 'updatedAtMs'>,
): Promise<CourseSettingsRecord> {
  if (!adminUser.emailVerified) {
    throw new Error('Verified admin account required.');
  }
  const clean: Omit<CourseSettingsRecord, 'updatedAtMs'> = {
    modulePassMarkPct: clampIntSetting(settings.modulePassMarkPct, 40, 100, 70),
    examPassMark: clampIntSetting(settings.examPassMark, 40, 100, 60),
    retryDelayHours: clampIntSetting(settings.retryDelayHours, 0, 168, 24),
    priceA1: clampIntSetting(settings.priceA1, 0, 500000, 5000),
    priceA2: clampIntSetting(settings.priceA2, 0, 500000, 6000),
    priceB1: clampIntSetting(settings.priceB1, 0, 500000, 7000),
    priceB2: clampIntSetting(settings.priceB2, 0, 500000, 8000),
    priceC1: clampIntSetting(settings.priceC1, 0, 500000, 10000),
    livePriceA1A2: clampIntSetting(settings.livePriceA1A2, 0, 1000000, 60000),
    livePriceB1B2: clampIntSetting(settings.livePriceB1B2, 0, 1000000, 70000),
  };
  const ref = doc(db, 'courseSettings', 'global');
  try {
    await setDoc(ref, {
      ...clean,
      updatedByUid: adminUser.uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'courseSettings/global');
  }
  return { ...clean, updatedAtMs: Date.now() };
}

/* ============================================================
   USER MODULE PROGRESS (STRICT STEP-BY-STEP PERSISTENCE)
   ============================================================ */

export interface UserModuleProgressRecord {
  userId: string;
  level: PremiumLevelCode;
  moduleId: number;
  moduleCode: string;
  lessonsDone: string[];
  allLessonsDone: boolean;
  exerciseScorePct: number;
  completed: boolean;
  updatedAtMs: number;
}

function parseModuleProgressDoc(
  data: Record<string, unknown>,
): UserModuleProgressRecord | null {
  if (
    typeof data.userId !== 'string' ||
    typeof data.moduleCode !== 'string' ||
    !VALID_CEFR_SET.has(data.level as PremiumLevelCode) ||
    typeof data.moduleId !== 'number'
  ) {
    return null;
  }
  const lessonsDone = Array.isArray(data.lessonsDone)
    ? data.lessonsDone
        .filter((x): x is string => typeof x === 'string')
        .map((x) => x.slice(0, 40))
        .slice(0, 16)
    : [];
  return {
    userId: data.userId,
    level: data.level as PremiumLevelCode,
    moduleId: Math.max(1, Math.min(30, Math.floor(data.moduleId))),
    moduleCode: data.moduleCode,
    lessonsDone,
    allLessonsDone: Boolean(data.allLessonsDone),
    exerciseScorePct:
      typeof data.exerciseScorePct === 'number' && Number.isFinite(data.exerciseScorePct)
        ? Math.max(0, Math.min(100, Math.floor(data.exerciseScorePct)))
        : 0,
    completed: Boolean(data.completed),
    updatedAtMs: toMillisSafe(data.updatedAt),
  };
}

export function subscribeOwnModuleProgress(
  user: User,
  onUpdate: (byCode: Record<string, UserModuleProgressRecord>) => void,
): Unsubscribe {
  if (!user.emailVerified) {
    onUpdate({});
    return () => undefined;
  }
  const q = query(
    collection(db, 'users', user.uid, 'moduleProgress'),
    where('userId', '==', user.uid),
  );
  return onSnapshot(
    q,
    (snap) => {
      const map: Record<string, UserModuleProgressRecord> = {};
      snap.forEach((docSnap) => {
        const parsed = parseModuleProgressDoc(docSnap.data() as Record<string, unknown>);
        if (parsed) map[parsed.moduleCode] = parsed;
      });
      onUpdate(map);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, `users/${user.uid}/moduleProgress`);
    },
  );
}

export async function saveModuleProgress(
  user: User,
  input: {
    level: PremiumLevelCode;
    moduleId: number;
    moduleCode: string;
    lessonsDone: string[];
    allLessonsDone: boolean;
    exerciseScorePct: number;
    completed: boolean;
  },
): Promise<void> {
  if (!user.emailVerified || !TOPIC_KEY_RE.test(input.moduleCode)) return;
  const safeLessons = input.lessonsDone.map((s) => s.slice(0, 40)).slice(0, 16);
  const pathStr = `users/${user.uid}/moduleProgress/${input.moduleCode}`;
  const ref = doc(db, 'users', user.uid, 'moduleProgress', input.moduleCode);
  try {
    await setDoc(ref, {
      userId: user.uid,
      level: input.level,
      moduleId: Math.max(1, Math.min(30, Math.floor(input.moduleId))),
      moduleCode: input.moduleCode,
      lessonsDone: safeLessons,
      allLessonsDone: Boolean(input.allLessonsDone),
      exerciseScorePct: Math.max(0, Math.min(100, Math.round(input.exerciseScorePct))),
      completed: Boolean(input.completed),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, pathStr);
  }
}

/* ============================================================
   CHECKPOINT & FINAL EXAM SUBMISSIONS + CERTIFICATES
   ============================================================ */

export type ExamSubmissionStatus = 'ai_graded' | 'pending_review' | 'admin_graded';
export type ExamEmailStatus = 'not_sent' | 'sent' | 'failed';

export interface ExamSubmissionRecord {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  level: PremiumLevelCode;
  examType: 'checkpoint' | 'final';
  examTitle: string;
  checkpointNumber: number;
  afterModuleId: number;
  readingScore: number;
  listeningScore: number;
  writingPrompt: string;
  writingText: string;
  writingScore: number;
  speakingPrompt: string;
  speakingTranscript: string;
  speakingAudioDataUrl: string;
  speakingScore: number;
  totalScore: number;
  passed: boolean;
  status: ExamSubmissionStatus;
  writingComments: string[];
  writingAdvice: string;
  speakingComments: string[];
  speakingAdvice: string;
  adminComment: string;
  reviewedByUid: string;
  transferredToStudent: boolean;
  releasedAtMs: number;
  certificateId: string;
  emailStatus: ExamEmailStatus;
  emailRecipient: string;
  emailSentAtMs: number;
  emailError: string;
  createdAtMs: number;
  updatedAtMs: number;
}

const EXAM_STATUSES = new Set<ExamSubmissionStatus>([
  'ai_graded',
  'pending_review',
  'admin_graded',
]);

const EXAM_EMAIL_STATUSES = new Set<ExamEmailStatus>(['not_sent', 'sent', 'failed']);

function parseExamSubmissionDoc(
  id: string,
  data: Record<string, unknown>,
): ExamSubmissionRecord | null {
  if (
    typeof data.userId !== 'string' ||
    !VALID_CEFR_SET.has(data.level as PremiumLevelCode) ||
    (data.examType !== 'checkpoint' && data.examType !== 'final')
  ) {
    return null;
  }
  const status: ExamSubmissionStatus = EXAM_STATUSES.has(data.status as ExamSubmissionStatus)
    ? (data.status as ExamSubmissionStatus)
    : 'pending_review';
  const checkpointNumber =
    typeof data.checkpointNumber === 'number' ? Math.max(0, Math.floor(data.checkpointNumber)) : 0;
  const fallbackTitle =
    data.examType === 'final'
      ? `Examen Final ${data.level}`
      : `Checkpoint #${checkpointNumber} · ${data.level}`;
  const transferredToStudent =
    typeof data.transferredToStudent === 'boolean'
      ? data.transferredToStudent
      : status === 'admin_graded' || status === 'ai_graded';
  const emailStatus: ExamEmailStatus = EXAM_EMAIL_STATUSES.has(data.emailStatus as ExamEmailStatus)
    ? (data.emailStatus as ExamEmailStatus)
    : 'not_sent';

  return {
    id,
    userId: data.userId,
    userName: typeof data.userName === 'string' ? data.userName : 'Student',
    userEmail: typeof data.userEmail === 'string' ? data.userEmail : '',
    level: data.level as PremiumLevelCode,
    examType: data.examType,
    examTitle:
      typeof data.examTitle === 'string' && data.examTitle.trim()
        ? data.examTitle.trim()
        : fallbackTitle,
    checkpointNumber,
    afterModuleId:
      typeof data.afterModuleId === 'number' ? Math.max(0, Math.floor(data.afterModuleId)) : 0,
    readingScore:
      typeof data.readingScore === 'number' ? Math.max(0, Math.min(25, Math.round(data.readingScore))) : 0,
    listeningScore:
      typeof data.listeningScore === 'number' ? Math.max(0, Math.min(25, Math.round(data.listeningScore))) : 0,
    writingPrompt: typeof data.writingPrompt === 'string' ? data.writingPrompt : '',
    writingText: typeof data.writingText === 'string' ? data.writingText : '',
    writingScore:
      typeof data.writingScore === 'number' ? Math.max(-1, Math.min(25, Math.round(data.writingScore))) : -1,
    speakingPrompt: typeof data.speakingPrompt === 'string' ? data.speakingPrompt : '',
    speakingTranscript: typeof data.speakingTranscript === 'string' ? data.speakingTranscript : '',
    speakingAudioDataUrl:
      typeof data.speakingAudioDataUrl === 'string' ? data.speakingAudioDataUrl : '',
    speakingScore:
      typeof data.speakingScore === 'number' ? Math.max(-1, Math.min(25, Math.round(data.speakingScore))) : -1,
    totalScore:
      typeof data.totalScore === 'number' ? Math.max(0, Math.min(100, Math.round(data.totalScore))) : 0,
    passed: Boolean(data.passed),
    status,
    writingComments: Array.isArray(data.writingComments)
      ? data.writingComments.filter((s): s is string => typeof s === 'string').slice(0, 6)
      : [],
    writingAdvice: typeof data.writingAdvice === 'string' ? data.writingAdvice : '',
    speakingComments: Array.isArray(data.speakingComments)
      ? data.speakingComments.filter((s): s is string => typeof s === 'string').slice(0, 6)
      : [],
    speakingAdvice: typeof data.speakingAdvice === 'string' ? data.speakingAdvice : '',
    adminComment: typeof data.adminComment === 'string' ? data.adminComment : '',
    reviewedByUid: typeof data.reviewedByUid === 'string' ? data.reviewedByUid : '',
    transferredToStudent,
    releasedAtMs: toMillisSafe(data.releasedAt),
    certificateId: typeof data.certificateId === 'string' ? data.certificateId : '',
    emailStatus,
    emailRecipient: typeof data.emailRecipient === 'string' ? data.emailRecipient : '',
    emailSentAtMs: toMillisSafe(data.emailSentAt),
    emailError: typeof data.emailError === 'string' ? data.emailError : '',
    createdAtMs: toMillisSafe(data.createdAt),
    updatedAtMs: toMillisSafe(data.updatedAt),
  };
}

export async function createExamSubmission(
  user: User,
  input: {
    level: PremiumLevelCode;
    examType: 'checkpoint' | 'final';
    examTitle: string;
    checkpointNumber: number;
    afterModuleId: number;
    readingScore: number;
    listeningScore: number;
    writingPrompt: string;
    writingText: string;
    speakingPrompt: string;
    speakingTranscript: string;
    speakingAudioDataUrl: string;
  },
): Promise<ExamSubmissionRecord> {
  if (!user.emailVerified || !user.email) {
    throw new Error('Verified account required to submit an exam.');
  }
  const submissionId = `ex_${input.level.toLowerCase()}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const safeName = clampString(
    user.displayName || user.email.split('@')[0] || 'Student',
    80,
    'Student',
  );
  const safeAudio = input.speakingAudioDataUrl.slice(0, 450000);
  const readingScore = Math.max(0, Math.min(25, Math.round(input.readingScore)));
  const listeningScore = Math.max(0, Math.min(25, Math.round(input.listeningScore)));
  const totalScore = Math.max(0, Math.min(100, readingScore + listeningScore));
  const safeEmail = clampString(user.email.toLowerCase(), 254, user.email.toLowerCase());
  const cpNum = Math.max(0, Math.min(10, Math.floor(input.checkpointNumber)));
  const afterMod = Math.max(0, Math.min(30, Math.floor(input.afterModuleId)));
  const examTitle = clampString(
    input.examTitle,
    140,
    input.examType === 'final' ? `Examen Final ${input.level}` : `Checkpoint #${cpNum} · ${input.level}`,
  );

  const payload = {
    userId: user.uid,
    userName: safeName,
    userEmail: safeEmail,
    level: input.level,
    examType: input.examType,
    examTitle,
    checkpointNumber: cpNum,
    afterModuleId: afterMod,
    readingScore,
    listeningScore,
    writingPrompt: input.writingPrompt.slice(0, 1000),
    writingText: input.writingText.slice(0, 4000),
    writingScore: -1,
    speakingPrompt: input.speakingPrompt.slice(0, 1000),
    speakingTranscript: input.speakingTranscript.slice(0, 4000),
    speakingAudioDataUrl: safeAudio,
    speakingScore: -1,
    totalScore,
    passed: false,
    status: 'pending_review' as const,
    writingComments: [] as string[],
    writingAdvice: '',
    speakingComments: [] as string[],
    speakingAdvice: '',
    adminComment: '',
    reviewedByUid: '',
    transferredToStudent: false,
    certificateId: '',
    emailStatus: 'not_sent' as const,
    emailRecipient: '',
    emailError: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'examSubmissions', submissionId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `examSubmissions/${submissionId}`);
  }

  const now = Date.now();
  return {
    id: submissionId,
    userId: user.uid,
    userName: safeName,
    userEmail: safeEmail,
    level: input.level,
    examType: input.examType,
    examTitle,
    checkpointNumber: cpNum,
    afterModuleId: afterMod,
    readingScore,
    listeningScore,
    writingPrompt: payload.writingPrompt,
    writingText: payload.writingText,
    writingScore: -1,
    speakingPrompt: payload.speakingPrompt,
    speakingTranscript: payload.speakingTranscript,
    speakingAudioDataUrl: safeAudio,
    speakingScore: -1,
    totalScore,
    passed: false,
    status: 'pending_review',
    writingComments: [],
    writingAdvice: '',
    speakingComments: [],
    speakingAdvice: '',
    adminComment: '',
    reviewedByUid: '',
    transferredToStudent: false,
    releasedAtMs: 0,
    certificateId: '',
    emailStatus: 'not_sent',
    emailRecipient: '',
    emailSentAtMs: 0,
    emailError: '',
    createdAtMs: now,
    updatedAtMs: now,
  };
}

export function subscribeOwnExamSubmissions(
  user: User,
  onUpdate: (submissions: ExamSubmissionRecord[]) => void,
): Unsubscribe {
  if (!user.emailVerified) {
    onUpdate([]);
    return () => undefined;
  }
  const q = query(collection(db, 'examSubmissions'), where('userId', '==', user.uid));
  return onSnapshot(
    q,
    (snap) => {
      const list: ExamSubmissionRecord[] = [];
      snap.forEach((docSnap) => {
        const parsed = parseExamSubmissionDoc(docSnap.id, docSnap.data() as Record<string, unknown>);
        if (parsed) list.push(parsed);
      });
      list.sort((a, b) => b.createdAtMs - a.createdAtMs);
      onUpdate(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'examSubmissions');
    },
  );
}

export function subscribeAllExamSubmissionsAdmin(
  adminUser: User,
  onUpdate: (submissions: ExamSubmissionRecord[]) => void,
): Unsubscribe {
  if (!adminUser.emailVerified) {
    onUpdate([]);
    return () => undefined;
  }
  return onSnapshot(
    collection(db, 'examSubmissions'),
    (snap) => {
      const list: ExamSubmissionRecord[] = [];
      snap.forEach((docSnap) => {
        const parsed = parseExamSubmissionDoc(docSnap.id, docSnap.data() as Record<string, unknown>);
        if (parsed) list.push(parsed);
      });
      list.sort((a, b) => {
        if (a.status === 'pending_review' && b.status !== 'pending_review') return -1;
        if (a.status !== 'pending_review' && b.status === 'pending_review') return 1;
        return b.createdAtMs - a.createdAtMs;
      });
      onUpdate(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'examSubmissions');
    },
  );
}

export interface CertificateRecord {
  id: string;
  userId: string;
  studentName: string;
  level: PremiumLevelCode;
  examType: 'checkpoint' | 'final';
  checkpointNumber: number;
  examTitle: string;
  certType: 'level' | 'result';
  passed: boolean;
  score: number;
  certNumber: string;
  submissionId: string;
  verifiedByUid: string;
  issuedAtMs: number;
}

function parseCertificateDoc(
  id: string,
  data: Record<string, unknown>,
): CertificateRecord | null {
  if (
    typeof data.userId !== 'string' ||
    typeof data.studentName !== 'string' ||
    !VALID_CEFR_SET.has(data.level as PremiumLevelCode) ||
    typeof data.certNumber !== 'string'
  ) {
    return null;
  }
  const examType = data.examType === 'checkpoint' ? 'checkpoint' : 'final';
  const checkpointNumber =
    typeof data.checkpointNumber === 'number' ? Math.max(0, Math.floor(data.checkpointNumber)) : 0;
  const certType = data.certType === 'result' ? 'result' : examType === 'checkpoint' ? 'result' : 'level';
  const passed = typeof data.passed === 'boolean' ? data.passed : true;
  const fallbackTitle =
    examType === 'final'
      ? `Examen Final ${data.level}`
      : `Checkpoint #${checkpointNumber} · ${data.level}`;
  return {
    id,
    userId: data.userId,
    studentName: data.studentName,
    level: data.level as PremiumLevelCode,
    examType,
    checkpointNumber,
    examTitle:
      typeof data.examTitle === 'string' && data.examTitle.trim()
        ? data.examTitle.trim()
        : fallbackTitle,
    certType,
    passed,
    score: typeof data.score === 'number' ? Math.max(0, Math.min(100, Math.round(data.score))) : 0,
    certNumber: data.certNumber,
    submissionId: typeof data.submissionId === 'string' ? data.submissionId : '',
    verifiedByUid: typeof data.verifiedByUid === 'string' ? data.verifiedByUid : '',
    issuedAtMs: toMillisSafe(data.issuedAt),
  };
}

export async function createCertificateForVerifiedExam(input: {
  userId: string;
  studentName: string;
  level: PremiumLevelCode;
  examType: 'checkpoint' | 'final';
  checkpointNumber: number;
  afterModuleId: number;
  examTitle: string;
  passed: boolean;
  score: number;
  submissionId: string;
  verifiedByUid: string;
}): Promise<CertificateRecord> {
  const cleanUid = input.userId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64);
  const safeCertId =
    input.examType === 'final'
      ? `cert_${cleanUid}_${input.level}`
      : `cert_${cleanUid}_${input.level}_cp${input.checkpointNumber}_m${input.afterModuleId}`;
  const certRef = doc(db, 'certificates', safeCertId);
  const safeName = clampString(input.studentName, 80, 'Student');
  const safeScore = Math.max(0, Math.min(100, Math.round(input.score)));
  const certType: 'level' | 'result' =
    input.examType === 'final' && input.passed ? 'level' : 'result';
  const safeTitle = clampString(
    input.examTitle,
    140,
    input.examType === 'final'
      ? `Examen Final ${input.level}`
      : `Checkpoint #${input.checkpointNumber} · ${input.level}`,
  );
  const safeVerifier = input.verifiedByUid.slice(0, 128);

  let existingCert: CertificateRecord | null = null;
  try {
    const existing = await getDoc(certRef);
    if (existing.exists()) {
      existingCert = parseCertificateDoc(existing.id, existing.data() as Record<string, unknown>);
    }
  } catch {
    // Proceed to create
  }

  if (existingCert) {
    try {
      await updateDoc(certRef, {
        studentName: safeName,
        score: safeScore,
        passed: Boolean(input.passed),
        examTitle: safeTitle,
        certType,
        verifiedByUid: safeVerifier,
        issuedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `certificates/${safeCertId}`);
    }
    return {
      ...existingCert,
      studentName: safeName,
      score: safeScore,
      passed: Boolean(input.passed),
      examTitle: safeTitle,
      certType,
      verifiedByUid: safeVerifier,
      issuedAtMs: Date.now(),
    };
  }

  const rand = Math.random().toString(36).toUpperCase().slice(2, 6);
  const certNumber =
    input.examType === 'final'
      ? `DM-CERT-${input.level}-${new Date().getFullYear()}-${rand}`
      : `DM-RES-${input.level}-CP${input.checkpointNumber}-${rand}`;

  try {
    await setDoc(certRef, {
      userId: input.userId,
      studentName: safeName,
      level: input.level,
      examType: input.examType,
      checkpointNumber: Math.max(0, Math.min(10, Math.floor(input.checkpointNumber))),
      examTitle: safeTitle,
      certType,
      passed: Boolean(input.passed),
      score: safeScore,
      certNumber,
      submissionId: input.submissionId,
      verifiedByUid: safeVerifier,
      issuedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `certificates/${safeCertId}`);
  }
  return {
    id: safeCertId,
    userId: input.userId,
    studentName: safeName,
    level: input.level,
    examType: input.examType,
    checkpointNumber: input.checkpointNumber,
    examTitle: safeTitle,
    certType,
    passed: Boolean(input.passed),
    score: safeScore,
    certNumber,
    submissionId: input.submissionId,
    verifiedByUid: safeVerifier,
    issuedAtMs: Date.now(),
  };
}

export async function createCertificateForPassedExam(input: {
  userId: string;
  studentName: string;
  level: PremiumLevelCode;
  score: number;
  submissionId: string;
}): Promise<CertificateRecord> {
  return createCertificateForVerifiedExam({
    ...input,
    examType: 'final',
    checkpointNumber: 0,
    afterModuleId: 0,
    examTitle: `Examen Final ${input.level}`,
    passed: true,
    verifiedByUid: '',
  });
}

export async function fetchCertificateById(certId: string): Promise<CertificateRecord | null> {
  if (!SAFE_ID_RE.test(certId)) return null;
  try {
    const snap = await getDoc(doc(db, 'certificates', certId));
    if (!snap.exists()) return null;
    return parseCertificateDoc(snap.id, snap.data() as Record<string, unknown>);
  } catch {
    return null;
  }
}

export function subscribeOwnCertificates(
  user: User,
  onUpdate: (certs: CertificateRecord[]) => void,
): Unsubscribe {
  if (!user.emailVerified) {
    onUpdate([]);
    return () => undefined;
  }
  const q = query(collection(db, 'certificates'), where('userId', '==', user.uid));
  return onSnapshot(
    q,
    (snap) => {
      const list: CertificateRecord[] = [];
      snap.forEach((docSnap) => {
        const parsed = parseCertificateDoc(docSnap.id, docSnap.data() as Record<string, unknown>);
        if (parsed) list.push(parsed);
      });
      list.sort((a, b) => b.issuedAtMs - a.issuedAtMs);
      onUpdate(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'certificates');
    },
  );
}

export async function updateExamSubmissionAdmin(
  adminUser: User,
  submission: ExamSubmissionRecord,
  patch: {
    readingScore: number;
    listeningScore: number;
    writingScore: number;
    speakingScore: number;
    examPassMark: number;
    writingComments?: string[];
    writingAdvice?: string;
    speakingComments?: string[];
    speakingAdvice?: string;
    adminComment: string;
  },
): Promise<{ totalScore: number; passed: boolean; certificate: CertificateRecord }> {
  if (!adminUser.emailVerified || !SAFE_ID_RE.test(submission.id)) {
    throw new Error('Verified admin account required.');
  }
  const r = Math.max(0, Math.min(25, Math.round(patch.readingScore)));
  const l = Math.max(0, Math.min(25, Math.round(patch.listeningScore)));
  const w = Math.max(0, Math.min(25, Math.round(patch.writingScore)));
  const s = Math.max(0, Math.min(25, Math.round(patch.speakingScore)));
  const totalScore = Math.max(0, Math.min(100, r + l + w + s));
  const passed = totalScore >= patch.examPassMark;
  const safeComment = patch.adminComment.trim().slice(0, 1000);
  const safeWritingComments = (patch.writingComments ?? submission.writingComments)
    .map((c) => c.trim().slice(0, 400))
    .filter(Boolean)
    .slice(0, 6);
  const safeSpeakingComments = (patch.speakingComments ?? submission.speakingComments)
    .map((c) => c.trim().slice(0, 400))
    .filter(Boolean)
    .slice(0, 6);
  const safeWritingAdvice = (patch.writingAdvice ?? submission.writingAdvice).trim().slice(0, 800);
  const safeSpeakingAdvice = (patch.speakingAdvice ?? submission.speakingAdvice).trim().slice(0, 800);

  // Issue & verify a Result Certificate for BOTH Final Exams AND non-final Checkpoints / exams
  const certificate = await createCertificateForVerifiedExam({
    userId: submission.userId,
    studentName: submission.userName,
    level: submission.level,
    examType: submission.examType,
    checkpointNumber: submission.checkpointNumber,
    afterModuleId: submission.afterModuleId,
    examTitle: submission.examTitle,
    passed,
    score: totalScore,
    submissionId: submission.id,
    verifiedByUid: adminUser.uid,
  });

  const subRef = doc(db, 'examSubmissions', submission.id);
  try {
    await updateDoc(subRef, {
      readingScore: r,
      listeningScore: l,
      writingScore: w,
      speakingScore: s,
      totalScore,
      passed,
      status: 'admin_graded',
      writingComments: safeWritingComments,
      writingAdvice: safeWritingAdvice,
      speakingComments: safeSpeakingComments,
      speakingAdvice: safeSpeakingAdvice,
      adminComment: safeComment,
      reviewedByUid: adminUser.uid,
      transferredToStudent: true,
      releasedAt: serverTimestamp(),
      certificateId: certificate.id,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `examSubmissions/${submission.id}`);
  }

  return { totalScore, passed, certificate };
}

export async function recordExamEmailResultAdmin(
  adminUser: User,
  submissionId: string,
  result: {
    sent: boolean;
    recipient: string;
    error?: string;
  },
): Promise<void> {
  if (!adminUser.emailVerified || !SAFE_ID_RE.test(submissionId)) {
    throw new Error('Verified admin account required.');
  }
  const subRef = doc(db, 'examSubmissions', submissionId);
  const patch: Record<string, unknown> = {
    emailStatus: result.sent ? 'sent' : 'failed',
    emailRecipient: result.recipient.trim().toLowerCase().slice(0, 254),
    emailError: result.sent ? '' : (result.error || 'Email send failed').slice(0, 400),
    reviewedByUid: adminUser.uid,
    updatedAt: serverTimestamp(),
  };
  if (result.sent) {
    patch.emailSentAt = serverTimestamp();
  }
  try {
    await updateDoc(subRef, patch);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `examSubmissions/${submissionId}`);
  }
}

/* ============================================================
   ADMIN STUDENTS MANAGEMENT & DETAILS
   ============================================================ */

export interface AdminStudentRow extends CloudUserProfile {
  email: string;
}

export interface AdminStudentDetail {
  profile: AdminStudentRow;
  modules: UserModuleProgressRecord[];
  exams: ExamSubmissionRecord[];
  certificates: CertificateRecord[];
}

export async function fetchAllStudentsForAdmin(adminUser: User): Promise<AdminStudentRow[]> {
  if (!adminUser.emailVerified) return [];
  let usersSnap;
  try {
    usersSnap = await getDocs(collection(db, 'users'));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'users');
  }

  const rows: AdminStudentRow[] = [];
  const privPromises: Array<Promise<void>> = [];

  usersSnap.forEach((docSnap) => {
    const data = docSnap.data() as Record<string, unknown>;
    const profile = parseUserProfileDoc(docSnap.id, data, 'Student', 'en');
    const row: AdminStudentRow = { ...profile, email: '' };
    rows.push(row);

    privPromises.push(
      getDoc(doc(db, 'users', docSnap.id, 'private', 'info'))
        .then((privSnap) => {
          if (privSnap.exists()) {
            const pData = privSnap.data() as Record<string, unknown>;
            if (typeof pData.email === 'string') row.email = pData.email;
            if (!row.phone && typeof pData.phone === 'string') row.phone = pData.phone;
          }
        })
        .catch(() => undefined),
    );
  });

  await Promise.all(privPromises);
  rows.sort((a, b) => (b.lastActivityAtMs || b.createdAtMs) - (a.lastActivityAtMs || a.createdAtMs));
  return rows;
}

export async function fetchStudentDetailAdmin(
  adminUser: User,
  student: AdminStudentRow,
): Promise<AdminStudentDetail> {
  if (!adminUser.emailVerified) {
    return { profile: student, modules: [], exams: [], certificates: [] };
  }
  const [modSnap, examSnap, certSnap] = await Promise.all([
    getDocs(collection(db, 'users', student.uid, 'moduleProgress')).catch(() => null),
    getDocs(query(collection(db, 'examSubmissions'), where('userId', '==', student.uid))).catch(() => null),
    getDocs(query(collection(db, 'certificates'), where('userId', '==', student.uid))).catch(() => null),
  ]);

  const modules: UserModuleProgressRecord[] = [];
  modSnap?.forEach((d) => {
    const parsed = parseModuleProgressDoc(d.data() as Record<string, unknown>);
    if (parsed) modules.push(parsed);
  });
  modules.sort((a, b) => a.level.localeCompare(b.level) || a.moduleId - b.moduleId);

  const exams: ExamSubmissionRecord[] = [];
  examSnap?.forEach((d) => {
    const parsed = parseExamSubmissionDoc(d.id, d.data() as Record<string, unknown>);
    if (parsed) exams.push(parsed);
  });
  exams.sort((a, b) => b.createdAtMs - a.createdAtMs);

  const certificates: CertificateRecord[] = [];
  certSnap?.forEach((d) => {
    const parsed = parseCertificateDoc(d.id, d.data() as Record<string, unknown>);
    if (parsed) certificates.push(parsed);
  });

  return { profile: student, modules, exams, certificates };
}

export async function updateStudentAdminRecord(
  adminUser: User,
  targetUid: string,
  targetEmail: string,
  patch: {
    plan: 'free' | 'premium';
    unlockedLevels: PremiumLevelCode[];
    adminNote: string;
  },
): Promise<void> {
  if (!adminUser.emailVerified || !adminUser.email || !SAFE_ID_RE.test(targetUid)) {
    throw new Error('Verified admin account required.');
  }
  const cleanLevels = patch.plan === 'free' ? [] : parseLevelArray(patch.unlockedLevels);
  const safeNote = patch.adminNote.trim().slice(0, 500);
  const userRef = doc(db, 'users', targetUid);

  try {
    await updateDoc(userRef, {
      plan: patch.plan,
      unlockedLevels: cleanLevels,
      adminNote: safeNote,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${targetUid}`);
  }

  if (targetEmail && targetEmail.includes('@')) {
    const grantLevel: AdminDraftLevel =
      cleanLevels.length === 5
        ? 'ALL'
        : cleanLevels.length > 0
          ? cleanLevels[0]
          : 'A1';
    await upsertPremiumGrant(adminUser, {
      targetEmail,
      cefrLevel: grantLevel,
      roleTag: 'learner',
      active: patch.plan === 'premium' && cleanLevels.length > 0,
      note: safeNote.slice(0, 200) || `Admin updated plan (${patch.plan})`,
    });
  }
}

export function subscribeOwnUserProfile(
  user: User,
  preferredLang: AppLang,
  onUpdate: (profile: CloudUserProfile | null) => void,
): Unsubscribe {
  if (!user.emailVerified) {
    onUpdate(null);
    return () => undefined;
  }
  const ref = doc(db, 'users', user.uid);
  const fallbackName = clampString(
    user.displayName || (user.email ? user.email.split('@')[0] : 'Student') || 'Student',
    80,
    'Student',
  );
  return onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) {
        onUpdate(null);
        return;
      }
      onUpdate(
        parseUserProfileDoc(
          user.uid,
          snap.data() as Record<string, unknown>,
          fallbackName,
          preferredLang,
        ),
      );
    },
    () => {
      onUpdate(null);
    },
  );
}

/* ============================================================
   EXAM LESSON MODULES (ADMIN-MANAGED MP3 AUDIO & PDF MODULES)
   ============================================================ */

export type ExamModuleBoard = 'goethe' | 'telc' | 'osd';
export type ExamModuleSkill = 'lesen' | 'hoeren' | 'schreiben' | 'sprechen';

export interface ExamLessonModuleRecord {
  id: string;
  title: string;
  description: string;
  board: ExamModuleBoard;
  cefrLevel: PremiumLevelCode;
  skillModule: ExamModuleSkill;
  audioUrl: string;
  audioTitle: string;
  durationLabel: string;
  pdfUrl: string;
  pdfTitle: string;
  pdfSizeLabel: string;
  published: boolean;
  updatedByUid: string;
  createdAtMs: number;
  updatedAtMs: number;
}

const VALID_EXAM_BOARDS = new Set<ExamModuleBoard>(['goethe', 'telc', 'osd']);
const VALID_EXAM_SKILLS = new Set<ExamModuleSkill>(['lesen', 'hoeren', 'schreiben', 'sprechen']);
const EXAM_MEDIA_URL_RE = /^(\/uploads\/|\/assets\/|https:\/\/).*$/;

function sanitizeExamMediaUrl(raw: string): string {
  const trimmed = raw.trim().slice(0, 500);
  if (!trimmed) return '';
  if (!EXAM_MEDIA_URL_RE.test(trimmed)) {
    throw new Error('Media URL must start with /uploads/, /assets/, or https://');
  }
  return trimmed;
}

function parseExamLessonModuleDoc(
  id: string,
  data: Record<string, unknown>,
): ExamLessonModuleRecord | null {
  if (
    typeof data.title !== 'string' ||
    !VALID_EXAM_BOARDS.has(data.board as ExamModuleBoard) ||
    !VALID_CEFR_SET.has(data.cefrLevel as PremiumLevelCode) ||
    !VALID_EXAM_SKILLS.has(data.skillModule as ExamModuleSkill)
  ) {
    return null;
  }
  const audioUrl = typeof data.audioUrl === 'string' ? data.audioUrl : '';
  const pdfUrl = typeof data.pdfUrl === 'string' ? data.pdfUrl : '';
  if (!audioUrl && !pdfUrl) return null;
  return {
    id,
    title: data.title,
    description: typeof data.description === 'string' ? data.description : '',
    board: data.board as ExamModuleBoard,
    cefrLevel: data.cefrLevel as PremiumLevelCode,
    skillModule: data.skillModule as ExamModuleSkill,
    audioUrl,
    audioTitle: typeof data.audioTitle === 'string' ? data.audioTitle : '',
    durationLabel: typeof data.durationLabel === 'string' ? data.durationLabel : '',
    pdfUrl,
    pdfTitle: typeof data.pdfTitle === 'string' ? data.pdfTitle : '',
    pdfSizeLabel: typeof data.pdfSizeLabel === 'string' ? data.pdfSizeLabel : '',
    published: typeof data.published === 'boolean' ? data.published : false,
    updatedByUid: typeof data.updatedByUid === 'string' ? data.updatedByUid : '',
    createdAtMs: toMillisSafe(data.createdAt),
    updatedAtMs: toMillisSafe(data.updatedAt),
  };
}

export function subscribePublishedExamLessonModules(
  onUpdate: (modules: ExamLessonModuleRecord[]) => void,
): Unsubscribe {
  const q = query(collection(db, 'examLessonModules'), where('published', '==', true));
  return onSnapshot(
    q,
    (snap) => {
      const list: ExamLessonModuleRecord[] = [];
      snap.forEach((docSnap) => {
        const parsed = parseExamLessonModuleDoc(docSnap.id, docSnap.data() as Record<string, unknown>);
        if (parsed) list.push(parsed);
      });
      list.sort((a, b) => (b.createdAtMs || b.updatedAtMs) - (a.createdAtMs || a.updatedAtMs));
      onUpdate(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'examLessonModules');
    },
  );
}

export function subscribeAllExamLessonModulesAdmin(
  adminUser: User,
  onUpdate: (modules: ExamLessonModuleRecord[]) => void,
): Unsubscribe {
  if (!adminUser.emailVerified) {
    onUpdate([]);
    return () => undefined;
  }
  return onSnapshot(
    collection(db, 'examLessonModules'),
    (snap) => {
      const list: ExamLessonModuleRecord[] = [];
      snap.forEach((docSnap) => {
        const parsed = parseExamLessonModuleDoc(docSnap.id, docSnap.data() as Record<string, unknown>);
        if (parsed) list.push(parsed);
      });
      list.sort((a, b) => (b.updatedAtMs || b.createdAtMs) - (a.updatedAtMs || a.createdAtMs));
      onUpdate(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'examLessonModules');
    },
  );
}

export interface ExamLessonModuleInput {
  title: string;
  description: string;
  board: ExamModuleBoard;
  cefrLevel: PremiumLevelCode;
  skillModule: ExamModuleSkill;
  audioUrl: string;
  audioTitle: string;
  durationLabel: string;
  pdfUrl: string;
  pdfTitle: string;
  pdfSizeLabel: string;
  published: boolean;
}

export async function createExamLessonModuleAdmin(
  adminUser: User,
  input: ExamLessonModuleInput,
): Promise<ExamLessonModuleRecord> {
  if (!adminUser.emailVerified || !SAFE_ID_RE.test(adminUser.uid)) {
    throw new Error('Verified admin account required.');
  }
  const title = clampString(input.title, 140, '');
  if (!title) {
    throw new Error('Module title is required.');
  }
  const board: ExamModuleBoard = VALID_EXAM_BOARDS.has(input.board) ? input.board : 'goethe';
  const cefrLevel: PremiumLevelCode = VALID_CEFR_SET.has(input.cefrLevel) ? input.cefrLevel : 'B1';
  const skillModule: ExamModuleSkill = VALID_EXAM_SKILLS.has(input.skillModule)
    ? input.skillModule
    : 'hoeren';
  const audioUrl = sanitizeExamMediaUrl(input.audioUrl);
  const pdfUrl = sanitizeExamMediaUrl(input.pdfUrl);
  if (!audioUrl && !pdfUrl) {
    throw new Error('Please upload or provide at least one MP3 audio path or PDF document path.');
  }

  const description = input.description.trim().slice(0, 600);
  const audioTitle = input.audioTitle.trim().slice(0, 160);
  const durationLabel = input.durationLabel.trim().slice(0, 40);
  const pdfTitle = input.pdfTitle.trim().slice(0, 160);
  const pdfSizeLabel = input.pdfSizeLabel.trim().slice(0, 40);
  const published = Boolean(input.published);
  const moduleId = `mod_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  try {
    await setDoc(doc(db, 'examLessonModules', moduleId), {
      title,
      description,
      board,
      cefrLevel,
      skillModule,
      audioUrl,
      audioTitle,
      durationLabel,
      pdfUrl,
      pdfTitle,
      pdfSizeLabel,
      published,
      updatedByUid: adminUser.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `examLessonModules/${moduleId}`);
  }

  const now = Date.now();
  return {
    id: moduleId,
    title,
    description,
    board,
    cefrLevel,
    skillModule,
    audioUrl,
    audioTitle,
    durationLabel,
    pdfUrl,
    pdfTitle,
    pdfSizeLabel,
    published,
    updatedByUid: adminUser.uid,
    createdAtMs: now,
    updatedAtMs: now,
  };
}

export async function updateExamLessonModuleAdmin(
  adminUser: User,
  moduleId: string,
  patch: Partial<ExamLessonModuleInput>,
): Promise<void> {
  if (!adminUser.emailVerified || !SAFE_ID_RE.test(moduleId) || !SAFE_ID_RE.test(adminUser.uid)) {
    throw new Error('Verified admin account required.');
  }
  const updatePayload: Record<string, unknown> = {
    updatedByUid: adminUser.uid,
    updatedAt: serverTimestamp(),
  };
  if (typeof patch.title === 'string') {
    const cleanTitle = clampString(patch.title, 140, '');
    if (!cleanTitle) throw new Error('Title cannot be empty.');
    updatePayload.title = cleanTitle;
  }
  if (typeof patch.description === 'string') {
    updatePayload.description = patch.description.trim().slice(0, 600);
  }
  if (patch.board && VALID_EXAM_BOARDS.has(patch.board)) {
    updatePayload.board = patch.board;
  }
  if (patch.cefrLevel && VALID_CEFR_SET.has(patch.cefrLevel)) {
    updatePayload.cefrLevel = patch.cefrLevel;
  }
  if (patch.skillModule && VALID_EXAM_SKILLS.has(patch.skillModule)) {
    updatePayload.skillModule = patch.skillModule;
  }
  if (typeof patch.audioUrl === 'string') {
    updatePayload.audioUrl = sanitizeExamMediaUrl(patch.audioUrl);
  }
  if (typeof patch.audioTitle === 'string') {
    updatePayload.audioTitle = patch.audioTitle.trim().slice(0, 160);
  }
  if (typeof patch.durationLabel === 'string') {
    updatePayload.durationLabel = patch.durationLabel.trim().slice(0, 40);
  }
  if (typeof patch.pdfUrl === 'string') {
    updatePayload.pdfUrl = sanitizeExamMediaUrl(patch.pdfUrl);
  }
  if (typeof patch.pdfTitle === 'string') {
    updatePayload.pdfTitle = patch.pdfTitle.trim().slice(0, 160);
  }
  if (typeof patch.pdfSizeLabel === 'string') {
    updatePayload.pdfSizeLabel = patch.pdfSizeLabel.trim().slice(0, 40);
  }
  if (typeof patch.published === 'boolean') {
    updatePayload.published = patch.published;
  }

  try {
    await updateDoc(doc(db, 'examLessonModules', moduleId), updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `examLessonModules/${moduleId}`);
  }
}

export async function deleteExamLessonModuleAdmin(
  adminUser: User,
  moduleId: string,
): Promise<void> {
  if (!adminUser.emailVerified || !SAFE_ID_RE.test(moduleId)) return;
  try {
    await deleteDoc(doc(db, 'examLessonModules', moduleId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `examLessonModules/${moduleId}`);
  }
}

/* ============================================================
   PWA APP DOWNLOADS & INSTALL NOTIFICATIONS
   ============================================================ */

export type AppDownloadEventType = 'pwa_installed' | 'install_started';
export type AppDownloadPlatform = 'android' | 'ios' | 'desktop' | 'unknown';
export type AppDownloadSource =
  | 'banner'
  | 'topbar'
  | 'drawer'
  | 'store_badge'
  | 'browser_prompt';

export interface AppDownloadRecord {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  eventType: AppDownloadEventType;
  platform: AppDownloadPlatform;
  source: AppDownloadSource;
  lang: AppLang;
  userAgent: string;
  acknowledgedByAdmin: boolean;
  createdAtMs: number;
  isGuest?: boolean;
}

const VALID_DOWNLOAD_EVENTS = new Set<AppDownloadEventType>(['pwa_installed', 'install_started']);
const VALID_DOWNLOAD_PLATFORMS = new Set<AppDownloadPlatform>([
  'android',
  'ios',
  'desktop',
  'unknown',
]);
const VALID_DOWNLOAD_SOURCES = new Set<AppDownloadSource>([
  'banner',
  'topbar',
  'drawer',
  'store_badge',
  'browser_prompt',
]);

function parseAppDownloadDoc(
  id: string,
  data: Record<string, unknown>,
): AppDownloadRecord | null {
  if (typeof data.userId !== 'string' || typeof data.userEmail !== 'string') {
    return null;
  }
  const eventType: AppDownloadEventType = VALID_DOWNLOAD_EVENTS.has(
    data.eventType as AppDownloadEventType,
  )
    ? (data.eventType as AppDownloadEventType)
    : 'pwa_installed';
  const platform: AppDownloadPlatform = VALID_DOWNLOAD_PLATFORMS.has(
    data.platform as AppDownloadPlatform,
  )
    ? (data.platform as AppDownloadPlatform)
    : 'unknown';
  const source: AppDownloadSource = VALID_DOWNLOAD_SOURCES.has(data.source as AppDownloadSource)
    ? (data.source as AppDownloadSource)
    : 'banner';
  return {
    id,
    userId: data.userId,
    userName: typeof data.userName === 'string' && data.userName.trim() ? data.userName : 'Learner',
    userEmail: data.userEmail,
    eventType,
    platform,
    source,
    lang: typeof data.lang === 'string' ? sanitizeLang(data.lang) : 'en',
    userAgent: typeof data.userAgent === 'string' ? data.userAgent : '',
    acknowledgedByAdmin: Boolean(data.acknowledgedByAdmin),
    createdAtMs: toMillisSafe(data.createdAt),
  };
}

export async function recordAppDownloadFirestore(
  user: User,
  input: {
    downloadId?: string;
    eventType: AppDownloadEventType;
    platform: AppDownloadPlatform;
    source: AppDownloadSource;
    lang: AppLang;
    userAgent?: string;
  },
): Promise<void> {
  if (!user.emailVerified || !user.email || !SAFE_ID_RE.test(user.uid)) return;
  const safeId =
    input.downloadId && SAFE_ID_RE.test(input.downloadId)
      ? input.downloadId
      : `dl_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const safeEmail = clampString(user.email.toLowerCase(), 254, user.email.toLowerCase());
  const safeName = clampString(
    user.displayName || safeEmail.split('@')[0] || 'Learner',
    80,
    'Learner',
  );
  const eventType: AppDownloadEventType = VALID_DOWNLOAD_EVENTS.has(input.eventType)
    ? input.eventType
    : 'pwa_installed';
  const platform: AppDownloadPlatform = VALID_DOWNLOAD_PLATFORMS.has(input.platform)
    ? input.platform
    : 'unknown';
  const source: AppDownloadSource = VALID_DOWNLOAD_SOURCES.has(input.source)
    ? input.source
    : 'banner';
  const lang = sanitizeLang(input.lang);
  const userAgent = (input.userAgent || '').trim().slice(0, 240);

  try {
    await setDoc(doc(db, 'appDownloads', safeId), {
      userId: user.uid,
      userName: safeName,
      userEmail: safeEmail,
      eventType,
      platform,
      source,
      lang,
      userAgent,
      acknowledgedByAdmin: false,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `appDownloads/${safeId}`);
  }
}

export function subscribeAppDownloadsForAdmin(
  adminUser: User,
  onUpdate: (downloads: AppDownloadRecord[]) => void,
): Unsubscribe {
  if (!adminUser.emailVerified) {
    onUpdate([]);
    return () => undefined;
  }
  return onSnapshot(
    collection(db, 'appDownloads'),
    (snap) => {
      const list: AppDownloadRecord[] = [];
      snap.forEach((docSnap) => {
        const parsed = parseAppDownloadDoc(
          docSnap.id,
          docSnap.data() as Record<string, unknown>,
        );
        if (parsed) list.push(parsed);
      });
      list.sort((a, b) => b.createdAtMs - a.createdAtMs);
      onUpdate(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'appDownloads');
    },
  );
}

export async function acknowledgeAppDownloadFirestore(
  adminUser: User,
  downloadId: string,
): Promise<void> {
  if (!adminUser.emailVerified || !SAFE_ID_RE.test(downloadId)) return;
  try {
    await updateDoc(doc(db, 'appDownloads', downloadId), {
      acknowledgedByAdmin: true,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `appDownloads/${downloadId}`);
  }
}






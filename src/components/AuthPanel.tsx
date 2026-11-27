import { useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { type Unsubscribe } from 'firebase/firestore';
import { auth } from '../lib/firebase';
import { type PremiumLevelCode } from '../data/premiumTypes';
import {
  checkOwnPremiumGrant,
  type CloudUserProfile,
  ensureUserDocuments,
  loadCloudProgress,
  type PremiumBookingRecord,
  type PremiumGrantRecord,
  subscribeOwnBookings,
  subscribeOwnPremiumGrant,
  subscribeOwnUserProfile,
  syncDailyLessonToCloud,
  syncLearnedTopicToCloud,
  updateCloudProfile,
} from '../lib/firestoreSync';
import {
  type AppLang,
  getAppLang,
  getTodayDateKey,
  loadLessonMap,
  mergeCloudDailyLessons,
  mergeCloudLearnedTopics,
  subscribeLangUpdates,
} from '../lib/progressStore';

interface AuthStrings {
  signInBtn: string;
  signOutBtn: string;
  accountTitle: string;
  signedOutSub: string;
  signedInSub: string;
  googleBtn: string;
  orDivider: string;
  tabSignIn: string;
  tabRegister: string;
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  submitSignIn: string;
  submitRegister: string;
  forgotPassword: string;
  closeModal: string;
  verifiedBadge: string;
  unverifiedBadge: string;
  unverifiedHint: string;
  resendVerification: string;
  refreshStatus: string;
  verificationSent: string;
  resetSent: string;
  enterEmailFirst: string;
  providerGoogle: string;
  providerEmail: string;
  loading: string;
  errOperationNotAllowed: string;
  errInvalidCredential: string;
  errEmailInUse: string;
  errWeakPassword: string;
  errPopupClosed: string;
  errGeneric: string;
}

const AUTH_I18N: Record<AppLang, AuthStrings> = {
  en: {
    signInBtn: 'Log in',
    signOutBtn: 'Log out',
    accountTitle: 'Sign in to DER Deutschmentor',
    signedOutSub: 'Sign in with Google or your email to save your German learning progress.',
    signedInSub: 'Your account is connected.',
    googleBtn: 'Continue with Google',
    orDivider: 'or use email directly',
    tabSignIn: 'Sign in',
    tabRegister: 'Create account',
    nameLabel: 'Display name',
    namePlaceholder: 'Your name',
    phoneLabel: 'Phone / WhatsApp (optional)',
    phonePlaceholder: '+237 6XX XX XX XX',
    emailLabel: 'Email address',
    emailPlaceholder: 'you@example.com',
    passwordLabel: 'Password',
    passwordPlaceholder: 'At least 6 characters',
    submitSignIn: 'Sign in with Email',
    submitRegister: 'Create account with Email',
    forgotPassword: 'Forgot password?',
    closeModal: 'Close',
    verifiedBadge: 'Verified & synced',
    unverifiedBadge: 'Email verification pending',
    unverifiedHint:
      'Please verify your email via the link we sent you to sync your progress to the cloud.',
    resendVerification: 'Resend verification email',
    refreshStatus: 'I have verified',
    verificationSent: 'Verification email sent. Check your inbox.',
    resetSent: 'Password reset email sent. Check your inbox.',
    enterEmailFirst: 'Enter your email address above first.',
    providerGoogle: 'Google account',
    providerEmail: 'Email & password',
    loading: 'Please wait…',
    errOperationNotAllowed:
      'Email/Password sign-in is not enabled yet in Firebase Console. Open Authentication → Sign-in method → Email/Password → Enable.',
    errInvalidCredential: 'Incorrect email or password.',
    errEmailInUse: 'An account with this email already exists. Try signing in instead.',
    errWeakPassword: 'Password must be at least 6 characters.',
    errPopupClosed: 'Google sign-in window was closed before completing.',
    errGeneric: 'Could not complete authentication. Please try again.',
  },
  fr: {
    signInBtn: 'Se connecter',
    signOutBtn: 'Déconnexion',
    accountTitle: 'Connexion à DER Deutschmentor',
    signedOutSub: 'Connectez-vous avec Google ou par e-mail pour sauvegarder votre progression.',
    signedInSub: 'Votre compte est connecté.',
    googleBtn: 'Continuer avec Google',
    orDivider: 'ou directement par e-mail',
    tabSignIn: 'Connexion',
    tabRegister: 'Créer un compte',
    nameLabel: 'Nom affiché',
    namePlaceholder: 'Votre nom',
    phoneLabel: 'Téléphone / WhatsApp (optionnel)',
    phonePlaceholder: '+237 6XX XX XX XX',
    emailLabel: 'Adresse e-mail',
    emailPlaceholder: 'vous@exemple.com',
    passwordLabel: 'Mot de passe',
    passwordPlaceholder: 'Au moins 6 caractères',
    submitSignIn: 'Se connecter par e-mail',
    submitRegister: 'Créer un compte par e-mail',
    forgotPassword: 'Mot de passe oublié ?',
    closeModal: 'Fermer',
    verifiedBadge: 'Vérifié & synchronisé',
    unverifiedBadge: 'Vérification requise',
    unverifiedHint:
      'Veuillez cliquer sur le lien reçu par e-mail pour synchroniser votre progression dans le cloud.',
    resendVerification: 'Renvoyer l’e-mail de vérification',
    refreshStatus: 'J’ai vérifié',
    verificationSent: 'E-mail de vérification envoyé. Vérifiez votre boîte de réception.',
    resetSent: 'E-mail de réinitialisation envoyé.',
    enterEmailFirst: 'Saisissez d’abord votre adresse e-mail ci-dessus.',
    providerGoogle: 'Compte Google',
    providerEmail: 'E-mail & mot de passe',
    loading: 'Veuillez patienter…',
    errOperationNotAllowed:
      'La connexion par e-mail n’est pas encore activée dans la console Firebase (Authentication → Sign-in method → Email/Password → Activer).',
    errInvalidCredential: 'Adresse e-mail ou mot de passe incorrect.',
    errEmailInUse: 'Un compte existe déjà avec cet e-mail. Essayez de vous connecter.',
    errWeakPassword: 'Le mot de passe doit contenir au moins 6 caractères.',
    errPopupClosed: 'La fenêtre de connexion Google a été fermée avant la fin.',
    errGeneric: 'Impossible de terminer l’authentification. Veuillez réessayer.',
  },
  de: {
    signInBtn: 'Anmelden',
    signOutBtn: 'Abmelden',
    accountTitle: 'Bei DER Deutschmentor anmelden',
    signedOutSub: 'Melde dich mit Google oder E-Mail an, um deinen Lernfortschritt zu speichern.',
    signedInSub: 'Dein Konto ist verbunden.',
    googleBtn: 'Mit Google fortfahren',
    orDivider: 'oder direkt per E-Mail',
    tabSignIn: 'Anmelden',
    tabRegister: 'Konto erstellen',
    nameLabel: 'Anzeigename',
    namePlaceholder: 'Dein Name',
    phoneLabel: 'Telefon / WhatsApp (optional)',
    phonePlaceholder: '+237 6XX XX XX XX',
    emailLabel: 'E-Mail-Adresse',
    emailPlaceholder: 'du@beispiel.de',
    passwordLabel: 'Passwort',
    passwordPlaceholder: 'Mindestens 6 Zeichen',
    submitSignIn: 'Mit E-Mail anmelden',
    submitRegister: 'Konto per E-Mail erstellen',
    forgotPassword: 'Passwort vergessen?',
    closeModal: 'Schließen',
    verifiedBadge: 'Bestätigt & synchronisiert',
    unverifiedBadge: 'E-Mail-Bestätigung ausstehend',
    unverifiedHint:
      'Bitte bestätige deine E-Mail über den gesendeten Link, um deinen Fortschritt in der Cloud zu speichern.',
    resendVerification: 'Bestätigungs-E-Mail erneut senden',
    refreshStatus: 'Ich habe bestätigt',
    verificationSent: 'Bestätigungs-E-Mail gesendet. Prüfe dein Postfach.',
    resetSent: 'E-Mail zum Zurücksetzen des Passworts gesendet.',
    enterEmailFirst: 'Gib zuerst oben deine E-Mail-Adresse ein.',
    providerGoogle: 'Google-Konto',
    providerEmail: 'E-Mail & Passwort',
    loading: 'Bitte warten…',
    errOperationNotAllowed:
      'E-Mail/Passwort-Anmeldung ist in der Firebase Console noch nicht aktiviert (Authentication → Sign-in method → Email/Password → Aktivieren).',
    errInvalidCredential: 'E-Mail-Adresse oder Passwort ist falsch.',
    errEmailInUse: 'Mit dieser E-Mail existiert bereits ein Konto. Bitte melde dich an.',
    errWeakPassword: 'Das Passwort muss mindestens 6 Zeichen lang sein.',
    errPopupClosed: 'Das Google-Anmeldefenster wurde vorzeitig geschlossen.',
    errGeneric: 'Anmeldung fehlgeschlagen. Bitte versuche es erneut.',
  },
};

function mapAuthError(err: unknown, t: AuthStrings): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code: unknown }).code)
      : '';
  switch (code) {
    case 'auth/operation-not-allowed':
      return t.errOperationNotAllowed;
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
    case 'auth/invalid-email':
      return t.errInvalidCredential;
    case 'auth/email-already-in-use':
      return t.errEmailInUse;
    case 'auth/weak-password':
      return t.errWeakPassword;
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return t.errPopupClosed;
    default:
      return err instanceof Error && err.message ? err.message : t.errGeneric;
  }
}

function updateDomIdentity(name: string): void {
  const safeName = name.trim() || 'Student';
  const initial = safeName.charAt(0).toUpperCase();
  const topProfileBtn = document.getElementById('topProfileBtn');
  const topAvatar = document.getElementById('topAvatar');
  const profileAvatar = document.getElementById('profileAvatar');
  const studentNameInput = document.getElementById('studentName') as HTMLInputElement | null;

  if (topProfileBtn) {
    const span = topProfileBtn.querySelector('span');
    if (span) span.textContent = safeName;
    else topProfileBtn.textContent = safeName;
  }
  if (topAvatar) topAvatar.textContent = initial;
  if (profileAvatar) profileAvatar.textContent = initial;
  if (studentNameInput) studentNameInput.value = safeName;
  window.dispatchEvent(new CustomEvent('dm-profile-name-synced', { detail: safeName }));
}

const ALL_LEVEL_CODES: PremiumLevelCode[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
let pendingSignupPhone = '';

function computeUnlockedLevels(
  isAdmin: boolean,
  grant: PremiumGrantRecord | null,
  bookings: PremiumBookingRecord[],
  profile: CloudUserProfile | null,
): PremiumLevelCode[] {
  if (isAdmin) return [...ALL_LEVEL_CODES];
  const set = new Set<PremiumLevelCode>();
  if (profile && profile.plan === 'premium') {
    profile.unlockedLevels.forEach((lv) => set.add(lv));
  }
  if (grant?.active) {
    if (grant.cefrLevel === 'ALL') {
      ALL_LEVEL_CODES.forEach((lv) => set.add(lv));
    } else if (ALL_LEVEL_CODES.includes(grant.cefrLevel as PremiumLevelCode)) {
      set.add(grant.cefrLevel as PremiumLevelCode);
    }
  }
  for (const b of bookings) {
    if (b.status === 'activated' && ALL_LEVEL_CODES.includes(b.cefrLevel)) {
      set.add(b.cefrLevel);
    }
  }
  return ALL_LEVEL_CODES.filter((lv) => set.has(lv));
}

export interface AuthSnapshot {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  hasPremiumAccess: boolean;
  userProfile: CloudUserProfile | null;
  premiumGrant: PremiumGrantRecord | null;
  ownBookings: PremiumBookingRecord[];
  unlockedLevels: PremiumLevelCode[];
}

let authSnapshot: AuthSnapshot = {
  user: null,
  authReady: false,
  isAdmin: false,
  hasPremiumAccess: false,
  userProfile: null,
  premiumGrant: null,
  ownBookings: [],
  unlockedLevels: [],
};

let authListenerInitialized = false;
let activeGrantUnsub: Unsubscribe | null = null;
let activeBookingsUnsub: Unsubscribe | null = null;
let activeProfileUnsub: Unsubscribe | null = null;
const authSubscribers = new Set<(snap: AuthSnapshot) => void>();

function notifyAdminDomState(
  isSignedIn: boolean,
  isAdmin: boolean,
  hasPremiumAccess: boolean,
): void {
  const win = window as unknown as {
    __dmIsSignedIn?: boolean;
    __dmIsAdmin?: boolean;
    __dmHasPremiumAccess?: boolean;
  };
  win.__dmIsSignedIn = isSignedIn;
  win.__dmIsAdmin = isAdmin;
  win.__dmHasPremiumAccess = hasPremiumAccess;
  window.dispatchEvent(
    new CustomEvent('dm-admin-status', {
      detail: { isSignedIn, isAdmin, hasPremiumAccess },
    }),
  );
}

function broadcastAuthSnapshot(): void {
  notifyAdminDomState(
    Boolean(authSnapshot.user),
    authSnapshot.isAdmin,
    authSnapshot.hasPremiumAccess,
  );
  const copy = { ...authSnapshot };
  authSubscribers.forEach((cb) => cb(copy));
}

export function openSignInModal(): void {
  window.dispatchEvent(new CustomEvent('dm-open-auth'));
}

async function checkAdminStatus(nextUser: User | null): Promise<boolean> {
  if (!nextUser || !nextUser.emailVerified) {
    return false;
  }
  try {
    const idToken = await nextUser.getIdToken();
    const res = await fetch('/api/admin/status', {
      headers: { Authorization: `Bearer ${idToken}` },
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { isAdmin?: boolean };
    return Boolean(data.isAdmin);
  } catch {
    return false;
  }
}

async function safeCheckPremiumGrant(nextUser: User | null): Promise<PremiumGrantRecord | null> {
  if (!nextUser || !nextUser.emailVerified) return null;
  try {
    return await checkOwnPremiumGrant(nextUser);
  } catch {
    return null;
  }
}

async function runCloudSyncForUser(nextUser: User): Promise<void> {
  const fallbackName =
    nextUser.displayName ||
    (nextUser.email ? nextUser.email.split('@')[0] : 'Student') ||
    'Student';
  updateDomIdentity(fallbackName);

  if (!nextUser.emailVerified) return;

  try {
    const lang = getAppLang();
    const goalEl = document.getElementById('goal') as HTMLSelectElement | null;
    const profile = await ensureUserDocuments(
      nextUser,
      lang,
      goalEl?.value || 'Learn German from A1 to C1',
      pendingSignupPhone,
    );
    pendingSignupPhone = '';
    if (profile) {
      updateDomIdentity(profile.displayName);
      if (goalEl && profile.goal) {
        for (const opt of Array.from(goalEl.options)) {
          if (opt.value === profile.goal || opt.textContent === profile.goal) {
            goalEl.value = opt.value;
            break;
          }
        }
      }
    }
    const cloudProgress = await loadCloudProgress(nextUser);
    if (cloudProgress) {
      mergeCloudDailyLessons(cloudProgress.dailyLessons);
      mergeCloudLearnedTopics(cloudProgress.learnedTopics);
    }
    const todayKey = getTodayDateKey();
    const localToday = loadLessonMap()[todayKey] ?? 0;
    if (localToday > (cloudProgress?.dailyLessons[todayKey] ?? 0)) {
      await syncDailyLessonToCloud(nextUser, todayKey, localToday);
    }
  } catch (err) {
    console.error('Cloud sync failed:', err);
  }
}

function clearCloudRealtimeSubs(): void {
  if (activeGrantUnsub) {
    activeGrantUnsub();
    activeGrantUnsub = null;
  }
  if (activeBookingsUnsub) {
    activeBookingsUnsub();
    activeBookingsUnsub = null;
  }
  if (activeProfileUnsub) {
    activeProfileUnsub();
    activeProfileUnsub = null;
  }
}

function attachVerifiedSubscriptions(nextUser: User): void {
  clearCloudRealtimeSubs();
  if (!nextUser.emailVerified) return;

  activeProfileUnsub = subscribeOwnUserProfile(nextUser, getAppLang(), (profile) => {
    if (auth.currentUser?.uid !== nextUser.uid) return;
    const unlockedLevels = computeUnlockedLevels(
      authSnapshot.isAdmin,
      authSnapshot.premiumGrant,
      authSnapshot.ownBookings,
      profile,
    );
    const premiumUnlocked = authSnapshot.isAdmin || unlockedLevels.length > 0;
    authSnapshot = {
      ...authSnapshot,
      userProfile: profile,
      unlockedLevels,
      hasPremiumAccess: premiumUnlocked,
    };
    broadcastAuthSnapshot();
  });

  activeGrantUnsub = subscribeOwnPremiumGrant(nextUser, (grant) => {
    if (auth.currentUser?.uid !== nextUser.uid) return;
    const unlockedLevels = computeUnlockedLevels(
      authSnapshot.isAdmin,
      grant,
      authSnapshot.ownBookings,
      authSnapshot.userProfile,
    );
    const premiumUnlocked = authSnapshot.isAdmin || unlockedLevels.length > 0;
    authSnapshot = {
      ...authSnapshot,
      premiumGrant: grant,
      unlockedLevels,
      hasPremiumAccess: premiumUnlocked,
    };
    broadcastAuthSnapshot();
  });

  activeBookingsUnsub = subscribeOwnBookings(nextUser, (bookings) => {
    if (auth.currentUser?.uid !== nextUser.uid) return;
    const unlockedLevels = computeUnlockedLevels(
      authSnapshot.isAdmin,
      authSnapshot.premiumGrant,
      bookings,
      authSnapshot.userProfile,
    );
    const premiumUnlocked = authSnapshot.isAdmin || unlockedLevels.length > 0;
    authSnapshot = {
      ...authSnapshot,
      ownBookings: bookings,
      unlockedLevels,
      hasPremiumAccess: premiumUnlocked,
    };
    broadcastAuthSnapshot();
  });
}

export async function refreshVerifiedAuthState(): Promise<boolean> {
  const cur = auth.currentUser;
  if (!cur) return false;
  await cur.reload();
  await cur.getIdToken(true);
  const refreshed = auth.currentUser;
  if (!refreshed?.emailVerified) return false;

  const [adminFlag, grantRecord] = await Promise.all([
    checkAdminStatus(refreshed),
    safeCheckPremiumGrant(refreshed),
  ]);
  const unlockedLevels = computeUnlockedLevels(
    adminFlag,
    grantRecord,
    authSnapshot.ownBookings,
    authSnapshot.userProfile,
  );
  const premiumFlag = adminFlag || unlockedLevels.length > 0;
  authSnapshot = {
    user: refreshed,
    authReady: true,
    isAdmin: adminFlag,
    hasPremiumAccess: premiumFlag,
    userProfile: authSnapshot.userProfile,
    premiumGrant: grantRecord,
    ownBookings: authSnapshot.ownBookings,
    unlockedLevels,
  };
  broadcastAuthSnapshot();
  attachVerifiedSubscriptions(refreshed);
  await runCloudSyncForUser(refreshed);
  return true;
}

function initSingletonAuthListener(): void {
  if (authListenerInitialized) return;
  authListenerInitialized = true;

  onAuthStateChanged(auth, async (nextUser) => {
    clearCloudRealtimeSubs();
    authSnapshot = {
      user: nextUser,
      authReady: true,
      isAdmin: false,
      hasPremiumAccess: false,
      userProfile: null,
      premiumGrant: null,
      ownBookings: [],
      unlockedLevels: [],
    };
    broadcastAuthSnapshot();

    if (!nextUser) {
      updateDomIdentity('Student');
      return;
    }

    const [adminFlag, grantRecord] = await Promise.all([
      checkAdminStatus(nextUser),
      safeCheckPremiumGrant(nextUser),
      runCloudSyncForUser(nextUser),
    ]);

    const unlockedLevels = computeUnlockedLevels(adminFlag, grantRecord, [], null);
    const premiumUnlocked = adminFlag || unlockedLevels.length > 0;

    if (auth.currentUser?.uid === nextUser.uid) {
      authSnapshot = {
        user: nextUser,
        authReady: true,
        isAdmin: adminFlag,
        hasPremiumAccess: premiumUnlocked,
        userProfile: authSnapshot.userProfile,
        premiumGrant: grantRecord,
        ownBookings: [],
        unlockedLevels,
      };
      broadcastAuthSnapshot();
      attachVerifiedSubscriptions(nextUser);
    }
  });
}

export function useFirebaseAuthSync() {
  const [snap, setSnap] = useState<AuthSnapshot>(() => authSnapshot);

  useEffect(() => {
    initSingletonAuthListener();
    setSnap(authSnapshot);
    const listener = (nextSnap: AuthSnapshot) => setSnap(nextSnap);
    authSubscribers.add(listener);
    return () => {
      authSubscribers.delete(listener);
    };
  }, []);

  return snap;
}

export async function syncCurrentProgressToCloud(): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const todayKey = getTodayDateKey();
  const todayCount = loadLessonMap()[todayKey] ?? 0;
  await syncDailyLessonToCloud(user, todayKey, todayCount);
}

export async function syncTopicFlagToCloud(topicKey: string, learned: boolean): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  await syncLearnedTopicToCloud(user, topicKey, learned);
}

export async function syncProfileChangesToCloud(
  displayName: string,
  goal: string,
  lang: AppLang,
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  await updateCloudProfile(user, displayName, goal, lang);
}

interface AuthFormBodyProps {
  t: AuthStrings;
  onSuccess?: () => void;
}

function AuthFormBody({ t, onSuccess }: AuthFormBodyProps) {
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  async function handleGoogle() {
    setErrorMsg('');
    setInfoMsg('');
    setBusy(true);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      await signInWithPopup(auth, provider);
      onSuccess?.();
    } catch (err) {
      setErrorMsg(mapAuthError(err, t));
    } finally {
      setBusy(false);
    }
  }

  async function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMsg(t.errInvalidCredential);
      return;
    }
    setBusy(true);
    try {
      if (mode === 'register') {
        pendingSignupPhone = phone.trim().slice(0, 32);
        const cred = await createUserWithEmailAndPassword(auth, trimmedEmail, password);
        const cleanName = displayName.trim() || trimmedEmail.split('@')[0] || 'Student';
        await updateProfile(cred.user, { displayName: cleanName.slice(0, 80) });
        updateDomIdentity(cleanName);
        try {
          await sendEmailVerification(cred.user);
          setInfoMsg(t.verificationSent);
        } catch {
          // Ignore verification email rate limit
        }
        onSuccess?.();
      } else {
        await signInWithEmailAndPassword(auth, trimmedEmail, password);
        onSuccess?.();
      }
    } catch (err) {
      pendingSignupPhone = '';
      setErrorMsg(mapAuthError(err, t));
    } finally {
      setBusy(false);
    }
  }

  async function handleForgotPassword() {
    setErrorMsg('');
    setInfoMsg('');
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setErrorMsg(t.enterEmailFirst);
      return;
    }
    setBusy(true);
    try {
      await sendPasswordResetEmail(auth, trimmedEmail);
      setInfoMsg(t.resetSent);
    } catch (err) {
      setErrorMsg(mapAuthError(err, t));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        disabled={busy}
        onClick={handleGoogle}
        className="flex w-full items-center justify-center gap-2.5 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-4 py-2.5 text-sm font-semibold text-[var(--dm-ink)] transition hover:border-[var(--dm-oxblood)] hover:bg-[var(--dm-paper)] disabled:opacity-60"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.57.38-2.29V6.61H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4-3.1Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4 3.1C6.23 6.87 8.88 4.76 12 4.76Z"
          />
        </svg>
        {t.googleBtn}
      </button>

      <div className="my-4 flex items-center gap-3 text-xs font-semibold text-[var(--dm-ink-soft)]">
        <div className="h-px flex-1 bg-[var(--dm-line)]" />
        <span>{t.orDivider}</span>
        <div className="h-px flex-1 bg-[var(--dm-line)]" />
      </div>

      <div className="mb-3 grid grid-cols-2 gap-1.5 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-1">
        <button
          type="button"
          onClick={() => {
            setMode('signin');
            setErrorMsg('');
            setInfoMsg('');
          }}
          className={`font-display rounded-[6px] py-1.5 text-xs font-semibold transition ${
            mode === 'signin'
              ? 'bg-[var(--dm-oxblood)] text-white dark:text-[#0B1120]'
              : 'text-[var(--dm-ink-soft)] hover:text-[var(--dm-ink)]'
          }`}
        >
          {t.tabSignIn}
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('register');
            setErrorMsg('');
            setInfoMsg('');
          }}
          className={`font-display rounded-[6px] py-1.5 text-xs font-semibold transition ${
            mode === 'register'
              ? 'bg-[var(--dm-oxblood)] text-white dark:text-[#0B1120]'
              : 'text-[var(--dm-ink-soft)] hover:text-[var(--dm-ink)]'
          }`}
        >
          {t.tabRegister}
        </button>
      </div>

      <form onSubmit={handleEmailSubmit} className="space-y-3">
        {mode === 'register' && (
          <div className="grid gap-2.5 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--dm-ink-soft)]">
                {t.nameLabel}
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder={t.namePlaceholder}
                maxLength={80}
                className="w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-2 text-sm text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--dm-ink-soft)]">
                {t.phoneLabel}
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.phonePlaceholder}
                maxLength={32}
                className="w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-2 text-sm text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
              />
            </div>
          </div>
        )}

        <div>
          <label className="mb-1 block text-xs font-semibold text-[var(--dm-ink-soft)]">
            {t.emailLabel}
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.emailPlaceholder}
            maxLength={254}
            className="w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-2 text-sm text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
          />
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between">
            <label className="text-xs font-semibold text-[var(--dm-ink-soft)]">
              {t.passwordLabel}
            </label>
            {mode === 'signin' && (
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-xs font-semibold text-[var(--dm-oxblood)] hover:underline"
              >
                {t.forgotPassword}
              </button>
            )}
          </div>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t.passwordPlaceholder}
            className="w-full rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3 py-2 text-sm text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
          />
        </div>

        {errorMsg && (
          <div className="rounded-[8px] border border-[var(--dm-oxblood)]/40 bg-[var(--dm-oxblood)]/10 px-3 py-2 text-xs font-semibold text-[var(--dm-oxblood)]">
            {errorMsg}
          </div>
        )}

        {infoMsg && (
          <div className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-forest-soft)] px-3 py-2 text-xs font-semibold text-[var(--dm-forest)] dark:text-[#A6D3BF]">
            {infoMsg}
          </div>
        )}

        <button
          type="submit"
          disabled={busy}
          className="btn w-full disabled:opacity-60"
        >
          {busy
            ? t.loading
            : mode === 'register'
              ? t.submitRegister
              : t.submitSignIn}
        </button>
      </form>
    </div>
  );
}

export function TopbarAuthControl() {
  const { user, authReady } = useFirebaseAuthSync();
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const unsub = subscribeLangUpdates(() => setLang(getAppLang()));
    const openListener = () => setModalOpen(true);
    window.addEventListener('dm-open-auth', openListener);
    return () => {
      unsub();
      window.removeEventListener('dm-open-auth', openListener);
    };
  }, []);

  const t = AUTH_I18N[lang];

  return (
    <>
      {authReady && !user && (
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="btn outline small"
        >
          {t.signInBtn}
        </button>
      )}
      {authReady && user && (
        <button
          type="button"
          onClick={() => void signOut(auth)}
          className="btn outline small"
          title={user.email || ''}
        >
          {t.signOutBtn}
        </button>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="w-full max-w-md rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-6 shadow-xl">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h2 id="auth-modal-title" className="font-display text-lg font-bold text-[var(--dm-ink)]">
                  {t.accountTitle}
                </h2>
                <p className="mt-1 text-xs text-[var(--dm-ink-soft)]">{t.signedOutSub}</p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="btn outline small"
              >
                {t.closeModal}
              </button>
            </div>
            <AuthFormBody t={t} onSuccess={() => setModalOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}

export function ProfileAuthCard() {
  const { user, authReady } = useFirebaseAuthSync();
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [statusNote, setStatusNote] = useState('');

  useEffect(() => {
    return subscribeLangUpdates(() => setLang(getAppLang()));
  }, []);

  const t = AUTH_I18N[lang];

  if (!authReady) {
    return null;
  }

  if (!user) {
    return (
      <div className="card mb-4 max-w-[600px]">
        <h3 className="font-display text-base font-bold text-[var(--dm-ink)]">{t.accountTitle}</h3>
        <p className="mt-1 mb-4 text-sm text-[var(--dm-ink-soft)]">{t.signedOutSub}</p>
        <AuthFormBody t={t} />
      </div>
    );
  }

  const isGoogle = user.providerData.some((p) => p.providerId === 'google.com');

  return (
    <div className="card mb-4 max-w-[600px]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-bold text-[var(--dm-ink)]">
              {user.displayName || user.email}
            </span>
            <span
              className={`rounded-[6px] border border-[var(--dm-line)] px-2.5 py-0.5 text-[11px] font-semibold ${
                user.emailVerified
                  ? 'bg-[var(--dm-forest-soft)] text-[var(--dm-forest)] dark:text-[#A6D3BF]'
                  : 'bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)]'
              }`}
            >
              {user.emailVerified ? t.verifiedBadge : t.unverifiedBadge}
            </span>
          </div>
          <div className="mt-0.5 text-xs text-[var(--dm-ink-soft)]">
            {user.email} · {isGoogle ? t.providerGoogle : t.providerEmail}
          </div>
        </div>
        <button
          type="button"
          className="btn outline small"
          onClick={() => void signOut(auth)}
        >
          {t.signOutBtn}
        </button>
      </div>

      {!user.emailVerified && (
        <div className="mt-3 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-gold-soft)] p-3.5 text-xs text-[var(--dm-ink)]">
          <p>{t.unverifiedHint}</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button
              type="button"
              className="btn small"
              onClick={async () => {
                try {
                  await sendEmailVerification(user);
                  setStatusNote(t.verificationSent);
                } catch (err) {
                  setStatusNote(mapAuthError(err, t));
                }
              }}
            >
              {t.resendVerification}
            </button>
            <button
              type="button"
              className="btn outline small"
              onClick={async () => {
                try {
                  const ok = await refreshVerifiedAuthState();
                  if (!ok) {
                    setStatusNote(t.unverifiedHint);
                  }
                } catch (err) {
                  setStatusNote(mapAuthError(err, t));
                }
              }}
            >
              {t.refreshStatus}
            </button>
          </div>
          {statusNote && <p className="mt-2 font-bold">{statusNote}</p>}
        </div>
      )}
    </div>
  );
}

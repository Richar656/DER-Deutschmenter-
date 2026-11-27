import { useEffect, useState } from 'react';
import { auth } from './firebase';
import {
  type AppDownloadEventType,
  type AppDownloadPlatform,
  type AppDownloadSource,
  recordAppDownloadFirestore,
} from './firestoreSync';
import { type AppLang, getAppLang } from './progressStore';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

const DISMISS_STORAGE_KEY = 'dm_pwa_notif_dismissed_v1';
const INSTALL_REPORTED_KEY = 'dm_pwa_install_reported_v1';

// Module-level store so multiple mounted React roots (topbar, drawer, notification) share beforeinstallprompt
let sharedDeferredPrompt: BeforeInstallPromptEvent | null = null;
let sharedIsInstalled = false;
let listenersBound = false;
let lastGuideReportAt = 0;
const subscribers = new Set<() => void>();

function notifyAll() {
  subscribers.forEach((fn) => fn());
}

function checkStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

export function detectDownloadPlatform(): AppDownloadPlatform {
  if (typeof navigator === 'undefined') return 'unknown';
  const ua = navigator.userAgent.toLowerCase();
  if (/iphone|ipad|ipod/.test(ua)) return 'ios';
  if (/android/.test(ua)) return 'android';
  if (/windows|macintosh|mac os|linux|cros/.test(ua)) return 'desktop';
  return 'unknown';
}

export async function reportAppDownloadEvent(input: {
  eventType: AppDownloadEventType;
  platform?: AppDownloadPlatform;
  source: AppDownloadSource;
  lang?: AppLang;
}): Promise<void> {
  if (typeof window === 'undefined') return;
  const platform = input.platform || detectDownloadPlatform();
  const lang = input.lang || getAppLang();
  const userAgent = (navigator.userAgent || '').slice(0, 240);

  let downloadId = `dl_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  if (input.eventType === 'pwa_installed') {
    try {
      if (localStorage.getItem(INSTALL_REPORTED_KEY)) {
        return;
      }
      localStorage.setItem(INSTALL_REPORTED_KEY, downloadId);
    } catch {
      // Proceed without localStorage deduplication
    }
  } else {
    const now = Date.now();
    if (now - lastGuideReportAt < 120_000) {
      return;
    }
    lastGuideReportAt = now;
  }

  const currentUser = auth.currentUser;
  let token: string | null = null;
  if (currentUser) {
    token = await currentUser.getIdToken().catch(() => null);
    if (currentUser.emailVerified && currentUser.email) {
      void recordAppDownloadFirestore(currentUser, {
        downloadId,
        eventType: input.eventType,
        platform,
        source: input.source,
        lang,
        userAgent,
      }).catch(() => undefined);
    }
  }

  try {
    await fetch('/api/app-downloads/notify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        downloadId,
        eventType: input.eventType,
        platform,
        source: input.source,
        lang,
        userName: currentUser?.displayName || '',
        userAgent,
      }),
    });
  } catch {
    // Non-fatal if offline when tracking click
  }
}

function ensureGlobalListeners() {
  if (listenersBound || typeof window === 'undefined') return;
  listenersBound = true;
  sharedIsInstalled = checkStandalone();

  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    sharedDeferredPrompt = e as BeforeInstallPromptEvent;
    notifyAll();
  });

  window.addEventListener('appinstalled', () => {
    sharedIsInstalled = true;
    sharedDeferredPrompt = null;
    notifyAll();
    void reportAppDownloadEvent({
      eventType: 'pwa_installed',
      source: 'browser_prompt',
    });
  });

  try {
    const mq = window.matchMedia('(display-mode: standalone)');
    mq.addEventListener('change', (ev) => {
      if (ev.matches) {
        sharedIsInstalled = true;
        notifyAll();
      }
    });
  } catch {
    // Safari legacy fallback
  }
}

export function usePWAInstall() {
  const [, setTick] = useState(0);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    ensureGlobalListeners();
    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));

    const cb = () => setTick((t) => t + 1);
    subscribers.add(cb);
    return () => {
      subscribers.delete(cb);
    };
  }, []);

  const install = async (
    source: AppDownloadSource = 'browser_prompt',
  ): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    if (!sharedDeferredPrompt) return 'unavailable';
    await sharedDeferredPrompt.prompt();
    const { outcome } = await sharedDeferredPrompt.userChoice;
    if (outcome === 'accepted') {
      sharedIsInstalled = true;
      sharedDeferredPrompt = null;
      notifyAll();
      void reportAppDownloadEvent({
        eventType: 'pwa_installed',
        source,
      });
    }
    return outcome;
  };

  return {
    isInstallable: Boolean(sharedDeferredPrompt),
    isInstalled: sharedIsInstalled,
    isIOS,
    install,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

export function readNotificationDismissed(): boolean {
  try {
    return localStorage.getItem(DISMISS_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function persistNotificationDismissed(): void {
  try {
    localStorage.setItem(DISMISS_STORAGE_KEY, '1');
  } catch {
    // Ignore storage errors
  }
}

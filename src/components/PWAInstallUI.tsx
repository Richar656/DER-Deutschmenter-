import { useCallback, useEffect, useState } from 'react';
import { Bell, Download, Smartphone, WifiOff, X } from 'lucide-react';
import { type AppLang, getAppLang, subscribeLangUpdates } from '../lib/progressStore';
import {
  detectDownloadPlatform,
  reportAppDownloadEvent,
  useOnlineStatus,
  usePWAInstall,
} from '../lib/usePWAInstall';

const FIVE_MINUTES_MS = 5 * 60 * 1000;

const COPY: Record<
  AppLang,
  {
    btnShort: string;
    btnFull: string;
    drawerSub: string;
    notifTitle: string;
    notifDesc: string;
    notifBadge: string;
    notifDownload: string;
    notifLater: string;
    notifEnablePush: string;
    notifPushEnabled: string;
    modalTitle: string;
    modalIosTitle: string;
    modalIosSteps: string[];
    modalBrowserSteps: string[];
    modalClose: string;
    installedToast: string;
    offlineMsg: string;
  }
> = {
  en: {
    btnShort: 'Download',
    btnFull: 'Download App',
    drawerSub: 'Install on Android, iOS or Desktop for offline access',
    notifTitle: 'Download the DER Deutschmentor App',
    notifDesc: 'Install the app for one-tap access, smoother audio drills, and offline A1–C1 study.',
    notifBadge: 'APP REMINDER · EVERY 5 MIN',
    notifDownload: 'Download App',
    notifLater: 'Later',
    notifEnablePush: 'Alerts',
    notifPushEnabled: 'Download alerts enabled!',
    modalTitle: 'Download & Install DER Deutschmentor',
    modalIosTitle: 'Install on iPhone / iPad (Safari)',
    modalIosSteps: [
      'Tap the Share icon (square with upward arrow) in Safari’s bottom/top bar.',
      'Scroll down and tap “Add to Home Screen”.',
      'Tap “Add” in the top-right corner to launch it like a native app.',
    ],
    modalBrowserSteps: [
      'Open this page directly in Chrome, Edge, or Brave (outside preview frames) and click “Install App” in the address bar or browser menu (⋮ → Install app / Add to Home screen).',
      'On Android Chrome: tap ⋮ → “Install app” or “Add to Home screen” to keep A1–C1 lessons on your phone.',
    ],
    modalClose: 'Got it',
    installedToast: 'DER Deutschmentor app installation started!',
    offlineMsg: 'Offline mode — cached lessons & vocabulary are available.',
  },
  fr: {
    btnShort: 'Télécharger',
    btnFull: 'Télécharger l’appli',
    drawerSub: 'Installer sur Android, iOS ou PC pour étudier hors ligne',
    notifTitle: 'Téléchargez l’application DER Deutschmentor',
    notifDesc: 'Installez l’appli pour un accès instantané, un audio fluide et vos cours A1–C1 même hors ligne.',
    notifBadge: 'RAPPEL APPLI · TOUTES LES 5 MIN',
    notifDownload: 'Télécharger',
    notifLater: 'Plus tard',
    notifEnablePush: 'Alertes',
    notifPushEnabled: 'Alertes de téléchargement activées !',
    modalTitle: 'Télécharger l’application DER Deutschmentor',
    modalIosTitle: 'Installer sur iPhone / iPad (Safari)',
    modalIosSteps: [
      'Appuyez sur le bouton Partager (carré avec une flèche vers le haut) dans Safari.',
      'Faites défiler vers le bas et choisissez « Sur l’écran d’accueil ».',
      'Appuyez sur « Ajouter » en haut à droite pour ouvrir l’application.',
    ],
    modalBrowserSteps: [
      'Ouvrez le site dans Chrome, Edge ou Brave, puis cliquez sur l’icône d’installation dans la barre d’adresse ou dans le menu (⋮ → Installer l’application).',
      'Sur Android : ouvrez le menu ⋮ de Chrome et sélectionnez « Installer l’application » ou « Ajouter à l’écran d’accueil ».',
    ],
    modalClose: 'Compris',
    installedToast: 'Installation de DER Deutschmentor lancée !',
    offlineMsg: 'Mode hors ligne — les contenus en cache restent disponibles.',
  },
  de: {
    btnShort: 'App laden',
    btnFull: 'App herunterladen',
    drawerSub: 'Auf Android, iOS oder Desktop für Offline-Lernen installieren',
    notifTitle: 'DER Deutschmentor App herunterladen',
    notifDesc: 'Installiere die App für schnellen Start, besseres Audio und Offline-Zugriff von A1 bis C1.',
    notifBadge: 'APP-HINWEIS · ALLE 5 MIN.',
    notifDownload: 'Herunterladen',
    notifLater: 'Später',
    notifEnablePush: 'Hinweise',
    notifPushEnabled: 'Download-Benachrichtigungen aktiviert!',
    modalTitle: 'DER Deutschmentor herunterladen & installieren',
    modalIosTitle: 'Auf iPhone / iPad installieren (Safari)',
    modalIosSteps: [
      'Tippe in Safari auf das Teilen-Symbol (Quadrat mit Pfeil nach oben).',
      'Scrolle nach unten und wähle „Zum Home-Bildschirm“.',
      'Tippe oben rechts auf „Hinzufügen“.',
    ],
    modalBrowserSteps: [
      'Öffne diese Seite in Chrome, Edge oder Brave und klicke in der Adressleiste oder im Menü (⋮ → App installieren) auf Installieren.',
      'Auf Android: Tippe im Chrome-Menü ⋮ auf „App installieren“ oder „Zum Startbildschirm zufügen“.',
    ],
    modalClose: 'Verstanden',
    installedToast: 'Installation von DER Deutschmentor gestartet!',
    offlineMsg: 'Offline-Modus — zwischengespeicherte Lektionen aktiv.',
  },
};

function fireBrowserDownloadNotification(title: string, body: string): void {
  if (
    typeof window !== 'undefined' &&
    'Notification' in window &&
    Notification.permission === 'granted'
  ) {
    try {
      new Notification(title, {
        body,
        tag: 'dm-pwa-download-reminder',
      });
    } catch {
      // Ignore Notification constructor failures in restricted contexts
    }
  }
}

function InstallGuideModal({
  open,
  onClose,
  isIOS,
  lang,
}: {
  open: boolean;
  onClose: () => void;
  isIOS: boolean;
  lang: AppLang;
}) {
  if (!open) return null;
  const t = COPY[lang];
  const steps = isIOS ? t.modalIosSteps : t.modalBrowserSteps;

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-guide-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-6 text-[var(--dm-ink)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-extrabold text-white shadow-md"
              style={{ background: 'linear-gradient(135deg, #1D4ED8 0%, #0284C7 100%)' }}
            >
              DM
            </span>
            <div>
              <h3 id="pwa-guide-title" className="font-display text-lg font-extrabold leading-tight">
                {isIOS ? t.modalIosTitle : t.modalTitle}
              </h3>
              <p className="text-xs text-[var(--dm-ink-soft)]">DER Deutschmentor · Android &amp; iOS</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modalClose}
            className="rounded-lg p-1.5 text-[var(--dm-ink-soft)] hover:bg-[var(--dm-surface-soft)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--dm-ink-soft)]">
          {steps.map((step, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 rounded-xl border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] p-3"
            >
              <span className="font-display flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--dm-oxblood)] text-xs font-extrabold text-white dark:text-[#0B1120]">
                {i + 1}
              </span>
              <span className="text-[var(--dm-ink)]">{step}</span>
            </li>
          ))}
        </ol>

        <button
          type="button"
          onClick={onClose}
          className="btn mt-5 w-full justify-center whitespace-nowrap"
        >
          {t.modalClose}
        </button>
      </div>
    </div>
  );
}

export function PWAInstallTopbarButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => subscribeLangUpdates(() => setLang(getAppLang())), []);

  if (isInstalled) return null;
  const t = COPY[lang];

  const handleClick = async () => {
    if (isInstallable) {
      const outcome = await install('topbar');
      if (outcome === 'accepted') {
        window.dispatchEvent(new CustomEvent('dm-show-toast', { detail: t.installedToast }));
        return;
      }
    }
    void reportAppDownloadEvent({
      eventType: 'install_started',
      platform: detectDownloadPlatform(),
      source: 'topbar',
      lang,
    });
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="theme-btn whitespace-nowrap"
        title={t.btnFull}
        aria-label={t.btnFull}
      >
        <Download className="h-4 w-4" />
        <span className="hidden sm:inline">{t.btnShort}</span>
      </button>
      <InstallGuideModal
        open={showGuide}
        onClose={() => setShowGuide(false)}
        isIOS={isIOS}
        lang={lang}
      />
    </>
  );
}

export function PWAInstallDrawerButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => subscribeLangUpdates(() => setLang(getAppLang())), []);

  if (isInstalled) return null;
  const t = COPY[lang];

  const handleClick = async () => {
    if (isInstallable) {
      const outcome = await install('drawer');
      if (outcome === 'accepted') {
        window.dispatchEvent(new CustomEvent('dm-show-toast', { detail: t.installedToast }));
        return;
      }
    }
    void reportAppDownloadEvent({
      eventType: 'install_started',
      platform: detectDownloadPlatform(),
      source: 'drawer',
      lang,
    });
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="drawer-contact-item w-full rounded-xl border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] p-3 text-left transition hover:border-[var(--dm-oxblood)]"
      >
        <span
          className="drawer-circle-badge"
          style={{ background: 'linear-gradient(135deg, #1D4ED8 0%, #0284C7 100%)' }}
        >
          <Download className="h-4 w-4 text-white" />
        </span>
        <span className="min-w-0 flex-1">
          <strong className="block text-sm font-extrabold text-[var(--dm-ink)]">
            {t.btnFull}
          </strong>
          <small className="block text-xs text-[var(--dm-ink-soft)]">{t.drawerSub}</small>
        </span>
      </button>
      <InstallGuideModal
        open={showGuide}
        onClose={() => setShowGuide(false)}
        isIOS={isIOS}
        lang={lang}
      />
    </>
  );
}

export function PWAInstallNotification() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const isOnline = useOnlineStatus();
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [visible, setVisible] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [notifPerm, setNotifPerm] = useState<NotificationPermission | 'unsupported'>(() =>
    typeof window !== 'undefined' && 'Notification' in window
      ? Notification.permission
      : 'unsupported',
  );

  useEffect(() => subscribeLangUpdates(() => setLang(getAppLang())), []);

  const triggerReminder = useCallback(
    (currentLang: AppLang) => {
      const copy = COPY[currentLang];
      setVisible(true);
      window.dispatchEvent(
        new CustomEvent('dm-show-toast', {
          detail: `${copy.notifTitle} — ${copy.notifDesc}`,
        }),
      );
      fireBrowserDownloadNotification(copy.notifTitle, copy.notifDesc);
    },
    [],
  );

  useEffect(() => {
    if (isInstalled) {
      setVisible(false);
      return;
    }

    const arrivalTimer = window.setTimeout(() => {
      triggerReminder(getAppLang());
    }, 1200);

    const repeatTimer = window.setInterval(() => {
      triggerReminder(getAppLang());
    }, FIVE_MINUTES_MS);

    return () => {
      window.clearTimeout(arrivalTimer);
      window.clearInterval(repeatTimer);
    };
  }, [isInstalled, triggerReminder]);

  const t = COPY[lang];

  const handleDismiss = () => {
    // Hide for this 5-minute window; the interval will notify again in 5 minutes if not installed.
    setVisible(false);
  };

  const handleEnableBrowserAlerts = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    try {
      const res = await Notification.requestPermission();
      setNotifPerm(res);
      if (res === 'granted') {
        window.dispatchEvent(new CustomEvent('dm-show-toast', { detail: t.notifPushEnabled }));
        fireBrowserDownloadNotification(t.notifTitle, t.notifDesc);
      }
    } catch {
      // Ignore permission errors in embedded frames
    }
  };

  const handleInstall = async () => {
    if (isInstallable) {
      const outcome = await install('banner');
      if (outcome === 'accepted') {
        setVisible(false);
        window.dispatchEvent(new CustomEvent('dm-show-toast', { detail: t.installedToast }));
        return;
      }
    }
    void reportAppDownloadEvent({
      eventType: 'install_started',
      platform: detectDownloadPlatform(),
      source: 'banner',
      lang,
    });
    setShowGuide(true);
  };

  return (
    <>
      {!isOnline && (
        <div className="fixed bottom-16 left-5 z-[85] flex items-center gap-2 rounded-full bg-amber-500 px-3.5 py-2 text-xs font-bold text-white shadow-lg">
          <WifiOff className="h-3.5 w-3.5 animate-pulse" />
          <span>{t.offlineMsg}</span>
        </div>
      )}

      {visible && !isInstalled && (
        <div
          role="region"
          aria-label={t.notifTitle}
          className="fixed bottom-4 left-1/2 z-[75] w-[calc(100vw-24px)] max-w-md -translate-x-1/2 rounded-2xl border border-[var(--dm-gold)]/60 bg-[var(--dm-paper-raised)] p-4 text-[var(--dm-ink)] shadow-[0_18px_45px_rgba(15,23,42,0.18)]"
        >
          <div className="flex items-start gap-3">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-md"
              style={{ background: 'linear-gradient(135deg, #1D4ED8 0%, #0284C7 100%)' }}
            >
              <Smartphone className="h-5 w-5" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-display text-[10px] font-extrabold uppercase tracking-wider text-[var(--dm-oxblood)]">
                    {t.notifBadge}
                  </div>
                  <h4 className="font-display text-sm font-extrabold text-[var(--dm-ink)]">
                    {t.notifTitle}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={handleDismiss}
                  aria-label={t.notifLater}
                  className="-mt-1 -mr-1 rounded-lg p-1 text-[var(--dm-ink-soft)] hover:bg-[var(--dm-surface-soft)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--dm-ink-soft)]">
                {t.notifDesc}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleInstall}
                  className="btn small pill-cta whitespace-nowrap"
                  style={{ padding: '7px 14px', fontSize: '12px' }}
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t.notifDownload}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDismiss}
                  className="btn outline small whitespace-nowrap"
                  style={{ padding: '7px 12px', fontSize: '12px' }}
                >
                  {t.notifLater}
                </button>
                {notifPerm === 'default' && (
                  <button
                    type="button"
                    onClick={() => void handleEnableBrowserAlerts()}
                    className="btn outline small whitespace-nowrap"
                    style={{ padding: '7px 10px', fontSize: '12px' }}
                  >
                    <Bell className="h-3.5 w-3.5" />
                    <span>{t.notifEnablePush}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <InstallGuideModal
        open={showGuide}
        onClose={() => setShowGuide(false)}
        isIOS={isIOS}
        lang={lang}
      />
    </>
  );
}

export function StoreDownloadBadges() {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [guideMode, setGuideMode] = useState<'android' | 'ios' | null>(null);

  useEffect(() => subscribeLangUpdates(() => setLang(getAppLang())), []);

  const t = COPY[lang];

  const handleAndroidClick = async () => {
    if (isInstallable) {
      const outcome = await install('store_badge');
      if (outcome === 'accepted') {
        window.dispatchEvent(new CustomEvent('dm-show-toast', { detail: t.installedToast }));
        return;
      }
    }
    void reportAppDownloadEvent({
      eventType: 'install_started',
      platform: 'android',
      source: 'store_badge',
      lang,
    });
    setGuideMode('android');
  };

  const handleIosClick = () => {
    void reportAppDownloadEvent({
      eventType: 'install_started',
      platform: 'ios',
      source: 'store_badge',
      lang,
    });
    setGuideMode('ios');
  };

  const title =
    lang === 'fr'
      ? 'Application mobile DER Deutschmentor'
      : lang === 'de'
        ? 'DER Deutschmentor Mobil-App'
        : 'DER Deutschmentor Mobile App';
  const subtitle =
    lang === 'fr'
      ? 'Installez l’application sur Android (Google Play / PWA) ou iPhone & iPad (Apple App Store / Safari) pour apprendre A1–C1 hors ligne.'
      : lang === 'de'
        ? 'Installiere die App auf Android (Google Play / PWA) oder iPhone & iPad (Apple App Store / Safari) für Offline-Lernen von A1 bis C1.'
        : 'Install on Android (Google Play / PWA) or iPhone & iPad (Apple App Store / Safari) to study A1–C1 anywhere, even offline.';

  return (
    <section
      aria-labelledby="store-badges-title"
      className="rounded-[16px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-6 shadow-sm"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <div className="eyebrow">
            {lang === 'fr'
              ? 'ANDROID & IOS · HORS LIGNE'
              : lang === 'de'
                ? 'ANDROID & IOS · OFFLINE-BEREIT'
                : 'ANDROID & IOS · OFFLINE READY'}
          </div>
          <h2 id="store-badges-title" className="serif mt-1 text-2xl font-bold text-[var(--dm-ink)]">
            {title}
          </h2>
          <p className="mt-1.5 text-sm text-[var(--dm-ink-soft)]">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleAndroidClick}
            className="inline-flex items-center gap-3 rounded-[12px] border border-[var(--dm-line)] bg-[#0F172A] px-4 py-2.5 text-left text-[#F8FAFC] shadow-sm transition hover:border-[var(--dm-gold)] hover:bg-[#1E293B]"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-[#38BDF8]" fill="currentColor" aria-hidden="true">
              <path d="M3.6 2.3A1.5 1.5 0 0 0 3 3.5v17a1.5 1.5 0 0 0 .6 1.2l.1.1 9.5-9.5v-.6L3.7 2.2l-.1.1zm12.8 12.9l-3.2-3.2v-.1l3.2-3.2.1.1 3.8 2.1c1.1.6 1.1 1.6 0 2.2l-3.8 2.1-.1.1zM16.5 15.3l-3.3-3.3-9.5 9.5c.3.4 1 .4 1.7 0l11.1-6.2zm0-6.6L5.4 2.5C4.7 2.1 4 2.1 3.7 2.5l9.5 9.5 3.3-3.3z" />
            </svg>
            <span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#7DD3FC]">
                {isInstalled
                  ? lang === 'fr'
                    ? 'Installée'
                    : 'Installed'
                  : lang === 'fr'
                    ? 'Disponible pour Android'
                    : lang === 'de'
                      ? 'Für Android'
                      : 'Get it for Android'}
              </span>
              <strong className="font-display block text-sm font-bold leading-tight text-white">
                Google Play · APK / PWA
              </strong>
            </span>
          </button>

          <button
            type="button"
            onClick={handleIosClick}
            className="inline-flex items-center gap-3 rounded-[12px] border border-[var(--dm-line)] bg-[#0F172A] px-4 py-2.5 text-left text-[#F8FAFC] shadow-sm transition hover:border-[var(--dm-gold)] hover:bg-[#1E293B]"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-[#F8FAFC]" fill="currentColor" aria-hidden="true">
              <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
            </svg>
            <span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#7DD3FC]">
                {lang === 'fr'
                  ? 'Disponible sur iPhone & iPad'
                  : lang === 'de'
                    ? 'Für iPhone & iPad'
                    : 'Download on iPhone & iPad'}
              </span>
              <strong className="font-display block text-sm font-bold leading-tight text-white">
                Apple App Store · iOS App
              </strong>
            </span>
          </button>
        </div>
      </div>

      <InstallGuideModal
        open={guideMode !== null}
        onClose={() => setGuideMode(null)}
        isIOS={guideMode === 'ios'}
        lang={lang}
      />
    </section>
  );
}


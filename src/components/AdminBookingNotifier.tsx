import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  type AppDownloadRecord,
  type PremiumBookingRecord,
  acknowledgeAppDownloadFirestore,
  pingPendingBookingsNotified,
  subscribeAllBookingsForAdmin,
  subscribeAppDownloadsForAdmin,
} from '../lib/firestoreSync';
import { type AppLang, getAppLang, subscribeLangUpdates } from '../lib/progressStore';
import { useFirebaseAuthSync } from './AuthPanel';

const FIVE_MINUTES_MS = 5 * 60 * 1000;
const DOWNLOAD_POLL_MS = 25 * 1000;

function playAdminAlertTone(): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.setValueAtTime(880, now + 0.14);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.36);
    window.setTimeout(() => {
      void ctx.close().catch(() => undefined);
    }, 500);
  } catch {
    // Audio playback may be blocked until user interaction
  }
}

export function AdminBookingNotifier() {
  const { user, authReady, isAdmin } = useFirebaseAuthSync();
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const [pendingBookings, setPendingBookings] = useState<PremiumBookingRecord[]>([]);
  const [firestoreDownloads, setFirestoreDownloads] = useState<AppDownloadRecord[]>([]);
  const [serverDownloads, setServerDownloads] = useState<AppDownloadRecord[]>([]);
  const [bannerOpen, setBannerOpen] = useState(false);
  const [downloadBannerOpen, setDownloadBannerOpen] = useState(false);
  const [lastPingLabel, setLastPingLabel] = useState<string>('');
  const seenIdsRef = useRef<Set<string>>(new Set());
  const initializedRef = useRef(false);
  const pendingRef = useRef<PremiumBookingRecord[]>([]);
  const seenDownloadIdsRef = useRef<Set<string>>(new Set());
  const downloadsInitRef = useRef(false);

  useEffect(() => {
    pendingRef.current = pendingBookings;
  }, [pendingBookings]);

  useEffect(() => {
    return subscribeLangUpdates(() => setLang(getAppLang()));
  }, []);

  const unackDownloads = useMemo(() => {
    const merged = new Map<string, AppDownloadRecord>();
    for (const d of serverDownloads) {
      merged.set(d.id, d);
    }
    for (const d of firestoreDownloads) {
      const prev = merged.get(d.id);
      merged.set(d.id, {
        ...d,
        acknowledgedByAdmin: Boolean(d.acknowledgedByAdmin || prev?.acknowledgedByAdmin),
        createdAtMs: d.createdAtMs || prev?.createdAtMs || 0,
      });
    }
    return Array.from(merged.values())
      .filter((d) => !d.acknowledgedByAdmin)
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  }, [firestoreDownloads, serverDownloads]);

  const triggerAdminNotification = useCallback(
    (pending: PremiumBookingRecord[], reason: 'new' | 'interval') => {
      if (pending.length === 0) return;
      const latest = pending[0];
      const msg =
        lang === 'fr'
          ? `${pending.length} réservation(s) Premium en attente · Licence ${latest.licenseCode} (${latest.cefrLevel}) — ${latest.userName}`
          : lang === 'de'
            ? `${pending.length} offene Premium-Buchung(en) · Lizenz ${latest.licenseCode} (${latest.cefrLevel}) — ${latest.userName}`
            : `${pending.length} pending Premium booking(s) · License ${latest.licenseCode} (${latest.cefrLevel}) — ${latest.userName}`;

      setBannerOpen(true);
      setLastPingLabel(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      );
      window.dispatchEvent(new CustomEvent('dm-show-toast', { detail: msg }));
      playAdminAlertTone();

      if (
        typeof window !== 'undefined' &&
        'Notification' in window &&
        Notification.permission === 'granted'
      ) {
        try {
          new Notification(
            reason === 'new'
              ? 'DER Deutschmentor · New Premium Booking'
              : 'DER Deutschmentor · 5-Min Admin Reminder',
            {
              body: msg,
              tag: 'dm-admin-pending-booking',
            },
          );
        } catch {
          // Ignore Notification constructor failures in restricted contexts
        }
      }
    },
    [lang],
  );

  const triggerDownloadNotification = useCallback(
    (downloads: AppDownloadRecord[]) => {
      if (downloads.length === 0) return;
      const latest = downloads[0];
      const who = latest.userEmail
        ? `${latest.userName} (${latest.userEmail})`
        : latest.userName || 'Guest Visitor';
      const actionText =
        latest.eventType === 'pwa_installed'
          ? lang === 'fr'
            ? 'a installé l’application'
            : lang === 'de'
              ? 'hat die App installiert'
              : 'installed the app'
          : lang === 'fr'
            ? 'a lancé le téléchargement'
            : lang === 'de'
              ? 'hat den App-Download gestartet'
              : 'started downloading the app';
      const msg = `${who} ${actionText} (${latest.platform.toUpperCase()})`;

      setDownloadBannerOpen(true);
      window.dispatchEvent(new CustomEvent('dm-show-toast', { detail: msg }));
      playAdminAlertTone();

      if (
        typeof window !== 'undefined' &&
        'Notification' in window &&
        Notification.permission === 'granted'
      ) {
        try {
          new Notification('DER Deutschmentor · App Download Alert', {
            body: msg,
            tag: `dm-admin-app-download-${latest.id}`,
          });
        } catch {
          // Ignore Notification constructor failures in restricted contexts
        }
      }
    },
    [lang],
  );

  // Sync admin nav button badge
  useEffect(() => {
    const baseText = 'Admin';
    const totalAlerts = pendingBookings.length + unackDownloads.length;
    const label = isAdmin && totalAlerts > 0 ? `${baseText} (${totalAlerts})` : baseText;
    ['topAdminBtn', 'drawerAdminBtn', 'navAdminBtn'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.textContent = label;
    });
    window.dispatchEvent(
      new CustomEvent('dm-pending-bookings-count', {
        detail: totalAlerts,
      }),
    );
  }, [isAdmin, pendingBookings.length, unackDownloads.length, lang]);

  // Live Firestore subscription for Admin bookings
  useEffect(() => {
    if (!authReady || !user || !isAdmin) {
      setPendingBookings([]);
      setBannerOpen(false);
      seenIdsRef.current = new Set();
      initializedRef.current = false;
      return;
    }

    const unsub = subscribeAllBookingsForAdmin(user, (all) => {
      const pending = all.filter((b) => b.status === 'pending');
      setPendingBookings(pending);

      if (!initializedRef.current) {
        initializedRef.current = true;
        seenIdsRef.current = new Set(pending.map((b) => b.id));
        if (pending.length > 0) {
          triggerAdminNotification(pending, 'new');
          const overdue = pending.filter(
            (b) => !b.lastNotifiedAtMs || Date.now() - b.lastNotifiedAtMs >= FIVE_MINUTES_MS,
          );
          if (overdue.length > 0) {
            void pingPendingBookingsNotified(user, overdue).catch(() => undefined);
          }
        }
        return;
      }

      const hasNew = pending.some((b) => !seenIdsRef.current.has(b.id));
      seenIdsRef.current = new Set(pending.map((b) => b.id));
      if (hasNew && pending.length > 0) {
        triggerAdminNotification(pending, 'new');
      } else if (pending.length === 0) {
        setBannerOpen(false);
      }
    });

    return () => unsub();
  }, [authReady, user, isAdmin, triggerAdminNotification]);

  // Live Firestore + server polling for App Downloads
  const fetchServerDownloads = useCallback(async () => {
    if (!user || !isAdmin) return;
    try {
      const token = await user.getIdToken();
      const resp = await fetch('/api/admin/app-downloads', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!resp.ok) return;
      const json = (await resp.json()) as { downloads?: AppDownloadRecord[] };
      if (Array.isArray(json.downloads)) {
        setServerDownloads(json.downloads);
      }
    } catch {
      // Non-fatal network error while polling
    }
  }, [user, isAdmin]);

  useEffect(() => {
    if (!authReady || !user || !isAdmin) {
      setFirestoreDownloads([]);
      setServerDownloads([]);
      setDownloadBannerOpen(false);
      seenDownloadIdsRef.current = new Set();
      downloadsInitRef.current = false;
      return;
    }

    const unsubDownloads = subscribeAppDownloadsForAdmin(user, setFirestoreDownloads);
    void fetchServerDownloads();

    const pollTimer = window.setInterval(() => {
      void fetchServerDownloads();
    }, DOWNLOAD_POLL_MS);

    const onAckSync = () => {
      void fetchServerDownloads();
    };
    window.addEventListener('dm-app-downloads-ack', onAckSync);

    return () => {
      unsubDownloads();
      window.clearInterval(pollTimer);
      window.removeEventListener('dm-app-downloads-ack', onAckSync);
    };
  }, [authReady, user, isAdmin, fetchServerDownloads]);

  useEffect(() => {
    if (!isAdmin) return;
    if (unackDownloads.length === 0) {
      setDownloadBannerOpen(false);
      return;
    }

    if (!downloadsInitRef.current) {
      downloadsInitRef.current = true;
      seenDownloadIdsRef.current = new Set(unackDownloads.map((d) => d.id));
      triggerDownloadNotification(unackDownloads);
      return;
    }

    const hasNew = unackDownloads.some((d) => !seenDownloadIdsRef.current.has(d.id));
    seenDownloadIdsRef.current = new Set(unackDownloads.map((d) => d.id));
    if (hasNew) {
      triggerDownloadNotification(unackDownloads);
    }
  }, [isAdmin, unackDownloads, triggerDownloadNotification]);

  // Repeat notification every 5 minutes while pending bookings exist
  const hasPending = pendingBookings.length > 0;
  useEffect(() => {
    if (!isAdmin || !user || !hasPending) return;
    const timer = window.setInterval(() => {
      const current = pendingRef.current;
      if (current.length === 0) return;
      triggerAdminNotification(current, 'interval');
      void pingPendingBookingsNotified(user, current).catch(() => undefined);
    }, FIVE_MINUTES_MS);
    return () => window.clearInterval(timer);
  }, [isAdmin, user, hasPending, triggerAdminNotification]);

  const handleAcknowledgeDownloads = async (items: AppDownloadRecord[]) => {
    if (!user || items.length === 0) return;
    setDownloadBannerOpen(false);
    const ids = items.map((d) => d.id);
    setServerDownloads((prev) =>
      prev.map((d) => (ids.includes(d.id) ? { ...d, acknowledgedByAdmin: true } : d)),
    );
    try {
      const token = await user.getIdToken();
      await fetch('/api/admin/app-downloads/ack', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ids }),
      });
    } catch {
      // Ignore server ack error
    }
    for (const item of items) {
      if (item.userId !== 'guest' && firestoreDownloads.some((f) => f.id === item.id)) {
        void acknowledgeAppDownloadFirestore(user, item.id).catch(() => undefined);
      }
    }
    window.dispatchEvent(new CustomEvent('dm-app-downloads-ack'));
  };

  const showBookings = isAdmin && pendingBookings.length > 0 && bannerOpen;
  const showDownloads = isAdmin && unackDownloads.length > 0 && downloadBannerOpen;

  if (!showBookings && !showDownloads) {
    return null;
  }

  const latestBooking = pendingBookings[0];
  const latestDownload = unackDownloads[0];

  return (
    <div className="fixed bottom-4 right-4 z-50 flex w-[min(92vw,395px)] flex-col gap-2.5">
      {showDownloads && latestDownload && (
        <aside
          role="status"
          aria-live="polite"
          className="rounded-[14px] border-2 border-[#1D4ED8] bg-[var(--dm-paper-raised)] p-4 shadow-[0_20px_45px_rgba(15,23,42,0.22)]"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-display text-[11px] font-extrabold uppercase tracking-[1.2px] text-[#1D4ED8] dark:text-[#60A5FA]">
                {lang === 'fr'
                  ? `TÉLÉCHARGEMENT APPLI · ${unackDownloads.length} NOUVEAU(X)`
                  : lang === 'de'
                    ? `APP-DOWNLOAD · ${unackDownloads.length} NEU`
                    : `APP DOWNLOAD · ${unackDownloads.length} NEW`}
              </div>
              <div className="font-display mt-1 text-sm font-bold text-[var(--dm-ink)]">
                {latestDownload.userName} · {latestDownload.platform.toUpperCase()} (
                {latestDownload.eventType === 'pwa_installed'
                  ? lang === 'fr'
                    ? 'Installée'
                    : lang === 'de'
                      ? 'Installiert'
                      : 'Installed'
                  : lang === 'fr'
                    ? 'Téléchargement lancé'
                    : lang === 'de'
                      ? 'Download gestartet'
                      : 'Started'}
                )
              </div>
              <div className="mt-0.5 text-xs text-[var(--dm-ink-soft)]">
                {latestDownload.userEmail ? `${latestDownload.userEmail} · ` : ''}
                {latestDownload.source}
                {latestDownload.createdAtMs
                  ? ` · ${new Date(latestDownload.createdAtMs).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}`
                  : ''}
              </div>
            </div>
            <button
              type="button"
              onClick={() => void handleAcknowledgeDownloads(unackDownloads)}
              aria-label="Acknowledge app download notifications"
              className="rounded-[6px] border border-[var(--dm-line)] px-2 py-0.5 text-xs font-bold text-[var(--dm-ink-soft)] hover:text-[var(--dm-ink)]"
            >
              ×
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setDownloadBannerOpen(false);
                window.dispatchEvent(new CustomEvent('dm-navigate', { detail: { page: 'admin' } }));
              }}
              className="btn small whitespace-nowrap"
            >
              {lang === 'fr'
                ? 'Voir dans Admin →'
                : lang === 'de'
                  ? 'Im Admin ansehen →'
                  : 'View in Admin →'}
            </button>
            <button
              type="button"
              onClick={() => void handleAcknowledgeDownloads(unackDownloads)}
              className="btn outline small whitespace-nowrap"
            >
              {lang === 'fr' ? 'Marquer vu' : lang === 'de' ? 'Gelesen' : 'Mark seen'}
            </button>
          </div>
        </aside>
      )}

      {showBookings && latestBooking && (
        <aside
          role="status"
          aria-live="polite"
          className="rounded-[14px] border-2 border-[var(--dm-oxblood)] bg-[var(--dm-paper-raised)] p-4 shadow-[0_20px_45px_rgba(28,26,23,0.22)]"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-display text-[11px] font-extrabold uppercase tracking-[1.2px] text-[var(--dm-oxblood)]">
                {lang === 'fr'
                  ? `ALERTE ADMIN · ${pendingBookings.length} EN ATTENTE (RAPPEL 5 MIN)`
                  : lang === 'de'
                    ? `ADMIN-HINWEIS · ${pendingBookings.length} OFFEN (5-MIN-ERINNERUNG)`
                    : `ADMIN ALERT · ${pendingBookings.length} PENDING (5-MIN PING)`}
              </div>
              <div className="font-display mt-1 text-sm font-bold text-[var(--dm-ink)]">
                {latestBooking.userName} · {latestBooking.cefrLevel} (
                {latestBooking.amountFcfa.toLocaleString()} FCFA)
              </div>
              <div className="mt-0.5 text-xs text-[var(--dm-ink-soft)]">
                {lang === 'fr' ? 'Licence :' : lang === 'de' ? 'Lizenz:' : 'License:'}{' '}
                <code className="rounded bg-[var(--dm-surface-soft)] px-1.5 py-0.5 font-mono font-bold text-[var(--dm-ink)]">
                  {latestBooking.licenseCode}
                </code>
                {latestBooking.reminderCount > 0 ? ` · #${latestBooking.reminderCount}` : ''}
                {lastPingLabel ? ` · ${lastPingLabel}` : ''}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setBannerOpen(false)}
              aria-label="Dismiss notification"
              className="rounded-[6px] border border-[var(--dm-line)] px-2 py-0.5 text-xs font-bold text-[var(--dm-ink-soft)] hover:text-[var(--dm-ink)]"
            >
              ×
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setBannerOpen(false);
                window.dispatchEvent(new CustomEvent('dm-navigate', { detail: { page: 'admin' } }));
              }}
              className="btn small whitespace-nowrap"
            >
              {lang === 'fr'
                ? 'Vérifier & Activer la licence →'
                : lang === 'de'
                  ? 'Prüfen & Lizenz aktivieren →'
                  : 'Review & Activate License →'}
            </button>
            {typeof window !== 'undefined' &&
              'Notification' in window &&
              Notification.permission === 'default' && (
                <button
                  type="button"
                  onClick={() => void Notification.requestPermission()}
                  className="btn outline small whitespace-nowrap"
                >
                  {lang === 'fr' ? 'Alertes bureau' : lang === 'de' ? 'Desktop-Alert' : 'Desktop Alerts'}
                </button>
              )}
          </div>
        </aside>
      )}
    </div>
  );
}

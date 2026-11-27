import { registerSW } from 'virtual:pwa-register';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { AppIntroduction } from './components/AppIntroduction.tsx';
import { AdminAssistant } from './components/AdminAssistant.tsx';
import { AdminBookingNotifier } from './components/AdminBookingNotifier.tsx';
import { AdminDashboardPage } from './components/AdminDashboardPage.tsx';
import {
  ProfileAuthCard,
  syncCurrentProgressToCloud,
  syncProfileChangesToCloud,
  syncTopicFlagToCloud,
  TopbarAuthControl,
} from './components/AuthPanel.tsx';
import { DailyGoalReminder } from './components/DailyGoalReminder.tsx';
import { DoualaPaymentSection, DoualaShowcase } from './components/DoualaShowcase.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { ExamsDirectory } from './components/ExamsDirectory.tsx';
import { PremiumB2Course } from './components/PremiumB2Course.tsx';
import {
  PWAInstallDrawerButton,
  PWAInstallNotification,
  PWAInstallTopbarButton,
} from './components/PWAInstallUI.tsx';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal.tsx';
import { SpeakingPartner } from './components/SpeakingPartner.tsx';
import { StudentCertificatesSection } from './components/StudentCertificatesSection.tsx';
import { StructuredLearnShell } from './components/StructuredLearnShell.tsx';
import './index.css';

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
    registerSW({ immediate: true });
  } else {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => {
        for (const registration of registrations) {
          void registration.unregister();
        }
      })
      .catch(() => {});
  }
}
import {
  type AppLang,
  getAppLang,
  recordTodayLessonDelta,
  setAppLang,
} from './lib/progressStore';
import {
  type PlayGermanAudioOptions,
  playGermanAudio,
  stopGermanAudio,
} from './lib/germanAudio';

declare global {
  interface Window {
    __dmProgress?: {
      record: (delta: number) => void;
      setLang: (lang: AppLang) => void;
      getLang: () => AppLang;
      syncTopic: (topicKey: string, learned: boolean) => void;
      saveProfile: (displayName: string, goal: string) => void;
    };
    __dmPlayGermanAudio?: (text: string, options?: PlayGermanAudioOptions) => Promise<void>;
    __dmStopGermanAudio?: () => void;
  }
}

window.__dmPlayGermanAudio = (text: string, options?: PlayGermanAudioOptions) =>
  playGermanAudio(text, options);
window.__dmStopGermanAudio = () => stopGermanAudio();

window.__dmProgress = {
  record: (delta: number) => {
    recordTodayLessonDelta(delta);
    void syncCurrentProgressToCloud();
  },
  setLang: (lang: AppLang) => {
    setAppLang(lang);
  },
  getLang: () => getAppLang(),
  syncTopic: (topicKey: string, learned: boolean) => {
    void syncTopicFlagToCloud(topicKey, learned);
  },
  saveProfile: (displayName: string, goal: string) => {
    void syncProfileChangesToCloud(displayName, goal, getAppLang());
  },
};

const appIntroMount = document.getElementById('app-intro-root');
if (appIntroMount) {
  createRoot(appIntroMount).render(
    <ErrorBoundary>
      <AppIntroduction />
    </ErrorBoundary>,
  );
}

const reminderMount = document.getElementById('daily-reminder-root');
if (reminderMount) {
  createRoot(reminderMount).render(
    <ErrorBoundary>
      <DailyGoalReminder />
    </ErrorBoundary>,
  );
}

const weeklyMount =
  document.getElementById('weekly-progress-root') ??
  document.getElementById('root');

if (weeklyMount) {
  createRoot(weeklyMount).render(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>,
  );
}

const studentCertificatesMount = document.getElementById('student-certificates-root');
if (studentCertificatesMount) {
  createRoot(studentCertificatesMount).render(
    <ErrorBoundary>
      <StudentCertificatesSection />
    </ErrorBoundary>,
  );
}

const topbarAuthMount = document.getElementById('auth-topbar-root');
if (topbarAuthMount) {
  createRoot(topbarAuthMount).render(
    <ErrorBoundary>
      <TopbarAuthControl />
    </ErrorBoundary>,
  );
}

const profileAuthMount = document.getElementById('auth-profile-root');
if (profileAuthMount) {
  createRoot(profileAuthMount).render(
    <ErrorBoundary>
      <ProfileAuthCard />
    </ErrorBoundary>,
  );
}

const speakingPartnerMount = document.getElementById('speaking-partner-root');
if (speakingPartnerMount) {
  createRoot(speakingPartnerMount).render(
    <ErrorBoundary>
      <SpeakingPartner />
    </ErrorBoundary>,
  );
}

const learnStructureMount = document.getElementById('learn-structure-root');
if (learnStructureMount) {
  createRoot(learnStructureMount).render(
    <ErrorBoundary>
      <StructuredLearnShell />
    </ErrorBoundary>,
  );
}

const adminAssistantMount = document.getElementById('admin-assistant-root');
if (adminAssistantMount) {
  createRoot(adminAssistantMount).render(
    <ErrorBoundary>
      <AdminAssistant />
    </ErrorBoundary>,
  );
}

const adminDashboardMount = document.getElementById('admin-dashboard-root');
if (adminDashboardMount) {
  createRoot(adminDashboardMount).render(
    <ErrorBoundary>
      <AdminDashboardPage />
    </ErrorBoundary>,
  );
}

const premiumB2Mount = document.getElementById('premium-b2-root');
if (premiumB2Mount) {
  createRoot(premiumB2Mount).render(
    <ErrorBoundary>
      <PremiumB2Course />
    </ErrorBoundary>,
  );
}

const examsDirectoryMount = document.getElementById('exams-directory-root');
if (examsDirectoryMount) {
  createRoot(examsDirectoryMount).render(
    <ErrorBoundary>
      <ExamsDirectory />
    </ErrorBoundary>,
  );
}

const doualaStudioMount = document.getElementById('douala-studio-root');
if (doualaStudioMount) {
  createRoot(doualaStudioMount).render(
    <ErrorBoundary>
      <DoualaShowcase />
    </ErrorBoundary>,
  );
}

const doualaPaymentMount = document.getElementById('douala-payment-root');
if (doualaPaymentMount) {
  createRoot(doualaPaymentMount).render(
    <ErrorBoundary>
      <DoualaPaymentSection />
    </ErrorBoundary>,
  );
}

const pwaTopbarMount = document.getElementById('pwa-topbar-root');
if (pwaTopbarMount) {
  createRoot(pwaTopbarMount).render(
    <ErrorBoundary>
      <PWAInstallTopbarButton />
    </ErrorBoundary>,
  );
}

const pwaDrawerMount = document.getElementById('pwa-drawer-root');
if (pwaDrawerMount) {
  createRoot(pwaDrawerMount).render(
    <ErrorBoundary>
      <PWAInstallDrawerButton />
    </ErrorBoundary>,
  );
}

const pwaNotificationMount = document.getElementById('pwa-notification-root');
if (pwaNotificationMount) {
  createRoot(pwaNotificationMount).render(
    <ErrorBoundary>
      <PWAInstallNotification />
    </ErrorBoundary>,
  );
}

const adminNotifierMount = document.getElementById('admin-notifier-root');
if (adminNotifierMount) {
  createRoot(adminNotifierMount).render(
    <ErrorBoundary>
      <AdminBookingNotifier />
    </ErrorBoundary>,
  );
}

const privacyPolicyMount = document.getElementById('privacy-policy-root');
if (privacyPolicyMount) {
  createRoot(privacyPolicyMount).render(
    <ErrorBoundary>
      <PrivacyPolicyModal />
    </ErrorBoundary>,
  );
}

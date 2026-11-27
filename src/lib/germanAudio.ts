import { useCallback, useEffect, useState } from 'react';
import { type PremiumLevelCode as CefrLevel } from '../data/premiumTypes';

export type GermanAudioStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

export interface GermanAudioSnapshot {
  activeKey: string | null;
  activeText: string;
  status: GermanAudioStatus;
  speakers: 1 | 2;
  rate: number;
  errorMessage: string;
}

export interface PlayGermanAudioOptions {
  level?: CefrLevel;
  rate?: number;
  mode?: 'listening' | 'vocab';
  buttonEl?: HTMLElement | null;
}

const NON_SPEAKER_PREFIXES = new Set([
  'achtung',
  'hinweis',
  'beispiel',
  'info',
  'notiz',
  'aufgabe',
  'frage',
  'antwort',
  'thema',
  'zeit',
  'ort',
  'datum',
  'preis',
  'telefon',
  'tel',
  'nummer',
  'notfall',
  'gleis',
  'uhrzeit',
  'teil',
  'modul',
]);

export function hasDialogueSpeakers(rawText: string): boolean {
  const clean = rawText.replace(/\r\n/g, '\n').trim();
  if (!clean) return false;
  const regex =
    /(?:^|(?<=[.!?\n]\s*))([A-ZÄÖÜ][a-zäöüßA-ZÄÖÜ0-9_-]{0,18}(?:\s+[A-ZÄÖÜ0-9][a-zäöüßA-ZÄÖÜ0-9_-]{0,14})?):\s+/g;
  const speakers = new Set<string>();
  let matchCount = 0;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(clean)) !== null) {
    const candidate = m[1].trim();
    if (NON_SPEAKER_PREFIXES.has(candidate.toLowerCase())) continue;
    matchCount++;
    speakers.add(candidate);
  }
  return matchCount >= 2 && speakers.size >= 2;
}

function buildClipKey(text: string, level: CefrLevel, mode: 'listening' | 'vocab'): string {
  return `${level}:${mode}:${text.replace(/\s+/g, ' ').trim()}`;
}

interface CachedAudioEntry {
  objectUrl: string;
  speakers: 1 | 2;
}

const blobCache = new Map<string, CachedAudioEntry>();
const pendingFetchMap = new Map<string, Promise<CachedAudioEntry>>();
const subscribers = new Set<(snap: GermanAudioSnapshot) => void>();

let currentAudio: HTMLAudioElement | null = null;
let currentFetchSeq = 0;
let activeButtonRef: HTMLElement | null = null;

let currentSnapshot: GermanAudioSnapshot = {
  activeKey: null,
  activeText: '',
  status: 'idle',
  speakers: 1,
  rate: 1,
  errorMessage: '',
};

function isSafeVanillaButton(el: HTMLElement | null): el is HTMLElement {
  if (!el || !el.isConnected) return false;
  if (el.closest('[id$="-root"], #root')) return false;
  return true;
}

function clearActiveButtonIndicator() {
  if (!activeButtonRef) return;
  if (isSafeVanillaButton(activeButtonRef)) {
    activeButtonRef.classList.remove('dm-audio-loading', 'dm-audio-playing');
    if (activeButtonRef.dataset.dmOrigLabel) {
      activeButtonRef.innerHTML = activeButtonRef.dataset.dmOrigLabel;
      delete activeButtonRef.dataset.dmOrigLabel;
    }
  }
  activeButtonRef = null;
}

function updateActiveButtonIndicator(status: GermanAudioStatus) {
  if (!activeButtonRef) return;
  if (!isSafeVanillaButton(activeButtonRef)) {
    activeButtonRef = null;
    return;
  }
  if (status === 'loading') {
    if (!activeButtonRef.dataset.dmOrigLabel) {
      activeButtonRef.dataset.dmOrigLabel = activeButtonRef.innerHTML;
    }
    activeButtonRef.classList.add('dm-audio-loading');
    activeButtonRef.classList.remove('dm-audio-playing');
    activeButtonRef.textContent = '…';
  } else if (status === 'playing') {
    activeButtonRef.classList.remove('dm-audio-loading');
    activeButtonRef.classList.add('dm-audio-playing');
    if (activeButtonRef.dataset.dmOrigLabel) {
      activeButtonRef.innerHTML = activeButtonRef.dataset.dmOrigLabel;
    }
  } else {
    clearActiveButtonIndicator();
  }
}

function emitSnapshot(next: Partial<GermanAudioSnapshot>) {
  currentSnapshot = { ...currentSnapshot, ...next };
  updateActiveButtonIndicator(currentSnapshot.status);
  const snapCopy = { ...currentSnapshot };
  subscribers.forEach((cb) => cb(snapCopy));
}

function fallbackSpeechSynthesis(text: string, rate: number) {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'de-DE';
    utter.rate = Math.max(0.65, Math.min(1.2, rate));
    utter.onend = () => {
      emitSnapshot({ status: 'idle', activeKey: null, activeText: '' });
    };
    utter.onerror = () => {
      emitSnapshot({ status: 'idle', activeKey: null, activeText: '' });
    };
    emitSnapshot({ status: 'playing', errorMessage: '' });
    window.speechSynthesis.speak(utter);
  } catch {
    emitSnapshot({ status: 'idle', activeKey: null, activeText: '' });
  }
}

export function stopGermanAudio(): void {
  currentFetchSeq++;
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      // Ignore audio element teardown errors
    }
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speechSynthesis cancel errors
    }
  }
  clearActiveButtonIndicator();
  emitSnapshot({
    activeKey: null,
    activeText: '',
    status: 'idle',
    errorMessage: '',
  });
}

async function fetchOrGetCachedClip(
  cleanText: string,
  level: CefrLevel,
  mode: 'listening' | 'vocab',
): Promise<CachedAudioEntry> {
  const key = buildClipKey(cleanText, level, mode);
  const existing = blobCache.get(key);
  if (existing) return existing;

  let inflight = pendingFetchMap.get(key);
  if (!inflight) {
    inflight = (async () => {
      const resp = await fetch('/api/tts/listening', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: cleanText, level, mode }),
      });
      if (!resp.ok) {
        let errText = `Audio request failed (${resp.status})`;
        try {
          const errJson = (await resp.json()) as { error?: string };
          if (errJson.error) errText = errJson.error;
        } catch {
          // Ignore JSON parse failure
        }
        throw new Error(errText);
      }
      const speakersHeader = resp.headers.get('X-TTS-Speakers');
      const speakers: 1 | 2 = speakersHeader === '2' ? 2 : 1;
      const wavBlob = await resp.blob();
      const objectUrl = URL.createObjectURL(wavBlob);
      const entry: CachedAudioEntry = { objectUrl, speakers };
      blobCache.set(key, entry);
      return entry;
    })();
    pendingFetchMap.set(key, inflight);
  }

  try {
    return await inflight;
  } finally {
    pendingFetchMap.delete(key);
  }
}

export async function playGermanAudio(
  rawText: string,
  options: PlayGermanAudioOptions = {},
): Promise<void> {
  const cleanText = rawText.replace(/\s+/g, ' ').trim();
  if (!cleanText) return;

  const level: CefrLevel = options.level ?? 'A1';
  const rate = options.rate ?? 1;
  const inferredMode: 'listening' | 'vocab' =
    options.mode ?? (cleanText.length < 48 && !hasDialogueSpeakers(cleanText) ? 'vocab' : 'listening');
  const key = buildClipKey(cleanText, level, inferredMode);

  // Toggle pause/resume if clicking the exact same track & speed
  if (currentSnapshot.activeKey === key && currentAudio && Math.abs(currentSnapshot.rate - rate) < 0.04) {
    if (currentSnapshot.status === 'playing') {
      currentAudio.pause();
      emitSnapshot({ status: 'paused' });
      return;
    }
    if (currentSnapshot.status === 'paused') {
      try {
        await currentAudio.play();
        emitSnapshot({ status: 'playing' });
      } catch {
        stopGermanAudio();
      }
      return;
    }
  }

  stopGermanAudio();
  const mySeq = ++currentFetchSeq;

  if (options.buttonEl) {
    activeButtonRef = options.buttonEl;
  }

  const predictedSpeakers: 1 | 2 = hasDialogueSpeakers(cleanText) ? 2 : 1;
  emitSnapshot({
    activeKey: key,
    activeText: cleanText,
    status: 'loading',
    speakers: predictedSpeakers,
    rate,
    errorMessage: '',
  });

  try {
    const entry = await fetchOrGetCachedClip(cleanText, level, inferredMode);
    if (mySeq !== currentFetchSeq) return;

    const audio = new Audio(entry.objectUrl);
    audio.playbackRate = Math.max(0.65, Math.min(1.25, rate));
    currentAudio = audio;

    audio.onended = () => {
      if (mySeq !== currentFetchSeq) return;
      currentAudio = null;
      clearActiveButtonIndicator();
      emitSnapshot({
        activeKey: null,
        activeText: '',
        status: 'idle',
      });
    };

    audio.onerror = () => {
      if (mySeq !== currentFetchSeq) return;
      currentAudio = null;
      fallbackSpeechSynthesis(cleanText, rate);
    };

    emitSnapshot({
      status: 'playing',
      speakers: entry.speakers,
      rate,
      errorMessage: '',
    });
    await audio.play();
  } catch (err) {
    if (mySeq !== currentFetchSeq) return;
    const msg = err instanceof Error ? err.message : 'Unable to load studio audio.';
    emitSnapshot({ errorMessage: msg });
    fallbackSpeechSynthesis(cleanText, rate);
  }
}

export function isClipActive(
  snap: GermanAudioSnapshot,
  text: string,
  level: CefrLevel = 'A1',
  mode?: 'listening' | 'vocab',
): boolean {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean || !snap.activeKey) return false;
  const resolvedMode =
    mode ?? (clean.length < 48 && !hasDialogueSpeakers(clean) ? 'vocab' : 'listening');
  return snap.activeKey === buildClipKey(clean, level, resolvedMode);
}

export function useGermanAudioState() {
  const [snapshot, setSnapshot] = useState<GermanAudioSnapshot>(() => currentSnapshot);

  useEffect(() => {
    setSnapshot(currentSnapshot);
    subscribers.add(setSnapshot);
    return () => {
      subscribers.delete(setSnapshot);
    };
  }, []);

  const play = useCallback((text: string, options?: PlayGermanAudioOptions) => {
    void playGermanAudio(text, options);
  }, []);

  const stop = useCallback(() => {
    stopGermanAudio();
  }, []);

  return {
    audioState: snapshot,
    playAudio: play,
    stopAudio: stop,
  };
}

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  base64Pcm24ToAudioBuffer,
  computeRmsLevel,
  downsampleFloat32ToInt16Base64,
} from '../lib/liveAudio';
import {
  type AppLang,
  getAppLang,
  subscribeLangUpdates,
} from '../lib/progressStore';

export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type SpeakingMode = 'live' | 'text';
export type LiveVoiceName = 'Zephyr' | 'Kore' | 'Puck' | 'Fenrir' | 'Charon';
export type LiveStatus = 'idle' | 'connecting' | 'listening' | 'speaking' | 'error';

const LIVE_VOICES: Array<{ id: LiveVoiceName; label: string }> = [
  { id: 'Zephyr', label: 'Zephyr' },
  { id: 'Kore', label: 'Kore' },
  { id: 'Puck', label: 'Puck' },
  { id: 'Fenrir', label: 'Fenrir' },
  { id: 'Charon', label: 'Charon' },
];

interface ScenarioItem {
  id: string;
  titleDe: string;
  subtitle: Record<AppLang, string>;
}

const SCENARIOS_BY_LEVEL: Record<CefrLevel, ScenarioItem[]> = {
  A1: [
    {
      id: 'a1-intro',
      titleDe: 'Sich vorstellen',
      subtitle: {
        en: 'Name, origin, languages & hobbies',
        fr: 'Nom, origine, langues & loisirs',
        de: 'Name, Herkunft, Sprachen & Hobbys',
      },
    },
    {
      id: 'a1-cafe',
      titleDe: 'Im Café bestellen',
      subtitle: {
        en: 'Order coffee, cake & ask the price',
        fr: 'Commander café, gâteau & demander le prix',
        de: 'Kaffee, Kuchen bestellen & nach dem Preis fragen',
      },
    },
    {
      id: 'a1-way',
      titleDe: 'Nach dem Weg fragen',
      subtitle: {
        en: 'Find the train station or supermarket',
        fr: 'Trouver la gare ou le supermarché',
        de: 'Bahnhof oder Supermarkt finden',
      },
    },
    {
      id: 'a1-free',
      titleDe: 'Freies Gespräch (A1)',
      subtitle: {
        en: 'Simple everyday small talk',
        fr: 'Discussion simple du quotidien',
        de: 'Einfaches Alltagsgespräch',
      },
    },
  ],
  A2: [
    {
      id: 'a2-doctor',
      titleDe: 'Termin beim Arzt',
      subtitle: {
        en: 'Book an appointment & describe symptoms',
        fr: 'Prendre rendez-vous & décrire des symptômes',
        de: 'Termin vereinbaren & Beschwerden nennen',
      },
    },
    {
      id: 'a2-flat',
      titleDe: 'Wohnung ansehen',
      subtitle: {
        en: 'Ask about rent, rooms & balcony',
        fr: 'Demander le loyer, les pièces & le balcon',
        de: 'Nach Miete, Zimmern & Balkon fragen',
      },
    },
    {
      id: 'a2-weekend',
      titleDe: 'Pläne fürs Wochenende',
      subtitle: {
        en: 'Invite a friend & arrange a time',
        fr: 'Inviter un ami & fixer une heure',
        de: 'Freunde einladen & Treffpunkt abmachen',
      },
    },
    {
      id: 'a2-free',
      titleDe: 'Freies Gespräch (A2)',
      subtitle: {
        en: 'Daily routines, past events & plans',
        fr: 'Habitudes, passé récent & projets',
        de: 'Alltag, Vergangenheit & Pläne',
      },
    },
  ],
  B1: [
    {
      id: 'b1-interview',
      titleDe: 'Vorstellungsgespräch',
      subtitle: {
        en: 'Experience, strengths & motivation',
        fr: 'Expérience, points forts & motivation',
        de: 'Erfahrung, Stärken & Motivation',
      },
    },
    {
      id: 'b1-complaint',
      titleDe: 'Beschwerde im Restaurant / Shop',
      subtitle: {
        en: 'Politely explain a problem & ask for a solution',
        fr: 'Expliquer un problème poliment & demander une solution',
        de: 'Höflich reklamieren & eine Lösung finden',
      },
    },
    {
      id: 'b1-opinion',
      titleDe: 'Meinung äußern: Homeoffice',
      subtitle: {
        en: 'Compare pros, cons & personal reasons',
        fr: 'Comparer avantages, inconvénients & raisons',
        de: 'Vor- und Nachteile abwägen',
      },
    },
    {
      id: 'b1-free',
      titleDe: 'Freies Gespräch (B1)',
      subtitle: {
        en: 'Connected conversation with reasons',
        fr: 'Conversation structurée avec justifications',
        de: 'Zusammenhängendes Gespräch',
      },
    },
  ],
  B2: [
    {
      id: 'b2-ai',
      titleDe: 'Pro & Contra: Digitalisierung & KI',
      subtitle: {
        en: 'Structured debate with arguments & examples',
        fr: 'Débat structuré avec arguments & exemples',
        de: 'Strukturierte Diskussion mit Argumenten',
      },
    },
    {
      id: 'b2-team',
      titleDe: 'Projektbesprechung im Team',
      subtitle: {
        en: 'Negotiate deadlines, roles & compromises',
        fr: 'Négocier délais, rôles & compromis',
        de: 'Fristen, Aufgaben & Kompromisse abstimmen',
      },
    },
    {
      id: 'b2-city',
      titleDe: 'Stadtleben vs. Landleben',
      subtitle: {
        en: 'Discuss housing, mobility & quality of life',
        fr: 'Discuter logement, mobilité & qualité de vie',
        de: 'Wohnen, Mobilität & Lebensqualität diskutieren',
      },
    },
    {
      id: 'b2-free',
      titleDe: 'Freies Gespräch (B2)',
      subtitle: {
        en: 'Fluent upper-intermediate discussion',
        fr: 'Discussion fluide niveau B2',
        de: 'Flüssiges Gespräch auf B2-Niveau',
      },
    },
  ],
  C1: [
    {
      id: 'c1-academic',
      titleDe: 'Fachgespräch: Arbeitswelt der Zukunft',
      subtitle: {
        en: 'Nuanced analysis & precise academic register',
        fr: 'Analyse nuancée & registre soutenu',
        de: 'Differenzierte Analyse im Fachregister',
      },
    },
    {
      id: 'c1-negotiation',
      titleDe: 'Verhandlung mit der Geschäftsleitung',
      subtitle: {
        en: 'Diplomatic persuasion & strategic counterarguments',
        fr: 'Persuasion diplomatique & contre-arguments',
        de: 'Diplomatische Argumentation & Verhandlung',
      },
    },
    {
      id: 'c1-culture',
      titleDe: 'Kultur, Medien & Gesellschaft',
      subtitle: {
        en: 'Abstract concepts, idioms & subtle tone',
        fr: 'Concepts abstraits, expressions idiomatiques & nuances',
        de: 'Abstrakte Themen, Redewendungen & Nuancen',
      },
    },
    {
      id: 'c1-free',
      titleDe: 'Freies Gespräch (C1)',
      subtitle: {
        en: 'Spontaneous, sophisticated German dialogue',
        fr: 'Dialogue spontané et nuancé niveau C1',
        de: 'Spontanes Gespräch auf C1-Niveau',
      },
    },
  ],
};

interface PartnerStrings {
  eyebrow: string;
  title: string;
  subtitle: string;
  modeLive: string;
  modeText: string;
  voiceLabel: string;
  liveStartBtn: string;
  liveStopBtn: string;
  liveConnecting: string;
  liveListening: string;
  liveSpeaking: string;
  liveMutedBadge: string;
  muteBtn: string;
  unmuteBtn: string;
  liveEmptyHint: string;
  liveInputPlaceholder: string;
  liveMicDenied: string;
  scenarioLabel: string;
  customTopicLabel: string;
  customTopicPlaceholder: string;
  startBtn: string;
  restartBtn: string;
  autoSpeakLabel: string;
  autoSendLabel: string;
  handsFreeLabel: string;
  stopAudioBtn: string;
  slowSpeed: string;
  normalSpeed: string;
  micStart: string;
  micStop: string;
  micUnsupported: string;
  micListening: string;
  inputPlaceholder: string;
  sendBtn: string;
  sending: string;
  showTranslation: string;
  hideTranslation: string;
  mentorTip: string;
  betterGerman: string;
  replyIdeas: string;
  emptyHint: string;
  youLabel: string;
  partnerLabel: string;
  turnsBadge: (n: number) => string;
  sessionLogged: string;
  fastBadge: string;
}

const PARTNER_I18N: Record<AppLang, PartnerStrings> = {
  en: {
    eyebrow: 'REAL-TIME VOICE PARTNER · INSTANT AUDIO',
    title: 'Gesprächspartner beim Sprechen',
    subtitle: 'Talk live in real time with instant German audio, or switch to quick text & grammar tips.',
    modeLive: 'Live Voice',
    modeText: 'Text & Tips',
    voiceLabel: 'Voice',
    liveStartBtn: 'Start Live Voice',
    liveStopBtn: 'End Live Call',
    liveConnecting: 'Connecting live voice…',
    liveListening: 'Live — speak German anytime (interrupt anytime)',
    liveSpeaking: 'Partner speaking…',
    liveMutedBadge: 'Mic muted',
    muteBtn: 'Mute mic',
    unmuteBtn: 'Unmute mic',
    liveEmptyHint: 'Pick a topic above and click "Start Live Voice" to talk naturally in real time.',
    liveInputPlaceholder: 'Optional: type a German message during the live call…',
    liveMicDenied: 'Microphone permission was denied or unavailable. Check browser permissions or use Text & Tips mode.',
    scenarioLabel: 'Quick conversation topics',
    customTopicLabel: 'Or type your own topic:',
    customTopicPlaceholder: 'e.g. Einkaufen auf dem Markt, Bewerbung, Reisen…',
    startBtn: 'Start conversation',
    restartBtn: 'New conversation',
    autoSpeakLabel: 'Auto-speak',
    autoSendLabel: 'Auto-send voice',
    handsFreeLabel: 'Fluid voice loop',
    stopAudioBtn: 'Stop audio',
    slowSpeed: '0.8× Slow',
    normalSpeed: '1.0× Natural',
    micStart: 'Speak',
    micStop: 'Stop mic',
    micUnsupported: 'Voice input is unavailable in this browser — type your German response below.',
    micListening: 'Listening in German… speak naturally (auto-sends on pause)',
    inputPlaceholder: 'Speak via mic or type in German…',
    sendBtn: 'Send',
    sending: 'Replying…',
    showTranslation: 'Show meaning',
    hideTranslation: 'Hide meaning',
    mentorTip: 'Mentor tip',
    betterGerman: 'Natural phrasing:',
    replyIdeas: 'Quick reply ideas (click to send):',
    emptyHint: 'Choose a topic or type your own above, then click "Start conversation" or say your first German sentence.',
    youLabel: 'You',
    partnerLabel: 'Gesprächspartner',
    turnsBadge: (n) => `${n} spoken ${n === 1 ? 'turn' : 'turns'}`,
    sessionLogged: '✓ Speaking session logged',
    fastBadge: 'Real-Time Live',
  },
  fr: {
    eyebrow: 'PARTENAIRE VOCAL EN DIRECT · AUDIO INSTANTANÉ',
    title: 'Gesprächspartner beim Sprechen',
    subtitle: 'Parlez en direct avec réponse vocale instantanée, ou passez au mode texte avec conseils grammaticaux.',
    modeLive: 'Voix en direct',
    modeText: 'Texte & Conseils',
    voiceLabel: 'Voix',
    liveStartBtn: 'Démarrer la voix en direct',
    liveStopBtn: 'Terminer l’appel',
    liveConnecting: 'Connexion vocale en cours…',
    liveListening: 'En direct — parlez allemand naturellement (interruption possible)',
    liveSpeaking: 'Le partenaire parle…',
    liveMutedBadge: 'Micro coupé',
    muteBtn: 'Couper micro',
    unmuteBtn: 'Activer micro',
    liveEmptyHint: 'Choisissez un sujet ci-dessus puis cliquez sur « Démarrer la voix en direct » pour parler en temps réel.',
    liveInputPlaceholder: 'Optionnel : écrire une phrase en allemand pendant l’appel…',
    liveMicDenied: 'Accès au microphone refusé ou indisponible. Autorisez le micro ou passez en mode Texte & Conseils.',
    scenarioLabel: 'Sujets rapides',
    customTopicLabel: 'Ou entrez votre propre sujet :',
    customTopicPlaceholder: 'ex. Faire les courses, entretien d’embauche, voyage…',
    startBtn: 'Démarrer la discussion',
    restartBtn: 'Nouvelle discussion',
    autoSpeakLabel: 'Lecture auto',
    autoSendLabel: 'Envoi vocal auto',
    handsFreeLabel: 'Boucle fluide',
    stopAudioBtn: 'Couper audio',
    slowSpeed: '0,8× Lent',
    normalSpeed: '1,0× Naturel',
    micStart: 'Parler',
    micStop: 'Arrêter',
    micUnsupported: 'La saisie vocale n’est pas disponible sur ce navigateur — écrivez votre réponse ci-dessous.',
    micListening: 'Écoute en allemand… parlez naturellement (envoi auto)',
    inputPlaceholder: 'Parlez au micro ou écrivez en allemand…',
    sendBtn: 'Envoyer',
    sending: 'Réponse…',
    showTranslation: 'Voir la traduction',
    hideTranslation: 'Masquer',
    mentorTip: 'Conseil du mentor',
    betterGerman: 'Formulation naturelle :',
    replyIdeas: 'Idées rapides (cliquez pour envoyer) :',
    emptyHint: 'Choisissez un sujet ou saisissez le vôtre ci-dessus, puis cliquez sur « Démarrer la discussion ».',
    youLabel: 'Vous',
    partnerLabel: 'Gesprächspartner',
    turnsBadge: (n) => `${n} ${n === 1 ? 'échange' : 'échanges'}`,
    sessionLogged: '✓ Session orale enregistrée',
    fastBadge: 'Temps réel',
  },
  de: {
    eyebrow: 'ECHTZEIT-SPRACHPARTNER · SOFORT-AUDIO',
    title: 'Gesprächspartner beim Sprechen',
    subtitle: 'Sprich live in Echtzeit mit sofortiger deutscher Sprachausgabe oder nutze den Textmodus mit Korrekturen.',
    modeLive: 'Live-Sprache',
    modeText: 'Text & Tipps',
    voiceLabel: 'Stimme',
    liveStartBtn: 'Live-Gespräch starten',
    liveStopBtn: 'Gespräch beenden',
    liveConnecting: 'Verbinde Live-Audio…',
    liveListening: 'Live — sprich jederzeit auf Deutsch',
    liveSpeaking: 'Partner spricht…',
    liveMutedBadge: 'Mikro stumm',
    muteBtn: 'Stummschalten',
    unmuteBtn: 'Mikro an',
    liveEmptyHint: 'Wähle ein Thema oben und klicke auf „Live-Gespräch starten“, um direkt in Echtzeit zu sprechen.',
    liveInputPlaceholder: 'Optional: während des Live-Gesprächs auf Deutsch schreiben…',
    liveMicDenied: 'Mikrofonzugriff verweigert oder nicht verfügbar. Bitte Berechtigung prüfen oder Text & Tipps nutzen.',
    scenarioLabel: 'Schnellthemen',
    customTopicLabel: 'Oder eigenes Thema eingeben:',
    customTopicPlaceholder: 'z. B. Im Supermarkt, Bewerbung, Urlaub…',
    startBtn: 'Gespräch starten',
    restartBtn: 'Neu starten',
    autoSpeakLabel: 'Auto-Vorlesen',
    autoSendLabel: 'Auto-Senden (Mikro)',
    handsFreeLabel: 'Flüssiger Modus',
    stopAudioBtn: 'Audio stoppen',
    slowSpeed: '0,8× Langsam',
    normalSpeed: '1,0× Natürlich',
    micStart: 'Sprechen',
    micStop: 'Stopp',
    micUnsupported: 'Spracheingabe wird in diesem Browser nicht unterstützt — tippe deine Antwort unten ein.',
    micListening: 'Höre zu (Deutsch)… sprich jetzt (sendet automatisch)',
    inputPlaceholder: 'Per Mikrofon sprechen oder auf Deutsch schreiben…',
    sendBtn: 'Senden',
    sending: 'Antwortet…',
    showTranslation: 'Bedeutung zeigen',
    hideTranslation: 'Ausblenden',
    mentorTip: 'Mentor-Tipp',
    betterGerman: 'Natürlicher:',
    replyIdeas: 'Schnellantworten (zum Senden klicken):',
    emptyHint: 'Wähle ein Thema oder tippe ein eigenes Thema ein und klicke auf „Gespräch starten“.',
    youLabel: 'Du',
    partnerLabel: 'Gesprächspartner',
    turnsBadge: (n) => `${n} ${n === 1 ? 'Beitrag' : 'Beiträge'}`,
    sessionLogged: '✓ Sprechübung gezählt',
    fastBadge: 'Echtzeit-Live',
  },
};

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  translation?: string;
  correction?: string;
  improvedGerman?: string;
  suggestedResponses?: string[];
  latencyMs?: number;
  streaming?: boolean;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionInstanceLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructorLike = new () => SpeechRecognitionInstanceLike;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructorLike | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructorLike;
    webkitSpeechRecognition?: SpeechRecognitionConstructorLike;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

function pickGermanVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  const deVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('de'));
  if (deVoices.length === 0) return null;
  return (
    deVoices.find((v) => /google|natural|neural|katja|conrad|anna|petra|yannick/i.test(v.name)) ||
    deVoices.find((v) => v.lang.toLowerCase() === 'de-de') ||
    deVoices[0]
  );
}

export function SpeakingPartner() {
  const [lang, setLang] = useState<AppLang>(() => getAppLang());
  const initialLvState =
    typeof window !== 'undefined'
      ? (window as unknown as { __dmLevelState?: { level?: string; skill?: string } })
          .__dmLevelState
      : undefined;
  const initialLevel: CefrLevel =
    initialLvState?.level && ['A1', 'A2', 'B1', 'B2', 'C1'].includes(initialLvState.level)
      ? (initialLvState.level as CefrLevel)
      : 'A1';

  const [level, setLevel] = useState<CefrLevel>(initialLevel);
  const [isVisibleTab, setIsVisibleTab] = useState(
    initialLvState?.skill === 'Sprechen',
  );
  const [mode, setMode] = useState<SpeakingMode>('live');
  const [voiceName, setVoiceName] = useState<LiveVoiceName>('Zephyr');
  const [liveStatus, setLiveStatus] = useState<LiveStatus>('idle');
  const [isMuted, setIsMuted] = useState(false);

  const [scenarioId, setScenarioId] = useState<string>(
    SCENARIOS_BY_LEVEL[initialLevel][0].id,
  );
  const [customTopic, setCustomTopic] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [autoSendVoice, setAutoSendVoice] = useState(true);
  const [handsFreeLoop, setHandsFreeLoop] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(0.98);
  const [isSpeakingAudio, setIsSpeakingAudio] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [openTranslations, setOpenTranslations] = useState<Record<string, boolean>>({});
  const [sessionTurns, setSessionTurns] = useState(0);
  const [sessionLogged, setSessionLogged] = useState(false);

  // Text/SSE refs
  const recognitionRef = useRef<SpeechRecognitionInstanceLike | null>(null);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const latestTranscriptRef = useRef<string>('');
  const autoSendTimerRef = useRef<number | null>(null);
  const autoListenTimerRef = useRef<number | null>(null);
  const manualStopMicRef = useRef<boolean>(false);
  const hasAutoSentCurrentUtteranceRef = useRef<boolean>(false);

  // Live API WebSocket + WebAudio refs (useRef avoids stale closures in onaudioprocess/ws callbacks)
  const liveWsRef = useRef<WebSocket | null>(null);
  const liveReadyRef = useRef<boolean>(false);
  const isMutedRef = useRef<boolean>(false);
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const sourceNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const processorNodeRef = useRef<ScriptProcessorNode | null>(null);
  const silentGainRef = useRef<GainNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const activeLiveUserMsgIdRef = useRef<string | null>(null);
  const activeLiveModelMsgIdRef = useRef<string | null>(null);
  const liveUserSpokeInTurnRef = useRef<boolean>(false);
  const turnStartAtRef = useRef<number>(0);
  const turnFirstAudioRecordedRef = useRef<boolean>(false);
  const sessionTurnsRef = useRef<number>(0);
  const sessionLoggedRef = useRef<boolean>(false);
  const micMeterRef = useRef<HTMLDivElement | null>(null);

  const sendMessageRef = useRef<(overrideText?: string) => void>(() => {});
  const startMicRef = useRef<() => void>(() => {});

  const micSupported = Boolean(getSpeechRecognitionCtor());

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    sessionTurnsRef.current = sessionTurns;
    sessionLoggedRef.current = sessionLogged;
  }, [sessionTurns, sessionLogged]);

  const recordCompletedTurn = useCallback(() => {
    const next = sessionTurnsRef.current + 1;
    sessionTurnsRef.current = next;
    setSessionTurns(next);
    if (next >= 3 && !sessionLoggedRef.current) {
      sessionLoggedRef.current = true;
      setSessionLogged(true);
      window.__dmProgress?.record(1);
    }
  }, []);

  const clearPlaybackQueue = useCallback(() => {
    for (const node of activeSourcesRef.current) {
      try {
        node.stop();
      } catch {
        // Ignore already stopped nodes
      }
      try {
        node.disconnect();
      } catch {
        // Ignore disconnect failures
      }
    }
    activeSourcesRef.current = [];
    if (outputAudioCtxRef.current) {
      nextStartTimeRef.current = outputAudioCtxRef.current.currentTime;
    } else {
      nextStartTimeRef.current = 0;
    }
  }, []);

  const stopLiveSession = useCallback(
    (nextStatus: LiveStatus = 'idle') => {
      liveReadyRef.current = false;
      activeLiveUserMsgIdRef.current = null;
      activeLiveModelMsgIdRef.current = null;
      liveUserSpokeInTurnRef.current = false;

      const ws = liveWsRef.current;
      liveWsRef.current = null;
      if (ws) {
        ws.onopen = null;
        ws.onmessage = null;
        ws.onerror = null;
        ws.onclose = null;
        try {
          if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
            ws.close();
          }
        } catch {
          // Ignore close errors
        }
      }

      if (processorNodeRef.current) {
        processorNodeRef.current.onaudioprocess = null;
        try {
          processorNodeRef.current.disconnect();
        } catch {
          // Ignore disconnect errors
        }
        processorNodeRef.current = null;
      }

      if (sourceNodeRef.current) {
        try {
          sourceNodeRef.current.disconnect();
        } catch {
          // Ignore disconnect errors
        }
        sourceNodeRef.current = null;
      }

      if (silentGainRef.current) {
        try {
          silentGainRef.current.disconnect();
        } catch {
          // Ignore disconnect errors
        }
        silentGainRef.current = null;
      }

      if (mediaStreamRef.current) {
        for (const track of mediaStreamRef.current.getTracks()) {
          try {
            track.stop();
          } catch {
            // Ignore track stop errors
          }
        }
        mediaStreamRef.current = null;
      }

      clearPlaybackQueue();

      if (inputAudioCtxRef.current) {
        const ctx = inputAudioCtxRef.current;
        inputAudioCtxRef.current = null;
        void ctx.close().catch(() => {});
      }

      if (outputAudioCtxRef.current) {
        const ctx = outputAudioCtxRef.current;
        outputAudioCtxRef.current = null;
        void ctx.close().catch(() => {});
      }

      if (micMeterRef.current) {
        micMeterRef.current.style.width = '0%';
      }

      setMessages((prev) =>
        prev.map((m) => (m.streaming ? { ...m, streaming: false } : m)),
      );
      setLiveStatus(nextStatus);
    },
    [clearPlaybackQueue],
  );

  const stopAudio = useCallback(() => {
    if (autoListenTimerRef.current !== null) {
      window.clearTimeout(autoListenTimerRef.current);
      autoListenTimerRef.current = null;
    }
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Ignore synthesis cancel errors
    }
    setIsSpeakingAudio(false);
  }, []);

  const stopMic = useCallback((isManual = true) => {
    manualStopMicRef.current = isManual;
    if (autoSendTimerRef.current !== null) {
      window.clearTimeout(autoSendTimerRef.current);
      autoSendTimerRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore mic stop errors
      }
    }
    setIsListening(false);
  }, []);

  const speakGerman = useCallback(
    (text: string, rate: number, allowAutoListenAfter = false) => {
      try {
        if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
        const clean = text.trim();
        if (!clean) return;
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(clean);
        utter.lang = 'de-DE';
        const voice = pickGermanVoice();
        if (voice) utter.voice = voice;
        utter.rate = rate;
        utter.onstart = () => setIsSpeakingAudio(true);
        utter.onend = () => {
          setIsSpeakingAudio(false);
          if (allowAutoListenAfter && handsFreeLoop && micSupported && !manualStopMicRef.current) {
            autoListenTimerRef.current = window.setTimeout(() => {
              startMicRef.current();
            }, 350);
          }
        };
        utter.onerror = () => setIsSpeakingAudio(false);
        window.speechSynthesis.speak(utter);
      } catch {
        setIsSpeakingAudio(false);
      }
    },
    [handsFreeLoop, micSupported],
  );

  useEffect(() => {
    const unsubLang = subscribeLangUpdates(() => setLang(getAppLang()));

    let onVoices: (() => void) | null = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      onVoices = () => {
        window.speechSynthesis.getVoices();
      };
      window.speechSynthesis.addEventListener?.('voiceschanged', onVoices);
    }

    const levelTabListener = (e: Event) => {
      const detail = (e as CustomEvent<{ level?: string; skill?: string }>).detail;
      const nextSkill = detail?.skill || 'Grammatik';
      const visible = nextSkill === 'Sprechen';
      setIsVisibleTab(visible);

      if (!visible) {
        stopLiveSession('idle');
        stopAudio();
        stopMic(true);
        abortControllerRef.current?.abort();
      }

      const nextLevel = detail?.level as CefrLevel | undefined;
      if (nextLevel && ['A1', 'A2', 'B1', 'B2', 'C1'].includes(nextLevel)) {
        setLevel((prev) => {
          if (prev !== nextLevel) {
            stopLiveSession('idle');
            setScenarioId(SCENARIOS_BY_LEVEL[nextLevel][0].id);
            setCustomTopic('');
            setMessages([]);
            setErrorMsg('');
            setSessionTurns(0);
            setSessionLogged(false);
          }
          return nextLevel;
        });
      }
    };

    window.addEventListener('dm-level-tab-changed', levelTabListener);
    return () => {
      unsubLang();
      if (onVoices && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.removeEventListener?.('voiceschanged', onVoices);
      }
      window.removeEventListener('dm-level-tab-changed', levelTabListener);
      stopLiveSession('idle');
      stopAudio();
      stopMic(true);
      abortControllerRef.current?.abort();
    };
  }, [stopAudio, stopLiveSession, stopMic]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, loading, liveStatus]);

  const scenarios = SCENARIOS_BY_LEVEL[level];
  const activeScenario = scenarios.find((s) => s.id === scenarioId) ?? scenarios[0];
  const activeTopic = customTopic.trim() || activeScenario.titleDe;

  const scheduleLiveAudioChunk = useCallback((base64Data: string) => {
    const outCtx = outputAudioCtxRef.current;
    if (!outCtx) return;
    if (outCtx.state === 'suspended') {
      void outCtx.resume().catch(() => {});
    }

    const buffer = base64Pcm24ToAudioBuffer(outCtx, base64Data, 24000);
    if (!buffer) return;

    const source = outCtx.createBufferSource();
    source.buffer = buffer;
    source.connect(outCtx.destination);

    const startAt = Math.max(outCtx.currentTime, nextStartTimeRef.current);
    source.start(startAt);
    nextStartTimeRef.current = startAt + buffer.duration;
    activeSourcesRef.current.push(source);
    setLiveStatus('speaking');

    source.onended = () => {
      activeSourcesRef.current = activeSourcesRef.current.filter((n) => n !== source);
      if (activeSourcesRef.current.length === 0 && liveReadyRef.current) {
        setLiveStatus('listening');
      }
    };
  }, []);

  const startLiveSession = useCallback(
    async (topicOverride?: string) => {
      stopLiveSession('connecting');
      stopAudio();
      stopMic(true);
      abortControllerRef.current?.abort();

      setErrorMsg('');
      setMessages([]);
      setOpenTranslations({});
      setSessionTurns(0);
      sessionTurnsRef.current = 0;
      setSessionLogged(false);
      sessionLoggedRef.current = false;
      setIsMuted(false);
      isMutedRef.current = false;
      setLiveStatus('connecting');

      const topicLabel = (topicOverride ?? activeTopic).trim() || activeScenario.titleDe;

      if (
        typeof navigator === 'undefined' ||
        !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia
      ) {
        setErrorMsg(PARTNER_I18N[lang].liveMicDenied);
        setLiveStatus('error');
        return;
      }

      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            channelCount: 1,
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
      } catch {
        setErrorMsg(PARTNER_I18N[lang].liveMicDenied);
        setLiveStatus('error');
        return;
      }
      mediaStreamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

      let inputCtx: AudioContext;
      try {
        inputCtx = new AudioCtx({ sampleRate: 16000 });
      } catch {
        inputCtx = new AudioCtx();
      }
      inputAudioCtxRef.current = inputCtx;
      if (inputCtx.state === 'suspended') {
        await inputCtx.resume().catch(() => {});
      }

      let outputCtx: AudioContext;
      try {
        outputCtx = new AudioCtx({ sampleRate: 24000 });
      } catch {
        outputCtx = new AudioCtx();
      }
      outputAudioCtxRef.current = outputCtx;
      if (outputCtx.state === 'suspended') {
        await outputCtx.resume().catch(() => {});
      }
      nextStartTimeRef.current = outputCtx.currentTime;

      const wsProto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const qs = new URLSearchParams({
        level,
        uiLang: lang,
        voice: voiceName,
        scenario: topicLabel,
        autoGreet: '1',
      });
      const wsUrl = `${wsProto}//${window.location.host}/ws/speaking-live?${qs.toString()}`;
      const ws = new WebSocket(wsUrl);
      liveWsRef.current = ws;
      turnStartAtRef.current = performance.now();
      turnFirstAudioRecordedRef.current = false;

      ws.onopen = () => {
        const source = inputCtx.createMediaStreamSource(stream);
        const processor = inputCtx.createScriptProcessor(4096, 1, 1);
        const zeroGain = inputCtx.createGain();
        zeroGain.gain.value = 0;

        sourceNodeRef.current = source;
        processorNodeRef.current = processor;
        silentGainRef.current = zeroGain;

        processor.onaudioprocess = (event) => {
          const channel = event.inputBuffer.getChannelData(0);
          if (micMeterRef.current) {
            const rms = isMutedRef.current ? 0 : computeRmsLevel(channel);
            micMeterRef.current.style.width = `${Math.round(rms * 100)}%`;
          }

          if (
            isMutedRef.current ||
            !liveReadyRef.current ||
            !liveWsRef.current ||
            liveWsRef.current.readyState !== WebSocket.OPEN
          ) {
            return;
          }

          const base64Pcm16 = downsampleFloat32ToInt16Base64(
            channel,
            inputCtx.sampleRate,
            16000,
          );
          if (base64Pcm16) {
            try {
              liveWsRef.current.send(JSON.stringify({ audio: base64Pcm16 }));
            } catch {
              // Ignore send error while socket closes
            }
          }
        };

        source.connect(processor);
        processor.connect(zeroGain);
        zeroGain.connect(inputCtx.destination);
      };

      ws.onmessage = (event) => {
        let msg: {
          type?: string;
          data?: string;
          text?: string;
          message?: string;
        };
        try {
          msg = JSON.parse(String(event.data)) as {
            type?: string;
            data?: string;
            text?: string;
            message?: string;
          };
        } catch {
          return;
        }

        if (msg.type === 'ready') {
          liveReadyRef.current = true;
          turnStartAtRef.current = performance.now();
          turnFirstAudioRecordedRef.current = false;
          setLiveStatus('listening');
          return;
        }

        if (msg.type === 'audio' && typeof msg.data === 'string') {
          if (!turnFirstAudioRecordedRef.current && turnStartAtRef.current > 0) {
            turnFirstAudioRecordedRef.current = true;
            const latency = Math.round(performance.now() - turnStartAtRef.current);
            const activeModelId = activeLiveModelMsgIdRef.current;
            if (activeModelId) {
              setMessages((prev) =>
                prev.map((m) => (m.id === activeModelId ? { ...m, latencyMs: latency } : m)),
              );
            }
          }
          scheduleLiveAudioChunk(msg.data);
          return;
        }

        if (msg.type === 'inputTranscript' && typeof msg.text === 'string') {
          const chunk = msg.text;
          if (!chunk) return;
          liveUserSpokeInTurnRef.current = true;
          turnStartAtRef.current = performance.now();
          turnFirstAudioRecordedRef.current = false;

          let userMsgId = activeLiveUserMsgIdRef.current;
          if (!userMsgId) {
            userMsgId = `lu-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
            activeLiveUserMsgIdRef.current = userMsgId;
            setMessages((prev) => [
              ...prev,
              { id: userMsgId!, role: 'user', text: chunk.trimStart(), streaming: true },
            ]);
          } else {
            const targetId = userMsgId;
            setMessages((prev) =>
              prev.map((m) => (m.id === targetId ? { ...m, text: m.text + chunk } : m)),
            );
          }
          return;
        }

        if (msg.type === 'outputTranscript' && typeof msg.text === 'string') {
          const chunk = msg.text;
          if (!chunk) return;

          if (activeLiveUserMsgIdRef.current) {
            const finishedUserId = activeLiveUserMsgIdRef.current;
            activeLiveUserMsgIdRef.current = null;
            setMessages((prev) =>
              prev.map((m) => (m.id === finishedUserId ? { ...m, streaming: false } : m)),
            );
          }

          let modelMsgId = activeLiveModelMsgIdRef.current;
          if (!modelMsgId) {
            modelMsgId = `lm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
            activeLiveModelMsgIdRef.current = modelMsgId;
            const latency =
              turnStartAtRef.current > 0
                ? Math.round(performance.now() - turnStartAtRef.current)
                : undefined;
            setMessages((prev) => [
              ...prev,
              {
                id: modelMsgId!,
                role: 'model',
                text: chunk.trimStart(),
                streaming: true,
                latencyMs: latency,
              },
            ]);
          } else {
            const targetId = modelMsgId;
            setMessages((prev) =>
              prev.map((m) => (m.id === targetId ? { ...m, text: m.text + chunk } : m)),
            );
          }
          return;
        }

        if (msg.type === 'interrupted') {
          clearPlaybackQueue();
          if (activeLiveModelMsgIdRef.current) {
            const stoppedModelId = activeLiveModelMsgIdRef.current;
            activeLiveModelMsgIdRef.current = null;
            setMessages((prev) =>
              prev.map((m) => (m.id === stoppedModelId ? { ...m, streaming: false } : m)),
            );
          }
          setLiveStatus(liveReadyRef.current ? 'listening' : 'idle');
          return;
        }

        if (msg.type === 'turnComplete') {
          const finishedUserId = activeLiveUserMsgIdRef.current;
          const finishedModelId = activeLiveModelMsgIdRef.current;
          activeLiveUserMsgIdRef.current = null;
          activeLiveModelMsgIdRef.current = null;

          setMessages((prev) =>
            prev.map((m) =>
              m.id === finishedUserId || m.id === finishedModelId
                ? { ...m, streaming: false }
                : m,
            ),
          );

          if (liveUserSpokeInTurnRef.current) {
            liveUserSpokeInTurnRef.current = false;
            recordCompletedTurn();
          }
          turnStartAtRef.current = performance.now();
          turnFirstAudioRecordedRef.current = false;
          if (activeSourcesRef.current.length === 0 && liveReadyRef.current) {
            setLiveStatus('listening');
          }
          return;
        }

        if (msg.type === 'error') {
          setErrorMsg(msg.message || 'Live voice connection error.');
          stopLiveSession('error');
          return;
        }

        if (msg.type === 'closed') {
          stopLiveSession('idle');
        }
      };

      ws.onerror = () => {
        setErrorMsg('Could not establish live voice WebSocket connection.');
        stopLiveSession('error');
      };

      ws.onclose = () => {
        if (liveWsRef.current === ws) {
          stopLiveSession('idle');
        }
      };
    },
    [
      activeScenario.titleDe,
      activeTopic,
      clearPlaybackQueue,
      lang,
      level,
      recordCompletedTurn,
      scheduleLiveAudioChunk,
      stopAudio,
      stopLiveSession,
      stopMic,
      voiceName,
    ],
  );

  function toggleMuteLive() {
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);
    if (
      nextMuted &&
      liveReadyRef.current &&
      liveWsRef.current &&
      liveWsRef.current.readyState === WebSocket.OPEN
    ) {
      try {
        liveWsRef.current.send(JSON.stringify({ audioStreamEnd: true }));
      } catch {
        // Ignore send errors
      }
    }
  }

  const sendLiveTextMessage = useCallback(
    (overrideText?: string) => {
      const text = (overrideText ?? inputText).trim();
      if (!text || !liveWsRef.current || liveWsRef.current.readyState !== WebSocket.OPEN) {
        return;
      }
      clearPlaybackQueue();
      turnStartAtRef.current = performance.now();
      turnFirstAudioRecordedRef.current = false;
      liveUserSpokeInTurnRef.current = true;
      activeLiveUserMsgIdRef.current = null;
      activeLiveModelMsgIdRef.current = null;

      setMessages((prev) => [
        ...prev,
        { id: `lu-${Date.now()}`, role: 'user', text },
      ]);
      if (!overrideText) setInputText('');

      try {
        liveWsRef.current.send(JSON.stringify({ text }));
      } catch {
        setErrorMsg('Could not send text into live session.');
      }
    },
    [clearPlaybackQueue, inputText],
  );

  // Fast SSE / JSON Text & Tips flow
  const requestPartner = useCallback(
    async (
      action: 'start' | 'reply',
      userText: string | undefined,
      historySnapshot: ChatMessage[],
      topicLabel: string,
    ) => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setErrorMsg('');
      setLoading(true);
      stopAudio();

      const startedAt = performance.now();
      const streamingMsgId = `m-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

      setMessages((prev) => [
        ...prev,
        {
          id: streamingMsgId,
          role: 'model',
          text: '',
          streaming: true,
        },
      ]);

      const historyPayload = historySnapshot
        .filter((m) => !m.streaming && m.text.trim())
        .slice(-8)
        .map((m) => ({
          role: m.role,
          text: m.text,
        }));

      let replySpoken = false;
      let firstReplyLatencyMs: number | undefined;

      const applyFallbackJson = async () => {
        const res = await fetch('/api/speaking/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            action,
            level,
            uiLang: lang,
            scenario: topicLabel,
            message: userText || '',
            history: historyPayload,
          }),
        });
        const data = (await res.json()) as {
          error?: string;
          reply?: string;
          translation?: string;
          correction?: string;
          improvedGerman?: string;
          suggestedResponses?: string[];
        };
        if (!res.ok || !data.reply) {
          throw new Error(data.error || 'Could not reach the speaking partner.');
        }
        const elapsed = Math.round(performance.now() - startedAt);
        setMessages((prev) => {
          const updated = prev.map((m) =>
            m.id === streamingMsgId
              ? {
                  ...m,
                  text: data.reply!,
                  translation: data.translation,
                  suggestedResponses: data.suggestedResponses || [],
                  latencyMs: elapsed,
                  streaming: false,
                }
              : m,
          );
          if (action === 'reply' && (data.correction || data.improvedGerman)) {
            const idx = updated.findIndex((m) => m.id === streamingMsgId) - 1;
            if (idx >= 0 && updated[idx].role === 'user') {
              updated[idx] = {
                ...updated[idx],
                correction: data.correction,
                improvedGerman: data.improvedGerman,
              };
            }
          }
          return updated;
        });
        if (autoSpeak && !replySpoken) {
          replySpoken = true;
          speakGerman(data.reply, speechRate, true);
        }
      };

      try {
        const res = await fetch('/api/speaking/stream', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            action,
            level,
            uiLang: lang,
            scenario: topicLabel,
            message: userText || '',
            history: historyPayload,
          }),
        });

        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !res.body || !contentType.includes('text/event-stream')) {
          await applyFallbackJson();
          return;
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let completedPayload: {
          reply?: string;
          translation?: string;
          correction?: string;
          improvedGerman?: string;
          suggestedResponses?: string[];
        } | null = null;
        let streamErrorMsg = '';

        const processEventBlock = (block: string) => {
          const lines = block.split(/\r?\n/);
          let eventName = 'message';
          const dataLines: string[] = [];
          for (const line of lines) {
            if (line.startsWith('event:')) {
              eventName = line.slice(6).trim();
            } else if (line.startsWith('data:')) {
              dataLines.push(line.slice(5).trim());
            }
          }
          if (dataLines.length === 0) return;
          try {
            const payload = JSON.parse(dataLines.join('\n')) as {
              reply?: string;
              translation?: string;
              correction?: string;
              improvedGerman?: string;
              suggestedResponses?: string[];
              error?: string;
            };

            if (eventName === 'reply_delta' && typeof payload.reply === 'string') {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === streamingMsgId ? { ...m, text: payload.reply! } : m,
                ),
              );
            } else if (eventName === 'reply_done' && typeof payload.reply === 'string') {
              firstReplyLatencyMs = Math.round(performance.now() - startedAt);
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === streamingMsgId
                    ? { ...m, text: payload.reply!, latencyMs: firstReplyLatencyMs }
                    : m,
                ),
              );
              if (autoSpeak && !replySpoken) {
                replySpoken = true;
                speakGerman(payload.reply, speechRate, true);
              }
            } else if (eventName === 'done') {
              completedPayload = payload;
            } else if (eventName === 'error' && payload.error) {
              streamErrorMsg = payload.error;
            }
          } catch {
            // Ignore malformed SSE chunk
          }
        };

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const blocks = buffer.split('\n\n');
          buffer = blocks.pop() ?? '';
          for (const block of blocks) {
            if (block.trim()) processEventBlock(block);
          }
        }
        if (buffer.trim()) processEventBlock(buffer);

        if (streamErrorMsg) {
          throw new Error(streamErrorMsg);
        }

        if (!completedPayload || !(completedPayload as { reply?: string }).reply) {
          setMessages((prev) => prev.filter((m) => m.id !== streamingMsgId));
          await applyFallbackJson();
          return;
        }

        const doneData = completedPayload as {
          reply: string;
          translation?: string;
          correction?: string;
          improvedGerman?: string;
          suggestedResponses?: string[];
        };

        const finalLatency = firstReplyLatencyMs ?? Math.round(performance.now() - startedAt);
        setMessages((prev) => {
          const updated = prev.map((m) =>
            m.id === streamingMsgId
              ? {
                  ...m,
                  text: doneData.reply,
                  translation: doneData.translation,
                  suggestedResponses: doneData.suggestedResponses || [],
                  latencyMs: finalLatency,
                  streaming: false,
                }
              : m,
          );
          if (action === 'reply' && (doneData.correction || doneData.improvedGerman)) {
            const idx = updated.findIndex((m) => m.id === streamingMsgId) - 1;
            if (idx >= 0 && updated[idx].role === 'user') {
              updated[idx] = {
                ...updated[idx],
                correction: doneData.correction,
                improvedGerman: doneData.improvedGerman,
              };
            }
          }
          return updated;
        });

        if (autoSpeak && !replySpoken) {
          replySpoken = true;
          speakGerman(doneData.reply, speechRate, true);
        }
      } catch (err) {
        if ((err as { name?: string })?.name === 'AbortError') {
          setMessages((prev) => prev.filter((m) => m.id !== streamingMsgId));
          return;
        }
        setMessages((prev) => prev.filter((m) => m.id !== streamingMsgId));
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'Network error while contacting the speaking partner.',
        );
      } finally {
        setLoading(false);
      }
    },
    [autoSpeak, lang, level, speakGerman, speechRate, stopAudio],
  );

  function handleSelectMode(nextMode: SpeakingMode) {
    if (nextMode === mode) return;
    stopLiveSession('idle');
    stopAudio();
    stopMic(true);
    abortControllerRef.current?.abort();
    setMode(nextMode);
    setErrorMsg('');
    setMessages([]);
    setSessionTurns(0);
    setSessionLogged(false);
  }

  function handleSelectLevel(nextLevel: CefrLevel) {
    if (nextLevel === level) return;
    stopLiveSession('idle');
    stopAudio();
    stopMic(true);
    abortControllerRef.current?.abort();
    setLevel(nextLevel);
    setScenarioId(SCENARIOS_BY_LEVEL[nextLevel][0].id);
    setCustomTopic('');
    setMessages([]);
    setErrorMsg('');
    setSessionTurns(0);
    setSessionLogged(false);
    window.dispatchEvent(
      new CustomEvent('dm-navigate', {
        detail: { page: 'level', level: nextLevel, skill: 'Sprechen' },
      }),
    );
  }

  function handleSelectScenario(nextId: string) {
    stopLiveSession('idle');
    stopAudio();
    stopMic(true);
    abortControllerRef.current?.abort();
    setScenarioId(nextId);
    setCustomTopic('');
    setMessages([]);
    setErrorMsg('');
    setSessionTurns(0);
    setSessionLogged(false);
  }

  function handleStartConversation(topicOverride?: string) {
    stopAudio();
    stopMic(true);
    setMessages([]);
    setOpenTranslations({});
    setSessionTurns(0);
    setSessionLogged(false);
    void requestPartner('start', undefined, [], (topicOverride ?? activeTopic).trim());
  }

  const handleSendMessage = useCallback(
    (overrideText?: string) => {
      if (mode === 'live') {
        sendLiveTextMessage(overrideText);
        return;
      }

      const text = (overrideText ?? inputText).trim();
      if (!text || loading) return;

      stopMic(false);
      stopAudio();
      recordCompletedTurn();

      const userEntry: ChatMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        text,
      };
      const nextHistory = [...messages, userEntry];
      setMessages(nextHistory);
      if (!overrideText) {
        setInputText('');
      }
      latestTranscriptRef.current = '';
      void requestPartner('reply', text, nextHistory, activeTopic);
    },
    [
      activeTopic,
      inputText,
      loading,
      messages,
      mode,
      recordCompletedTurn,
      requestPartner,
      sendLiveTextMessage,
      stopAudio,
      stopMic,
    ],
  );

  sendMessageRef.current = handleSendMessage;

  const startMic = useCallback(() => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor || loading) return;

    stopAudio();
    manualStopMicRef.current = false;
    hasAutoSentCurrentUtteranceRef.current = false;
    latestTranscriptRef.current = '';

    try {
      const rec = new Ctor();
      rec.lang = 'de-DE';
      rec.interimResults = true;
      rec.continuous = false;

      rec.onresult = (event) => {
        let combined = '';
        let hasFinal = false;
        for (let i = 0; i < event.results.length; i++) {
          combined += event.results[i][0].transcript + ' ';
          if (event.results[i].isFinal) {
            hasFinal = true;
          }
        }
        const trimmed = combined.trim();
        latestTranscriptRef.current = trimmed;
        setInputText(trimmed);

        if (autoSendTimerRef.current !== null) {
          window.clearTimeout(autoSendTimerRef.current);
          autoSendTimerRef.current = null;
        }
        if (autoSendVoice && hasFinal && trimmed && !hasAutoSentCurrentUtteranceRef.current) {
          autoSendTimerRef.current = window.setTimeout(() => {
            if (!hasAutoSentCurrentUtteranceRef.current && latestTranscriptRef.current.trim()) {
              hasAutoSentCurrentUtteranceRef.current = true;
              sendMessageRef.current(latestTranscriptRef.current.trim());
            }
          }, 420);
        }
      };

      rec.onerror = () => {
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
        const pendingText = latestTranscriptRef.current.trim();
        if (
          autoSendVoice &&
          pendingText &&
          !manualStopMicRef.current &&
          !hasAutoSentCurrentUtteranceRef.current
        ) {
          hasAutoSentCurrentUtteranceRef.current = true;
          if (autoSendTimerRef.current !== null) {
            window.clearTimeout(autoSendTimerRef.current);
            autoSendTimerRef.current = null;
          }
          sendMessageRef.current(pendingText);
        }
      };

      recognitionRef.current = rec;
      setIsListening(true);
      rec.start();
    } catch {
      setIsListening(false);
    }
  }, [autoSendVoice, loading, stopAudio]);

  startMicRef.current = startMic;

  function toggleMic() {
    if (isListening) {
      stopMic(true);
    } else {
      startMic();
    }
  }

  if (!isVisibleTab) {
    return null;
  }

  const t = PARTNER_I18N[lang];
  const latestPartnerMsg = [...messages].reverse().find((m) => m.role === 'model' && !m.streaming);
  const liveActive = liveStatus === 'connecting' || liveStatus === 'listening' || liveStatus === 'speaking';

  return (
    <div className="mb-5 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] p-5 shadow-[0_1px_0_rgba(15,23,42,0.05)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="eyebrow">{t.eyebrow}</div>
          <h3 className="font-display mt-1 text-lg font-bold text-[var(--dm-ink)]">
            {t.title} ({level})
          </h3>
          <p className="mt-0.5 text-sm text-[var(--dm-ink-soft)]">{t.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex overflow-hidden rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)]">
            <button
              type="button"
              onClick={() => handleSelectMode('live')}
              className={`font-display px-3 py-1.5 text-xs font-semibold transition ${
                mode === 'live'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'text-[var(--dm-ink-soft)] hover:text-[var(--dm-ink)]'
              }`}
            >
              🎙️ {t.modeLive}
            </button>
            <button
              type="button"
              onClick={() => handleSelectMode('text')}
              className={`font-display px-3 py-1.5 text-xs font-semibold transition ${
                mode === 'text'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'text-[var(--dm-ink-soft)] hover:text-[var(--dm-ink)]'
              }`}
            >
              💬 {t.modeText}
            </button>
          </div>

          <span className="rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-forest-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--dm-forest)] dark:text-[#7DD3FC]">
            ⚡ {t.fastBadge}
          </span>
          {sessionTurns > 0 && (
            <span className="rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-gold-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--dm-oxblood)]">
              {t.turnsBadge(sessionTurns)}
            </span>
          )}
          {sessionLogged && (
            <span className="rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-forest-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--dm-forest)] dark:text-[#7DD3FC]">
              {t.sessionLogged}
            </span>
          )}
        </div>
      </div>

      {/* Level quick-switch A1–C1 + Mode-specific audio controls */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--dm-line)] pb-3">
        <div className="flex flex-wrap gap-1.5">
          {(['A1', 'A2', 'B1', 'B2', 'C1'] as CefrLevel[]).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => handleSelectLevel(lv)}
              className={`font-display rounded-[8px] border px-3 py-1 text-xs font-semibold transition ${
                lv === level
                  ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)] text-white dark:text-[#0B1120]'
                  : 'border-[var(--dm-line)] bg-[var(--dm-paper)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
              }`}
            >
              {lv}
            </button>
          ))}
        </div>

        {mode === 'live' ? (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <label
              htmlFor="dm-live-voice-select"
              className="font-semibold text-[var(--dm-ink-soft)]"
            >
              {t.voiceLabel}:
            </label>
            <select
              id="dm-live-voice-select"
              value={voiceName}
              disabled={liveActive}
              onChange={(e) => setVoiceName(e.target.value as LiveVoiceName)}
              className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-1 font-semibold text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none disabled:opacity-60"
            >
              {LIVE_VOICES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[var(--dm-ink)]">
              <input
                type="checkbox"
                checked={autoSpeak}
                onChange={(e) => {
                  setAutoSpeak(e.target.checked);
                  if (!e.target.checked) stopAudio();
                }}
                className="accent-[var(--dm-oxblood)]"
              />
              🔊 {t.autoSpeakLabel}
            </label>

            {micSupported && (
              <>
                <label className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[var(--dm-ink)]">
                  <input
                    type="checkbox"
                    checked={autoSendVoice}
                    onChange={(e) => setAutoSendVoice(e.target.checked)}
                    className="accent-[var(--dm-oxblood)]"
                  />
                  ⚡ {t.autoSendLabel}
                </label>

                <label className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[var(--dm-ink)]">
                  <input
                    type="checkbox"
                    checked={handsFreeLoop}
                    onChange={(e) => setHandsFreeLoop(e.target.checked)}
                    className="accent-[var(--dm-forest)]"
                  />
                  🎙️ {t.handsFreeLabel}
                </label>
              </>
            )}

            <div className="inline-flex overflow-hidden rounded-[8px] border border-[var(--dm-line)]">
              <button
                type="button"
                onClick={() => setSpeechRate(0.8)}
                className={`px-2.5 py-1 font-semibold ${
                  speechRate <= 0.85
                    ? 'bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)]'
                    : 'bg-[var(--dm-paper-raised)] text-[var(--dm-ink-soft)]'
                }`}
              >
                {t.slowSpeed}
              </button>
              <button
                type="button"
                onClick={() => setSpeechRate(0.98)}
                className={`px-2.5 py-1 font-semibold ${
                  speechRate > 0.85
                    ? 'bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)]'
                    : 'bg-[var(--dm-paper-raised)] text-[var(--dm-ink-soft)]'
                }`}
              >
                {t.normalSpeed}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Scenarios for the active CEFR level + custom topic */}
      <div className="mt-3">
        <div className="mb-1.5 text-xs font-semibold text-[var(--dm-ink-soft)]">
          {t.scenarioLabel}
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {scenarios.map((sc) => {
            const active = !customTopic.trim() && sc.id === activeScenario.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleSelectScenario(sc.id)}
                className={`rounded-[10px] border px-3 py-2.5 text-left transition ${
                  active
                    ? 'border-[var(--dm-oxblood)] bg-[var(--dm-gold-soft)]'
                    : 'border-[var(--dm-line)] bg-[var(--dm-paper)] hover:border-[var(--dm-oxblood)]'
                }`}
              >
                <div className="font-display text-xs font-bold text-[var(--dm-ink)]">
                  {sc.titleDe}
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--dm-ink-soft)]">
                  {sc.subtitle[lang]}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <label
            htmlFor="dm-custom-speaking-topic"
            className="text-xs font-semibold text-[var(--dm-ink-soft)]"
          >
            {t.customTopicLabel}
          </label>
          <input
            id="dm-custom-speaking-topic"
            type="text"
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && customTopic.trim()) {
                e.preventDefault();
                if (mode === 'live') {
                  void startLiveSession(customTopic.trim());
                } else {
                  handleStartConversation(customTopic.trim());
                }
              }
            }}
            placeholder={t.customTopicPlaceholder}
            maxLength={100}
            className="min-w-[220px] flex-1 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-3 py-1.5 text-xs text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
          />
        </div>
      </div>

      {/* Live Voice Call Controls OR Text Chat Start/Stop Controls */}
      {mode === 'live' ? (
        <div className="mt-3.5 flex flex-wrap items-center gap-2.5 rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3">
          {!liveActive ? (
            <button
              type="button"
              onClick={() => void startLiveSession()}
              className="btn small"
            >
              🎙️ {t.liveStartBtn}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => stopLiveSession('idle')}
              className="font-display rounded-[8px] border border-rose-600 bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-rose-700"
            >
              ⏹ {t.liveStopBtn}
            </button>
          )}

          {liveActive && (
            <button
              type="button"
              onClick={toggleMuteLive}
              className={`font-display rounded-[8px] border px-3 py-2 text-xs font-semibold transition ${
                isMuted
                  ? 'border-[var(--dm-oxblood)] bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)]'
                  : 'border-[var(--dm-line)] bg-[var(--dm-paper-raised)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
              }`}
            >
              {isMuted ? `🔇 ${t.unmuteBtn}` : `🎤 ${t.muteBtn}`}
            </button>
          )}

          {liveStatus !== 'idle' && (
            <div className="flex flex-1 flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-[6px] border px-2.5 py-1 text-xs font-semibold ${
                  liveStatus === 'speaking'
                    ? 'border-[#0284C7]/40 bg-[#E0F2FE] text-[#0369A1] dark:bg-[#0C4A6E]/50 dark:text-[#7DD3FC]'
                    : liveStatus === 'listening'
                      ? 'border-[#1D4ED8]/40 bg-[var(--dm-gold-soft)] text-[var(--dm-oxblood)]'
                      : liveStatus === 'connecting'
                        ? 'border-[var(--dm-line)] bg-[var(--dm-paper-raised)] text-[var(--dm-ink-soft)]'
                        : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    liveStatus === 'speaking'
                      ? 'animate-pulse bg-[#0284C7]'
                      : liveStatus === 'listening'
                        ? 'animate-pulse bg-[#1D4ED8]'
                        : liveStatus === 'connecting'
                          ? 'animate-ping bg-[var(--dm-ink-soft)]'
                          : 'bg-rose-600'
                  }`}
                />
                {liveStatus === 'connecting'
                  ? t.liveConnecting
                  : liveStatus === 'speaking'
                    ? t.liveSpeaking
                    : liveStatus === 'listening'
                      ? isMuted
                        ? t.liveMutedBadge
                        : t.liveListening
                      : 'Error'}
              </span>

              {liveActive && (
                <div
                  className="h-2 w-24 overflow-hidden rounded-full border border-[var(--dm-line)] bg-[var(--dm-paper-raised)]"
                  aria-hidden="true"
                >
                  <div
                    ref={micMeterRef}
                    className="h-full w-0 bg-[#1D4ED8] transition-[width] duration-75"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={loading}
            onClick={() => handleStartConversation()}
            className="btn small disabled:opacity-60"
          >
            {messages.length === 0 ? t.startBtn : t.restartBtn}
          </button>

          {isSpeakingAudio && (
            <button
              type="button"
              onClick={stopAudio}
              className="font-display rounded-[8px] border border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)]/10 px-3 py-1.5 text-xs font-semibold text-[var(--dm-oxblood)]"
            >
              🔇 {t.stopAudioBtn}
            </button>
          )}

          {!micSupported && (
            <span className="text-xs text-[var(--dm-ink-soft)]">{t.micUnsupported}</span>
          )}
        </div>
      )}

      {/* Conversation feed */}
      <div
        ref={chatScrollRef}
        className="mt-3 max-h-[340px] space-y-3 overflow-y-auto rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-paper)] p-3.5"
      >
        {messages.length === 0 && !loading && liveStatus !== 'connecting' && (
          <p className="py-6 text-center text-sm text-[var(--dm-ink-soft)]">
            {mode === 'live' ? t.liveEmptyHint : t.emptyHint}
          </p>
        )}

        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          const showTrans = Boolean(openTranslations[msg.id]);
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-[10px] px-4 py-2.5 text-sm shadow-[0_1px_0_rgba(15,23,42,0.05)] ${
                  isUser
                    ? 'bg-[#1D4ED8] text-white'
                    : 'border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] text-[var(--dm-ink)]'
                }`}
              >
                <div className="mb-1 flex items-center justify-between gap-3">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider ${
                      isUser ? 'text-[#BAE6FD]' : 'text-[var(--dm-oxblood)]'
                    }`}
                  >
                    {isUser ? t.youLabel : `${t.partnerLabel} (${level})`}
                  </span>
                  {!isUser && (
                    <div className="flex items-center gap-1.5">
                      {typeof msg.latencyMs === 'number' && (
                        <span className="rounded-[6px] bg-[var(--dm-gold-soft)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--dm-ink-soft)]">
                          ⚡ {(msg.latencyMs / 1000).toFixed(1)}s
                        </span>
                      )}
                      {!msg.streaming && msg.text && (
                        <button
                          type="button"
                          onClick={() => speakGerman(msg.text, speechRate, false)}
                          className="rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2 py-0.5 text-xs font-semibold text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]"
                          title="Listen in German"
                        >
                          🔊
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div className="leading-relaxed">
                  {msg.text || (msg.streaming ? t.sending : '')}
                  {msg.streaming && msg.text && (
                    <span className="ml-1 inline-block h-3.5 w-1.5 animate-pulse bg-[var(--dm-oxblood)] align-middle" />
                  )}
                </div>

                {!isUser && !msg.streaming && msg.translation && (
                  <div className="mt-2">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenTranslations((prev) => ({
                          ...prev,
                          [msg.id]: !prev[msg.id],
                        }))
                      }
                      className="text-[11px] font-semibold text-[var(--dm-oxblood)] hover:underline"
                    >
                      {showTrans ? t.hideTranslation : t.showTranslation}
                    </button>
                    {showTrans && (
                      <div className="mt-1 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper)] px-2.5 py-1.5 text-xs text-[var(--dm-ink-soft)]">
                        {msg.translation}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {isUser && (msg.correction || msg.improvedGerman) && (
                <div className="mt-1.5 max-w-[88%] rounded-[10px] border border-[var(--dm-line)] bg-[var(--dm-gold-soft)] px-3 py-2 text-xs text-[var(--dm-ink)]">
                  <span className="font-bold text-[var(--dm-oxblood)]">💡 {t.mentorTip}: </span>
                  {msg.correction && <span>{msg.correction} </span>}
                  {msg.improvedGerman && (
                    <span className="mt-1 flex flex-wrap items-center gap-1.5 font-semibold text-[var(--dm-ink)]">
                      <span>
                        {t.betterGerman} „{msg.improvedGerman}“
                      </span>
                      <button
                        type="button"
                        onClick={() => speakGerman(msg.improvedGerman!, speechRate, false)}
                        className="rounded-[6px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-1.5 py-0.5 text-[11px]"
                      >
                        🔊
                      </button>
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Suggested quick replies in Text & Tips mode */}
      {mode === 'text' &&
        latestPartnerMsg?.suggestedResponses &&
        latestPartnerMsg.suggestedResponses.length > 0 && (
          <div className="mt-3">
            <div className="mb-1.5 text-[11px] font-semibold text-[var(--dm-ink-soft)]">
              {t.replyIdeas}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {latestPartnerMsg.suggestedResponses.map((idea, idx) => (
                <button
                  key={`${latestPartnerMsg.id}-idea-${idx}`}
                  type="button"
                  disabled={loading}
                  onClick={() => handleSendMessage(idea)}
                  className="rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-gold-soft)] px-3 py-1 text-xs font-semibold text-[var(--dm-ink)] transition hover:border-[var(--dm-oxblood)] disabled:opacity-50"
                >
                  {idea}
                </button>
              ))}
            </div>
          </div>
        )}

      {errorMsg && (
        <div className="mt-3 rounded-[8px] border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300">
          {errorMsg}
        </div>
      )}

      {/* Voice + text input bar */}
      {(mode === 'text' || liveActive) && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="mt-3 flex flex-wrap items-center gap-2"
        >
          {mode === 'text' && micSupported && (
            <button
              type="button"
              disabled={loading}
              onClick={toggleMic}
              className={`font-display rounded-[8px] border px-3.5 py-2.5 text-xs font-semibold transition ${
                isListening
                  ? 'border-[var(--dm-oxblood)] bg-[var(--dm-oxblood)]/15 text-[var(--dm-oxblood)] animate-pulse'
                  : 'border-[var(--dm-line)] bg-[var(--dm-gold-soft)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
              }`}
            >
              {isListening ? `⏹ ${t.micStop}` : `🎤 ${t.micStart}`}
            </button>
          )}

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              mode === 'live'
                ? t.liveInputPlaceholder
                : isListening
                  ? t.micListening
                  : t.inputPlaceholder
            }
            maxLength={800}
            disabled={mode === 'text' ? loading : liveStatus === 'connecting'}
            className="min-w-[200px] flex-1 rounded-[8px] border border-[var(--dm-line)] bg-[var(--dm-paper-raised)] px-3.5 py-2.5 text-sm text-[var(--dm-ink)] focus:border-[var(--dm-oxblood)] focus:outline-none"
          />

          <button
            type="submit"
            disabled={
              !inputText.trim() ||
              (mode === 'text' ? loading : !liveActive || liveStatus === 'connecting')
            }
            className="btn small disabled:opacity-50"
          >
            {loading ? t.sending : t.sendBtn}
          </button>
        </form>
      )}
    </div>
  );
}

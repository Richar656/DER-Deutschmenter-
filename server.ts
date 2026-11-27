import 'dotenv/config';
import crypto from 'crypto';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth as getAdminAuth, type DecodedIdToken } from 'firebase-admin/auth';
import { GoogleGenAI, type LiveServerMessage, Modality, ThinkingLevel, Type } from '@google/genai';
import nodemailer from 'nodemailer';
import Stripe from 'stripe';
import { WebSocket, WebSocketServer } from 'ws';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
type AdminCefrLevel = CefrLevel | 'ALL';
type AdminCategory = 'lesson' | 'grammar' | 'exam' | 'announcement' | 'general';
type UiLang = 'en' | 'fr' | 'de';

interface ChatTurnInput {
  role: 'user' | 'model';
  text: string;
}

interface SpeakingChatBody {
  action?: 'start' | 'reply';
  level?: string;
  uiLang?: string;
  scenario?: string;
  message?: string;
  history?: unknown;
}

interface AdminAssistantBody {
  taskType?: string;
  cefrLevel?: string;
  uiLang?: string;
  prompt?: string;
  history?: unknown;
}

const VALID_LEVELS = new Set<CefrLevel>(['A1', 'A2', 'B1', 'B2', 'C1']);
const VALID_ADMIN_LEVELS = new Set<AdminCefrLevel>(['A1', 'A2', 'B1', 'B2', 'C1', 'ALL']);
const VALID_ADMIN_CATEGORIES = new Set<AdminCategory>([
  'lesson',
  'grammar',
  'exam',
  'announcement',
  'general',
]);
const VALID_LANGS = new Set<UiLang>(['en', 'fr', 'de']);
const INITIAL_ADMIN_EMAIL = 'njirichardngwa66@gmail.com';

const LEVEL_GUIDANCE: Record<CefrLevel, string> = {
  A1: 'Use very simple, short everyday German sentences (Präsens, basic questions, core A1 words, clear du/Sie forms). Speak slowly and warmly like a patient beginner tutor.',
  A2: 'Use straightforward everyday German (Präsens, Perfekt, modal verbs, simple weil/dass clauses, everyday topics like work, health, housing, travel).',
  B1: 'Use natural intermediate German with connected sentences, Nebensätze (weil, obwohl, damit, wenn), Präteritum/Konjunktiv II for politeness, and everyday/work discussions.',
  B2: 'Use fluent, nuanced upper-intermediate German with richer vocabulary, connectors (deshalb, trotzdem, einerseits/andererseits), passive voice, and structured opinions.',
  C1: 'Use idiomatic, sophisticated C1 German suitable for academic, professional, or cultural debates, including nuanced expressions, modal particles, and complex syntax.',
};

const FEEDBACK_LANG_NAME: Record<UiLang, string> = {
  en: 'English',
  fr: 'French',
  de: 'simple, clear German',
};

function loadFirebaseProjectId(): string {
  try {
    const cfgPath = path.join(__dirname, 'firebase-applet-config.json');
    const raw = fs.readFileSync(cfgPath, 'utf-8');
    const parsed = JSON.parse(raw) as { projectId?: unknown };
    if (typeof parsed.projectId === 'string' && parsed.projectId.trim()) {
      return parsed.projectId.trim();
    }
  } catch (err) {
    console.error('Could not read firebase-applet-config.json:', err);
  }
  return '';
}

function getFirebaseAdminAuth() {
  const projectId = loadFirebaseProjectId();
  const adminApp = getApps().length
    ? getApp()
    : initializeApp(projectId ? { projectId } : undefined);
  return getAdminAuth(adminApp);
}

function getAdminEmailAllowlist(): Set<string> {
  const list = new Set<string>([INITIAL_ADMIN_EMAIL]);
  const extra = process.env.ADMIN_EMAILS;
  if (typeof extra === 'string' && extra.trim()) {
    for (const part of extra.split(',')) {
      const normalized = part.trim().toLowerCase();
      if (normalized) list.add(normalized);
    }
  }
  return list;
}

function isDecodedTokenAdmin(decoded: DecodedIdToken | null): boolean {
  if (!decoded || decoded.email_verified !== true || typeof decoded.email !== 'string') {
    return false;
  }
  return getAdminEmailAllowlist().has(decoded.email.trim().toLowerCase());
}

async function verifyBearerToken(req: Request): Promise<DecodedIdToken | null> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) return null;
  try {
    return await getFirebaseAdminAuth().verifyIdToken(token);
  } catch {
    return null;
  }
}

let cachedGeminiClient: GoogleGenAI | null = null;
let cachedGeminiKey = '';

let cachedStripeClient: Stripe | null = null;
let cachedStripeKey = '';

const DEFAULT_LEVEL_PRICES_FCFA: Record<CefrLevel, number> = {
  A1: 5000,
  A2: 6000,
  B1: 7000,
  B2: 8000,
  C1: 10000,
};

function getStripeClient(): Stripe | null {
  const key = (process.env.STRIPE_SECRET_KEY || '').trim();
  if (!key) return null;
  if (!cachedStripeClient || cachedStripeKey !== key) {
    cachedStripeKey = key;
    cachedStripeClient = new Stripe(key);
  }
  return cachedStripeClient;
}

function loadFirebaseAppletMeta(): { projectId: string; databaseId: string } {
  try {
    const cfgPath = path.join(__dirname, 'firebase-applet-config.json');
    const raw = fs.readFileSync(cfgPath, 'utf-8');
    const parsed = JSON.parse(raw) as { projectId?: unknown; firestoreDatabaseId?: unknown };
    const projectId = typeof parsed.projectId === 'string' ? parsed.projectId.trim() : '';
    const databaseId =
      typeof parsed.firestoreDatabaseId === 'string' && parsed.firestoreDatabaseId.trim()
        ? parsed.firestoreDatabaseId.trim()
        : '(default)';
    return { projectId, databaseId };
  } catch {
    return { projectId: '', databaseId: '(default)' };
  }
}

async function getAuthoritativeLevelPriceFcfa(level: CefrLevel): Promise<number> {
  const fallback = DEFAULT_LEVEL_PRICES_FCFA[level];
  const { projectId, databaseId } = loadFirebaseAppletMeta();
  if (!projectId || projectId === 'remixed-project-id') return fallback;
  const fieldName = `price${level}`;
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 2500);
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/${encodeURIComponent(databaseId)}/documents/courseSettings/global`;
    const resp = await fetch(url, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!resp.ok) return fallback;
    const json = (await resp.json()) as {
      fields?: Record<string, { integerValue?: string; doubleValue?: number }>;
    };
    const rawVal = json.fields?.[fieldName]?.integerValue ?? json.fields?.[fieldName]?.doubleValue;
    const num = Number(rawVal);
    if (Number.isFinite(num) && num >= 500 && num <= 500000) {
      return Math.round(num);
    }
  } catch {
    // Fall back to default level pricing
  }
  return fallback;
}

function resolveAppOrigin(req: Request): string {
  const envUrl = (process.env.APP_URL || '').trim();
  if (envUrl && envUrl !== 'MY_APP_URL') {
    try {
      const parsed = new URL(envUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      // Ignore malformed APP_URL
    }
  }
  const protoHeader = String(req.headers['x-forwarded-proto'] || req.protocol || 'https')
    .split(',')[0]
    .trim()
    .toLowerCase();
  const protocol = protoHeader === 'http' ? 'http' : 'https';
  const rawHost = String(req.headers['x-forwarded-host'] || req.get('host') || '')
    .split(',')[0]
    .trim();
  const safeHost = /^[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(rawHost) ? rawHost : 'localhost:3000';
  return `${protocol}://${safeHost}`;
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  if (!cachedGeminiClient || cachedGeminiKey !== apiKey) {
    cachedGeminiKey = apiKey;
    cachedGeminiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedGeminiClient;
}

function getGeminiLiveClient(apiVersion: 'v1beta' | 'v1alpha'): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion,
    httpOptions: {
      apiVersion,
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getGeminiTtsClient(apiVersion: 'v1beta' | 'v1alpha' = 'v1beta'): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion,
    httpOptions: {
      apiVersion,
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function sanitizeHistory(raw: unknown, maxLen = 1000): ChatTurnInput[] {
  if (!Array.isArray(raw)) return [];
  const cleaned: ChatTurnInput[] = [];
  for (const item of raw.slice(-16)) {
    if (!item || typeof item !== 'object') continue;
    const role = (item as { role?: unknown }).role;
    const text = (item as { text?: unknown }).text;
    if ((role === 'user' || role === 'model') && typeof text === 'string') {
      const trimmed = text.trim().slice(0, maxLen);
      if (trimmed) {
        cleaned.push({ role, text: trimmed });
      }
    }
  }
  return cleaned;
}

function extractErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (err && typeof err === 'object') {
    const obj = err as { message?: unknown; error?: unknown; reason?: unknown };
    if (typeof obj.message === 'string' && obj.message.trim()) return obj.message;
    if (obj.error) return extractErrorMessage(obj.error);
    if (typeof obj.reason === 'string' && obj.reason.trim()) return obj.reason;
  }
  return String(err ?? '');
}

function parseErrorStatus(err: unknown): { status: number; message: string } {
  const rawMessage = extractErrorMessage(err);
  if (rawMessage.includes('API_KEY_INVALID') || rawMessage.includes('PERMISSION_DENIED')) {
    return {
      status: 403,
      message: 'Invalid or missing Gemini API key. Check Settings > Secrets.',
    };
  }
  if (rawMessage.includes('RESOURCE_EXHAUSTED') || rawMessage.includes('429')) {
    return {
      status: 429,
      message: 'Rate limit reached. Please wait a moment and try again.',
    };
  }
  if (rawMessage.includes('GEMINI_API_KEY is not configured')) {
    return {
      status: 500,
      message: 'Server Gemini API key is not configured in Settings > Secrets.',
    };
  }
  if (rawMessage.includes('404') || rawMessage.includes('NOT_FOUND')) {
    return {
      status: 404,
      message: 'Requested Gemini model is temporarily unavailable for this API key.',
    };
  }
  return {
    status: 502,
    message: 'Could not generate a response right now. Please try again.',
  };
}

async function createApp() {
  const app = express();

  app.post(
    '/api/exams/evaluate',
    express.json({ limit: '1mb' }),
    async (req: Request, res: Response) => {
      const decoded = await verifyBearerToken(req);
      if (!decoded || decoded.email_verified !== true) {
        res.status(401).json({ error: 'Verified authentication required.' });
        return;
      }

      const body = (req.body ?? {}) as {
        level?: string;
        uiLang?: string;
        examTitle?: string;
        writingPrompt?: string;
        writingText?: string;
        speakingPrompt?: string;
        speakingTranscript?: string;
        speakingAudioBase64?: string;
        speakingMimeType?: string;
      };

      const level: CefrLevel = VALID_LEVELS.has(body.level as CefrLevel)
        ? (body.level as CefrLevel)
        : 'A1';
      const uiLang: UiLang = VALID_LANGS.has(body.uiLang as UiLang)
        ? (body.uiLang as UiLang)
        : 'fr';
      const examTitle =
        typeof body.examTitle === 'string' && body.examTitle.trim()
          ? body.examTitle.trim().slice(0, 140)
          : `${level} Checkpoint Exam`;
      const writingPrompt =
        typeof body.writingPrompt === 'string' && body.writingPrompt.trim()
          ? body.writingPrompt.trim().slice(0, 1000)
          : `CEFR ${level} writing task`;
      const writingText =
        typeof body.writingText === 'string' ? body.writingText.trim().slice(0, 4000) : '';
      const speakingPrompt =
        typeof body.speakingPrompt === 'string' && body.speakingPrompt.trim()
          ? body.speakingPrompt.trim().slice(0, 1000)
          : `CEFR ${level} speaking task`;
      const speakingTranscript =
        typeof body.speakingTranscript === 'string'
          ? body.speakingTranscript.trim().slice(0, 4000)
          : '';

      let rawBase64 =
        typeof body.speakingAudioBase64 === 'string' ? body.speakingAudioBase64.trim() : '';
      if (rawBase64.includes(',')) {
        rawBase64 = rawBase64.slice(rawBase64.indexOf(',') + 1);
      }
      rawBase64 = rawBase64.replace(/[^A-Za-z0-9+/=]/g, '');
      const hasAudio = rawBase64.length > 64 && rawBase64.length <= 450000;

      const rawMime =
        typeof body.speakingMimeType === 'string'
          ? body.speakingMimeType.split(';')[0].trim().toLowerCase()
          : 'audio/webm';
      const allowedMimes = new Set([
        'audio/webm',
        'audio/ogg',
        'audio/mp4',
        'audio/mpeg',
        'audio/wav',
        'audio/aac',
      ]);
      const speakingMimeType = allowedMimes.has(rawMime) ? rawMime : 'audio/webm';

      const systemInstruction = [
        `You are an experienced Goethe / telc / ÖSD German examiner evaluating CEFR ${level} exam parts (${examTitle}).`,
        `Write all comments and advice in ${FEEDBACK_LANG_NAME[uiLang]}, while quoting German words/corrections in accurate German.`,
        'Grade TWO parts strictly out of 25 points each (integers 0..25):',
        `1) Schreiben (/25) based on CEFR ${level} criteria (task completion, register du/Sie, vocabulary, grammar). If writing text is empty or under 5 words, score 0..2 and give encouraging corrections.`,
        `2) Sprechen (/25) based on CEFR ${level} criteria (pronunciation/fluency from the attached audio if present, relevance to prompt, grammar/vocabulary). If neither audio nor transcript is provided, score 0..2 and note that no spoken answer was recorded.`,
        'For EACH skill, return 3 to 5 specific, actionable corrections/comments AND one short practical advice string.',
      ].join('\n');

      const parts: Array<
        | { text: string }
        | { inlineData: { mimeType: string; data: string } }
      > = [
        {
          text: [
            `=== SCHREIBEN PROMPT (${level}) ===`,
            writingPrompt,
            `=== STUDENT WRITING TEXT ===`,
            writingText || '(No writing text submitted)',
            '',
            `=== SPRECHEN PROMPT (${level}) ===`,
            speakingPrompt,
            `=== STUDENT SPOKEN TRANSCRIPT / NOTES ===`,
            speakingTranscript || (hasAudio ? '(See attached audio recording)' : '(No transcript submitted)'),
          ].join('\n'),
        },
      ];

      if (hasAudio) {
        parts.push({
          inlineData: {
            mimeType: speakingMimeType,
            data: rawBase64,
          },
        });
      }

      try {
        const ai = getGeminiClient();
        const response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: [{ role: 'user', parts }],
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                writingScore: {
                  type: Type.INTEGER,
                  description: 'Score from 0 to 25 for the Writing (Schreiben) part.',
                },
                writingComments: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: '3 to 5 concrete corrections or comments for Schreiben.',
                },
                writingAdvice: {
                  type: Type.STRING,
                  description: 'Short practical advice for Schreiben.',
                },
                speakingScore: {
                  type: Type.INTEGER,
                  description: 'Score from 0 to 25 for the Speaking (Sprechen) part.',
                },
                speakingComments: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: '3 to 5 concrete corrections or comments for Sprechen.',
                },
                speakingAdvice: {
                  type: Type.STRING,
                  description: 'Short practical advice for Sprechen.',
                },
              },
              required: [
                'writingScore',
                'writingComments',
                'writingAdvice',
                'speakingScore',
                'speakingComments',
                'speakingAdvice',
              ],
            },
          },
        });

        const rawText = (response.text ?? '').trim();
        if (!rawText) {
          res.status(503).json({ aiUnavailable: true, error: 'Empty AI grading response.' });
          return;
        }

        const parsed = JSON.parse(rawText) as {
          writingScore?: unknown;
          writingComments?: unknown;
          writingAdvice?: unknown;
          speakingScore?: unknown;
          speakingComments?: unknown;
          speakingAdvice?: unknown;
        };

        const clampScore = (val: unknown, emptyInput: boolean) => {
          if (emptyInput) return 0;
          if (typeof val === 'number' && Number.isFinite(val)) {
            return Math.max(0, Math.min(25, Math.round(val)));
          }
          return 12;
        };

        const sanitizeComments = (arr: unknown, fallback: string[]) => {
          if (!Array.isArray(arr)) return fallback;
          const clean = arr
            .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
            .map((s) => s.trim().slice(0, 380))
            .slice(0, 5);
          return clean.length > 0 ? clean : fallback;
        };

        const writingEmpty = writingText.length < 3;
        const speakingEmpty = !hasAudio && speakingTranscript.length < 3;

        res.json({
          writingScore: clampScore(parsed.writingScore, writingEmpty),
          writingComments: sanitizeComments(parsed.writingComments, [
            'Vérifiez la structure complète de votre réponse selon la consigne.',
            'Contrôlez la place du verbe conjugué dans la phrase principale et la subordonnée.',
            'Relisez les accords de genre et de cas (der/die/das, Akkusativ/Dativ).',
          ]),
          writingAdvice:
            typeof parsed.writingAdvice === 'string' && parsed.writingAdvice.trim()
              ? parsed.writingAdvice.trim().slice(0, 750)
              : 'Continuez à pratiquer des phrases courtes et précises avant d’allonger vos paragraphes.',
          speakingScore: clampScore(parsed.speakingScore, speakingEmpty),
          speakingComments: sanitizeComments(parsed.speakingComments, [
            'Veillez à articuler clairement chaque mot et les fins de verbes.',
            'Utilisez des connecteurs simples pour relier vos idées à l’oral.',
            'Répondez directement à chaque point demandé dans la consigne.',
          ]),
          speakingAdvice:
            typeof parsed.speakingAdvice === 'string' && parsed.speakingAdvice.trim()
              ? parsed.speakingAdvice.trim().slice(0, 750)
              : 'Enregistrez-vous 1 minute par jour sur des sujets quotidiens pour gagner en fluidité.',
        });
      } catch (err) {
        console.error('Exam AI evaluation error (falling back to pending_review):', err);
        res.status(503).json({
          aiUnavailable: true,
          error: 'AI grading unavailable; submission queued for manual admin review.',
        });
      }
    },
  );

  app.post(
    '/api/admin/exams/generate-correction',
    express.json({ limit: '1mb' }),
    async (req: Request, res: Response) => {
      const decoded = await verifyBearerToken(req);
      if (!decoded) {
        res.status(401).json({ error: 'Authentication required.' });
        return;
      }
      if (!isDecodedTokenAdmin(decoded)) {
        res.status(403).json({ error: 'Admin access required.' });
        return;
      }

      const body = (req.body ?? {}) as {
        level?: string;
        uiLang?: string;
        examType?: string;
        checkpointNumber?: number;
        examTitle?: string;
        studentName?: string;
        readingScore?: number;
        listeningScore?: number;
        writingPrompt?: string;
        writingText?: string;
        speakingPrompt?: string;
        speakingTranscript?: string;
        speakingAudioDataUrl?: string;
      };

      const level: CefrLevel = VALID_LEVELS.has(body.level as CefrLevel)
        ? (body.level as CefrLevel)
        : 'A1';
      const uiLang: UiLang = VALID_LANGS.has(body.uiLang as UiLang)
        ? (body.uiLang as UiLang)
        : 'fr';
      const examType = body.examType === 'final' ? 'final' : 'checkpoint';
      const cpNum =
        typeof body.checkpointNumber === 'number' && Number.isFinite(body.checkpointNumber)
          ? Math.max(0, Math.min(10, Math.floor(body.checkpointNumber)))
          : 0;
      const examTitle =
        typeof body.examTitle === 'string' && body.examTitle.trim()
          ? body.examTitle.trim().slice(0, 140)
          : examType === 'final'
            ? `Final Exam ${level}`
            : `Checkpoint ${cpNum} · ${level}`;
      const studentName =
        typeof body.studentName === 'string' && body.studentName.trim()
          ? body.studentName.trim().slice(0, 80)
          : 'Student';
      const readingScore =
        typeof body.readingScore === 'number' && Number.isFinite(body.readingScore)
          ? Math.max(0, Math.min(25, Math.round(body.readingScore)))
          : 0;
      const listeningScore =
        typeof body.listeningScore === 'number' && Number.isFinite(body.listeningScore)
          ? Math.max(0, Math.min(25, Math.round(body.listeningScore)))
          : 0;
      const writingPrompt =
        typeof body.writingPrompt === 'string' && body.writingPrompt.trim()
          ? body.writingPrompt.trim().slice(0, 1000)
          : `CEFR ${level} writing task`;
      const writingText =
        typeof body.writingText === 'string' ? body.writingText.trim().slice(0, 4000) : '';
      const speakingPrompt =
        typeof body.speakingPrompt === 'string' && body.speakingPrompt.trim()
          ? body.speakingPrompt.trim().slice(0, 1000)
          : `CEFR ${level} speaking task`;
      const speakingTranscript =
        typeof body.speakingTranscript === 'string'
          ? body.speakingTranscript.trim().slice(0, 4000)
          : '';

      let speakingMimeType = 'audio/webm';
      let rawBase64 = '';
      if (typeof body.speakingAudioDataUrl === 'string' && body.speakingAudioDataUrl.length <= 450000) {
        const rawUrl = body.speakingAudioDataUrl.trim();
        const commaIdx = rawUrl.indexOf(',');
        if (commaIdx > 0) {
          const header = rawUrl.slice(0, commaIdx).toLowerCase();
          const mimeMatch = header.match(/^data:(audio\/[a-z0-9.+-]+)/);
          const allowedMimes = new Set([
            'audio/webm',
            'audio/ogg',
            'audio/mp4',
            'audio/mpeg',
            'audio/wav',
            'audio/aac',
          ]);
          if (mimeMatch && allowedMimes.has(mimeMatch[1])) {
            speakingMimeType = mimeMatch[1];
          }
          rawBase64 = rawUrl.slice(commaIdx + 1).replace(/[^A-Za-z0-9+/=]/g, '');
        }
      }
      const hasAudio = rawBase64.length > 64 && rawBase64.length <= 450000;

      const systemInstruction = [
        `You are the Admin AI Examiner for "DER Deutschmentor", assisting the administrator in generating the official result and detailed correction for ${studentName}'s CEFR ${level} exam (${examTitle}).`,
        `Write all feedback, corrections, and overall summary in ${FEEDBACK_LANG_NAME[uiLang]}, quoting the learner's German phrases and exact corrected German forms clearly.`,
        `Objective part scores already recorded: Lesen = ${readingScore}/25, Hören = ${listeningScore}/25.`,
        'Evaluate:',
        '1) Schreiben (/25 integer 0..25): task completion, register (du/Sie), vocabulary, grammar (cases, verb position, Perfekt/Dativ/Nebensätze as applicable). Return 3 to 5 detailed corrections + 1 practical advice string.',
        '2) Sprechen (/25 integer 0..25): evaluate attached audio (if present) and/or spoken transcript for pronunciation, fluency, prompt relevance, and grammar. Return 3 to 5 detailed corrections + 1 practical advice string.',
        '3) overallCorrectionSummary (max 900 chars): a warm, authoritative examiner summary ready to send to the student after admin verification, covering strengths, key corrections, and next study steps.',
      ].join('\n');

      const parts: Array<
        | { text: string }
        | { inlineData: { mimeType: string; data: string } }
      > = [
        {
          text: [
            `=== EXAM: ${examTitle} (CEFR ${level}, ${examType}) ===`,
            `Student: ${studentName} | Lesen: ${readingScore}/25 | Hören: ${listeningScore}/25`,
            '',
            `=== SCHREIBEN PROMPT ===`,
            writingPrompt,
            `=== STUDENT WRITING TEXT ===`,
            writingText || '(No writing text submitted)',
            '',
            `=== SPRECHEN PROMPT ===`,
            speakingPrompt,
            `=== STUDENT SPOKEN TRANSCRIPT / NOTES ===`,
            speakingTranscript || (hasAudio ? '(See attached audio recording)' : '(No spoken transcript submitted)'),
          ].join('\n'),
        },
      ];

      if (hasAudio) {
        parts.push({
          inlineData: {
            mimeType: speakingMimeType,
            data: rawBase64,
          },
        });
      }

      try {
        const ai = getGeminiClient();
        const response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: [{ role: 'user', parts }],
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                writingScore: {
                  type: Type.INTEGER,
                  description: 'Score from 0 to 25 for Schreiben.',
                },
                writingComments: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: '3 to 5 detailed corrections for Schreiben.',
                },
                writingAdvice: {
                  type: Type.STRING,
                  description: 'Concise practical advice for Schreiben.',
                },
                speakingScore: {
                  type: Type.INTEGER,
                  description: 'Score from 0 to 25 for Sprechen.',
                },
                speakingComments: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: '3 to 5 detailed corrections for Sprechen.',
                },
                speakingAdvice: {
                  type: Type.STRING,
                  description: 'Concise practical advice for Sprechen.',
                },
                overallCorrectionSummary: {
                  type: Type.STRING,
                  description: 'Official examiner summary & correction note for the student.',
                },
              },
              required: [
                'writingScore',
                'writingComments',
                'writingAdvice',
                'speakingScore',
                'speakingComments',
                'speakingAdvice',
                'overallCorrectionSummary',
              ],
            },
          },
        });

        const rawText = (response.text ?? '').trim();
        if (!rawText) {
          res.status(502).json({ error: 'Empty response from Admin AI model.' });
          return;
        }

        const parsed = JSON.parse(rawText) as {
          writingScore?: unknown;
          writingComments?: unknown;
          writingAdvice?: unknown;
          speakingScore?: unknown;
          speakingComments?: unknown;
          speakingAdvice?: unknown;
          overallCorrectionSummary?: unknown;
        };

        const writingEmpty = writingText.length < 3;
        const speakingEmpty = !hasAudio && speakingTranscript.length < 3;
        const clampScore = (val: unknown, emptyInput: boolean) => {
          if (emptyInput) return 0;
          if (typeof val === 'number' && Number.isFinite(val)) {
            return Math.max(0, Math.min(25, Math.round(val)));
          }
          return 12;
        };
        const sanitizeComments = (arr: unknown, fallback: string[]) => {
          if (!Array.isArray(arr)) return fallback;
          const clean = arr
            .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
            .map((s) => s.trim().slice(0, 380))
            .slice(0, 6);
          return clean.length > 0 ? clean : fallback;
        };

        res.json({
          writingScore: clampScore(parsed.writingScore, writingEmpty),
          writingComments: sanitizeComments(parsed.writingComments, [
            'Vérifiez la structure complète de votre réponse et la place du verbe conjugué.',
          ]),
          writingAdvice:
            typeof parsed.writingAdvice === 'string' && parsed.writingAdvice.trim()
              ? parsed.writingAdvice.trim().slice(0, 780)
              : 'Relisez systématiquement les accords, les articles et la place du verbe.',
          speakingScore: clampScore(parsed.speakingScore, speakingEmpty),
          speakingComments: sanitizeComments(parsed.speakingComments, [
            'Articulez clairement et utilisez des connecteurs simples pour structurer votre réponse.',
          ]),
          speakingAdvice:
            typeof parsed.speakingAdvice === 'string' && parsed.speakingAdvice.trim()
              ? parsed.speakingAdvice.trim().slice(0, 780)
              : 'Pratiquez à voix haute 5 minutes par jour avec des phrases complètes.',
          overallCorrectionSummary:
            typeof parsed.overallCorrectionSummary === 'string' &&
            parsed.overallCorrectionSummary.trim()
              ? parsed.overallCorrectionSummary.trim().slice(0, 950)
              : '',
        });
      } catch (err) {
        console.error('Admin AI exam correction error:', err);
        const mapped = parseErrorStatus(err);
        res.status(mapped.status).json({ error: mapped.message });
      }
    },
  );

  app.use(express.json({ limit: '64kb' }));

  const escapeHtml = (input: string): string =>
    input
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const getMailTransportConfig = () => {
    const resendKey = (process.env.RESEND_API_KEY || '').trim();
    const smtpHost = (process.env.SMTP_HOST || '').trim();
    const smtpPort = Number(process.env.SMTP_PORT || '587') || 587;
    const smtpUser = (process.env.SMTP_USER || '').trim();
    const smtpPass = (process.env.SMTP_PASS || '').trim();
    const smtpFrom =
      (process.env.SMTP_FROM || '').trim() ||
      (smtpUser ? `DER Deutschmentor <${smtpUser}>` : 'DER Deutschmentor <onboarding@resend.dev>');

    const hasResend = Boolean(resendKey);
    const hasSmtp = Boolean(smtpHost && smtpUser && smtpPass);
    return {
      configured: hasResend || hasSmtp,
      provider: hasResend ? 'resend' : hasSmtp ? 'smtp' : 'none',
      resendKey,
      smtpHost,
      smtpPort,
      smtpUser,
      smtpPass,
      smtpFrom,
    };
  };

  app.get('/api/admin/email-config', async (req: Request, res: Response) => {
    const decoded = await verifyBearerToken(req);
    if (!decoded) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    if (!isDecodedTokenAdmin(decoded)) {
      res.status(403).json({ error: 'Admin access required.' });
      return;
    }
    const cfg = getMailTransportConfig();
    res.json({
      configured: cfg.configured,
      provider: cfg.provider,
    });
  });

  interface ServerAppDownloadRecord {
    id: string;
    userId: string;
    userName: string;
    userEmail: string;
    isGuest: boolean;
    eventType: 'pwa_installed' | 'install_started';
    platform: 'android' | 'ios' | 'desktop' | 'unknown';
    source: 'banner' | 'topbar' | 'drawer' | 'store_badge' | 'browser_prompt';
    lang: UiLang;
    userAgent: string;
    acknowledgedByAdmin: boolean;
    createdAtMs: number;
  }

  const APP_DOWNLOADS_STORE_PATH = path.resolve(__dirname, '.data', 'app-downloads.json');
  const VALID_DL_EVENTS = new Set(['pwa_installed', 'install_started']);
  const VALID_DL_PLATFORMS = new Set(['android', 'ios', 'desktop', 'unknown']);
  const VALID_DL_SOURCES = new Set(['banner', 'topbar', 'drawer', 'store_badge', 'browser_prompt']);
  let downloadStoreQueue: Promise<unknown> = Promise.resolve();
  const recentNotifyEmailByIp = new Map<string, number>();

  const readAppDownloadsStore = async (): Promise<ServerAppDownloadRecord[]> => {
    try {
      const raw = await fs.promises.readFile(APP_DOWNLOADS_STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as ServerAppDownloadRecord[]) : [];
    } catch {
      return [];
    }
  };

  const mutateAppDownloadsStore = <T>(
    mutator: (list: ServerAppDownloadRecord[]) => { list: ServerAppDownloadRecord[]; result: T },
  ): Promise<T> => {
    const task = downloadStoreQueue.then(async () => {
      const existing = await readAppDownloadsStore();
      const { list, result } = mutator(existing);
      const trimmed = list.slice(0, 250);
      await fs.promises.mkdir(path.dirname(APP_DOWNLOADS_STORE_PATH), { recursive: true });
      await fs.promises.writeFile(
        APP_DOWNLOADS_STORE_PATH,
        JSON.stringify(trimmed, null, 2),
        'utf-8',
      );
      return result;
    });
    downloadStoreQueue = task.catch(() => undefined);
    return task;
  };

  const sendAdminDownloadEmail = async (record: ServerAppDownloadRecord): Promise<void> => {
    const mailCfg = getMailTransportConfig();
    if (!mailCfg.configured) return;

    const actionLabel =
      record.eventType === 'pwa_installed' ? 'App Installed' : 'Download / Install Initiated';
    const who = record.isGuest
      ? `Guest Visitor (${record.platform})`
      : `${record.userName} (${record.userEmail})`;
    const subject = `DER Deutschmentor · ${actionLabel} (${record.platform.toUpperCase()})`;
    const timeStr = new Date(record.createdAtMs).toISOString();
    const text = [
      `DER Deutschmentor — App Download Notification`,
      `Event: ${actionLabel}`,
      `User: ${who}`,
      `Platform: ${record.platform}`,
      `Source: ${record.source}`,
      `Language: ${record.lang}`,
      `Time: ${timeStr}`,
    ].join('\n');

    const html = `<!doctype html>
<html>
  <body style="margin:0;padding:20px;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0f172a;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #dbe4f0;border-radius:12px;overflow:hidden;">
      <div style="background:#1d4ed8;color:#ffffff;padding:16px 20px;">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;opacity:0.9;">DER Deutschmentor · App Download Alert</div>
        <h2 style="margin:4px 0 0;font-size:18px;">${escapeHtml(actionLabel)}</h2>
      </div>
      <div style="padding:18px 20px;font-size:13.5px;line-height:1.6;">
        <p style="margin:0 0 8px;"><strong>User:</strong> ${escapeHtml(who)}</p>
        <p style="margin:0 0 8px;"><strong>Platform:</strong> ${escapeHtml(record.platform)}</p>
        <p style="margin:0 0 8px;"><strong>Source:</strong> ${escapeHtml(record.source)}</p>
        <p style="margin:0 0 8px;"><strong>Language:</strong> ${escapeHtml(record.lang.toUpperCase())}</p>
        <p style="margin:0;"><strong>Timestamp:</strong> ${escapeHtml(timeStr)}</p>
      </div>
    </div>
  </body>
</html>`;

    try {
      if (mailCfg.provider === 'resend') {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 8000);
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${mailCfg.resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: mailCfg.smtpFrom,
            to: [INITIAL_ADMIN_EMAIL],
            subject,
            html,
            text,
          }),
          signal: ctrl.signal,
        });
        clearTimeout(timer);
        return;
      }

      const transporter = nodemailer.createTransport({
        host: mailCfg.smtpHost,
        port: mailCfg.smtpPort,
        secure: mailCfg.smtpPort === 465,
        auth: {
          user: mailCfg.smtpUser,
          pass: mailCfg.smtpPass,
        },
      });
      await transporter.sendMail({
        from: mailCfg.smtpFrom,
        to: INITIAL_ADMIN_EMAIL,
        subject,
        text,
        html,
      });
    } catch (err) {
      console.error('Admin app download email notification failed:', err);
    }
  };

  app.post('/api/app-downloads/notify', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as {
      downloadId?: unknown;
      eventType?: unknown;
      platform?: unknown;
      source?: unknown;
      lang?: unknown;
      userName?: unknown;
      userAgent?: unknown;
    };

    const rawId = typeof body.downloadId === 'string' ? body.downloadId.trim() : '';
    const downloadId = /^[a-zA-Z0-9_-]{6,128}$/.test(rawId)
      ? rawId
      : `dl_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;

    const eventType = VALID_DL_EVENTS.has(String(body.eventType))
      ? (body.eventType as 'pwa_installed' | 'install_started')
      : 'pwa_installed';
    const platform = VALID_DL_PLATFORMS.has(String(body.platform))
      ? (body.platform as 'android' | 'ios' | 'desktop' | 'unknown')
      : 'unknown';
    const source = VALID_DL_SOURCES.has(String(body.source))
      ? (body.source as 'banner' | 'topbar' | 'drawer' | 'store_badge' | 'browser_prompt')
      : 'banner';
    const lang: UiLang = VALID_LANGS.has(body.lang as UiLang) ? (body.lang as UiLang) : 'en';
    const userAgent = typeof body.userAgent === 'string' ? body.userAgent.trim().slice(0, 240) : '';

    const decoded = await verifyBearerToken(req);
    const isGuest = !decoded || decoded.email_verified !== true || typeof decoded.email !== 'string';
    const rawUserName =
      typeof body.userName === 'string' && body.userName.trim()
        ? body.userName.trim().slice(0, 80)
        : '';
    const userId = !isGuest && decoded?.uid ? decoded.uid : 'guest';
    const userEmail =
      !isGuest && typeof decoded?.email === 'string' ? decoded.email.trim().toLowerCase() : '';
    const userName = !isGuest
      ? rawUserName ||
        (typeof decoded?.name === 'string' && decoded.name.trim()
          ? decoded.name.trim().slice(0, 80)
          : userEmail.split('@')[0] || 'Learner')
      : rawUserName || 'Guest Visitor';

    const record: ServerAppDownloadRecord = {
      id: downloadId,
      userId,
      userName,
      userEmail,
      isGuest,
      eventType,
      platform,
      source,
      lang,
      userAgent,
      acknowledgedByAdmin: false,
      createdAtMs: Date.now(),
    };

    try {
      const outcome = await mutateAppDownloadsStore((list) => {
        if (list.some((item) => item.id === downloadId)) {
          return { list, result: { deduped: true } };
        }
        return { list: [record, ...list], result: { deduped: false } };
      });

      if (!outcome.deduped) {
        const ip = String(req.headers['x-forwarded-for'] || req.ip || 'unknown')
          .split(',')[0]
          .trim();
        const now = Date.now();
        const lastEmailAt = recentNotifyEmailByIp.get(ip) || 0;
        if (eventType === 'pwa_installed' || now - lastEmailAt > 120_000) {
          recentNotifyEmailByIp.set(ip, now);
          void sendAdminDownloadEmail(record);
        }
      }

      res.status(outcome.deduped ? 200 : 201).json({
        ok: true,
        deduped: outcome.deduped,
        id: downloadId,
      });
    } catch (err) {
      console.error('Failed to record app download notification:', err);
      res.status(500).json({ error: 'Failed to record app download event.' });
    }
  });

  app.get('/api/admin/app-downloads', async (req: Request, res: Response) => {
    const decoded = await verifyBearerToken(req);
    if (!decoded) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    if (!isDecodedTokenAdmin(decoded)) {
      res.status(403).json({ error: 'Admin access required.' });
      return;
    }
    const list = await readAppDownloadsStore();
    list.sort((a, b) => b.createdAtMs - a.createdAtMs);
    res.json({ downloads: list });
  });

  app.post('/api/admin/app-downloads/ack', async (req: Request, res: Response) => {
    const decoded = await verifyBearerToken(req);
    if (!decoded) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    if (!isDecodedTokenAdmin(decoded)) {
      res.status(403).json({ error: 'Admin access required.' });
      return;
    }
    const body = (req.body ?? {}) as { ids?: unknown; all?: unknown };
    const ackAll = body.all === true;
    const idSet = new Set(
      Array.isArray(body.ids)
        ? body.ids.filter((id): id is string => typeof id === 'string' && id.trim().length > 0)
        : [],
    );

    await mutateAppDownloadsStore((list) => {
      const updated = list.map((item) =>
        ackAll || idSet.has(item.id) ? { ...item, acknowledgedByAdmin: true } : item,
      );
      return { list: updated, result: true };
    });

    res.json({ ok: true });
  });

  app.post('/api/admin/exams/send-result-email', async (req: Request, res: Response) => {
    const decoded = await verifyBearerToken(req);
    if (!decoded) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    if (!isDecodedTokenAdmin(decoded)) {
      res.status(403).json({ error: 'Admin access required.' });
      return;
    }

    const body = (req.body ?? {}) as {
      toEmail?: unknown;
      studentName?: unknown;
      level?: unknown;
      examType?: unknown;
      checkpointNumber?: unknown;
      examTitle?: unknown;
      uiLang?: unknown;
      readingScore?: unknown;
      listeningScore?: unknown;
      writingScore?: unknown;
      speakingScore?: unknown;
      totalScore?: unknown;
      passed?: unknown;
      examPassMark?: unknown;
      writingComments?: unknown;
      writingAdvice?: unknown;
      speakingComments?: unknown;
      speakingAdvice?: unknown;
      adminComment?: unknown;
      certNumber?: unknown;
    };

    const rawEmail = typeof body.toEmail === 'string' ? body.toEmail.trim().toLowerCase() : '';
    if (
      !rawEmail ||
      rawEmail.length > 254 ||
      /[\r\n]/.test(rawEmail) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail)
    ) {
      res.status(400).json({ error: 'Valid student email address is required.' });
      return;
    }

    const level: CefrLevel = VALID_LEVELS.has(body.level as CefrLevel)
      ? (body.level as CefrLevel)
      : 'A1';
    const uiLang: UiLang = VALID_LANGS.has(body.uiLang as UiLang)
      ? (body.uiLang as UiLang)
      : 'fr';
    const examType = body.examType === 'final' ? 'final' : 'checkpoint';
    const cpNum =
      typeof body.checkpointNumber === 'number' && Number.isFinite(body.checkpointNumber)
        ? Math.max(0, Math.min(10, Math.floor(body.checkpointNumber)))
        : 0;
    const examTitle =
      typeof body.examTitle === 'string' && body.examTitle.trim()
        ? body.examTitle.trim().slice(0, 140)
        : examType === 'final'
          ? `Examen Final ${level}`
          : `Checkpoint #${cpNum} · ${level}`;
    const studentName =
      typeof body.studentName === 'string' && body.studentName.trim()
        ? body.studentName.trim().slice(0, 80)
        : 'Student';

    const clamp25 = (v: unknown) =>
      typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.min(25, Math.round(v))) : 0;
    const r = clamp25(body.readingScore);
    const l = clamp25(body.listeningScore);
    const w = clamp25(body.writingScore);
    const s = clamp25(body.speakingScore);
    const totalScore =
      typeof body.totalScore === 'number' && Number.isFinite(body.totalScore)
        ? Math.max(0, Math.min(100, Math.round(body.totalScore)))
        : Math.max(0, Math.min(100, r + l + w + s));
    const passed = Boolean(body.passed);
    const passMark =
      typeof body.examPassMark === 'number' && Number.isFinite(body.examPassMark)
        ? Math.max(40, Math.min(100, Math.round(body.examPassMark)))
        : 60;

    const cleanArr = (val: unknown) =>
      Array.isArray(val)
        ? val
            .filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
            .map((x) => x.trim().slice(0, 400))
            .slice(0, 6)
        : [];
    const writingComments = cleanArr(body.writingComments);
    const speakingComments = cleanArr(body.speakingComments);
    const writingAdvice =
      typeof body.writingAdvice === 'string' ? body.writingAdvice.trim().slice(0, 800) : '';
    const speakingAdvice =
      typeof body.speakingAdvice === 'string' ? body.speakingAdvice.trim().slice(0, 800) : '';
    const adminComment =
      typeof body.adminComment === 'string' ? body.adminComment.trim().slice(0, 1000) : '';
    const certNumber =
      typeof body.certNumber === 'string' ? body.certNumber.trim().slice(0, 40) : '';

    const subject =
      uiLang === 'fr'
        ? `DER Deutschmentor · Résultat & Correction (${examTitle}) — ${totalScore}/100`
        : uiLang === 'de'
          ? `DER Deutschmentor · Ergebnis & Korrektur (${examTitle}) — ${totalScore}/100`
          : `DER Deutschmentor · Verified Result & Correction (${examTitle}) — ${totalScore}/100`;

    const statusBadgeText =
      uiLang === 'fr'
        ? passed
          ? 'VALIDÉ / RÉUSSI'
          : 'CORRIGÉ / À RENFORCER'
        : uiLang === 'de'
          ? passed
            ? 'BESTANDEN'
            : 'GEPRÜFT / WIEDERHOLEN'
          : passed
            ? 'PASSED / VERIFIED'
            : 'REVIEWED / RETRY ADVISED';

    const certNoticeText = certNumber
      ? uiLang === 'fr'
        ? `Votre certificat de résultat (${certNumber}) a été vérifié et transféré dans votre espace DER Deutschmentor.`
        : uiLang === 'de'
          ? `Dein Ergebniszertifikat (${certNumber}) wurde verifiziert und in dein Konto übertragen.`
          : `Your verified Result Certificate (${certNumber}) has been issued and transferred to your DER Deutschmentor account.`
      : '';

    const textLines = [
      `DER Deutschmentor — ${examTitle} (CEFR ${level})`,
      `Student: ${studentName}`,
      `Status: ${statusBadgeText} (${totalScore}/100, Pass mark: ${passMark}/100)`,
      `Breakdown: Lesen ${r}/25 | Hören ${l}/25 | Schreiben ${w}/25 | Sprechen ${s}/25`,
      '',
      writingComments.length ? `Schreiben Corrections:\n- ${writingComments.join('\n- ')}` : '',
      writingAdvice ? `Schreiben Advice: ${writingAdvice}` : '',
      '',
      speakingComments.length ? `Sprechen Corrections:\n- ${speakingComments.join('\n- ')}` : '',
      speakingAdvice ? `Sprechen Advice: ${speakingAdvice}` : '',
      '',
      adminComment ? `Examiner / Admin Note:\n${adminComment}` : '',
      certNoticeText ? `\n${certNoticeText}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const renderListHtml = (items: string[]) =>
      items.length
        ? `<ul style="margin:6px 0 0 18px;padding:0;color:#334155;font-size:13px;line-height:1.5;">${items
            .map((item) => `<li style="margin-bottom:4px;">${escapeHtml(item)}</li>`)
            .join('')}</ul>`
        : '<p style="margin:6px 0 0;color:#64748b;font-size:13px;">—</p>';

    const htmlBody = `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0f172a;">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #dbe4f0;border-radius:12px;overflow:hidden;">
      <div style="background:#1d4ed8;color:#ffffff;padding:20px 24px;">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;opacity:0.9;">DER Deutschmentor · Verified Result</div>
        <h1 style="margin:6px 0 0;font-size:20px;line-height:1.3;">${escapeHtml(examTitle)} (CEFR ${escapeHtml(level)})</h1>
      </div>
      <div style="padding:24px;">
        <p style="margin:0 0 14px;font-size:14px;">Bonjour / Hallo <strong>${escapeHtml(studentName)}</strong>,</p>
        <div style="display:flex;justify-content:space-between;align-items:center;border:1px solid ${passed ? '#bbf7d0' : '#fecaca'};background:${passed ? '#ecfdf5' : '#fef2f2'};border-radius:10px;padding:14px 16px;margin-bottom:16px;">
          <div>
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:${passed ? '#047857' : '#b91c1c'};">${escapeHtml(statusBadgeText)}</div>
            <div style="font-size:12px;color:#475569;margin-top:2px;">Pass mark: ${passMark}/100</div>
          </div>
          <div style="font-size:26px;font-weight:800;color:#0f172a;">${totalScore} / 100</div>
        </div>

        <table style="width:100%;border-collapse:collapse;margin-bottom:18px;font-size:13px;">
          <tr>
            <td style="padding:8px;border:1px solid #e2e8f0;background:#f8fafc;"><strong>Lesen</strong><br/>${r} / 25</td>
            <td style="padding:8px;border:1px solid #e2e8f0;background:#f8fafc;"><strong>Hören</strong><br/>${l} / 25</td>
            <td style="padding:8px;border:1px solid #e2e8f0;background:#f8fafc;"><strong>Schreiben</strong><br/>${w} / 25</td>
            <td style="padding:8px;border:1px solid #e2e8f0;background:#f8fafc;"><strong>Sprechen</strong><br/>${s} / 25</td>
          </tr>
        </table>

        <div style="border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;margin-bottom:14px;">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:#1d4ed8;">Schreiben — Correction & Advice</div>
          ${renderListHtml(writingComments)}
          ${writingAdvice ? `<p style="margin:8px 0 0;padding:8px 10px;background:#eff6ff;border-radius:6px;font-size:12.5px;color:#1e3a8a;">${escapeHtml(writingAdvice)}</p>` : ''}
        </div>

        <div style="border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;margin-bottom:14px;">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:#1d4ed8;">Sprechen — Correction & Advice</div>
          ${renderListHtml(speakingComments)}
          ${speakingAdvice ? `<p style="margin:8px 0 0;padding:8px 10px;background:#eff6ff;border-radius:6px;font-size:12.5px;color:#1e3a8a;">${escapeHtml(speakingAdvice)}</p>` : ''}
        </div>

        ${adminComment ? `<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:10px;padding:14px 16px;margin-bottom:14px;font-size:13px;line-height:1.5;"><strong style="color:#1d4ed8;display:block;margin-bottom:4px;">Examiner / Admin Note</strong>${escapeHtml(adminComment).replace(/\n/g, '<br/>')}</div>` : ''}

        ${certNoticeText ? `<div style="border:1px solid #a7f3d0;background:#ecfdf5;border-radius:10px;padding:12px 16px;font-size:13px;font-weight:600;color:#065f46;">🏆 ${escapeHtml(certNoticeText)}</div>` : ''}
      </div>
    </div>
  </body>
</html>`;

    const mailCfg = getMailTransportConfig();
    if (!mailCfg.configured) {
      res.json({
        sent: false,
        configured: false,
        provider: 'none',
        recipient: rawEmail,
        subject,
        textBody: textLines,
        reason:
          'Email delivery is not configured on the server yet. Add RESEND_API_KEY or SMTP_HOST/SMTP_USER/SMTP_PASS in Settings > Secrets.',
      });
      return;
    }

    try {
      if (mailCfg.provider === 'resend') {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 10000);
        const resp = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${mailCfg.resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: mailCfg.smtpFrom,
            to: [rawEmail],
            subject,
            html: htmlBody,
            text: textLines,
          }),
          signal: ctrl.signal,
        });
        clearTimeout(timer);
        const json = (await resp.json().catch(() => ({}))) as { id?: string; message?: string };
        if (!resp.ok) {
          throw new Error(json.message || `Resend returned HTTP ${resp.status}`);
        }
        res.json({
          sent: true,
          configured: true,
          provider: 'resend',
          messageId: json.id || '',
          recipient: rawEmail,
          subject,
        });
        return;
      }

      const transporter = nodemailer.createTransport({
        host: mailCfg.smtpHost,
        port: mailCfg.smtpPort,
        secure: mailCfg.smtpPort === 465,
        auth: {
          user: mailCfg.smtpUser,
          pass: mailCfg.smtpPass,
        },
      });

      const info = await transporter.sendMail({
        from: mailCfg.smtpFrom,
        to: rawEmail,
        subject,
        text: textLines,
        html: htmlBody,
      });

      res.json({
        sent: true,
        configured: true,
        provider: 'smtp',
        messageId: info.messageId || '',
        recipient: rawEmail,
        subject,
      });
    } catch (err) {
      const errMsg = extractErrorMessage(err).slice(0, 350) || 'Failed to send email.';
      console.error('Exam result email send error:', err);
      res.status(502).json({
        sent: false,
        configured: true,
        provider: mailCfg.provider,
        recipient: rawEmail,
        subject,
        textBody: textLines,
        reason: errMsg,
      });
    }
  });

  const EXAM_UPLOADS_ROOT = path.resolve(__dirname, 'public', 'uploads', 'exams');

  const formatFileSizeLabel = (bytes: number): string => {
    if (bytes >= 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    }
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  };

  const isPdfMagicBytes = (buf: Buffer): boolean =>
    buf.length >= 5 &&
    buf[0] === 0x25 &&
    buf[1] === 0x50 &&
    buf[2] === 0x44 &&
    buf[3] === 0x46 &&
    buf[4] === 0x2d; // %PDF-

  const isMp3MagicBytes = (buf: Buffer): boolean => {
    if (buf.length < 4) return false;
    // ID3v2 header
    if (buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33) return true;
    // MPEG audio frame sync (11 set bits) with non-reserved version & layer
    if (buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0 && (buf[1] & 0x06) !== 0) return true;
    return false;
  };

  app.post(
    '/api/admin/exams/upload',
    express.raw({
      type: ['audio/mpeg', 'audio/mp3', 'application/pdf', 'application/octet-stream'],
      limit: '25mb',
    }),
    async (req: Request, res: Response) => {
      try {
        const decoded = await verifyBearerToken(req);
        if (!decoded || decoded.email_verified !== true) {
          res.status(401).json({ error: 'Verified authentication required.' });
          return;
        }
        if (!isDecodedTokenAdmin(decoded)) {
          res.status(403).json({ error: 'Administrator privileges required.' });
          return;
        }

        const kindRaw = typeof req.query.kind === 'string' ? req.query.kind.trim().toLowerCase() : '';
        if (kindRaw !== 'audio' && kindRaw !== 'pdf') {
          res.status(400).json({ error: 'Upload kind must be "audio" or "pdf".' });
          return;
        }

        if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
          res.status(400).json({ error: 'Empty file payload.' });
          return;
        }
        if (req.body.length > 25 * 1024 * 1024) {
          res.status(413).json({ error: 'File exceeds the 25 MB limit.' });
          return;
        }

        if (kindRaw === 'pdf' && !isPdfMagicBytes(req.body)) {
          res.status(400).json({ error: 'Invalid PDF file signature.' });
          return;
        }
        if (kindRaw === 'audio' && !isMp3MagicBytes(req.body)) {
          res.status(400).json({ error: 'Invalid MP3 audio file signature.' });
          return;
        }

        const rawName =
          typeof req.query.filename === 'string' ? req.query.filename.trim() : `upload.${kindRaw === 'audio' ? 'mp3' : 'pdf'}`;
        const parsedBase = path.basename(rawName).replace(/\.[a-z0-9]{1,8}$/i, '');
        const safeBase =
          parsedBase
            .replace(/[^a-zA-Z0-9_-]+/g, '_')
            .replace(/^_+|_+$/g, '')
            .slice(0, 64) || 'exam_file';
        const ext = kindRaw === 'audio' ? '.mp3' : '.pdf';
        const suffix = `${Date.now().toString(36)}_${crypto.randomBytes(4).toString('hex')}`;
        const finalName = `${safeBase}_${suffix}${ext}`;

        const subDir = kindRaw === 'audio' ? 'audio' : 'pdf';
        const targetDir = path.resolve(EXAM_UPLOADS_ROOT, subDir);
        const resolvedPath = path.resolve(targetDir, finalName);
        if (!resolvedPath.startsWith(targetDir + path.sep)) {
          res.status(400).json({ error: 'Invalid target path.' });
          return;
        }

        await fs.promises.mkdir(targetDir, { recursive: true });
        await fs.promises.writeFile(resolvedPath, req.body);

        res.status(201).json({
          kind: kindRaw,
          fileName: finalName,
          url: `/uploads/exams/${subDir}/${finalName}`,
          sizeBytes: req.body.length,
          sizeLabel: formatFileSizeLabel(req.body.length),
        });
      } catch (err) {
        console.error('Admin exam upload error:', err);
        res.status(500).json({ error: 'Failed to store uploaded file.' });
      }
    },
  );

  app.get('/api/stripe/config', (_req: Request, res: Response) => {
    res.json({
      enabled: Boolean((process.env.STRIPE_SECRET_KEY || '').trim()),
    });
  });

  app.post('/api/stripe/create-checkout-session', async (req: Request, res: Response) => {
    const decoded = await verifyBearerToken(req);
    if (!decoded || decoded.email_verified !== true || typeof decoded.email !== 'string') {
      res.status(401).json({ error: 'Verified sign-in is required before starting card checkout.' });
      return;
    }

    const stripe = getStripeClient();
    if (!stripe) {
      res.status(503).json({
        configured: false,
        error:
          'Stripe card checkout is not configured yet (STRIPE_SECRET_KEY missing in Settings > Secrets). You can pay via MTN MoMo in the meantime.',
      });
      return;
    }

    const body = (req.body ?? {}) as {
      cefrLevel?: unknown;
      bookingId?: unknown;
      licenseCode?: unknown;
      uiLang?: unknown;
    };

    if (!VALID_LEVELS.has(body.cefrLevel as CefrLevel)) {
      res.status(400).json({ error: 'Invalid CEFR level.' });
      return;
    }
    const cefrLevel = body.cefrLevel as CefrLevel;
    const bookingId =
      typeof body.bookingId === 'string' && /^[a-zA-Z0-9_-]{1,128}$/.test(body.bookingId.trim())
        ? body.bookingId.trim()
        : '';
    const licenseCode =
      typeof body.licenseCode === 'string' &&
      /^DM-(A1|A2|B1|B2|C1)-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(body.licenseCode.trim())
        ? body.licenseCode.trim()
        : '';

    if (!bookingId || !licenseCode) {
      res.status(400).json({ error: 'Valid booking ID and license code are required.' });
      return;
    }

    const uiLang: UiLang = VALID_LANGS.has(body.uiLang as UiLang) ? (body.uiLang as UiLang) : 'fr';
    const amountFcfa = await getAuthoritativeLevelPriceFcfa(cefrLevel);
    const origin = resolveAppOrigin(req);
    const levelSlug = cefrLevel.toLowerCase();

    const successUrl = `${origin}/?stripe_session_id={CHECKOUT_SESSION_ID}&stripe_booking_id=${encodeURIComponent(bookingId)}&stripe_level=${cefrLevel}#premium-${levelSlug}`;
    const cancelUrl = `${origin}/?stripe_canceled=1&stripe_level=${cefrLevel}#premium-${levelSlug}`;

    try {
      const session = await stripe.checkout.sessions.create({
        mode: 'payment',
        allowed_payment_method_types: ['card'],
        customer_email: decoded.email,
        locale: uiLang === 'fr' ? 'fr' : uiLang === 'de' ? 'de' : 'en',
        line_items: [
          {
            price_data: {
              currency: 'xaf',
              unit_amount: amountFcfa,
              product_data: {
                name: `DER Deutschmentor — Premium ${cefrLevel}`,
                description:
                  uiLang === 'fr'
                    ? `Accès complet au cours Premium ${cefrLevel} (Licence ${licenseCode})`
                    : uiLang === 'de'
                      ? `Vollzugang Premium-Kurs ${cefrLevel} (Lizenz ${licenseCode})`
                      : `Full Premium ${cefrLevel} Course Access (License ${licenseCode})`,
              },
            },
            quantity: 1,
          },
        ],
        metadata: {
          bookingId,
          cefrLevel,
          licenseCode,
          userId: decoded.uid,
          userEmail: decoded.email.toLowerCase(),
        },
        success_url: successUrl,
        cancel_url: cancelUrl,
      });

      if (!session.url) {
        res.status(502).json({ error: 'Stripe did not return a checkout URL.' });
        return;
      }

      res.json({
        sessionId: session.id,
        url: session.url,
        amountFcfa,
      });
    } catch (err) {
      console.error('Stripe checkout session error:', err);
      res.status(502).json({
        error: 'Unable to start Stripe Checkout right now. Please verify STRIPE_SECRET_KEY or try MTN MoMo.',
      });
    }
  });

  app.post('/api/stripe/verify-session', async (req: Request, res: Response) => {
    const decoded = await verifyBearerToken(req);
    if (!decoded || decoded.email_verified !== true) {
      res.status(401).json({ error: 'Verified sign-in required.' });
      return;
    }

    const stripe = getStripeClient();
    if (!stripe) {
      res.status(503).json({ error: 'Stripe is not configured on the server.' });
      return;
    }

    const body = (req.body ?? {}) as { sessionId?: unknown };
    const sessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : '';
    if (!/^cs_[a-zA-Z0-9_]{8,140}$/.test(sessionId)) {
      res.status(400).json({ error: 'Invalid Stripe session ID.' });
      return;
    }

    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      if (session.metadata?.userId && session.metadata.userId !== decoded.uid) {
        res.status(403).json({ error: 'This payment session belongs to another user.' });
        return;
      }
      const paid = session.payment_status === 'paid';
      const paymentIntentId =
        typeof session.payment_intent === 'string' ? session.payment_intent : session.id;
      res.json({
        paid,
        paymentStatus: session.payment_status,
        sessionId: session.id,
        paymentIntentId,
        bookingId: session.metadata?.bookingId || '',
        cefrLevel: session.metadata?.cefrLevel || '',
        licenseCode: session.metadata?.licenseCode || '',
        amountFcfa: typeof session.amount_total === 'number' ? session.amount_total : 0,
      });
    } catch (err) {
      console.error('Stripe verify-session error:', err);
      res.status(502).json({ error: 'Could not verify Stripe payment session.' });
    }
  });

  app.get('/api/admin/status', async (req: Request, res: Response) => {
    const decoded = await verifyBearerToken(req);
    const admin = isDecodedTokenAdmin(decoded);
    res.json({
      isAdmin: admin,
      hasPremiumAccess: admin,
      email: admin && decoded?.email ? decoded.email : null,
    });
  });

  app.post('/api/admin/assistant', async (req: Request, res: Response) => {
    const decoded = await verifyBearerToken(req);
    if (!decoded) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    if (!isDecodedTokenAdmin(decoded)) {
      res.status(403).json({ error: 'Admin access required.' });
      return;
    }

    const body = (req.body ?? {}) as AdminAssistantBody;
    const taskType: AdminCategory = VALID_ADMIN_CATEGORIES.has(body.taskType as AdminCategory)
      ? (body.taskType as AdminCategory)
      : 'general';
    const cefrLevel: AdminCefrLevel = VALID_ADMIN_LEVELS.has(body.cefrLevel as AdminCefrLevel)
      ? (body.cefrLevel as AdminCefrLevel)
      : 'ALL';
    const uiLang: UiLang = VALID_LANGS.has(body.uiLang as UiLang)
      ? (body.uiLang as UiLang)
      : 'en';
    const prompt = typeof body.prompt === 'string' ? body.prompt.trim().slice(0, 3000) : '';

    if (!prompt) {
      res.status(400).json({ error: 'Prompt cannot be empty.' });
      return;
    }

    const history = sanitizeHistory(body.history, 2500);

    const systemInstruction = [
      'You are the dedicated Admin AI Assistant for "DER Deutschmentor", a German language learning platform (CEFR A1–C1) serving English, French, and German learners.',
      `Target audience language for explanations/instructions: ${FEEDBACK_LANG_NAME[uiLang]} (keep German teaching examples in accurate German).`,
      `Selected task category: ${taskType}. Target CEFR level: ${cefrLevel}.`,
      'Help the administrator create high-quality teaching materials: structured A1–C1 lessons, concise grammar tables/rules, Goethe/telc/ÖSD exam practice prompts with answer keys, vocabulary drills, and clear student announcements.',
      'Format the main "reply" cleanly with readable plain-text headings, bullet points, and clear answer keys when creating exercises.',
      'Also return a concise "suggestedTitle" (max 100 chars) suitable for saving this response in the Admin Library.',
    ].join('\n');

    const contents = [
      ...history.map((turn) => ({
        role: turn.role,
        parts: [{ text: turn.text }],
      })),
      {
        role: 'user' as const,
        parts: [{ text: prompt }],
      },
    ];

    try {
      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description: 'Detailed, well-structured response for the DER Deutschmentor admin.',
              },
              suggestedTitle: {
                type: Type.STRING,
                description: 'Short descriptive title (under 100 characters) for saving as a draft.',
              },
            },
            required: ['reply', 'suggestedTitle'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({ error: 'Empty response from AI model.' });
        return;
      }

      const parsed = JSON.parse(rawText) as {
        reply?: string;
        suggestedTitle?: string;
      };

      const reply = typeof parsed.reply === 'string' ? parsed.reply.trim() : '';
      if (!reply) {
        res.status(502).json({ error: 'Invalid response format from AI model.' });
        return;
      }

      const suggestedTitle =
        typeof parsed.suggestedTitle === 'string' && parsed.suggestedTitle.trim()
          ? parsed.suggestedTitle.trim().slice(0, 120)
          : `${cefrLevel} ${taskType} draft`;

      res.json({
        reply,
        suggestedTitle,
        category: taskType,
        cefrLevel,
      });
    } catch (err) {
      console.error('Admin assistant API error:', err);
      const mapped = parseErrorStatus(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  function parseSpeakingParams(rawBody: unknown) {
    const body = (rawBody ?? {}) as SpeakingChatBody;
    const action: 'start' | 'reply' = body.action === 'start' ? 'start' : 'reply';
    const level: CefrLevel = VALID_LEVELS.has(body.level as CefrLevel)
      ? (body.level as CefrLevel)
      : 'A1';
    const uiLang: UiLang = VALID_LANGS.has(body.uiLang as UiLang)
      ? (body.uiLang as UiLang)
      : 'en';
    const scenario =
      typeof body.scenario === 'string' && body.scenario.trim()
        ? body.scenario.trim().slice(0, 120)
        : 'Alltagsgespräch';
    const userMessage =
      typeof body.message === 'string' ? body.message.trim().slice(0, 800) : '';
    const history = sanitizeHistory(body.history, 450).slice(-8);
    return { action, level, uiLang, scenario, userMessage, history };
  }

  function buildSpeakingContents(
    action: 'start' | 'reply',
    level: CefrLevel,
    scenario: string,
    history: ChatTurnInput[],
    userMessage: string,
  ) {
    return action === 'start'
      ? `Begin the roleplay for level ${level} strictly on the topic "${scenario}". Greet the learner briefly in German and ask the first topic question.`
      : [
          ...history.map((turn) => ({
            role: turn.role,
            parts: [{ text: turn.text }],
          })),
          {
            role: 'user' as const,
            parts: [{ text: userMessage }],
          },
        ];
  }

  function buildTaggedSpeakingInstruction(
    level: CefrLevel,
    uiLang: UiLang,
    scenario: string,
    action: 'start' | 'reply',
  ): string {
    return [
      `You are a fast, friendly native German speaking partner ("Gesprächspartner") at CEFR level ${level}.`,
      `Topic (stay strictly on this topic): "${scenario}".`,
      `Level guidance (${level}): ${LEVEL_GUIDANCE[level]}`,
      `Be natural and conversational: keep REPLY to 1 or 2 short, crisp German sentences (max ~28 words total) ending with a direct follow-up question on "${scenario}".`,
      `Output EXACTLY these 5 single-line fields in this exact order, with NO markdown, NO extra lines, and NO code fences:`,
      `REPLY: <your 1-2 short German sentences on "${scenario}">`,
      `TRANSLATION: <concise translation of REPLY in ${FEEDBACK_LANG_NAME[uiLang]}>`,
      action === 'start'
        ? `CORRECTION: OK\nIMPROVED: OK`
        : `CORRECTION: <if the learner made a clear grammar/case/word-order error, give a 1-sentence tip in ${FEEDBACK_LANG_NAME[uiLang]}; otherwise write OK>\nIMPROVED: <if corrected above, write the natural German sentence; otherwise write OK>`,
      `IDEAS: <short ${level} German reply idea 1> | <short ${level} German reply idea 2>`,
    ].join('\n');
  }

  function parseTaggedSpeakingResponse(raw: string) {
    const cleanField = (val: string) => val.replace(/\s+/g, ' ').trim();
    const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    let reply = '';
    let translation = '';
    let correction = '';
    let improvedGerman = '';
    let suggestedResponses: string[] = [];

    for (const line of lines) {
      if (/^REPLY:/i.test(line)) {
        reply = cleanField(line.replace(/^REPLY:/i, ''));
      } else if (/^TRANSLATION:/i.test(line)) {
        translation = cleanField(line.replace(/^TRANSLATION:/i, ''));
      } else if (/^CORRECTION:/i.test(line)) {
        const val = cleanField(line.replace(/^CORRECTION:/i, ''));
        correction = /^ok$/i.test(val) || /^none$/i.test(val) ? '' : val;
      } else if (/^IMPROVED:/i.test(line)) {
        const val = cleanField(line.replace(/^IMPROVED:/i, ''));
        improvedGerman = /^ok$/i.test(val) || /^none$/i.test(val) ? '' : val;
      } else if (/^IDEAS:/i.test(line)) {
        const val = cleanField(line.replace(/^IDEAS:/i, ''));
        suggestedResponses = val
          .split('|')
          .map((s) => s.trim())
          .filter((s) => s.length > 0 && !/^ok$/i.test(s))
          .slice(0, 3);
      }
    }
    return { reply, translation, correction, improvedGerman, suggestedResponses };
  }

  app.post('/api/speaking/stream', async (req: Request, res: Response) => {
    const { action, level, uiLang, scenario, userMessage, history } = parseSpeakingParams(req.body);
    if (action === 'reply' && !userMessage) {
      res.status(400).json({ error: 'Message cannot be empty.' });
      return;
    }

    const systemInstruction = buildTaggedSpeakingInstruction(level, uiLang, scenario, action);
    const contents = buildSpeakingContents(action, level, scenario, history, userMessage);

    let closed = false;
    req.on('close', () => {
      closed = true;
    });

    const writeSse = (event: string, payload: unknown) => {
      if (closed || res.writableEnded) return;
      res.write(`event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`);
    };

    try {
      const ai = getGeminiClient();

      const openStream = async (model: string, thinkingLevel: ThinkingLevel) => {
        return ai.models.generateContentStream({
          model,
          contents,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel },
          },
        });
      };

      let stream;
      try {
        stream = await openStream('gemini-3.1-flash-lite', ThinkingLevel.MINIMAL);
      } catch (primaryErr) {
        const msg = primaryErr instanceof Error ? primaryErr.message : String(primaryErr);
        if (msg.includes('404') || msg.includes('NOT_FOUND')) {
          stream = await openStream('gemini-4-hydrogen', ThinkingLevel.LOW);
        } else {
          throw primaryErr;
        }
      }

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');
      res.flushHeaders?.();

      let fullText = '';
      let lastEmittedReply = '';
      let replyDoneSent = false;

      for await (const chunk of stream) {
        if (closed) break;
        const delta = chunk.text ?? '';
        if (!delta) continue;
        fullText += delta;

        if (!replyDoneSent) {
          const replyStart = fullText.search(/REPLY:/i);
          if (replyStart !== -1) {
            const afterPrefix = fullText.slice(replyStart + 6);
            const newlineIdx = afterPrefix.indexOf('\n');
            if (newlineIdx !== -1) {
              const finalReply = afterPrefix.slice(0, newlineIdx).replace(/\s+/g, ' ').trim();
              if (finalReply) {
                lastEmittedReply = finalReply;
                writeSse('reply_done', { reply: finalReply });
                replyDoneSent = true;
              }
            } else {
              const partialReply = afterPrefix.replace(/^\s+/, '');
              if (partialReply && partialReply !== lastEmittedReply) {
                lastEmittedReply = partialReply;
                writeSse('reply_delta', { reply: partialReply });
              }
            }
          }
        }
      }

      if (closed) return;

      const parsed = parseTaggedSpeakingResponse(fullText);
      const reply = parsed.reply || lastEmittedReply.trim();
      if (!reply) {
        writeSse('error', { error: 'Empty response from AI model.' });
        res.end();
        return;
      }

      if (!replyDoneSent) {
        writeSse('reply_done', { reply });
      }

      writeSse('done', {
        reply,
        translation: parsed.translation,
        correction: parsed.correction,
        improvedGerman: parsed.improvedGerman,
        suggestedResponses: parsed.suggestedResponses,
      });
      res.end();
    } catch (err) {
      console.error('Speaking partner stream error:', err);
      const mapped = parseErrorStatus(err);
      if (!res.headersSent) {
        res.status(mapped.status).json({ error: mapped.message });
      } else {
        writeSse('error', { error: mapped.message });
        res.end();
      }
    }
  });

  app.post('/api/speaking/chat', async (req: Request, res: Response) => {
    const { action, level, uiLang, scenario, userMessage, history } = parseSpeakingParams(req.body);

    if (action === 'reply' && !userMessage) {
      res.status(400).json({ error: 'Message cannot be empty.' });
      return;
    }

    const systemInstruction = [
      `You are a fast, friendly German conversation partner ("Gesprächspartner") for CEFR level ${level}.`,
      `Topic (stay strictly on this topic): "${scenario}".`,
      `Level guidance (${level}): ${LEVEL_GUIDANCE[level]}`,
      `Always keep your German reply ("reply") concise and spoken-style (1 to 2 short natural sentences, max ~28 words) ending with a clear topic question so the learner responds smoothly.`,
      `Write "translation" in ${FEEDBACK_LANG_NAME[uiLang]} translating your German reply concisely.`,
      action === 'start'
        ? `Set "correction" and "improvedGerman" to empty strings "" because this is the opening greeting.`
        : `If the learner's latest message has a clear grammar, article, case, or word-order mistake, explain it in 1 short sentence in ${FEEDBACK_LANG_NAME[uiLang]} in "correction" and give the corrected sentence in "improvedGerman". Otherwise set both to "".`,
      `Provide 2 short, level-appropriate German reply ideas in "suggestedResponses".`,
    ].join('\n');

    const contents = buildSpeakingContents(action, level, scenario, history, userMessage);

    try {
      const ai = getGeminiClient();
      const callFastJson = async (model: string, thinkingLevel: ThinkingLevel) =>
        ai.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                reply: {
                  type: Type.STRING,
                  description: 'Natural 1-2 sentence German reply on the topic ending with a question.',
                },
                translation: {
                  type: Type.STRING,
                  description: 'Concise translation of the German reply.',
                },
                correction: {
                  type: Type.STRING,
                  description: 'Brief 1-sentence grammar/wording tip, or empty string if none.',
                },
                improvedGerman: {
                  type: Type.STRING,
                  description: 'Natural corrected German sentence, or empty string if none.',
                },
                suggestedResponses: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'Two short level-appropriate German reply ideas.',
                },
              },
              required: [
                'reply',
                'translation',
                'correction',
                'improvedGerman',
                'suggestedResponses',
              ],
            },
          },
        });

      let response;
      try {
        response = await callFastJson('gemini-3.1-flash-lite', ThinkingLevel.MINIMAL);
      } catch (primaryErr) {
        const msg = primaryErr instanceof Error ? primaryErr.message : String(primaryErr);
        if (msg.includes('404') || msg.includes('NOT_FOUND')) {
          response = await callFastJson('gemini-4-hydrogen', ThinkingLevel.LOW);
        } else {
          throw primaryErr;
        }
      }

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({ error: 'Empty response from AI model.' });
        return;
      }

      const parsed = JSON.parse(rawText) as {
        reply?: string;
        translation?: string;
        correction?: string;
        improvedGerman?: string;
        suggestedResponses?: unknown;
      };

      const reply = typeof parsed.reply === 'string' ? parsed.reply.trim() : '';
      if (!reply) {
        res.status(502).json({ error: 'Invalid response format from AI model.' });
        return;
      }

      const suggestedResponses = Array.isArray(parsed.suggestedResponses)
        ? parsed.suggestedResponses
            .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
            .slice(0, 3)
        : [];

      res.json({
        reply,
        translation: typeof parsed.translation === 'string' ? parsed.translation.trim() : '',
        correction: typeof parsed.correction === 'string' ? parsed.correction.trim() : '',
        improvedGerman:
          typeof parsed.improvedGerman === 'string' ? parsed.improvedGerman.trim() : '',
        suggestedResponses,
      });
    } catch (err) {
      console.error('Speaking partner API error:', err);
      const mapped = parseErrorStatus(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  app.post('/api/schreiben/evaluate', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as {
      level?: string;
      uiLang?: string;
      taskPrompt?: string;
      text?: string;
    };

    const level: CefrLevel = VALID_LEVELS.has(body.level as CefrLevel)
      ? (body.level as CefrLevel)
      : 'A1';
    const uiLang: UiLang = VALID_LANGS.has(body.uiLang as UiLang)
      ? (body.uiLang as UiLang)
      : 'en';
    const taskPrompt =
      typeof body.taskPrompt === 'string' && body.taskPrompt.trim()
        ? body.taskPrompt.trim().slice(0, 600)
        : `CEFR ${level} writing task`;
    const learnerText =
      typeof body.text === 'string' ? body.text.trim().slice(0, 3000) : '';

    if (learnerText.length < 10) {
      res.status(400).json({
        error: 'Please write at least 10 characters in German before submitting.',
      });
      return;
    }

    const systemInstruction = [
      `You are an experienced telc / Goethe-Zertifikat German writing examiner evaluating a CEFR ${level} learner response.`,
      `Task prompt given to the learner: "${taskPrompt}"`,
      `Write "summary", "strengths", and "improvements" in ${FEEDBACK_LANG_NAME[uiLang]} (keep quoted German examples in accurate German).`,
      `Score realistically from 0 to 100 in "scorePercent" based on ${level} criteria: task completion (Aufgabenbewältigung), communicative register (du/Sie), vocabulary range, and grammar accuracy.`,
      'Return 2 to 4 concise bullet points in "strengths" and 2 to 4 concrete, actionable corrections in "improvements".',
      `Provide a natural, corrected ${level}-appropriate German version of the learner's text in "correctedText".`,
    ].join('\n');

    try {
      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Evaluate this CEFR ${level} German writing submission:\n\n${learnerText}`,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              scorePercent: {
                type: Type.INTEGER,
                description: 'Estimated exam score from 0 to 100.',
              },
              summary: {
                type: Type.STRING,
                description: 'Concise overall assessment of the writing.',
              },
              strengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Key things done well.',
              },
              improvements: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Specific grammar, register, or structure corrections.',
              },
              correctedText: {
                type: Type.STRING,
                description: 'Natural corrected German version at the target CEFR level.',
              },
            },
            required: [
              'scorePercent',
              'summary',
              'strengths',
              'improvements',
              'correctedText',
            ],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({ error: 'Empty response from AI model.' });
        return;
      }

      const parsed = JSON.parse(rawText) as {
        scorePercent?: unknown;
        summary?: unknown;
        strengths?: unknown;
        improvements?: unknown;
        correctedText?: unknown;
      };

      const scorePercent =
        typeof parsed.scorePercent === 'number' && Number.isFinite(parsed.scorePercent)
          ? Math.max(0, Math.min(100, Math.round(parsed.scorePercent)))
          : 70;
      const summary = typeof parsed.summary === 'string' ? parsed.summary.trim() : '';
      const correctedText =
        typeof parsed.correctedText === 'string' ? parsed.correctedText.trim() : '';

      if (!summary || !correctedText) {
        res.status(502).json({ error: 'Invalid response format from AI model.' });
        return;
      }

      const strengths = Array.isArray(parsed.strengths)
        ? parsed.strengths
            .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
            .slice(0, 4)
        : [];
      const improvements = Array.isArray(parsed.improvements)
        ? parsed.improvements
            .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
            .slice(0, 4)
        : [];

      res.json({
        scorePercent,
        summary,
        strengths,
        improvements,
        correctedText,
      });
    } catch (err) {
      console.error('Schreiben evaluation API error:', err);
      const mapped = parseErrorStatus(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // Server-cached Gemini TTS for German Listening (Hören) & Dialogue Clips
  const TTS_CACHE_DIR = path.resolve(__dirname, '.tts-cache');
  const ttsMemoryCache = new Map<string, { wav: Buffer; speakers: number }>();
  const ttsInFlight = new Map<string, Promise<{ wav: Buffer; speakers: number }>>();
  const MAX_MEMORY_TTS_ITEMS = 160;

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

  interface DialogueTurn {
    speaker: string;
    text: string;
  }

  function parseGermanDialogueTurns(input: string): {
    turns: DialogueTurn[];
    distinctSpeakers: string[];
  } {
    const clean = input.replace(/\r\n/g, '\n').trim();
    if (!clean) return { turns: [], distinctSpeakers: [] };

    const labelRegex =
      /(?:^|(?<=[.!?\n]\s*))([A-ZÄÖÜ][a-zäöüßA-ZÄÖÜ0-9_-]{0,18}(?:\s+[A-ZÄÖÜ0-9][a-zäöüßA-ZÄÖÜ0-9_-]{0,14})?):\s+/g;
    const matches: Array<{ speaker: string; matchIndex: number; textStart: number }> = [];
    let m: RegExpExecArray | null;
    while ((m = labelRegex.exec(clean)) !== null) {
      const candidate = m[1].trim();
      const lower = candidate.toLowerCase();
      if (NON_SPEAKER_PREFIXES.has(lower)) continue;
      matches.push({
        speaker: candidate,
        matchIndex: m.index,
        textStart: m.index + m[0].length,
      });
    }

    if (matches.length < 2) {
      return { turns: [], distinctSpeakers: [] };
    }

    const turns: DialogueTurn[] = [];
    for (let i = 0; i < matches.length; i++) {
      const cur = matches[i];
      const nextStart = i + 1 < matches.length ? matches[i + 1].matchIndex : clean.length;
      const body = clean.slice(cur.textStart, nextStart).trim();
      if (body) {
        turns.push({ speaker: cur.speaker, text: body });
      }
    }

    const distinctSpeakers: string[] = [];
    for (const t of turns) {
      if (!distinctSpeakers.includes(t.speaker)) {
        distinctSpeakers.push(t.speaker);
      }
    }

    if (turns.length < 2 || distinctSpeakers.length < 2) {
      return { turns: [], distinctSpeakers: [] };
    }

    return { turns, distinctSpeakers };
  }

  function inferGermanVoice(speakerLabel: string, slotIndex: number): string {
    const lower = speakerLabel.toLowerCase();
    const femaleHint =
      /\b(frau|lehrerin|ärztin|aerztin|kundin|chefin|mutter|schwester|tochter|oma|studentin|moderatorin|clarisse|maria|lena|anna|lisa|nina|sara|julia|susanne|mia|sofia|karin|klara|laura)\b/.test(
        lower,
      );
    const maleHint =
      /\b(herr|arzt|mitarbeiter|student|mann|vater|bruder|sohn|opa|chef|moderator|david|paul|tom|max|karim|lukas|sven|daniel|jonas|thomas|markus|jan)\b/.test(
        lower,
      );
    if (femaleHint && !maleHint) return slotIndex === 0 ? 'Kore' : 'Zephyr';
    if (maleHint && !femaleHint) return slotIndex === 0 ? 'Puck' : 'Charon';
    return slotIndex === 0 ? 'Kore' : 'Puck';
  }

  function pickTwoDistinctVoices(speakerA: string, speakerB: string): [string, string] {
    const v1 = inferGermanVoice(speakerA, 0);
    let v2 = inferGermanVoice(speakerB, 1);
    if (v1 === v2) {
      const pool = ['Puck', 'Kore', 'Charon', 'Zephyr', 'Fenrir'];
      v2 = pool.find((v) => v !== v1) || 'Puck';
    }
    return [v1, v2];
  }

  function buildSingleSpeakerStyle(level: CefrLevel, mode: 'listening' | 'vocab'): string {
    if (mode === 'vocab') {
      return 'Speak crystal-clear standard German (Hochdeutsch) with crisp pronunciation and a brief natural pause between items.';
    }
    if (level === 'A1' || level === 'A2') {
      return `Speak clear, calm standard German (Hochdeutsch) at a learner-friendly CEFR ${level} listening-exam pace with distinct articulation.`;
    }
    return `Speak natural, authentic standard German (Hochdeutsch) as heard in Goethe-Institut and telc CEFR ${level} listening exams.`;
  }

  async function synthesizeGermanTtsWav(
    cleanText: string,
    level: CefrLevel,
    mode: 'listening' | 'vocab',
  ): Promise<{ wav: Buffer; speakers: number }> {
    const ai = getGeminiTtsClient('v1beta');
    const { turns, distinctSpeakers } =
      mode === 'listening'
        ? parseGermanDialogueTurns(cleanText)
        : { turns: [], distinctSpeakers: [] };

    if (turns.length >= 2 && distinctSpeakers.length >= 2) {
      const slotA = distinctSpeakers[0];
      const slotB = distinctSpeakers[1];
      const [voiceA, voiceB] = pickTwoDistinctVoices(slotA, slotB);
      const slotMap = new Map<string, string>();
      distinctSpeakers.forEach((spName, idx) => {
        slotMap.set(spName, idx % 2 === 0 ? slotA : slotB);
      });

      const paceHint =
        level === 'A1' || level === 'A2'
          ? 'clear, calm learner-friendly standard German (Hochdeutsch) dialogue pace'
          : 'natural, authentic standard German (Hochdeutsch) exam dialogue pace';

      const parts = turns.map((turn) => {
        const mappedSpeaker = slotMap.get(turn.speaker) || slotA;
        return {
          text: `${mappedSpeaker}: ${turn.text}`,
          speechMetadata: {
            speaker: mappedSpeaker,
            style: `Speak in ${paceHint}.`,
          },
        };
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash-tts',
        contents: [{ role: 'user', parts }],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            multiSpeakerVoiceConfig: {
              speakerVoiceConfigs: [
                {
                  speaker: slotA,
                  voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceA } },
                },
                {
                  speaker: slotB,
                  voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceB } },
                },
              ],
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        throw new Error('TTS model did not return dialogue audio.');
      }
      return { wav: Buffer.from(base64Audio, 'base64'), speakers: 2 };
    }

    const singleVoices = ['Kore', 'Charon', 'Zephyr', 'Puck'];
    const hashByte = crypto.createHash('md5').update(cleanText).digest()[0] ?? 0;
    const voiceName = mode === 'vocab' ? 'Kore' : singleVoices[hashByte % singleVoices.length];

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash-lite-tts',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: cleanText,
              speechMetadata: {
                style: buildSingleSpeakerStyle(level, mode),
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      throw new Error('TTS model did not return audio.');
    }
    return { wav: Buffer.from(base64Audio, 'base64'), speakers: 1 };
  }

  app.post('/api/tts/listening', async (req: Request, res: Response) => {
    try {
      const body = (req.body || {}) as {
        text?: unknown;
        level?: unknown;
        mode?: unknown;
      };
      const rawText = typeof body.text === 'string' ? body.text : '';
      const cleanText = rawText.replace(/\s+/g, ' ').trim();
      if (!cleanText || cleanText.length > 3500) {
        res.status(400).json({ error: 'Text must be between 1 and 3500 characters.' });
        return;
      }

      const rawLevel = typeof body.level === 'string' ? body.level : 'A1';
      const level: CefrLevel = VALID_LEVELS.has(rawLevel as CefrLevel)
        ? (rawLevel as CefrLevel)
        : 'A1';
      const mode: 'listening' | 'vocab' = body.mode === 'vocab' ? 'vocab' : 'listening';

      const cacheKey = crypto
        .createHash('sha256')
        .update(JSON.stringify({ v: 1, level, mode, text: cleanText }))
        .digest('hex');

      const memHit = ttsMemoryCache.get(cacheKey);
      if (memHit) {
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.setHeader('X-TTS-Cache', 'MEM-HIT');
        res.setHeader('X-TTS-Speakers', String(memHit.speakers));
        res.send(memHit.wav);
        return;
      }

      const diskPath = path.join(TTS_CACHE_DIR, `${cacheKey}.wav`);
      const metaPath = path.join(TTS_CACHE_DIR, `${cacheKey}.json`);
      try {
        const diskWav = await fs.promises.readFile(diskPath);
        let speakers = 1;
        try {
          const metaRaw = await fs.promises.readFile(metaPath, 'utf-8');
          const parsedMeta = JSON.parse(metaRaw) as { speakers?: number };
          if (parsedMeta.speakers === 2) speakers = 2;
        } catch {
          // Ignore missing metadata sidecar
        }
        if (ttsMemoryCache.size >= MAX_MEMORY_TTS_ITEMS) {
          const firstKey = ttsMemoryCache.keys().next().value;
          if (firstKey) ttsMemoryCache.delete(firstKey);
        }
        ttsMemoryCache.set(cacheKey, { wav: diskWav, speakers });
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.setHeader('X-TTS-Cache', 'DISK-HIT');
        res.setHeader('X-TTS-Speakers', String(speakers));
        res.send(diskWav);
        return;
      } catch {
        // Cache miss — generate with Gemini TTS
      }

      let pending = ttsInFlight.get(cacheKey);
      if (!pending) {
        pending = (async () => {
          const generated = await synthesizeGermanTtsWav(cleanText, level, mode);
          try {
            await fs.promises.mkdir(TTS_CACHE_DIR, { recursive: true });
            await fs.promises.writeFile(diskPath, generated.wav);
            await fs.promises.writeFile(
              metaPath,
              JSON.stringify({ speakers: generated.speakers, level, mode }),
            );
          } catch (cacheErr) {
            console.warn('Could not persist TTS audio cache:', cacheErr);
          }
          if (ttsMemoryCache.size >= MAX_MEMORY_TTS_ITEMS) {
            const firstKey = ttsMemoryCache.keys().next().value;
            if (firstKey) ttsMemoryCache.delete(firstKey);
          }
          ttsMemoryCache.set(cacheKey, generated);
          return generated;
        })();
        ttsInFlight.set(cacheKey, pending);
      }

      try {
        const result = await pending;
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.setHeader('X-TTS-Cache', 'MISS');
        res.setHeader('X-TTS-Speakers', String(result.speakers));
        res.send(result.wav);
      } finally {
        ttsInFlight.delete(cacheKey);
      }
    } catch (err) {
      const detail = extractErrorMessage(err);
      console.error('TTS listening API error:', detail, err);
      const mapped = parseErrorStatus(err);
      const safeDetail =
        mapped.status === 502 && detail && !/key=|AIza/i.test(detail)
          ? detail.slice(0, 260)
          : mapped.message;
      res.status(mapped.status).json({ error: safeDetail });
    }
  });


  app.use(
    '/uploads',
    express.static(path.resolve(__dirname, 'public', 'uploads'), {
      setHeaders: (res) => {
        res.setHeader('X-Content-Type-Options', 'nosniff');
      },
    }),
  );

  app.use(
    '/assets',
    express.static(path.resolve(__dirname, 'public', 'assets'), {
      setHeaders: (res) => {
        res.setHeader('X-Content-Type-Options', 'nosniff');
      },
    }),
  );

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: 'spa',
      plugins: [
        {
          name: 'disable-hmr-client-ws',
          enforce: 'post',
          transform(code, id) {
            if (id.includes('vite/dist/client/client.mjs')) {
              return code
                .replace(
                  'transport.connect(createHMRHandler(handleMessage));',
                  '/* HMR disabled: WebSocket connection skipped */',
                )
                .replace(
                  'else throw new SendBeforeConnectError("send was called before connect");',
                  'else return;',
                )
                .replace(
                  'else throw new SendBeforeConnectError("invoke was called before connect");',
                  'else return undefined;',
                );
            }
            return null;
          },
        },
      ],
    });
    app.get('/@vite-plugin-pwa/pwa-entry-point-loaded', (_req, res) => {
      res
        .status(200)
        .setHeader('Content-Type', 'application/javascript; charset=utf-8')
        .setHeader('Cache-Control', 'no-store')
        .send('export default function registerDevSW() {}\n');
    });
    app.get(['/dev-sw.js', '/sw.js'], (_req, res) => {
      res
        .status(200)
        .setHeader('Content-Type', 'application/javascript; charset=utf-8')
        .setHeader('Cache-Control', 'no-store')
        .send(
          "self.addEventListener('install', () => self.skipWaiting());\nself.addEventListener('activate', (event) => { event.waitUntil(self.registration.unregister()); });\n",
        );
    });
    app.use(vite.middlewares);
  }

  const httpServer = http.createServer(app);
  const VALID_LIVE_VOICES = new Set(['Puck', 'Charon', 'Kore', 'Fenrir', 'Zephyr']);
  const liveWss = new WebSocketServer({ noServer: true, maxPayload: 262144 });

  httpServer.on('upgrade', (request, socket, head) => {
    try {
      const reqUrl = new URL(request.url || '/', 'http://localhost');
      if (reqUrl.pathname === '/ws/speaking-live') {
        liveWss.handleUpgrade(request, socket, head, (clientWs) => {
          liveWss.emit('connection', clientWs, request);
        });
        return;
      }
      if (process.env.DISABLE_HMR === 'true') {
        socket.destroy();
      }
    } catch {
      socket.destroy();
    }
  });

  liveWss.on('connection', async (clientWs, request) => {
    const reqUrl = new URL(request.url || '/', 'http://localhost');
    const rawLevel = reqUrl.searchParams.get('level') || 'A1';
    const rawUiLang = reqUrl.searchParams.get('uiLang') || 'en';
    const rawVoice = reqUrl.searchParams.get('voice') || 'Zephyr';
    const rawScenario = reqUrl.searchParams.get('scenario') || 'Alltagsgespräch';
    const autoGreet = reqUrl.searchParams.get('autoGreet') !== '0';

    const level: CefrLevel = VALID_LEVELS.has(rawLevel as CefrLevel)
      ? (rawLevel as CefrLevel)
      : 'A1';
    const uiLang: UiLang = VALID_LANGS.has(rawUiLang as UiLang)
      ? (rawUiLang as UiLang)
      : 'en';
    const voiceName = VALID_LIVE_VOICES.has(rawVoice) ? rawVoice : 'Zephyr';
    const scenario = rawScenario.trim().slice(0, 120) || 'Alltagsgespräch';

    const sendToClient = (payload: unknown) => {
      if (clientWs.readyState === WebSocket.OPEN) {
        try {
          clientWs.send(JSON.stringify(payload));
        } catch {
          // Ignore send failures during socket close
        }
      }
    };

    const liveSystemInstruction = [
      `You are a friendly, natural, real-time German conversation partner ("Gesprächspartner") for CEFR level ${level}.`,
      `Topic (stay strictly on this topic): "${scenario}".`,
      `Level guidance (${level}): ${LEVEL_GUIDANCE[level]}`,
      `Speak directly in natural German in short, crisp turns (1 to 2 sentences, max ~28 words) ending with a follow-up question so the dialogue flows quickly back and forth.`,
      `If the learner makes a clear grammar, article, case, or word-order mistake, briefly model the natural German form or give a 1-sentence gentle correction in ${FEEDBACK_LANG_NAME[uiLang]} without lecturing, then continue the conversation.`,
      `Never use markdown, bullet points, or stage directions—only natural spoken words.`,
    ].join('\n');

    let cleanedUp = false;
    let liveSession: Awaited<ReturnType<GoogleGenAI['live']['connect']>> | null = null;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;

    const cleanup = () => {
      if (cleanedUp) return;
      cleanedUp = true;
      if (idleTimer) {
        clearTimeout(idleTimer);
        idleTimer = null;
      }
      if (liveSession) {
        try {
          liveSession.close();
        } catch {
          // Ignore close errors
        }
        liveSession = null;
      }
      if (
        clientWs.readyState === WebSocket.OPEN ||
        clientWs.readyState === WebSocket.CONNECTING
      ) {
        try {
          clientWs.close();
        } catch {
          // Ignore close errors
        }
      }
    };

    const bumpIdleTimer = () => {
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        sendToClient({
          type: 'error',
          message: 'Live voice session timed out after 10 minutes of inactivity.',
        });
        cleanup();
      }, 600_000);
    };

    bumpIdleTimer();
    clientWs.on('close', cleanup);
    clientWs.on('error', cleanup);

    const pendingClientMessages: Array<{ audio?: string; text?: string; audioStreamEnd?: boolean }> = [];

    clientWs.on('message', (rawData) => {
      bumpIdleTimer();
      let parsed: { audio?: unknown; text?: unknown; audioStreamEnd?: unknown };
      try {
        parsed = JSON.parse(rawData.toString()) as {
          audio?: unknown;
          text?: unknown;
          audioStreamEnd?: unknown;
        };
      } catch {
        return;
      }

      const item: { audio?: string; text?: string; audioStreamEnd?: boolean } = {};
      if (typeof parsed.audio === 'string' && parsed.audio.length > 0 && parsed.audio.length <= 200000) {
        item.audio = parsed.audio;
      } else if (typeof parsed.text === 'string' && parsed.text.trim().length > 0) {
        item.text = parsed.text.trim().slice(0, 800);
      } else if (parsed.audioStreamEnd === true) {
        item.audioStreamEnd = true;
      } else {
        return;
      }

      if (!liveSession) {
        if (pendingClientMessages.length < 32) {
          pendingClientMessages.push(item);
        }
        return;
      }

      try {
        if (item.audio) {
          liveSession.sendRealtimeInput({
            audio: { data: item.audio, mimeType: 'audio/pcm;rate=16000' },
          });
        } else if (item.text) {
          liveSession.sendRealtimeInput({ text: item.text });
        } else if (item.audioStreamEnd) {
          liveSession.sendRealtimeInput({ audioStreamEnd: true });
        }
      } catch (err) {
        console.error('Live sendRealtimeInput error:', err);
      }
    });

    const openLiveSession = async (apiVersion: 'v1beta' | 'v1alpha') => {
      const ai = getGeminiLiveClient(apiVersion);
      let sessionEstablished = false;
      const session = await ai.live.connect({
        model: 'gemini-3.8-live',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName } },
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          systemInstruction: liveSystemInstruction,
        },
        callbacks: {
          onmessage: (message: LiveServerMessage) => {
            bumpIdleTimer();
            const content = message.serverContent;
            if (!content) return;

            if (content.inputTranscription?.text) {
              sendToClient({
                type: 'inputTranscript',
                text: content.inputTranscription.text,
              });
            }
            if (content.outputTranscription?.text) {
              sendToClient({
                type: 'outputTranscript',
                text: content.outputTranscription.text,
              });
            }
            for (const part of content.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                sendToClient({
                  type: 'audio',
                  data: part.inlineData.data,
                });
              }
            }
            if (content.interrupted) {
              sendToClient({ type: 'interrupted' });
            }
            if (content.turnComplete) {
              sendToClient({ type: 'turnComplete' });
            }
          },
          onerror: (errEvent) => {
            const detail = extractErrorMessage(errEvent);
            console.error(`Gemini Live session error (${apiVersion}):`, detail);
            if (!sessionEstablished) return;
            const mapped = parseErrorStatus(errEvent);
            sendToClient({
              type: 'error',
              message:
                mapped.status !== 502
                  ? mapped.message
                  : detail && !/key=|AIza/i.test(detail)
                    ? `Live voice error: ${detail.slice(0, 180)}`
                    : mapped.message,
            });
            cleanup();
          },
          onclose: (closeEvent) => {
            const closeReason =
              closeEvent && typeof closeEvent === 'object' && 'reason' in closeEvent
                ? String((closeEvent as { reason?: unknown }).reason || '')
                : '';
            const closeCode =
              closeEvent && typeof closeEvent === 'object' && 'code' in closeEvent
                ? Number((closeEvent as { code?: unknown }).code || 0)
                : 0;
            if (!sessionEstablished) return;
            if (closeCode && closeCode !== 1000 && closeCode !== 1005) {
              console.error('Gemini Live session closed abnormally:', closeCode, closeReason);
              if (!cleanedUp) {
                sendToClient({
                  type: 'error',
                  message: closeReason
                    ? `Live voice closed (${closeCode}): ${closeReason.slice(0, 180)}`
                    : `Live voice closed (${closeCode}). Please try again.`,
                });
              }
            }
            sendToClient({ type: 'closed' });
            cleanup();
          },
        },
      });
      sessionEstablished = true;
      return session;
    };

    try {
      let session: Awaited<ReturnType<GoogleGenAI['live']['connect']>>;
      try {
        session = await openLiveSession('v1beta');
      } catch (betaErr) {
        const msg = extractErrorMessage(betaErr);
        if (
          !cleanedUp &&
          (msg.includes('404') || msg.includes('NOT_FOUND') || msg.includes('1008'))
        ) {
          session = await openLiveSession('v1alpha');
        } else {
          throw betaErr;
        }
      }

      if (cleanedUp || clientWs.readyState !== WebSocket.OPEN) {
        try {
          session.close();
        } catch {
          // Ignore close errors
        }
        return;
      }

      liveSession = session;
      sendToClient({ type: 'ready', model: 'gemini-3.8-live', voice: voiceName });

      for (const queued of pendingClientMessages) {
        try {
          if (queued.audio) {
            liveSession.sendRealtimeInput({
              audio: { data: queued.audio, mimeType: 'audio/pcm;rate=16000' },
            });
          } else if (queued.text) {
            liveSession.sendRealtimeInput({ text: queued.text });
          } else if (queued.audioStreamEnd) {
            liveSession.sendRealtimeInput({ audioStreamEnd: true });
          }
        } catch {
          // Ignore queued send failure
        }
      }
      pendingClientMessages.length = 0;

      if (autoGreet) {
        try {
          liveSession.sendRealtimeInput({
            text: `Begin our CEFR ${level} German conversation on the topic "${scenario}". Greet the learner warmly in 1-2 short German sentences and ask an inviting first question.`,
          });
        } catch (err) {
          console.error('Live auto-greet error:', err);
        }
      }
    } catch (err) {
      const detail = extractErrorMessage(err);
      console.error('Failed to connect Gemini Live session:', detail, err);
      const mapped = parseErrorStatus(err);
      sendToClient({
        type: 'error',
        message:
          mapped.status !== 502
            ? mapped.message
            : detail && !/key=|AIza/i.test(detail)
              ? `Live voice error: ${detail.slice(0, 180)}`
              : mapped.message,
      });
      cleanup();
    }
  });

  const port = process.env.PORT ? Number(process.env.PORT) : 3000;
  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`DER Deutschmentor server running on http://0.0.0.0:${port}`);
  });
}

void createApp();

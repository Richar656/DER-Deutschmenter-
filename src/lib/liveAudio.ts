/**
 * Raw 16-bit PCM audio utilities for Gemini Live API (`gemini-3.8-live`).
 * - Input capture: 16kHz mono signed 16-bit PCM little-endian (`audio/pcm;rate=16000`)
 * - Model playback: 24kHz mono signed 16-bit PCM little-endian
 */

export function downsampleFloat32ToInt16Base64(
  input: Float32Array,
  sourceSampleRate: number,
  targetSampleRate = 16000,
): string {
  if (input.length === 0) return '';

  let samples: Float32Array;
  if (!sourceSampleRate || Math.abs(sourceSampleRate - targetSampleRate) < 1) {
    samples = input;
  } else {
    const ratio = sourceSampleRate / targetSampleRate;
    const outputLength = Math.max(1, Math.floor(input.length / ratio));
    samples = new Float32Array(outputLength);
    for (let i = 0; i < outputLength; i++) {
      const exactIndex = i * ratio;
      const lower = Math.floor(exactIndex);
      const upper = Math.min(input.length - 1, lower + 1);
      const frac = exactIndex - lower;
      samples[i] = input[lower] * (1 - frac) + input[upper] * frac;
    }
  }

  const pcm16 = new Int16Array(samples.length);
  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    pcm16[i] = clamped < 0 ? Math.round(clamped * 0x8000) : Math.round(clamped * 0x7fff);
  }

  const bytes = new Uint8Array(pcm16.buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export function base64Pcm24ToAudioBuffer(
  ctx: AudioContext,
  base64: string,
  sampleRate = 24000,
): AudioBuffer | null {
  if (!base64) return null;
  const binary = atob(base64);
  const byteLength = binary.length - (binary.length % 2);
  if (byteLength <= 0) return null;

  const bytes = new Uint8Array(byteLength);
  for (let i = 0; i < byteLength; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  const view = new DataView(bytes.buffer);
  const sampleCount = byteLength / 2;
  const buffer = ctx.createBuffer(1, sampleCount, sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i++) {
    channel[i] = view.getInt16(i * 2, true) / 32768;
  }
  return buffer;
}

export function computeRmsLevel(input: Float32Array): number {
  if (input.length === 0) return 0;
  let sumSq = 0;
  for (let i = 0; i < input.length; i++) {
    sumSq += input[i] * input[i];
  }
  return Math.min(1, Math.sqrt(sumSq / input.length) * 3.5);
}

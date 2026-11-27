import { useEffect, useId, useRef, useState } from 'react';
import {
  Download,
  Pause,
  Play,
  RotateCcw,
  Volume1,
  Volume2,
  VolumeX,
} from 'lucide-react';

export interface AudioPlayerProps {
  src: string;
  title?: string;
  subtitle?: string;
  startTime?: number;
  endTime?: number;
  playbackRates?: number[];
  downloadUrl?: string;
  downloadLabel?: string;
  compact?: boolean;
  className?: string;
}

function formatClockTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const totalSec = Math.floor(seconds);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function AudioPlayer({
  src,
  title,
  subtitle,
  startTime = 0,
  endTime,
  playbackRates = [0.8, 1, 1.15],
  downloadUrl,
  downloadLabel = 'Download',
  compact = false,
  className = '',
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pendingSeekRef = useRef<number | null>(null);
  const timelineId = useId();
  const volumeId = useId();

  const safeStart = Math.max(0, startTime);
  const hasSegmentEnd = typeof endTime === 'number' && endTime > safeStart;
  const safeEnd = hasSegmentEnd ? endTime : undefined;

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(safeStart);
  const [mediaDuration, setMediaDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const el = audioRef.current;
    pendingSeekRef.current = safeStart > 0 ? safeStart : null;
    setIsPlaying(false);
    setLoadError(false);
    setCurrentTime(safeStart);
    if (!el) return;
    el.pause();
    el.playbackRate = playbackRate;
    if (el.readyState >= 1) {
      try {
        el.currentTime = safeStart;
        pendingSeekRef.current = null;
      } catch {
        // Ignore seek errors before metadata finishes loading
      }
    }
  }, [src, safeStart]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.playbackRate = playbackRate;
  }, [playbackRate]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = muted ? 0 : volume;
    el.muted = muted;
  }, [volume, muted]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const segmentTotal = hasSegmentEnd
    ? Math.max(0.1, safeEnd! - safeStart)
    : Math.max(0, mediaDuration);
  const segmentElapsed = hasSegmentEnd
    ? Math.max(0, Math.min(segmentTotal, currentTime - safeStart))
    : Math.max(0, Math.min(mediaDuration || currentTime, currentTime));
  const progressPct =
    segmentTotal > 0 ? Math.max(0, Math.min(100, (segmentElapsed / segmentTotal) * 100)) : 0;

  const pauseOtherAudioElements = (current: HTMLAudioElement) => {
    if (typeof document === 'undefined') return;
    document.querySelectorAll('audio').forEach((node) => {
      if (node !== current && !node.paused) {
        node.pause();
      }
    });
  };

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el || loadError) return;

    if (isPlaying) {
      el.pause();
      return;
    }

    pauseOtherAudioElements(el);

    const desiredTarget =
      hasSegmentEnd && el.currentTime >= safeEnd! - 0.25
        ? safeStart
        : safeStart > 0 && el.currentTime < safeStart
          ? safeStart
          : null;

    if (desiredTarget !== null) {
      if (el.readyState >= 1) {
        try {
          el.currentTime = desiredTarget;
          setCurrentTime(desiredTarget);
          pendingSeekRef.current = null;
        } catch {
          pendingSeekRef.current = desiredTarget;
        }
      } else {
        pendingSeekRef.current = desiredTarget;
      }
    }

    try {
      await el.play();
    } catch {
      setIsPlaying(false);
    }
  };

  const handleResetToStart = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.readyState < 1) {
      pendingSeekRef.current = safeStart;
      setCurrentTime(safeStart);
      return;
    }
    try {
      el.currentTime = safeStart;
      setCurrentTime(safeStart);
      pendingSeekRef.current = null;
    } catch {
      // Ignore seek errors
    }
  };

  const handleSeek = (nextElapsed: number) => {
    const el = audioRef.current;
    if (!el) return;
    const target = hasSegmentEnd
      ? Math.max(safeStart, Math.min(safeEnd!, safeStart + nextElapsed))
      : Math.max(0, Math.min(mediaDuration || nextElapsed, nextElapsed));
    if (el.readyState < 1) {
      pendingSeekRef.current = target;
      setCurrentTime(target);
      return;
    }
    try {
      el.currentTime = target;
      setCurrentTime(target);
      pendingSeekRef.current = null;
    } catch {
      // Ignore seek errors
    }
  };

  const handleVolumeChange = (nextVol: number) => {
    const clamped = Math.max(0, Math.min(1, nextVol));
    setVolume(clamped);
    if (clamped > 0 && muted) {
      setMuted(false);
    } else if (clamped === 0) {
      setMuted(true);
    }
  };

  return (
    <div
      className={`rounded-xl border border-[var(--dm-line)] bg-[var(--dm-paper)] ${
        compact ? 'p-3' : 'p-4'
      } space-y-3 shadow-[0_1px_0_rgba(28,26,23,0.04)] ${className}`}
    >
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          setMediaDuration(Number.isFinite(el.duration) ? el.duration : 0);
          el.playbackRate = playbackRate;
          const targetSeek =
            pendingSeekRef.current !== null
              ? pendingSeekRef.current
              : safeStart > 0 && el.currentTime < safeStart
                ? safeStart
                : null;
          if (targetSeek !== null) {
            try {
              el.currentTime = targetSeek;
              setCurrentTime(targetSeek);
              pendingSeekRef.current = null;
            } catch {
              // Ignore seek errors
            }
          }
        }}
        onCanPlay={(e) => {
          const el = e.currentTarget;
          if (pendingSeekRef.current !== null) {
            try {
              el.currentTime = pendingSeekRef.current;
              setCurrentTime(pendingSeekRef.current);
              pendingSeekRef.current = null;
            } catch {
              // Ignore seek errors
            }
          }
        }}
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          const now = el.currentTime;
          setCurrentTime(now);
          if (hasSegmentEnd && now >= safeEnd!) {
            el.pause();
            setIsPlaying(false);
          }
        }}
        onPlay={(e) => {
          pauseOtherAudioElements(e.currentTarget);
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setLoadError(true);
          setIsPlaying(false);
        }}
      />

      {(title || subtitle || downloadUrl) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            {title && (
              <div className="text-sm font-bold text-[var(--dm-ink)] truncate">{title}</div>
            )}
            {subtitle && (
              <div className="text-xs text-[var(--dm-ink-soft)] truncate">{subtitle}</div>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {playbackRates.length > 1 && (
              <div className="flex items-center gap-1" aria-label="Playback speed">
                {playbackRates.map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setPlaybackRate(rate)}
                    className={`min-h-[28px] rounded-md px-2 py-0.5 text-[11px] font-bold transition-colors cursor-pointer ${
                      playbackRate === rate
                        ? 'bg-[var(--dm-oxblood)] text-white'
                        : 'border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)]'
                    }`}
                  >
                    {rate}×
                  </button>
                ))}
              </div>
            )}
            {downloadUrl && (
              <a
                href={downloadUrl}
                download
                className="inline-flex min-h-[30px] items-center gap-1 rounded-md border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)] no-underline!"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{downloadLabel}</span>
              </a>
            )}
          </div>
        </div>
      )}

      {loadError ? (
        <div className="rounded-lg border border-red-500/30 bg-red-50/70 px-3 py-2 text-xs font-semibold text-red-700">
          Audio could not be loaded ({src}).
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void togglePlay()}
              aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--dm-oxblood)] text-white hover:bg-[var(--dm-oxblood-dark)] transition-colors cursor-pointer shrink-0"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4 translate-x-[1px]" aria-hidden="true" />
              )}
            </button>

            {safeStart > 0 && (
              <button
                type="button"
                onClick={handleResetToStart}
                aria-label="Restart segment"
                title="Restart segment"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--dm-line)] bg-[var(--dm-surface-soft)] text-[var(--dm-ink)] hover:border-[var(--dm-oxblood)] cursor-pointer shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Timeline Scrubber */}
          <div className="flex flex-1 items-center gap-2.5 min-w-0">
            <span className="font-mono text-xs font-semibold text-[var(--dm-ink)] w-11 text-right shrink-0">
              {formatClockTime(segmentElapsed)}
            </span>
            <div className="relative flex-1 flex items-center">
              <label htmlFor={timelineId} className="sr-only">
                Audio timeline
              </label>
              <input
                id={timelineId}
                type="range"
                min={0}
                max={segmentTotal > 0 ? Math.floor(segmentTotal) : 100}
                step={0.5}
                value={segmentTotal > 0 ? Math.min(segmentTotal, segmentElapsed) : 0}
                disabled={segmentTotal <= 0}
                onChange={(e) => handleSeek(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right, var(--dm-oxblood) ${progressPct}%, var(--dm-line) ${progressPct}%)`,
                }}
                className="h-2 w-full appearance-none rounded-full cursor-pointer accent-[var(--dm-oxblood)] disabled:opacity-50"
              />
            </div>
            <span className="font-mono text-xs font-semibold text-[var(--dm-ink-soft)] w-11 shrink-0">
              {formatClockTime(segmentTotal)}
            </span>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-2 shrink-0 sm:pl-2 sm:border-l sm:border-[var(--dm-line)]">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted || volume === 0 ? 'Unmute audio' : 'Mute audio'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--dm-ink)] hover:bg-[var(--dm-surface-soft)] cursor-pointer"
            >
              {muted || volume === 0 ? (
                <VolumeX className="h-4 w-4 text-[var(--dm-ink-soft)]" aria-hidden="true" />
              ) : volume < 0.5 ? (
                <Volume1 className="h-4 w-4 text-[var(--dm-oxblood)]" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4 text-[var(--dm-oxblood)]" aria-hidden="true" />
              )}
            </button>
            <label htmlFor={volumeId} className="sr-only">
              Volume
            </label>
            <input
              id={volumeId}
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={muted ? 0 : volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              className="h-1.5 w-20 appearance-none rounded-full bg-[var(--dm-line)] cursor-pointer accent-[var(--dm-oxblood)]"
            />
          </div>
        </div>
      )}
    </div>
  );
}

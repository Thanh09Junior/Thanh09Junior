"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LOFI_TRACKS, pickNextShuffledIndex } from "@/lib/lofi-tracks";

/**
 * Awwwards-inspired minimalist floating sound controller playing 4 verified,
 * human-composed royalty-free Lo-Fi tracks self-hosted unmodified under
 * `/audio/*.mp3` in non-repeating shuffle loop mode.
 *
 * Strictly zero autoplay (`preload="none"` — 0 bytes fetched until user click),
 * zero third-party runtime requests, and zero cookies.
 */
export function LofiSoundPanel() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasStartedRef = useRef(false);
  const historyRef = useRef<number[]>([]);
  const playRequestIdRef = useRef(0);

  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [expanded, setExpanded] = useState(false);

  const activeTrack = LOFI_TRACKS[trackIndex] ?? LOFI_TRACKS[0];

  const loadAndPlayIndex = useCallback(
    async (nextIndex: number, pushHistory: boolean) => {
      const audio = audioRef.current;
      const target = LOFI_TRACKS[nextIndex];
      if (!audio || !target) return;

      const reqId = ++playRequestIdRef.current;

      if (pushHistory && hasStartedRef.current) {
        historyRef.current = [...historyRef.current.slice(-15), trackIndex];
      }

      hasStartedRef.current = true;
      setTrackIndex(nextIndex);

      if (audio.getAttribute("src") !== target.src) {
        audio.setAttribute("src", target.src);
        audio.load();
      }

      audio.volume = volume;
      try {
        await audio.play();
        if (playRequestIdRef.current !== reqId) return;
        setPlaying(true);
      } catch {
        if (playRequestIdRef.current !== reqId) return;
        setPlaying(false);
      }
    },
    [trackIndex, volume],
  );

  const toggleSound = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      playRequestIdRef.current += 1;
      audio.pause();
      setPlaying(false);
      return;
    }

    if (!hasStartedRef.current) {
      const initialIndex = pickNextShuffledIndex(-1, LOFI_TRACKS.length);
      await loadAndPlayIndex(initialIndex, false);
      return;
    }

    const reqId = ++playRequestIdRef.current;
    audio.volume = volume;
    try {
      await audio.play();
      if (playRequestIdRef.current !== reqId) return;
      setPlaying(true);
    } catch {
      if (playRequestIdRef.current !== reqId) return;
      setPlaying(false);
    }
  }, [loadAndPlayIndex, playing, volume]);

  const handleShuffleNext = useCallback(() => {
    const nextIndex = pickNextShuffledIndex(trackIndex, LOFI_TRACKS.length);
    void loadAndPlayIndex(nextIndex, true);
  }, [loadAndPlayIndex, trackIndex]);

  const handlePrev = useCallback(() => {
    const prevFromHistory = historyRef.current.pop();
    const prevIndex =
      prevFromHistory !== undefined
        ? prevFromHistory
        : (trackIndex - 1 + LOFI_TRACKS.length) % LOFI_TRACKS.length;
    void loadAndPlayIndex(prevIndex, false);
  }, [loadAndPlayIndex, trackIndex]);

  const handleSelectTrack = useCallback(
    (index: number) => {
      if (index === trackIndex && playing) {
        playRequestIdRef.current += 1;
        audioRef.current?.pause();
        setPlaying(false);
        return;
      }
      void loadAndPlayIndex(index, index !== trackIndex);
    },
    [loadAndPlayIndex, playing, trackIndex],
  );

  const handleTrackEnded = useCallback(() => {
    const nextIndex = pickNextShuffledIndex(trackIndex, LOFI_TRACKS.length);
    void loadAndPlayIndex(nextIndex, true);
  }, [loadAndPlayIndex, trackIndex]);

  const handleVolumeChange = useCallback((nextVolume: number) => {
    setVolume(nextVolume);
    if (audioRef.current) {
      audioRef.current.volume = nextVolume;
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      playRequestIdRef.current += 1;
      audio?.pause();
    };
  }, []);

  return (
    <aside
      aria-label="Ambient Lo-Fi sound controller"
      className="fixed right-4 bottom-4 z-40 flex flex-col-reverse items-end gap-2 sm:right-6 sm:bottom-6"
    >
      <audio
        ref={audioRef}
        src={activeTrack.src}
        preload="none"
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
        onEnded={handleTrackEnded}
      />

      {/* Primary floating pill placed first in DOM for natural forward Tab into expanded panel */}
      <div className="flex items-center gap-1 rounded-full border border-border-strong/75 bg-elevated/92 p-1 shadow-sm backdrop-blur-md">
        <button
          type="button"
          onClick={() => void toggleSound()}
          aria-pressed={playing}
          aria-label={
            playing
              ? `Lo-Fi On — pause ${activeTrack.title} by ${activeTrack.artist}`
              : `Sound Off — play shuffled Lo-Fi playlist`
          }
          className="btn-tactile inline-flex min-h-11 items-center gap-2.5 rounded-full px-3.5 text-xs font-semibold tracking-tight text-ink-primary hover:bg-surface/80 cursor-pointer"
        >
          {/* Awwwards-inspired 4-bar equalizer */}
          <span
            aria-hidden="true"
            className="flex h-3.5 items-end gap-[2.5px]"
          >
            <span
              className={`w-[2px] origin-bottom rounded-full transition-colors ${
                playing ? "eq-bar-1 h-3.5 bg-accent" : "h-1 bg-ink-muted/70"
              }`}
            />
            <span
              className={`w-[2px] origin-bottom rounded-full transition-colors ${
                playing ? "eq-bar-2 h-3.5 bg-accent" : "h-2 bg-ink-muted/70"
              }`}
            />
            <span
              className={`w-[2px] origin-bottom rounded-full transition-colors ${
                playing ? "eq-bar-3 h-3.5 bg-accent" : "h-1.5 bg-ink-muted/70"
              }`}
            />
            <span
              className={`w-[2px] origin-bottom rounded-full transition-colors ${
                playing ? "eq-bar-4 h-3.5 bg-accent" : "h-1 bg-ink-muted/70"
              }`}
            />
          </span>

          <span className="font-mono text-[11px] uppercase">
            {playing ? "Lo-Fi On" : "Sound Off"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-controls="lofi-studio-panel"
          aria-label={
            expanded
              ? "Hide Lo-Fi playlist and volume controls"
              : "Show Lo-Fi playlist and volume controls"
          }
          className="btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-secondary hover:bg-surface/80 hover:text-ink-primary cursor-pointer"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            {volume > 0.02 ? (
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            ) : (
              <line x1="22" y1="9" x2="16" y2="15" />
            )}
          </svg>
        </button>
      </div>

      {expanded && (
        <div
          id="lofi-studio-panel"
          className="flex w-[312px] max-w-[calc(100vw-2rem)] flex-col gap-3 rounded-2xl border border-border-strong/75 bg-elevated/95 p-4 shadow-sm backdrop-blur-md"
        >
          {/* Now Playing header */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="font-mono text-[10px] font-medium text-accent uppercase">
                {playing ? "Now Playing" : "Ready"} · Shuffle Loop · 0
                {trackIndex + 1}/0{LOFI_TRACKS.length}
              </span>
              <p className="truncate text-sm font-semibold text-ink-primary">
                {activeTrack.title}
              </p>
              <p className="text-[11px] text-ink-secondary">
                by{" "}
                <a
                  href={activeTrack.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link underline decoration-link/50 underline-offset-2 hover:decoration-link"
                >
                  {activeTrack.artist}
                </a>{" "}
                ·{" "}
                <a
                  href={activeTrack.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link underline decoration-link/50 underline-offset-2 hover:decoration-link"
                >
                  {activeTrack.licenseShort}
                </a>
              </p>
            </div>

            {/* Prev / Shuffle-Next transport buttons (44x44px touch targets) */}
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Lo-Fi track"
                className="btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline text-ink-secondary hover:border-border-strong hover:text-ink-primary cursor-pointer"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="19 20 9 12 19 4 19 20" />
                  <line x1="5" y1="19" x2="5" y2="5" />
                </svg>
              </button>
              <button
                type="button"
                onClick={handleShuffleNext}
                aria-label="Shuffle next Lo-Fi track"
                className="btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline text-ink-secondary hover:border-border-strong hover:text-ink-primary cursor-pointer"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="5 4 15 12 5 20 5 4" />
                  <line x1="19" y1="5" x2="19" y2="19" />
                </svg>
              </button>
            </div>
          </div>

          {/* 4-Track selector list (min-h-11 touch targets) */}
          <ul
            aria-label="Lo-Fi playlist tracks"
            className="flex flex-col gap-1 border-t border-hairline pt-2.5"
          >
            {LOFI_TRACKS.map((track, idx) => {
              const isCurrent = idx === trackIndex;
              return (
                <li key={track.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectTrack(idx)}
                    aria-current={isCurrent ? "true" : undefined}
                    className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer ${
                      isCurrent
                        ? "bg-surface text-ink-primary"
                        : "text-ink-secondary hover:bg-surface/65 hover:text-ink-primary"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          isCurrent && playing
                            ? "bg-accent"
                            : isCurrent
                              ? "bg-link/70"
                              : "bg-border-strong/50"
                        }`}
                      />
                      <span className="truncate text-xs font-medium">
                        {track.title}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-ink-muted tabular-nums">
                      {track.duration}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Volume slider */}
          <div className="flex items-center gap-3 border-t border-hairline pt-2.5">
            <label
              htmlFor="lofi-volume-slider"
              className="font-mono text-[10px] text-ink-muted uppercase"
            >
              Vol
            </label>
            <input
              id="lofi-volume-slider"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              aria-label="Lo-Fi ambient volume"
              className="h-1.5 flex-1 accent-accent cursor-pointer"
            />
            <span className="w-8 text-right font-mono text-[11px] text-ink-muted tabular-nums">
              {Math.round(volume * 100)}%
            </span>
          </div>
        </div>
      )}
    </aside>
  );
}

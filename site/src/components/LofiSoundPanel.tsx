/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  LOFI_TRACKS,
  pickNextSequentialIndex,
  pickNextShuffledIndex,
} from "@/lib/lofi-tracks";

type PlaybackMode = "sequential" | "shuffle";

/**
 * Minimalist editorial ambient sound controller playing 4 verified,
 * human-composed royalty-free Lo-Fi tracks self-hosted unmodified under
 * `/audio/*.mp3` with Sequential (A -> B -> C -> D -> A) and Shuffle modes.
 *
 * Strictly zero autoplay (`preload="none"` — 0 bytes fetched until user click),
 * zero third-party runtime requests, and zero cookies.
 */
export function LofiSoundPanel() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasStartedRef = useRef(false);
  const historyRef = useRef<number[]>([]);
  const playRequestIdRef = useRef(0);
  const trackIndexRef = useRef(0);
  const modeRef = useRef<PlaybackMode>("sequential");
  const prevVolumeRef = useRef(0.5);

  const [trackIndex, setTrackIndex] = useState(0);
  const [mode, setMode] = useState<PlaybackMode>("sequential");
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
        historyRef.current = [
          ...historyRef.current.slice(-15),
          trackIndexRef.current,
        ];
      }

      hasStartedRef.current = true;
      trackIndexRef.current = nextIndex;
      setTrackIndex(nextIndex);

      // Manage `src` imperatively (never via JSX prop) so React re-renders
      // never reset HTMLAudioElement playback during auto-advance.
      audio.src = target.src;
      audio.load();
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
    [volume],
  );

  const getNextIndex = useCallback((current: number): number => {
    return modeRef.current === "shuffle"
      ? pickNextShuffledIndex(current, LOFI_TRACKS.length)
      : pickNextSequentialIndex(current, LOFI_TRACKS.length);
  }, []);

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
      const initialIndex =
        modeRef.current === "shuffle"
          ? pickNextShuffledIndex(-1, LOFI_TRACKS.length)
          : trackIndexRef.current;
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

  const handleNext = useCallback(() => {
    const nextIndex = getNextIndex(trackIndexRef.current);
    void loadAndPlayIndex(nextIndex, true);
  }, [getNextIndex, loadAndPlayIndex]);

  const handlePrev = useCallback(() => {
    const prevFromHistory = historyRef.current.pop();
    const prevIndex =
      prevFromHistory !== undefined
        ? prevFromHistory
        : (trackIndexRef.current - 1 + LOFI_TRACKS.length) %
          LOFI_TRACKS.length;
    void loadAndPlayIndex(prevIndex, false);
  }, [loadAndPlayIndex]);

  const handleSelectTrack = useCallback(
    (index: number) => {
      if (index === trackIndexRef.current && playing) {
        playRequestIdRef.current += 1;
        audioRef.current?.pause();
        setPlaying(false);
        return;
      }
      void loadAndPlayIndex(index, index !== trackIndexRef.current);
    },
    [loadAndPlayIndex, playing],
  );

  const handleTrackEnded = useCallback(() => {
    const nextIndex = getNextIndex(trackIndexRef.current);
    void loadAndPlayIndex(nextIndex, true);
  }, [getNextIndex, loadAndPlayIndex]);

  const handleToggleMode = useCallback(() => {
    setMode((prev) => {
      const next: PlaybackMode =
        prev === "sequential" ? "shuffle" : "sequential";
      modeRef.current = next;
      return next;
    });
  }, []);

  const handleVolumeChange = useCallback((nextVolume: number) => {
    setVolume(nextVolume);
    if (nextVolume > 0.02) {
      prevVolumeRef.current = nextVolume;
    }
    if (audioRef.current) {
      audioRef.current.volume = nextVolume;
    }
  }, []);

  const handleToggleMute = useCallback(() => {
    if (volume > 0.02) {
      prevVolumeRef.current = volume;
      handleVolumeChange(0);
    } else {
      handleVolumeChange(prevVolumeRef.current > 0.02 ? prevVolumeRef.current : 0.5);
    }
  }, [handleVolumeChange, volume]);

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
        preload="none"
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
        onEnded={handleTrackEnded}
      />

      {/* Compact editorial dock placed first in DOM for natural forward Tab into drawer */}
      <div className="flex items-center rounded-full border border-border-strong/75 bg-elevated/95 p-1 shadow-sm backdrop-blur-md">
        <button
          type="button"
          onClick={() => void toggleSound()}
          aria-pressed={playing}
          aria-label={
            playing
              ? `Pause ${activeTrack.title} by ${activeTrack.artist}`
              : `Play ambient Lo-Fi (${activeTrack.title})`
          }
          className="btn-tactile inline-flex min-h-11 items-center gap-2.5 rounded-full px-3.5 text-xs font-medium tracking-tight text-ink-primary hover:bg-surface/80 cursor-pointer"
        >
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

          <span className="max-w-[120px] truncate font-mono text-[11px] tracking-wide">
            {playing ? activeTrack.title : "Ambient"}
          </span>
        </button>

        <span
          aria-hidden="true"
          className="mx-0.5 h-5 w-px bg-hairline"
        />

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-controls="lofi-studio-panel"
          aria-label={
            expanded ? "Close playlist drawer" : "Open playlist drawer"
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
            {expanded ? (
              <polyline points="6 9 12 15 18 9" />
            ) : (
              <>
                <line x1="4" y1="7" x2="16" y2="7" />
                <line x1="4" y1="12" x2="16" y2="12" />
                <line x1="4" y1="17" x2="12" y2="17" />
                <polyline points="17 15 20 12 17 9" />
              </>
            )}
          </svg>
        </button>
      </div>

      {expanded && (
        <div
          id="lofi-studio-panel"
          className="flex w-[324px] max-w-[calc(100vw-2rem)] flex-col gap-3 rounded-xl border border-border-strong/75 bg-elevated/96 p-4 shadow-sm backdrop-blur-md"
        >
          {/* Top bar: track counter + playback mode toggle */}
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] tracking-wider text-ink-muted uppercase tabular-nums">
              0{trackIndex + 1} / 0{LOFI_TRACKS.length} ·{" "}
              {playing ? "Playing" : "Paused"}
            </span>

            <button
              type="button"
              onClick={handleToggleMode}
              aria-label={
                mode === "sequential"
                  ? "Playback mode: Sequential loop. Switch to Shuffle."
                  : "Playback mode: Shuffle loop. Switch to Sequential."
              }
              className="inline-flex min-h-8 items-center gap-1.5 rounded-md border border-hairline bg-surface/60 px-2 py-1 font-mono text-[10px] text-ink-secondary transition-colors hover:border-border-strong hover:text-ink-primary cursor-pointer"
            >
              {mode === "shuffle" ? (
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="16 3 21 3 21 8" />
                  <line x1="4" y1="20" x2="21" y2="3" />
                  <polyline points="21 16 21 21 16 21" />
                  <line x1="15" y1="15" x2="21" y2="21" />
                  <line x1="4" y1="4" x2="9" y2="9" />
                </svg>
              ) : (
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="17 1 21 5 17 9" />
                  <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                  <polyline points="7 23 3 19 7 15" />
                  <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                </svg>
              )}
              <span>{mode === "shuffle" ? "Shuffle" : "Order"}</span>
            </button>
          </div>

          {/* Active track & transport */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-0.5">
              <p className="truncate text-sm font-semibold tracking-tight text-ink-primary">
                {activeTrack.title}
              </p>
              <p className="text-[11px] leading-snug text-ink-secondary">
                <a
                  href={activeTrack.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-secondary underline decoration-border-strong underline-offset-2 hover:text-ink-primary"
                >
                  {activeTrack.artist}
                </a>{" "}
                ·{" "}
                <a
                  href={activeTrack.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-muted underline decoration-border-strong/70 underline-offset-2 hover:text-ink-primary"
                >
                  {activeTrack.licenseShort}
                </a>
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous track"
                className="btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-lg border border-hairline text-ink-secondary hover:border-border-strong hover:text-ink-primary cursor-pointer"
              >
                <svg
                  width="14"
                  height="14"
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
                onClick={handleNext}
                aria-label={
                  mode === "shuffle" ? "Shuffle next track" : "Next track"
                }
                className="btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-lg border border-hairline text-ink-secondary hover:border-border-strong hover:text-ink-primary cursor-pointer"
              >
                <svg
                  width="14"
                  height="14"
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

          {/* Editorial numbered tracklist */}
          <ul
            aria-label="Lo-Fi playlist tracks"
            className="flex flex-col border-t border-hairline pt-2"
          >
            {LOFI_TRACKS.map((track, idx) => {
              const isCurrent = idx === trackIndex;
              return (
                <li key={track.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectTrack(idx)}
                    aria-current={isCurrent ? "true" : undefined}
                    className={`flex min-h-11 w-full items-center justify-between gap-2 border-l-2 px-2.5 py-2 text-left transition-colors cursor-pointer ${
                      isCurrent
                        ? "border-accent bg-surface/85 text-ink-primary"
                        : "border-transparent text-ink-secondary hover:bg-surface/50 hover:text-ink-primary"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span className="font-mono text-[10px] text-ink-muted tabular-nums">
                        0{idx + 1}
                      </span>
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

          {/* Dedicated mute button + volume slider */}
          <div className="flex items-center gap-2.5 border-t border-hairline pt-2.5">
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={volume > 0.02 ? "Mute audio" : "Unmute audio"}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-ink-secondary hover:bg-surface/70 hover:text-ink-primary cursor-pointer"
            >
              <svg
                width="14"
                height="14"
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
            <input
              id="lofi-volume-slider"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              aria-label="Ambient volume"
              className="h-1 flex-1 accent-accent cursor-pointer"
            />
            <span className="w-8 text-right font-mono text-[10px] text-ink-muted tabular-nums">
              {Math.round(volume * 100)}%
            </span>
          </div>
        </div>
      )}
    </aside>
  );
}

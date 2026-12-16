"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const TRACK_SRC = "/audio/study-and-relax.mp3";
const TRACK_TITLE = "Study And Relax";
const TRACK_ARTIST = "Kevin MacLeod";
const TRACK_SOURCE_URL = "https://incompetech.com/wordpress/2020/01/study-and-relax/";
const TRACK_LICENSE_URL = "https://creativecommons.org/licenses/by/4.0/";

/**
 * Awwwards-inspired minimalist floating sound controller playing a verified,
 * human-composed royalty-free Lo-Fi track ("Study And Relax" by Kevin MacLeod,
 * CC BY 4.0) self-hosted at `/audio/study-and-relax.mp3`.
 *
 * Strictly zero autoplay (`preload="none"` — 0 bytes fetched until user click),
 * zero third-party runtime requests, and zero cookies.
 */
export function LofiSoundPanel() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [expanded, setExpanded] = useState(false);

  const toggleSound = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    audio.volume = volume;
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  }, [playing, volume]);

  const handleVolumeChange = useCallback((nextVolume: number) => {
    setVolume(nextVolume);
    if (audioRef.current) {
      audioRef.current.volume = nextVolume;
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
    };
  }, []);

  return (
    <aside
      aria-label="Ambient Lo-Fi sound controller"
      className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6"
    >
      <audio
        ref={audioRef}
        src={TRACK_SRC}
        preload="none"
        loop
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
      />

      {expanded && (
        <div className="flex w-[264px] flex-col gap-3 rounded-2xl border border-border-strong/75 bg-elevated/95 p-4 shadow-sm backdrop-blur-md">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[10px] font-medium text-accent uppercase">
                Now Playing · Lo-Fi
              </span>
              <p className="text-xs font-semibold text-ink-primary">
                {TRACK_TITLE}
              </p>
              <p className="text-[11px] text-ink-secondary">
                by{" "}
                <a
                  href={TRACK_SOURCE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link underline decoration-link/50 underline-offset-2 hover:decoration-link"
                >
                  {TRACK_ARTIST}
                </a>{" "}
                ·{" "}
                <a
                  href={TRACK_LICENSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link underline decoration-link/50 underline-offset-2 hover:decoration-link"
                >
                  CC BY 4.0
                </a>
              </p>
            </div>
          </div>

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

      <div className="flex items-center gap-1 rounded-full border border-border-strong/75 bg-elevated/92 p-1 shadow-sm backdrop-blur-md">
        <button
          type="button"
          onClick={() => void toggleSound()}
          aria-pressed={playing}
          aria-label={
            playing
              ? "Lo-Fi On — pause Study And Relax by Kevin MacLeod"
              : "Sound Off — play Study And Relax by Kevin MacLeod"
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
          aria-label={
            expanded
              ? "Hide Lo-Fi track credits and volume"
              : "Show Lo-Fi track credits and volume"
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
    </aside>
  );
}

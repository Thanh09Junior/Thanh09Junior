"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// 100% original procedural Arctic Lo-Fi Chillhop chord progression (74 BPM, zero copyright, zero network calls)
// Cmaj9 -> Am9 -> Fmaj9 -> G13 (frequencies in Hz)
const CHORD_PROGRESSION: readonly (readonly number[])[] = [
  [261.63, 329.63, 392.0, 493.88, 587.33], // Cmaj9
  [220.0, 261.63, 329.63, 392.0, 493.88], // Am9
  [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
  [196.0, 246.94, 329.63, 349.23, 440.0], // G13
];

const BASS_ROOTS = [130.81, 110.0, 87.31, 98.0] as const;
const MELODY_STEPS: readonly (number | null)[] = [
  783.99, null, 659.25, null, 587.33, null, 523.25, null,
  659.25, null, 587.33, null, 493.88, null, 440.0, null,
  523.25, null, 659.25, null, 587.33, null, 523.25, null,
  587.33, null, 493.88, null, 440.0, null, 392.0, null,
];

const BPM = 74;
const STEP_MS = (60 / BPM / 2) * 1000; // 8th-note grid (~405ms)

interface LofiEngine {
  ctx: AudioContext;
  masterGain: GainNode;
  noiseSource: AudioBufferSourceNode | null;
  timerId: number;
  step: number;
}

function createNoiseBuffer(ctx: AudioContext): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * 2;
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    // Soft pink/brownish vinyl warmth + occasional subtle crackle
    lastOut = (lastOut + 0.025 * white) / 1.025;
    const crackle = Math.random() < 0.0006 ? (Math.random() * 2 - 1) * 0.25 : 0;
    data[i] = lastOut * 0.9 + crackle;
  }
  return buffer;
}

function scheduleWarmChord(
  ctx: AudioContext,
  destination: AudioNode,
  notes: readonly number[],
  durationSec: number
) {
  const now = ctx.currentTime;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1250, now);
  filter.Q.setValueAtTime(0.8, now);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(0.11, now + 0.14);
  env.gain.exponentialRampToValueAtTime(0.045, now + durationSec * 0.65);
  env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  filter.connect(env);
  env.connect(destination);

  for (let i = 0; i < notes.length; i++) {
    const osc = ctx.createOscillator();
    osc.type = i % 2 === 0 ? "triangle" : "sine";
    // Subtle lo-fi analog pitch drift (+/- 3 cents)
    osc.frequency.setValueAtTime(notes[i], now);
    osc.detune.setValueAtTime((i - 2) * 3.2, now);
    osc.connect(filter);
    osc.start(now);
    osc.stop(now + durationSec + 0.05);
  }
}

function scheduleBass(
  ctx: AudioContext,
  destination: AudioNode,
  freq: number,
  durationSec: number
) {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(0.18, now + 0.06);
  env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
  osc.connect(env);
  env.connect(destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.05);
}

function scheduleBellPluck(
  ctx: AudioContext,
  destination: AudioNode,
  freq: number
) {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1800, now);
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(0.055, now + 0.02);
  env.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);
  osc.connect(filter);
  filter.connect(env);
  env.connect(destination);
  osc.start(now);
  osc.stop(now + 1.0);
}

function scheduleKick(ctx: AudioContext, destination: AudioNode) {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(118, now);
  osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
  env.gain.setValueAtTime(0.24, now);
  env.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
  osc.connect(env);
  env.connect(destination);
  osc.start(now);
  osc.stop(now + 0.26);
}

function scheduleSoftHat(
  ctx: AudioContext,
  destination: AudioNode,
  noiseBuffer: AudioBuffer,
  accent: boolean
) {
  const now = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.setValueAtTime(accent ? 5200 : 6800, now);
  const env = ctx.createGain();
  env.gain.setValueAtTime(accent ? 0.045 : 0.022, now);
  env.gain.exponentialRampToValueAtTime(0.0001, now + (accent ? 0.09 : 0.05));
  src.connect(filter);
  filter.connect(env);
  env.connect(destination);
  src.start(now);
  src.stop(now + 0.11);
}

export function LofiSoundPanel() {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [expanded, setExpanded] = useState(false);
  const engineRef = useRef<LofiEngine | null>(null);
  const volumeRef = useRef(volume);

  const stopEngine = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    window.clearInterval(engine.timerId);
    try {
      engine.noiseSource?.stop();
    } catch {
      // Already stopped
    }
    void engine.ctx.close();
    engineRef.current = null;
  }, []);

  const startEngine = useCallback(() => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    stopEngine();

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(
      volumeRef.current * 0.75,
      ctx.currentTime + 0.35
    );
    masterGain.connect(ctx.destination);

    // Subtle looping vinyl air bed
    const noiseBuffer = createNoiseBuffer(ctx);
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "bandpass";
    noiseFilter.frequency.setValueAtTime(1600, ctx.currentTime);
    noiseFilter.Q.setValueAtTime(0.5, ctx.currentTime);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.028, ctx.currentTime);
    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain);
    noiseSource.start();

    const engine: LofiEngine = {
      ctx,
      masterGain,
      noiseSource,
      timerId: 0,
      step: 0,
    };

    const tick = () => {
      if (ctx.state === "suspended") {
        void ctx.resume();
      }
      const stepInBar = engine.step % 8;
      const barIdx = Math.floor(engine.step / 8) % CHORD_PROGRESSION.length;
      const melodyIdx = engine.step % MELODY_STEPS.length;

      // Chord + warm sub-bass on beat 1 of each bar
      if (stepInBar === 0) {
        scheduleWarmChord(
          ctx,
          masterGain,
          CHORD_PROGRESSION[barIdx],
          (STEP_MS * 7.8) / 1000
        );
        scheduleBass(
          ctx,
          masterGain,
          BASS_ROOTS[barIdx],
          (STEP_MS * 7.4) / 1000
        );
      }

      // Soft lo-fi drum pocket (kick on 0 & 5, gentle hat/brush on 2, 4, 6)
      if (stepInBar === 0 || stepInBar === 5) {
        scheduleKick(ctx, masterGain);
      }
      if (stepInBar === 2 || stepInBar === 4 || stepInBar === 6) {
        scheduleSoftHat(ctx, masterGain, noiseBuffer, stepInBar === 4);
      }

      // Sparse crystalline melody plucks
      const melodyNote = MELODY_STEPS[melodyIdx];
      if (melodyNote !== null) {
        scheduleBellPluck(ctx, masterGain, melodyNote);
      }

      engine.step += 1;
    };

    // Play first beat immediately so click feedback is instant
    tick();
    engine.timerId = window.setInterval(tick, STEP_MS);
    engineRef.current = engine;
  }, [stopEngine]);

  const toggleSound = useCallback(() => {
    if (playing) {
      stopEngine();
      setPlaying(false);
    } else {
      startEngine();
      setPlaying(true);
    }
  }, [playing, startEngine, stopEngine]);

  const handleVolumeChange = useCallback((nextVolume: number) => {
    setVolume(nextVolume);
    volumeRef.current = nextVolume;
    const engine = engineRef.current;
    if (engine) {
      engine.masterGain.gain.setTargetAtTime(
        nextVolume * 0.75,
        engine.ctx.currentTime,
        0.04
      );
    }
  }, []);

  useEffect(() => {
    return () => {
      stopEngine();
    };
  }, [stopEngine]);

  return (
    <aside
      aria-label="Ambient Lo-Fi sound controller"
      className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6"
    >
      <div className="flex items-center gap-1.5 rounded-full border border-border-strong/75 bg-elevated/90 p-1.5 shadow-sm backdrop-blur-md">
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={playing}
          aria-label={
            playing
              ? "Lo-Fi On — pause Arctic Lo-Fi background soundtrack"
              : "Sound Off — play Arctic Lo-Fi background soundtrack"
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
                playing
                  ? "eq-bar-1 h-3.5 bg-accent"
                  : "h-1 bg-ink-muted/70"
              }`}
            />
            <span
              className={`w-[2px] origin-bottom rounded-full transition-colors ${
                playing
                  ? "eq-bar-2 h-3.5 bg-accent"
                  : "h-2 bg-ink-muted/70"
              }`}
            />
            <span
              className={`w-[2px] origin-bottom rounded-full transition-colors ${
                playing
                  ? "eq-bar-3 h-3.5 bg-accent"
                  : "h-1.5 bg-ink-muted/70"
              }`}
            />
            <span
              className={`w-[2px] origin-bottom rounded-full transition-colors ${
                playing
                  ? "eq-bar-4 h-3.5 bg-accent"
                  : "h-1 bg-ink-muted/70"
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
          aria-label={expanded ? "Hide volume control" : "Adjust Lo-Fi volume"}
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

        {expanded && (
          <div className="flex items-center gap-2.5 pr-3 pl-1">
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              aria-label="Lo-Fi ambient volume"
              className="h-1.5 w-20 accent-accent cursor-pointer"
            />
            <span className="w-8 font-mono text-[11px] text-ink-muted tabular-nums">
              {Math.round(volume * 100)}%
            </span>
          </div>
        )}
      </div>
    </aside>
  );
}

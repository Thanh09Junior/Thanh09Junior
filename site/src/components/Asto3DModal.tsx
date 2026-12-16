/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const Asto3DCompanion = dynamic(
  () =>
    import("@/components/Asto3DCompanion").then((mod) => mod.Asto3DCompanion),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <span className="font-mono text-xs text-ink-muted">
          Initializing 3D Asto Studio…
        </span>
      </div>
    ),
  },
);

export interface Asto3DModalProps {
  open: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

function getMoodLabel(pats: number, resting: boolean): string {
  if (resting) return "Resting";
  if (pats === 0) return "Observing";
  if (pats <= 3) return "Content";
  if (pats <= 8) return "Delighted";
  return "Overclocked Arctic Joy";
}

/**
 * Wide cinematic responsive 3D Asto Studio Modal (widescreen studio framing).
 * - Responsive viewport (`w-[min(94vw,1120px)] h-[min(86dvh,720px)]`) with zero clipping
 * - Focus-trapped dialog with Escape, backdrop click, and Close button dismissal
 * - Pauses Lenis smooth scroll & locks body scroll while open
 * - Live Pet Counter + Mood status + accessible "Pet Asto", "Hop", "Rest/Wake", and "Reset View" controls
 */
export function Asto3DModal({ open, onClose, triggerRef }: Asto3DModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const onCloseRef = useRef(onClose);
  const [petCount, setPetCount] = useState(0);
  const [petSignal, setPetSignal] = useState(0);
  const [hopSignal, setHopSignal] = useState(0);
  const [resting, setResting] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const handlePetButton = useCallback(() => {
    setResting(false);
    setPetCount((c) => c + 1);
    setPetSignal((s) => s + 1);
  }, []);

  const handleCanvasHeadPat = useCallback(() => {
    setResting(false);
    setPetCount((c) => c + 1);
  }, []);

  const handleHopButton = useCallback(() => {
    setResting(false);
    setHopSignal((s) => s + 1);
  }, []);

  const handleToggleRest = useCallback(() => {
    setResting((prev) => !prev);
  }, []);

  const handleResetView = useCallback(() => {
    setResetSignal((s) => s + 1);
  }, []);

  useEffect(() => {
    if (!open) return;

    const triggerEl = triggerRef?.current ?? null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(
      new CustomEvent("asto:scroll-lock", { detail: { locked: true } }),
    );

    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }

      if (e.key !== "Tab") return;
      const container = dialogRef.current;
      if (!container) return;

      const focusables = Array.from(
        container.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!container.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
        return;
      }
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      window.dispatchEvent(
        new CustomEvent("asto:scroll-lock", { detail: { locked: false } }),
      );
      triggerEl?.focus();
    };
  }, [open, triggerRef]);

  if (!open || typeof document === "undefined") return null;

  const mood = getMoodLabel(petCount, resting);

  return createPortal(
    <div
      className="asto-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-canvas/82 p-3 backdrop-blur-md sm:p-5 lg:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="asto-3d-modal-title"
        className="asto-modal-panel relative flex h-[min(88dvh,740px)] w-[min(94vw,1120px)] flex-col overflow-hidden rounded-2xl border border-border-strong/80 bg-elevated/96 shadow-xl"
      >
        {/* Top widescreen studio header */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-hairline px-5 py-3.5 sm:px-7">
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="font-mono text-[11px] font-medium text-accent uppercase">
              VTTA-01 · 3D Cinema Studio
            </span>
            <h2
              id="asto-3d-modal-title"
              className="truncate text-base font-semibold tracking-tight text-ink-primary sm:text-lg"
            >
              Asto — Interactive Arctic White Fox
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close 3D Asto Studio modal"
            className="btn-tactile inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-hairline text-ink-secondary hover:border-border-strong hover:text-ink-primary cursor-pointer"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Panoramic responsive Three.js stage */}
        <div className="relative min-h-0 flex-1 w-full bg-surface/60">
          {/* Subtle cinema viewfinder corner accents */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 z-10 h-4 w-4 border-t border-l border-border-strong/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 z-10 h-4 w-4 border-t border-r border-border-strong/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 z-10 h-4 w-4 border-b border-l border-border-strong/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 bottom-4 z-10 h-4 w-4 border-r border-b border-border-strong/60"
          />

          {/* Telemetry HUD badges */}
          <div className="pointer-events-none absolute top-5 left-6 z-10 flex flex-wrap items-center gap-2">
            <span
              aria-live="polite"
              className="rounded-full border border-hairline/90 bg-elevated/88 px-3 py-1 font-mono text-[11px] font-medium text-ink-primary backdrop-blur-xs"
            >
              Mood: <span className="text-accent">{mood}</span>
            </span>
            <span
              aria-live="polite"
              className="rounded-full border border-hairline/90 bg-elevated/88 px-3 py-1 font-mono text-[11px] text-ink-secondary tabular-nums backdrop-blur-xs"
            >
              Pats: {petCount}
            </span>
          </div>

          <Asto3DCompanion
            petSignal={petSignal}
            hopSignal={hopSignal}
            resting={resting}
            resetSignal={resetSignal}
            onHeadPat={handleCanvasHeadPat}
          />
        </div>

        {/* Sleek responsive cinema control bar */}
        <div className="flex shrink-0 flex-col justify-between gap-3 border-t border-hairline px-5 py-3.5 md:flex-row md:items-center sm:px-7">
          <p className="text-xs text-ink-secondary">
            Click or rub Asto&apos;s head to pet · Drag anywhere to orbit
            360&deg;.
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePetButton}
              className="btn-tactile inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-4 text-xs font-semibold text-accent-on hover:opacity-92 cursor-pointer"
            >
              Pet Asto
            </button>
            <button
              type="button"
              onClick={handleHopButton}
              className="btn-tactile inline-flex min-h-11 items-center justify-center rounded-md border border-border-strong bg-surface/75 px-4 text-xs font-semibold text-ink-primary hover:border-accent hover:text-accent cursor-pointer"
            >
              Hop
            </button>
            <button
              type="button"
              onClick={handleToggleRest}
              aria-pressed={resting}
              className="btn-tactile inline-flex min-h-11 items-center justify-center rounded-md border border-border-strong bg-surface/75 px-4 text-xs font-semibold text-ink-primary hover:border-accent hover:text-accent cursor-pointer"
            >
              {resting ? "Wake" : "Rest"}
            </button>
            <button
              type="button"
              onClick={handleResetView}
              className="btn-tactile inline-flex min-h-11 items-center justify-center rounded-md border border-hairline bg-elevated px-4 text-xs font-semibold text-ink-secondary hover:border-border-strong hover:text-ink-primary cursor-pointer"
            >
              Reset View
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

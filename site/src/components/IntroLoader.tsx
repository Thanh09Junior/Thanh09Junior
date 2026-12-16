/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

"use client";

import { useEffect, useState } from "react";
import { AstoMark } from "@/components/AstoMark";
import { INTRO_SESSION_KEY } from "@/lib/storage-keys";

export function IntroLoader() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [progress, setProgress] = useState(18);
  const [stage, setStage] = useState("Initializing");

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    try {
      if (window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1") {
        return;
      }
    } catch {
      return;
    }

    let cancelled = false;
    let finishTimer = 0;
    let hideTimer = 0;
    const showRaf = window.requestAnimationFrame(() => {
      if (!cancelled) setVisible(true);
    });
    let dismissed = false;
    let fontsDone = false;
    let docReady = document.readyState === "complete";
    const startTime = performance.now();

    const tryFinish = () => {
      if (cancelled || dismissed || !fontsDone || !docReady) return;
      dismissed = true;
      try {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
      } catch {
        // Ignore storage errors in restricted contexts
      }
      setProgress(100);
      setStage("Ready");
      const elapsed = performance.now() - startTime;
      const minDisplay = Math.max(0, 420 - elapsed);
      finishTimer = window.setTimeout(() => {
        if (cancelled) return;
        setLeaving(true);
        hideTimer = window.setTimeout(() => {
          if (!cancelled) setVisible(false);
        }, 340);
      }, minDisplay);
    };

    const onLoad = () => {
      if (cancelled) return;
      docReady = true;
      setProgress((prev) => Math.max(prev, fontsDone ? 96 : 74));
      setStage(fontsDone ? "Ready" : "Loading typography");
      tryFinish();
    };

    if (!docReady) {
      window.addEventListener("load", onLoad, { once: true });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (cancelled) return;
        fontsDone = true;
        setProgress((prev) => Math.max(prev, docReady ? 96 : 68));
        setStage(docReady ? "Ready" : "Finalizing view");
        tryFinish();
      });
    } else {
      fontsDone = true;
      tryFinish();
    }

    // Hard safety cap so the intro never lingers on slow networks
    const safetyTimer = window.setTimeout(() => {
      fontsDone = true;
      docReady = true;
      tryFinish();
    }, 750);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(showRaf);
      window.removeEventListener("load", onLoad);
      window.clearTimeout(safetyTimer);
      window.clearTimeout(finishTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading Asto — ${progress}%`}
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3 transition-all duration-350 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        leaving
          ? "-translate-y-4 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <div className="flex w-full max-w-[360px] flex-col gap-2 rounded-lg border border-border-strong/70 bg-elevated/92 px-4 py-3 shadow-sm backdrop-blur-md">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <AstoMark decorative className="h-5 w-5 text-ink-primary" />
            <span className="text-xs font-semibold tracking-tight text-ink-primary">
              Asto · {stage}
            </span>
          </div>
          <span className="font-mono text-xs font-medium text-ink-secondary tabular-nums">
            {String(progress).padStart(2, "0")}%
          </span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-hairline">
          <div
            className="h-full origin-left rounded-full bg-link transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </div>
    </div>
  );
}

/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Lightweight Lenis smooth-scroll provider + GPU-composited top scroll-progress hairline.
 * Automatically disables smooth-scroll inertia under `prefers-reduced-motion: reduce`,
 * resets scroll position on Next.js route transitions, and disposes cleanly on unmount.
 */
export function SmoothScrollProvider() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateProgress = (scroll: number, limit: number) => {
      const bar = progressBarRef.current;
      if (!bar) return;
      const ratio = limit > 0 ? Math.min(1, Math.max(0, scroll / limit)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      const onNativeScroll = () => {
        const limit =
          document.documentElement.scrollHeight - window.innerHeight;
        updateProgress(window.scrollY, limit);
      };
      onNativeScroll();
      window.addEventListener("scroll", onNativeScroll, { passive: true });
      window.addEventListener("resize", onNativeScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", onNativeScroll);
        window.removeEventListener("resize", onNativeScroll);
      };
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.15,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ({ scroll, limit }) => {
      updateProgress(scroll, limit);
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const onScrollLock = (event: Event) => {
      const custom = event as CustomEvent<{ locked?: boolean }>;
      if (custom.detail?.locked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    window.addEventListener("asto:scroll-lock", onScrollLock);

    return () => {
      window.removeEventListener("asto:scroll-lock", onScrollLock);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = "scaleX(0)";
    }
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        ref={progressBarRef}
        className="h-full w-full origin-left bg-accent will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

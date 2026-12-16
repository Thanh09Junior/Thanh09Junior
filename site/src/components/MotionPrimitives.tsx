/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AstoMark } from "@/components/AstoMark";

export interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  immediate?: boolean;
}

export function Reveal({
  children,
  className = "",
  delayMs = 0,
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    const node = ref.current;
    if (!node) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      const raf = window.requestAnimationFrame(() => setShown(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <div
      ref={ref}
      style={
        delayMs > 0
          ? { transitionDelay: `${delayMs}ms` }
          : undefined
      }
      className={`transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        shown ? "translate-y-0 opacity-100" : "translate-y-3.5 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function HairlineRule({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      const raf = window.requestAnimationFrame(() => setDrawn(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`h-px w-full origin-left bg-hairline transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        drawn ? "scale-x-100" : "scale-x-0"
      } ${className}`}
    />
  );
}

const ROUTE_META: Record<string, { index: string; title: string; subtitle: string }> = {
  "/": { index: "01", title: "Home", subtitle: "V.T.Thanh Assistant" },
  "/work": { index: "02", title: "Work", subtitle: "Selected Engineering" },
  "/architecture": { index: "03", title: "Architecture", subtitle: "System & Guardrails" },
  "/about": { index: "04", title: "About", subtitle: "Identity & Philosophy" },
  "/play": { index: "05", title: "Play", subtitle: "Arctic Dash Arcade" },
  "/privacy": { index: "06", title: "Privacy", subtitle: "Zero Cookies & Legal" },
};
const FALLBACK_META = { index: "00", title: "Asto", subtitle: "VTTA-01" };

const EASE = "cubic-bezier(0.77, 0, 0.175, 1)";

function metaFor(path: string) {
  return ROUTE_META[path.replace(/\/+$/, "") || "/"] ?? FALLBACK_META;
}
/**
 * Curtain-wipe route transition: a surface panel rises over the page,
 * the route swaps beneath it, then the panel lifts away while the new
 * page settles in. Falls back to instant navigation for reduced motion.
 */
export function PageTransitionShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const pageRef = useRef<HTMLDivElement | null>(null);
  const pendingRef = useRef<string | null>(null);
  const busyRef = useRef(false);
  const animRef = useRef<Animation | null>(null);
  const timerRef = useRef<number | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const contentAnimRef = useRef<Animation | null>(null);
  const [meta, setMeta] = useState(FALLBACK_META);

  const reset = () => {
    animRef.current?.cancel();
    animRef.current = null;
    contentAnimRef.current?.cancel();
    contentAnimRef.current = null;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    pendingRef.current = null;
    busyRef.current = false;
    const curtain = curtainRef.current;
    if (curtain) curtain.style.visibility = "hidden";
  };

  // Reveal phase once the new route has rendered.
  useEffect(() => {
    const curtain = curtainRef.current;
    const page = pageRef.current;
    if (!curtain || !pendingRef.current) return;
    pendingRef.current = null;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    if (!window.location.hash) window.scrollTo(0, 0);
    page?.animate(
      [
        { opacity: 0, transform: "translateY(20px) scale(0.992)" },
        { opacity: 1, transform: "translateY(0) scale(1)" },
      ],
      { duration: 480, delay: 60, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "backwards" }
    );
    const out = curtain.animate(
      [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }],
      { duration: 420, easing: EASE, fill: "forwards" }
    );
    animRef.current = out;
    out.onfinish = () => reset();
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const norm = (s: string) => s.replace(/\/+$/, "") || "/";
      if (norm(url.pathname) === norm(window.location.pathname)) return;
      const curtain = curtainRef.current;
      if (!curtain) return;
      event.preventDefault();
      event.stopPropagation();
      if (busyRef.current) return;
      busyRef.current = true;
      pendingRef.current = url.pathname;
      setMeta(metaFor(url.pathname));
      curtain.style.visibility = "visible";
      const cover = curtain.animate(
        [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
        { duration: 340, easing: EASE, fill: "forwards" }
      );
      animRef.current = cover;
      contentAnimRef.current = contentRef.current?.animate(
        [
          { opacity: 0, transform: "translateY(18px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 300, delay: 60, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "both" }
      ) ?? null;
      cover.onfinish = () => router.push(url.pathname + url.search + url.hash);
      // Safety net: never leave the curtain stuck.
      timerRef.current = window.setTimeout(() => {
        if (busyRef.current && pendingRef.current) reset();
      }, 6000);
    };
    const onPopState = () => reset();
    // Capture phase so we run before Next.js <Link> handlers.
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
      reset();
    };
  }, [router]);

  return (
    <>
      <div ref={pageRef} className="relative z-10 flex flex-1 flex-col">
        {children}
      </div>
      <div
        ref={curtainRef}
        aria-hidden="true"
        style={{
          visibility: "hidden",
          clipPath: "inset(100% 0 0 0)",
          backgroundImage:
            "radial-gradient(ellipse 70% 55% at 50% 45%, var(--atmo-glow-primary), transparent 72%)",
        }}
        className="pointer-events-none fixed inset-0 z-[70] border-t border-hairline bg-canvas/85 backdrop-blur-xl"
      >
        <div className="pointer-events-none absolute inset-4 flex flex-col items-center justify-center border border-hairline/70 sm:inset-8">
          <div ref={contentRef} className="flex flex-col items-center gap-4 text-center">
            <AstoMark decorative className="h-9 w-9" />
            <span className="font-mono text-[11px] tracking-[0.24em] text-ink-muted uppercase">
              {meta.index} / {meta.title}
            </span>
            <span className="font-serif text-4xl font-normal tracking-tight text-ink-primary italic sm:text-6xl">
              {meta.title}
            </span>
            <span className="font-sans text-xs tracking-[0.06em] text-ink-secondary sm:text-sm">
              {meta.subtitle}
            </span>
          </div>
          <span className="absolute bottom-4 font-mono text-[10px] tracking-[0.22em] text-ink-muted/80 uppercase">
            Asto · VTTA-01
          </span>
        </div>
      </div>
    </>
  );
}
"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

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

const ROUTE_LABELS: Record<string, string> = {
  "/": "Home",
  "/work": "Work",
  "/architecture": "Architecture",
  "/about": "About",
  "/play": "Play",
  "/privacy": "Privacy",
};

const EASE = "cubic-bezier(0.77, 0, 0.175, 1)";

function labelFor(path: string) {
  return ROUTE_LABELS[path] ?? "Asto";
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
  const [label, setLabel] = useState("");

  const reset = () => {
    animRef.current?.cancel();
    animRef.current = null;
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
        { opacity: 0, transform: "translateY(24px) scale(0.99)" },
        { opacity: 1, transform: "translateY(0) scale(1)" },
      ],
      { duration: 520, delay: 80, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "backwards" }
    );
    const out = curtain.animate(
      [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }],
      { duration: 460, easing: EASE, fill: "forwards" }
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
      setLabel(labelFor(url.pathname));
      curtain.style.visibility = "visible";
      const cover = curtain.animate(
        [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
        { duration: 360, easing: EASE, fill: "forwards" }
      );
      animRef.current = cover;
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
        style={{ visibility: "hidden", clipPath: "inset(100% 0 0 0)" }}
        className="pointer-events-none fixed inset-0 z-[70] flex items-end justify-between border-t border-hairline bg-surface p-6 sm:p-12"
      >
        <span className="font-mono text-xs tracking-[0.2em] text-ink-muted uppercase">
          Asto · VTTA-01
        </span>
        <span className="font-sans text-5xl font-semibold tracking-tight text-ink-primary sm:text-8xl">
          {label}
        </span>
      </div>
    </>
  );
}
/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AstoMark } from "@/components/AstoMark";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/architecture", label: "Architecture" },
  { href: "/about", label: "About" },
  { href: "/play", label: "Play" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const wasInsideDrawer =
          drawerRef.current?.contains(document.activeElement) ?? false;
        setMenuOpen(false);
        if (wasInsideDrawer) {
          menuButtonRef.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline/80 bg-canvas/82 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1160px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="btn-tactile inline-flex min-h-11 items-center gap-2.5 text-base font-semibold tracking-tight text-ink-primary hover:text-accent"
        >
          <AstoMark decorative className="h-7 w-7 shrink-0" />
          <span>Asto</span>
        </Link>

        {/* Desktop navigation — 5 distinct routed pages */}
        <div className="hidden items-center gap-7 sm:flex">
          <nav aria-label="Primary" className="flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`btn-tactile relative inline-flex min-h-11 items-center rounded-md px-3.5 text-sm font-medium ${
                    isActive
                      ? "text-ink-primary"
                      : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3.5 bottom-2 h-0.5 origin-left rounded-full bg-accent transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>
          <ThemeToggle />
        </div>

        {/* Mobile controls — zero horizontal overflow at 375px */}
        <div className="flex items-center gap-2 sm:hidden">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-md border border-border-strong bg-canvas/90 text-ink-primary hover:border-accent cursor-pointer"
          >
            {menuOpen ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation drawer */}
      {menuOpen && (
        <nav
          ref={drawerRef}
          id="mobile-nav-drawer"
          aria-label="Mobile primary"
          className="border-t border-hairline bg-canvas/95 backdrop-blur-md sm:hidden"
        >
          <div className="mx-auto flex w-full max-w-[1160px] flex-col divide-y divide-hairline px-5">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-12 items-center justify-between text-sm font-medium transition-colors ${
                    isActive
                      ? "text-ink-primary"
                      : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FoxMark } from "@/components/FoxEmblem";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#architecture", label: "Architecture" },
  { href: "/privacy", label: "Privacy" },
] as const;

export function SiteHeader() {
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
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 w-full max-w-[1160px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2.5 text-base font-semibold tracking-tight text-ink-primary transition-colors hover:text-accent"
        >
          <FoxMark decorative className="h-6 w-6 shrink-0" />
          <span>Lumi</span>
        </Link>

        {/* Desktop navigation — sparse 4-control bar */}
        <div className="hidden items-center gap-7 sm:flex">
          <nav aria-label="Primary" className="flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center text-sm font-medium text-ink-secondary transition-colors duration-180 hover:text-ink-primary"
              >
                {item.label}
              </Link>
            ))}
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border-strong bg-canvas text-ink-primary transition-colors hover:border-accent cursor-pointer"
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
          className="border-t border-hairline bg-canvas sm:hidden"
        >
          <div className="mx-auto flex w-full max-w-[1160px] flex-col divide-y divide-hairline px-5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center text-sm font-medium text-ink-secondary transition-colors hover:text-ink-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

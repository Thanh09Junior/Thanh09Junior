/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

import Link from "next/link";
import { AstoMark } from "@/components/AstoMark";
import { PrivacyNoticeLink } from "@/components/PrivacyNoticeLink";
import { SITE_META } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-hairline/80 bg-canvas/80 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-5 px-5 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <AstoMark decorative className="h-6 w-6 shrink-0" />
          <div className="flex flex-col gap-0.5">
            <p className="text-ink-secondary">
              <span className="font-semibold text-ink-primary">
                {SITE_META.name}
              </span>{" "}
              — Built for{" "}
              <a
                href={SITE_META.principalGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link underline decoration-link/45 underline-offset-4 transition-colors hover:decoration-link"
              >
                {SITE_META.principalName} ({SITE_META.principalHandle})
              </a>
            </p>
            <p className="text-xs text-ink-muted">{SITE_META.location}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/play"
            className="inline-flex min-h-11 items-center text-sm text-ink-muted underline-offset-4 transition-colors hover:text-ink-primary hover:underline"
          >
            Play
          </Link>
          <Link
            href="/about"
            className="inline-flex min-h-11 items-center text-sm text-ink-muted underline-offset-4 transition-colors hover:text-ink-primary hover:underline"
          >
            About
          </Link>
          <a
            href={SITE_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm text-ink-muted underline-offset-4 transition-colors hover:text-ink-primary hover:underline"
          >
            GitHub
          </a>
          <PrivacyNoticeLink className="min-h-11" />
        </div>
      </div>
    </footer>
  );
}

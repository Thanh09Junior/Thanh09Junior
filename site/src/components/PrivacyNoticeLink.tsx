/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

import Link from "next/link";

interface PrivacyNoticeLinkProps {
  className?: string;
}

export function PrivacyNoticeLink({ className = "" }: PrivacyNoticeLinkProps) {
  return (
    <Link
      href="/privacy"
      className={`inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-link transition-colors ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
      />
      <span>0 cookies · Privacy notice</span>
    </Link>
  );
}

/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

import Link from "next/link";
import { PixelFox } from "@/components/PixelFox";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto flex w-full max-w-[680px] flex-1 flex-col items-start justify-center gap-6 px-5 py-24 sm:px-8"
    >
      <div className="flex items-center gap-3">
        <PixelFox decorative width={40} height={40} />
        <span className="font-mono text-sm font-medium text-accent">404</span>
      </div>
      <h1 className="text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-bold tracking-[-0.025em] text-ink-primary">
        No track at this path.
      </h1>
      <p className="max-w-[52ch] text-base leading-relaxed text-ink-secondary">
        The requested route does not exist on this site. Return to the main page
        to inspect Asto&apos;s operating architecture and verified work.
      </p>
      <Link
        href="/"
        className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-on transition-opacity duration-180 hover:opacity-90"
      >
        Return to Asto
      </Link>
    </main>
  );
}

/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ArcticDashGame } from "@/components/ArcticDashGame";
import { HairlineRule, Reveal } from "@/components/MotionPrimitives";
import { GAME_BEST_STORAGE_KEY } from "@/lib/security";

export const metadata: Metadata = {
  title: "Play — Arctic Dash",
  description:
    "Run the glacial horizon with blue-eyed pixel Asto. Leap over ice shards and AI-slop glitch blocks, collect verification crystals, and track your local high score.",
  alternates: {
    canonical: "/play",
  },
};

export default function PlayPage() {
  return (
    <main id="main-content" className="flex-1">
      <section aria-labelledby="play-page-heading">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-10 px-5 py-14 sm:px-8 md:py-20 lg:px-12">
          <div className="hero-rise flex flex-col gap-4">
            <span className="font-mono text-xs font-medium text-accent">
              ARCADE · 60FPS CANVAS · ZERO COOKIES
            </span>
            <h1
              id="play-page-heading"
              className="text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink-primary"
            >
              Arctic Dash
            </h1>
            <p className="max-w-[62ch] font-serif text-xl leading-[1.5] text-ink-secondary italic">
              Guide blue-eyed pixel Asto across the glacial horizon. Leap over
              jagged ice shards and red AI-slop glitch blocks while collecting
              blue verification crystals.
            </p>
          </div>

          <Reveal immediate>
            <ArcticDashGame />
          </Reveal>

          <HairlineRule />

          <Reveal delayMs={60}>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="flex flex-col gap-2 rounded-xl border border-hairline/90 bg-elevated/70 p-6 backdrop-blur-sm">
                <h2 className="text-base font-semibold text-ink-primary">
                  Controls
                </h2>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  Press <code className="font-mono text-ink-primary">Space</code>,{" "}
                  <code className="font-mono text-ink-primary">↑</code>,{" "}
                  <code className="font-mono text-ink-primary">W</code>, or tap
                  to jump with instant input buffering &amp; double-jump. Press{" "}
                  <code className="font-mono text-ink-primary">↓</code> or{" "}
                  <code className="font-mono text-ink-primary">S</code> to
                  fast-fall, and{" "}
                  <code className="font-mono text-ink-primary">R</code> to
                  restart.
                </p>
              </div>
              <div className="flex flex-col gap-2 rounded-xl border border-hairline/90 bg-elevated/70 p-6 backdrop-blur-sm">
                <h2 className="text-base font-semibold text-ink-primary">
                  Theme &amp; Motion Aware
                </h2>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  The arena adapts live to Arctic Snow (Light) and Polar Night
                  (Dark), respects{" "}
                  <code className="font-mono text-ink-primary">
                    prefers-reduced-motion
                  </code>
                  , and plays zero unsolicited audio.
                </p>
              </div>
              <div className="flex flex-col gap-2 rounded-xl border border-hairline/90 bg-elevated/70 p-6 backdrop-blur-sm">
                <h2 className="text-base font-semibold text-ink-primary">
                  Local High Score Only
                </h2>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  Your best score is stored strictly on-device under{" "}
                  <code className="font-mono text-ink-primary">
                    {GAME_BEST_STORAGE_KEY}
                  </code>{" "}
                  with zero cookies or network calls.{" "}
                  <Link
                    href="/privacy"
                    className="text-link underline decoration-link/50 underline-offset-4 hover:decoration-link"
                  >
                    Privacy notice
                  </Link>
                  .
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

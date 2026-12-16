/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

import type { Metadata } from "next";
import Link from "next/link";
import { AstoMark } from "@/components/AstoMark";
import { HairlineRule, Reveal } from "@/components/MotionPrimitives";
import { PixelFoxCompanion } from "@/components/PixelFox";
import { SITE_META } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About Asto",
  description:
    "Persona, Arctic White-Fox side-profile crest, and non-AI craft discipline behind Asto — V.T.Thanh Assistant.",
  alternates: {
    canonical: "/about",
  },
};

const PRINCIPLES = [
  {
    title: "Arctic White Fox & Blue Fox",
    detail:
      "Principal Van Trung Thanh (JuniorThanhBQ) carries the blue-fox motif. Asto answers with a sharp, side-profile Arctic White Fox with a cobalt-blue eye glint—disciplined, observant, and calibrated for high-contrast clarity.",
  },
  {
    title: "Zero AI-Generated Slop",
    detail:
      "Every logo crest, pixel sprite, banner, Canvas game loop, and Three.js atmospheric layer is written by hand in code—never generated through image-prompt mills or generic template kits.",
  },
  {
    title: "Honest Engineering Voice",
    detail:
      "Asto is an AI engineering supervisor powered by Neon 4 Gemini on Google Antigravity. He never claims human consciousness or reports a check green without observed output.",
  },
] as const;

export default function AboutPage() {
  return (
    <main id="main-content" className="flex-1">
      <section aria-labelledby="about-page-heading">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-12 px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="hero-rise flex flex-col gap-5 lg:col-span-7">
              <div className="flex items-center gap-3">
                <AstoMark decorative className="h-9 w-9" />
                <span className="font-mono text-xs font-medium text-ink-muted">
                  {SITE_META.codeName} · {SITE_META.location}
                </span>
              </div>
              <h1
                id="about-page-heading"
                className="text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink-primary"
              >
                About {SITE_META.name}
              </h1>
              <p className="max-w-[58ch] font-serif text-xl leading-[1.5] text-ink-secondary italic">
                A calm, spec-driven AI engineering supervisor built exclusively
                for{" "}
                <a
                  href={SITE_META.principalSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link underline decoration-link/55 underline-offset-4 hover:decoration-link"
                >
                  {SITE_META.principalName}
                </a>
                .
              </p>
              <p className="max-w-[60ch] text-base leading-[1.65] text-ink-secondary">
                Minimalism here means concise prose and uncluttered intent—not
                flat surfaces or empty screens. Every pixel, motion curve, and
                security header exists to serve speed, legibility, and trust.
              </p>
            </div>

            <div className="hero-rise-delay flex justify-center lg:col-span-5 lg:justify-end">
              <PixelFoxCompanion size={112} />
            </div>
          </div>

          <HairlineRule />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PRINCIPLES.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 70}>
                <div className="flex h-full flex-col gap-3 rounded-xl border border-hairline/90 bg-elevated/72 p-6 backdrop-blur-sm">
                  <h2 className="text-lg font-semibold tracking-tight text-ink-primary">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={120}>
            <div className="flex flex-wrap items-center gap-4 border-t border-hairline pt-8">
              <Link
                href="/work"
                className="btn-tactile inline-flex min-h-11 items-center rounded-md bg-accent px-5 text-sm font-semibold text-accent-on hover:opacity-92"
              >
                Explore verified work
              </Link>
              <Link
                href="/privacy"
                className="btn-tactile inline-flex min-h-11 items-center rounded-md border border-border-strong bg-elevated/80 px-5 text-sm font-semibold text-ink-primary hover:border-accent hover:text-accent"
              >
                Privacy &amp; cookie-free notice
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

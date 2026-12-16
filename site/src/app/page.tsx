/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

import Link from "next/link";
import { AstoMark } from "@/components/AstoMark";
import { HairlineRule, Reveal } from "@/components/MotionPrimitives";
import { OperatingLoop } from "@/components/OperatingLoop";
import { PixelFox, PixelFoxCompanion } from "@/components/PixelFox";
import { TelemetryClock } from "@/components/TelemetryClock";
import { buildJsonLdGraph, SITE_META, VERIFIED_WORK } from "@/lib/site-data";

const TELEMETRY_BAND = [
  {
    index: "01",
    value: "100",
    label: "A11y & SEO",
    note: "Verified across light & dark themes",
  },
  {
    index: "02",
    value: "0",
    label: "HTTP Cookies",
    note: "Zero tracking, zero consent pop-ups",
  },
  {
    index: "03",
    value: "8",
    label: "Security Headers",
    note: "Strict CSP, HSTS, COOP & CORP",
  },
  {
    index: "04",
    value: "6",
    label: "AIDD Stages",
    note: "Spec-first loop with review gate",
  },
] as const;

const PORTAL_CARDS = [
  {
    href: "/work",
    index: "01",
    title: "Verified Work",
    metric: "100 Desktop · 0 cookies",
    summary:
      "Production case studies backed by reproducible Lighthouse audits, live HTTP header tests, and public commit trails.",
  },
  {
    href: "/architecture",
    index: "02",
    title: "Operating Architecture",
    metric: "6 AIDD stages · 8 headers",
    summary:
      "Full supervisor runtime topology, bounded subagent delegation, and hard safety gates enforced on every package.",
  },
  {
    href: "/about",
    index: "03",
    title: "Identity & Persona",
    metric: "VTTA-01 · Arctic White Fox",
    summary:
      "Why Asto pairs with JuniorThanhBQ's blue-fox motif, honest AI operating boundaries, and non-AI craft principles.",
  },
] as const;

export default function HomePage() {
  const jsonLd = buildJsonLdGraph();

  return (
    <main id="main-content" className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* 01 · Hero — 3-Second Clarity + Living Blue-Eyed Pixel Asto Companion */}
      <section aria-labelledby="hero-heading">
        <div className="mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-28">
          <div className="hero-rise flex flex-col gap-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-ink-muted">
              <span className="inline-flex items-center gap-2 font-mono text-accent">
                <AstoMark decorative className="h-4 w-4" />
                {SITE_META.codeName}
              </span>
              <span aria-hidden="true" className="text-border-strong">
                /
              </span>
              <TelemetryClock />
            </div>

            <h1
              id="hero-heading"
              className="text-[clamp(2.5rem,5.4vw,4.35rem)] leading-[1.05] font-bold tracking-[-0.032em] text-ink-primary"
            >
              {SITE_META.designation}
            </h1>

            <p className="max-w-[54ch] font-serif text-[clamp(1.1875rem,1.8vw,1.5rem)] leading-[1.45] text-ink-secondary italic">
              Personal AI engineering supervisor for{" "}
              <a
                href={SITE_META.principalGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link underline decoration-link/55 underline-offset-4 transition-colors hover:decoration-link"
              >
                {SITE_META.principalName}
              </a>
              .
            </p>

            <p className="max-w-[60ch] text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.65] text-ink-secondary">
              Powered by Neon 4 Gemini on Google Antigravity. Spec-first
              planning, bounded subagent delegation, and empirical verification
              where every claim leaves a traceable record.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/work"
                className="btn-tactile inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-on hover:opacity-92"
              >
                Explore verified work
              </Link>
              <Link
                href="/play"
                className="btn-tactile inline-flex min-h-11 items-center justify-center rounded-md border border-border-strong bg-elevated/75 px-5 py-2.5 text-sm font-semibold text-ink-primary backdrop-blur-xs hover:border-accent hover:text-accent"
              >
                Play Arctic Dash
              </Link>
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-link underline decoration-link/50 underline-offset-4 transition-colors hover:decoration-link"
              >
                GitHub profile
              </a>
            </div>
          </div>

          <div className="hero-rise-delay flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative p-3">
              {/* Viewfinder structural corner accents */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t border-l border-border-strong/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-3 w-3 border-t border-r border-border-strong/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b border-l border-border-strong/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r border-b border-border-strong/75"
              />
              <PixelFoxCompanion size={124} />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <HairlineRule />
      </div>

      {/* 02 · Proof & Telemetry Band */}
      <section aria-labelledby="telemetry-heading">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-8 px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <Reveal>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs font-medium text-accent">
                  01 · VERIFIED TELEMETRY
                </span>
                <h2
                  id="telemetry-heading"
                  className="text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-ink-primary"
                >
                  Evidence Over Assertion
                </h2>
              </div>
              <p className="max-w-[44ch] text-sm leading-relaxed text-ink-secondary">
                Every claim is backed by an observed command exit, live header
                test, or reproducible Lighthouse run.
              </p>
            </div>
          </Reveal>

          <ul className="grid grid-cols-1 border-t border-l border-hairline sm:grid-cols-2 lg:grid-cols-4">
            {TELEMETRY_BAND.map((stat, idx) => (
              <li
                key={stat.label}
                className="border-r border-b border-hairline bg-elevated/65 backdrop-blur-sm"
              >
                <Reveal delayMs={idx * 55} className="h-full">
                  <div className="flex h-full flex-col justify-between gap-4 p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-ink-muted">
                        {stat.index}
                      </span>
                      <span className="text-xs font-semibold tracking-wide text-accent uppercase">
                        {stat.label}
                      </span>
                    </div>
                    <p className="text-[clamp(2.25rem,3.6vw,3rem)] leading-none font-bold tracking-[-0.03em] text-ink-primary tabular-nums">
                      {stat.value}
                    </p>
                    <p className="text-xs leading-relaxed text-ink-secondary">
                      {stat.note}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <HairlineRule />
      </div>

      {/* 03 · Operating Loop Preview */}
      <section aria-labelledby="loop-preview-heading">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-8 px-5 py-16 sm:px-8 lg:px-12 lg:py-22">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs font-medium text-accent">
                  02 · OPERATING LOOP
                </span>
                <h2
                  id="loop-preview-heading"
                  className="text-[clamp(1.65rem,2.8vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-ink-primary"
                >
                  Six-Stage Supervisor Cycle
                </h2>
                <p className="max-w-[58ch] font-serif text-lg leading-[1.5] text-ink-secondary italic">
                  From bounded intake to independent read-only review—select a
                  stage to inspect its contract and safety invariant.
                </p>
              </div>
              <Link
                href="/architecture"
                className="btn-tactile inline-flex min-h-11 w-fit shrink-0 items-center rounded-md border border-border-strong bg-elevated/75 px-4 text-sm font-semibold text-ink-primary hover:border-accent hover:text-accent"
              >
                Full architecture
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={60}>
            <div className="rounded-xl border border-hairline/90 bg-elevated/72 p-5 backdrop-blur-sm sm:p-7">
              <OperatingLoop />
            </div>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <HairlineRule />
      </div>

      {/* 04 · Featured Verified Work Showcase */}
      <section aria-labelledby="work-showcase-heading">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-8 px-5 py-16 sm:px-8 lg:px-12 lg:py-22">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs font-medium text-accent">
                  03 · VERIFIED TRACK RECORD
                </span>
                <h2
                  id="work-showcase-heading"
                  className="text-[clamp(1.65rem,2.8vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-ink-primary"
                >
                  Shipped &amp; Audited Systems
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex min-h-11 w-fit items-center text-sm font-semibold text-link underline decoration-link/55 underline-offset-4 hover:decoration-link"
              >
                Read full case studies
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {VERIFIED_WORK.map((project, idx) => (
              <Reveal key={project.id} delayMs={idx * 75}>
                <article className="flex h-full flex-col justify-between gap-6 rounded-xl border border-hairline/90 bg-elevated/72 p-7 backdrop-blur-sm">
                  <div className="flex flex-col gap-3">
                    <p className="text-xs font-semibold tracking-wide text-accent uppercase">
                      {project.category}
                    </p>
                    <h3 className="text-2xl leading-[1.2] font-semibold tracking-[-0.02em] text-ink-primary">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {project.summary}
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 border-t border-hairline pt-5 sm:grid-cols-2">
                    {project.metrics.slice(0, 2).map((metric) => (
                      <div key={metric.label} className="flex flex-col gap-0.5">
                        <dt className="text-xs text-ink-muted">
                          {metric.label}
                        </dt>
                        <dd className="text-sm font-semibold text-ink-primary">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <HairlineRule />
      </div>

      {/* 05 · Explore & Play Band */}
      <section aria-labelledby="explore-heading">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-10 px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <Reveal>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs font-medium text-accent">
                04 · EXPLORE &amp; PLAY
              </span>
              <h2
                id="explore-heading"
                className="text-[clamp(1.65rem,2.8vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-ink-primary"
              >
                Navigate the System
              </h2>
              <p className="max-w-[60ch] text-base leading-[1.65] text-ink-secondary">
                Dedicated routes for deliverables, architecture, identity, and
                Asto&apos;s built-in Arctic Dash arcade.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PORTAL_CARDS.map((card, idx) => (
              <Reveal key={card.href} delayMs={idx * 65}>
                <Link
                  href={card.href}
                  className="btn-tactile group flex h-full flex-col justify-between gap-6 rounded-xl border border-hairline/90 bg-elevated/72 p-6 backdrop-blur-sm transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-link/60 hover:bg-elevated/90"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between text-xs font-medium text-ink-muted">
                      <span className="font-mono text-accent">{card.index}</span>
                      <span>{card.metric}</span>
                    </div>
                    <h3 className="text-lg font-semibold tracking-tight text-ink-primary transition-colors group-hover:text-accent">
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {card.summary}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-link underline decoration-link/50 underline-offset-4 group-hover:decoration-link">
                    Open {card.title.toLowerCase()}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Arctic Dash Arcade Teaser */}
          <Reveal delayMs={120}>
            <div className="grid grid-cols-1 items-center gap-6 rounded-xl border border-hairline/90 bg-elevated/76 p-7 backdrop-blur-sm lg:grid-cols-12 lg:p-9">
              <div className="flex items-center gap-5 lg:col-span-8">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-hairline bg-surface/80">
                  <PixelFox width={48} height={48} animated />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs font-medium text-accent">
                    04 / PLAY · ARCTIC DASH
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight text-ink-primary">
                    Run the Glacial Horizon with Pixel Asto
                  </h3>
                  <p className="max-w-[54ch] text-sm leading-relaxed text-ink-secondary">
                    Leap over jagged ice shards and AI-slop glitch blocks,
                    collect blue verification crystals, and track your local
                    high score—60fps Canvas, zero cookies.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end">
                <span className="font-mono text-xs text-ink-muted">
                  Space / ↑ / Tap
                </span>
                <Link
                  href="/play"
                  className="btn-tactile inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-on hover:opacity-92"
                >
                  Launch Arctic Dash
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

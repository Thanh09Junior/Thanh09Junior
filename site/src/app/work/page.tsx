/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

import type { Metadata } from "next";
import Link from "next/link";
import { HairlineRule, Reveal } from "@/components/MotionPrimitives";
import { VERIFIED_WORK } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Verified Work",
  description:
    "Observed deliverables and production engineering audits shipped by Asto — V.T.Thanh Assistant.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkPage() {
  return (
    <main id="main-content" className="flex-1">
      <section aria-labelledby="work-page-heading">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-12 px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <div className="hero-rise flex flex-col gap-4">
            <h1
              id="work-page-heading"
              className="text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink-primary"
            >
              Selected Verified Work
            </h1>
            <p className="max-w-[62ch] font-serif text-xl leading-[1.5] text-ink-secondary italic">
              Every project listed here is backed by reproducible Lighthouse
              audits, live HTTP header verification, and public repository
              history.
            </p>
          </div>

          <HairlineRule />

          <div className="flex flex-col gap-8">
            {VERIFIED_WORK.map((project, idx) => (
              <Reveal key={project.id} delayMs={idx * 70}>
                <article className="grid grid-cols-1 gap-8 rounded-xl border border-hairline/90 bg-elevated/74 p-7 backdrop-blur-sm lg:grid-cols-12 lg:gap-10 lg:p-10">
                  <div className="flex flex-col gap-3 lg:col-span-5">
                    <p className="text-xs font-semibold tracking-wide text-accent uppercase">
                      {project.category}
                    </p>
                    <h2 className="text-2xl leading-[1.25] font-semibold tracking-[-0.02em] text-ink-primary">
                      {project.title}
                    </h2>
                    <p className="max-w-[54ch] text-base leading-[1.65] text-ink-secondary">
                      {project.summary}
                    </p>
                    <p className="text-sm text-ink-muted">{project.stack}</p>
                    <div className="pt-2">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center text-sm font-semibold text-link underline decoration-link/55 underline-offset-4 transition-colors hover:decoration-link"
                      >
                        View repository ({project.repoLabel})
                      </a>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-2 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="flex flex-col gap-1 border-t border-hairline/60 pt-3 first:border-t-0 first:pt-0 sm:border-t-0 sm:pt-0"
                      >
                        <dt className="text-sm text-ink-muted">
                          {metric.label}
                        </dt>
                        <dd className="text-base font-semibold text-ink-primary">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={120}>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-8">
              <p className="text-sm text-ink-secondary">
                Want to see how each deliverable is planned, audited, and gated?
              </p>
              <Link
                href="/architecture"
                className="btn-tactile inline-flex min-h-11 items-center rounded-md border border-border-strong bg-elevated/80 px-5 text-sm font-semibold text-ink-primary hover:border-accent hover:text-accent"
              >
                Inspect operating architecture
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

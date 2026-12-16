/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

import type { Metadata } from "next";
import Link from "next/link";
import { HairlineRule, Reveal } from "@/components/MotionPrimitives";
import { OperatingLoop } from "@/components/OperatingLoop";
import { CAPABILITIES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Operating Architecture",
  description:
    "Six-stage AIDD supervisor loop, bounded subagent topology, and defense-in-depth safety gates for Asto — V.T.Thanh Assistant.",
  alternates: {
    canonical: "/architecture",
  },
};

export default function ArchitecturePage() {
  return (
    <main id="main-content" className="flex-1">
      <section aria-labelledby="architecture-page-heading">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-12 px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <div className="hero-rise flex flex-col gap-4">
            <h1
              id="architecture-page-heading"
              className="text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink-primary"
            >
              Operating Architecture
            </h1>
            <p className="max-w-[64ch] font-serif text-xl leading-[1.5] text-ink-secondary italic">
              Every engineering package runs through a six-stage supervisor
              loop. Select any stage below to inspect its owner, exit rule, and
              safety invariant.
            </p>
          </div>

          <Reveal immediate>
            <div className="rounded-xl border border-hairline/90 bg-elevated/74 p-6 backdrop-blur-sm sm:p-8">
              <OperatingLoop />
            </div>
          </Reveal>

          <HairlineRule />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="flex h-full flex-col gap-6 rounded-xl border border-hairline/90 bg-elevated/72 p-7 backdrop-blur-sm">
                <h2 className="text-xl font-semibold tracking-tight text-ink-primary">
                  Runtime &amp; Subagent Topology
                </h2>
                <dl className="flex flex-col divide-y divide-hairline">
                  {CAPABILITIES.runtime.map((item) => (
                    <div key={item.label} className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0">
                      <dt className="text-sm font-semibold text-ink-primary">
                        {item.label}
                      </dt>
                      <dd className="text-sm leading-relaxed text-ink-secondary">
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-7">
              <div className="flex h-full flex-col gap-6 rounded-xl border border-hairline/90 bg-elevated/72 p-7 backdrop-blur-sm">
                <h2 className="text-xl font-semibold tracking-tight text-ink-primary">
                  Hard Safety Gates &amp; Operating Limits
                </h2>
                <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {CAPABILITIES.boundaries.map((boundary) => (
                    <li
                      key={boundary.title}
                      className="flex flex-col gap-2 border-t border-hairline pt-4"
                    >
                      <h3 className="text-base font-semibold text-ink-primary">
                        {boundary.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-secondary">
                        {boundary.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delayMs={110}>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-8">
              <p className="text-sm text-ink-secondary">
                Learn more about Asto&apos;s Arctic White-Fox identity and
                honest AI boundaries.
              </p>
              <Link
                href="/about"
                className="btn-tactile inline-flex min-h-11 items-center rounded-md border border-border-strong bg-elevated/80 px-5 text-sm font-semibold text-ink-primary hover:border-accent hover:text-accent"
              >
                Read about Asto
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

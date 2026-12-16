import type { Metadata } from "next";
import Link from "next/link";
import { HairlineRule, Reveal } from "@/components/MotionPrimitives";
import {
  GAME_BEST_STORAGE_KEY,
  INTRO_SESSION_KEY,
  THEME_STORAGE_KEY,
} from "@/lib/security";

export const metadata: Metadata = {
  title: "Privacy & Cookie-Free Notice",
  description:
    "Strictly zero-cookie privacy disclosure for Asto — V.T.Thanh Assistant (GDPR, ePrivacy, and CCPA transparency).",
  alternates: {
    canonical: "/privacy",
  },
};

const PRIVACY_PILLARS = [
  {
    index: "01",
    id: "cookies-heading",
    title: "Strictly Zero Cookies",
    summary: "GDPR, ePrivacy & CCPA compliance by omission.",
    body: "No HTTP cookies (essential or non-essential) are set by any route on this site. Because zero tracking, analytics, advertising, or cross-site cookies exist, no intrusive consent pop-up banner is needed.",
  },
  {
    index: "02",
    id: "third-party-heading",
    title: "Zero Third-Party Runtime Requests",
    summary: "Self-hosted fonts and zero external beacons.",
    body: "Typography is self-hosted at build time. No external font CDNs, analytics pixels, social embeds, or ad scripts are requested by your browser. External links open only when clicked and carry rel=\"noopener noreferrer\".",
  },
  {
    index: "03",
    id: "hosting-heading",
    title: "Edge Delivery & Contact",
    summary: "Static Vercel delivery with transparent stewardship.",
    body: "This static site is hosted on Vercel. Edge infrastructure may process transient HTTP metadata strictly to deliver pages and mitigate abuse.",
  },
] as const;

export default function PrivacyPage() {
  return (
    <main id="main-content" className="flex-1">
      <section aria-labelledby="privacy-page-heading">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-12 px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <div className="hero-rise flex flex-col gap-4">
            <Link
              href="/"
              className="inline-flex min-h-11 w-fit items-center text-sm font-medium text-link underline decoration-link/50 underline-offset-4 transition-colors hover:decoration-link"
            >
              Back to Home
            </Link>
            <h1
              id="privacy-page-heading"
              className="text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink-primary"
            >
              Privacy &amp; Cookie-Free Notice
            </h1>
            <p className="max-w-[62ch] font-serif text-xl leading-[1.5] text-ink-secondary italic">
              This site sets zero cookies, loads zero third-party trackers, and
              collects zero personal data.
            </p>
          </div>

          <HairlineRule />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PRIVACY_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.id} delayMs={idx * 65}>
                <article
                  aria-labelledby={pillar.id}
                  className="flex h-full flex-col gap-3 rounded-xl border border-hairline/90 bg-elevated/74 p-6 backdrop-blur-sm"
                >
                  <span className="font-mono text-xs font-medium text-accent">
                    {pillar.index}
                  </span>
                  <h2
                    id={pillar.id}
                    className="text-lg font-semibold tracking-tight text-ink-primary"
                  >
                    {pillar.title}
                  </h2>
                  <p className="text-xs font-medium text-ink-muted">
                    {pillar.summary}
                  </p>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {pillar.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Local Storage Transparency Panel — unified with site grid */}
          <Reveal delayMs={100}>
            <section
              aria-labelledby="storage-heading"
              className="grid grid-cols-1 gap-8 rounded-xl border border-hairline/90 bg-elevated/74 p-7 backdrop-blur-sm lg:grid-cols-12 lg:p-10"
            >
              <div className="flex flex-col gap-3 lg:col-span-5">
                <span className="font-mono text-xs font-medium text-accent">
                  04 · Browser Storage
                </span>
                <h2
                  id="storage-heading"
                  className="text-2xl font-semibold tracking-tight text-ink-primary"
                >
                  Local Functional Preferences Only
                </h2>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  Browser storage is used strictly on-device for three
                  functional conveniences and is never transmitted to any
                  server.
                </p>
              </div>

              <dl className="grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-3 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <div className="flex flex-col gap-1.5">
                  <dt className="text-xs font-semibold text-ink-muted uppercase">
                    Theme Preference (localStorage)
                  </dt>
                  <dd className="text-sm text-ink-secondary">
                    Key{" "}
                    <code className="font-mono text-ink-primary">
                      {THEME_STORAGE_KEY}
                    </code>{" "}
                    stores <code className="font-mono text-ink-primary">light</code>{" "}
                    or <code className="font-mono text-ink-primary">dark</code>{" "}
                    only if you toggle the theme.
                  </dd>
                </div>

                <div className="flex flex-col gap-1.5">
                  <dt className="text-xs font-semibold text-ink-muted uppercase">
                    Arctic Dash Best (localStorage)
                  </dt>
                  <dd className="text-sm text-ink-secondary">
                    Key{" "}
                    <code className="font-mono text-ink-primary">
                      {GAME_BEST_STORAGE_KEY}
                    </code>{" "}
                    stores your personal high score on{" "}
                    <code className="font-mono text-ink-primary">/play</code>{" "}
                    locally in your browser.
                  </dd>
                </div>

                <div className="flex flex-col gap-1.5">
                  <dt className="text-xs font-semibold text-ink-muted uppercase">
                    Intro State (sessionStorage)
                  </dt>
                  <dd className="text-sm text-ink-secondary">
                    Key{" "}
                    <code className="font-mono text-ink-primary">
                      {INTRO_SESSION_KEY}
                    </code>{" "}
                    ensures the readiness loader plays once per tab session and
                    clears automatically when you close the tab.
                  </dd>
                </div>
              </dl>
            </section>
          </Reveal>

          {/* Third-Party Media, Licenses & Attribution */}
          <Reveal delayMs={125}>
            <section
              aria-labelledby="licensing-heading"
              className="grid grid-cols-1 gap-8 rounded-xl border border-hairline/90 bg-elevated/74 p-7 backdrop-blur-sm lg:grid-cols-12 lg:p-10"
            >
              <div className="flex flex-col gap-3 lg:col-span-5">
                <span className="font-mono text-xs font-medium text-accent">
                  05 · Media, Licenses &amp; ToS
                </span>
                <h2
                  id="licensing-heading"
                  className="text-2xl font-semibold tracking-tight text-ink-primary"
                >
                  Third-Party Resources &amp; Compliance
                </h2>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  All visual emblems, banners, pixel sprites, and interactive
                  graphics on this site are hand-coded originals with zero
                  AI-generated media. Third-party creative assets used across
                  the project are explicitly licensed and attributed below.
                </p>
              </div>

              <dl className="flex flex-col gap-6 border-t border-hairline pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <div className="flex flex-col gap-1.5">
                  <dt className="text-xs font-semibold text-ink-muted uppercase">
                    Ambient Lo-Fi Music — &ldquo;Study And Relax&rdquo; by Kevin MacLeod
                  </dt>
                  <dd className="text-sm leading-relaxed text-ink-secondary">
                    Source:{" "}
                    <a
                      href="https://incompetech.com/wordpress/2020/01/study-and-relax/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link underline decoration-link/50 underline-offset-4 hover:decoration-link"
                    >
                      incompetech.com/wordpress/2020/01/study-and-relax/
                    </a>{" "}
                    · License:{" "}
                    <a
                      href="https://creativecommons.org/licenses/by/4.0/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link underline decoration-link/50 underline-offset-4 hover:decoration-link"
                    >
                      Creative Commons Attribution 4.0 International (CC BY 4.0)
                    </a>
                    . Compliance: Self-hosted unmodified as{" "}
                    <code className="font-mono text-ink-primary">
                      /audio/study-and-relax.mp3
                    </code>{" "}
                    (no third-party streaming beacons) with explicit author,
                    title, source, and license attribution in both the audio
                    controller and this notice.
                  </dd>
                </div>

                <div className="flex flex-col gap-1.5 border-t border-hairline/70 pt-5">
                  <dt className="text-xs font-semibold text-ink-muted uppercase">
                    GitHub Profile Avatar Only — Arctic Fox Photo by Caleb Falkenhagen
                  </dt>
                  <dd className="text-sm leading-relaxed text-ink-secondary">
                    Source:{" "}
                    <a
                      href="https://www.pexels.com/photo/downy-arctic-fox-27067817/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link underline decoration-link/50 underline-offset-4 hover:decoration-link"
                    >
                      pexels.com/photo/downy-arctic-fox-27067817/
                    </a>{" "}
                    · License:{" "}
                    <a
                      href="https://www.pexels.com/license/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link underline decoration-link/50 underline-offset-4 hover:decoration-link"
                    >
                      Pexels License
                    </a>
                    . Compliance: Used strictly as the GitHub account profile
                    avatar (never redistributed, sold, or hosted on this Vercel
                    homepage or inside repository assets).
                  </dd>
                </div>

                <div className="flex flex-col gap-1.5 border-t border-hairline/70 pt-5">
                  <dt className="text-xs font-semibold text-ink-muted uppercase">
                    Repository Code &amp; Original SVG/Canvas Artwork
                  </dt>
                  <dd className="text-sm leading-relaxed text-ink-secondary">
                    Original source code, side-profile crest (
                    <code className="font-mono text-ink-primary">AstoMark</code>
                    ), pixel art, and banners are published under the{" "}
                    <a
                      href="https://github.com/Thanh09Junior/Thanh09Junior/blob/main/LICENSE"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link underline decoration-link/50 underline-offset-4 hover:decoration-link"
                    >
                      Apache License 2.0
                    </a>
                    .
                  </dd>
                </div>
              </dl>
            </section>
          </Reveal>

          <Reveal delayMs={140}>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-8 text-sm text-ink-secondary">
              <p>
                Questions? Reach the principal via{" "}
                <a
                  href="https://github.com/JuniorThanhBQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link underline decoration-link/55 underline-offset-4 hover:decoration-link"
                >
                  github.com/JuniorThanhBQ
                </a>
                .
              </p>
              <Link
                href="/architecture"
                className="inline-flex min-h-11 items-center font-medium text-link underline decoration-link/50 underline-offset-4 hover:decoration-link"
              >
                Inspect security architecture
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

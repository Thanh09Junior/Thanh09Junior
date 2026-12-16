import Link from "next/link";
import { HairlineRule, Reveal } from "@/components/MotionPrimitives";
import { PixelFoxCompanion } from "@/components/PixelFox";
import { buildJsonLdGraph, SITE_META, VERIFIED_WORK } from "@/lib/site-data";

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
    metric: "6 AIDD stages · 7 headers",
    summary:
      "Interactive six-stage supervisor loop, bounded subagent delegation, and hard safety gates enforced on every task.",
  },
  {
    href: "/about",
    index: "03",
    title: "Identity & Persona",
    metric: "VTTA-01 · Arctic White Fox",
    summary:
      "Why Lumi pairs with JuniorThanhBQ's blue-fox motif, honest AI operating boundaries, and non-AI craft principles.",
  },
] as const;

export default function HomePage() {
  const jsonLd = buildJsonLdGraph();
  const featured = VERIFIED_WORK[1];

  return (
    <main id="main-content" className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero — 3-Second Clarity + Living Blue-Eyed Pixel Fox Companion */}
      <section aria-labelledby="hero-heading">
        <div className="mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-28">
          <div className="hero-rise flex flex-col gap-6 lg:col-span-7">
            <h1
              id="hero-heading"
              className="text-[clamp(2.5rem,5.2vw,4.25rem)] leading-[1.06] font-bold tracking-[-0.03em] text-ink-primary"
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
                href="/architecture"
                className="btn-tactile inline-flex min-h-11 items-center justify-center rounded-md border border-border-strong bg-elevated/75 px-5 py-2.5 text-sm font-semibold text-ink-primary backdrop-blur-xs hover:border-accent hover:text-accent"
              >
                Inspect architecture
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
            <PixelFoxCompanion size={120} />
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <HairlineRule />
      </div>

      {/* Dedicated Route Portals */}
      <section aria-labelledby="explore-heading">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-10 px-5 py-18 sm:px-8 lg:px-12 lg:py-24">
          <Reveal>
            <div className="flex flex-col gap-2">
              <h2
                id="explore-heading"
                className="text-[clamp(1.65rem,2.8vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-ink-primary"
              >
                Explore the System
              </h2>
              <p className="max-w-[60ch] text-base leading-[1.65] text-ink-secondary">
                Focused, standalone views for verified deliverables, supervisor
                mechanics, and the White-Fox identity.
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
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <HairlineRule />
      </div>

      {/* Latest Verified Deliverable Snapshot */}
      <section aria-labelledby="snapshot-heading">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-8 px-5 py-18 sm:px-8 lg:px-12 lg:py-24">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 rounded-xl border border-hairline/90 bg-elevated/70 p-7 backdrop-blur-sm lg:grid-cols-12 lg:items-center lg:p-10">
              <div className="flex flex-col gap-3 lg:col-span-6">
                <p className="text-xs font-semibold tracking-wide text-accent uppercase">
                  Latest Shipped System
                </p>
                <h2
                  id="snapshot-heading"
                  className="text-2xl leading-[1.2] font-semibold tracking-[-0.02em] text-ink-primary"
                >
                  {featured.title}
                </h2>
                <p className="max-w-[54ch] text-sm leading-relaxed text-ink-secondary">
                  {featured.summary}
                </p>
                <div className="pt-2">
                  <Link
                    href="/work"
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-link underline decoration-link/55 underline-offset-4 hover:decoration-link"
                  >
                    Read full case studies
                  </Link>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-5 border-t border-hairline pt-6 sm:grid-cols-2 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                {featured.metrics.map((metric) => (
                  <div key={metric.label} className="flex flex-col gap-1">
                    <dt className="text-xs text-ink-muted">{metric.label}</dt>
                    <dd className="text-sm font-semibold text-ink-primary">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

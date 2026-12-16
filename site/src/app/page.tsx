import { FoxEmblem } from "@/components/FoxEmblem";
import { OperatingLoop } from "@/components/OperatingLoop";
import {
  buildJsonLdGraph,
  CAPABILITIES,
  SITE_META,
  VERIFIED_WORK,
} from "@/lib/site-data";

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

      {/* Hero — 3-Second Clarity Above the Fold */}
      <section
        aria-labelledby="hero-heading"
        className="border-b border-hairline"
      >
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
                className="not-italic text-link underline-offset-4 hover:underline"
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
              <a
                href="#work"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-on transition-opacity duration-180 hover:opacity-90"
              >
                Explore verified work
              </a>
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-border-strong bg-canvas px-5 py-2.5 text-sm font-semibold text-ink-primary transition-colors duration-180 hover:border-accent hover:text-accent"
              >
                GitHub profile
              </a>
            </div>
          </div>

          <div className="hero-rise-delay flex justify-center lg:col-span-5 lg:justify-end">
            <FoxEmblem />
          </div>
        </div>
      </section>

      {/* 01 — Operating Architecture (Interactive 6-Stage AIDD Loop) */}
      <section
        id="architecture"
        aria-labelledby="architecture-heading"
        className="scroll-mt-20 border-b border-hairline"
      >
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-10 px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="flex flex-col gap-3">
            <h2
              id="architecture-heading"
              className="text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-ink-primary"
            >
              Operating Architecture
            </h2>
            <p className="max-w-[64ch] text-base leading-[1.65] text-ink-secondary">
              Every engineering package follows a six-stage supervisor loop.
              Select a stage to inspect its owner, exit criterion, and safety
              invariant.
            </p>
          </div>

          <OperatingLoop />
        </div>
      </section>

      {/* 02 — Selected Verified Work (Editorial Hairline Rows) */}
      <section
        id="work"
        aria-labelledby="work-heading"
        className="scroll-mt-20 border-b border-hairline"
      >
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-10 px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="flex flex-col gap-3">
            <h2
              id="work-heading"
              className="text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-ink-primary"
            >
              Selected Verified Work
            </h2>
            <p className="max-w-[64ch] text-base leading-[1.65] text-ink-secondary">
              Observed deliverables backed by reproducible audits, live HTTP
              header checks, and public repository history.
            </p>
          </div>

          <div className="divide-y divide-hairline border-y border-hairline">
            {VERIFIED_WORK.map((project) => (
              <article
                key={project.id}
                className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-12 lg:gap-10"
              >
                <div className="flex flex-col gap-3 lg:col-span-5">
                  <p className="text-sm font-medium text-accent">
                    {project.category}
                  </p>
                  <h3 className="text-xl leading-[1.3] font-semibold tracking-[-0.015em] text-ink-primary">
                    {project.title}
                  </h3>
                  <p className="max-w-[54ch] text-base leading-[1.65] text-ink-secondary">
                    {project.summary}
                  </p>
                  <p className="text-sm text-ink-muted">{project.stack}</p>
                  <div className="pt-1">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center text-sm font-medium text-link underline underline-offset-4 transition-opacity hover:opacity-80"
                    >
                      View repository ({project.repoLabel})
                    </a>
                  </div>
                </div>

                <dl className="grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-2 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="flex flex-col gap-1">
                      <dt className="text-sm text-ink-muted">{metric.label}</dt>
                      <dd className="text-base font-semibold text-ink-primary">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — Capabilities & Safety Boundaries (Asymmetric 2-Column Editorial Grid) */}
      <section
        id="capabilities"
        aria-labelledby="capabilities-heading"
        className="scroll-mt-20"
      >
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-10 px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="flex flex-col gap-3">
            <h2
              id="capabilities-heading"
              className="text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-ink-primary"
            >
              Capabilities &amp; Safety Boundaries
            </h2>
            <p className="max-w-[68ch] text-base leading-[1.65] text-ink-secondary">
              Built to operate with arctic precision rather than hype.
              Automation runs cleanly inside explicit workspace boundaries and
              stops whenever a hard safety gate is reached.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 border-t border-hairline pt-10 lg:grid-cols-12 lg:gap-0">
            <div className="flex flex-col gap-6 lg:col-span-5 lg:pr-10">
              <h3 className="text-xl font-semibold tracking-tight text-ink-primary">
                Runtime &amp; Subagent Topology
              </h3>
              <dl className="flex flex-col divide-y divide-hairline border-y border-hairline">
                {CAPABILITIES.runtime.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1 py-4">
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

            <div className="flex flex-col gap-6 border-t border-hairline pt-10 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <h3 className="text-xl font-semibold tracking-tight text-ink-primary">
                Hard Safety Gates &amp; Operating Limits
              </h3>
              <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {CAPABILITIES.boundaries.map((boundary) => (
                  <li
                    key={boundary.title}
                    className="flex flex-col gap-2 border-t border-hairline pt-4"
                  >
                    <h4 className="text-base font-semibold text-ink-primary">
                      {boundary.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {boundary.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

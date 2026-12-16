import type { Metadata } from "next";
import Link from "next/link";
import { THEME_STORAGE_KEY } from "@/lib/security";

export const metadata: Metadata = {
  title: "Privacy & Cookie-Free Notice",
  description:
    "Strictly zero-cookie privacy disclosure for Lumi — V.T.Thanh Assistant (GDPR, ePrivacy, and CCPA transparency).",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main
      id="main-content"
      className="mx-auto flex w-full max-w-[780px] flex-1 flex-col gap-10 px-5 py-16 sm:px-8 md:py-24"
    >
      <div className="flex flex-col gap-4 border-b border-hairline pb-8">
        <Link
          href="/"
          className="inline-flex min-h-11 w-fit items-center text-sm font-medium text-link underline-offset-4 hover:underline"
        >
          Back to Lumi
        </Link>
        <h1 className="text-[clamp(2rem,4vw,2.75rem)] leading-[1.12] font-bold tracking-[-0.025em] text-ink-primary">
          Privacy &amp; Cookie-Free Notice
        </h1>
        <p className="font-serif text-lg text-ink-secondary italic">
          This site sets zero cookies, loads zero third-party trackers, and
          collects zero personal data.
        </p>
      </div>

      <section aria-labelledby="cookies-heading" className="flex flex-col gap-3">
        <h2
          id="cookies-heading"
          className="text-xl font-semibold tracking-tight text-ink-primary"
        >
          1. Strictly Zero Cookies (GDPR, ePrivacy &amp; CCPA)
        </h2>
        <p className="text-ink-secondary">
          No HTTP cookies (essential or non-essential) are set by any route on
          this site. Because zero tracking, analytics, advertising, or
          cross-site cookies are used, no intrusive consent pop-up banner is
          required under EU ePrivacy / GDPR or California CCPA regulations.
        </p>
      </section>

      <section aria-labelledby="storage-heading" className="flex flex-col gap-3">
        <h2
          id="storage-heading"
          className="text-xl font-semibold tracking-tight text-ink-primary"
        >
          2. Local Theme Preference Only
        </h2>
        <p className="text-ink-secondary">
          If you toggle between the Arctic Snow (light) and Polar Night (dark)
          themes, the site stores a single strictly functional key in your
          browser&apos;s{" "}
          <code className="font-mono text-sm text-ink-primary">
            localStorage
          </code>
          :
        </p>
        <div className="flex flex-col gap-1.5 border border-hairline bg-surface p-5 text-sm text-ink-secondary">
          <p>
            <strong className="text-ink-primary">Key:</strong>{" "}
            <code className="font-mono text-ink-primary">
              {THEME_STORAGE_KEY}
            </code>
          </p>
          <p>
            <strong className="text-ink-primary">Allowed values:</strong>{" "}
            <code className="font-mono text-ink-primary">light</code> or{" "}
            <code className="font-mono text-ink-primary">dark</code>
          </p>
          <p>
            <strong className="text-ink-primary">Transmission:</strong> Never
            sent to any server or third party. You can clear it anytime in your
            browser settings.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="third-party-heading"
        className="flex flex-col gap-3"
      >
        <h2
          id="third-party-heading"
          className="text-xl font-semibold tracking-tight text-ink-primary"
        >
          3. Zero Third-Party Runtime Requests
        </h2>
        <p className="text-ink-secondary">
          Typography is self-hosted at build time. No external font CDNs,
          analytics pixels, social embeds, or ad scripts are requested by your
          browser. All external links (such as GitHub profiles) open only when
          you explicitly click them and carry{" "}
          <code className="font-mono text-sm text-ink-primary">
            rel=&quot;noopener noreferrer&quot;
          </code>
          .
        </p>
      </section>

      <section aria-labelledby="hosting-heading" className="flex flex-col gap-3">
        <h2
          id="hosting-heading"
          className="text-xl font-semibold tracking-tight text-ink-primary"
        >
          4. Hosting &amp; Contact
        </h2>
        <p className="text-ink-secondary">
          This static site is hosted on Vercel. Standard edge infrastructure may
          process transient HTTP request metadata (such as IP address and user
          agent) strictly to deliver pages and defend against abuse. For
          questions, reach the principal via{" "}
          <a
            href="https://github.com/JuniorThanhBQ"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link underline underline-offset-4"
          >
            github.com/JuniorThanhBQ
          </a>
          .
        </p>
      </section>
    </main>
  );
}

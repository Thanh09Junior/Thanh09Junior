import { PrivacyNoticeLink } from "@/components/PrivacyNoticeLink";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-hairline">
        <div className="mx-auto flex h-16 w-full max-w-[1160px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <span className="text-base font-semibold tracking-tight text-ink-primary">
            Lumi
          </span>
          <nav aria-label="Primary" className="flex items-center gap-6 text-sm">
            <a
              href="https://github.com/Thanh09Junior/Thanh09Junior"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-secondary hover:text-link transition-colors"
            >
              GitHub
            </a>
            <PrivacyNoticeLink />
          </nav>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col justify-center gap-6 px-5 py-20 sm:px-8 lg:px-12"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          VTTA-01 · Next.js Foundation
        </p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
          Lumi — V.T.Thanh Assistant
        </h1>
        <p className="max-w-2xl font-serif text-xl text-ink-secondary">
          Personal AI engineering supervisor for Van Trung Thanh
          (JuniorThanhBQ).
        </p>
        <p className="max-w-2xl text-base text-ink-muted">
          Phase 3 security, cookie-free compliance, and Next.js App Router
          foundation are active. Full White-Fox Light/Dark homepage UI and
          interactive architecture ship in Phase 4.
        </p>
      </main>

      <footer className="border-t border-hairline">
        <div className="mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-4 px-5 py-6 text-sm text-ink-muted sm:px-8 lg:px-12">
          <span>Lumi · Built for Van Trung Thanh (JuniorThanhBQ)</span>
          <PrivacyNoticeLink />
        </div>
      </footer>
    </div>
  );
}

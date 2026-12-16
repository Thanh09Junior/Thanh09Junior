import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-screen w-full max-w-[640px] flex-col items-start justify-center gap-6 px-5 py-20 sm:px-8"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        404 · Not Found
      </p>
      <h1 className="text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
        No track at this path.
      </h1>
      <p className="text-base text-ink-secondary">
        The requested route does not exist on this site.
      </p>
      <Link
        href="/"
        className="rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-accent-on transition-opacity hover:opacity-90"
      >
        Return to Lumi
      </Link>
    </main>
  );
}

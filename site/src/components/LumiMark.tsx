export interface LumiMarkProps {
  className?: string;
  decorative?: boolean;
}

/**
 * Sleek modernist single-silhouette White-Fox logo mark.
 * Designed for crisp legibility from 20px navbar icons up to hero monograms.
 */
export function LumiMark({
  className = "h-7 w-7",
  decorative = false,
}: LumiMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden={decorative || undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Lumi — Arctic White-Fox logo mark"}
    >
      {/* Clean outer fox head crest */}
      <path
        d="M12 10L24 22H40L52 10L55 32L32 54L9 32L12 10Z"
        fill="var(--fox-facet-light)"
        stroke="var(--fox-perimeter)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Subtle geometric ear & cheek negative-space planes */}
      <path
        d="M12 10L20 26L9 32L12 10Z"
        fill="var(--fox-facet-mid)"
        opacity="0.9"
      />
      <path
        d="M52 10L44 26L55 32L52 10Z"
        fill="var(--fox-facet-mid)"
        opacity="0.9"
      />
      {/* Refined center bridge + muzzle */}
      <path
        d="M24 22L32 42L40 22"
        stroke="var(--fox-perimeter)"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.45"
      />
      {/* Arctic-blue twin iris glints */}
      <circle cx="24.5" cy="31.5" r="2.6" fill="var(--fox-iris)" />
      <circle cx="39.5" cy="31.5" r="2.6" fill="var(--fox-iris)" />
      {/* Minimal diamond nose */}
      <path d="M32 45L28.5 41.5H35.5L32 45Z" fill="var(--fox-ink)" />
    </svg>
  );
}

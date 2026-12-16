import Link from "next/link";

interface PrivacyNoticeLinkProps {
  className?: string;
}

export function PrivacyNoticeLink({ className = "" }: PrivacyNoticeLinkProps) {
  return (
    <Link
      href="/privacy"
      className={`inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-link transition-colors ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
      />
      <span>0 cookies · Privacy notice</span>
    </Link>
  );
}

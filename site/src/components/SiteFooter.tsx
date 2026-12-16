import { PixelFox } from "@/components/PixelFox";
import { PrivacyNoticeLink } from "@/components/PrivacyNoticeLink";
import { SITE_META } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-canvas">
      <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-5 px-5 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <PixelFox decorative width={28} height={28} className="shrink-0" />
          <div className="flex flex-col gap-0.5">
            <p className="text-ink-secondary">
              <span className="font-semibold text-ink-primary">
                {SITE_META.name}
              </span>{" "}
              — Built for{" "}
              <a
                href={SITE_META.principalGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link underline-offset-4 hover:underline"
              >
                {SITE_META.principalName} ({SITE_META.principalHandle})
              </a>
            </p>
            <p className="text-xs text-ink-muted">{SITE_META.location}</p>
          </div>
        </div>

        <div className="flex items-center">
          <PrivacyNoticeLink className="min-h-11" />
        </div>
      </div>
    </footer>
  );
}

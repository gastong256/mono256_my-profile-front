import { appVersion } from "@/lib/release";
import { cn } from "@/lib/utils/cn";

import { PageContainer } from "./page-container";

type FooterProps = {
  /** Optional override; defaults to the current year. */
  year?: number;
  /** Optional version label; defaults to the running app version. */
  version?: string;
  className?: string;
};

/**
 * Mono256 v1.1.1 Footer.
 *
 * Closing strip on every page. Minimal: copyright on the left, quiet
 * version note on the right. No sitemap, no socials, no badges.
 */
export function Mono256Footer({
  year = new Date().getFullYear(),
  version = `v${appVersion}`,
  className,
}: FooterProps) {
  return (
    <footer
      className={cn("mt-10 border-t border-line-soft", className)}
      aria-label="Site"
    >
      <PageContainer className="py-5">
        <div className="flex flex-col items-start justify-between gap-2 font-mono text-12 tracking-mono text-ink-low sm:flex-row sm:items-center">
          <p>© {year} gastong256.dev</p>
          <p>built with care · {version}</p>
        </div>
      </PageContainer>
    </footer>
  );
}

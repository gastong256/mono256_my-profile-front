import { siteContent } from "@/content/site";
import { PageContainer } from "./page-container";

export function Mono256Footer() {
  return (
    <footer className="border-t border-line" aria-label="Site">
      <PageContainer className="flex flex-wrap items-center justify-between gap-3 py-5 text-14 text-ink-muted">
        <p>
          © {new Date().getFullYear()} {siteContent.name}
        </p>
        <a
          href="#main"
          className="inline-flex min-h-11 items-center text-ink-soft hover:text-gold"
        >
          Back to top
        </a>
      </PageContainer>
    </footer>
  );
}

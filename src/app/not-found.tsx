import Link from "next/link";

import { PageContainer, SectionShell } from "@/components/layout/mono256";
import { buttonVariants } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <PageContainer width="default" className="py-16 md:py-24">
      <SectionShell spacing="none">
        <p className="font-mono text-12 font-medium uppercase tracking-eyebrow text-gold">
          ~/404
        </p>
        <h1 className="mt-6 font-serif text-48 font-light tracking-tight text-ink md:text-64">
          Page not found
        </h1>
        <p className="mt-5 max-w-prose text-16 leading-relaxed text-ink-soft">
          The requested path is not part of the current Mono256 public site.
        </p>
        <Link
          href="/"
          className={`${buttonVariants({ variant: "primary", size: "md" })} mt-8`}
        >
          Return home
        </Link>
      </SectionShell>
    </PageContainer>
  );
}

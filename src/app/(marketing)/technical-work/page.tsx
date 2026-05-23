import type { Metadata } from "next";

import { PageContainer, SectionShell } from "@/components/layout/mono256";
import { SectionHeader } from "@/components/sections/section-header";
import { TechnicalWorkList } from "@/components/sections/technical-work-list";
import { CommandLink } from "@/components/ui/command-link";
import { technicalWorkContent } from "@/content/technical-work";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: technicalWorkContent.meta.title,
  description: technicalWorkContent.meta.description,
  path: "/technical-work",
});

export default function TechnicalWorkPage() {
  return (
    <PageContainer width="wide" className="py-12 md:py-16">
      <SectionShell spacing="none">
        <SectionHeader
          as="h1"
          eyebrow={technicalWorkContent.page.eyebrow}
          title={technicalWorkContent.page.title}
          lede={technicalWorkContent.page.lede}
        />
        <div className="mt-14">
          <TechnicalWorkList entries={technicalWorkContent.entries} />
        </div>
        <div className="mt-12 flex flex-col gap-4 font-mono text-12 tracking-mono text-ink-low">
          <p>
            Code at <span className="text-ink-soft">github.com/gastong256</span>
            .
          </p>
          <CommandLink href="/contact">get in touch</CommandLink>
          <CommandLink href="/#selected-systems">
            back to home · selected systems
          </CommandLink>
        </div>
      </SectionShell>
    </PageContainer>
  );
}

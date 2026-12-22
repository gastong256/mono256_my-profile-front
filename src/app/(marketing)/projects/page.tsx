import type { Metadata } from "next";

import { PageContainer, SectionShell } from "@/components/layout/mono256";
import { SectionHeader } from "@/components/sections/section-header";
import { TechnicalWorkList } from "@/components/sections/technical-work-list";
import { CommandLink } from "@/components/ui/command-link";
import { siteContent } from "@/content/site";
import { technicalWorkContent } from "@/content/technical-work";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  ...technicalWorkContent.meta,
  path: "/projects",
});

export default function ProjectsPage() {
  const { page, entries, labels } = technicalWorkContent;

  return (
    <PageContainer width="wide" className="py-12 md:py-16">
      <SectionShell spacing="none">
        <SectionHeader as="h1" display {...page} />
        <div className="mt-10 md:mt-12">
          <TechnicalWorkList entries={entries} as="h2" />
        </div>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-1">
          <CommandLink href={siteContent.github} external className="min-h-11">
            {labels.github}
          </CommandLink>
          <CommandLink href="/contact" className="min-h-11">
            {labels.contact}
          </CommandLink>
          <CommandLink href="/#selected-systems" className="min-h-11">
            {labels.home}
          </CommandLink>
        </div>
      </SectionShell>
    </PageContainer>
  );
}

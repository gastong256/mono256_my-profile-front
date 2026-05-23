import type { Metadata } from "next";

import { PageContainer, SectionShell } from "@/components/layout/mono256";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { SectionHeader } from "@/components/sections/section-header";
import { CommandLink } from "@/components/ui/command-link";
import { experienceContent } from "@/content/experience";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: experienceContent.meta.title,
  description: experienceContent.meta.description,
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <PageContainer width="wide" className="py-12 md:py-16">
      <SectionShell spacing="none">
        <SectionHeader
          as="h1"
          eyebrow={experienceContent.page.eyebrow}
          title={experienceContent.page.title}
          lede={experienceContent.page.lede}
        />
        <div className="mt-14">
          <ExperienceTimeline records={experienceContent.records} />
        </div>
        <CommandLink href="/contact" className="mt-12">
          get in touch about senior roles
        </CommandLink>
        <CommandLink href="/#experience" className="mt-6">
          back to home · experience
        </CommandLink>
      </SectionShell>
    </PageContainer>
  );
}

import type { Metadata } from "next";

import { PageContainer, SectionShell } from "@/components/layout/mono256";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { SectionHeader } from "@/components/sections/section-header";
import { CommandLink } from "@/components/ui/command-link";
import { experienceContent } from "@/content/experience";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  ...experienceContent.meta,
  path: "/experience",
});

export default function ExperiencePage() {
  const { page, records, mentoring, links } = experienceContent;
  return (
    <PageContainer width="wide" className="py-12 md:py-16">
      <SectionShell spacing="none">
        <SectionHeader as="h1" display {...page} />
        <div className="mt-10 md:mt-12">
          <ExperienceTimeline records={records} />
        </div>
      </SectionShell>

      <SectionShell className="grid gap-5 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
        <SectionHeader eyebrow={mentoring.eyebrow} title={mentoring.title} />
        <div className="max-w-prose">
          <h3 className="text-22 font-medium tracking-snug text-ink">
            {mentoring.company}
          </h3>
          <p className="mt-1 text-16 text-ink-soft">{mentoring.role}</p>
          <p className="mt-4 text-16 text-ink-soft">{mentoring.body}</p>
        </div>
      </SectionShell>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line pt-6">
        <CommandLink href={links.contact.href}>
          {links.contact.label}
        </CommandLink>
        <CommandLink href={links.home.href}>{links.home.label}</CommandLink>
      </div>
    </PageContainer>
  );
}

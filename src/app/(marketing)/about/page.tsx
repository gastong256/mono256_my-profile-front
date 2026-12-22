import type { Metadata } from "next";

import { PageContainer, SectionShell } from "@/components/layout/mono256";
import { SectionHeader } from "@/components/sections/section-header";
import { CommandLink } from "@/components/ui/command-link";
import { aboutContent } from "@/content/about";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  ...aboutContent.meta,
  path: "/about",
});

export default function AboutRoutePage() {
  const { page, sections, education, links } = aboutContent;
  const { university, diploma } = education;
  return (
    <PageContainer width="wide" className="py-12 md:py-16">
      <SectionShell spacing="none">
        <SectionHeader as="h1" display {...page} />
        <div className="mt-10 divide-y divide-line border-y border-line md:mt-12">
          {sections.map((section) => (
            <section
              key={section.title}
              className="grid gap-3 py-7 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12 md:py-9"
            >
              <h2 className="text-balance text-22 font-medium tracking-snug text-ink">
                {section.title}
              </h2>
              <p className="max-w-prose text-16 text-ink-soft md:text-18">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </SectionShell>

      <SectionShell className="grid gap-6 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12">
        <SectionHeader eyebrow={education.eyebrow} title={education.title} />
        <div className="max-w-prose space-y-7">
          <section>
            <h3 className="text-22 font-medium tracking-snug text-ink">
              {university.program}
            </h3>
            <p className="mt-1 text-16 text-ink" lang="es">
              {university.institution}
            </p>
            <p className="mt-2 text-16 text-ink-soft">
              {university.status} {university.prior}
            </p>
          </section>
          <section lang="es">
            <h3 className="text-22 font-medium tracking-snug text-ink">
              {diploma.program}
            </h3>
            <p className="mt-1 text-16 text-ink">{diploma.institution}</p>
            <p className="mt-2 font-mono text-13 tracking-mono text-ink-muted">
              {diploma.year}
            </p>
          </section>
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

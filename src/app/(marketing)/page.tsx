import type { Metadata } from "next";

import { CommandHero } from "@/components/sections/command-hero";
import { ContextStrip } from "@/components/sections/context-strip";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { SectionHeader } from "@/components/sections/section-header";
import { TechnicalWorkList } from "@/components/sections/technical-work-list";
import { CommandLink } from "@/components/ui/command-link";
import { PageContainer, SectionShell } from "@/components/layout/mono256";
import { contactContent } from "@/content/contact";
import { experienceContent } from "@/content/experience";
import { homeContent } from "@/content/home";
import { technicalWorkContent } from "@/content/technical-work";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: homeContent.meta.title,
  description: homeContent.meta.description,
  path: "/",
});

export default function HomePage() {
  const featuredExperience = experienceContent.records.slice(0, 2);
  const featuredTechnicalWork = technicalWorkContent.entries.filter(
    (entry) => entry.featured
  );

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Gastón Gonzalez",
    jobTitle: "Senior Software Engineer",
    url: "https://gastong256.dev",
    email: `mailto:${contactContent.channels.email}`,
    address: {
      "@type": "PostalAddress",
      addressCountry: "AR",
    },
    sameAs: [contactContent.channels.github, contactContent.channels.linkedin],
  };

  return (
    <PageContainer className="pb-16 md:pb-24">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <CommandHero
        eyebrow={homeContent.hero.eyebrow}
        name={homeContent.hero.name}
        nameItalicTail={homeContent.hero.nameItalicTail}
        role={homeContent.hero.role}
        prompt={homeContent.hero.prompt}
        paragraphs={homeContent.hero.paragraphs}
        ctas={homeContent.hero.ctas}
        navItems={homeContent.hero.navItems}
      />

      <SectionShell spacing="section" className="pt-12 md:pt-16">
        <ContextStrip
          label={homeContent.contextStrip.key}
          value={homeContent.contextStrip.value}
        />
      </SectionShell>

      <SectionShell id="experience">
        <SectionHeader
          eyebrow={homeContent.experiencePreview.eyebrow}
          title={homeContent.experiencePreview.title}
          lede={homeContent.experiencePreview.lede}
        />
        <div className="mt-12">
          <ExperienceTimeline records={featuredExperience} />
        </div>
        <CommandLink
          href={homeContent.experiencePreview.moreHref}
          className="mt-8"
        >
          {homeContent.experiencePreview.moreLabel}
        </CommandLink>
      </SectionShell>

      <SectionShell id="technical-work">
        <SectionHeader
          eyebrow={homeContent.technicalWorkPreview.eyebrow}
          title={homeContent.technicalWorkPreview.title}
          lede={homeContent.technicalWorkPreview.lede}
        />
        <div className="mt-12">
          <TechnicalWorkList entries={featuredTechnicalWork} />
        </div>
        <CommandLink
          href={homeContent.technicalWorkPreview.moreHref}
          className="mt-8"
        >
          {homeContent.technicalWorkPreview.moreLabel}
        </CommandLink>
      </SectionShell>

      <SectionShell spacing="subsection" className="border-t border-line-soft">
        <p className="font-serif text-28 font-light tracking-tight text-ink">
          {homeContent.contactCta.line}
        </p>
        <CommandLink href={homeContent.contactCta.href} className="mt-4">
          {homeContent.contactCta.label}
        </CommandLink>
      </SectionShell>
    </PageContainer>
  );
}

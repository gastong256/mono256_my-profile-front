import type { Metadata } from "next";

import { PageContainer } from "@/components/layout/mono256";
import { CommandHero } from "@/components/sections/command-hero";
import { ContactPanel } from "@/components/sections/contact-panel";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { ScrollSpyIndex } from "@/components/sections/scroll-spy-index";
import { SectionHeader } from "@/components/sections/section-header";
import { TechnicalWorkList } from "@/components/sections/technical-work-list";
import { CommandLink } from "@/components/ui/command-link";
import { RichText } from "@/components/ui/prose-block";
import { aboutContent } from "@/content/about";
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
  // Per HOME_IA_PATCH.md, the Home `#about` section is a curated long
  // form preview of the canonical `/about` route — first three
  // sub-sections plus a "→ read full about" CommandLink.
  const aboutPreviewSections = aboutContent.sections.slice(0, 3);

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

      <div className="home-grid mt-10 gap-x-16 gap-y-10 md:mt-16 md:grid md:grid-cols-[20rem_minmax(0,1fr)]">
        <ScrollSpyIndex />

        <article className="flex min-w-0 flex-col gap-24 md:gap-24">
          <section id="whoami" className="scroll-mt-28 md:scroll-mt-24">
            <CommandHero
              eyebrow={homeContent.hero.eyebrow}
              name={homeContent.hero.name}
              nameItalicTail={homeContent.hero.nameItalicTail}
              role={homeContent.hero.role}
              prompt={homeContent.hero.prompt}
              paragraphs={homeContent.hero.paragraphs}
              ctas={homeContent.hero.ctas}
            />
          </section>

          <section id="experience" className="scroll-mt-28 md:scroll-mt-24">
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
          </section>

          <section
            id="selected-systems"
            className="scroll-mt-28 md:scroll-mt-24"
          >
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
          </section>

          <section id="about" className="scroll-mt-28 md:scroll-mt-24">
            <SectionHeader
              eyebrow={homeContent.aboutPreview.eyebrow}
              title={homeContent.aboutPreview.title}
              lede={homeContent.aboutPreview.lede}
            />
            <div className="mt-10 flex max-w-[60ch] flex-col gap-8">
              {aboutPreviewSections.map((section) => (
                <div key={section.title}>
                  <h3 className="font-sans text-22 font-medium leading-snug text-ink">
                    {section.title}
                  </h3>
                  <p className="mt-3 text-16 leading-loose text-ink-soft">
                    <RichText text={section.body} />
                  </p>
                </div>
              ))}
            </div>
            <CommandLink
              href={homeContent.aboutPreview.moreHref}
              className="mt-8"
            >
              {homeContent.aboutPreview.moreLabel}
            </CommandLink>
          </section>

          <section id="contact" className="scroll-mt-28 md:scroll-mt-24">
            <SectionHeader
              eyebrow={contactContent.page.eyebrow}
              title={contactContent.page.title}
              lede={contactContent.page.lede}
            />
            <div className="mt-10">
              <ContactPanel
                email={contactContent.channels.email}
                github={contactContent.channels.github}
                linkedin={contactContent.channels.linkedin}
                location={contactContent.details.location}
                availability={contactContent.details.availability}
              />
            </div>
            <CommandLink href="/contact" className="mt-8">
              open the full contact page
            </CommandLink>
          </section>
        </article>
      </div>
    </PageContainer>
  );
}

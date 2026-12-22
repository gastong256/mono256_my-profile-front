import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/mono256";
import { CommandHero } from "@/components/sections/command-hero";
import { ContactPanel } from "@/components/sections/contact-panel";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { ScrollSpyIndex } from "@/components/sections/scroll-spy-index";
import { SectionHeader } from "@/components/sections/section-header";
import { TechnicalWorkList } from "@/components/sections/technical-work-list";
import { CommandLink } from "@/components/ui/command-link";
import { aboutContent } from "@/content/about";
import { contactContent } from "@/content/contact";
import { experienceContent } from "@/content/experience";
import { homeContent } from "@/content/home";
import { siteContent } from "@/content/site";
import { featuredTechnicalWork } from "@/content/technical-work";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  ...homeContent.meta,
  path: "/",
});

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteContent.name,
  jobTitle: homeContent.hero.role,
  url: siteContent.url,
  email: `mailto:${siteContent.contactEmail}`,
  address: { "@type": "PostalAddress", addressCountry: "AR" },
  sameAs: [siteContent.github, siteContent.linkedin],
  knowsAbout: homeContent.hero.stack,
};

export default function HomePage() {
  const { experience, work, about, contact } = homeContent;
  return (
    <PageContainer className="pb-16 md:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />
      <section id="whoami" aria-labelledby="profile-name">
        <CommandHero />
      </section>
      <div className="home-grid grid gap-x-16 border-t border-line pt-10 min-[960px]:grid-cols-[12rem_minmax(0,1fr)] md:pt-14">
        <ScrollSpyIndex />
        <div className="flex min-w-0 flex-col gap-16 md:gap-24">
          <section id="experience">
            <SectionHeader
              eyebrow={experience.eyebrow}
              title={experience.title}
              lede={experience.lede}
            />
            <div className="mt-7">
              <ExperienceTimeline records={experienceContent.records} compact />
            </div>
            <CommandLink className="mt-6" href="/experience">
              {experience.link}
            </CommandLink>
          </section>
          <section id="selected-systems">
            <SectionHeader
              eyebrow={work.eyebrow}
              title={work.title}
              lede={work.lede}
            />
            <div className="mt-7">
              <TechnicalWorkList entries={featuredTechnicalWork} />
            </div>
            <CommandLink href="/projects" className="mt-6">
              {work.link}
            </CommandLink>
          </section>
          <section id="about">
            <SectionHeader
              eyebrow={about.eyebrow}
              title={about.title}
              lede={aboutContent.preview}
            />
            <CommandLink className="mt-5" href="/about">
              {about.link}
            </CommandLink>
          </section>
          <section id="contact" className="border-t border-line pt-9">
            <SectionHeader {...contactContent.page} />
            <ContactPanel className="mt-7" />
            <CommandLink href="/contact" className="mt-5">
              {contact.link}
            </CommandLink>
          </section>
        </div>
      </div>
    </PageContainer>
  );
}

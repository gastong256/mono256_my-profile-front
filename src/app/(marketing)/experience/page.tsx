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
  const additionalExperience = experienceContent.additionalExperience;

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

        <section
          aria-labelledby="additional-experience-title"
          className="mt-16 border-t border-line-soft pt-10"
        >
          <p className="font-mono text-12 font-medium uppercase tracking-eyebrow text-gold">
            {additionalExperience.eyebrow}
          </p>
          <h2
            id="additional-experience-title"
            className="mt-3 text-22 font-normal leading-tight tracking-tight text-ink"
          >
            {additionalExperience.title}
          </h2>

          <div className="mt-8 max-w-[60ch]">
            {additionalExperience.records.map((record) => (
              <article
                key={`${record.company}-${record.context}`}
                className="border-b border-line-soft pb-6"
              >
                <h3 className="text-16 font-medium leading-snug text-ink">
                  {record.company}
                </h3>
                <p className="mt-1 text-14 text-ink-soft">
                  {record.role}
                  <span className="text-ink-muted"> · {record.context}</span>
                </p>

                <div className="mt-4 space-y-2 text-14 leading-relaxed text-ink-soft">
                  {record.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-x-2 gap-y-1 font-mono text-12 tracking-mono text-ink-muted">
                  {record.stack.map((item, index) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      <span>{item}</span>
                      {index < record.stack.length - 1 ? (
                        <span aria-hidden="true" className="text-ink-low">
                          ·
                        </span>
                      ) : null}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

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

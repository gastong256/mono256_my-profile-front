import type { Metadata } from "next";

import { PageContainer, SectionShell } from "@/components/layout/mono256";
import { SectionHeader } from "@/components/sections/section-header";
import { CommandLink } from "@/components/ui/command-link";
import { ProseBlock, RichText } from "@/components/ui/prose-block";
import { WindowCard } from "@/components/ui/window-card";
import { aboutContent } from "@/content/about";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: aboutContent.meta.title,
  description: aboutContent.meta.description,
  path: "/about",
});

export default function AboutRoutePage() {
  return (
    <PageContainer width="default" className="py-12 md:py-16">
      <SectionShell spacing="none">
        <SectionHeader
          as="h1"
          display
          eyebrow={aboutContent.page.eyebrow}
          title={aboutContent.page.title}
          lede={aboutContent.page.lede}
        />

        <ProseBlock className="mt-14">
          {aboutContent.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>
                <RichText text={section.body} />
              </p>
            </section>
          ))}
        </ProseBlock>

        {aboutContent.pullQuote.enabled ? (
          <WindowCard
            title={aboutContent.pullQuote.cite}
            path="~/about"
            className="mt-12"
          >
            <blockquote>
              <p>{aboutContent.pullQuote.text}</p>
              <cite className="mt-4 block font-mono text-12 not-italic tracking-mono text-ink-low">
                — {aboutContent.pullQuote.cite}
              </cite>
            </blockquote>
          </WindowCard>
        ) : null}

        <CommandLink href="/contact" className="mt-12">
          get in touch
        </CommandLink>
        <CommandLink href="/#whoami" className="mt-6">
          back to home · whoami
        </CommandLink>
      </SectionShell>
    </PageContainer>
  );
}

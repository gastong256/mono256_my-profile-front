import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageContainer, SectionShell } from "@/components/layout/mono256";
import { SectionHeader } from "@/components/sections/section-header";
import { CommandLink } from "@/components/ui/command-link";
import { siteContent } from "@/content/site";
import {
  getTechnicalWorkEntryBySlug,
  technicalWorkContent,
} from "@/content/technical-work";
import { createPageMetadata } from "@/lib/metadata";

type ProjectDetailParams = {
  slug: string;
};

export function generateStaticParams(): ProjectDetailParams[] {
  return technicalWorkContent.entries.map((entry) => ({ slug: entry.slug }));
}

export function generateMetadata({
  params,
}: {
  params: ProjectDetailParams;
}): Metadata {
  const entry = getTechnicalWorkEntryBySlug(params.slug);

  if (!entry) {
    return createPageMetadata({
      ...technicalWorkContent.meta,
      path: "/projects",
    });
  }

  return createPageMetadata({
    title: `${entry.name} — ${siteContent.name}`,
    description: entry.oneLiner,
    path: `/projects/${entry.slug}`,
  });
}

export default function ProjectDetailPage({
  params,
}: {
  params: ProjectDetailParams;
}) {
  const entry = getTechnicalWorkEntryBySlug(params.slug);
  if (!entry) {
    notFound();
  }

  const { entries, labels } = technicalWorkContent;
  const index = entries.findIndex((project) => project.slug === entry.slug);
  const next = entries[(index + 1) % entries.length];

  return (
    <PageContainer width="wide" className="py-12 md:py-16">
      <SectionShell as="article" spacing="none">
        <SectionHeader
          as="h1"
          display
          eyebrow={technicalWorkContent.page.eyebrow}
          title={entry.name}
          lede={entry.oneLiner}
        />

        <div className="mt-10 grid gap-9 border-t border-line pt-8 md:mt-12 md:grid-cols-[minmax(0,1fr)_14rem] md:gap-14 md:pt-10">
          <div className="space-y-8">
            {entry.sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-22 font-medium tracking-tight text-ink">
                  {section.title}
                </h2>
                <p className="mt-3 max-w-prose text-16 leading-relaxed text-ink-soft">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <aside className="space-y-7 border-t border-line pt-7 md:border-l md:border-t-0 md:pl-7 md:pt-0">
            <section>
              <h2 className="font-mono text-13 uppercase tracking-eyebrow text-gold">
                {labels.source}
              </h2>
              <ul className="mt-2">
                {entry.links.map((link) => (
                  <li key={link.href}>
                    <CommandLink href={link.href} external className="min-h-11">
                      {link.label}
                    </CommandLink>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="font-mono text-13 uppercase tracking-eyebrow text-gold">
                {labels.stack}
              </h2>
              <p className="mt-3 text-16 leading-relaxed text-ink-soft">
                {entry.stack.join(" · ")}
              </p>
            </section>
          </aside>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line pt-6">
          <CommandLink href="/projects" className="min-h-11">
            {labels.index}
          </CommandLink>
          <CommandLink href={`/projects/${next.slug}`} className="min-h-11">
            {labels.next} · {next.name}
          </CommandLink>
        </div>
        <CommandLink href="/#selected-systems" className="min-h-11">
          {labels.home}
        </CommandLink>
      </SectionShell>
    </PageContainer>
  );
}

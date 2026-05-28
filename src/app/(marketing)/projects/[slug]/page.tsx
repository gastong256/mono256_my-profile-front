import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageContainer, SectionShell } from "@/components/layout/mono256";
import { SectionHeader } from "@/components/sections/section-header";
import { CommandLink } from "@/components/ui/command-link";
import { ProseBlock, RichText } from "@/components/ui/prose-block";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { SystemTag } from "@/components/ui/system-tag";
import { WindowCard } from "@/components/ui/window-card";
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
      title: technicalWorkContent.meta.title,
      description: technicalWorkContent.meta.description,
      path: "/projects",
    });
  }

  return createPageMetadata({
    title: `${entry.name} — Gastón Gonzalez`,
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

  const detailSections = [
    { title: "Problem", body: entry.problem },
    { title: "Solution", body: entry.solution },
    { title: "Senior signal", body: entry.seniorSignal },
  ].filter((section): section is { title: string; body: string } =>
    Boolean(section.body)
  );

  const links = entry.links
    ? ([
        { label: "repository", href: entry.links.repo },
        { label: "live demo", href: entry.links.demo },
        { label: "documentation", href: entry.links.docs },
      ].filter((link): link is { label: string; href: string } =>
        Boolean(link.href)
      ) as { label: string; href: string }[])
    : [];

  return (
    <PageContainer width="default" className="py-12 md:py-16">
      <SectionShell spacing="none">
        <SectionHeader
          as="h1"
          eyebrow={`~/projects/${entry.slug}`}
          title={entry.name}
          lede={entry.core}
        />

        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
          <StatusIndicator>{entry.status}</StatusIndicator>
          <SystemTag variant="context">{entry.type}</SystemTag>
        </div>

        {entry.stack && entry.stack.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {entry.stack.map((item) => (
              <SystemTag key={item}>{item}</SystemTag>
            ))}
          </div>
        ) : null}

        {entry.description ? (
          <p className="mt-8 max-w-prose text-16 leading-relaxed text-ink-soft">
            <RichText text={entry.description} />
          </p>
        ) : null}

        {detailSections.length > 0 ? (
          <ProseBlock className="mt-4">
            {detailSections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                <p>
                  <RichText text={section.body} />
                </p>
              </section>
            ))}
          </ProseBlock>
        ) : null}

        {links.length > 0 ? (
          <div className="mt-10 flex flex-col gap-3">
            {links.map((link) => (
              <CommandLink key={link.href} href={link.href} external>
                {link.label}
              </CommandLink>
            ))}
          </div>
        ) : null}

        {entry.doNotSay && entry.doNotSay.length > 0 ? (
          <WindowCard title="claim limits" path="~/claims" className="mt-12">
            <ul className="flex flex-col gap-2">
              {entry.doNotSay.map((item) => (
                <li key={item} className="grid grid-cols-[12px_1fr] gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-[0.7em] h-px bg-line"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </WindowCard>
        ) : null}

        <CommandLink href="/projects" className="mt-12">
          back to projects
        </CommandLink>
        <CommandLink href="/#selected-systems" className="mt-6">
          back to home · selected systems
        </CommandLink>
      </SectionShell>
    </PageContainer>
  );
}

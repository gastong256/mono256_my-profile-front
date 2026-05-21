import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type SectionShellProps = {
  children: ReactNode;
  className?: string;
  /**
   * Optional landmark role override. Sections default to `<section>`
   * so screen readers can navigate the document outline.
   */
  as?: "section" | "article" | "div";
  /**
   * Renders the canonical section-to-section vertical rhythm
   * (128px on desktop, 64px on mobile). Disable when stacking
   * sub-sections inside a larger section that already pads.
   */
  spacing?: "section" | "subsection" | "block" | "none";
  /** Optional `id` for in-page anchors and skip-link targets. */
  id?: string;
};

const spacingClass: Record<
  NonNullable<SectionShellProps["spacing"]>,
  string
> = {
  section: "py-8 md:py-10",
  subsection: "py-7",
  block: "py-5",
  none: "",
};

/**
 * Mono256 section shell.
 *
 * Establishes the editorial vertical rhythm from
 * `docs/design-system/COMPONENT_RULES.md` and the layout system. Use
 * `spacing="section"` for top-level sections, `subsection` for
 * groupings inside a section.
 */
export function SectionShell({
  children,
  className,
  as: Tag = "section",
  spacing = "section",
  id,
}: SectionShellProps) {
  return (
    <Tag id={id} className={cn(spacingClass[spacing], className)}>
      {children}
    </Tag>
  );
}

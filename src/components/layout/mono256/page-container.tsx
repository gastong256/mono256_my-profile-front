import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type PageContainerProps = {
  children: ReactNode;
  className?: string;
  /**
   * Maximum width slot — defaults to the system page limit (1120px).
   * Use `wide` for grid pages, `default`/`prose` for editorial pages.
   */
  width?: "page" | "wide" | "default" | "prose";
};

const widthClass: Record<NonNullable<PageContainerProps["width"]>, string> = {
  page: "max-w-page",
  wide: "max-w-wide",
  default: "max-w-default",
  prose: "max-w-prose",
};

/**
 * Mono256 page container.
 *
 * Centers content with the canonical 1120px hard limit and responsive
 * horizontal padding. Pages compose this with `SectionShell` and
 * page-specific section components.
 */
export function PageContainer({
  children,
  className,
  width = "page",
}: PageContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 md:px-8",
        widthClass[width],
        className
      )}
    >
      {children}
    </div>
  );
}

"use client";

import { homeSectionIds, homeSections } from "@/config/navigation";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { handleAnchorClick } from "@/lib/utils/anchor-scroll";
import { cn } from "@/lib/utils/cn";

export function MobileTopNav() {
  const activeId = useScrollSpy(homeSectionIds, "mobile");
  return (
    <nav
      className="topnav-mobile justify-between gap-2 overflow-x-auto border-t border-line-soft"
      aria-label="Sections"
    >
      {homeSections.map(({ id, mobileLabel }) => {
        const isActive = activeId === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-current={isActive ? "location" : undefined}
            onClick={(event) => handleAnchorClick(event, id)}
            className={cn(
              "inline-flex min-h-11 shrink-0 items-center border-b-edge text-13 font-medium focus-visible:-outline-offset-2 sm:text-15",
              isActive
                ? "border-gold text-gold"
                : "border-transparent text-ink-muted hover:text-ink"
            )}
          >
            {mobileLabel}
          </a>
        );
      })}
    </nav>
  );
}

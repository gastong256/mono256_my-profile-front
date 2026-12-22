"use client";

import { homeSectionIds, homeSections } from "@/config/navigation";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { handleAnchorClick } from "@/lib/utils/anchor-scroll";
import { cn } from "@/lib/utils/cn";

export function ScrollSpyIndex() {
  const activeId = useScrollSpy(homeSectionIds, "desktop");

  return (
    <aside className="idx-wrap">
      <nav className="idx" aria-label="Sections">
        <ul className="flex flex-col gap-2">
          {homeSections.map((section) => {
            const isActive = activeId === section.id;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  data-active={isActive ? "true" : undefined}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(event) => handleAnchorClick(event, section.id)}
                  className={cn(
                    "idx-row group grid items-center gap-x-3 gap-y-2 py-2",
                    "grid-cols-[22px_minmax(0,1fr)]",
                    "font-mono text-14 tracking-mono",
                    "transition-colors duration-base ease-ease",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/70 focus-visible:ring-offset-[3px] focus-visible:ring-offset-bg"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "idx-row__num font-medium",
                      isActive ? "text-gold" : "text-ink-low"
                    )}
                  >
                    {section.num}
                  </span>
                  <span
                    className={cn(
                      "idx-row__label font-medium",
                      isActive
                        ? "text-gold"
                        : "text-ink-muted group-hover:text-ink"
                    )}
                  >
                    {section.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "idx-row__rule col-span-2 h-px",
                      "transition-[width,background-color] duration-base ease-ease",
                      isActive ? "bg-gold-edge" : "bg-line-soft"
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

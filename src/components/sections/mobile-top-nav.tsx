"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import { homeSectionIds, homeSections } from "@/config/navigation";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { handleAnchorClick } from "@/lib/utils/anchor-scroll";
import { cn } from "@/lib/utils/cn";

/**
 * Mono256 v1.2.2 — `MobileTopNav`.
 *
 * Horizontal section nav rendered inside the sticky header on Home,
 * below the identity row. Hidden at desktop (≥ 960px) via CSS — the
 * `ScrollSpyIndex` replaces it on the left column.
 *
 * Labels: `whoami · experience · systems · about · contact`. The
 * "systems" abbreviation is the only desktop/mobile copy divergence,
 * dictated by horizontal density at 320px viewports.
 *
 * Active item: color shifts to `--mono-gold` plus a 2px `--mono-gold`
 * underline. Auto-scrolls the active item into view (`inline:
 * 'center'`) as the user scrolls; respects reduced motion.
 */
export function MobileTopNav() {
  const activeId = useScrollSpy(homeSectionIds);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!activeId || !navRef.current) return;
    const active = navRef.current.querySelector<HTMLElement>(
      `[data-spy-id="${activeId}"]`
    );
    if (!active) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    active.scrollIntoView({
      inline: "center",
      block: "nearest",
      behavior: reduced ? "auto" : "smooth",
    });
  }, [activeId]);

  return (
    <nav
      ref={navRef}
      className={cn(
        "topnav-mobile",
        "flex gap-5 overflow-x-auto border-t border-line-faint",
        "px-0 pb-3 pt-2.5",
        "[-ms-overflow-style:none] [scrollbar-width:none]",
        "[&::-webkit-scrollbar]:hidden"
      )}
      aria-label="Sections"
    >
      {homeSections.map((section) => {
        const isActive = activeId === section.id;
        return (
          <Link
            key={section.id}
            href={`#${section.id}`}
            data-spy-id={section.id}
            data-active={isActive ? "true" : undefined}
            aria-current={isActive ? "location" : undefined}
            onClick={(event) => handleAnchorClick(event, section.id)}
            className={cn(
              "inline-flex min-h-11 shrink-0 items-center whitespace-nowrap py-2",
              "border-b-edge border-transparent",
              "font-mono text-13 font-medium tracking-mono",
              "transition-colors duration-base ease-ease",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/70",
              isActive
                ? "border-gold text-gold"
                : "text-ink-muted hover:text-ink"
            )}
          >
            {section.mobileLabel}
          </Link>
        );
      })}
    </nav>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  getActiveNavItem,
  publicNavigation,
  siteIdentity,
  type PublicNavHref,
} from "@/config/navigation";
import { cn } from "@/lib/utils/cn";

import { LogoMark } from "./logo-mark";
import { MobileNavigation } from "./mobile-navigation";
import { PageContainer } from "./page-container";

type HeaderProps = {
  /**
   * Optional override for the active route. When omitted the header
   * reads `usePathname()` and resolves the active item via the
   * centralized v1.1.1 navigation config.
   */
  activePath?: PublicNavHref;
};

/**
 * Mono256 v1.1.1 Header.
 *
 * Persistent identity + main navigation strip. Flush with the top of
 * the page, anchored by a 1px `--mono-line-soft` bottom border. No
 * hide-on-scroll. No floating capsule. Below `md` (768px) the nav
 * items collapse into the MobileNavigation drawer.
 */
export function Mono256Header({ activePath }: HeaderProps) {
  const pathname = usePathname() ?? "/";
  const activeHref = activePath ?? getActiveNavItem(pathname)?.href ?? null;

  return (
    <header className="border-b border-line-soft bg-bg" aria-label="Site">
      <PageContainer className="py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Left — brand mark + handle */}
          <Link
            href="/"
            className={cn(
              "flex items-center gap-3 transition-colors duration-base ease-ease",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/70"
            )}
            aria-label={`${siteIdentity.handle} — home`}
          >
            <LogoMark />
            <span className="font-mono text-13 font-medium tracking-mono text-ink">
              {siteIdentity.handle}
            </span>
          </Link>

          {/* Center — desktop nav */}
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-5">
              {publicNavigation.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "font-mono text-13 tracking-mono transition-colors duration-base ease-ease",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/70",
                        isActive ? "text-gold" : "text-ink-muted hover:text-ink"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right — location strip (desktop) + mobile menu trigger */}
          <div className="flex items-center gap-3">
            <p
              className="hidden whitespace-nowrap font-mono text-12 tracking-mono text-ink-muted md:block"
              aria-label="Location"
            >
              {siteIdentity.location}
            </p>
            <div className="md:hidden">
              <MobileNavigation activeHref={activeHref ?? undefined} />
            </div>
          </div>
        </div>
      </PageContainer>
    </header>
  );
}

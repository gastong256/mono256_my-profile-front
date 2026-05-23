"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { getHeaderMode, siteIdentity } from "@/config/navigation";
import { MobileTopNav } from "@/components/sections/mobile-top-nav";
import { cn } from "@/lib/utils/cn";

import { LogoMark } from "./logo-mark";
import { PageContainer } from "./page-container";

/**
 * Mono256 v1.2.2 — Header.
 *
 * Sticky topbar shared across Home and sub-pages. Identity only on
 * the left (framed-G mark + handle), single `contact` mini-link on
 * the right. The center route nav, location strip, and status pip
 * from v1.1.1 are removed by design.
 *
 * Mode is inferred from `usePathname()`:
 *  - `'/'`              → `mode="home"`. Renders `MobileTopNav` below
 *                         the identity row (hidden by CSS ≥ 960px).
 *                         The contact mini-link targets `#contact`.
 *  - any other route    → `mode="subpage"`. Adds an inline
 *                         `← back to home` link next to the handle.
 *                         The contact mini-link targets `/contact`.
 *  - `/contact`         → contact mini-link is hidden (no self-link).
 *
 * Sticky wrapper carries the bottom border. `MobileTopNav` and the
 * identity row share a single sticky `.hdr-wrap` so both pin
 * together — required for `scroll-margin-top: 120px` on mobile to
 * clear the combined sticky chrome.
 */
export function Mono256Header() {
  const pathname = usePathname() ?? "/";
  const mode = getHeaderMode(pathname);
  const isHome = mode === "home";
  const isContactPage = pathname === "/contact";

  const contactHref = isHome ? "#contact" : "/contact";

  return (
    <div className="hdr-wrap sticky top-0 z-nav border-b border-line-soft bg-bg">
      <PageContainer>
        <header
          className="flex items-center justify-between gap-4 py-4"
          aria-label="Site"
        >
          {/* Left — framed-G mark + handle (+ optional back-to-home) */}
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/"
              aria-label={siteIdentity.homeAriaLabel}
              className={cn(
                "inline-flex items-center gap-3",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/70 focus-visible:ring-offset-[3px] focus-visible:ring-offset-bg"
              )}
            >
              <LogoMark />
              <span className="truncate font-mono text-13 font-medium tracking-mono text-ink">
                {siteIdentity.handle}
              </span>
            </Link>

            {!isHome ? (
              <Link
                href="/"
                aria-label="Back to home"
                className={cn(
                  "ml-1 inline-flex items-baseline gap-1.5",
                  "font-mono text-13 tracking-mono text-ink-muted",
                  "border-b border-line-faint transition-colors duration-base ease-ease",
                  "hover:border-gold-edge hover:text-ink",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/70 focus-visible:ring-offset-[3px] focus-visible:ring-offset-bg"
                )}
              >
                <span aria-hidden="true" className="text-gold">
                  ←
                </span>
                <span>back to home</span>
              </Link>
            ) : null}
          </div>

          {/* Right — single contact mini-link (hidden on /contact) */}
          {!isContactPage ? (
            <Link
              href={contactHref}
              className={cn(
                "font-mono text-13 font-medium tracking-mono text-ink-soft",
                "border-b border-line pb-px transition-colors duration-base ease-ease",
                "hover:border-gold-edge hover:text-ink",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/70 focus-visible:ring-offset-[3px] focus-visible:ring-offset-bg"
              )}
            >
              contact
            </Link>
          ) : null}
        </header>

        {isHome ? <MobileTopNav /> : null}
      </PageContainer>
    </div>
  );
}

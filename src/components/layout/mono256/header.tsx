"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { MobileTopNav } from "@/components/sections/mobile-top-nav";
import { siteContent } from "@/content/site";
import { cn } from "@/lib/utils/cn";
import { LogoMark } from "./logo-mark";
import { PageContainer } from "./page-container";

export function Mono256Header() {
  const pathname = usePathname() ?? "/";
  const isHome = pathname === "/";
  return (
    <header
      className="sticky top-0 z-nav border-b border-line bg-bg"
      aria-label="Site"
    >
      <PageContainer className="min-[960px]:flex min-[960px]:items-center min-[960px]:justify-between">
        <div className="flex items-center justify-between gap-2 py-3 min-[960px]:py-4">
          <Link
            href="/"
            aria-label={siteContent.domain + " — home"}
            className="inline-flex items-center gap-2 font-mono text-13 font-medium text-ink hover:text-gold sm:gap-3 sm:text-15"
          >
            <LogoMark /> {siteContent.domain}
          </Link>
          {!isHome && (
            <Link
              href="/"
              className="text-14 text-ink-soft hover:text-gold min-[960px]:hidden"
            >
              Home
            </Link>
          )}
        </div>
        {isHome ? (
          <>
            <nav
              aria-label="Links"
              className="hidden items-center gap-8 text-15 font-medium min-[960px]:flex"
            >
              {siteContent.social.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  rel="noreferrer"
                  target="_blank"
                  className="text-ink-soft hover:text-gold"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="border border-gold-edge px-5 py-2 text-gold hover:border-gold hover:bg-gold-wash"
              >
                Contact
              </a>
            </nav>
            <MobileTopNav />
          </>
        ) : (
          <nav
            className="flex items-center justify-between gap-2 overflow-x-auto border-t border-line-soft text-13 font-medium sm:gap-7 sm:text-15 min-[960px]:border-0"
            aria-label="Pages"
          >
            {siteContent.navigation.map(({ label, href }) => {
              const current =
                pathname === href || pathname.startsWith(href + "/");
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 shrink-0 items-center focus-visible:-outline-offset-2",
                    href === "/" && "hidden min-[960px]:flex",
                    current
                      ? "text-gold underline underline-offset-[6px]"
                      : "text-ink-soft hover:text-gold"
                  )}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        )}
      </PageContainer>
    </header>
  );
}

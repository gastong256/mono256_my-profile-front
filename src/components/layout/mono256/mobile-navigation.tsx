"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import {
  publicNavigation,
  siteIdentity,
  type PublicNavHref,
} from "@/config/navigation";
import { cn } from "@/lib/utils/cn";

type MobileNavigationProps = {
  activeHref?: PublicNavHref;
};

/**
 * Mono256 v1.1.1 MobileNavigation.
 *
 * Drawer pattern below the `md` breakpoint. Slides in from the right
 * over a 50% backdrop, locks body scroll, traps focus between the
 * close button and the nav items, and restores focus to the trigger
 * on close. Closes on backdrop click, Escape, or a nav link follow.
 *
 * Tap targets: 44×44 minimum for the trigger and close affordances.
 */
export function MobileNavigation({ activeHref }: MobileNavigationProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const hasOpenedRef = useRef(false);
  const drawerId = useId();

  const close = useCallback(() => {
    setOpen(false);
  }, []);

  // Body scroll lock while the drawer is open.
  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Keyboard — Escape closes, Tab/Shift+Tab cycle inside the drawer.
  useEffect(() => {
    if (!open) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== "Tab") return;

      const drawer = drawerRef.current;
      if (!drawer) return;

      const focusables = drawer.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;

      const first = focusables[0]!;
      const last = focusables[focusables.length - 1]!;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, close]);

  // Focus management — move to close button on open, restore on close.
  useEffect(() => {
    if (open) {
      hasOpenedRef.current = true;
      closeRef.current?.focus();
    } else if (hasOpenedRef.current) {
      triggerRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls={drawerId}
        onClick={() => setOpen(true)}
        className={cn(
          "inline-flex h-11 w-11 items-center justify-center text-ink",
          "transition-colors duration-base ease-ease hover:text-gold",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/70"
        )}
      >
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        >
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </svg>
      </button>

      {/* Backdrop */}
      <div
        aria-hidden="true"
        data-state={open ? "open" : "closed"}
        onClick={close}
        className={cn(
          "fixed inset-0 z-overlay bg-[rgba(12,26,51,0.72)]",
          "transition-opacity duration-slow ease-ease",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
      />

      {/* Drawer */}
      <div
        id={drawerId}
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        aria-label="Navigation"
        data-state={open ? "open" : "closed"}
        className={cn(
          "fixed inset-y-0 right-0 z-modal flex h-full w-[min(80vw,320px)] flex-col bg-bg-soft p-6",
          "transition-transform duration-slow ease-ease",
          open
            ? "pointer-events-auto translate-x-0"
            : "pointer-events-none translate-x-full"
        )}
      >
        <div className="flex items-center justify-end">
          <button
            ref={closeRef}
            type="button"
            aria-label="Close menu"
            onClick={close}
            tabIndex={open ? 0 : -1}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center text-ink-soft",
              "font-mono text-22 leading-none transition-colors duration-base ease-ease hover:text-ink",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/70"
            )}
          >
            ×
          </button>
        </div>

        <nav aria-label="Mobile primary" className="mt-2 flex-1">
          <ul className="flex flex-col gap-2">
            {publicNavigation.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={close}
                    tabIndex={open ? 0 : -1}
                    className={cn(
                      "block py-3 text-18 transition-colors duration-base ease-ease",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/70",
                      isActive ? "text-gold" : "text-ink-soft hover:text-ink"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-5 border-t border-line-soft pt-5">
          <p className="font-mono text-12 tracking-mono text-ink-muted">
            {siteIdentity.location}
          </p>
        </div>
      </div>
    </>
  );
}

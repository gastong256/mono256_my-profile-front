"use client";

import { useScrollProgress } from "@/hooks/use-scroll-progress";

/**
 * Mono256 v1.2.2 — `ScrollIndicator`.
 *
 * Global custom right-edge scrollbar. Visible only at desktop
 * viewports (≥ 960px) — the breakpoint is enforced by CSS in
 * `src/app/globals.css`. Mobile/tablet keep the native scrollbar.
 *
 * Purely decorative: `aria-hidden` and `pointer-events: none`. The
 * 1px gold fill grows from the top as the visitor scrolls; the 7px
 * gold dot sits exactly at the fill boundary. Both read from the
 * `--scroll-progress` CSS variable written by `useScrollProgress`.
 *
 * If JS fails, `has-custom-scroll` is never added and the native
 * scrollbar remains.
 */
export function ScrollIndicator() {
  useScrollProgress();

  return (
    <aside className="scroll-indicator" aria-hidden="true">
      <div className="scroll-indicator__track" />
      <div className="scroll-indicator__fill" />
      <div className="scroll-indicator__dot" />
    </aside>
  );
}

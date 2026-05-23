/**
 * Mono256 v1.2.2 — shared anchor-scroll click handler.
 *
 * Used by `ScrollSpyIndex`, `MobileTopNav`, and any in-Home
 * `CommandLink` that targets an anchor. Per the v1.2.2 navigation
 * contract:
 *
 *  - Smooth-scroll to the target section.
 *  - Fall back to `behavior: 'auto'` under
 *    `prefers-reduced-motion: reduce`.
 *  - Update the URL hash via `history.replaceState` — never
 *    `pushState`, so the back button is not polluted by section
 *    scroll.
 *
 * Safe to import in client components only.
 */
export function handleAnchorClick(
  event: React.MouseEvent<HTMLAnchorElement>,
  id: string
): void {
  if (typeof window === "undefined") return;

  const target = document.getElementById(id);
  if (!target) return;

  event.preventDefault();

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  target.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start",
  });

  window.history.replaceState(null, "", `#${id}`);
}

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
  if (
    event.ctrlKey ||
    event.metaKey ||
    event.altKey ||
    event.shiftKey ||
    event.button !== 0
  )
    return;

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

  // Keep Next.js route state intact. A short section at the bottom may
  // already be visible, so a scroll event alone cannot signal selection.
  const oldURL = window.location.href;
  window.history.replaceState(window.history.state, "", `#${id}`);
  window.dispatchEvent(
    new HashChangeEvent("hashchange", { oldURL, newURL: window.location.href })
  );
}

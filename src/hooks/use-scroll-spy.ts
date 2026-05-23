"use client";

import { useEffect, useState } from "react";

/**
 * Mono256 v1.2.2 — `useScrollSpy`.
 *
 * Observes a set of in-document section ids and returns the id of
 * the section currently dominant in the viewport. As the active
 * section changes, the URL hash is updated via
 * `history.replaceState` so back-button history is not polluted by
 * scroll-spy writes.
 *
 * Implementation notes per `IMPLEMENTATION_NOTES.md`:
 * - IntersectionObserver with `rootMargin: -20% 0px -60% 0px` biases
 *   the active state to the upper third of the viewport.
 * - The first intersecting entry, sorted by `boundingClientRect.top`,
 *   wins — closest to the viewport top.
 * - Returns `null` until the first observer callback fires; this is
 *   acceptable per the active-state rules ("never zero except on
 *   first paint before scrolling begins").
 */
export function useScrollSpy(sectionIds: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  // Join the ids into a string so the effect re-runs only when the
  // list actually changes (the array reference can change every render).
  const key = sectionIds.join("|");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          )[0];

        if (!visible) return;

        const id = visible.target.id;
        setActiveId(id);

        if (window.location.hash !== `#${id}`) {
          window.history.replaceState(null, "", `#${id}`);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, [key, sectionIds]);

  return activeId;
}

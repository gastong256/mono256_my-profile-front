"use client";

import { useEffect } from "react";

/**
 * Mono256 v1.2.2 — `useScrollProgress`.
 *
 * Drives the right-edge `ScrollIndicator` by writing scroll progress
 * (0..1) to the `--scroll-progress` CSS variable on `<html>`. Also
 * adds the `has-custom-scroll` class so the global stylesheet can
 * hide the native scrollbar only when JS is present (graceful
 * degradation).
 *
 * Per `SCROLLBAR_PATCH.md`:
 *  - Listener is passive (`{ passive: true }`).
 *  - No transition on the indicator — the scroll event itself is the
 *    animation source.
 *  - The class is removed on unmount so SSR/no-JS users keep the
 *    native scrollbar.
 */
export function useScrollProgress(): void {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const root = document.documentElement;

    const update = () => {
      const max = root.scrollHeight - window.innerHeight;
      const ratio =
        max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      root.style.setProperty("--scroll-progress", String(ratio));
    };

    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    root.classList.add("has-custom-scroll");
    update();

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      root.classList.remove("has-custom-scroll");
      root.style.removeProperty("--scroll-progress");
    };
  }, []);
}

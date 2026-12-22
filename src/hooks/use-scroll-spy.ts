"use client";

import { useEffect, useState } from "react";

// Track the reading position without rewriting a shared URL while the
// visitor scrolls. Only explicit navigation changes the URL fragment.
export function useScrollSpy(
  sectionIds: readonly string[],
  layout: "desktop" | "mobile"
) {
  const [activeId, setActiveId] = useState(sectionIds[0]);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 960px)");
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;
    let frame = 0;
    function update() {
      frame = 0;
      const bottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      const position = Math.max(132, window.innerHeight * 0.28);
      let active = sections[0];
      for (const section of sections) {
        if (!bottom && section.getBoundingClientRect().top > position) break;
        active = section;
      }
      // Near the bottom, two short sections can share the same scroll
      // destination. Prefer the selected target when both are visible.
      if (bottom) {
        const target = sections.find(
          (section) => "#" + section.id === window.location.hash
        );
        if (target && target.getBoundingClientRect().top >= 0) active = target;
      }
      setActiveId(active.id);
    }
    function schedule() {
      if (!frame && desktop.matches === (layout === "desktop"))
        frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("hashchange", schedule);
    desktop.addEventListener("change", schedule);
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("hashchange", schedule);
      desktop.removeEventListener("change", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sectionIds, layout]);
  return activeId;
}

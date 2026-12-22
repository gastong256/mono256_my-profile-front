import type { ReactNode } from "react";

import { Mono256Footer } from "./footer";
import { Mono256Header } from "./header";
import { ScrollIndicator } from "./scroll-indicator";

type AppShellProps = {
  children: ReactNode;
};

/**
 * Mono256 v1.2.2 AppShell.
 *
 * Stateless page frame: skip-link → sticky Header → `<main>` → Footer.
 * Mounts the global `ScrollIndicator` at the end so it sits above
 * content but below modals (z 60 vs 200). The native browser
 * scrollbar is hidden via `html.has-custom-scroll` on desktop only;
 * mobile/tablet keep platform-native scrolling.
 *
 * Admin and API routes must not render inside this shell.
 */
export function Mono256AppShell({ children }: AppShellProps) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Mono256Header />
      <main id="main" tabIndex={-1} className="flex-1 scroll-mt-32">
        {children}
      </main>
      <Mono256Footer />
      <ScrollIndicator />
    </>
  );
}

import type { ReactNode } from "react";

import { Mono256Footer } from "./footer";
import { Mono256Header } from "./header";

type AppShellProps = {
  children: ReactNode;
};

/**
 * Mono256 v1.1.1 AppShell.
 *
 * Stateless page frame: Header → `<main>` → Footer. Presentation only,
 * no theming context (the system is dark-only). Designed to be the
 * public-site layout, wired by `src/app/(marketing)/layout.tsx` once
 * marketing routes are migrated off the legacy shell.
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
      <main id="main" className="flex-1">
        {children}
      </main>
      <Mono256Footer />
    </>
  );
}

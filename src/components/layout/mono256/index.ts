/**
 * Mono256 v1.2.2 layout primitives.
 *
 * Navigation v1.2.2 governs the public shell: the sticky `Mono256Header`
 * is identity-only (mode home/subpage), the global `ScrollIndicator`
 * lives in the AppShell, and the v1.1.1 mobile drawer is gone — its
 * mobile-navigation responsibility moved to `MobileTopNav`
 * (`src/components/sections/mobile-top-nav.tsx`), mounted inside the
 * sticky header on Home only.
 *
 * Admin and API routes must not consume these primitives.
 */
export { Mono256AppShell } from "./app-shell";
export { Mono256Footer } from "./footer";
export { Mono256Header } from "./header";
export { LogoMark } from "./logo-mark";
export { PageContainer } from "./page-container";
export { ScrollIndicator } from "./scroll-indicator";
export { SectionShell } from "./section-shell";

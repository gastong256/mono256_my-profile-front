/**
 * Mono256 v1.1.1 layout primitives.
 *
 * Staged for Stage 3: these components implement the accepted public
 * shell and navigation foundation but are not yet wired into the
 * marketing routes. Stage 3 will swap the legacy
 * `SiteHeader` / `SiteFooter` chrome out and render pages inside
 * `Mono256AppShell` via `src/app/(marketing)/layout.tsx`.
 *
 * Admin and API routes must not consume these primitives.
 */
export { Mono256AppShell } from "./app-shell";
export { Mono256Footer } from "./footer";
export { Mono256Header } from "./header";
export { LogoMark } from "./logo-mark";
export { MobileNavigation } from "./mobile-navigation";
export { PageContainer } from "./page-container";
export { SectionShell } from "./section-shell";

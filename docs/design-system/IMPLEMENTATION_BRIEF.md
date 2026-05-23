# Implementation Brief

**Version:** 1.1.1  
**Status:** Self-contained official implementation brief

## Scope

These docs prepare the refactor contract only. UI implementation happens later.

The target implementation is a five-route static personal site:

- `/`
- `/experience`
- `/technical-work`
- `/about`
- `/contact`

No additional public routes are part of the accepted refactor.

Version 1.1.1 governs the initial implementation, including the accepted AppShell, Header, and navigation model as the baseline. Navigation Model Patch v1.2 is future backlog only — preserved verbatim here for the iteration record. The active navigation runtime is **Navigation Model Patch 1.2.2**, which patches the v1.1.1 navigation surfaces (Header, ScrollSpyIndex, MobileTopNav, ScrollIndicator) and the five Home anchors. The v1.2.1 vertical-rail-plus-dot index approach is rejected and must not ship.

## Navigation 1.2.2 — Files

The active navigation contract spans these implementation surfaces:

- `src/components/layout/mono256/header.tsx` — sticky Header. Mode is inferred from `usePathname()`; the right slot is a single `contact` mini-link, hidden on `/contact`. The mobile section nav lives inside the same sticky wrapper on Home.
- `src/components/layout/mono256/scroll-indicator.tsx` — global desktop ScrollIndicator. Mounted by `AppShell`.
- `src/components/sections/scroll-spy-index.tsx` — sticky desktop section index, Home only.
- `src/components/sections/mobile-top-nav.tsx` — mobile section nav, Home only, rendered inside the sticky header.
- `src/hooks/use-scroll-spy.ts` and `src/hooks/use-scroll-progress.ts` — shared scroll-spy and scroll-progress hooks.
- `src/lib/utils/anchor-scroll.ts` — shared `handleAnchorClick` helper.
- `src/config/navigation.ts` — single source of truth for the five Home sections and `subpageBackHashByRoute`.

## Sticky-grid recipe

The Home grid must use `align-self: start` on the sticky `.idx-wrap`, **not** `align-items: start` on `.home-grid` (`align-items: start` collapses the aside to content-height and breaks sticky behaviour inside the grid track).

```css
.home-grid {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 64px;
  /* IMPORTANT: NO align-items: start */
}
.home-grid > .idx-wrap {
  position: sticky;
  top: 88px;
  align-self: start;
}
```

## Scroll-spy contract

- `IntersectionObserver` with `rootMargin: -20% 0px -60% 0px` and `threshold: 0`. The first intersecting entry from the top wins.
- Hash updates use `history.replaceState`. Never `pushState` — the back button must never cycle between sections.
- Section roots set `scroll-margin-top: 96px` on desktop and `120px` on mobile to clear the sticky header (plus mobile top nav, on Home).
- The custom right-edge `ScrollIndicator` writes scroll progress to the `--scroll-progress` CSS variable on `<html>` from a `{ passive: true }` scroll listener. The native scrollbar is hidden via `html.has-custom-scroll` (JS opt-in), desktop only; mobile/tablet restore the native scrollbar.

## Recommended Sequence

1. Wire design foundations: `src/styles/tokens.css`, global styles, fonts, and Tailwind theme mapping.
2. Build layout primitives: PageContainer, SectionHeader, CommandLink, SystemTag, StatusIndicator, LogoMark.
3. Build AppShell, Header, Footer, and mobile navigation.
4. Build Home from typed content.
5. Build Experience from typed content.
6. Build Technical Work from typed content.
7. Build About and Contact from typed content.
8. Wire metadata and social assets.
9. Run visual, content, accessibility, and implementation QA.

## Tailwind And CSS

- Prefer Tailwind v4 CSS-first theming with `@theme inline`.
- Keep CSS custom properties as runtime truth.
- The current repo uses Tailwind v3; adapt the v1.1.1 token semantics through `tailwind.config.ts` for the initial implementation unless a later explicit migration changes the stack.
- Do not solve token gaps by inventing local one-off colors or scales inside components.

## Validation Commands

Actual repo commands available for this stage:

- `pnpm format:check`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm verify:mono256-contract`
- `pnpm build`

No package test script is currently defined. Accessibility, responsive, and visual QA remain manual checks until tooling is added.

## Agent Warnings

- Do not reopen the visual direction.
- Do not redesign.
- Do not introduce a new palette.
- Do not make the site a fake OS, terminal portfolio, SaaS dashboard, hacker UI, gamer UI, or generic portfolio.
- Do not copy preview HTML as source.
- Do not copy professional claims from preview HTML.
- Do not hardcode copy in components.
- Do not claim commands, audits, screenshots, Lighthouse scores, or deployments that were not actually performed.
- Do not implement analytics, theme switching, popups, newsletter capture, or extra routes without an explicit request.

## Implementation Ownership

- `src/styles/*` owns implemented tokens and theme.
- `src/content/*` owns published content.
- Components own structure and behavior, not claims.
- Page files compose sections and metadata from content.
- Assets should follow this contract's usage rules; OG production path is `/og-image.png`.

## Ambiguity Rule

If the repo contract does not answer a visual or claims question, pause and surface the ambiguity. Do not silently invent a new design pattern or professional fact.

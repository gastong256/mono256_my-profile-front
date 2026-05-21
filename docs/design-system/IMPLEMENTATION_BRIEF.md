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
- Tailwind v3 config mapping is acceptable only if v4 is not available.
- Do not solve token gaps by inventing local one-off colors or scales inside components.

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

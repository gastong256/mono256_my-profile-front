# QA Checklist

**Version:** 1.1.1  
**Status:** Self-contained official QA checklist

Run this checklist before merging any implementation of the Mono256 design system.

## Visual Consistency

- [ ] Site still matches the accepted direction: deep prussian, restrained gold, technical typography.
- [ ] Background uses `#0C1A33`; no pure black appears in compiled CSS.
- [ ] Gold appears only as type, focus, status, fine illustration strokes, and 1px border treatment.
- [ ] No gradients, glow, neon, glassmorphism, or decorative shadow system.
- [ ] Header is not a floating capsule.
- [ ] Rounded corners stay within the 2px / 4px system.
- [ ] Experience appears before Technical Work wherever both appear.
- [ ] Desktop uses the specified sidebar plus prose rhythm where applicable.
- [ ] Mobile collapses to a single readable column.
- [ ] At 320px, 390px and 839px, the introduction is centered and the carousel artwork is not requested.
- [ ] At 840px and above, all four captions fit. Check the 2.2-second loop, arrow keys, direct selection, pause and resume. With reduced motion enabled, the first slide stays still until requested.
- [ ] The result does not read as fake OS, terminal cosplay, dashboard, hacker UI, gamer UI, or generic portfolio.

## Token And Theme Consistency

- [ ] Components use `src/styles/*` tokens/theme rather than hardcoded visual values.
- [ ] Tailwind v4 CSS-first theme is used, or v3 fallback is documented.
- [ ] No Tailwind defaults fight the system: `rounded-full`, `shadow-lg`, generic blues/grays, default oversized type.
- [ ] Geist, Geist Mono, and Fraunces are the only type families.
- [ ] Reduced-motion behavior inherits token durations.

## Component Consistency

- [ ] Interactive states match the shared state model.
- [ ] Focus-visible rings are present and never removed.
- [ ] Links use color plus underline/border affordance.
- [ ] No hover scale, lift, glow, or shadow animation.
- [ ] Mobile drawer closes on Escape and backdrop click.
- [ ] WindowCard appears at most once per page and has no traffic-light chrome.
- [ ] Components do not hardcode content strings, dates, URLs, stacks, or statuses.

## Content And Claims

- [ ] All published copy comes from `src/content/*`.
- [ ] New or revised professional claims have been validated before publication.
- [ ] Content does not introduce private validation notes, drafts, or planning material.
- [ ] Name appears as `Gastón Gonzalez`.
- [ ] Email is `hello@gastong256.dev` and link is `mailto:hello@gastong256.dev`.
- [ ] GitHub is `https://github.com/gastong256`.
- [ ] LinkedIn is `https://www.linkedin.com/in/gastongonzalez256`.
- [ ] No English fluency or language-level claim.
- [ ] No invented metrics, user counts, percentages, or dollar values.
- [ ] No personal projects under Experience.
- [ ] No `in production` status for personal projects unless validated.
- [ ] Santander is not presented as current employment.
- [ ] ASIENTA / SIC does not claim production deployment.

## Contact And Admin Integrations

- [ ] Contact direct links remain primary.
- [ ] Contact form, if present, keeps visible labels, loading, error, success, and honeypot behavior.
- [ ] Cloudflare Turnstile, if enabled, is rendered from the public site key and submits a `captchaToken`.
- [ ] Turnstile secrets or captcha tokens are never hardcoded or logged.
- [ ] Admin routes render inside an admin shell, not the public marketing shell.
- [ ] Admin auth guard, token storage, logout, and 401 handling are preserved.

## Accessibility

- [ ] One `h1` per page and no skipped heading levels.
- [ ] Landmarks are present: `header`, `nav`, `main`, `footer`.
- [ ] Keyboard can reach every interactive element.
- [ ] Tap targets are at least 44px by 44px on touch viewports.
- [ ] Mobile drawer traps focus while open.
- [ ] `aria-current="page"` is present on the active nav link.
- [ ] Page works at 200% zoom.
- [ ] Axe or Lighthouse accessibility reports zero blocking violations.

## Viewport QA

- [ ] Checked at 1440px.
- [ ] Checked at 1280px.
- [ ] Checked at 768px.
- [ ] Checked at 390px.
- [ ] Checked with `prefers-reduced-motion`.
- [ ] Checked at 200% zoom.

## Validation Commands

Actual repo commands:

- [ ] `pnpm format:check`
- [ ] `pnpm lint`
- [ ] `pnpm typecheck`
- [ ] `pnpm verify:mono256-contract`
- [ ] `pnpm build`
- [ ] `pnpm test:smoke` after starting the production server locally.
- [ ] `pnpm test:a11y` after starting the production server locally.

Recommended, not currently found:

- Automated unit or integration tests.
- Browser-level axe or Lighthouse accessibility checks.
- Automated visual regression checks.

## Navigation 1.2.2

Run after navigation work, at 1440 / 1280 / 768 / 390 plus keyboard-only, reduced-motion, and no-JavaScript passes.

### Sticky header

- [ ] `.hdr-wrap` is sticky `top: 0`, `z-index: 50`, 1px `--mono-line-soft` bottom border.
- [ ] On Home, the header shows `[G] gastong256.dev` (left) plus `contact` (right). No center route nav, no location strip, no status pip.
- [ ] On sub-pages, the header shows `[G] gastong256.dev   ← back to home` (left) plus `contact` (right).
- [ ] On `/contact`, the right-slot `contact` link is hidden.
- [ ] Clicking the framed-G mark navigates to `/`.
- [ ] Header does not hide on scroll.

### ScrollSpyIndex — desktop ≥ 960px, Home only

- [ ] Renders only on Home at viewport ≥ 960.
- [ ] Stays sticky all the way down the page; does not collapse after the hero.
- [ ] Exactly one active item once scroll begins; first paint with no hash may show none.
- [ ] Active: gold number, gold label, full-width gold-edge rule. Hover lifts the rule to 50% and label colour to `--mono-text`.
- [ ] Active row carries `aria-current="location"`.
- [ ] No vertical rail behind the items (the rejected v1.2.1 approach).

### MobileTopNav — `< 960px`, Home only

- [ ] Renders only on Home at viewport `< 960`.
- [ ] Lives inside the sticky `.hdr-wrap` below the identity row, separated by a 1px `--mono-line-faint` rule.
- [ ] Five labels: `whoami · experience · systems · about · contact`.
- [ ] Active item: gold colour plus 2px gold underline.
- [ ] Auto-scrolls the active item horizontally into view.
- [ ] Items meet the 44px tap-height floor.

### ScrollIndicator — global desktop ≥ 960px

- [ ] Mounted globally and visible on every public route at desktop viewports.
- [ ] Hidden below 960; native scrollbar restored on mobile and tablet.
- [ ] Position: fixed · top 96 · right 24 · bottom 32 · width 1px.
- [ ] Track `--mono-line-soft`, fill `--mono-gold`, dot 7px gold with a 3px gold-wash halo.
- [ ] `pointer-events: none` and `aria-hidden="true"`.
- [ ] No transition on fill or dot — scroll itself is the source.
- [ ] If JavaScript is disabled, `has-custom-scroll` is not added and the native scrollbar remains.

### Sub-pages

- [ ] `/experience`, `/technical-work`, `/about`, `/contact` are reachable directly and do not render the section index or mobile section nav.
- [ ] Header carries `← back to home` and the right-slot `contact` mini-link (hidden on `/contact`).
- [ ] Each long-form sub-page ends with a `← back to home · <section>` CommandLink targeting `/#<section>`.

### Routing and hash behaviour

- [ ] All five canonical routes return 200.
- [ ] Sharing `/#experience`, `/#selected-systems`, `/#about`, `/#contact`, `/#whoami` from a cold tab lands on the matching Home section.
- [ ] Scroll-spy updates the hash through `history.replaceState`; the back button is not polluted.
- [ ] No anchor URL appears in canonical metadata.
- [ ] Legacy routes still 308 to their canonical destinations.

### Active-state integrity

- [ ] No nav surface contains a `home` item.
- [ ] At no point are two surfaces showing conflicting active states.
- [ ] The framed-G mark never carries an active affordance.

### Accessibility

- [ ] Exactly one `<header>`, `<main>`, and `<footer>` per page.
- [ ] On Home, exactly one `<nav aria-label="Sections">` is visible per viewport (index on desktop, top nav on mobile).
- [ ] Tab order: logo → (back link on sub-pages) → contact → nav items → main content.
- [ ] Focus rings on nav items: 2px gold outline at 3px offset.
- [ ] No arrow-key handlers on nav surfaces (would conflict with browser scroll).
- [ ] Reduced-motion collapses smooth-scroll to instant; ScrollIndicator is already instant.

### Regressions to watch

- [ ] No `MobileNavigation` drawer code remains.
- [ ] No `align-items: start` on `.home-grid` (kills sticky index).
- [ ] No vertical rail on the index (rejected v1.2.1 approach).
- [ ] No `activePath` prop on Header.
- [ ] No center route nav, location strip, or status pip in the header.

## Final Pass

- [ ] No preview HTML has been copied into production source.
- [ ] No professional claims were lifted from preview HTML.
- [ ] No unrelated `src/` changes were made during documentation-only work.
- [ ] Any commands, screenshots, tests, audits, or validators mentioned in final notes were actually run.

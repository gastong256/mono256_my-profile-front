# QA Checklist

**Version:** 1.1.1  
**Status:** Self-contained official QA checklist

Run this checklist before merging any implementation of the Mono256 design system.

## Visual Consistency

- [ ] Site still matches the accepted direction: deep prussian, restrained gold, technical typography.
- [ ] Background uses `#0C1A33`; no pure black appears in compiled CSS.
- [ ] Gold appears only as type, focus, status, and 1px border treatment.
- [ ] No gradients, glow, neon, glassmorphism, or decorative shadow system.
- [ ] Header is not a floating capsule.
- [ ] Rounded corners stay within the 2px / 4px system.
- [ ] Experience appears before Technical Work wherever both appear.
- [ ] Desktop uses the specified sidebar plus prose rhythm where applicable.
- [ ] Mobile collapses to a single readable column.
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
- [ ] Content has been checked against `docs/design-system/CONTENT_REFERENCE.md`.
- [ ] Every meaningful claim is safe under `docs/design-system/CLAIMS_AUDIT.md`.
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

## Final Pass

- [ ] No preview HTML has been copied into production source.
- [ ] No professional claims were lifted from preview HTML.
- [ ] No unrelated `src/` changes were made during documentation-only work.
- [ ] Any commands, screenshots, tests, audits, or validators mentioned in final notes were actually run.

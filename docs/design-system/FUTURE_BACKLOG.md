# Future Backlog

**Version:** post-v1.1.1  
**Status:** Future improvements only

This backlog captures non-blocking improvements after the initial Mono256 v1.1.1 refactor is implemented, stabilized, audited, and reviewed.

Do not use this backlog to redesign the accepted v1.1.1 implementation during the initial refactor.

## Navigation Model Patch v1.2

Navigation Model Patch v1.2 is future exploration only. It is not implemented in v1.1.1.

Explore:

- Whether the accepted top navigation plus lateral/in-page index creates duplicated navigation.
- Whether an editorial scroll-based navigation model would improve reading flow.
- Whether a sidebar section index should exist on long pages.
- Mobile index behavior and whether it should remain a drawer, become a section list, or stay route-only.
- Active-state strategy for route paths versus in-page anchors.
- Route and anchor strategy for recruiter usability.
- Accessibility impact of any scroll/navigation behavior.
- SEO impact of route changes versus anchor navigation.
- Implementation complexity and migration cost.

Constraints:

- Preserve the five-route public IA unless a later approved contract changes it.
- Do not make the site a fake OS, terminal portfolio, dashboard, or generic portfolio.
- Keep navigation labels and active-state logic centralized.

## Typography Completion

- Keep Geist Sans, Geist Mono, and Fraunces wired through the approved Next-compatible font pipeline.
- Keep Fraunces display-only.
- Verify type rendering at 1440, 1280, 768, and mobile widths after future font, framework, or rendering changes.

## Automated QA

- Add automated accessibility checks if approved.
- Add visual regression screenshots for the five public routes if approved.
- Consider Lighthouse/performance budgets for production review.

## Contact And Admin Hardening

- Audit backend-side Turnstile verification for `POST /contact`.
- Add operational monitoring for contact spam/rate-limit behavior if needed.
- Review admin session persistence, expiry behavior, and error states against backend reality.

## Content Expansion

- Add richer case studies only when claims are validated.
- Keep Technical Work as evidence, not employment.
- Keep Experience corporate-first.

## Platform Maintenance

- Evaluate Tailwind v4 migration separately from the v1.1.1 refactor.
- Review dead dependency/config surface after several production deployments.
- Keep sitemap and robots aligned with the five-route public IA.

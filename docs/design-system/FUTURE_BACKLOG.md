# Future Backlog

**Version:** post-v1.1.1  
**Status:** Future improvements only

This backlog captures non-blocking improvements after the initial Mono256 v1.1.1 refactor is implemented, stabilized, audited, and reviewed.

Do not use this backlog to redesign the accepted v1.1.1 implementation during the initial refactor.

## Navigation Model Patch v1.2

Navigation Model Patch v1.2 is future exploration only — this entry is preserved verbatim for the iteration record. Navigation Model Patch 1.2.2 has now landed as the active navigation contract; see `ROUTE_CONTRACT.md`, `COMPONENT_RULES.md`, `IMPLEMENTATION_BRIEF.md`, and `TOKEN_REFERENCE.md` for the implemented surfaces.

1.2.2 covers Header (mode `home | subpage`), the desktop sticky `ScrollSpyIndex`, the mobile `MobileTopNav` inside the sticky header, and the global desktop `ScrollIndicator`, plus the five Home anchors (`#whoami`, `#experience`, `#selected-systems`, `#about`, `#contact`) and the silent `history.replaceState` scroll-spy contract. The v1.2.1 vertical-rail-plus-dot index approach was rejected and must not ship.

Future exploration past 1.2.2 (post-merge):

- Whether the accepted sticky index plus right-edge scroll indicator still need refinement after live human QA.
- Whether `/about` should consolidate `#whoami` and `#about` content variants, or whether the duplication remains useful.
- Whether a future patch should add deep-link affordances from anchors (copy-anchor button, share buttons).
- Whether a future patch should add a "back to top" affordance when the scroll indicator is not enough.
- Accessibility refinements past the 1.2.2 baseline (live-region announcements opt-in, etc.).
- SEO impact of long-term anchor sharing patterns.

Constraints (still active):

- Preserve the five-route public IA unless a later approved contract changes it.
- Do not make the site a fake OS, terminal portfolio, dashboard, or generic portfolio.
- Keep navigation labels and active-state logic centralized in `src/config/navigation.ts`.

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

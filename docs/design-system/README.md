# Mono256 Design System Docs

**Version:** 1.1.1 (parent design system) · Navigation 1.2.2 (active navigation contract)  
**Status:** Official repo contract for the Mono256 refactor

These docs are the self-contained implementation contract for the accepted Mono256 design-system refactor. They are the public, committed source that must be sufficient for a contributor or reviewer to implement and verify the work.

Navigation Model 1.2.2 is the active navigation contract on top of the v1.1.1 parent design system. v1.2.2 governs only the four navigation surfaces (Header, ScrollSpyIndex, MobileTopNav, ScrollIndicator), the five Home anchors, scroll-spy behavior, the custom right-edge scrollbar, and the sticky-grid recipe. Tokens, palette, typography, motion, layout system, content model, claims, contact form policy, admin/API isolation, sitemap, robots, canonical metadata, and the five canonical public routes remain governed by v1.1.1.

## Source Hierarchy

When files disagree, use this order:

1. `docs/design-system/*` is the official committed contract.
2. `src/styles/*` is the implementation source of truth for tokens and theme after UI work begins.
3. `src/content/*` is the implementation source of truth for published content after UI work begins.
4. Component code is subordinate to the contract, tokens, and content files.

## Governance Decision

Version 1.1.1 is accepted as the governing design-system contract for the initial refactor. The v1.1.1 navigation model is accepted for the initial implementation and must be implemented faithfully as the baseline that v1.2.2 then patches.

Navigation Model Patch 1.2.2 is the **active navigation contract** and supersedes the v1.1.1 navigation surfaces. It governs only the navigation surfaces (Header, ScrollSpyIndex, MobileTopNav, ScrollIndicator), the five Home anchors (`#whoami`, `#experience`, `#selected-systems`, `#about`, `#contact`), the silent `history.replaceState` scroll-spy contract, the right-edge custom scrollbar, and the sticky-grid recipe. Everything outside that scope remains v1.1.1.

Historical statement for the iteration record (preserved verbatim so external links and audit trails remain valid): _"Navigation Model Patch v1.2 is future backlog only."_ That statement reflected the pre-1.2.2 governance; it has been superseded by the active 1.2.2 contract documented above. The rejected 1.2.1 vertical-rail-plus-dot index approach must not ship.

## Accepted Direction

Deep prussian, restrained gold, technical typography. Terminal as language and rhythm, not decoration. Editorial weight without theatre.

This is not a redesign brief. Do not introduce a new palette, a new aesthetic, a fake OS, a terminal portfolio, a SaaS dashboard, a hacker UI, a gamer UI, or a generic portfolio template.

## Public IA

The accepted public routes for the initial refactor are:

- `/`
- `/experience`
- `/technical-work`
- `/about`
- `/contact`

Legacy public routes from previous implementations are cleanup concerns for later stages. They must not expand the target IA.

## Doc Map

- [VISUAL_CONTRACT.md](./VISUAL_CONTRACT.md) defines the accepted visual direction and non-negotiable visual rules.
- [TOKENS_AND_THEME.md](./TOKENS_AND_THEME.md) defines token usage, Tailwind guidance, and implementation ownership.
- [COMPONENT_RULES.md](./COMPONENT_RULES.md) defines component layers, behavior, motion, accessibility, and layout rules.
- [CONTENT_AND_CLAIMS.md](./CONTENT_AND_CLAIMS.md) defines content ownership, contact data, and claim safety.
- [IMPLEMENTATION_BRIEF.md](./IMPLEMENTATION_BRIEF.md) defines the recommended implementation sequence and implementation warnings.
- [QA_CHECKLIST.md](./QA_CHECKLIST.md) defines pre-merge visual, content, accessibility, and implementation checks.
- [TOKEN_REFERENCE.md](./TOKEN_REFERENCE.md) provides canonical token values for implementation.
- [CONTENT_REFERENCE.md](./CONTENT_REFERENCE.md) provides canonical page content and route metadata.
- [CLAIMS_AUDIT.md](./CLAIMS_AUDIT.md) provides the committed claim-safety register.
- [ROUTE_CONTRACT.md](./ROUTE_CONTRACT.md) defines public route scope and IA.
- [FUTURE_BACKLOG.md](./FUTURE_BACKLOG.md) captures post-v1.1.1 improvements that must not block the initial refactor.

## Hard Boundaries

- Do not copy preview HTML files as production source.
- Do not copy professional claims from preview HTML files.
- Do not modify `src/` as part of documentation-only work.
- Do not publish copy that is absent from `docs/design-system/CONTENT_REFERENCE.md` or unsafe under `docs/design-system/CLAIMS_AUDIT.md`.
- Do not mark personal work as employment.
- Do not present Santander as current employment.
- Do not use `in production` for personal projects unless the claims audit has been updated with validation.

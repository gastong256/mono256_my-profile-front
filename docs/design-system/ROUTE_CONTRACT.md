# Route Contract

**Version:** 1.1.1  
**Status:** Canonical public route and IA contract

## Public Routes

The accepted public site has exactly five routes:

| Route             | Purpose        | Primary content                                                  |
| ----------------- | -------------- | ---------------------------------------------------------------- |
| `/`               | Home           | Hero, selected experience, selected technical work, contact CTA. |
| `/experience`     | Experience     | Full corporate experience timeline.                              |
| `/technical-work` | Technical Work | Selected systems list.                                           |
| `/about`          | About          | Engineering mindset and operating style.                         |
| `/contact`        | Contact        | Direct email, GitHub, LinkedIn, location, availability.          |

Do not add `/projects`, `/product`, `/uses`, `/now`, `/blog`, `/dashboard`, or theme routes as part of this refactor.

## Navigation

Header navigation contains only:

- Home
- Experience
- Technical Work
- About
- Contact

Technical Work replaces generic Projects language in the public IA. Corporate Experience appears before Technical Work in navigation order and page composition.

The v1.1.1 navigation model is accepted for the initial implementation. Implement the current Header, desktop navigation, and mobile navigation behavior faithfully.

Navigation Model Patch v1.2 is future backlog only. Do not introduce scroll/editorial navigation, redesign the header, or block implementation on a future navigation model. Keep navigation items, labels, and active-state logic centralized so the model can evolve later without leaking navigation behavior into page components.

## Legacy Route Handling

Legacy route handling is not Stage 1 implementation work. Later cleanup must decide whether to redirect, retire, or preserve existing routes that are outside the accepted public IA.

Known cleanup candidates:

- `/projects` should not remain the primary public label; Technical Work is the accepted route and language.
- `/product`, `/create`, and any generated-flow routes are outside the accepted public IA.
- `/admin` and API routes are operational boundaries and must not be broken by public-site cleanup.

## Metadata

Every page must have a unique title and description derived from `src/content/*` after implementation. Until then, use [CONTENT_REFERENCE.md](./CONTENT_REFERENCE.md).

Home includes JSON-LD `Person` schema with:

- name: `Gastón Gonzalez`
- jobTitle: `Senior Software Engineer`
- sameAs: GitHub and LinkedIn URLs from [CONTENT_AND_CLAIMS.md](./CONTENT_AND_CLAIMS.md)

## Out Of Scope

- Product-flow experiments.
- Admin routes.
- Contact forms.
- Blog or newsletter.
- Analytics.
- Theme switcher.
- Dynamic dashboard surfaces.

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
| `/contact`        | Contact        | Direct links plus preserved operational contact form.            |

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

Legacy public URLs from earlier implementations must not expand the accepted public IA. Keep them out of navigation, sitemap, metadata strategy, and public positioning.

Initial retirement policy:

- `/projects` redirects to `/technical-work`.
- `/projects/[slug]` redirects to `/technical-work`.
- `/product` redirects to `/`.
- `/create` redirects to `/`.
- `/result/[id]` redirects to `/`.

Do not redirect `/admin` or API routes. They are operational boundaries and must not be broken by public-site cleanup.

## Metadata

Every page must have a unique title and description derived from `src/content/*` after implementation. Until then, use [CONTENT_REFERENCE.md](./CONTENT_REFERENCE.md).

Home includes JSON-LD `Person` schema with:

- name: `Gastón Gonzalez`
- jobTitle: `Senior Software Engineer`
- sameAs: GitHub and LinkedIn URLs from [CONTENT_AND_CLAIMS.md](./CONTENT_AND_CLAIMS.md)

## Out Of Scope

- Product-flow experiments.
- Admin routes.
- Blog or newsletter.
- Analytics.
- Theme switcher.
- Dynamic dashboard surfaces.

## Operational Exceptions

The accepted handoff contact spec is direct-links-first. This repository also has an existing backend-connected contact form protected by Cloudflare Turnstile. Preserving that integration is allowed as an operational exception when:

- direct email, GitHub, LinkedIn, location, and availability remain the primary contact information;
- the form is visually subordinate to the direct contact panel;
- server-side verification remains delegated to the backend contact API;
- public Turnstile site keys stay in public env vars only;
- no Turnstile secret, captcha token, or private backend value is logged or hardcoded.

Admin routes are outside public IA, but they remain valid operational routes under `/admin`. They must use their own admin shell and must not render inside the public marketing shell.

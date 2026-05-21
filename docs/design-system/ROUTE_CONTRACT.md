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

## Metadata

Every page must have a unique title and description derived from `src/content/*` after implementation. Until then, use [CONTENT_REFERENCE.md](./CONTENT_REFERENCE.md).

Home includes JSON-LD `Person` schema with:

- name: `Gastón Gonzalez`
- jobTitle: `Senior Software Engineer`
- sameAs: GitHub and LinkedIn URLs from [CONTENT_AND_CLAIMS.md](./CONTENT_AND_CLAIMS.md)

## Out Of Scope

- Product generator flows.
- Admin routes.
- Contact forms.
- Blog or newsletter.
- Analytics.
- Theme switcher.
- Dynamic dashboard surfaces.

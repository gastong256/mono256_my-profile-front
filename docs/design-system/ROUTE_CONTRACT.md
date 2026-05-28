# Route Contract

**Version:** 1.1.1  
**Status:** Canonical public route and IA contract

## Public Routes

The accepted public site has five canonical routes plus the project detail route:

| Route              | Purpose        | Primary content                                                  |
| ------------------ | -------------- | ---------------------------------------------------------------- |
| `/`                | Home           | Hero, selected experience, selected technical work, contact CTA. |
| `/experience`      | Experience     | Full corporate experience timeline.                              |
| `/projects`        | Technical Work | Selected systems list (technical evidence, not employment).      |
| `/projects/[slug]` | Project detail | Per-project problem/solution/stack/senior-signal/claim-limits.   |
| `/about`           | About          | Engineering mindset and operating style.                         |
| `/contact`         | Contact        | Direct links plus preserved operational contact form.            |

`/projects` is the functional route for Technical Work. The visual/copy language
stays "Technical Work" / "Selected Systems"; only the route path is `/projects`.
`/technical-work` is kept as a permanent redirect to `/projects` (see Legacy Route
Handling). Do not add `/product`, `/uses`, `/now`, `/blog`, `/dashboard`, or theme
routes as part of this refactor.

## Navigation

Header navigation contains only:

- Home
- Experience
- Technical Work
- About
- Contact

Technical Work is the public IA label; its functional route is `/projects`. Corporate Experience appears before Technical Work in navigation order and page composition.

The v1.1.1 navigation model is accepted for the initial implementation. It defines the canonical five-route IA above and remains the baseline that Navigation Model Patch 1.2.2 then patches.

Navigation Model Patch 1.2.2 is now the **active navigation contract** for runtime navigation surfaces. It introduces four surfaces — Header (mode `home | subpage`), `ScrollSpyIndex` (desktop, Home only), `MobileTopNav` (`< 960px`, Home only, inside the sticky header), and a global desktop `ScrollIndicator` — plus the five Home anchors documented under `## Home Anchors`. The canonical five public routes above are unchanged.

Historical statement for the iteration record (preserved verbatim): _"Navigation Model Patch v1.2 is future backlog only."_ That statement reflected the pre-1.2.2 governance; the active contract is now 1.2.2. The rejected v1.2.1 vertical-rail-plus-dot index approach must not ship.

## Home Anchors

Home is a single-page editorial document with five anchored sections, in scroll order. Each anchor mirrors the canonical sub-route shown in the table below, and the sub-routes still own the full content. Sharing `gastong256.dev/#experience` opens Home and scrolls to that section on load.

| #   | Anchor              | Mirrors route        | Desktop label    | Mobile label |
| --- | ------------------- | -------------------- | ---------------- | ------------ |
| 01  | `#whoami`           | `/about` (extended)  | whoami           | whoami       |
| 02  | `#experience`       | `/experience`        | experience       | experience   |
| 03  | `#selected-systems` | `/projects`          | selected systems | systems      |
| 04  | `#about`            | `/about` (canonical) | about            | about        |
| 05  | `#contact`          | `/contact`           | contact          | contact      |

Scroll-spy updates the URL hash through `history.replaceState` only; the back button is never polluted by section scroll. The framed-G mark is the only "home" affordance — there is no `home` item in any nav surface. The contact mini-link in the header targets `#contact` on Home, `/contact` on sub-pages, and is hidden on `/contact` itself.

## Legacy Route Handling

Legacy public URLs from earlier implementations must not expand the accepted public IA. Keep them out of navigation, sitemap, metadata strategy, and public positioning.

Retirement policy:

- `/technical-work` redirects to `/projects` (renamed canonical; the functional
  Technical Work route is now `/projects`). This inverts the earlier policy where
  `/projects` redirected to `/technical-work`.
- `/product` redirects to `/` (legacy product flow retired; kept for compatibility).
- `/create` and `/result/[id]` are removed entirely (generator flow retired). The
  route stubs and the `(product)` route group no longer exist; robots and route
  smoke checks no longer reference them.

`/projects` and `/projects/[slug]` are now functional public routes, not redirects.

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

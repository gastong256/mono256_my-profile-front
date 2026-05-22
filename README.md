# mono256_my-profile-front

Frontend application for the Mono256 personal professional website.

The public site is governed by the committed design-system contract in
`docs/design-system/`. The current accepted public information architecture is:

- `/`
- `/experience`
- `/technical-work`
- `/about`
- `/contact`

Legacy product/project URLs are retained only as redirects so old links do not
break. They are not part of the public navigation, sitemap, or positioning.

## Project Overview

This repository is a Next.js 14 frontend for:

- a claims-safe professional personal website;
- a backend-connected contact flow with Cloudflare Turnstile support;
- a private admin area for reviewing contact submissions;
- a typed API layer for public and authenticated backend communication.

The public site uses the Mono256 visual system: deep prussian background,
restrained gold accents, technical/editorial typography, and terminal language
as rhythm rather than decoration.

## Architecture

- `src/app/(marketing)/`: public site routes and legacy redirect stubs.
- `src/app/(product)/`: legacy product-flow redirect stubs.
- `src/app/admin/`: private admin login, dashboard, and submission detail routes.
- `src/app/api/health/route.ts`: frontend health placeholder.
- `src/components/layout/mono256/`: public AppShell, Header, Footer, navigation,
  and layout primitives.
- `src/components/sections/`: public page section components.
- `src/components/pages/`: stateful page-level experiences such as contact and
  admin pages.
- `src/content/`: claims-safe public content and canonical site data.
- `src/styles/tokens.css`: runtime design-system tokens.
- `src/lib/metadata.ts`: shared metadata helper.

Admin routes are operational routes under `/admin`; they are intentionally
excluded from public navigation and sitemap output.

## Local Development

Prerequisites:

- Node.js 20+
- `pnpm` 10+

Setup:

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Application runs at:

- `http://localhost:3000`

## Quality Checks

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm verify:mono256-contract
pnpm build
```

Runtime validation scripts expect a running local server:

```bash
pnpm build
pnpm start
pnpm test:smoke
pnpm test:a11y
```

Use `BASE_URL=http://localhost:<port>` when validating a non-default local
port. These scripts do not submit the contact form and do not require solving
Cloudflare Turnstile.

No visual regression script is currently defined.

## Environment Variables

Defined in `.env.example`:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_API_BASE_URL`
- `NEXT_PUBLIC_TURNSTILE_ENABLED`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`

Notes:

- `NEXT_PUBLIC_API_BASE_URL` is the backend base URL used by the typed API
  client.
- Turnstile is enabled on the contact form only when
  `NEXT_PUBLIC_TURNSTILE_ENABLED=true`.
- When Turnstile is enabled, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is required.
- The frontend never hardcodes backend domains, Turnstile secrets, captcha
  tokens, or private environment values.

## Contact Flow

The public contact form sends `POST /contact` through the configured backend API
with this payload shape:

```json
{
  "name": "John Doe",
  "subject": "Project inquiry",
  "email": "john@example.com",
  "message": "Hello",
  "website": "",
  "captchaToken": "required when Turnstile is enabled"
}
```

Important behavior:

- `subject` is required by both backend and frontend.
- `website` is a hidden honeypot field and is always sent.
- `captchaToken` is populated from Cloudflare Turnstile when enabled.
- `400`, `429`, and `503` responses map to validation/captcha, rate-limit, and
  service-unavailable feedback.

## Admin Flow

Private admin routes are hidden from public navigation:

- `/admin/login`: backend-backed login form.
- `/admin`: submissions list with filters and pagination.
- `/admin/submissions/:id`: submission detail and review-status update.

Authentication behavior:

- Login uses `POST /auth/login`.
- Session verification uses `GET /auth/me`.
- Protected admin requests send `Authorization: Bearer <token>`.
- If the session is invalid, the frontend clears local session state and
  redirects to `/admin/login`.

## Manual QA Checklist

After configuring `NEXT_PUBLIC_API_BASE_URL`, verify:

- Public contact form can submit a valid message.
- Required fields, honeypot, loading state, success state, and API error states
  remain visible and understandable.
- Turnstile blocks submission when enabled and unsolved.
- Expired or rejected Turnstile tokens reset the widget and require a new
  challenge.
- `/admin` redirects to `/admin/login` when logged out.
- Admin login, submission list, filters, pagination, detail view, and review
  status update still work against the backend.

## Release

This repository uses Conventional Commits and semantic-release through GitHub
Actions.

Useful local commands:

- `pnpm release:dry-run`
- `pnpm version:patch`
- `pnpm version:minor`
- `pnpm version:major`

## Future Work

The post-v1.1.1 backlog lives in
`docs/design-system/FUTURE_BACKLOG.md`. Navigation Model Patch v1.2 is future
backlog only and is not part of the initial v1.1.1 refactor.

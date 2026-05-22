# Tokens And Theme

**Version:** 1.1.1  
**Status:** Self-contained official token and theme contract

## Ownership

- Contract token reference: [TOKEN_REFERENCE.md](./TOKEN_REFERENCE.md).
- Repo implementation source of truth after UI work begins: `src/styles/*`.
- After implementation begins, do not style around `src/styles/*`; fix the token or theme layer deliberately.

Do not copy token values into individual components. Components should consume CSS variables and theme utilities.

## Core Tokens

Required semantic direction:

- Background: `--mono-bg` / `#0C1A33`.
- Text: `--mono-text`, `--mono-text-soft`, `--mono-text-muted`, `--mono-text-low`.
- Accent: `--mono-gold`, `--mono-gold-edge`, `--mono-gold-wash`.
- Lines: `--mono-line`, `--mono-line-soft`, `--mono-line-faint`.
- Type: `--mono-font-sans`, `--mono-font-mono`, `--mono-font-serif`.
- Motion: `--mono-d-fast`, `--mono-d-base`, `--mono-d-slow`, `--mono-ease`.

Use the primitive colors only when a semantic token cannot express the intent.
See [TOKEN_REFERENCE.md](./TOKEN_REFERENCE.md) for exact values.

## Tailwind Recommendation

Use Tailwind v4 with CSS-first theming if the project version allows it.

Recommended implementation shape:

- `src/styles/tokens.css` contains the Mono256 CSS custom properties.
- `src/styles/tailwind-v4-theme.css` maps tokens through `@theme inline`.
- `src/app/layout.tsx` imports the global style entry.

Tailwind v3 is only a fallback. If v3 is used, map the committed token reference through `tailwind.config.ts` without changing token names or visual values.

## Utility Rules

- Prefer system utilities such as `bg-bg`, `text-ink`, `text-ink-soft`, `text-gold`, `border-line`, `border-gold-edge`, `max-w-page`, and numeric type scale utilities.
- Avoid Tailwind defaults that fight the system: `rounded-full`, `shadow-lg`, default large text scales, neon colors, default blues, and generic gray palettes.
- Use exact values or arbitrary utilities when needed to preserve the contract.
- Do not introduce a theme switcher. The system is dark-only.

## Color Rules

- No pure black.
- No gradients.
- No accent floods.
- No new visible accent color.
- Gold is for text, focus, status, and 1px borders; not fills.
- Functional colors are limited and must not become decorative accents.

## Type Rules

- Body copy uses Geist at the system body scale.
- Mono labels are small and purposeful; do not use mono for paragraphs.
- Fraunces appears only at display scale and only where specified.
- Do not add a fourth typeface.
- Use the current Next-compatible font pipeline: Geist Sans and Geist Mono from the open-source `geist` package, and Fraunces through `next/font/google`.
- If a later Next.js version exposes Geist through `next/font/google`, that is an acceptable implementation detail as long as the same `--mono-font-*` semantics and family roles remain intact.

## Motion Tokens

- Use 120ms, 180ms, and 240ms durations only.
- Use the single Mono256 easing curve.
- Component transitions must inherit token durations so reduced motion can collapse them globally.

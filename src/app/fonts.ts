import { Fraunces } from "next/font/google";

/**
 * Mono256 typography wiring.
 *
 * Three families, three roles per the v1.1.1 contract:
 *
 * - Geist        — prose and UI (`--font-geist`).
 * - Geist Mono   — system labels, metadata (`--font-geist-mono`).
 * - Fraunces     — display only (`--font-fraunces`).
 *
 * Next.js 14.2 does not yet expose `Geist` / `Geist_Mono` from
 * `next/font/google`. Adding the `geist` npm package (Vercel's
 * canonical source) is the planned Stage 3 follow-up — tracked in
 * `.ai-local/gaps/mono256-refactor-gaps.md`. Until then the tokens
 * fall through to the system sans/mono stacks declared in
 * `src/styles/tokens.css`, which keeps the visual direction coherent
 * without a hosted-font dependency.
 *
 * Fraunces is loaded today so the rare editorial display gesture
 * (hero name, masthead) lands correctly the moment it is consumed.
 */
export const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

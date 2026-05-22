import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { Fraunces } from "next/font/google";

/**
 * Mono256 typography wiring.
 *
 * Three families, three roles per the v1.1.1 contract:
 *
 * - Geist        — prose and UI (`--font-geist-sans`).
 * - Geist Mono   — system labels, metadata (`--font-geist-mono`).
 * - Fraunces     — display only (`--font-fraunces`).
 *
 * Next.js 14.2 does not expose Geist through `next/font/google`, so
 * the open-source Vercel `geist` package provides self-hosted Geist
 * Sans and Geist Mono via Next's local font pipeline. Fraunces remains
 * loaded through `next/font/google` for the rare display gesture.
 */
export const geistSans = GeistSans;

export const geistMono = GeistMono;

export const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

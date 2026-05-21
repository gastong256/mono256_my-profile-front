/**
 * Mono256 v1.1.1 — public navigation model.
 *
 * Single source of truth for the accepted public information
 * architecture. Centralizing here keeps Header and MobileNavigation
 * in sync and lets Navigation Model Patch v1.2 evolve later without
 * leaking nav behavior into page components.
 *
 * Public routes (governed by docs/design-system/ROUTE_CONTRACT.md):
 *   /                — Home
 *   /experience      — Experience
 *   /technical-work  — Technical Work
 *   /about           — About
 *   /contact         — Contact
 *
 * v1.2 is future backlog and must not be implemented here.
 */

export type PublicNavHref =
  | "/"
  | "/experience"
  | "/technical-work"
  | "/about"
  | "/contact";

export type PublicNavItem = {
  /** Display label as rendered in the header and drawer. */
  label: string;
  /** Public route path. */
  href: PublicNavHref;
  /** Stable key used for prefix matching in `getActiveNavItem`. */
  match: PublicNavHref;
};

export const publicNavigation: readonly PublicNavItem[] = [
  { label: "home", href: "/", match: "/" },
  { label: "experience", href: "/experience", match: "/experience" },
  {
    label: "technical work",
    href: "/technical-work",
    match: "/technical-work",
  },
  { label: "about", href: "/about", match: "/about" },
  { label: "contact", href: "/contact", match: "/contact" },
] as const;

/**
 * Returns the active nav item for a given pathname using prefix
 * matching, except for `/` which must match exactly. Returns `null`
 * for routes outside the public IA (admin, api, legacy).
 */
export function getActiveNavItem(pathname: string): PublicNavItem | null {
  if (pathname === "/") {
    return publicNavigation[0] ?? null;
  }

  for (const item of publicNavigation) {
    if (item.match === "/") continue;
    if (pathname === item.match || pathname.startsWith(`${item.match}/`)) {
      return item;
    }
  }

  return null;
}

/**
 * Static identity strings used by Header and MobileNavigation.
 * Kept here so they do not leak into shell primitives as hardcoded
 * professional copy. Public content lives in `src/content/*`.
 */
export const siteIdentity = {
  handle: "gastong256.dev",
  location: "Argentina · Remote",
} as const;

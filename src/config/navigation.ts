/**
 * Mono256 v1.2.2 — navigation contract.
 *
 * Single source of truth for the public navigation surfaces. v1.2.2
 * replaces the v1.1.1 five-route header nav with an anchored model:
 *
 *  - Header carries identity + a single `contact` mini-link.
 *  - `ScrollSpyIndex` (desktop ≥ 960px, Home only) and `MobileTopNav`
 *    (< 960px, Home only) consume the same anchor list.
 *  - Sub-pages render only the topbar with a `← back to home` link.
 *
 * Canonical public routes are
 * (`/`, `/experience`, `/projects`, `/about`, `/contact`); the Home
 * anchors mirror those routes so deep-linking works in both
 * directions. `/about` is mirrored by the `#whoami` block (the Home
 * identity preview); there is no separate `#about` Home section.
 * `/technical-work` is kept as a permanent redirect to `/projects`
 * for backward compatibility.
 *
 * v1.1.1 — and its committed `docs/design-system/ROUTE_CONTRACT.md` —
 * still owns the canonical route set; this file only adds the anchor
 * layer required by Navigation Model Patch v1.2.2.
 */

export type PublicRouteHref =
  | "/"
  | "/experience"
  | "/projects"
  | "/about"
  | "/contact";

export type HomeSectionId =
  | "whoami"
  | "experience"
  | "selected-systems"
  | "contact";

export type HomeSection = {
  /** Order in the editorial index, e.g. `01`. */
  num: string;
  /** Desktop label as rendered in `ScrollSpyIndex`. */
  label: string;
  /** Mobile label as rendered in `MobileTopNav`. */
  mobileLabel: string;
  /** DOM id used by `<section id>` and scroll-spy. */
  id: HomeSectionId;
  /** Canonical route that mirrors the section, used for back-to-home links. */
  route: PublicRouteHref;
};

/**
 * The four canonical Home sections, in scroll order. The `#whoami`
 * block doubles as the `/about` preview, so there is no separate
 * `about` section here.
 *
 * `selected-systems` is the kebab-case id; the desktop label is
 * `selected systems` and the mobile label abbreviates to `systems`
 * for horizontal density at 320px viewports — the only desktop/mobile
 * copy divergence in the navigation contract.
 */
export const homeSections: readonly HomeSection[] = [
  {
    num: "01",
    label: "whoami",
    mobileLabel: "whoami",
    id: "whoami",
    route: "/about",
  },
  {
    num: "02",
    label: "experience",
    mobileLabel: "experience",
    id: "experience",
    route: "/experience",
  },
  {
    num: "03",
    label: "selected systems",
    mobileLabel: "systems",
    id: "selected-systems",
    route: "/projects",
  },
  {
    num: "04",
    label: "contact",
    mobileLabel: "contact",
    id: "contact",
    route: "/contact",
  },
] as const;

/**
 * Ordered list of section ids — convenient for the `useScrollSpy`
 * hook which only needs the id strings.
 */
export const homeSectionIds: readonly HomeSectionId[] = homeSections.map(
  (section) => section.id
) as readonly HomeSectionId[];

/**
 * Map from canonical route to the Home section anchor that mirrors
 * it. Used by sub-pages to render a "← back to home" CommandLink
 * targeting the relevant home anchor.
 */
export const subpageBackHashByRoute: Record<
  Exclude<PublicRouteHref, "/">,
  `#${HomeSectionId}`
> = {
  "/experience": "#experience",
  "/projects": "#selected-systems",
  "/about": "#whoami",
  "/contact": "#contact",
};

/** Static identity strings rendered by the Header. */
export const siteIdentity = {
  handle: "gastong256.dev",
  homeAriaLabel: "gastong256.dev — home",
} as const;

/**
 * Returns the Home `mode` for a given pathname. The Header resolves
 * its mode from `usePathname()` so each route file does not need to
 * pass it explicitly.
 */
export function getHeaderMode(pathname: string): "home" | "subpage" {
  return pathname === "/" ? "home" : "subpage";
}

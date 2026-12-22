# Component Rules

**Version:** 1.1.1  
**Status:** Self-contained official component contract

## Component Layers

Use this component hierarchy:

- `layout/`: AppShell, Header, Footer, PageContainer.
- `sections/`: CommandHero, ExperienceTimeline, TechnicalWorkList, ContactPanel, SectionHeader.
- `ui/`: CommandLink, SystemTag, StatusIndicator, WindowCard, LogoMark.

Sections compose UI atoms. Pages compose sections inside layout. Avoid cross-layer shortcuts.

## Page Structure

The site has five public routes:

- `/`
- `/experience`
- `/technical-work`
- `/about`
- `/contact`

Do not add blog, projects, uses, now, dashboard, or theme routes as part of this refactor.

Every page should follow the same editorial skeleton: header, main content, optional supporting section, contact CTA, footer.

## Shared Interaction States

All interactive components must support:

- Default semantic token colors.
- Hover: text moves toward `--mono-text`, border moves to `--mono-gold-edge`, arrow glyphs shift 3px when present.
- Focus-visible: 2px `--mono-focus` outline with 3px offset.
- Active: same as hover unless a spec says otherwise.
- Disabled: low-contrast text, faint border, `cursor: not-allowed`.

Never remove focus outlines. Do not use scale, lift, glow, or shadow changes for hover.

## Structural Components

- Header is a horizontal strip, not a floating pill or capsule. Sticky at `top: 0`, anchored by a 1px `--mono-line-soft` bottom border. Identity-only: framed-G mark + handle on the left; a single `contact` mini-link on the right.
- Header mode is inferred from the route. Home renders `mode="home"` (right slot anchors to `#contact`). Sub-pages render `mode="subpage"` (inline `← back to home` link next to the handle; right slot routes to `/contact`). On `/contact` the right slot is hidden — no self-link.
- The v1.1.1 Header and navigation model are accepted for the initial implementation as the baseline; Navigation Model Patch 1.2.2 is now the **active navigation contract** and replaces the v1.1.1 center route nav, location strip, status pip, and mobile drawer.
- Navigation Model Patch v1.2 is future backlog only — this statement is preserved verbatim for the iteration record; the live contract is 1.2.2 as documented here. The v1.2.1 vertical-rail-plus-dot index approach is rejected and must not ship.
- `ScrollSpyIndex` is the sticky left editorial index on Home, mounted only at desktop viewports (`>= 960px`). Five rows: `01 whoami / 02 experience / 03 selected systems / 04 about / 05 contact`. Per-row 1px hairline rule (24px default → 50% hover → 100% active); active row also shifts number and label to gold. Active row carries `aria-current="location"`.
- `MobileTopNav` is a horizontal section nav rendered inside the same sticky header on Home below the `md` breakpoint (`< 960px`). Labels: `whoami · experience · systems · about · contact`. Active item: gold colour + 2px gold underline. 44px minimum tap target. Auto-scrolls the active item into view.
- `ScrollIndicator` is a global decorative right-edge progress indicator: 1px gold fill plus a 7px gold dot, fixed `top 96 / right 24 / bottom 32`, `z-index 60`, `pointer-events: none`, `aria-hidden`. Mounted in `AppShell`. Desktop only (≥ 960px); mobile/tablet keep the native scrollbar. JS adds `html.has-custom-scroll` to hide the native bar on desktop only — without JS the native bar remains.
- No nav surface contains a `home` item; the framed-G mark is the only home affordance. Scroll-spy writes hashes via `history.replaceState` only.
- Footer is minimal: copyright and version or location/status line. No sitemap, badges, or social icon rail.
- PageContainer owns page width and padding. Do not duplicate page chrome inside sections.

## Content Components

- SectionHeader always includes a mono eyebrow and an editorial title.
- CommandHero centers the introduction in one column below 840px. At 840px and up, the introduction sits beside the technology carousel.
- The carousel uses one desktop-only image and cycles through Python, Java, CI/CD and AWS every 2.2 seconds. Keep the captions in the home content and provide pause, resume, previous, next and direct selection controls.
- ExperienceRecord is a timeline/list record. It is the main proof layer.
- TechnicalWorkCard or row is supporting evidence. It must not dominate corporate experience.
- WindowCard is rare, at most once per page, and must not look like a desktop window.
- SystemTag is metadata only. It is not a badge system for hype.

## Accessibility

- Use native HTML first.
- One `h1` per page.
- Use landmark elements: `header`, `nav`, `main`, `footer`.
- Use `aria-current="page"` for active nav links.
- Use `role="dialog"` and `aria-modal="true"` only for the open mobile drawer.
- All tap targets on touch viewports must be at least 44px by 44px.
- DOM order must match reading order.
- `--mono-text-low` is decorative only; do not use it for essential readable text.

## Motion

- No load animations.
- No scroll reveals.
- No page transitions.
- No typing effects.
- No parallax.
- Menu open/close uses the slow token, 240ms.
- Hover and focus behavior uses tokenized transitions only.
- Pause carousel rotation offscreen and in background tabs. Start paused and skip slide transitions when reduced motion is requested.

## Implementation Notes

- Do not hardcode strings, dates, or arrays inside visual components.
- Do not add components unless a pattern repeats or carries real behavior.
- Do not wrap simple padding in needless components.
- Do not use icons as decoration. Use only assets and glyph behavior specified by this contract.

## Canonical Component Props

Use these interfaces as the implementation target unless the codebase already has equivalent stricter types:

```ts
type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  lede?: string;
  display?: boolean;
  as?: "h1" | "h2";
};

type CommandLinkProps = {
  href: string;
  children: React.ReactNode;
  external?: boolean;
};

type SystemTagProps = {
  variant?: "default" | "context" | "status";
  children: string;
};
```

Status values for technical work are limited to `portfolio-ready`, `public-template`, `stable`, `public-repository`, `exploration`, and `archived`.

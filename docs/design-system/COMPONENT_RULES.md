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

- Header is a horizontal strip, not a floating pill or capsule.
- The v1.1.1 Header and navigation model are accepted for the initial implementation. Keep nav items, labels, and active-state logic centralized.
- Navigation Model Patch v1.2 is future backlog only; do not redesign navigation during the v1.1.1 refactor.
- Mobile navigation may use a drawer, but it must close on Escape and backdrop click.
- Footer is minimal: copyright and version or location/status line. No sitemap, badges, or social icon rail.
- PageContainer owns page width and padding. Do not duplicate page chrome inside sections.

## Content Components

- SectionHeader always includes a mono eyebrow and an editorial title.
- CommandHero uses sidebar plus prose on desktop and a single column on mobile.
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

# Token Reference

**Version:** 1.1.1  
**Status:** Canonical committed token reference for the Mono256 refactor

Use this file to implement `src/styles/tokens.css` and the Tailwind theme mapping. After implementation begins, `src/styles/*` becomes the runtime source of truth, but it must preserve these values unless this contract is explicitly revised.

## CSS Custom Properties

```css
:root {
  --mono-prussian-900: #0c1a33;
  --mono-prussian-850: #0e1d38;
  --mono-prussian-800: #0f1f3c;
  --mono-prussian-700: #10223d;
  --mono-prussian-600: #142949;
  --mono-prussian-500: #1e3257;
  --mono-prussian-400: #182a4a;
  --mono-prussian-300: #142543;

  --mono-bone-100: #f2eedf;
  --mono-bone-300: #c8c4b5;
  --mono-bone-500: #7e8aa0;
  --mono-bone-700: #4a5a75;

  --mono-gold-500: #e8c97a;
  --mono-gold-line: rgba(232, 201, 122, 0.36);
  --mono-gold-dim: rgba(232, 201, 122, 0.14);

  --mono-ok-500: #94b97a;
  --mono-warn-500: #e8c97a;
  --mono-err-500: #d08a7c;

  --mono-bg: var(--mono-prussian-900);
  --mono-bg-soft: var(--mono-prussian-800);
  --mono-surface: var(--mono-prussian-700);
  --mono-surface-raised: var(--mono-prussian-600);
  --mono-surface-low: var(--mono-prussian-850);

  --mono-line: var(--mono-prussian-500);
  --mono-line-soft: var(--mono-prussian-400);
  --mono-line-faint: var(--mono-prussian-300);

  --mono-text: var(--mono-bone-100);
  --mono-text-soft: var(--mono-bone-300);
  --mono-text-muted: var(--mono-bone-500);
  --mono-text-low: var(--mono-bone-700);

  --mono-gold: var(--mono-gold-500);
  --mono-gold-edge: var(--mono-gold-line);
  --mono-gold-wash: var(--mono-gold-dim);

  --mono-ok: var(--mono-ok-500);
  --mono-warn: var(--mono-warn-500);
  --mono-err: var(--mono-err-500);
  --mono-focus: var(--mono-gold-500);

  --mono-font-sans:
    "Geist", -apple-system, BlinkMacSystemFont, "Helvetica Neue", system-ui,
    sans-serif;
  --mono-font-mono:
    "Geist Mono", ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono",
    monospace;
  --mono-font-serif: "Fraunces", "Times New Roman", Georgia, serif;

  --mono-fs-11: 11px;
  --mono-fs-12: 12px;
  --mono-fs-13: 13px;
  --mono-fs-14: 14px;
  --mono-fs-15: 15px;
  --mono-fs-16: 16px;
  --mono-fs-18: 18px;
  --mono-fs-22: 22px;
  --mono-fs-28: 28px;
  --mono-fs-36: 36px;
  --mono-fs-48: 48px;
  --mono-fs-64: 64px;

  --mono-lh-tight: 1.05;
  --mono-lh-display: 1.1;
  --mono-lh-snug: 1.3;
  --mono-lh-normal: 1.55;
  --mono-lh-relaxed: 1.65;
  --mono-lh-loose: 1.7;

  --mono-tr-tight: -0.025em;
  --mono-tr-snug: -0.015em;
  --mono-tr-normal: 0;
  --mono-tr-mono: 0.02em;
  --mono-tr-eyebrow: 0.06em;
  --mono-tr-cap: 0.12em;

  --mono-s-1: 4px;
  --mono-s-2: 8px;
  --mono-s-3: 12px;
  --mono-s-4: 16px;
  --mono-s-5: 24px;
  --mono-s-6: 32px;
  --mono-s-7: 48px;
  --mono-s-8: 64px;
  --mono-s-9: 96px;
  --mono-s-10: 128px;

  --mono-w-prose: 640px;
  --mono-w-default: 720px;
  --mono-w-wide: 960px;
  --mono-w-max: 1120px;
  --mono-w-sidebar: 320px;

  --mono-bp-sm: 600px;
  --mono-bp-md: 768px;
  --mono-bp-lg: 960px;
  --mono-bp-xl: 1120px;
  --mono-bp-2xl: 1440px;

  --mono-r-1: 2px;
  --mono-r-2: 4px;
  --mono-r-none: 0;

  --mono-bw-hair: 1px;
  --mono-bw-edge: 2px;

  --mono-shadow-none: none;
  --mono-shadow-soft: 0 8px 32px rgba(0, 0, 0, 0.32);
  --mono-shadow-panel:
    0 1px 0 rgba(255, 255, 255, 0.02) inset, 0 16px 56px rgba(0, 0, 0, 0.4);

  --mono-d-fast: 120ms;
  --mono-d-base: 180ms;
  --mono-d-slow: 240ms;
  --mono-ease: cubic-bezier(0.2, 0, 0, 1);

  --mono-z-base: 0;
  --mono-z-raised: 10;
  --mono-z-nav: 50;
  --mono-z-overlay: 100;
  --mono-z-modal: 200;
  --mono-z-toast: 300;
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --mono-d-fast: 0.01ms;
    --mono-d-base: 0.01ms;
    --mono-d-slow: 0.01ms;
  }
}
```

## Tailwind v4 Theme Mapping

Use CSS-first `@theme inline` when Tailwind v4 is available.

```css
@theme inline {
  --color-bg: var(--mono-bg);
  --color-bg-soft: var(--mono-bg-soft);
  --color-surface: var(--mono-surface);
  --color-surface-raised: var(--mono-surface-raised);
  --color-surface-low: var(--mono-surface-low);
  --color-line: var(--mono-line);
  --color-line-soft: var(--mono-line-soft);
  --color-line-faint: var(--mono-line-faint);
  --color-ink: var(--mono-text);
  --color-ink-soft: var(--mono-text-soft);
  --color-ink-muted: var(--mono-text-muted);
  --color-ink-low: var(--mono-text-low);
  --color-gold: var(--mono-gold);
  --color-gold-edge: var(--mono-gold-edge);
  --color-gold-wash: var(--mono-gold-wash);
  --color-ok: var(--mono-ok);
  --color-warn: var(--mono-warn);
  --color-err: var(--mono-err);
  --color-focus: var(--mono-focus);

  --font-sans: var(--mono-font-sans);
  --font-mono: var(--mono-font-mono);
  --font-serif: var(--mono-font-serif);

  --text-11: var(--mono-fs-11);
  --text-12: var(--mono-fs-12);
  --text-13: var(--mono-fs-13);
  --text-14: var(--mono-fs-14);
  --text-15: var(--mono-fs-15);
  --text-16: var(--mono-fs-16);
  --text-18: var(--mono-fs-18);
  --text-22: var(--mono-fs-22);
  --text-28: var(--mono-fs-28);
  --text-36: var(--mono-fs-36);
  --text-48: var(--mono-fs-48);
  --text-64: var(--mono-fs-64);

  --tracking-tight: -0.025em;
  --tracking-snug: -0.015em;
  --tracking-mono: 0.02em;
  --tracking-eyebrow: 0.06em;
  --tracking-cap: 0.12em;

  --spacing-1: var(--mono-s-1);
  --spacing-2: var(--mono-s-2);
  --spacing-3: var(--mono-s-3);
  --spacing-4: var(--mono-s-4);
  --spacing-5: var(--mono-s-5);
  --spacing-6: var(--mono-s-6);
  --spacing-7: var(--mono-s-7);
  --spacing-8: var(--mono-s-8);
  --spacing-9: var(--mono-s-9);
  --spacing-10: var(--mono-s-10);

  --container-prose: var(--mono-w-prose);
  --container-default: var(--mono-w-default);
  --container-wide: var(--mono-w-wide);
  --container-page: var(--mono-w-max);

  --radius-none: 0;
  --radius-1: 2px;
  --radius-2: 4px;

  --duration-fast: var(--mono-d-fast);
  --duration-base: var(--mono-d-base);
  --duration-slow: var(--mono-d-slow);
  --ease-mono: var(--mono-ease);
}
```

## Navigation 1.2.2 Tokens

These tokens layer on top of the v1.1.1 surface for the active navigation contract. They live in `src/styles/tokens.css`; the supporting rules live in `src/app/globals.css`.

| Token / Class                      | Value / Behavior                                                                                                               |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `--scroll-progress`                | `0..1` ratio of `window.scrollY / (scrollHeight − innerHeight)`, written by the `useScrollProgress` hook on every scroll.      |
| `--mono-nav-desktop-min`           | `960px`. Breakpoint above which `ScrollSpyIndex` and `ScrollIndicator` are shown and `MobileTopNav` is hidden.                 |
| `--mono-section-scroll-mt-desktop` | `96px`. `scroll-margin-top` for `section[id]` at desktop viewports — clears the sticky header.                                 |
| `--mono-section-scroll-mt-mobile`  | `120px`. `scroll-margin-top` for `section[id]` below 960 — clears the sticky header plus the mobile top nav.                   |
| `--mono-z-scroll-indicator`        | `60`. Z-index for the global desktop `ScrollIndicator`. Above content, below modals (`200`).                                   |
| `html.has-custom-scroll`           | JS opt-in class added by `useScrollProgress` on mount, removed on unmount. Hides the native scrollbar on desktop only.         |
| `.scroll-indicator`                | Fixed right-edge container: `top 96 / right 24 / bottom 32 / width 1px`, `pointer-events: none`, `aria-hidden="true"`.         |
| `.scroll-indicator__track`         | 1px track painted with `--mono-line-soft`.                                                                                     |
| `.scroll-indicator__fill`          | 1px gold fill, height `calc(var(--scroll-progress) * 100%)`. No transition — scroll itself drives the animation.               |
| `.scroll-indicator__dot`           | 7px gold disc with a 3px `rgba(232, 201, 122, 0.16)` halo; `top: calc(var(--scroll-progress) * 100%)`.                         |
| `.idx-wrap`                        | Sticky at `top: 88px` with `align-self: start`. Required recipe; do **not** put `align-items: start` on `.home-grid`.          |
| `.idx-row .idx-row__rule`          | 1px hairline. Width: `24px` default, `50%` hover, `100%` active. Color: `--mono-line-soft` default, `--mono-gold-edge` active. |
| `.topnav-mobile`                   | Hidden ≥ 960px; horizontal flex with 20px gap below 960. Active item: gold colour + 2px gold underline. 44px tap target.       |

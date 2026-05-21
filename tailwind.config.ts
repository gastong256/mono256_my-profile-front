import type { Config } from "tailwindcss";

/**
 * Mono256 v1.1.1 Tailwind v3 theme.
 *
 * Two utility surfaces coexist for the duration of the refactor:
 *
 * 1. Mono256 semantic utilities — preferred for all new work
 *    (`bg-bg`, `bg-surface`, `text-ink`, `text-gold`, `border-line`,
 *    `max-w-page`, `text-36`, `font-serif`, etc.). These read tokens
 *    directly from `src/styles/tokens.css` and stay stable across a
 *    future Tailwind v3 → v4 migration.
 *
 * 2. Legacy aliases (`bg-background`, `text-foreground`, `bg-brand`,
 *    `border-border`, `text-primary`, …). These remain wired through
 *    `hsl(var(--color-*) / <alpha-value>)` so existing components keep
 *    rendering. Their HSL values now point at the deep-prussian / bone
 *    / restrained-gold palette, so the visual direction lands without
 *    rewriting every consumer.
 *
 * Do not introduce new utilities that fight the system
 * (rounded-full, shadow-lg, neon colors, default blues). Reach for
 * Mono256 utilities instead.
 */
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // ---------------- Mono256 v1.1.1 semantic palette ----------------
        bg: "var(--mono-bg)",
        "bg-soft": "var(--mono-bg-soft)",
        "surface-raised": "var(--mono-surface-raised)",
        "surface-low": "var(--mono-surface-low)",
        line: {
          DEFAULT: "var(--mono-line)",
          soft: "var(--mono-line-soft)",
          faint: "var(--mono-line-faint)",
        },
        ink: {
          DEFAULT: "var(--mono-text)",
          soft: "var(--mono-text-soft)",
          muted: "var(--mono-text-muted)",
          low: "var(--mono-text-low)",
        },
        gold: {
          DEFAULT: "var(--mono-gold)",
          edge: "var(--mono-gold-edge)",
          wash: "var(--mono-gold-wash)",
        },
        ok: "var(--mono-ok)",
        warn: "var(--mono-warn)",
        err: "var(--mono-err)",
        focus: {
          DEFAULT: "hsl(var(--color-focus-ring) / <alpha-value>)",
        },

        // Primitive scales — for one-off needs only; prefer semantic.
        prussian: {
          900: "#0C1A33",
          850: "#0E1D38",
          800: "#0F1F3C",
          700: "#10223D",
          600: "#142949",
          500: "#1E3257",
          400: "#182A4A",
          300: "#142543",
        },
        bone: {
          100: "#F2EEDF",
          300: "#C8C4B5",
          500: "#7E8AA0",
          700: "#4A5A75",
        },

        // ---------------- Legacy aliases (kept compatible) ---------------
        background: "hsl(var(--color-bg) / <alpha-value>)",
        foreground: "hsl(var(--color-fg) / <alpha-value>)",
        primary: {
          DEFAULT: "hsl(var(--color-primary) / <alpha-value>)",
          hover: "hsl(var(--color-primary-hover) / <alpha-value>)",
          active: "hsl(var(--color-primary-active) / <alpha-value>)",
          foreground: "hsl(var(--color-primary-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "hsl(var(--color-accent) / <alpha-value>)",
          subtle: "hsl(var(--color-accent-subtle) / <alpha-value>)",
          hover: "hsl(var(--color-accent-hover) / <alpha-value>)",
        },
        selected: "hsl(var(--color-selected) / <alpha-value>)",
        text: {
          primary: "hsl(var(--color-text-primary) / <alpha-value>)",
          secondary: "hsl(var(--color-text-secondary) / <alpha-value>)",
        },
        interactive: {
          border: "hsl(var(--color-interactive-border) / <alpha-value>)",
          subtle: "hsl(var(--color-interactive-subtle) / <alpha-value>)",
        },
        nav: {
          hover: "hsl(var(--color-nav-hover-bg) / <alpha-value>)",
          active: "hsl(var(--color-nav-active-bg) / <alpha-value>)",
        },
        cta: {
          DEFAULT: "hsl(var(--color-cta-bg) / <alpha-value>)",
          foreground: "hsl(var(--color-cta-foreground) / <alpha-value>)",
        },
        brand: {
          DEFAULT: "hsl(var(--color-brand) / <alpha-value>)",
          foreground: "hsl(var(--color-brand-foreground) / <alpha-value>)",
          hover: "hsl(var(--color-primary-hover) / <alpha-value>)",
          active: "hsl(var(--color-primary-active) / <alpha-value>)",
        },
        surface: {
          DEFAULT: "hsl(var(--color-surface) / <alpha-value>)",
          elevated: "hsl(var(--color-surface-elevated) / <alpha-value>)",
          selected: "hsl(var(--color-surface-selected) / <alpha-value>)",
        },
        border: {
          DEFAULT: "hsl(var(--color-border) / <alpha-value>)",
          interactive: "hsl(var(--color-interactive-border) / <alpha-value>)",
        },
        muted: "hsl(var(--color-muted) / <alpha-value>)",
        success: {
          DEFAULT: "hsl(var(--color-success) / <alpha-value>)",
          subtle: "hsl(var(--color-success-subtle) / <alpha-value>)",
        },
      },

      fontFamily: {
        sans: [
          "var(--font-geist)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Helvetica Neue",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "var(--font-geist-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "monospace",
        ],
        serif: ["var(--font-fraunces)", "Times New Roman", "Georgia", "serif"],
      },

      fontSize: {
        "11": ["11px", { lineHeight: "1.45" }],
        "12": ["12px", { lineHeight: "1.5" }],
        "13": ["13px", { lineHeight: "1.55" }],
        "14": ["14px", { lineHeight: "1.55" }],
        "15": ["15px", { lineHeight: "1.6" }],
        "16": ["16px", { lineHeight: "1.65" }],
        "18": ["18px", { lineHeight: "1.6" }],
        "22": ["22px", { lineHeight: "1.35" }],
        "28": ["28px", { lineHeight: "1.2" }],
        "36": ["36px", { lineHeight: "1.15" }],
        "48": ["48px", { lineHeight: "1.05" }],
        "64": ["64px", { lineHeight: "1.05" }],
      },

      letterSpacing: {
        tight: "-0.025em",
        snug: "-0.015em",
        mono: "0.02em",
        eyebrow: "0.06em",
        cap: "0.12em",
      },

      maxWidth: {
        prose: "640px",
        default: "720px",
        wide: "960px",
        page: "1120px",
      },

      borderRadius: {
        // Mono256 hard limit: 4px. Legacy aliases below collapse to the
        // same scale so existing `rounded-lg` / `rounded-md` calls do
        // not introduce out-of-system curvature.
        "1": "2px",
        "2": "4px",
        none: "0",
        lg: "var(--radius-lg)",
        md: "var(--radius-md)",
        sm: "var(--radius-sm)",
      },

      borderWidth: {
        hair: "1px",
        edge: "2px",
      },

      boxShadow: {
        soft: "0 8px 32px rgba(0, 0, 0, 0.32)",
        panel:
          "0 1px 0 rgba(255,255,255,0.02) inset, 0 16px 56px rgba(0, 0, 0, 0.4)",
        card: "0 8px 32px rgba(0, 0, 0, 0.32)",
      },

      transitionDuration: {
        fast: "120ms",
        base: "180ms",
        slow: "240ms",
      },
      transitionTimingFunction: {
        ease: "cubic-bezier(.2, 0, 0, 1)",
      },

      zIndex: {
        base: "0",
        raised: "10",
        nav: "50",
        overlay: "100",
        modal: "200",
        toast: "300",
      },
    },
  },
  plugins: [],
};

export default config;

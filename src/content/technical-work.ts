export type TechnicalWorkStatus =
  | "portfolio-ready"
  | "public-template"
  | "stable"
  | "public-repository"
  | "exploration"
  | "reliability-focused"
  | "production-oriented"
  | "domain-driven"
  | "archived";

export type TechnicalWorkLinks = {
  repo?: string;
  demo?: string;
  docs?: string;
};

export type TechnicalWorkEntry = {
  index: string;
  slug: string;
  name: string;
  oneLiner: string;
  type: string;
  status: TechnicalWorkStatus;
  core: string;
  description?: string;
  stack?: string[];
  category?: string;
  problem?: string;
  solution?: string;
  seniorSignal?: string;
  links?: TechnicalWorkLinks;
  doNotSay?: string[];
  href?: string;
  featured?: boolean;
};

export const technicalWorkContent = {
  __contentVersion: "1.2.0",

  page: {
    eyebrow: "~/projects",
    title: "Selected systems",
    lede: "A small set of systems chosen to show direction, not volume. Technical evidence — not employment history.",
  },

  entries: [
    {
      index: "01",
      slug: "llm-integration-api",
      name: "LLM Integration API",
      oneLiner:
        "A production-oriented LLM proxy with Redis caching, rate limiting, SSE streaming, circuit-breaker behavior, classifier model versioning and Prometheus metrics.",
      type: "backend · ai",
      status: "portfolio-ready",
      core: "LLM access treated as a production dependency, not a demo call.",
      description:
        "A backend service that sits between applications and LLM providers, adding the operational layer those calls usually lack: caching, rate limiting, streaming, failure isolation and observability.",
      stack: ["Python", "FastAPI", "Redis", "SSE", "Prometheus", "Docker"],
      category: "backend",
      problem:
        "Direct LLM calls from applications lack operational control — no caching, no rate limiting, no failure isolation and no visibility into cost or latency.",
      solution:
        "A proxy API with Redis caching, per-client rate limiting, SSE streaming, circuit-breaker behavior on provider failures, classifier model versioning and Prometheus metrics for latency and usage.",
      seniorSignal:
        "Designs for the failure and cost modes of an external dependency before the happy path — the difference between a demo and something operable.",
      links: {
        repo: "https://github.com/gastong256/llm-integration-api",
      },
      doNotSay: [
        "Not claimed as running in production at scale.",
        "No real throughput, latency or cost figures are asserted.",
      ],
      featured: true,
    },
    {
      index: "02",
      slug: "fastapi-base-template",
      name: "FastAPI Base Template",
      oneLiner:
        "Production-oriented FastAPI template with structured logging, request tracing, PostgreSQL/Alembic, JWT scaffolding, rate limiting, security headers, Docker and CI/CD.",
      type: "template · backend",
      status: "public-template",
      core: "A repeatable backend baseline with operational defaults built in.",
      description:
        "A reusable FastAPI starting point that ships the operational concerns most services need on day one, so new backends start from a consistent, observable baseline.",
      stack: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Alembic",
        "JWT",
        "Docker",
        "CI/CD",
      ],
      category: "template",
      problem:
        "New backend services repeatedly re-implement logging, tracing, migrations, auth scaffolding and CI — inconsistently and under time pressure.",
      solution:
        "A template with structured logging, request tracing, PostgreSQL + Alembic migrations, JWT scaffolding, rate limiting, security headers, Docker and a CI/CD pipeline as defaults.",
      seniorSignal:
        "Encodes a golden-path baseline so teams inherit good defaults instead of rediscovering them per service.",
      links: {
        repo: "https://github.com/gastong256/fastapi-base-template",
      },
      doNotSay: ["A starting baseline, not a framework or a finished product."],
      featured: true,
    },
    {
      index: "03",
      slug: "django-drf-base-template",
      name: "Django DRF Base Template",
      oneLiner:
        "A reproducible Django starter for internal services with the same operational defaults.",
      type: "template · backend",
      status: "public-template",
      core: "The same operational baseline, expressed in the Django/DRF stack.",
      description:
        "A Django REST Framework starting point that mirrors the FastAPI template's operational defaults so internal services stay consistent regardless of the chosen stack.",
      stack: ["Python", "Django", "DRF", "PostgreSQL", "Docker", "CI/CD"],
      category: "template",
      problem:
        "Teams split across FastAPI and Django end up with divergent operational baselines and inconsistent service ergonomics.",
      solution:
        "A Django/DRF starter carrying the same defaults — structured config, migrations, containerization and CI — so the operational baseline is stack-agnostic.",
      seniorSignal:
        "Treats consistency across stacks as a platform concern, not a per-team preference.",
      links: {
        repo: "https://github.com/gastong256/django-drf-base-template",
      },
      doNotSay: ["A starting baseline, not a framework or a finished product."],
      featured: true,
    },
    {
      index: "04",
      slug: "asienta-sic",
      name: "ASIENTA / SIC System",
      oneLiner:
        "A product system explored end-to-end — domain modeling, API surface and internal tooling. Demo / exploration, not validated as production deployment.",
      type: "product · exploration",
      status: "exploration",
      core: "End-to-end product thinking — domain, API and internal tooling.",
      description:
        "An exploration of a product system across its full surface: domain modeling, an API layer and internal tooling, used to reason about a complete system rather than an isolated feature.",
      stack: ["Python", "FastAPI", "PostgreSQL", "React", "Docker"],
      category: "product",
      problem:
        "Understanding a product domain requires reasoning across data model, API and operator tooling together, not as disconnected parts.",
      solution:
        "An end-to-end exploration covering domain modeling, the API surface and internal tooling, kept explicitly as a demo/exploration.",
      seniorSignal:
        "Reasons about a whole system — domain, interface and operations — while being honest about its maturity.",
      doNotSay: [
        "Exploration only — not validated as a production deployment.",
        "No users, uptime or business metrics are claimed.",
      ],
    },
    {
      index: "05",
      slug: "mono256-my-profile",
      name: "mono256_my-profile",
      oneLiner:
        "A personal web system — this site — with its own design system, content model and Next.js implementation.",
      type: "editorial · system",
      status: "stable",
      core: "A content-driven web system with its own design language.",
      description:
        "This site: a Next.js App Router application built as a small system — a tokenized design language, a typed content model and claims-safe copy — rather than a one-off page.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
      category: "system",
      problem:
        "A personal site is usually a throwaway page that drifts from any consistent design or content discipline.",
      solution:
        "A Next.js App Router build with a tokenized design system, a typed `src/content` model as the single source of truth, and a documented route/claims contract.",
      seniorSignal:
        "Applies systems discipline — tokens, typed content, contracts — to a small surface where most people would not bother.",
      links: {
        repo: "https://github.com/gastong256/mono256_my-profile-front",
      },
      doNotSay: ["A professional personal site, not a product or a generator."],
    },
  ] satisfies TechnicalWorkEntry[],

  footerNote: "Code at github.com/gastong256.",

  meta: {
    title: "Projects — Gastón Gonzalez",
    description:
      "Selected systems demonstrating backend, platform and automation engineering direction.",
  },
} as const;

export function getTechnicalWorkEntryBySlug(
  slug: string
): TechnicalWorkEntry | undefined {
  return technicalWorkContent.entries.find((entry) => entry.slug === slug);
}

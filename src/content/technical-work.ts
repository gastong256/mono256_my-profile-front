export type TechnicalWorkStatus =
  | "portfolio-ready"
  | "public-template"
  | "stable"
  | "public-repository"
  | "exploration"
  | "archived";

export type TechnicalWorkEntry = {
  index: string;
  name: string;
  oneLiner: string;
  type: string;
  status: TechnicalWorkStatus;
  href?: string;
  featured?: boolean;
};

export const technicalWorkContent = {
  __contentVersion: "1.1.1",

  page: {
    eyebrow: "~/technical-work",
    title: "Selected systems",
    lede: "A small set of systems chosen to show direction, not volume.",
  },

  entries: [
    {
      index: "01",
      name: "LLM Integration API",
      oneLiner:
        "A production-oriented LLM proxy with Redis caching, rate limiting, SSE streaming, circuit-breaker behavior, classifier model versioning and Prometheus metrics.",
      type: "backend · ai",
      status: "portfolio-ready",
      featured: true,
    },
    {
      index: "02",
      name: "FastAPI Base Template",
      oneLiner:
        "Production-oriented FastAPI template with structured logging, request tracing, PostgreSQL/Alembic, JWT scaffolding, rate limiting, security headers, Docker and CI/CD.",
      type: "public-template",
      status: "public-template",
      featured: true,
    },
    {
      index: "03",
      name: "Django DRF Base Template",
      oneLiner:
        "A reproducible Django starter for internal services with the same operational defaults.",
      type: "public-template",
      status: "public-template",
      featured: true,
    },
    {
      index: "04",
      name: "ASIENTA / SIC System",
      oneLiner:
        "A product system explored end-to-end — domain modeling, API surface and internal tooling. Demo / exploration, not validated as production deployment.",
      type: "product",
      status: "exploration",
    },
    {
      index: "05",
      name: "mono256_my-profile",
      oneLiner:
        "A personal web system — this site — with its own design system, content model and Next.js implementation.",
      type: "editorial · system",
      status: "stable",
    },
  ] satisfies TechnicalWorkEntry[],

  footerNote: "Code at github.com/gastong256.",

  meta: {
    title: "Technical work — Gastón Gonzalez",
    description:
      "Selected systems demonstrating backend, platform and automation engineering direction.",
  },
} as const;

export const homeContent = {
  __contentVersion: "1.2.2",

  hero: {
    eyebrow: "~/whoami",
    name: "Gastón Germán Gonzalez",
    nameItalicTail: undefined,
    role: ["Software Engineer"],
    prompt: "$ cat ./about.md",
    paragraphs: [
      "Backend systems, automation workflows and release governance for production environments — across SaaS platforms and critical banking infrastructure.",
      "Focused on CI/CD, deployment traceability, observability, ITSM workflows and systems that remain operable after delivery.",
      "Extending that foundation toward Platform and AI Platform engineering through reliable service boundaries, automation and production-grade integration.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "AWS",
      "Docker",
      "Terraform",
      "Kubernetes",
      "CI/CD & GitOps",
      "Observability",
      "Release Governance",
    ],
    ctas: [
      { label: "read experience", href: "#experience" },
      { label: "selected systems", href: "#selected-systems" },
      { label: "read full about", href: "/about" },
      { label: "get in touch", href: "#contact" },
    ],
  },

  contextStrip: {
    key: "recent focus",
    value:
      "Backend automation · banking infrastructure · production-oriented delivery",
  },

  experiencePreview: {
    eyebrow: "~/experience.log",
    title: "Selected experience",
    lede: "Corporate roles behind backend automation, release governance and production systems work. Full timeline on the experience page.",
    records: [
      {
        period: "Feb 2023 — Mar 2026",
        company: "Santander Tecnología Argentina",
        role: "Senior Software Engineer",
        context: "DevNetOps · banking infrastructure automation",
      },
      {
        period: "Mar 2021 — Jan 2023",
        company: "Whale & Jaguar",
        role: "Release Manager · Backend Engineer",
        context: "CI/CD & SaaS release governance",
      },
      {
        period: "Jan 2019 — Jan 2021",
        company: "Instituto Provincial de la Administración Pública",
        role: "Systems Analyst",
        context: "institutional platforms · SQL/reporting automation",
      },
    ],
    moreHref: "/experience",
    moreLabel: "view all experience",
  },

  technicalWorkPreview: {
    eyebrow: "~/technical-work",
    title: "Selected systems",
    lede: "A small set of systems chosen to show technical direction, not repository volume.",
    entries: [
      {
        index: "01",
        slug: "llm-integration-api",
        href: "/technical-work",
        name: "LLM Integration API",
        oneLiner:
          "Production-minded LLM proxy focused on reliability around AI integrations: Redis caching, rate limiting, circuit-breaker behavior, SSE streaming and Prometheus metrics.",
        type: "backend · ai-platform",
        status: "reliability-focused",
        core: "Operational reliability around AI-enabled backend integrations.",
      },
      {
        index: "02",
        slug: "backend-golden-paths",
        href: "/technical-work",
        name: "Backend Golden Paths",
        oneLiner:
          "Reusable FastAPI and Django REST templates for starting backend services with structured logging, request tracing, migrations, auth scaffolding, Docker and CI/CD.",
        type: "templates · backend",
        status: "production-oriented",
        core: "Backend standardization through repeatable service baselines.",
      },
      {
        index: "03",
        slug: "asienta-sic",
        href: "/technical-work",
        name: "ASIENTA / SIC System",
        oneLiner:
          "Educational accounting system with Django REST, React/Vite, role-based workflows, demo mode, tests and zero-cost ops automation.",
        type: "product-system · backend",
        status: "domain-driven",
        core: "Domain modeling and ops automation in a demo product system.",
      },
    ],
    moreHref: "/projects",
    moreLabel: "view all technical work",
  },

  contactCta: {
    line: "Working on production systems.",
    label: "get in touch · hello@gastong256.dev",
    href: "mailto:hello@gastong256.dev",
  },

  meta: {
    title: "Gastón Gonzalez — Senior Software Engineer",
    description:
      "Senior software engineer focused on backend systems, automation and DevOps. Seven years across SaaS and critical banking infrastructure.",
  },
} as const;

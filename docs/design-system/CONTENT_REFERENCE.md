# Content Reference

**Version:** 1.1.1  
**Status:** Canonical committed content reference for implementation

This file defines the published copy baseline. During implementation, copy should move into typed files under `src/content/*`; once moved, those files become the implementation source of truth and must preserve this content unless the contract is revised.

## Contact

```ts
export const contactContent = {
  __contentVersion: "1.1.1",
  page: {
    eyebrow: "~/contact",
    title: "Contact",
    lede: "Direct links. No form. The fastest route is email.",
  },
  channels: {
    email: "hello@gastong256.dev",
    github: "https://github.com/gastong256",
    linkedin: "https://www.linkedin.com/in/gastongonzalez256",
  },
  details: {
    location: "Argentina · Remote",
    availability: "Open to senior & consulting roles",
  },
  closingNote: "Open to senior & consulting roles. Argentina · remote.",
  meta: {
    title: "Contact — Gastón Gonzalez",
    description:
      "Direct contact: email, GitHub, LinkedIn. Open to senior & consulting roles.",
  },
} as const;
```

## Home

```ts
export const homeContent = {
  __contentVersion: "1.1.1",
  hero: {
    eyebrow: "~/whoami",
    name: "Gastón Gonzalez",
    role: [
      "Senior Software Engineer",
      "Backend · Automation · DevOps",
      "Argentina · Remote",
    ],
    prompt: "$ cat ./about.md",
    paragraphs: [
      "I build backend services, automation workflows and integration layers that operate in real environments — across **SaaS products** and **critical banking infrastructure**.",
      "Seven years of work shaped by the parts of engineering that don't make it into demos: observability, predictable delivery, and systems that someone else can operate after I'm gone.",
      "Direction now leans toward **Platform & AI-Platform** engineering as a natural extension of backend and DevOps work, not a pivot away from it.",
    ],
    ctas: [
      { label: "read experience", href: "/experience" },
      { label: "selected systems", href: "/technical-work" },
      { label: "get in touch", href: "/contact" },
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
    lede: "The two most recent roles. See the full list for the rest.",
    moreHref: "/experience",
    moreLabel: "view all experience",
  },
  technicalWorkPreview: {
    eyebrow: "~/technical-work",
    title: "Selected systems",
    lede: "A small set of systems chosen to show direction, not volume.",
    moreHref: "/technical-work",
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
```

## Experience

```ts
export const experienceContent = {
  __contentVersion: "1.1.1",
  page: {
    eyebrow: "~/experience.log",
    title: "Experience",
    lede: "Seven years across SaaS products, internal platforms and critical banking infrastructure. Engineering roles where reliability, automation and clean handoff to operations are the work — not a side concern.",
  },
  records: [
    {
      period: "Feb 2023 — Mar 2026",
      isMostRecent: true,
      company: "Santander Tecnología Argentina",
      role: "Senior Software Engineer",
      context: "banking networking infrastructure",
      body: [
        "Built and maintained backend services and automation workflows supporting critical banking networking infrastructure operations.",
        "Integrated internal systems, infrastructure data sources and operational workflows to improve traceability and reduce manual coordination.",
        "Worked on DevOps-oriented delivery practices, CI/CD workflows, observability signals and production support for internal systems.",
        "Supported internal platform interfaces and operational portals connecting engineering teams with backend automation capabilities.",
        "Contributed to maintainable service patterns, reusable templates and delivery consistency across the backend automation work.",
      ],
      stack: [
        "Python",
        "FastAPI",
        "AWS",
        "CI/CD",
        "observability",
        "banking",
        "internal platforms",
        "integration",
      ],
    },
    {
      period: "Mar 2021 — Jan 2023",
      company: "Whale & Jaguar",
      role: "Release Manager · Backend Engineer",
      context: "SaaS social-listening",
      body: [
        "Built and maintained backend APIs and integrations for a SaaS social-listening platform.",
        "Worked on asynchronous processing workflows using Python, Celery, Redis and RabbitMQ.",
        "Supported CI/CD, release coordination, production troubleshooting and deployment validation.",
        "Contributed to AWS migration and platform-facing infrastructure support across backend components.",
        "Collaborated with AI / ML / NLP-backed analysis capabilities as part of product-facing backend workflows.",
      ],
      stack: [
        "Python",
        "FastAPI",
        "Celery",
        "Redis",
        "RabbitMQ",
        "AWS",
        "GitLab CI",
        "SaaS",
        "release governance",
        "NLP",
      ],
    },
    {
      period: "Jan 2019 — Jan 2021",
      company: "Instituto Provincial de la Administración Pública",
      role: "Systems Analyst",
      context: "institutional platforms",
      body: [
        "Maintained institutional web and education platforms supporting public-sector training operations.",
        "Worked on PHP / Laravel, JavaScript and MySQL-based systems for internal users.",
        "Supported database administration, reporting workflows and SQL optimization for institutional reporting.",
        "Helped automate internal operational workflows and improve reliability of institutional systems.",
      ],
      stack: [
        "PHP",
        "Laravel",
        "JavaScript",
        "MySQL",
        "DBA",
        "reporting",
        "institutional platforms",
      ],
    },
  ],
  additionalExperience: {
    eyebrow: "~/mentoring.log",
    title: "Additional experience",
    records: [
      {
        company: "Algorithmics Corrientes",
        role: "Python Mentor",
        context: "Part-time · 2026",
        body: [
          "Mentor students in Python fundamentals, programming logic and practical problem-solving through guided, hands-on programming practice.",
          "Support learning progression by translating programming concepts into practical exercises, debugging sessions and age-appropriate technical explanations.",
        ],
        stack: [
          "Python",
          "mentoring",
          "programming fundamentals",
          "debugging",
          "learning support",
        ],
      },
    ],
  },
  meta: {
    title: "Experience — Gastón Gonzalez",
    description:
      "Senior backend, release management and systems analysis roles across SaaS and banking infrastructure.",
  },
} as const;
```

## Technical Work

```ts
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
  ],
  footerNote: "Code at github.com/gastong256.",
  meta: {
    title: "Technical work — Gastón Gonzalez",
    description:
      "Selected systems demonstrating backend, platform and automation engineering direction.",
  },
} as const;
```

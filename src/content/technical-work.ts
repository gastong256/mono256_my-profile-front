import { siteContent } from "@/content/site";

export type TechnicalWorkEntry = {
  slug: string;
  name: string;
  oneLiner: string;
  featured: boolean;
  stack: readonly string[];
  sections: readonly { title: string; body: string }[];
  links: readonly { label: string; href: string }[];
};

const { github } = siteContent;

export const technicalWorkContent = {
  __contentVersion: "2.0.0",

  page: {
    eyebrow: "~/projects",
    title: "Selected systems",
    lede: "Personal projects and open-source templates, with notes on the design decisions behind each one.",
  },

  labels: {
    contact: "Get in touch",
    home: "Technical work on the homepage",
    index: "All projects",
    next: "Next project",
    stack: "Technologies",
    source: "Source code",
    github: "More on GitHub",
  },

  entries: [
    {
      slug: "llm-integration-api",
      name: "LLM Integration API",
      oneLiner:
        "A proxy that simulates model responses to test caching, rate limits and recovery from provider failures.",
      featured: true,
      stack: [
        "FastAPI",
        "Redis",
        "Prometheus",
        "Python 3.11",
        "scikit-learn",
        "Docker",
      ],
      sections: [
        {
          title: "Making failures repeatable",
          body: "I used a simulated model provider so I could trigger failures on demand. When errors persist, a circuit breaker temporarily stops calls to the provider. The demo lets you exercise that behavior without a paid API key.",
        },
        {
          title: "Controlling request volume",
          body: "The proxy uses Redis to cache responses and enforce per-client rate limits. Prometheus metrics show how long requests take and how often the proxy rejects them.",
        },
        {
          title: "Serving a versioned classifier",
          body: "The same API exposes a separate text classification endpoint at /v1/classify. It loads a scikit-learn model from a versioned registry, so the model can change independently of the route.",
        },
      ],
      links: [
        { label: "API repository", href: `${github}/llm-integration-api` },
        {
          label: "Demo script",
          href: `${github}/llm-integration-api/blob/main/scripts/demo.py`,
        },
      ],
    },
    {
      slug: "fastapi-base-template",
      name: "FastAPI Base Template",
      oneLiner:
        "A starting point for Python APIs with request tracing, database migrations and concurrency tests against PostgreSQL.",
      featured: true,
      stack: [
        "Python 3.12",
        "PostgreSQL",
        "pytest",
        "FastAPI",
        "Alembic",
        "Docker",
        "GitHub Actions",
      ],
      sections: [
        {
          title: "Starting a new service",
          body: "Each new API needs a way to log requests, authenticate clients and update its database. I bundled structured logging, JWT authentication and Alembic migrations into a reusable FastAPI project.",
        },
        {
          title: "Choosing the right database for each test",
          body: "SQLite makes the everyday test suite quick to run, but its locking behavior differs from PostgreSQL. In CI, I run the repository and concurrency tests against PostgreSQL to catch database-specific behavior.",
        },
        {
          title: "Following a request",
          body: "When an endpoint returns an unexpected response, a request ID ties the relevant log entries together. That gives a developer a way to trace the call even when several clients are active at once.",
        },
      ],
      links: [
        { label: "FastAPI template", href: `${github}/fastapi-base-template` },
      ],
    },
    {
      slug: "asienta-sic",
      name: "ASIENTA",
      oneLiner:
        "A classroom app where students practice double-entry accounting, from journal entries to financial reports.",
      featured: true,
      stack: [
        "Django REST Framework",
        "React",
        "PostgreSQL",
        "Python",
        "TypeScript",
        "Vite",
        "MSW",
      ],
      sections: [
        {
          title: "Following a transaction",
          body: "In double-entry accounting, a single purchase affects more than one account. I built ASIENTA so students can record both sides of a transaction, inspect the ledger and see how the balances change at the end of the period.",
        },
        {
          title: "Separating student and teacher workflows",
          body: "Students work through an accounting cycle for a fictional company, including closing and reopening the books. Teachers need to review that work. The Django REST API uses role-based permissions to distinguish the two workflows.",
        },
        {
          title: "Running a classroom demo",
          body: "The React client can run with simulated API responses through Mock Service Worker. This makes it possible to explore the interface without setting up the Django service and PostgreSQL first.",
        },
      ],
      links: [
        { label: "Accounting API", href: `${github}/mono256_sic-core` },
        { label: "Web client", href: `${github}/mono256_sic_web` },
        { label: "Operations scripts", href: `${github}/mono256_sic-ops` },
      ],
    },
    {
      slug: "django-drf-base-template",
      name: "Django DRF Base Template",
      oneLiner:
        "A Django REST Framework starter that carries tenant context through data access, permissions and request logs.",
      featured: false,
      stack: [
        "Django",
        "PostgreSQL",
        "Docker",
        "Python",
        "Django REST Framework",
      ],
      sections: [
        {
          title: "Keeping tenant data separate",
          body: "An authenticated user may belong to just one of several organizations in a service. The template pairs JWT authentication with tenant-aware models and permission checks to scope access to the relevant organization.",
        },
        {
          title: "Tracing a report back to a request",
          body: "If two organizations use the same endpoint and only one reports a failure, the tenant ID helps narrow the search. Structured logs keep that context with the request details.",
        },
        {
          title: "Reusing the setup",
          body: "I added a command-line setup step for new projects. It gives each service the same starting configuration, including database migrations, containers and a test suite.",
        },
      ],
      links: [
        {
          label: "Django template",
          href: `${github}/django-drf-base-template`,
        },
      ],
    },
    {
      slug: "mono256-my-profile",
      name: "Mono256",
      oneLiner:
        "The code behind this site. A single project entry supplies the homepage, the project index and a dedicated case study.",
      featured: false,
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
      sections: [
        {
          title: "Editing a project once",
          body: "A project summary appears in several places on this site. I use a typed collection to keep the title, description, links and technology list together. A flag selects which entries also appear on the homepage.",
        },
        {
          title: "Keeping links stable",
          body: "Each project has a permanent slug, independent of its display name. Next.js uses it to build the detail page, canonical URL and sitemap entry. The previous technical work URL redirects to the current index.",
        },
        {
          title: "Checking the public pages",
          body: "Route checks cover the index, every project page and the legacy redirect. Accessibility checks also verify headings and navigation, so changes to shared components can be tested across pages.",
        },
      ],
      links: [
        {
          label: "Website repository",
          href: `${github}/mono256_my-profile-front`,
        },
      ],
    },
  ] satisfies TechnicalWorkEntry[],

  meta: {
    title: `Projects — ${siteContent.name}`,
    description:
      "Personal projects by Gastón Gonzalez, including a FastAPI proxy with simulated inference, Python service templates and an accounting app for students.",
  },
} as const;

export const featuredTechnicalWork = technicalWorkContent.entries.filter(
  (entry) => entry.featured
);

export function getTechnicalWorkEntryBySlug(
  slug: string
): TechnicalWorkEntry | undefined {
  return technicalWorkContent.entries.find((entry) => entry.slug === slug);
}

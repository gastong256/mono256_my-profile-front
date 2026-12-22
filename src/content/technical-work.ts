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
  __contentVersion: "2.1.0",

  page: {
    eyebrow: "~/projects",
    title: "Selected systems",
    lede: "Five personal projects and open-source tools. Each case study links the design decisions to the code behind them.",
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
      slug: "asienta-sic",
      name: "ASIENTA",
      oneLiner:
        "A classroom accounting app that closes one period and opens the next in a single database transaction.",
      featured: true,
      stack: [
        "Django REST Framework",
        "PostgreSQL",
        "GitHub Actions",
        "Python",
        "React",
        "TypeScript",
        "Redis",
      ],
      sections: [
        {
          title: "From journal entries to a balance sheet",
          body: "Students record purchases and sales for a fictional company, trace each entry through the ledger and close the books. I used role-based permissions in the Django API so teachers can review the work.",
        },
        {
          title: "Keeping the books consistent",
          body: "A failed closing could leave students with a closed period and no opening balances for the next one. I grouped adjustments, closing entries, reopening entries and a snapshot of the balances in one PostgreSQL transaction. If any step fails, the database rolls back the entire operation.",
        },
        {
          title: "Deciding when to redeploy",
          body: "A database outage can leave Django running but unable to serve requests. My GitHub Actions workflow checks dependency readiness first. It only triggers a redeploy when the readiness endpoint stops responding and repeated liveness checks also fail. It then checks for recovery.",
        },
      ],
      links: [
        { label: "Accounting API", href: `${github}/mono256_sic-core` },
        {
          label: "Closing transaction",
          href: `${github}/mono256_sic-core/blob/main/apps/closing/services.py#L963-L1016`,
        },
        {
          label: "Recovery workflow",
          href: `${github}/mono256_sic-ops/blob/main/.github/workflows/keep-alive.yml`,
        },
        { label: "Web client", href: `${github}/mono256_sic_web` },
      ],
    },
    {
      slug: "llm-integration-api",
      name: "LLM Integration API",
      oneLiner:
        "A FastAPI proxy with a simulated LLM provider for testing rate limits, cache failures and circuit breaker recovery.",
      featured: true,
      stack: [
        "FastAPI",
        "Redis",
        "Prometheus",
        "Python",
        "scikit-learn",
        "Docker",
      ],
      sections: [
        {
          title: "Reproducing provider failures",
          body: "I built a simulated model provider so I could trigger errors on demand. After repeated failures, a circuit breaker pauses calls to the provider. Prometheus metrics help me track latency and rejected requests during each test.",
        },
        {
          title: "When to keep serving requests",
          body: "Redis handles both caching and rate limits. A failed cache lookup costs an extra call to the provider, so the proxy treats it as a cache miss. If the rate limiter cannot check a client’s quota, the API returns HTTP 503 before calling the provider.",
        },
        {
          title: "Serving a versioned classifier",
          body: "For sentiment analysis, I added a separate endpoint that runs a local scikit-learn model. A registry lets clients select a model version without changing the API route.",
        },
      ],
      links: [
        { label: "API repository", href: `${github}/llm-integration-api` },
        {
          label: "Redis failure tests",
          href: `${github}/llm-integration-api/blob/main/tests/test_redis_degradation.py`,
        },
        {
          label: "Demo script",
          href: `${github}/llm-integration-api/blob/main/scripts/demo.py`,
        },
      ],
    },
    {
      slug: "egresado",
      name: "Egresado",
      oneLiner:
        "A competitive math game where the server replays each player’s actions to verify the score before it reaches the leaderboard.",
      featured: true,
      stack: [
        "TypeScript",
        "PostgreSQL",
        "Supabase",
        "Next.js",
        "Playwright",
        "Docker",
        "GitHub Actions",
      ],
      sections: [
        {
          title: "Computing the official score",
          body: "Players make decisions and solve math challenges as they progress through school. I built a deterministic game engine so the server can replay a versioned log of those decisions and calculate the official score independently of the browser.",
        },
        {
          title: "One result per attempt",
          body: "A player can submit a result, lose the connection and try again. The server accepts a result only while the attempt is open. An identical retry returns the saved score, and a different submission cannot overwrite it.",
        },
        {
          title: "Testing simultaneous submissions",
          body: "My integration test submits the same attempt twice in parallel. It checks that both requests return the same score and that the leaderboard counts the player once. The CI workflow also runs browser tests with Playwright and a smoke test against the Docker image.",
        },
      ],
      links: [
        { label: "Game repository", href: `${github}/mono256_egresado-game` },
        {
          label: "Server replay",
          href: `${github}/mono256_egresado-game/blob/main/src/server/game/validate-run.ts`,
        },
        {
          label: "Concurrency tests",
          href: `${github}/mono256_egresado-game/blob/main/tests/integration/competition-lifecycle.test.ts#L436-L499`,
        },
      ],
    },
    {
      slug: "mono256-my-profile",
      name: "Mono256",
      oneLiner:
        "This site’s contact API stores messages before sending email and retries failed notifications in batches.",
      featured: false,
      stack: [
        "Fastify",
        "PostgreSQL",
        "GitHub Actions",
        "TypeScript",
        "Prisma",
        "Docker",
        "Next.js",
      ],
      sections: [
        {
          title: "Accepting a message",
          body: "I separated the contact form from email delivery. The Fastify API stores the message in PostgreSQL, then schedules the notification. The visitor can get confirmation while email delivery is still in progress.",
        },
        {
          title: "Retrying failed notifications",
          body: "A retry job picks up pending and failed notifications in batches, starting with the oldest. It skips messages marked as spam and stops retrying once a message reaches the configured attempt limit.",
        },
        {
          title: "Tracing a release back to its code",
          body: "My GitHub Actions workflow builds separate Docker images for the API, database migrations and notification retries. Each image carries the release tag and commit SHA, so I can trace all three back to the same revision.",
        },
      ],
      links: [
        { label: "Contact API", href: `${github}/mono256_my-profile-api` },
        {
          label: "Retry logic",
          href: `${github}/mono256_my-profile-api/blob/main/src/modules/contact/contact.delivery.ts#L229-L295`,
        },
        {
          label: "Release workflow",
          href: `${github}/mono256_my-profile-api/blob/main/.github/workflows/release-images-deploy.yml`,
        },
        {
          label: "Website repository",
          href: `${github}/mono256_my-profile-front`,
        },
      ],
    },
    {
      slug: "backend-golden-paths",
      name: "Backend Golden Paths",
      oneLiner:
        "Three reusable service templates for Python and Node.js with structured logging, Docker and automated tests in GitHub Actions.",
      featured: false,
      stack: [
        "FastAPI",
        "Django REST Framework",
        "Fastify",
        "Python",
        "TypeScript",
        "PostgreSQL",
        "BullMQ",
        "Redis",
        "Docker",
        "GitHub Actions",
      ],
      sections: [
        {
          title: "FastAPI and concurrent writes",
          body: "SQLite keeps the local test suite fast, but its locking behavior differs from PostgreSQL. I run concurrency tests against PostgreSQL in CI to check that parallel writes produce distinct IDs and that every record is saved.",
        },
        {
          title: "Django and tenant isolation",
          body: "When several organizations share a service, each request needs a tenant context. I carry that context through permissions, database queries and structured logs so developers can trace a request back to the right organization.",
        },
        {
          title: "Fastify and background jobs",
          body: "The Node.js example queues a notification job with BullMQ after creating an item. A worker processes the job separately, so the API can return the new item without waiting for the worker.",
        },
      ],
      links: [
        { label: "FastAPI template", href: `${github}/fastapi-base-template` },
        {
          label: "Django template",
          href: `${github}/django-drf-base-template`,
        },
        { label: "Fastify template", href: `${github}/node-fastify-template` },
      ],
    },
  ] satisfies TechnicalWorkEntry[],

  meta: {
    title: `Projects — ${siteContent.name}`,
    description:
      "Backend projects by Gastón Gonzalez covering database transactions, AI integration failures, concurrent submissions and release automation.",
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

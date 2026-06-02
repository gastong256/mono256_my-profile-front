export type ExperienceRecordContent = {
  period: string;
  isMostRecent?: boolean;
  company: string;
  role: string;
  context?: string;
  body: string[];
  stack: string[];
};

export type AdditionalExperienceRecordContent = {
  company: string;
  role: string;
  context: string;
  body: string[];
  stack: string[];
};

export const experienceContent = {
  __contentVersion: "1.1.1",

  page: {
    eyebrow: "~/experience.log",
    title: "Experience",
    lede: "Seven years across SaaS products, internal platforms and critical banking infrastructure — building backend services, automation workflows, release processes and production-oriented systems where reliability, traceability and operational handoff are part of the engineering work.",
  },

  records: [
    {
      period: "Feb 2023 — Mar 2026",
      isMostRecent: true,
      company: "Santander Tecnología Argentina",
      role: "Senior Software Engineer",
      context: "DevNetOps · banking infrastructure automation",
      body: [
        "Developed backend services, automation workflows and integration layers for critical banking networking infrastructure under security, compliance and continuity constraints.",
        "Built production-oriented services for networking infrastructure automation, configuration backup workflows, operational task execution and remediation flows.",
        "Supported ITSM-aligned delivery and release governance through change coordination, incident handling, estimation standards and deployment calendar management.",
        "Participated in production support practices including incident escalation, operational follow-up and reliability-focused handoff to support teams.",
        "Improved production operability through structured logging, request IDs, health signals, metrics and tracing-oriented observability practices.",
        "Supported internal platform interfaces and operational portals connecting engineering teams with backend automation capabilities.",
      ],
      stack: [
        "Python",
        "FastAPI",
        "DevNetOps",
        "ITSM workflows",
        "CI/CD",
        "Observability",
        "production support",
        "banking",
        "internal platforms",
        "integration",
      ],
    },
    {
      period: "Mar 2021 — Jan 2023",
      company: "Whale & Jaguar",
      role: "Release Manager · Backend Engineer",
      context: "SaaS release governance",
      body: [
        "Owned release management and ITIL-aligned governance for a SaaS social listening platform, coordinating release planning, change flows, PR validation, deployments and production rollouts.",
        "Maintained CI/CD and release-quality workflows covering automated deployments, quality gates, release validation and production visibility.",
        "Defined support criteria around incident severity, response expectations, release readiness, monitoring and client-facing support needs.",
        "Developed Python/FastAPI backend services, API integrations and backend workflows for product-facing interfaces.",
        "Designed and optimized Celery-based async processing for social listening pipelines using Redis/RabbitMQ-backed queues.",
        "Contributed to AWS migration support and deployment validation from the backend side across platform-facing infrastructure work.",
      ],
      stack: [
        "Python",
        "FastAPI",
        "Release Management",
        "CI/CD",
        "GitLab CI",
        "AWS",
        "Celery",
        "Redis/RabbitMQ",
        "SaaS",
        "release governance",
      ],
    },
    {
      period: "Jan 2019 — Jan 2021",
      company: "Instituto Provincial de la Administración Pública",
      role: "Systems Analyst",
      context: "institutional platforms · SQL/reporting automation",
      body: [
        "Maintained institutional web and education platforms supporting public-sector training operations.",
        "Worked across PHP/Laravel, JavaScript and MySQL-based systems for internal users and administrative workflows.",
        "Administered MySQL databases, optimized SQL queries and automated academic and administrative reporting processes.",
        "Supported platform continuity, usage analysis and operational planning for institutional systems.",
      ],
      stack: [
        "PHP",
        "Laravel",
        "JavaScript",
        "MySQL",
        "SQL optimization",
        "reporting automation",
        "institutional platforms",
      ],
    },
  ] satisfies ExperienceRecordContent[],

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
    ] satisfies AdditionalExperienceRecordContent[],
  },

  meta: {
    title: "Experience — Gastón Gonzalez",
    description:
      "Senior backend, release management and systems analysis roles across SaaS and banking infrastructure.",
  },
} as const;

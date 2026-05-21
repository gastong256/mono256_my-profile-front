export type ExperienceRecordContent = {
  period: string;
  isMostRecent?: boolean;
  company: string;
  role: string;
  context?: string;
  body: string[];
  stack: string[];
};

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
  ] satisfies ExperienceRecordContent[],

  meta: {
    title: "Experience — Gastón Gonzalez",
    description:
      "Senior backend, release management and systems analysis roles across SaaS and banking infrastructure.",
  },
} as const;

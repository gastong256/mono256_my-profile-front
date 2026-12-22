export type ExperienceRecordContent = {
  period: string;
  current?: boolean;
  company: string;
  shortName?: string;
  role: string;
  contribution: string;
  body: readonly string[];
  stack: readonly string[];
};

export const experienceContent = {
  __contentVersion: "1.3.0",

  page: {
    eyebrow: "~/experience.log",
    title: "Experience",
    lede: "I’ve spent more than seven years building and supporting software for payments, banking, SaaS and public-sector training programs.",
  },

  records: [
    {
      period: "Jun 2026 — Present",
      current: true,
      company: "MobyDigital",
      role: "Senior Backend Engineer | ETL & Automation",
      contribution:
        "I build Java services that convert Payway’s mainframe files into the formats banks and payment partners need.",
      body: [
        "Use Java 21 and Spring Boot to validate and normalize incoming files, then merge or split records for each recipient.",
        "Work with DevOps engineers to move legacy processing to Amazon EKS. S3, SQS and EventBridge connect the validation, transformation and delivery stages.",
        "Route failed messages to dead-letter queues so operators can trace errors and reprocess the affected files.",
      ],
      stack: [
        "Java 21",
        "Spring Boot",
        "Maven",
        "AWS",
        "Amazon EKS",
        "S3",
        "SQS",
        "EventBridge",
      ],
    },
    {
      period: "Feb 2023 — Mar 2026",
      company: "Santander Tecnología Argentina",
      role: "Senior Software Engineer",
      contribution:
        "I built Python microservices that let network teams manage DNS records, assign IP addresses and back up configurations on demand.",
      body: [
        "Connected legacy systems to REST APIs and internal portals on OpenShift. Active Directory groups controlled who could run each operation.",
        "Automated reconciliation across the CMDB, Zabbix and Nautobot to keep network inventory accuracy above 98%.",
        "Added request IDs, structured logs and distributed tracing to follow failures across services. Used Prometheus and Grafana to investigate incidents while on call.",
        "Coordinated production changes in ServiceNow and Jira and maintained the team’s release calendar.",
      ],
      stack: [
        "Python",
        "FastAPI",
        "OpenShift",
        "OpenTelemetry",
        "Prometheus",
        "Grafana",
        "ServiceNow",
        "Jira",
      ],
    },
    {
      period: "Mar 2021 — Jan 2023",
      company: "Whale & Jaguar",
      role: "Release Manager · Backend Engineer",
      contribution:
        "I built FastAPI services for sentiment analysis and led releases for a social listening platform.",
      body: [
        "Integrated natural language processing (NLP) models into Python services to analyze sentiment in social media posts. REST APIs delivered the results and campaign metrics to the web app.",
        "Built asynchronous pipelines with Celery, Redis and RabbitMQ. Monitored workers and configured retries for failed tasks.",
        "Maintained GitLab CI pipelines with SonarQube checks and deployed services with Argo CD. Used Sentry to catch regressions after deployment.",
        "Validated backend deployments on Amazon ECS and EKS during the migration to AWS and used CloudWatch logs to investigate failures.",
      ],
      stack: [
        "Python",
        "FastAPI",
        "Celery",
        "Redis",
        "RabbitMQ",
        "AWS",
        "GitLab CI",
        "Argo CD",
        "Sentry",
      ],
    },
    {
      period: "Jan 2019 — Jan 2021",
      company: "Instituto Provincial de la Administración Pública (IPAP)",
      shortName: "IPAP",
      role: "Systems Analyst",
      contribution:
        "I automated academic and administrative reports for staff running public-sector training programs.",
      body: [
        "Maintained web applications for the Instituto Provincial de la Administración Pública using PHP, Laravel and JavaScript.",
        "Administered MySQL databases and optimized the queries behind recurring reports so staff could retrieve records faster.",
      ],
      stack: ["PHP", "Laravel", "JavaScript", "MySQL"],
    },
  ] as const satisfies readonly ExperienceRecordContent[],

  stackLabel: "Technologies",

  mentoring: {
    eyebrow: "~/mentoring.log",
    title: "Mentoring",
    company: "Algorithmics Corrientes",
    role: "Python Mentor · Part-time · 2026",
    body: "I help students learn Python by breaking problems into smaller steps, tracing what their code does and working through bugs together.",
  },

  links: {
    contact: { href: "/contact", label: "Get in touch" },
    home: {
      href: "/#experience",
      label: "Back to home · Experience",
    },
  },

  meta: {
    title: "Experience — Gastón Gonzalez",
    description:
      "Backend engineering, automation and release management at MobyDigital for Payway, Santander Tecnología Argentina, Whale & Jaguar and IPAP.",
  },
} as const;

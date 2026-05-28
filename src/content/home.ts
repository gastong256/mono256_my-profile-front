export const homeContent = {
  __contentVersion: "1.2.2",

  hero: {
    eyebrow: "~/whoami",
    name: "Gastón Gonzalez",
    nameItalicTail: undefined,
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
      { label: "read experience", href: "#experience" },
      { label: "selected systems", href: "#selected-systems" },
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
    lede: "The corporate roles that shaped the work. Full timeline on the experience page.",
    moreHref: "/experience",
    moreLabel: "view all experience",
  },

  technicalWorkPreview: {
    eyebrow: "~/projects",
    title: "Selected systems",
    lede: "A small set of systems chosen to show direction, not volume.",
    moreHref: "/projects",
    moreLabel: "view all technical work",
  },

  aboutPreview: {
    eyebrow: "~/about",
    title: "About",
    lede: "Engineering judgement, production mindset, and where the work is heading.",
    moreHref: "/about",
    moreLabel: "read full about",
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

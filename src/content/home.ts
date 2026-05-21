export const homeContent = {
  __contentVersion: "1.1.1",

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
      { label: "read experience", href: "/experience" },
      { label: "selected systems", href: "/technical-work" },
      { label: "get in touch", href: "/contact" },
    ],
    navItems: [
      { num: "01", label: "about", href: "#about", active: true },
      { num: "02", label: "experience", href: "/experience" },
      { num: "03", label: "technical work", href: "/technical-work" },
      { num: "04", label: "contact", href: "/contact" },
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

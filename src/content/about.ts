export const aboutContent = {
  __contentVersion: "1.3.0",

  preview:
    "When I review a backend change, I think about the person on call. If a job stops halfway through, how will they know what’s safe to retry?",

  page: {
    eyebrow: "~/about",
    title: "About",
    lede: "I’m Gastón, a senior software engineer based in Resistencia, Argentina. I build backend services and the tools people use to run them.",
  },

  sections: [
    {
      title: "Designing for recovery",
      body: "When a bank file fails halfway through processing, the person on duty needs to know where it stopped and what’s safe to retry. At MobyDigital, I work on that problem for Payway. I build services that check incoming files and give operators a way to trace errors and reprocess the affected files.",
    },
    {
      title: "How I review a change",
      body: "At Whale & Jaguar, I wrote APIs and coordinated their releases. At Santander, I joined the on-call rotation. Both roles changed how I read a pull request. I look for the log entry, trace or metric that would help a teammate understand what went wrong after a deployment.",
    },
    {
      title: "Learning by teaching",
      body: "When I mentor Python students, I like to ask what they expect a program to do before we run it. The gap between their prediction and the result gives us a place to start debugging.",
    },
    {
      title: "What I’m exploring",
      body: "Working with sentiment analysis models drew me toward AI platform engineering and MLOps. I’m interested in how teams compare model versions, monitor changes in behavior and keep an API responsive when an inference service slows down.",
    },
  ],

  education: {
    eyebrow: "~/education",
    title: "Education",
    university: {
      program: "Systems Engineering",
      institution: "Universidad de la Marina Mercante (UdeMM)",
      status: "Advanced undergraduate studies in progress.",
      prior: "Previous coursework at Universidad Tecnológica Nacional (UTN).",
    },
    diploma: {
      program: "Técnico en Informática",
      institution: "EET N.º 24 Simón de Iriondo",
      year: "2015",
    },
  },

  links: {
    contact: { href: "/contact", label: "Get in touch" },
    home: { href: "/#about", label: "Back to home · About" },
  },

  meta: {
    title: "About — Gastón Gonzalez",
    description:
      "How Gastón Gonzalez approaches backend engineering, production support and Python mentoring, and why he’s exploring AI platform engineering.",
  },
} as const;

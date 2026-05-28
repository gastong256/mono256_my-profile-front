export type AboutSection = {
  title: string;
  body: string;
};

export const aboutContent = {
  __contentVersion: "1.1.1",

  page: {
    eyebrow: "~/about",
    title: "About",
    lede: "Engineering judgement, production mindset, and where the work is heading.",
  },

  sections: [
    {
      title: "How I build",
      body: "I work in small, reversible steps. I prefer boring code that survives review six months later over clever code that needs a thread to explain. The systems I'm proudest of are the ones whose on-call rotation got quieter after I left.",
    },
    {
      title: "Backend & operations",
      body: "Backend engineering, for me, is inseparable from operations. Observability, predictable delivery, structured logging, runbooks, idempotent retries — these are the work, not someone else's problem. I default to platform-shaped thinking even on small services.",
    },
    {
      title: "Production mindset",
      body: "**Production is the user.** Whatever ships either operates, recovers and informs its operators clearly — or it shouldn't ship. I'm comfortable in regulated and compliance-aware environments where this attitude is the baseline, not the differentiator.",
    },
    {
      title: "Current direction: Platform / AI Platform / MLOps",
      body: "The next step is Platform, AI-Platform and **MLOps** work, grown out of the same backend and DevOps foundations rather than replacing them. The operational patterns carry over: golden paths, reproducible environments, observable deployment, cost-aware infrastructure. Model and data workloads add their own constraints — lifecycle, evaluation, drift, reproducibility — but reward the same production rigor.",
    },
    {
      title: "What I value",
      body: "Simple systems over accidental complexity. Documentation written for the next operator, not the next reviewer. Code that admits what it doesn't know. Honest scopes. Calm engineering.",
    },
  ] satisfies AboutSection[],

  pullQuote: {
    enabled: true,
    text: "The work I value is the unglamorous part — observability, predictable delivery, systems someone else can operate after I am gone.",
    cite: "about.md",
  },

  meta: {
    title: "About — Gastón Gonzalez",
    description:
      "Engineering judgement, production mindset and current direction toward Platform / AI Platform work.",
  },
} as const;

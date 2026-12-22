import { siteContent } from "./site";

export const homeContent = {
  hero: {
    name: siteContent.name,
    role: "Senior Software Engineer",
    location: "Argentina · Remote",
    intro:
      "I build backend services and automate releases. At MobyDigital, I’m helping Payway move its bank file processing to AWS.",
    stack: ["Python", "FastAPI", "Java", "AWS", "CI/CD"],
    carousel: {
      label: "Technologies in my work",
      previous: "Previous technology",
      next: "Next technology",
      play: "Play carousel",
      pause: "Pause carousel",
      slides: [
        { name: "Python", topics: ["FastAPI", "Automation"] },
        { name: "Java", topics: ["Spring Boot", "Microservices"] },
        { name: "CI/CD", topics: ["GitLab CI", "Argo CD"] },
        { name: "AWS", topics: ["Lambda", "S3", "EKS"] },
      ],
    },
    ctas: [
      { label: "View experience", href: "#experience" },
      { label: "Technical work", href: "#selected-systems" },
    ],
  },
  experience: {
    eyebrow: "~/experience.log",
    title: "Experience",
    lede: "7+ years building software for payments, banking, SaaS and public services.",
    link: "Full experience and mentoring",
  },
  work: {
    eyebrow: "~/projects",
    title: "Technical work",
    lede: "Three personal projects, from testing AI integrations to teaching double-entry accounting.",
    link: "All projects",
  },
  about: {
    eyebrow: "~/about",
    title: "How I work",
    link: "More about me and my education",
  },
  contact: { link: "Open contact form" },
  meta: {
    title: siteContent.title,
    description: siteContent.description,
  },
} as const;

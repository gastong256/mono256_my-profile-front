import { siteContent } from "./site";

export const contactContent = {
  page: {
    eyebrow: "~/contact",
    title: "Contact",
    lede: "Have a role or project in mind? Tell me about the team and the problem you’re working on.",
  },
  channels: {
    email: siteContent.contactEmail,
    github: siteContent.github,
    linkedin: siteContent.linkedin,
  },
  labels: {
    copy: "Copy email",
    copied: "Copied",
    fallback: "Select the address to copy it manually.",
    location: "Based in",
    availability: "Interested in",
  },
  details: {
    location: "Argentina · Remote",
    availability:
      "Senior roles in backend engineering, DevOps, platform engineering and release automation. Open to consulting.",
  },
  form: {
    eyebrow: "~/contact/request",
    title: "Send a message",
    lede: "For remote roles, please include the time zone and expected working hours.",
    securityNote: "Complete the security check before sending.",
  },
  meta: {
    title: "Contact — Gastón Gonzalez",
    description:
      "Contact Gastón Gonzalez about remote backend development, platform engineering, automation and release engineering.",
  },
} as const;

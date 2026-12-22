import type { SiteContent } from "@/types/content";

export const siteContent: SiteContent & {
  domain: string;
  github: string;
  linkedin: string;
} = {
  name: "Gastón Gonzalez",
  title: "Gastón Gonzalez — Senior Software Engineer",
  description:
    "Senior software engineer based in Argentina with 7+ years building backend services and automating production operations in payments, banking and SaaS.",
  domain: "gastong256.dev",
  url: "https://gastong256.dev",
  github: "https://github.com/gastong256",
  linkedin: "https://www.linkedin.com/in/gastongonzalez256",
  contactEmail: "hello@gastong256.dev",
  navigation: [
    { label: "Home", href: "/" },
    { label: "Experience", href: "/experience" },
    { label: "Technical work", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  social: [
    { label: "GitHub", href: "https://github.com/gastong256" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/gastongonzalez256",
    },
  ],
};

export const siteConfig = siteContent;

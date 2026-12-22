import type { Metadata } from "next";

import { siteContent } from "@/content/site";

const baseUrl = siteContent.url;
const metadataBase = new URL(baseUrl);
const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Gastón Gonzalez, Senior Software Engineer in backend systems and automation",
};

type CreatePageMetadataInput = {
  title: string;
  description: string;
  path?: string;
};

export const defaultMetadata: Metadata = {
  metadataBase,
  title: {
    default: siteContent.title,
    template: `%s | ${siteContent.name}`,
  },
  description: siteContent.description,
  applicationName: "Mono256",
  authors: [{ name: siteContent.name, url: baseUrl }],
  creator: siteContent.name,
  publisher: siteContent.name,
  category: "technology",
  keywords: [
    "Gastón Gonzalez",
    "Senior Software Engineer",
    "backend systems",
    "Python",
    "FastAPI",
    "AWS",
    "automation",
    "DevOps",
    "production systems",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: ["/favicon.svg"],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: siteContent.title,
    description: siteContent.description,
    url: baseUrl,
    siteName: siteContent.name,
    locale: "en_US",
    type: "profile",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.title,
    description: siteContent.description,
    images: [ogImage.url],
  },
};

export function createPageMetadata({
  title,
  description,
  path = "/",
}: CreatePageMetadataInput): Metadata {
  const url = new URL(path, baseUrl).toString();

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteContent.name,
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}

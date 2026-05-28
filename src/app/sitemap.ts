import type { MetadataRoute } from "next";

import { siteContent } from "@/content/site";
import { technicalWorkContent } from "@/content/technical-work";

const publicRoutes = [
  { path: "/", priority: 1 },
  { path: "/experience", priority: 0.9 },
  { path: "/projects", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/contact", priority: 0.7 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const siteUrl = siteContent.url;

  const routeEntries: MetadataRoute.Sitemap = publicRoutes.map((route) => ({
    url: `${siteUrl}${route.path === "/" ? "" : route.path}`,
    lastModified: now,
    changeFrequency: route.path === "/" ? "weekly" : "monthly",
    priority: route.priority,
  }));

  const projectEntries: MetadataRoute.Sitemap =
    technicalWorkContent.entries.map((entry) => ({
      url: `${siteUrl}/projects/${entry.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    }));

  return [...routeEntries, ...projectEntries];
}

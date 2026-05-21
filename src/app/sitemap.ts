import type { MetadataRoute } from "next";

import { siteContent } from "@/content/site";

const publicRoutes = [
  { path: "/", priority: 1 },
  { path: "/experience", priority: 0.9 },
  { path: "/technical-work", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/contact", priority: 0.7 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const siteUrl = siteContent.url;

  return publicRoutes.map((route) => ({
    url: `${siteUrl}${route.path === "/" ? "" : route.path}`,
    lastModified: now,
    changeFrequency: route.path === "/" ? "weekly" : "monthly",
    priority: route.priority,
  }));
}

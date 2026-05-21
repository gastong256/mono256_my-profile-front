import type { MetadataRoute } from "next";

import { siteContent } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = siteContent.url;

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/admin/",
          "/api",
          "/api/",
          "/create",
          "/create/",
          "/product",
          "/product/",
          "/projects",
          "/projects/",
          "/result",
          "/result/",
        ],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

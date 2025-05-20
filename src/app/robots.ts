import app from "@/../package.json";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/"],
        disallow: ["/private/", "/agent/"],
      },
    ],
    sitemap: [
      `${app.BASE_URL}/sitemap.xml`,
      `${app.BASE_URL}/blog/sitemap.xml`,
    ],
  };
}

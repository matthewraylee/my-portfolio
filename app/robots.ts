import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Served as /robots.txt: everything may be crawled; points to the sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}

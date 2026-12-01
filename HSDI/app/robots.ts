import type { MetadataRoute } from "next";

// Preview site for a pitch: ask all search engines not to crawl it.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}

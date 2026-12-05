import type { MetadataRoute } from "next";
import { isLive, site } from "@/lib/data";

// Search engines stay out until NEXT_PUBLIC_SITE_LIVE=true, so previews are never indexed.
export default function robots(): MetadataRoute.Robots {
  if (!isLive) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/keystatic"] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}

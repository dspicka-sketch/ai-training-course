import type { MetadataRoute } from "next";
import { headerCta, primaryNav, site } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...primaryNav.map((n) => n.href), headerCta.href];
  return paths.map((path) => ({ url: `${site.url}${path === "/" ? "" : path}` }));
}

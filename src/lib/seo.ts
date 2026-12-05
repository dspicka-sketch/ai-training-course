import type { Metadata } from "next";
import { plainTitle } from "@/components/Accent";
import { stripLinks } from "@/components/Linked";
import { servicesPage } from "@/lib/content";
import { site } from "@/lib/data";

export function pageMetadata(path: string, seo: { title: string; description: string }): Metadata {
  const title = plainTitle(seo.title);
  const description = stripLinks(seo.description);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: "en_US", type: "website" },
  };
}

// schema.org data that search engines and AI assistants read to understand the business.
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.description,
    url: site.url,
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.email ? { email: site.email } : {}),
    ...(site.areasServed.length ? { areaServed: site.areasServed } : {}),
    knowsAbout: servicesPage.items.map((s) => s.title),
  };
}

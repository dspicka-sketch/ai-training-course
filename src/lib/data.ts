// Site settings. Words, photos, phone and email are edited at /keystatic
// and live in content/ (see CMS.md). Menus and buttons stay in code.

import { settings } from "./content";

export const isLive = process.env.NEXT_PUBLIC_SITE_LIVE === "true";

export const site = {
  name: settings.businessName,
  tagline: settings.tagline?.trim() || null,
  description: settings.description,
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  area: settings.area,
  areasServed: settings.areasServed.filter(Boolean),
  footerLine: settings.footerLine,
  // Empty until set at /keystatic. Shows a "To confirm" note until then.
  phone: settings.phone?.trim() || null,
  email: settings.email?.trim() || null,
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const primaryNav = [
  { label: "The course", href: "/services" },
  { label: "About", href: "/about" },
] as const;

export const headerCta = { label: "Get in touch", href: "/contact" } as const;

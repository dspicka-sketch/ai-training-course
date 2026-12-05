import type { Metadata } from "next";
import { Figtree, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { StickyCTA } from "@/components/StickyCTA";
import { isLive, site } from "@/lib/data";
import { businessJsonLd } from "@/lib/seo";
import "../globals.css";

const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-newsreader", display: "swap" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Search engines stay out until NEXT_PUBLIC_SITE_LIVE=true, so previews never compete with a live site.
  robots: isLive ? undefined : { index: false, follow: false },
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, locale: "en_US", type: "website", url: "/" },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${newsreader.variable} ${figtree.variable}`}>
      <body className="antialiased">
        <JsonLd data={businessJsonLd()} />
        <Header />
        <main>{children}</main>
        <Footer />
        <StickyCTA />
        <Analytics />
      </body>
    </html>
  );
}

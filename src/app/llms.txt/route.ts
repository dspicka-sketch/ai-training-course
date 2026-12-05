import { plainTitle } from "@/components/Accent";
import { stripLinks } from "@/components/Linked";
import { aboutPage, contactPage, servicesPage } from "@/lib/content";
import { site } from "@/lib/data";

// /llms.txt (llmstxt.org): a short, plain summary of the site for AI assistants
// such as ChatGPT, Claude and Perplexity, so they describe the business accurately.
export const dynamic = "force-static";

export function GET() {
  const pages: [string, string, string][] = [
    ["/services", "The course", stripLinks(servicesPage.seo.description)],
    ["/about", "About", stripLinks(aboutPage.seo.description)],
    ["/contact", "Contact", stripLinks(contactPage.seo.description)],
  ];
  const contact = [site.phone && `Phone: ${site.phone}`, site.email && `Email: ${site.email}`].filter(Boolean).join(". ");
  const body = `# ${site.name}

> ${site.description}

Serves: ${site.area}.${contact ? ` ${contact}.` : ""}

## Services

${servicesPage.items.map((s) => `- ${plainTitle(s.title)}: ${stripLinks(s.text)}`).join("\n")}

## Pages

${pages.map(([href, label, summary]) => `- [${label}](${site.url}${href}): ${summary}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

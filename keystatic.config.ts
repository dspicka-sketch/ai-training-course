// The content editor at /keystatic.
//
// Every page's words and photos live in content/*.json. Keystatic gives those
// files a friendly form: an edit in the browser becomes a commit to `main`,
// and Vercel redeploys the site about a minute later.
//
// - Locally (`npm run dev`, then http://localhost:3000/keystatic): edits are
//   written straight to the files on disk.
// - On the live site (/keystatic): sign in with GitHub. This needs the
//   Keystatic GitHub App env vars in Vercel; see CMS.md.

import { config, fields, singleton, type ComponentSchema } from "@keystatic/core";

const linkHelp = "To add a link, write [link text](/page), for example [Get in touch](/contact).";
const italicHelp = "Put *asterisks* around words to show them in accent italic, like: Good work, *done well.*";

export const useGithub =
  Boolean(process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG) ||
  process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "true";

export const editorReady = useGithub || process.env.NODE_ENV !== "production";

// owner/name of this site's GitHub repo: where edits from the live editor are committed.
const repo = (process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO || "owner/repo") as `${string}/${string}`;

function photo(page: string, label = "Photo") {
  return fields.image({
    label,
    description: "Real photos only. Phone photos are fine; the site resizes them.",
    directory: `public/media/site/${page}`,
    publicPath: `/media/site/${page}/`,
    validation: { isRequired: true },
  });
}

const alt = () =>
  fields.text({
    label: "Photo description",
    description: "A few words describing the photo, for screen readers and Google.",
    validation: { isRequired: true },
  });

const line = (label: string, description?: string) =>
  fields.text({ label, description, validation: { isRequired: true } });

const paragraph = (label: string, withLinks = false) =>
  fields.text({
    label,
    multiline: true,
    description: withLinks ? linkHelp : undefined,
    validation: { isRequired: true },
  });

const seo = () =>
  fields.object(
    {
      title: line("Browser tab and Google title"),
      description: fields.text({
        label: "Google description",
        description: "One or two sentences shown under the title in Google results.",
        multiline: true,
        validation: { isRequired: true },
      }),
    },
    { label: "Search & sharing" },
  );

function page<T extends Record<string, ComponentSchema>>(label: string, slug: string, schema: T) {
  return singleton({ label, path: `content/pages/${slug}`, format: { data: "json" }, schema });
}

export default config({
  storage: useGithub ? { kind: "github", repo } : { kind: "local" },
  ui: {
    brand: { name: "Site editor" },
    navigation: {
      Pages: ["home", "services", "about", "contact"],
      "Site-wide": ["settings"],
    },
  },
  singletons: {
    settings: singleton({
      label: "Business details",
      path: "content/settings",
      format: { data: "json" },
      schema: {
        businessName: line("Business name"),
        tagline: fields.text({ label: "Tagline", description: "Short line under the name in the header. Leave empty to hide it." }),
        description: paragraph("What the business does", false),
        phone: fields.text({
          label: "Phone to call or text",
          description: "Shown on every page. Leave empty to hide it (the preview shows a 'To confirm' note).",
        }),
        email: fields.text({ label: "Public email", description: "Shown on the contact page. Leave empty to hide it." }),
        area: line("Area served", "For example: Sonoma County, California"),
        areasServed: fields.array(fields.text({ label: "Town or region" }), {
          label: "Towns and regions served (for Google)",
          itemLabel: (p) => p.value,
        }),
        footerLine: line("Footer line"),
      },
    }),
    home: page("Home", "home", {
      seo: seo(),
      hero: fields.object(
        {
          title: line("Headline", italicHelp),
          intro: paragraph("One line under the headline"),
          image: photo("home/hero"),
          imageAlt: alt(),
        },
        { label: "Top of page" },
      ),
      services: fields.array(
        fields.object({ title: line("Service"), text: line("One short line") }),
        { label: "Services (short list)", itemLabel: (p) => p.fields.title.value },
      ),
      about: fields.object(
        {
          title: line("Heading", italicHelp),
          text: paragraph("Short text", true),
          image: photo("home/about"),
          imageAlt: alt(),
        },
        { label: "About teaser" },
      ),
      testimonials: fields.array(
        fields.object({
          quote: paragraph("What they said"),
          who: line("Who", "First name or a description only. Never a client's full name without permission."),
        }),
        { label: "Testimonials (leave empty to hide)", itemLabel: (p) => p.fields.who.value },
      ),
      closing: line("Closing line above the button"),
    }),
    services: page("Services", "services", {
      seo: seo(),
      title: line("Headline", italicHelp),
      intro: paragraph("Intro", true),
      items: fields.array(
        fields.object({ title: line("Service"), text: paragraph("Description", true) }),
        { label: "Services", itemLabel: (p) => p.fields.title.value },
      ),
    }),
    about: page("About", "about", {
      seo: seo(),
      title: line("Headline", italicHelp),
      image: photo("about"),
      imageAlt: alt(),
      paragraphs: fields.array(paragraph("Paragraph", true), {
        label: "Story",
        itemLabel: (p) => p.value.slice(0, 60),
      }),
      closing: line("Closing line (italic)"),
    }),
    contact: page("Contact", "contact", {
      seo: seo(),
      title: line("Headline", italicHelp),
      intro: paragraph("Intro", true),
      thanks: line("Message after sending"),
    }),
  },
});

import Link from "next/link";
import { Accent, plainTitle } from "@/components/Accent";
import { CtaBand } from "@/components/CtaBand";
import { ArrowIcon, CheckIcon } from "@/components/Icons";
import { Linked } from "@/components/Linked";
import { Photo } from "@/components/Photo";
import { home } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = { ...pageMetadata("/", home.seo), title: { absolute: plainTitle(home.seo.title) } };

// "Some text. [Read our story](/about)" → the text, and the link drawn as its own row.
function splitTrailingLink(text: string) {
  const m = text.match(/^(.*?)\s*\[([^\]]+)\]\((\/[^)\s]*)\)\s*$/);
  return m ? { body: m[1], label: m[2], href: m[3] } : { body: text, label: "", href: "" };
}

export default function Home() {
  const { hero, services, about, testimonials } = home;
  const aboutText = splitTrailingLink(about.text);
  return (
    <>
      <section className="wrap flex flex-col gap-9 pt-4 pb-16 md:flex-row md:items-center md:gap-20 md:pt-6 md:pb-[6.5rem]">
        <div className="flex flex-col gap-5 md:flex-[1.2] md:gap-7">
          <h1 className="h-page"><Accent text={hero.title} stack /></h1>
          <p className="lead">{hero.intro}</p>
        </div>
        <Photo src={hero.image} alt={hero.imageAlt} position="50% 30%" priority className="aspect-[4/5] w-full md:max-w-[520px] md:flex-1" />
      </section>

      {services.length > 0 && (
        <section className="bg-sand">
          <ul className="wrap grid gap-7 py-12 md:grid-cols-3 md:gap-x-14 md:py-24">
            {services.map((s) => (
              <li key={s.title}>
                <Link href="/services" className="focus-ring group flex items-start gap-4 md:flex-col md:gap-5">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-paper text-brand md:h-14 md:w-14">
                    <CheckIcon />
                  </span>
                  <span className="flex flex-col gap-1 md:gap-3">
                    <span className="font-display text-[1.625rem] leading-[1.15] text-ink group-hover:text-brand md:text-[2rem]">{s.title}</span>
                    <span className="text-sm text-muted md:text-base">{s.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="wrap flex flex-col gap-7 py-14 md:flex-row md:items-center md:gap-20 md:py-28">
        <Photo src={about.image} alt={about.imageAlt} className="aspect-square w-full md:max-w-[500px] md:flex-1" />
        <div className="flex flex-col items-start gap-4 md:flex-1 md:gap-5">
          <h2 className="h-section"><Accent text={about.title} stack /></h2>
          <p className="lead"><Linked text={aboutText.body} /></p>
          {aboutText.href && (
            <Link href={aboutText.href} className="more-link focus-ring">
              {aboutText.label} <ArrowIcon />
            </Link>
          )}
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="wrap grid gap-10 pb-16 md:grid-cols-2 md:gap-16 md:pb-28">
          {testimonials.map((t) => (
            <figure key={t.quote} className="flex flex-col gap-4">
              <span aria-hidden className="font-display h-[30px] text-[4.5rem] leading-[0.5] text-highlight">&ldquo;</span>
              <blockquote className="font-display text-balance text-[clamp(1.5rem,2.6vw,2rem)] leading-tight">{t.quote}</blockquote>
              <figcaption className="eyebrow">{t.who}</figcaption>
            </figure>
          ))}
        </section>
      )}

      <CtaBand title={home.closing} />
    </>
  );
}

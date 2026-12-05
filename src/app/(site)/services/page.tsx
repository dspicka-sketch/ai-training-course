import { Accent } from "@/components/Accent";
import { CtaBand } from "@/components/CtaBand";
import { CheckIcon } from "@/components/Icons";
import { Linked } from "@/components/Linked";
import { servicesPage as p } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/services", p.seo);

export default function ServicesPage() {
  return (
    <>
      <section className="wrap flex flex-col gap-5 pt-4 pb-10 md:gap-7 md:pt-8 md:pb-16">
        <h1 className="h-page"><Accent text={p.title} stack /></h1>
        <p className="lead"><Linked text={p.intro} /></p>
      </section>
      <section className="bg-sand">
        <ul className="wrap grid gap-10 py-12 md:grid-cols-2 md:gap-x-16 md:gap-y-14 md:py-24">
          {p.items.map((s) => (
            <li key={s.title} className="flex gap-4 md:gap-5">
              <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-paper text-brand">
                <CheckIcon />
              </span>
              <div className="flex flex-col gap-2">
                <h2 className="font-display text-[1.75rem] leading-[1.15] md:text-[2.125rem]">{s.title}</h2>
                <p className="leading-[1.65] text-muted"><Linked text={s.text} /></p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand title="Have a question about a service?" />
    </>
  );
}

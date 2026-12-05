import { Accent } from "@/components/Accent";
import { CtaBand } from "@/components/CtaBand";
import { Linked } from "@/components/Linked";
import { Photo } from "@/components/Photo";
import { aboutPage as p } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/about", p.seo);

export default function AboutPage() {
  return (
    <>
      <section className={`wrap grid gap-6 pt-4 pb-16 md:gap-y-[1.375rem] md:pt-6 md:pb-[7.5rem] ${p.image ? "md:grid-cols-[minmax(0,420px)_minmax(0,580px)] md:gap-x-[5.5rem]" : "md:grid-cols-[minmax(0,640px)]"}`}>
        <h1 className={`h-page ${p.image ? "md:col-start-2 md:row-start-1" : ""}`}><Accent text={p.title} /></h1>
        {p.image && <Photo src={p.image} alt={p.imageAlt} priority className="aspect-[5/6] w-full md:col-start-1 md:row-span-2 md:row-start-1 md:aspect-[4/5]" />}
        <div className={`flex flex-col gap-[1.125rem] md:gap-[1.375rem] ${p.image ? "md:col-start-2 md:row-start-2" : ""}`}>
          {p.paragraphs.map((t) => <p key={t} className="leading-[1.65] md:text-[1.125rem]"><Linked text={t} /></p>)}
          <p className="font-display mt-2.5 border-t border-line pt-6 text-[clamp(1.5rem,2.4vw,1.875rem)] italic leading-[1.3] text-brand md:pt-7">{p.closing}</p>
        </div>
      </section>
      <CtaBand title="Want to work together?" />
    </>
  );
}

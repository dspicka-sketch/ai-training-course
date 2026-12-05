import Link from "next/link";
import { CallOrText } from "@/components/CallOrText";
import { headerCta } from "@/lib/data";

// Closing band on every page. It runs straight into the footer, which shares its colour.
export function CtaBand({ title }: { title: string }) {
  return (
    <section className="bg-brand text-on-brand">
      <div className="wrap flex flex-col items-center gap-6 py-14 text-center md:gap-8 md:py-[6.5rem]">
        <h2 className="font-display max-w-[14em] text-balance text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] tracking-[-0.015em]">{title}</h2>
        <div className="flex w-full flex-col items-center justify-center gap-x-8 gap-y-2.5 sm:flex-row">
          <Link href={headerCta.href} className="btn-light w-full sm:w-auto">{headerCta.label}</Link>
          <CallOrText onDark />
        </div>
      </div>
    </section>
  );
}

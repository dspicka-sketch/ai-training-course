import { Wordmark } from "@/components/Wordmark";
import { site, telHref } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-brand pb-[5.25rem] text-xs text-on-brand-muted md:pb-0">
      <div className="wrap">
        <div className="flex flex-col gap-1.5 border-t border-on-brand/20 py-7 md:flex-row md:items-baseline md:justify-between md:gap-8 md:py-8">
          <Wordmark className="text-2xl text-on-brand md:text-[1.625rem]" />
          <p>{site.footerLine}</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <span>{site.area}</span>
            {site.phone && <a className="hover:text-white" href={telHref(site.phone)}>{site.phone}</a>}
            {site.email && <a className="hover:text-white" href={`mailto:${site.email}`}>{site.email}</a>}
          </p>
        </div>
      </div>
    </footer>
  );
}

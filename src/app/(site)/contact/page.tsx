import { Accent } from "@/components/Accent";
import { ContactForm } from "@/components/ContactForm";
import { MailIcon, PhoneIcon } from "@/components/Icons";
import { Linked } from "@/components/Linked";
import { Pending } from "@/components/Pending";
import { contactPage as p } from "@/lib/content";
import { site, telHref } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/contact", p.seo);

function ContactLine({ href, icon, label, value }: { href: string; icon: React.ReactNode; label: string; value: string }) {
  return (
    <a href={href} className="focus-ring group flex items-center gap-3.5 py-1">
      <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-sand text-brand">{icon}</span>
      <span className="flex flex-col gap-0.5">
        <span className="eyebrow">{label}</span>
        <span className="font-display text-[1.5rem] leading-[1.1] text-ink group-hover:text-brand md:text-[1.75rem]">{value}</span>
      </span>
    </a>
  );
}

export default function ContactPage() {
  return (
    <section className="wrap flex flex-col gap-7 pt-4 pb-14 md:flex-row md:items-start md:gap-[5.5rem] md:pt-8 md:pb-[7.5rem]">
      <div className="flex flex-col items-start gap-[1.125rem] md:flex-1 md:gap-7 md:pt-3">
        <h1 className="h-page"><Accent text={p.title} stack /></h1>
        <p className="lead"><Linked text={p.intro} /></p>
        {site.phone ? (
          <ContactLine href={telHref(site.phone)} icon={<PhoneIcon className="h-5 w-5" />} label="Call or text" value={site.phone} />
        ) : (
          <Pending label="phone number" />
        )}
        {site.email && <ContactLine href={`mailto:${site.email}`} icon={<MailIcon className="h-5 w-5" />} label="Email" value={site.email} />}
      </div>
      <div className="rounded-[1.5rem] border border-line bg-white px-5 py-6 md:max-w-[580px] md:flex-[1.15] md:rounded-[1.75rem] md:p-10">
        <ContactForm thanks={p.thanks} />
      </div>
    </section>
  );
}

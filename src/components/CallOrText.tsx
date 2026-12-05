import { Pending } from "@/components/Pending";
import { site, telHref } from "@/lib/data";

// "Call or text" line. Shows a To confirm badge until the phone is set at /keystatic.
export function CallOrText({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  if (!site.phone) return <Pending label="phone number" onDark={onDark} />;
  return (
    <a
      href={telHref(site.phone)}
      className={`focus-ring whitespace-nowrap py-2.5 font-medium underline decoration-highlight underline-offset-[6px] ${onDark ? "text-on-brand hover:text-white" : "text-ink hover:text-brand"} ${className}`}
    >
      Call or text {site.phone}
    </a>
  );
}

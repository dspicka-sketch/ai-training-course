import { site } from "@/lib/data";

// The business name in the display font. Replace with an SVG logo when there is one.
export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`font-display leading-none tracking-[-0.01em] ${className}`}>{site.name}</span>;
}

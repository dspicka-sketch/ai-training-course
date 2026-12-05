import Link from "next/link";
import { Fragment } from "react";

// Renders text from the content editor, turning [label](/path) into links.
// Internal paths use next/link; anything else opens as a normal link.
const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function Linked({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const [whole, label, href] = match;
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    const className = "font-semibold text-ink underline decoration-highlight decoration-[1.5px] underline-offset-[6px] hover:text-brand";
    parts.push(
      href.startsWith("/") || href.startsWith("#") ? (
        <Link key={start} href={href} className={className}>
          {label}
        </Link>
      ) : (
        <a key={start} href={href} className={className} rel="noopener">
          {label}
        </a>
      ),
    );
    last = start + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts.map((p, i) => <Fragment key={i}>{p}</Fragment>)}</>;
}

// Plain text for places links can't go (Google results, structured data).
export function stripLinks(text: string) {
  return text.replace(pattern, "$1");
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { headerCta } from "@/lib/data";

// Phone-only call-to-action bar. Hidden on the page it links to.
export function StickyCTA() {
  const pathname = usePathname();
  if (pathname === headerCta.href) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-5 pt-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <Link href={headerCta.href} className="btn-primary w-full">
        {headerCta.label}
      </Link>
    </div>
  );
}

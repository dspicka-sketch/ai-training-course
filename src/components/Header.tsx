"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowIcon, PhoneIcon } from "@/components/Icons";
import { Wordmark } from "@/components/Wordmark";
import { headerCta, primaryNav, site, telHref } from "@/lib/data";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="focus-ring flex flex-col gap-1.5 py-1 text-ink">
      <Wordmark className="text-[1.625rem] md:text-3xl" />
      {site.tagline && (
        <span className="text-[0.625rem] font-medium uppercase leading-none tracking-[0.14em] text-muted md:text-[0.6875rem]">
          {site.tagline}
        </span>
      )}
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Lock the page behind the full-screen phone menu, and close it with Escape.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-30 bg-paper/95 backdrop-blur">
        <div className="wrap flex items-center justify-between gap-4 py-3 md:py-6">
          <Logo />

          <nav className="hidden items-center gap-8 text-sm font-medium md:flex" aria-label="Main">
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`focus-ring py-3 text-ink underline-offset-8 hover:text-brand ${active ? "underline decoration-highlight decoration-2" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link href={headerCta.href} className="btn-primary px-6">
              {headerCta.label}
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="focus-ring -mr-3 flex h-12 w-12 items-center justify-center text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Open menu"
          >
            <svg viewBox="0 0 24 24" className="h-[26px] w-[26px]" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden>
              <path d="M4 9h16M4 15h16" />
            </svg>
          </button>
        </div>
      </header>

      {open && (
        <div id="mobile-nav" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-paper md:hidden">
          <div className="wrap flex items-center justify-between gap-4 py-3">
            <Logo onClick={() => setOpen(false)} />
            <button
              type="button"
              autoFocus
              onClick={() => setOpen(false)}
              className="focus-ring -mr-3 flex h-12 w-12 items-center justify-center text-ink"
              aria-label="Close menu"
            >
              <svg viewBox="0 0 24 24" className="h-[26px] w-[26px]" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav aria-label="Main" className="wrap flex flex-col pt-6">
            {[{ label: "Home", href: "/" }, ...primaryNav].map((item) => {
              const active = item.href === "/" ? pathname === "/" : isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`focus-ring font-display flex items-center justify-between border-b border-line py-3.5 text-4xl leading-tight ${active ? "text-accent" : "text-ink"}`}
                >
                  {item.label}
                  <ArrowIcon className="h-[22px] w-[22px] text-accent" />
                </Link>
              );
            })}
          </nav>

          <div className="wrap mt-auto flex flex-col gap-3 py-7">
            <Link href={headerCta.href} onClick={() => setOpen(false)} className="btn-primary min-h-[54px]">
              {headerCta.label}
            </Link>
            {site.phone && (
              <a href={telHref(site.phone)} className="btn-outline min-h-[54px]">
                <PhoneIcon />
                Call or text {site.phone}
              </a>
            )}
            <p className="pt-1.5 text-center text-xs text-muted">{site.area}</p>
          </div>
        </div>
      )}
    </>
  );
}

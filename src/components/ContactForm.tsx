"use client";

import { useState } from "react";
import { site, telHref } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error";

const input =
  "w-full rounded-[0.875rem] border border-field bg-white px-4 py-3 text-base text-ink outline-none focus:border-brand focus:ring-2 focus:ring-highlight/40";
const label = "mb-2 block text-[0.9375rem] font-medium text-ink";

export function ContactForm({ thanks }: { thanks: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (!String(data.name || "").trim()) {
      setError("Please add your name.");
      return;
    }
    if (!String(data.phone || "").trim() && !String(data.email || "").trim()) {
      setError("Please leave a phone number or an email.");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="py-6 text-center" role="status">
        <p className="font-display text-balance text-[2rem] leading-[1.12] text-ink">{thanks}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <label className="block sm:col-span-2">
        <span className={label}>Name</span>
        <input name="name" required maxLength={120} autoComplete="name" className={input} />
      </label>
      <label className="block">
        <span className={label}>Phone</span>
        <input name="phone" type="tel" maxLength={40} autoComplete="tel" className={input} />
      </label>
      <label className="block">
        <span className={label}>Email</span>
        <input name="email" type="email" maxLength={200} autoComplete="email" className={input} />
      </label>
      <label className="block sm:col-span-2">
        <span className={label}>How can we help? <span className="font-normal text-muted">(optional)</span></span>
        <textarea name="message" maxLength={3000} rows={4} className={input} />
      </label>
      {/* Honeypot: hidden from people, filled in by most spam bots. */}
      <label className="hidden" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <div className="sm:col-span-2">
        {error && <p role="alert" className="mb-4 text-sm font-medium text-accent">{error}</p>}
        {status === "error" && (
          <p role="alert" className="mb-4 text-sm font-medium text-accent">
            Sorry, that didn&apos;t send.{" "}
            {site.phone ? <>Please call or text <a href={telHref(site.phone)} className="underline">{site.phone}</a>.</> : "Please try again in a moment."}
          </p>
        )}
        <button type="submit" disabled={status === "sending"} className="btn-primary min-h-[54px] w-full disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send"}
        </button>
      </div>
    </form>
  );
}

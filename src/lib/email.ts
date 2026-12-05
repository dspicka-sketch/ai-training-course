import "server-only";

// Resend over plain fetch: no SDK needed. Email is off until all three env vars are set.

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function emailConfig() {
  const { RESEND_API_KEY, EMAIL_FROM, EMAIL_STAFF_TO } = process.env;
  if (!RESEND_API_KEY || !EMAIL_FROM || !EMAIL_STAFF_TO) return null;
  return {
    apiKey: RESEND_API_KEY,
    from: EMAIL_FROM,
    staff: EMAIL_STAFF_TO.split(",").map((s) => s.trim()).filter(Boolean),
  };
}

export type Message = {
  to: string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
  /** Resend drops a second send with the same key for 24 hours. Use for anything a retry could resend. */
  idempotencyKey?: string;
};

export async function sendEmail(msg: Message): Promise<boolean> {
  const cfg = emailConfig();
  if (!cfg) {
    console.warn("Email not configured; skipped:", msg.subject);
    return false;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.apiKey}`,
      "Content-Type": "application/json",
      ...(msg.idempotencyKey ? { "Idempotency-Key": msg.idempotencyKey } : {}),
    },
    body: JSON.stringify({
      from: cfg.from,
      to: msg.to,
      reply_to: msg.replyTo,
      subject: msg.subject,
      text: msg.text,
      html: msg.html,
    }),
  });
  // 409 with a key means this exact message already went out: not a failure.
  if (res.status === 409 && msg.idempotencyKey) return true;
  if (!res.ok) console.error("Email send failed", res.status);
  return res.ok;
}

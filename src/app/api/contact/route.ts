import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { EMAIL_RE, emailConfig, escapeHtml, sendEmail } from "@/lib/email";
import { site } from "@/lib/data";

// Contact form → email to EMAIL_STAFF_TO through Resend. Until RESEND_API_KEY,
// EMAIL_FROM and EMAIL_STAFF_TO are set this returns 503, so the form shows an
// error instead of a false "sent".

const LIMITS = { name: 120, phone: 40, email: 200, message: 3000 };
function field(body: Record<string, unknown>, key: keyof typeof LIMITS) {
  const v = body[key];
  return typeof v === "string" ? v.trim().slice(0, LIMITS[key]) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot filled in: answer as if it worked, send nothing.
  if (typeof body.website === "string" && body.website !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = field(body, "name");
  const email = field(body, "email");
  const message = field(body, "message");
  if (!name || !email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const config = emailConfig();
  if (!config) return NextResponse.json({ error: "Email not configured" }, { status: 503 });

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
  ];
  const text = [...rows.map(([k, v]) => `${k}: ${v}`), "", message].join("\n");
  const html =
    `<table cellpadding="4">${rows
      .map(([k, v]) => `<tr><td><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`)
      .join("")}</table>` + (message ? `<p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>` : "");

  const ok = await sendEmail({
    to: config.staff,
    subject: `${site.name} website: message from ${name}`,
    text,
    html,
    replyTo: email,
    // A double-click or a retry of the same message is sent once.
    idempotencyKey: createHash("sha256").update(JSON.stringify([name, email, message])).digest("hex"),
  });
  return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Send failed" }, { status: 502 });
}

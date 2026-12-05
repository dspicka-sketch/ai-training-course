// Blocks a production launch while anything is unconfirmed.
// Run with production env vars loaded, e.g. `vercel env pull .env.production.local`
// then `node --env-file=.env.production.local scripts/launch-check.mjs`, or just `npm run launch-check` in CI.
import { readFileSync, readdirSync } from "node:fs";

const root = new URL("../", import.meta.url);
const problems = [];

for (const name of ["NEXT_PUBLIC_SITE_URL", "RESEND_API_KEY", "EMAIL_FROM", "EMAIL_STAFF_TO"]) {
  if (!process.env[name]) problems.push(`Missing environment variable ${name}`);
}
if (process.env.NEXT_PUBLIC_SITE_LIVE !== "true") {
  problems.push("NEXT_PUBLIC_SITE_LIVE is not \"true\": search engines are still blocked");
}

const settings = JSON.parse(readFileSync(new URL("content/settings.json", root), "utf8"));
if (!settings.phone?.trim() && !settings.email?.trim()) {
  problems.push("No phone or email (set one at /keystatic → Business details)");
}

// Every string in a content file, however deeply nested.
function strings(value) {
  if (typeof value === "string") return [value];
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

const files = [
  ["settings.json", settings],
  ...readdirSync(new URL("content/pages/", root))
    .filter((n) => n.endsWith(".json"))
    .map((n) => [n, JSON.parse(readFileSync(new URL(`content/pages/${n}`, root), "utf8"))]),
];
for (const [name, data] of files) {
  for (const text of strings(data)) {
    // Square-bracket placeholders like "[Business name]", but not [links](/page).
    for (const m of text.matchAll(/\[([^\]]+)\](?!\()/g)) problems.push(`${name}: placeholder "${m[0]}"`);
    // The starter photos that ship with the template.
    if (/\/placeholder\.(jpe?g|png|webp)$/i.test(text)) problems.push(`${name}: placeholder photo ${text}`);
  }
}

if (problems.length) {
  console.error(`Not ready to launch (${problems.length}):\n- ` + problems.join("\n- "));
  process.exit(1);
}
console.log("Launch check passed.");

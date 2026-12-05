// Scan tracked and new (non-ignored) text files for credential-like strings. Part of `npm run check`.
// Adapted from RevOS and Care & Feeding. Add personal-data patterns (emails, phones) if the project needs them.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";

const PATTERNS = [
  ["Bearer token literal", /Bearer\s+[A-Za-z0-9._-]{20,}/],
  ["API key", /\b(re|sk|rk|pk|ghp|gho|github_pat|sk-ant|whsec)_[A-Za-z0-9_-]{16,}/],
  ["Supabase secret key", /\bsb_secret_[A-Za-z0-9_-]{16,}/],
  ["JWT", /eyJhbGciOi[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}/],
  ["AWS access key", /\bAKIA[0-9A-Z]{16}\b/],
  ["Private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["Postgres URL with password", /postgres(?:ql)?:\/\/[^:\s"']+:(?!\[|CHANGE_ME|password@)[^@\s"']{6,}@/],
];
const BINARY = /\.(png|jpe?g|webp|avif|gif|ico|woff2?|ttf|otf|eot|pdf|mp3|mp4|mov|webm|zip|gz|wasm)$/i;
const SKIP = (f) => BINARY.test(f) || f.endsWith("package-lock.json") || f.endsWith("check-secrets.mjs");

let files = [];
try {
  files = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], { encoding: "utf8" })
    .split("\n")
    .filter((f) => f && !SKIP(f));
} catch {
  console.error("check-secrets: run inside a git repository.");
  process.exit(1);
}

let findings = 0;
for (const f of files) {
  if (!existsSync(f) || statSync(f).isDirectory()) continue;
  const text = readFileSync(f, "utf8");
  for (const [name, re] of PATTERNS) {
    for (const m of text.matchAll(new RegExp(re.source, "g"))) {
      findings++;
      console.log(`${f}: ${name}: ${m[0].slice(0, 8)}…`);
    }
  }
}
console.log(findings ? `${findings} potential secret(s). Remove them before committing.` : `No secrets found in ${files.length} files.`);
process.exitCode = findings ? 1 : 0;

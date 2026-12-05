# Marketing / service-business site starter

A small, fast website for a local or service business: Home, Services, About and Contact, every word and photo editable at `/keystatic`, a contact form that emails you, and search engines kept out until launch day. Extracted from the Wax Poetic Hi-Fi and Care & Feeding sites (see `docs/PATTERNS.md` in DECB).

## What you get

- **Next.js 16 + Tailwind 4** on Vercel, every page statically built
- **Keystatic editor** at `/keystatic`: edits commit to GitHub and redeploy in about a minute
- **Contact form** → email through Resend, with a spam honeypot and duplicate protection; shows an honest error until email is set up
- **"To confirm" badges** for missing details, and `npm run launch-check`, which lists every placeholder, missing env var and starter photo
- **Search engines blocked** until `NEXT_PUBLIC_SITE_LIVE=true`
- **SEO and AI visibility:** per-page titles and descriptions, LocalBusiness structured data, sitemap, robots, and `/llms.txt`
- **Phone-first layout:** full-screen menu, sticky call-to-action bar, larger type
- **Claude kit:** `CLAUDE.md`, `docs/STATUS|ROADMAP|DECISIONS.md`, `content-editor` and `site-qa` agents, `npm run check` with a secret scan

## Start a new site

1. Copy this folder out of a DECB checkout into a new repo:
   ```bash
   cp -r DECB/templates/marketing-site my-site
   cd my-site && git init && npm install
   ```
2. `npm run dev`, open http://localhost:3000/keystatic and fill in **Business details** and each page. Replace the three starter photos.
3. Restyle: brand colours in `src/app/globals.css`, fonts in `src/app/(site)/layout.tsx`, menus and the header button in `src/lib/data.ts`.
4. Fill in `CLAUDE.md` and `docs/`.

## Deploy

1. Push to GitHub and import the repo in Vercel.
2. Set `NEXT_PUBLIC_SITE_URL`. For the contact form, set `RESEND_API_KEY`, `EMAIL_FROM` (a verified Resend domain) and `EMAIL_STAFF_TO`.
3. Connect the live editor once: follow [CMS.md](CMS.md).
4. Launch day: `npm run launch-check` with production env vars, then set `NEXT_PUBLIC_SITE_LIVE=true` and redeploy.

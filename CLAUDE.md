# AI Training Course website: instructions for Claude Code

An online, hands-on course that teaches people to use AI tools at work. Draft copy only: instructor, format, price, dates and testimonials are still to confirm. Product owner: Daniel.

Built from the DECB marketing-site template (Wax Poetic Hi-Fi + Care & Feeding setup).

## Layout

```
content/              Every page's words, plus business details (JSON, edited at /keystatic)
public/media/site/    Photos uploaded through /keystatic
keystatic.config.ts   Editor forms
src/app/(site)/       Pages: Home, Services, About, Contact
src/app/api/contact/  Contact form → email via Resend (honeypot, idempotency key)
src/app/llms.txt/     Plain summary for AI assistants
src/components/       Header, Footer, Photo, CtaBand, ContactForm, Linked, Pending, Accent
src/lib/data.ts       Site settings, menus and the header button
docs/                 STATUS.md, ROADMAP.md, DECISIONS.md
```

## Commands

- `npm ci`, `npm run dev` (editor at http://localhost:3000/keystatic), `npm run build`, `npm start`
- `npm run check`: typecheck + secret scan + build. **Must pass before every commit.**
- `npm run launch-check`: blocks a production launch while env vars, contact details, `[placeholder]` text or placeholder photos remain.

## Rules

- **Content lives in `content/`**, never hard-coded in components, so the owner keeps full edit control.
- **Minimal:** one short line per item, few sections. Cut before you add.
- **Photos:** real photos from the owner only. Never AI-generated or stock unless the owner says so. Strip location data (`-strip`). Blur or crop out strangers.
- **Privacy:** testimonials use first names or descriptions unless the client agreed to more.
- **Placeholders** are written in square brackets so `launch-check` catches them.
- **Secrets** live only in Vercel environment variables. `.env.example` holds names and placeholders only.
- **Search engines** stay out until `NEXT_PUBLIC_SITE_LIVE=true`.
- Restyle through the tokens in `src/app/globals.css` and the fonts in `src/app/(site)/layout.tsx`.

## Working rules

- Small, reviewable commits. Run `npm run check` before committing.
- Keep `docs/STATUS.md` (done, exact verification, gaps, next action), `docs/ROADMAP.md` and `docs/DECISIONS.md` current.
- Ask before spending money, buying a domain, pointing DNS, or anything else outside the repo.
- Never invent passing checks or deployed URLs.

## Specialist agents (`.claude/agents/`)

- `content-editor`: every copy or photo change goes through it.
- `site-qa`: browser check of every page on phone and desktop before "done".

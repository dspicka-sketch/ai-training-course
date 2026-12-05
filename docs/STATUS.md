# Status

What is built and verified right now. Update at the end of every working session.

## Done
- Starter pages: Home, Services, About, Contact (from the DECB marketing-site template)
- Live at https://ai-training-course-sigma.vercel.app (hidden from search until NEXT_PUBLIC_SITE_LIVE=true)
- Keystatic editor at /keystatic commits to this repo through the GitHub App `ai-training-course-editor` (owner saved a home page edit, commit 3d7f764)
- Course is "Introduction to Ethical AI"; instructor Daniel Spicka (bio on Home and About)
- Services lists five draft ethics lessons (to develop with the owner)
- Online sign-up only: no phone number anywhere; contact form asks for name and email (email required)

## Verification
- 2026-12-05: `npm run check` passes (typecheck, secret scan, build); launch-check passes with production env set
- Not looked at in a browser by Claude: rendered pages
- Contact form email confirmed working by the owner (sender signup@mail.waxpoetichifi.com)

## Gaps
- Price, dates and class size are not on the site (not confirmed); About has no photo yet (add at /keystatic, the page hides the photo slot until then)
- No testimonials yet (section hidden when empty)
- Site URL is the Vercel alias ai-training-course-sigma.vercel.app; no custom domain yet

## Next action
Owner adds an About photo, price and dates, and any real testimonials at /keystatic.

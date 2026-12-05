# Status

What is built and verified right now. Update at the end of every working session.

## Done
- Starter pages: Home, Services, About, Contact (from the DECB marketing-site template)
- Live at https://ai-training-course-sigma.vercel.app (hidden from search until NEXT_PUBLIC_SITE_LIVE=true)
- Keystatic editor at /keystatic commits to this repo through the GitHub App `ai-training-course-editor` (owner saved a home page edit, commit 3d7f764)
- Course is "Introduction to Ethical AI"; instructor Daniel Spicka (bio on Home and About)
- Online sign-up only: no phone number anywhere; contact form asks for name and email (email required)

## Verification
- 2026-12-05: `npm run check` passes (typecheck, secret scan, build)
- Not tested: contact form email delivery (Resend not set up), sign-up flow end to end

## Gaps
- Contact form email: RESEND_API_KEY, EMAIL_FROM, EMAIL_STAFF_TO not set in Vercel
- Remaining placeholders: About format paragraph and photo, testimonial; Services and Home copy still describe a general AI course, not ethics
- Home SEO description says "inperson" (typo; confirm in-person vs online)

## Next action
Owner confirms format, price and dates; set up contact email; reword Services topics for ethics.

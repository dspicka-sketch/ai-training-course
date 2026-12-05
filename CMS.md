# Editing the site (Keystatic)

The words and photos on every page can be changed without touching code, at
**/keystatic** on the site (for example https://YOUR-SITE.vercel.app/keystatic).

## How to make a change

1. Go to `/keystatic` and click **Sign in with GitHub**.
2. Pick a page on the left, such as **Home** or **Services**, or **Business details** for the name, phone and email.
3. Change the text, or click **Choose file** to replace a photo. Fill in the
   photo description too: it is read aloud by screen readers and helps Google.
4. Click **Save** at the top right.
5. Wait about a minute. Vercel rebuilds the site and the change is live.

Each save is recorded in GitHub, so any change can be undone later.

### Links inside text

Paragraphs that say so under their label can hold links:

```
[Get in touch](/contact) to ask about anything else.
```

The words in square brackets are what people see; the address in round
brackets is where it goes. Use `/page` for pages on this site and a full
`https://...` address for other websites.

### Placeholders

Text in square brackets without a link after it, like `[Business name]`, is a
placeholder. So are the starter photos named `placeholder.jpg`.
`npm run launch-check` lists every one that is left.

Menus and buttons stay in the code (`src/lib/data.ts`).

## One-time setup: connect GitHub (about 10 minutes)

The live editor saves through a small GitHub App that you own. Until it is set
up, `/keystatic` on the live site shows "The content editor isn't connected
yet". Do these once, in order.

### 1. Create the GitHub App

1. Open https://github.com/settings/apps/new.
2. **GitHub App name:** for example `My Site Editor`.
3. **Homepage URL:** `https://YOUR-SITE.vercel.app/keystatic`
4. **Callback URL:** `https://YOUR-SITE.vercel.app/api/keystatic/github/oauth/callback`.
   Click **Add Callback URL** to add `https://YOUR-DOMAIN/api/keystatic/github/oauth/callback` too.
5. Tick **Request user authorization (OAuth) during installation**.
6. Under **Webhook**, untick **Active**.
7. Under **Permissions → Repository permissions**, set **Contents** to
   **Read and write** and **Pull requests** to **Read-only**.
8. Leave **Only on this account** selected and click **Create GitHub App**.

### 2. Copy three values from the new app's page

- **Client ID** (near the top).
- A **client secret**: click **Generate a new client secret** and copy it right
  away. GitHub only shows it once.
- The app's short name from the page address: in
  `github.com/settings/apps/my-site-editor`, it is `my-site-editor`.

### 3. Install it on the site's repository

On the app's page, click **Install App**, choose **Only select repositories**,
pick this site's repo, and click **Install**.

### 4. Add the values to Vercel

In Vercel, open the project, then **Settings → Environment Variables**, and add
these for **Production** (and **Preview** if you want to edit from previews):

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO` | this repo as `owner/name` |
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` | the app's short name |
| `KEYSTATIC_GITHUB_CLIENT_ID` | the Client ID |
| `KEYSTATIC_GITHUB_CLIENT_SECRET` | the client secret |
| `KEYSTATIC_SECRET` | any long random string (it signs the login cookie): `openssl rand -hex 32` |

Then redeploy. After that, `/keystatic` on the live site asks you to sign in with GitHub.

Never put these values in the code; they live only in Vercel.

## For developers

- Content lives in `content/` as JSON, with photos under `public/media/site/`.
  `keystatic.config.ts` defines the editor's forms; `src/lib/content.ts` gives
  pages typed imports, so every page stays statically built.
- `npm run dev`, then http://localhost:3000/keystatic, edits the files on
  disk directly (no GitHub sign-in needed).
- To add an editable field: add it to the page's schema in
  `keystatic.config.ts`, add the value to the matching JSON file, and use it
  from `src/lib/content.ts` in the page.
- A text field marked for links is rendered with `<Linked text={...} />`.

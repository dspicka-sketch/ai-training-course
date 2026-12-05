import type { Metadata } from "next";
import { editorReady } from "../../../../keystatic.config";
import KeystaticApp from "./keystatic";

// The content editor gets its own page shell, without the site's header,
// footer and styles, and is never indexed.
export const metadata: Metadata = {
  title: "Site editor",
  robots: { index: false, follow: false },
};

export default function KeystaticLayout() {
  return (
    <html lang="en">
      <body>
        {editorReady ? (
          <KeystaticApp />
        ) : (
          <main style={{ fontFamily: "system-ui, sans-serif", maxWidth: 520, margin: "15vh auto", padding: 16 }}>
            <h1>The content editor isn&apos;t connected yet</h1>
            <p>
              It needs a one-time GitHub connection before edits can be saved from the live
              site. The steps are in CMS.md in the site&apos;s code.
            </p>
          </main>
        )}
      </body>
    </html>
  );
}

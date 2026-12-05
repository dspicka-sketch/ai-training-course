import { Fragment } from "react";

// Headline helper. Words wrapped in *asterisks* in the content editor are set
// in accent italic: "Good work, *done well.*". With `stack`, the italic part
// starts on its own line. Without asterisks the headline renders as plain text.
export function Accent({ text, stack = false }: { text: string; stack?: boolean }) {
  const parts = text.split(/\*([^*]+)\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <Fragment key={i}>
            {stack && <br />}
            <em className="text-accent">{part}</em>
          </Fragment>
        ) : (
          <Fragment key={i}>{stack ? part.trimEnd() : part}</Fragment>
        ),
      )}
    </>
  );
}

// The same headline without the asterisks, for labels and metadata.
export const plainTitle = (text: string) => text.replace(/\*/g, "");

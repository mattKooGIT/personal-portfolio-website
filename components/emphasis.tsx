import { Fragment } from "react";

/** Renders text where *starred* words are set in serif italic, in full-strength ink. */
export function Emphasis({ text }: { text: string }) {
  return text.split(/(\*[^*]+\*)/).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") ? (
      <em key={i} className="font-serif text-[1.12em] leading-none italic text-fg">
        {part.slice(1, -1)}
      </em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

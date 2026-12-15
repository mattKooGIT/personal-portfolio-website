type Props = {
  text: string;
  as?: "h1" | "h2" | "p";
  className?: string;
};

/** A heading whose words rise one after another out of a hidden slot (CSS only). */
export function RiseWords({ text, as: Tag = "h1", className }: Props) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <Tag className={className}>
      {/* Screen readers get the phrase once, as plain text; the animated words are visual only. */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={i}>
            <span className="rise-mask">
              <span
                className="rise-word"
                style={{ "--i": i } as React.CSSProperties}
              >
                {word}
              </span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}

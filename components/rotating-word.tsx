"use client";

import { useEffect, useState } from "react";

/**
 * Cycles through `words` in one slot, sliding each new word up into place.
 * Screen readers get all the words at once; visitors who prefer reduced
 * motion see them joined with "and", without movement.
 */
export function RotatingWord({
  words,
  interval = 2600,
  className = "",
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [reduced, setReduced] = useState(false);
  const allWords = words.join(" and ");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading a browser-only setting after mount
      setReduced(true);
      return;
    }
    const timer = setInterval(() => {
      setIndex((current) => {
        setPrevious(current);
        return (current + 1) % words.length;
      });
    }, interval);
    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <span className={className}>
      <span className="sr-only">{allWords}</span>
      <span aria-hidden="true" className="inline-grid overflow-hidden align-bottom">
        {previous !== null && !reduced && (
          <span key={`out-${index}`} className="animate-rotate-out [grid-area:1/1]">
            {words[previous]}
          </span>
        )}
        <span
          key={`in-${index}`}
          data-testid="rotating-current"
          className={`[grid-area:1/1] ${previous !== null && !reduced ? "animate-rotate-in" : ""}`}
        >
          {reduced ? allWords : words[index]}
        </span>
      </span>
    </span>
  );
}

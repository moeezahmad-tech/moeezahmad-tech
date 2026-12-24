"use client";

import { useEffect, useState } from "react";

/**
 * Cycles through `words` with a slide/blur transition.
 * All words share one grid cell, so the width never jumps and nothing shifts.
 * Screen readers get only the first word.
 */
export default function RotatingText({
  words,
  interval = 2600,
  className = "",
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % words.length),
      interval
    );
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className={`rotating-text ${className}`}>
      <span className="sr-only">{words[0]}</span>
      {words.map((word, i) => (
        <span
          key={word}
          aria-hidden="true"
          className={`rotating-word${i === index ? " is-active" : ""}${
            i === (index - 1 + words.length) % words.length ? " is-leaving" : ""
          }`}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

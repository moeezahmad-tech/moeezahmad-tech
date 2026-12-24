const words = [
  "Full-Stack Development",
  "AI Engineering",
  "Automation Systems",
  "Next.js Websites",
  "Technical SEO",
  "Brand-Focused Design",
];

/** Tilted, full-bleed band of large scrolling text (two rows, opposite directions). */
export default function TextBand() {
  const row = (reverse: boolean) => (
    <div className={`text-band-row${reverse ? " is-reverse" : ""}`}>
      {[0, 1].map((copy) => (
        <ul key={copy} className="text-band-track" aria-hidden={copy === 1 ? "true" : undefined}>
          {words.map((w) => (
            <li key={w}>
              {w}
              <i className="bi bi-asterisk"></i>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );

  return (
    <section className="text-band" aria-label="What I do">
      <div className="text-band-strip">{row(false)}</div>
      <div className="text-band-strip is-outline" aria-hidden="true">
        {row(true)}
      </div>
    </section>
  );
}

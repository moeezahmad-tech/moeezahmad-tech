const stack = [
  { name: "Next.js", icon: "bi-lightning-charge-fill" },
  { name: "React", icon: "bi-atom" },
  { name: "TypeScript", icon: "bi-braces" },
  { name: "JavaScript", icon: "bi-filetype-js" },
  { name: "Node.js", icon: "bi-hdd-stack-fill" },
  { name: "Tailwind CSS", icon: "bi-wind" },
  { name: "Claude AI", icon: "bi-stars" },
  { name: "AI Agents", icon: "bi-cpu-fill" },
  { name: "RAG Pipelines", icon: "bi-diagram-3-fill" },
  { name: "WhatsApp Cloud API", icon: "bi-whatsapp" },
  { name: "MongoDB", icon: "bi-database-fill" },
  { name: "MySQL", icon: "bi-database" },
  { name: "Vercel", icon: "bi-triangle-fill" },
  { name: "Cloudflare", icon: "bi-cloud-fill" },
  { name: "AWS", icon: "bi-cloud-arrow-up-fill" },
  { name: "Git & GitHub", icon: "bi-git" },
  { name: "Technical SEO", icon: "bi-graph-up-arrow" },
];

/** Infinite, pausable tech-stack ticker. Pure CSS animation, no JS. */
export default function TechMarquee() {
  return (
    <section className="tech-marquee" aria-label="Technologies I work with" data-aos="fade-up">
      <p className="tech-marquee-label">Technologies I build with</p>
      <div className="tech-marquee-viewport">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="tech-marquee-track"
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {stack.map((item) => (
              <li key={item.name} className="tech-chip">
                <i className={`bi ${item.icon}`}></i>
                {item.name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

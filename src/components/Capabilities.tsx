export default function Capabilities() {
  return (
    <section className="capabilities-section" id="about" data-aos="fade-up">
      <div className="capabilities-info">
        <h2>Prepare to be blown away!</h2>
        <p>
          Step into the code dojo, where your website transforms from
          &ldquo;just functional&rdquo; to &ldquo;holy smokes, this is
          fast!&rdquo; From forgotten landing pages to high-performance web
          apps, I turn tech headaches into seamless digital experiences—no
          magic, just clean code.
        </p>

        <ul className="skills-checklist">
          <li>
            <i className="bi bi-check-circle-fill"></i> Custom website development
          </li>
          <li>
            <i className="bi bi-check-circle-fill"></i> Responsive &amp; mobile-first
          </li>
          <li>
            <i className="bi bi-check-circle-fill"></i> Full-stack web applications
          </li>
          <li>
            <i className="bi bi-check-circle-fill"></i> Performance optimization
          </li>
        </ul>
      </div>

      <div className="capabilities-visual">
        <img loading="lazy" decoding="async" src="/images/work.webp" alt="Work showcase illustration" />
      </div>
    </section>
  );
}


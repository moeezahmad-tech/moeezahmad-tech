import Link from "next/link";
import RotatingText from "@/components/RotatingText";
import CountUp from "@/components/CountUp";
import TechMarquee from "@/components/TechMarquee";
import HeroToasts from "@/components/HeroToasts";

export default function Hero() {
  return (
    <>
      <section className="hero-section" id="hero">
        {/* Animated ambient background */}
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-blob hero-blob-1"></span>
          <span className="hero-blob hero-blob-2"></span>
          <span className="hero-blob hero-blob-3"></span>
          <span className="hero-grid"></span>
        </div>

        <div className="hello-badge hero-available" data-aos="fade-down">
          <span className="live-dot"></span> Available for new projects
        </div>

        {/* Headline */}
        <h1 className="hero-title" data-aos="fade-up" data-aos-delay="100">
          I&apos;m <span className="name-highlight">Moeez Ahmad,</span>
          <br />
          <RotatingText
            className="hero-role"
            words={[
              "Full-Stack AI Engineer",
              "Software Engineer",
              "AI Automation Builder",
            ]}
          />
        </h1>

        <p className="hero-subtitle" data-aos="fade-up" data-aos-delay="250">
          I build scalable websites, AI-powered tools, and SEO-driven digital products
          that help businesses and creators turn ideas into real results.
        </p>

        {/* Hero Showcase Grid (Left widget, Center Arch Portrait, Right widget) */}
        <div className="hero-showcase">
          {/* Left Quote Card & Client Stats */}
          <div className="hero-left-widget" data-aos="fade-right" data-aos-delay="400">
            <div className="hero-quote-card float-soft">
              <span className="quote-icon">
                <i className="bi bi-quote"></i>
              </span>
              <p>
                &ldquo;Moeez&apos;s exceptional full-stack and AI engineering ensured our project&apos;s success. Highly recommended!&rdquo;
              </p>
            </div>

            <div className="hero-stat-card">
              <div className="stat-num">
                <CountUp to={200} suffix="+" />
              </div>
              <div className="stat-label">Projects Completed &bull; 50+ Clients</div>
            </div>
          </div>

          {/* Center: blue gradient frame + cutout photo + action buttons */}
          <div className="hero-center-portrait portrait-stage">
            <div className="arch-glow" aria-hidden="true"></div>

            {/* Animated ring + blue frame behind the cutout (matches the
                radial #006eda → #0056b3 brand gradient) */}
            <div className="portrait-ring portrait-ring-glow" aria-hidden="true"></div>
            <div className="portrait-ring" aria-hidden="true"></div>
            <div className="portrait-frame" aria-hidden="true">
              <span className="frame-dots"></span>
              <span className="frame-particles">
                  <span style={{ "--x": "8%", "--d": "9s", "--delay": "0s", "--s": "4px" } as React.CSSProperties}></span>
                  <span style={{ "--x": "18%", "--d": "12s", "--delay": "-3s", "--s": "3px" } as React.CSSProperties}></span>
                  <span style={{ "--x": "27%", "--d": "10s", "--delay": "-6s", "--s": "5px" } as React.CSSProperties}></span>
                  <span style={{ "--x": "38%", "--d": "13s", "--delay": "-1s", "--s": "3px" } as React.CSSProperties}></span>
                  <span style={{ "--x": "52%", "--d": "11s", "--delay": "-8s", "--s": "4px" } as React.CSSProperties}></span>
                  <span style={{ "--x": "63%", "--d": "14s", "--delay": "-4s", "--s": "3px" } as React.CSSProperties}></span>
                  <span style={{ "--x": "74%", "--d": "10s", "--delay": "-2s", "--s": "5px" } as React.CSSProperties}></span>
                  <span style={{ "--x": "84%", "--d": "12s", "--delay": "-7s", "--s": "3px" } as React.CSSProperties}></span>
                  <span style={{ "--x": "92%", "--d": "9s", "--delay": "-5s", "--s": "4px" } as React.CSSProperties}></span>
                  <span style={{ "--x": "46%", "--d": "15s", "--delay": "-10s", "--s": "2px" } as React.CSSProperties}></span>
              </span>
              <span className="frame-shine"></span>
            </div>

            {/* Orbiting tech chips (desktop only) */}
            <span className="orbit-chip orbit-chip-1" aria-hidden="true">
              <i className="bi bi-lightning-charge-fill"></i> Next.js
            </span>
            <span className="orbit-chip orbit-chip-2" aria-hidden="true">
              <i className="bi bi-cpu-fill"></i> AI Agents
            </span>
            <span className="orbit-chip orbit-chip-3" aria-hidden="true">
              <i className="bi bi-braces"></i> TypeScript
            </span>

            <HeroToasts />

            <div className="portrait-img-wrapper">
              <img
                src="/images/me-hero.webp"
                alt="Moeez Ahmad - Full-Stack AI Engineer & Software Engineer"
                width={1000}
                height={1301}
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <div className="hero-actions-container">
              <Link href="/projects" className="btn-primary-pill magnetic">
                View Projects <i className="bi bi-arrow-up-right"></i>
              </Link>
              <Link href="/contact" className="btn-secondary-pill magnetic">
                Work With TechKreative
              </Link>
            </div>
          </div>

          {/* Right Rating, Roles & Experience Box */}
          <div className="hero-right-widget" data-aos="fade-left" data-aos-delay="400">
            <div className="hero-rating-box float-soft float-delay">
              <div className="stars">
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
              </div>
              <div className="exp-num">
                <CountUp to={5} suffix="+" /> Years
              </div>
              <div className="exp-label">Web &amp; Digital Experience</div>
            </div>

            {/* Structured Role Badges Card */}
            <div className="hero-roles-widget-box">
              <div className="hero-role-pill-item">
                <i className="bi bi-briefcase-fill" style={{ color: "var(--primary-blue)" }}></i>
                <div>
                  <strong>Software Engineer</strong>
                  <span>@ SolnetInfo</span>
                </div>
              </div>
              <div className="hero-role-pill-item">
                <i className="bi bi-rocket-takeoff-fill" style={{ color: "#006eda" }}></i>
                <div>
                  <strong>Lead Developer</strong>
                  <span>@ TechKreative</span>
                </div>
              </div>
            </div>

            <a
              href="https://www.linkedin.com/in/moeezahmad-tech/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-badge-pill"
              style={{ cursor: "pointer", textDecoration: "none" }}
            >
              <i className="bi bi-linkedin"></i> Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="trust-strip" data-aos="fade-up" data-aos-delay="200">
        <a
          href="https://www.techkreative.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="trust-item"
        >
          <i className="bi bi-rocket-takeoff"></i>
          <span>
            <strong>Lead Developer</strong>
            <small>TechKreative</small>
          </span>
        </a>
        <div className="trust-item">
          <i className="bi bi-building-gear"></i>
          <span>
            <strong>Software Engineer</strong>
            <small>SolnetInfo</small>
          </span>
        </div>
        <a
          href="https://colormagic.techkreative.com/open-source.html"
          target="_blank"
          rel="noopener noreferrer"
          className="trust-item"
        >
          <i className="bi bi-palette2"></i>
          <span>
            <strong>Color Magic</strong>
            <small>Open-source tool</small>
          </span>
        </a>
        <div className="trust-item">
          <i className="bi bi-mortarboard-fill"></i>
          <span>
            <strong>UET Lahore</strong>
            <small>Education</small>
          </span>
        </div>
      </section>

      <TechMarquee />
    </>
  );
}

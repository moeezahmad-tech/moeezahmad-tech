"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface ProjectItem {
  title: string;
  category: "all" | "fullstack" | "portfolios" | "ai";
  categoryLabel: string;
  desc: string;
  image: string;
  link: string;
}

const allProjects: ProjectItem[] = [
  {
    title: "TechKreative Platform",
    category: "fullstack",
    categoryLabel: "Agency Platform",
    desc: "Modern digital agency website featuring high-performance architecture, clean service showcases, and fast response times.",
    image: "/images/projects/p (1).webp",
    link: "https://techkreative.com",
  },
  {
    title: "Real Estate Blue",
    category: "fullstack",
    categoryLabel: "Web Portal",
    desc: "Contemporary real estate property listing portal with advanced filtering, sleek cards, and responsive property views.",
    image: "/images/projects/p (9).webp",
    link: "https://projects.techkreative.com/real%20estate%20blue/index.html",
  },
  {
    title: "Real Estate Prime",
    category: "fullstack",
    categoryLabel: "Commercial Portal",
    desc: "Luxury residential and commercial property showcase with intuitive catalog navigation and high-conversion lead funnels.",
    image: "/images/projects/p (10).webp",
    link: "https://projects.techkreative.com/real%20Estate/index.html",
  },
  {
    title: "HypeLink",
    category: "fullstack",
    categoryLabel: "Creator Web App",
    desc: "Bio link aggregating platform with vibrant customizable themes, fast loading, and interactive widgets for digital creators.",
    image: "/images/projects/p (2).webp",
    link: "https://projects.techkreative.com/HypeLink/index.html",
  },
  {
    title: "Abdul Mutalib Portfolio",
    category: "portfolios",
    categoryLabel: "Developer Portfolio",
    desc: "Clean, interactive developer personal website designed for high credibility, client conversion, and rapid visual clarity.",
    image: "/images/projects/p (3).webp",
    link: "https://abdulmutalib.page.gd",
  },
  {
    title: "AK Executive Travel",
    category: "fullstack",
    categoryLabel: "Booking Platform",
    desc: "Premium chauffeur and executive travel booking platform based in the United Kingdom with streamlined booking workflows.",
    image: "/images/projects/p (4).webp",
    link: "https://akexecutivetravel.co.uk/",
  },
  {
    title: "Husnain Umar Portfolio",
    category: "portfolios",
    categoryLabel: "Demo Portfolio",
    desc: "Modern demo portfolio website crafted for Husnain Umar with clean layout, responsive design, and clear visual hierarchy.",
    image: "/images/projects/images (6).webp",
    link: "https://projects.techkreative.com/husnain_umer/index.html",
  },
];

const aiRoadmap = [
  { title: "AI Website-Copy Generator", desc: "On-brand website copy for small businesses and agencies.", icon: "bi-file-text-fill" },
  { title: "SEO Content Brief Generator", desc: "Keyword research turned into structured content plans.", icon: "bi-search" },
  { title: "LinkedIn Post Generator", desc: "Hooks, carousels and formatting for personal brands.", icon: "bi-linkedin" },
  { title: "Color Magic AI Assistant", desc: "Describe a mood and get a matching palette.", icon: "bi-palette2" },
  { title: "AI FAQ & Support Chatbot", desc: "Instant website answers grounded in your own content.", icon: "bi-chat-dots-fill" },
  { title: "Client-Proposal Generator", desc: "Scope, timeline and budget drafts in minutes.", icon: "bi-briefcase-fill" },
];

const enterpriseProducts = [
  {
    slug: "waqtai-whatsapp-ai",
    name: "WaqtAI",
    tagline: "WhatsApp-first AI operating system for service businesses",
    desc: "A 24/7 WhatsApp assistant that handles bookings, reminders and payment follow-ups, with a web control plane for owners and staff.",
    icon: "bi-whatsapp",
    tone: "green",
    features: [
      { icon: "bi-calendar-check-fill", label: "Scheduling & bookings" },
      { icon: "bi-bell-fill", label: "Smart reminders" },
      { icon: "bi-cash-stack", label: "Payment tracking" },
      { icon: "bi-speedometer2", label: "Web control plane" },
    ],
    tech: ["WhatsApp Cloud API", "AI Agents", "Node.js"],
  },
  {
    slug: "hisaab-ai-tax-platform",
    name: "Hisaab AI",
    tagline: "AI-native tax intelligence for Pakistan (FBR / IRIS)",
    desc: "Pairs a deterministic tax engine with a multi-agent AI layer, so answers are fast, source-cited and auditable.",
    icon: "bi-calculator-fill",
    tone: "blue",
    features: [
      { icon: "bi-diagram-3-fill", label: "Multi-agent AI" },
      { icon: "bi-book-fill", label: "Cited tax knowledge" },
      { icon: "bi-table", label: "Tax table engine" },
      { icon: "bi-shield-check", label: "Audit-risk checks" },
    ],
    tech: ["React & TypeScript", "Anthropic Claude", "RAG"],
  },
];

const paletteSwatches = ["#0B1F3A", "#006EDA", "#22C55E", "#F59E0B", "#EF4444"];

const filters = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Web Apps" },
  { id: "portfolios", label: "Portfolios" },
];

const countFor = (id: string) =>
  id === "all" ? allProjects.length : allProjects.filter((p) => p.category === id).length;

export default function ProjectsView() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredProjects =
    activeFilter === "all"
      ? allProjects
      : allProjects.filter((p) => p.category === activeFilter);

  return (
    <div className="site-wrapper">
      <Navbar />

      <main>
        <section className="page-header-section" data-aos="fade-down">
          <span className="section-pill-tag">Portfolio</span>
          <h1>Projects I&apos;ve Built</h1>
          <p>Production AI systems, an open-source tool, and websites for businesses and creators.</p>
        </section>

        {/* Production AI (SolnetInfo) */}
        <section className="pj-section" aria-labelledby="pj-ai">
          <div className="pj-heading" data-aos="fade-up">
            <h2 id="pj-ai">Production AI Systems</h2>
            <p>Products I work on at SolnetInfo.</p>
          </div>

          <div className="pj-product-grid">
            {enterpriseProducts.map((p, idx) => (
              <article
                key={p.slug}
                className={`pj-product tone-${p.tone}`}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
              >
                <div className="pj-product-top">
                  <span className="pj-icon">
                    <i className={`bi ${p.icon}`}></i>
                  </span>
                  <div>
                    <h3>{p.name}</h3>
                    <span className="pj-tagline">{p.tagline}</span>
                  </div>
                </div>
                <p className="pj-desc">{p.desc}</p>
                <ul className="pj-features">
                  {p.features.map((f) => (
                    <li key={f.label}>
                      <i className={`bi ${f.icon}`}></i> {f.label}
                    </li>
                  ))}
                </ul>
                <div className="pj-product-foot">
                  <span className="pj-tech">{p.tech.join("  ·  ")}</span>
                  <Link href={`/projects/${p.slug}`} className="pj-link" aria-label={`Read the ${p.name} case study`}>
                    Case study <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Open source: Color Magic */}
        <section className="pj-spotlight" data-aos="fade-up" aria-labelledby="pj-cm">
          <div className="pj-spotlight-copy">
            <span className="pj-eyebrow">Open source</span>
            <h2 id="pj-cm">Color Magic</h2>
            <p>
              A fast color-palette generator for designers and developers. No sign-up and no tracking:
              everything runs in the browser.
            </p>
            <ul className="pj-checks">
              <li><i className="bi bi-check2"></i> 150+ curated palettes</li>
              <li><i className="bi bi-check2"></i> Five color-harmony modes</li>
              <li><i className="bi bi-check2"></i> Hex to color-name lookup</li>
            </ul>
            <div className="pj-actions">
              <a href="https://colormagic.techkreative.com" target="_blank" rel="noopener noreferrer" className="btn-primary-pill">
                Open Color Magic <i className="bi bi-arrow-up-right"></i>
              </a>
              <Link href="/projects/color-magic" className="pj-ghost-btn">Case study</Link>
            </div>
          </div>
          <div className="pj-palette" aria-hidden="true">
            {paletteSwatches.map((hex) => (
              <span key={hex} style={{ background: hex }}>
                <b>{hex}</b>
              </span>
            ))}
          </div>
        </section>

        {/* Websites */}
        <section className="pj-section" aria-labelledby="pj-clients">
          <div className="pj-heading pj-heading-row" data-aos="fade-up">
            <div>
              <h2 id="pj-clients">Websites</h2>
              <p>Business sites, web apps and portfolios. Open any card to visit it.</p>
            </div>
            <div className="pj-filters" role="group" aria-label="Filter projects">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={activeFilter === f.id}
                  className={activeFilter === f.id ? "active" : ""}
                  onClick={() => setActiveFilter(f.id)}
                >
                  {f.label} <span>{countFor(f.id)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid-modern">
            {filteredProjects.map((project, idx) => (
              <a
                key={project.title}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card-modern pj-site"
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 60}
              >
                <div className="project-img-holder">
                  <img loading="lazy" decoding="async" src={project.image} alt={`${project.title} website`} />
                </div>
                <div className="pj-site-body">
                  <div className="pj-site-title">
                    <div>
                      <span>{project.categoryLabel}</span>
                      <h3>{project.title}</h3>
                    </div>
                    <i className="bi bi-arrow-up-right"></i>
                  </div>
                  <p>{project.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Roadmap */}
        <section className="pj-section" aria-labelledby="pj-next">
          <div className="pj-heading" data-aos="fade-up">
            <h2 id="pj-next">What I&apos;m Exploring Next</h2>
            <p>AI product concepts on my roadmap.</p>
          </div>
          <ul className="pj-roadmap" data-aos="fade-up">
            {aiRoadmap.map((item) => (
              <li key={item.title}>
                <span className="pj-icon">
                  <i className={`bi ${item.icon}`}></i>
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="pj-cta" data-aos="fade-up">
          <div>
            <h2>Have a project in mind?</h2>
            <p>Tell me what you need and I&apos;ll help you plan and build it.</p>
          </div>
          <Link href="/contact" className="pj-cta-btn">
            Start a conversation <i className="bi bi-arrow-right"></i>
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

const toasts = [
  { icon: "bi-rocket-takeoff-fill", tone: "blue", title: "200+ projects delivered", sub: "Websites, apps & AI tools" },
  { icon: "bi-star-fill", tone: "amber", title: "5.0 client rating", sub: "Trusted by 50+ clients" },
  { icon: "bi-robot", tone: "violet", title: "AI systems in production", sub: "WaqtAI & Hisaab AI" },
  { icon: "bi-palette2", tone: "green", title: "Open-source creator", sub: "Color Magic · 10k+ palettes" },
];

/** Notification cards that pop in and out next to the hero portrait. */
export default function HeroToasts() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % toasts.length), 3400);
    return () => window.clearInterval(id);
  }, []);

  const t = toasts[index];

  return (
    <div className="hero-toast-slot" aria-hidden="true">
      <div key={index} className={`hero-toast tone-${t.tone}`}>
        <span className="hero-toast-icon">
          <i className={`bi ${t.icon}`}></i>
        </span>
        <span className="hero-toast-text">
          <strong>{t.title}</strong>
          <small>{t.sub}</small>
        </span>
        <span className="hero-toast-timer"></span>
      </div>
    </div>
  );
}

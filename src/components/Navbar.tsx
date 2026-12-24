"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const RING = 2 * Math.PI * 22; // back-to-top progress ring circumference

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);

  const closeMenu = () => setIsOpen(false);

  // Scroll progress bar + compact nav, throttled to one update per frame.
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? y / max : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (ringRef.current) {
        ringRef.current.style.strokeDashoffset = String(RING * (1 - ratio));
      }
      setScrolled(y > 24);
      setShowTop(y > 700);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Lock page scroll and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  return (
    <>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true"></div>
      <header className={`nav-container${scrolled ? " is-scrolled" : ""}`}>
        <nav className="nav-pill">
          <Link href="/" className="nav-brand">
            <img
              src="/images/logo.webp"
              alt="Moeez Ahmad"
              className="nav-logo-img"
              width={38}
              height={38}
            />
            <span>Moeez</span>
          </Link>

          <ul className="nav-links">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={isActive ? "active" : ""}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link href="/contact" className="nav-cta magnetic">
            Hire Me <i className="bi bi-arrow-up-right"></i>
          </Link>

          <button
            className="nav-toggle"
            id="menuToggle"
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobileMenu"
            onClick={() => setIsOpen(true)}
          >
            <i className="bi bi-list"></i>
          </button>
        </nav>
      </header>

      <button
        type="button"
        className={`back-to-top${showTop ? " is-visible" : ""}`}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg viewBox="0 0 50 50" aria-hidden="true">
          <circle className="btt-track" cx="25" cy="25" r="22" />
          <circle
            ref={ringRef}
            className="btt-ring"
            cx="25"
            cy="25"
            r="22"
            strokeDasharray={RING}
            strokeDashoffset={RING}
          />
        </svg>
        <i className="bi bi-arrow-up"></i>
      </button>

      {/* Mobile Fullscreen Menu Drawer */}
      <div
        className={`mobile-menu ${isOpen ? "active" : ""}`}
        id="mobileMenu"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <button
          className="close-btn"
          id="menuClose"
          aria-label="Close menu"
          onClick={closeMenu}
        >
          &times;
        </button>
        <ul className="mobile-menu-links">
          {navItems.map((item, i) => (
            <li key={item.label} style={{ "--i": i } as React.CSSProperties}>
              <Link href={item.href} className="mobile-link" onClick={closeMenu}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mobile-socials">
          <a
            href="https://www.linkedin.com/in/moeezahmad-tech/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <i className="bi bi-linkedin"></i>
          </a>
          <a
            href="https://github.com/moeezahmad-tech"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <i className="bi bi-github"></i>
          </a>
          <a
            href="https://www.youtube.com/@moeezahmad.techkreative"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
            <i className="bi bi-youtube"></i>
          </a>
          <a
            href="https://www.instagram.com/moeezahmad.tech/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <i className="bi bi-instagram"></i>
          </a>
          <a
            href="https://www.facebook.com/moeezahmad.tech"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <i className="bi bi-facebook"></i>
          </a>
          <a
            href="https://wa.me/923266037125"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <i className="bi bi-whatsapp"></i>
          </a>
        </div>
      </div>
    </>
  );
}

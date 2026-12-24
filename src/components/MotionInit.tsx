"use client";

import { useEffect } from "react";

/**
 * Site-wide motion layer (replaces the AOS library).
 *
 * - Scroll reveals: any element with `data-aos` (fade-up, fade-down, fade-left,
 *   fade-right, zoom-in) animates in once when it enters the viewport.
 *   `data-aos-delay` / `data-aos-duration` (ms) are honoured.
 * - Elements added later (client navigation, project filters) are picked up
 *   by a MutationObserver.
 * - Card spotlight: cards with `.spotlight` get --mx / --my CSS variables that
 *   follow the pointer.
 * - Tall screenshots inside project / service cards scroll on hover.
 *
 * The hidden state only applies under `html.js-motion`, which an inline script
 * in the layout sets before first paint, so content is never hidden without JS.
 */
export default function MotionInit() {
  useEffect(() => {
    const root = document.documentElement;

    /* ---------- Scroll reveals ---------- */
    // After the entrance finishes, `aos-done` drops the reveal transition so
    // the element's own hover transitions (and their timing) apply again.
    const reveal = (el: Element) => {
      if (el.classList.contains("aos-animate")) return;
      el.classList.add("aos-animate");
      const h = el as HTMLElement;
      const total =
        Number(h.dataset.aosDelay ? Math.min(Number(h.dataset.aosDelay), 150) : 0) +
        Number(h.dataset.aosDuration || 450);
      window.setTimeout(() => el.classList.add("aos-done"), total + 60);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Also reveal anything already scrolled past (e.g. scrolling before
          // hydration), otherwise it stays hidden above the viewport.
          if (entry.isIntersecting || entry.boundingClientRect.bottom <= 0) {
            reveal(entry.target);
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -3% 0px", threshold: 0.01 }
    );

    // Tracked per effect run (not via a DOM attribute): React Strict Mode and
    // Fast Refresh re-run this effect after disconnecting the old observer, so
    // a persistent "already prepared" marker would leave the new observer
    // watching nothing and every reveal stuck at opacity 0.
    const prepared = new WeakSet<HTMLElement>();
    const prepare = (el: HTMLElement) => {
      if (prepared.has(el) || el.classList.contains("aos-animate")) return;
      prepared.add(el);
      const delay = Number(el.dataset.aosDelay || 0);
      const duration = Number(el.dataset.aosDuration || 0);
      // Cap long stagger chains so late items never feel sluggish.
      if (delay) el.style.setProperty("--aos-delay", `${Math.min(delay, 150)}ms`);
      if (duration) el.style.setProperty("--aos-duration", `${duration}ms`);
      io.observe(el);
    };

    const scan = (scope: ParentNode) => {
      if (scope instanceof HTMLElement && scope.matches("[data-aos]")) prepare(scope);
      scope.querySelectorAll<HTMLElement>("[data-aos]").forEach(prepare);
    };

    scan(document);
    root.classList.add("motion-ready");

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) scan(node);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    /* ---------- Pointer effects (mouse devices only) ----------
       spotlight: --mx/--my follow the pointer inside `.spotlight` cards
       tilt:      `.tilt` cards rotate in 3D toward the pointer
       magnetic:  `.magnetic` buttons lean toward the pointer
       parallax:  `.portrait-stage` layers shift with the pointer (lerped)
       glow:      a soft blue light follows the cursor (lerped)            */
    const finePointer =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let glow: HTMLDivElement | null = null;
    let stage: HTMLElement | null = null; // re-queried after client navigation
    const target = { gx: -999, gy: -999, px: 0, py: 0 };
    const current = { gx: -999, gy: -999, px: 0, py: 0 };
    let raf = 0;
    let tiltCard: HTMLElement | null = null;
    let magnet: HTMLElement | null = null;

    const loop = () => {
      const k = 0.14;
      current.gx += (target.gx - current.gx) * k;
      current.gy += (target.gy - current.gy) * k;
      current.px += (target.px - current.px) * 0.08;
      current.py += (target.py - current.py) * 0.08;
      if (glow) glow.style.transform = `translate3d(${current.gx}px, ${current.gy}px, 0)`;
      if (stage) {
        stage.style.setProperty("--px", current.px.toFixed(3));
        stage.style.setProperty("--py", current.py.toFixed(3));
      }
      const settled =
        Math.abs(target.gx - current.gx) < 0.5 &&
        Math.abs(target.gy - current.gy) < 0.5 &&
        Math.abs(target.px - current.px) < 0.002 &&
        Math.abs(target.py - current.py) < 0.002;
      raf = settled ? 0 : requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const resetTilt = () => {
      if (!tiltCard) return;
      tiltCard.style.setProperty("--rx", "0deg");
      tiltCard.style.setProperty("--ry", "0deg");
      tiltCard = null;
    };
    const resetMagnet = () => {
      if (!magnet) return;
      magnet.style.translate = "";
      magnet = null;
    };

    const onPointerMove = (e: PointerEvent) => {
      const el = e.target as Element | null;

      const card = el?.closest<HTMLElement>(".spotlight");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }

      const tilt = el?.closest<HTMLElement>(".tilt") ?? null;
      if (tilt !== tiltCard) resetTilt();
      if (tilt) {
        tiltCard = tilt;
        const r = tilt.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.setProperty("--rx", `${(-ny * 7).toFixed(2)}deg`);
        tilt.style.setProperty("--ry", `${(nx * 9).toFixed(2)}deg`);
      }

      const mag = el?.closest<HTMLElement>(".magnetic") ?? null;
      if (mag !== magnet) resetMagnet();
      if (mag) {
        magnet = mag;
        const r = mag.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        mag.style.translate = `${(dx * 0.22).toFixed(1)}px ${(dy * 0.3).toFixed(1)}px`;
      }

      target.gx = e.clientX;
      target.gy = e.clientY;
      if (!stage?.isConnected) stage = document.querySelector<HTMLElement>(".portrait-stage");
      if (stage) {
        const r = stage.getBoundingClientRect();
        const nx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
        const ny = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
        target.px = Math.max(-1, Math.min(1, nx));
        target.py = Math.max(-1, Math.min(1, ny));
      }
      kick();
    };

    const onPointerLeaveWindow = () => {
      target.px = 0;
      target.py = 0;
      target.gx = -999;
      target.gy = -999;
      resetTilt();
      resetMagnet();
      kick();
    };

    if (finePointer) {
      glow = document.createElement("div");
      glow.className = "cursor-glow";
      glow.setAttribute("aria-hidden", "true");
      document.body.appendChild(glow);
      document.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeaveWindow);
    }

    /* ---------- Hover-scroll for tall screenshots ---------- */
    const onEnter = (e: Event) => {
      const card = (e.target as Element | null)?.closest?.(
        ".project-card-modern, .dark-service-card"
      );
      if (!card) return;
      const holder = card.querySelector<HTMLElement>(
        ".project-img-holder, .service-card-mockup"
      );
      const img = holder?.querySelector<HTMLImageElement>("img");
      if (!holder || !img) return;
      const dist = img.offsetHeight - holder.clientHeight;
      if (dist > 0) {
        img.style.setProperty("--scroll-y", `-${dist}px`);
        img.style.transitionDuration = `${Math.min(Math.max(dist / 65, 5), 12)}s`;
        img.style.transitionTimingFunction = "ease-in-out";
      }
    };
    document.addEventListener("mouseover", onEnter, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeaveWindow);
      document.removeEventListener("mouseover", onEnter);
      cancelAnimationFrame(raf);
      glow?.remove();
    };
  }, []);

  return null;
}

"use client";

import { useEffect } from "react";

/**
 * The page's scroll behaviour, in one place. It draws nothing.
 *
 * - `[data-reveal]` gains `data-in` the first time it scrolls into view
 *   (the CSS does the movement). The hidden starting state only applies
 *   once this has run (`data-ready` on the page root), so the page reads
 *   in full without JavaScript.
 * - `[data-play]` gains `data-playing` when most of it is in view: the
 *   phone's notifications start then.
 * - `[data-progress]` gets `--p`, 0 to 1, as it travels up the screen.
 *   One CSS variable per element per frame; the CSS turns it into the
 *   words lighting up, the cassette's tape winding across, and so on.
 * - The bottom "Get the app" bar shows once the first button has left
 *   the screen and hides again at the last one.
 */
export default function PageFx() {
  useEffect(() => {
    const root = document.getElementById("lagos");
    if (!root) return;
    root.setAttribute("data-ready", "");

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-in", "");
          reveal.unobserve(e.target);
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );
    root.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

    const play = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-playing", "");
          play.unobserve(e.target);
        }
      },
      { threshold: 0.5 },
    );
    root.querySelectorAll("[data-play]").forEach((el) => play.observe(el));

    // Scroll progress.
    const tracked = Array.from(
      root.querySelectorAll<HTMLElement>("[data-progress]"),
    );
    let raf = 0;
    const measure = () => {
      raf = 0;
      const vh = window.innerHeight || 1;
      for (const el of tracked) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        // 0 when its top reaches `from` of the way down the screen,
        // 1 when its bottom reaches `to`.
        const from = Number(el.dataset.from ?? 0.9) * vh;
        const to = Number(el.dataset.to ?? 0.45) * vh;
        const span = r.height + (from - to);
        const p = span <= 0 ? 1 : (from - r.top) / span;
        el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // The bottom bar.
    const bar = root.querySelector<HTMLElement>("[data-sticky]");
    const first = document.getElementById("lg-first-cta");
    const last = document.getElementById("get");
    let firstSeen = true;
    let lastSeen = false;
    const sync = () => {
      if (!bar) return;
      if (!firstSeen && !lastSeen) bar.setAttribute("data-show", "");
      else bar.removeAttribute("data-show");
    };
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === first) {
          // Above the screen = scrolled past; below it = not reached yet.
          firstSeen = e.isIntersecting || e.boundingClientRect.top > 0;
        }
        if (e.target === last) lastSeen = e.isIntersecting;
      }
      sync();
    });
    if (first) io.observe(first);
    if (last) io.observe(last);

    return () => {
      reveal.disconnect();
      play.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}

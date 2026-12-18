"use client";

import { useEffect } from "react";

/**
 * A gentle parallax for the page it sits on: every `.parallax-drift`
 * element moves a little slower than the page as it crosses the screen.
 * It sets `--parallax` on each, from -1 (just entering at the bottom) to
 * 1 (just leaving at the top); the CSS turns that into a small shift.
 * Nothing is scaled, and nothing moves for visitors who ask for reduced
 * motion.
 */
export function Parallax() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(
      document.querySelectorAll<HTMLElement>(".parallax-drift"),
    );
    let queued = 0;

    const update = () => {
      queued = 0;
      const screen = window.innerHeight;
      for (const item of items) {
        // Measured on the parent, which does not move, so the shift
        // never feeds back into itself.
        const { top, height } = (
          item.parentElement ?? item
        ).getBoundingClientRect();
        const progress = (screen - top) / (screen + height);
        item.style.setProperty(
          "--parallax",
          (Math.min(1, Math.max(0, progress)) * 2 - 1).toFixed(4),
        );
      }
    };
    const request = () => {
      queued ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(queued);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      for (const item of items) item.style.removeProperty("--parallax");
    };
  }, []);

  return null;
}

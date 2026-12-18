"use client";

import { useEffect } from "react";

/**
 * Drives the gentle parallax on a page. For every `.parallax-frame` it sets
 * `--parallax` from -1 (frame just entering at the bottom of the screen) to
 * 1 (just leaving at the top); the `.parallax` layer inside reads it.
 * Does nothing when the visitor asks for reduced motion.
 */
export function Parallax() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const frames = Array.from(
      document.querySelectorAll<HTMLElement>(".parallax-frame"),
    );
    let queued = 0;

    const update = () => {
      queued = 0;
      const screen = window.innerHeight;
      for (const frame of frames) {
        const { top, height } = frame.getBoundingClientRect();
        if (top > screen || top + height < 0) continue;
        const progress = (screen - top) / (screen + height);
        frame.style.setProperty(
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
      for (const frame of frames) frame.style.removeProperty("--parallax");
    };
  }, []);

  return null;
}

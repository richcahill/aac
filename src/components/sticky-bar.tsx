"use client";

import { useEffect, useState } from "react";

/*
 * The strip the header sits in. It stays at the top of the window as the
 * page scrolls, in the page's own colour, so the nav stays legible over
 * whatever passes beneath. The colour is there from the start, so nothing
 * changes as the page moves.
 *
 * `overlay`: from 1024px up the bar takes no room and starts clear, so the
 * first section (a photo) shows behind the header; it takes its colour
 * once the page has moved, or while a menu is open under it.
 */
export function StickyBar({
  overlay = false,
  scrim = false,
  children,
}: {
  overlay?: boolean;
  /** A soft shadow behind a white header, so it reads on a pale photo. */
  scrim?: boolean;
  children: React.ReactNode;
}) {
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const update = () => setStuck(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <div
      data-stuck={stuck}
      className={`group/bar sticky top-0 z-40 w-full max-lg:max-h-svh max-lg:overflow-y-auto ${
        overlay
          ? `transition-colors duration-300 max-lg:bg-surface lg:-mb-header lg:has-[nav[data-open=true]]:bg-surface ${stuck ? "lg:bg-surface" : ""}`
          : "bg-surface"
      }`}
    >
      {overlay && scrim && (
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-[170%] bg-linear-to-b from-black/45 via-black/20 to-transparent transition-opacity duration-300 max-lg:hidden group-has-[nav[data-open=true]]/bar:opacity-0 ${stuck ? "opacity-0" : ""}`}
        />
      )}
      <div className="mx-auto w-full max-w-page">{children}</div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

/*
 * The strip the header sits in. It stays at the top of the window as the
 * page scrolls. At the very top of a page it is clear, so the header reads
 * against the page or photo as designed; once the page has moved it takes
 * the page's own colour and a hairline, so the nav stays legible over
 * whatever passes beneath.
 *
 * `overlay`: from 1024px up the bar takes no room, so the first section
 * starts behind it (for pages opening on a photo).
 */
export function StickyBar({
  overlay = false,
  children,
}: {
  overlay?: boolean;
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
      className={`group/bar sticky top-0 z-40 w-full transition-[background-color,box-shadow] duration-300 max-lg:max-h-svh max-lg:overflow-y-auto ${
        stuck ? "bg-surface shadow-[0_1px_0_rgb(19_32_94_/_0.2)]" : ""
      } ${overlay ? "lg:-mb-header" : ""}`}
    >
      <div className="mx-auto w-full max-w-page">{children}</div>
    </div>
  );
}

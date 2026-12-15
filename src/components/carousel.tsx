"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Horizontal card row with the boxed "<  >" controls from the homepage.
 * From 1024px up the row is a window the width of the page's content:
 * cards are cut cleanly at both of its edges, in line with the rule above,
 * so a row of thirds shows exactly three. When there are more cards than
 * fit, the controls scroll the row by one card; when they all fit the
 * controls are left out.
 *
 * The lengths passed in are the desktop frame's and apply from 1024px up.
 * Below that the row starts at the page inset, runs on to the window's
 * right edge so the next card peeks in, and swipes.
 */
export function Carousel({
  label,
  inset,
  controlsInset = inset,
  gap = "1.75rem",
  cardGap = "0.5625rem",
  children,
}: {
  label: string;
  /** Left edge of the first card, as a CSS length. */
  inset: string;
  /** Left edge of the controls, when it differs from the cards. */
  controlsInset?: string;
  /** Space between the controls and the cards. */
  gap?: string;
  /** Space between cards. */
  cardGap?: string;
  children: React.ReactNode;
}) {
  const row = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(true);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const measure = () => setScrolls(el.scrollWidth > el.clientWidth + 1);
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    measure();
    return () => observer.disconnect();
  }, []);

  const scroll = (direction: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const list = el.firstElementChild as HTMLElement | null;
    const card = list?.firstElementChild as HTMLElement | null;
    const step = list ? parseFloat(getComputedStyle(list).columnGap) || 0 : 0;
    el.scrollBy({
      left: direction * ((card?.offsetWidth ?? 400) + step),
      behavior: "smooth",
    });
  };

  return (
    <div
      className="flex flex-col gap-5 lg:gap-(--gap)"
      style={
        {
          "--inset": inset,
          "--controls-inset": controlsInset,
          "--gap": gap,
          "--card-gap": cardGap,
        } as React.CSSProperties
      }
    >
      <div hidden={!scrolls} className="pl-inset lg:pl-(--controls-inset)">
        <div
          role="group"
          aria-label={`${label} controls`}
          className="flex h-10 w-[6.25rem] items-center justify-between px-4 text-ink shadow-[inset_0_0_0_0.12rem_currentColor] lg:h-[2.0375rem] lg:w-[5.4625rem] lg:px-[0.8rem] lg:pt-[0.125rem]"
        >
          <button
            type="button"
            aria-label={`Previous ${label}`}
            onClick={() => scroll(-1)}
            className="relative cursor-pointer after:absolute after:-inset-x-4 after:-inset-y-3.5 hover:opacity-60"
          >
            <Chevron className="-scale-x-100" />
          </button>
          <button
            type="button"
            aria-label={`Next ${label}`}
            onClick={() => scroll(1)}
            className="relative cursor-pointer after:absolute after:-inset-x-4 after:-inset-y-3.5 hover:opacity-60"
          >
            <Chevron />
          </button>
        </div>
      </div>
      <div
        ref={row}
        aria-label={label}
        className="snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] max-lg:mr-[calc((100%_-_100vw)_/_2)] max-lg:scroll-pl-inset max-lg:pl-inset lg:mr-gutter lg:ml-(--inset) [&::-webkit-scrollbar]:hidden"
      >
        <ul className="flex w-max gap-x-2.5 max-lg:pr-inset lg:gap-x-(--card-gap)">
          {children}
        </ul>
      </div>
    </div>
  );
}

/** The bold ">" from the Figma controls. */
function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 10 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      className={`block h-[0.625rem] w-[0.61rem] ${className}`}
    >
      <path d="M1.2 1.1 8.4 5 1.2 8.9" />
    </svg>
  );
}

"use client";

import { useRef } from "react";

/**
 * Horizontal card row with the boxed "<  >" controls from the homepage.
 * The row starts at the page inset and runs off the right edge; the
 * controls scroll it by one card.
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
    <div className="flex flex-col" style={{ gap }}>
      <div style={{ paddingLeft: controlsInset }}>
        <div
          role="group"
          aria-label={`${label} controls`}
          className="flex h-[2.0375rem] w-[5.4625rem] items-center justify-between px-[0.8rem] pt-[0.125rem] text-ink shadow-[inset_0_0_0_0.12rem_currentColor]"
        >
          <button
            type="button"
            aria-label={`Previous ${label}`}
            onClick={() => scroll(-1)}
            className="cursor-pointer hover:opacity-60"
          >
            <Chevron className="-scale-x-100" />
          </button>
          <button
            type="button"
            aria-label={`Next ${label}`}
            onClick={() => scroll(1)}
            className="cursor-pointer hover:opacity-60"
          >
            <Chevron />
          </button>
        </div>
      </div>
      <div
        ref={row}
        aria-label={label}
        className="snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingLeft: inset, scrollPaddingLeft: inset }}
      >
        <ul className="flex w-max pr-gutter" style={{ columnGap: cardGap }}>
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

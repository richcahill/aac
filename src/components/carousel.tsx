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
  children,
}: {
  label: string;
  /** Left inset of the controls and first card, e.g. "pl-[12.25rem]". */
  inset: string;
  children: React.ReactNode;
}) {
  const row = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const list = el.firstElementChild as HTMLElement | null;
    const card = list?.firstElementChild as HTMLElement | null;
    const gap = list ? parseFloat(getComputedStyle(list).columnGap) || 0 : 0;
    el.scrollBy({
      left: direction * ((card?.offsetWidth ?? 400) + gap),
      behavior: "smooth",
    });
  };

  return (
    <div className="flex flex-col gap-7">
      <div className={inset}>
        <div
          role="group"
          aria-label={`${label} controls`}
          className="inline-flex h-[2.0375rem] w-[5.4625rem] items-center justify-between border-[1.9px] border-ink px-2 font-sans text-[1.21875rem] leading-none font-bold text-ink"
        >
          <button
            type="button"
            aria-label={`Previous ${label}`}
            onClick={() => scroll(-1)}
            className="cursor-pointer hover:opacity-60"
          >
            {"<"}
          </button>
          <button
            type="button"
            aria-label={`Next ${label}`}
            onClick={() => scroll(1)}
            className="cursor-pointer hover:opacity-60"
          >
            {">"}
          </button>
        </div>
      </div>
      <div
        ref={row}
        aria-label={label}
        className={`snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${inset} scroll-pl-[12.25rem]`}
      >
        <ul className="flex w-max gap-[0.5625rem] pr-gutter">{children}</ul>
      </div>
    </div>
  );
}

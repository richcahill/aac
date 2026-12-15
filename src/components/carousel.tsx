/**
 * Horizontal card row. The row spans the whole window, past the page
 * column on both sides. Its first card starts at the page's content inset,
 * the next card peeks in on the right, and cards scrolled away slide off
 * the window's left edge rather than being cut inside the page. It scrolls
 * sideways by trackpad, touch or, once focused, the arrow keys.
 *
 * The length passed in is the desktop frame's and applies from 1024px up.
 * Below that the row starts at the page inset.
 */
export function Carousel({
  label,
  inset,
  cardGap = "0.5625rem",
  children,
}: {
  label: string;
  /** Left edge of the first card, as a CSS length. */
  inset: string;
  /** Space between cards. */
  cardGap?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="@container"
      style={{ "--inset": inset, "--card-gap": cardGap } as React.CSSProperties}
    >
      <div
        role="region"
        aria-label={label}
        tabIndex={0}
        className="-my-4 snap-x snap-mandatory overflow-x-auto py-4 [scrollbar-width:none] mx-[calc((100%_-_100vw)_/_2)] scroll-pl-(--start) pl-(--start) [--start:calc(var(--spacing-inset)_+_(100vw_-_100cqw)_/_2)] lg:[--start:calc(var(--inset)_+_(100vw_-_100cqw)_/_2)] [&::-webkit-scrollbar]:hidden"
      >
        <ul className="flex w-max gap-x-2.5 pr-inset lg:gap-x-(--card-gap) lg:pr-gutter">
          {children}
        </ul>
      </div>
    </div>
  );
}

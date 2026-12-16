"use client";

import { ArrowCircle } from "@/components/arrow";
import { SiteLink } from "@/components/site-link";
import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/lib/navigation";

/*
 * The primary nav from 1024px up. Labels with a panel open it on hover,
 * focus or click.
 *
 * `band` (both directions today): the header grows downwards into a band the full
 * width of the window, in the header's own colour, with the section's
 * links in ruled columns as the rest of the site sets its lists.
 *
 * Otherwise: a compact sheet under the label holding the
 * links in two columns, with a link to the section's own page at its foot.
 * Moving along the labels slides the sheet across and swaps its contents.
 */
export function SiteNav({
  items,
  band = false,
  inset = "px-[2.7025rem]",
}: {
  items: NavItem[];
  band?: boolean;
  /** The band's side padding, to match the header it hangs from. */
  inset?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  // The panel last shown, kept so its contents stay while the sheet fades.
  const [shown, setShown] = useState(0);
  const closing = useRef<number | undefined>(undefined);
  const root = useRef<HTMLElement>(null);
  const id = useId();

  // Where the sheet starts: under the label that opened it.
  const [x, setX] = useState(0);

  const show = (index: number) => {
    window.clearTimeout(closing.current);
    const trigger = root.current?.querySelector<HTMLElement>(
      `[data-trigger="${index}"]`,
    );
    const frame = root.current?.offsetParent;
    if (trigger && frame) {
      setX(
        trigger.getBoundingClientRect().left -
          frame.getBoundingClientRect().left,
      );
    }
    setShown(index);
    setOpen(index);
  };
  const close = () => {
    window.clearTimeout(closing.current);
    setOpen(null);
  };
  /* A short wait, so the pointer can cross from the label to the sheet. */
  const closeSoon = () => {
    window.clearTimeout(closing.current);
    closing.current = window.setTimeout(() => setOpen(null), 160);
  };

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(null);
      root.current
        ?.querySelector<HTMLElement>(`[data-trigger="${open}"]`)
        ?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closing.current), []);

  const panel = items[shown];
  const links = panel.groups?.flatMap((group) => group.links) ?? [];

  return (
    <nav
      ref={root}
      aria-label="Primary"
      data-open={band && open !== null}
      className="hidden lg:block"
      onMouseLeave={closeSoon}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <ul className="flex gap-1 type-button whitespace-nowrap">
        {items.map((item, index) => (
          <li key={item.label}>
            {item.groups ? (
              <button
                type="button"
                data-trigger={index}
                aria-expanded={open === index}
                aria-controls={id}
                onMouseEnter={() => show(index)}
                onFocus={() => show(index)}
                onClick={() => (open === index ? close() : show(index))}
                className={`cursor-pointer px-[0.875rem] py-2 ${
                  band
                    ? `transition-opacity duration-200 ${open !== null && open !== index ? "opacity-45" : ""}`
                    : `rounded-full transition-colors ${open === index ? "bg-current/10" : "hover:bg-current/10"}`
                }`}
              >
                {item.label}
              </button>
            ) : (
              <SiteLink
                href={item.href ?? "/"}
                onMouseEnter={closeSoon}
                className={`block px-[0.875rem] py-2 ${
                  band
                    ? `transition-opacity duration-200 hover:opacity-60 ${open !== null ? "opacity-45" : ""}`
                    : "rounded-full transition-colors hover:bg-current/10"
                }`}
              >
                {item.label}
              </SiteLink>
            )}
          </li>
        ))}
      </ul>

      {band ? (
        /*
         * The band: centred on the header and as wide as the window. The
         * strip above it puts the header's colour behind the labels on
         * pages where the header lies clear over a photo.
         */
        <div
          id={id}
          inert={open === null}
          onMouseEnter={() => window.clearTimeout(closing.current)}
          className={`absolute top-full left-1/2 z-30 w-screen -translate-x-1/2 border-b border-ink/25 bg-surface text-ink transition-[opacity,visibility] duration-200 ease-out ${
            open === null ? "invisible opacity-0" : "visible opacity-100"
          }`}
        >
          {/* The page below the band, dimmed while a menu is open. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-full h-screen bg-ink-strong/20"
          />
          {/*
           * Five columns between the header's own edges: the first under
           * the logo, the last ending where the nav does. Six when that
           * keeps a section on one row.
           */}
          <div
            key={shown}
            className={`mx-auto w-full max-w-page animate-[nav-panel_240ms_ease-out] pt-6 pb-12 ${inset}`}
          >
            <ul
              className={`grid gap-x-8 ${links.length + (panel.footer ? 1 : 0) === 6 ? "grid-cols-6" : "grid-cols-5"}`}
            >
              {links.map((link) => (
                <li key={link.label}>
                  <SiteLink
                    href={link.href}
                    onClick={close}
                    className="group flex h-full items-start justify-between gap-4 border-t border-ink/25 pt-4 pb-6 whitespace-normal transition-colors duration-300 hover:border-rule"
                  >
                    <span>
                      <span className="block type-body-strong text-ink-strong">
                        {link.label}
                      </span>
                      {link.description && (
                        <span className="mt-1 block type-small text-ink">
                          {link.description}
                        </span>
                      )}
                    </span>
                    <span
                      aria-hidden
                      className="text-ink-strong opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                    >
                      →
                    </span>
                  </SiteLink>
                </li>
              ))}
              {/* The section's own page, as the last cell of the grid. */}
              {panel.footer && (
                <li>
                  <SiteLink
                    href={panel.footer.href}
                    onClick={close}
                    className="group flex h-full flex-col items-start gap-3 border-t border-ink/25 pt-4 pb-6 type-body-strong text-ink-strong transition-colors duration-300 hover:border-rule"
                  >
                    {panel.footer.label}
                    <ArrowCircle className="transition-transform group-hover:translate-x-1" />
                  </SiteLink>
                </li>
              )}
            </ul>
          </div>
        </div>
      ) : (
        <>
          {/* The sheet: its top padding bridges the gap to the labels. */}
          <div
            id={id}
            inert={open === null}
            onMouseEnter={() => window.clearTimeout(closing.current)}
            style={{ "--x": `${x}px` } as React.CSSProperties}
            className={`absolute top-full left-[clamp(2.7025rem,calc(var(--x)_-_1.5rem),calc(100%_-_2.7025rem_-_var(--sheet)))] z-30 -mt-3 w-(--sheet) pt-1 transition-[opacity,translate,visibility,left] duration-200 ease-out [--sheet:36rem] ${
              open === null
                ? "invisible -translate-y-1 opacity-0"
                : "visible translate-y-0 opacity-100"
            }`}
          >
            <div className="rounded-[1.25rem] bg-paper p-2 text-ink shadow-[0_1.5rem_4rem_-1rem_rgb(19_32_94_/_0.35),0_0_0_1px_rgb(19_32_94_/_0.08)]">
              <div
                key={shown}
                className="flex animate-[nav-panel_240ms_ease-out] rounded-[0.875rem] border border-ink/10 px-3 py-5"
              >
                {panel.groups?.map((group) => (
                  <div
                    key={group.heading ?? "links"}
                    className="min-w-0 border-l border-ink/10 px-3 first:border-l-0"
                    style={{ flex: `${group.columns ?? 1} 1 0` }}
                  >
                    {group.heading && (
                      <p className="mb-3 px-3 type-small text-ink/60">
                        {group.heading}
                      </p>
                    )}
                    <ul
                      className="grid gap-x-3 gap-y-1"
                      style={{
                        gridTemplateColumns: `repeat(${group.columns ?? 1}, minmax(0, 1fr))`,
                      }}
                    >
                      {group.links.map((link) => (
                        <li key={link.label}>
                          <SiteLink
                            href={link.href}
                            onClick={close}
                            className="block rounded-[0.625rem] px-3 py-2 whitespace-normal transition-colors hover:bg-ink/[0.07]"
                          >
                            <span className="block type-body-strong text-ink-strong">
                              {link.label}
                            </span>
                            {link.description && (
                              <span className="mt-1 block type-small text-ink/60">
                                {link.description}
                              </span>
                            )}
                          </SiteLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {panel.footer && (
                <SiteLink
                  href={panel.footer.href}
                  onClick={close}
                  className="group flex items-center justify-between rounded-[0.875rem] px-6 pt-4 pb-3 type-small-strong text-ink-strong"
                >
                  {panel.footer.label}
                  <span
                    aria-hidden
                    className="transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </SiteLink>
              )}
            </div>
          </div>
        </>
      )}
    </nav>
  );
}

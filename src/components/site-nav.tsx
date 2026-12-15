"use client";

import { ArrowCircle } from "@/components/arrow";
import { SiteLink } from "@/components/site-link";
import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/lib/navigation";

/*
 * The primary nav from 1024px up. Labels with a panel open it on hover,
 * focus or click: a compact sheet under the label holding that section's
 * links in two columns, with a link to the section's own page at its foot.
 * Moving along the labels slides the sheet across and swaps its contents.
 *
 * The sheet is drawn like the rest of the site: square and flat, a rule
 * along its top, mono names and the circled arrow. Nothing is rounded and
 * nothing casts a shadow.
 */
export function SiteNav({ items }: { items: NavItem[] }) {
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

  return (
    <nav
      ref={root}
      aria-label="Primary"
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
                className={`cursor-pointer px-[0.875rem] py-2 decoration-1 underline-offset-[0.45em] hover:underline ${
                  open === index ? "underline" : ""
                }`}
              >
                {item.label}
              </button>
            ) : (
              <SiteLink
                href={item.href ?? "/"}
                onMouseEnter={closeSoon}
                className="block px-[0.875rem] py-2 decoration-1 underline-offset-[0.45em] hover:underline"
              >
                {item.label}
              </SiteLink>
            )}
          </li>
        ))}
      </ul>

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
        <div className="border-t border-ink-strong bg-paper px-7 text-ink">
          <div
            key={shown}
            className="flex animate-[nav-panel_240ms_ease-out] gap-x-7 pt-6 pb-7"
          >
            {panel.groups?.map((group) => (
              <div
                key={group.heading}
                className="min-w-0"
                style={{ flex: `${group.columns ?? 1} 1 0` }}
              >
                <p className="type-label">{group.heading}</p>
                <ul
                  className="mt-5 grid gap-x-7 gap-y-5"
                  style={{
                    gridTemplateColumns: `repeat(${group.columns ?? 1}, minmax(0, 1fr))`,
                  }}
                >
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <SiteLink
                        href={link.href}
                        onClick={close}
                        className="group/link block whitespace-normal"
                      >
                        <span className="block type-h3 text-ink-strong decoration-1 underline-offset-[0.3em] group-hover/link:underline">
                          {link.label}
                        </span>
                        {link.description && (
                          <span className="mt-1.5 block type-small text-ink/75">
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
              className="group flex items-center justify-between border-t border-ink/25 py-4 type-label text-ink-strong"
            >
              {panel.footer.label}
              <ArrowCircle className="transition-transform group-hover:translate-x-1" />
            </SiteLink>
          )}
        </div>
      </div>
    </nav>
  );
}

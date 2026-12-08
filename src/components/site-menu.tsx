"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";

/**
 * The primary nav below the desktop breakpoint: a "Menu" button in the
 * header bar and a list that opens under it, pushing the page down.
 * Renders two grid children for the header (the button and the list).
 */
export function SiteMenu({
  items,
}: {
  items: { label: string; href: string }[];
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className="-mr-3 flex h-11 cursor-pointer items-center px-3 type-button lg:hidden"
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav
        id={id}
        aria-label="Primary"
        hidden={!open}
        className="col-span-2 pb-6 lg:hidden"
      >
        <ul className="border-b border-ink/25">
          {items.map((item) => (
            <li key={item.href} className="border-t border-ink/25">
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3.5 type-h3"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

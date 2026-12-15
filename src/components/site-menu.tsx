"use client";

import { SiteLink } from "@/components/site-link";
import { useEffect, useId, useState } from "react";
import type { NavItem } from "@/lib/navigation";

/**
 * The primary nav below the desktop breakpoint: a "Menu" button in the
 * header bar and a list that opens under it, pushing the page down.
 * Labels that have a panel on desktop unfold here to the same links.
 * Renders two grid children for the header (the button and the list).
 */
export function SiteMenu({ items }: { items: NavItem[] }) {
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

  const close = () => setOpen(false);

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
            <li key={item.label} className="border-t border-ink/25">
              {item.groups ? (
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 type-h3 [&::-webkit-details-marker]:hidden">
                    {item.label}
                    <span
                      aria-hidden
                      className="type-body transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-5 pb-5">
                    {item.groups.map((group) => (
                      <div
                        key={group.heading ?? "links"}
                        className={group.columns ? "col-span-2" : ""}
                      >
                        {group.heading && (
                          <p className="type-small opacity-60">
                            {group.heading}
                          </p>
                        )}
                        <ul
                          className={`mt-1 ${group.columns ? "grid grid-cols-2 gap-x-6" : ""}`}
                        >
                          {group.links.map((link) => (
                            <li key={link.label}>
                              <SiteLink
                                href={link.href}
                                onClick={close}
                                className="block py-1.5 type-body-strong"
                              >
                                {link.label}
                              </SiteLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    {item.footer && (
                      <SiteLink
                        href={item.footer.href}
                        onClick={close}
                        className="col-span-2 type-small-strong"
                      >
                        {item.footer.label} →
                      </SiteLink>
                    )}
                  </div>
                </details>
              ) : (
                <SiteLink
                  href={item.href ?? "/"}
                  onClick={close}
                  className="block py-3.5 type-h3"
                >
                  {item.label}
                </SiteLink>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

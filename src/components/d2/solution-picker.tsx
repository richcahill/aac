"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowCircle } from "@/components/arrow";
import { SiteLink } from "@/components/site-link";

/**
 * The D2 homepage's "Start with what you're building" list: a ruled list of
 * markets on the left and, beside it, the photo of whichever one is
 * pointed at (the first until then). Every row leads to its market.
 */
export function SolutionPicker({
  items,
  children,
}: {
  /** What sits above the list, in its column. */
  children?: React.ReactNode;
  items: {
    name: string;
    href: string;
    image: string;
    position: string;
    mirrored?: boolean;
  }[];
}) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-[4rem]">
      <div className="flex flex-col gap-10">
        {children}
        <ul className="border-b border-ink/40 lg:mt-auto">
          {items.map((item, index) => (
            <li key={item.href} className="border-t border-ink/40">
              <SiteLink
                href={item.href}
                onMouseEnter={() => setActive(index)}
                className={`group flex items-center justify-between py-[1.15rem] font-mono text-body tracking-mono transition-colors lg:py-[1.25rem] ${
                  index === active ? "text-ink-strong" : "text-ink/55"
                }`}
              >
                {item.name}
                <ArrowCircle className="transition-transform group-hover:translate-x-1" />
              </SiteLink>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative order-first aspect-[4/5] overflow-hidden lg:order-none lg:aspect-[4/5]">
        {items.map((item, index) => (
          <Image
            key={item.href}
            src={item.image}
            alt=""
            fill
            sizes="(min-width: 64rem) 46vw, 100vw"
            className={`object-cover transition-opacity duration-500 ${index === active ? "opacity-100" : "opacity-0"} ${item.mirrored ? "-scale-x-100" : ""}`}
            style={{ objectPosition: item.position }}
          />
        ))}
      </div>
    </div>
  );
}

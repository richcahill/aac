"use client";

import { useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { SiteLink } from "@/components/site-link";
import { solutions } from "@/lib/solutions";

/*
 * A visitor who arrives from a solution page carries its market in the
 * address (/technologies/acoustics?for=automotive). The technology pages
 * read it here and put what serves that market first. The pages themselves
 * stay static: with no market, or on reload without one, nothing changes.
 */
const changed = "market-change";

function subscribe(listener: () => void) {
  window.addEventListener(changed, listener);
  window.addEventListener("popstate", listener);
  return () => {
    window.removeEventListener(changed, listener);
    window.removeEventListener("popstate", listener);
  };
}

function read() {
  return new URLSearchParams(window.location.search).get("for");
}

/** The market in the address, if it is one of ours. */
export function useMarket() {
  const slug = useSyncExternalStore(subscribe, read, () => null);
  return solutions.find((solution) => solution.slug === slug);
}

/** Whether this page has anything tagged for the visitor's market. */
function useScope(available: string[]) {
  const market = useMarket();
  return market && available.includes(market.slug) ? market : undefined;
}

/** A link that keeps the visitor's market as they move between pages. */
export function MarketLink({
  href,
  ...rest
}: React.ComponentProps<typeof SiteLink>) {
  const market = useMarket();
  return (
    <SiteLink {...rest} href={market ? `${href}?for=${market.slug}` : href} />
  );
}

function clear(pathname: string) {
  window.history.replaceState(null, "", pathname);
  window.dispatchEvent(new Event(changed));
}

/*
 * "For Automotive", with a way back to everything, set above whatever a
 * page has arranged for the visitor's market. Nothing without a market.
 */
export function MarketHeading({
  available,
  className = "",
}: {
  available: string[];
  className?: string;
}) {
  const market = useScope(available);
  const pathname = usePathname();
  if (!market) return null;
  return (
    <div
      className={`flex items-baseline justify-between gap-6 type-label ${className}`}
    >
      <h2 className="text-ink-strong">For {market.name}</h2>
      <button
        type="button"
        className="cursor-pointer whitespace-nowrap text-ink underline underline-offset-4 hover:opacity-70"
        onClick={() => clear(pathname)}
      >
        View all
      </button>
    </div>
  );
}

export type MarketItem = {
  title: string;
  markets?: string[];
  /** Place among the matching items, when one should lead. */
  lead?: boolean;
  icon?: React.ReactNode;
  content: React.ReactNode;
};

/*
 * The spec-page accordion, aware of the market. Unfiltered it is every
 * category in order, the first one open. Filtered, the categories for the
 * market come first, the most specific to it leading, and the rest wait
 * behind one line.
 */
export function MarketAccordion({ items }: { items: MarketItem[] }) {
  const available = [...new Set(items.flatMap((item) => item.markets ?? []))];
  const market = useScope(available);
  const [all, setAll] = useState(false);

  const matching = market
    ? items
        .filter((item) => item.markets?.includes(market.slug))
        .sort(
          (a, b) =>
            Number(b.lead ?? false) - Number(a.lead ?? false) ||
            (a.markets?.length ?? 0) - (b.markets?.length ?? 0),
        )
    : items;
  const others = market ? items.filter((item) => !matching.includes(item)) : [];

  const row = (item: MarketItem, open: boolean) => (
    <details
      key={`${market?.slug}/${item.title}`}
      open={open}
      className="group border-b border-ink/25 transition-colors duration-300 has-[summary:hover]:border-rule"
    >
      <summary className="group/row flex h-[4.5rem] cursor-pointer list-none items-center gap-6 px-gutter text-ink-strong lg:h-[4.6rem] lg:gap-[1.53rem] lg:pr-[4.3rem] lg:pl-12 [&::-webkit-details-marker]:hidden">
        {item.icon && (
          <span className="flex h-8 w-9 items-center justify-center">
            {item.icon}
          </span>
        )}
        <span className="flex-1 type-body-strong">{item.title}</span>
        <span
          aria-hidden
          className="rotate-90 font-sans text-title leading-none text-ink opacity-40 transition-[rotate,opacity] duration-300 group-open:-rotate-90 group-hover/row:opacity-100"
        >
          {">"}
        </span>
      </summary>
      <div className="px-gutter pb-16 lg:pb-[6rem]">{item.content}</div>
    </details>
  );

  return (
    <div className="pt-10 lg:pt-16">
      <MarketHeading
        available={available}
        className="px-gutter pb-5 lg:pr-[4.3rem] lg:pb-6 lg:pl-12"
      />
      <div className="border-t border-ink/25">
        {matching.map((item, index) => row(item, index === 0))}
        {market && others.length > 0 && (
          <>
            <div className="flex min-h-[4.5rem] flex-wrap items-center gap-x-3 gap-y-1 border-b border-ink/25 px-gutter py-4 type-label text-ink lg:min-h-[4.6rem] lg:pl-12">
              <span>
                {others.length} more{" "}
                {others.length === 1 ? "category" : "categories"} outside{" "}
                {market.name}
              </span>
              <span aria-hidden className="max-sm:hidden">
                ·
              </span>
              <button
                type="button"
                aria-expanded={all}
                className="cursor-pointer whitespace-nowrap text-accent underline underline-offset-4 hover:opacity-70"
                onClick={() => setAll(!all)}
              >
                {all ? "Hide" : "Show all"}
              </button>
            </div>
            {all && others.map((item) => row(item, false))}
          </>
        )}
      </div>
    </div>
  );
}

/** A systems column: full strength for the market, dimmed outside it. */
export function MarketColumn({
  markets,
  available,
  className = "",
  children,
}: {
  markets?: string[];
  available: string[];
  className?: string;
  children: React.ReactNode;
}) {
  const market = useScope(available);
  const outside = market && !markets?.includes(market.slug);
  return (
    <li
      className={`${className} transition-opacity ${outside ? "opacity-40 hover:opacity-100" : ""}`}
    >
      {children}
    </li>
  );
}

import Image from "next/image";
import { brandLogos, type Brand } from "@/lib/brands";

/*
 * The group's companies and strategic partners as one slow band of logos
 * between two rules, the same on every page it appears on. It keeps to
 * the page's column and fades out at both ends. Each logo is shown in one
 * ink colour, at a height chosen so they carry the same weight.
 *
 * AAC's companies come first, then its partners; within each, those for
 * the page's market lead. A small label marks where each group starts.
 * The band stops under the pointer or keyboard focus; with reduced motion
 * it does not move and scrolls by hand.
 *
 * The list is drawn twice so the loop has no seam; the second copy is
 * hidden from assistive technology and the keyboard.
 */
const groupLabel = { company: "AAC companies", partner: "Strategic partners" };

export function PartnerMarquee({
  partners,
  market,
  className = "",
}: {
  partners: Brand[];
  /** The page's market, whose companies and partners lead their group. */
  market?: string;
  className?: string;
}) {
  const leads = (brand: Brand) =>
    market && brand.markets.includes(market) ? 0 : 1;
  const ordered = (["company", "partner"] as const).flatMap((tier) =>
    partners
      .filter((brand) => brand.tier === tier)
      .sort((a, b) => leads(a) - leads(b)),
  );

  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0">
      {ordered.map((partner, index) => {
        const logo = brandLogos[partner.name];
        const first = ordered[index - 1]?.tier !== partner.tier;
        return (
          <li
            key={partner.name}
            className="w-[15rem] shrink-0 border-l border-ink/25 lg:w-[17rem]"
          >
            <a
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={hidden ? -1 : undefined}
              className="group flex h-full flex-col px-6 pt-5 pb-7 text-ink"
            >
              <span className="h-[1lh] type-label">
                {first && groupLabel[partner.tier as keyof typeof groupLabel]}
              </span>
              <span className="mt-5 flex h-14 items-center">
                {logo ? (
                  <Image
                    src={logo.src}
                    alt={partner.name}
                    width={logo.width}
                    height={logo.height}
                    loading="eager"
                    unoptimized={logo.src.endsWith(".svg")}
                    className="w-auto opacity-80 brightness-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ height: `${logo.show}rem` }}
                  />
                ) : (
                  <span className="type-h3 text-ink-strong">
                    {partner.name}
                  </span>
                )}
              </span>
              <span className="mt-4 type-small">{partner.business}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
  return (
    <div
      className={`partner-marquee overflow-hidden border-y border-ink/25 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto ${className}`}
      style={{ "--loop": `${ordered.length * 6}s` } as React.CSSProperties}
    >
      <div className="partner-marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

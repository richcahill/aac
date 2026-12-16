import Image from "next/image";
import { brandLogos, type Brand } from "@/lib/brands";

/*
 * The group's companies and partners for a market as a slow band of names
 * that drifts past between two rules. Each shows its logo in one ink
 * colour, or its name in type where there is no file. The band stops
 * under the pointer or keyboard focus; with reduced motion it does not
 * move and scrolls by hand.
 *
 * The list is drawn twice so the loop has no seam; the second copy is
 * hidden from assistive technology and the keyboard.
 */
export function PartnerMarquee({
  partners,
  className = "",
}: {
  partners: Brand[];
  className?: string;
}) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0">
      {partners.map((partner) => (
        <li
          key={partner.name}
          className="w-[17rem] shrink-0 border-l border-ink/25 lg:w-[19rem]"
        >
          <a
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={hidden ? -1 : undefined}
            className="group flex h-full flex-col px-6 pt-6 pb-7 text-ink"
          >
            <span className="mb-5 type-label">
              {partner.tier === "company" ? "AAC company" : "Strategic partner"}
            </span>
            <span className="flex h-12 items-center">
              {brandLogos[partner.name] ? (
                <Image
                  src={brandLogos[partner.name].src}
                  alt={partner.name}
                  width={brandLogos[partner.name].width}
                  height={brandLogos[partner.name].height}
                  loading="eager"
                  unoptimized={brandLogos[partner.name].src.endsWith(".svg")}
                  className="h-auto max-h-full w-auto max-w-[11rem] object-contain object-left opacity-80 brightness-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              ) : (
                <span className="type-h3 text-ink-strong">{partner.name}</span>
              )}
            </span>
            <span className="mt-5 type-small">{partner.business}</span>
          </a>
        </li>
      ))}
    </ul>
  );
  /* Too few to fill a moving band: the same cells, standing still. */
  if (partners.length < 6) {
    return (
      <div
        className={`overflow-x-auto border-y border-ink/25 [scrollbar-width:none] [&_li:first-child]:border-l-0 [&_li:first-child_a]:pl-0 ${className}`}
      >
        {row(false)}
      </div>
    );
  }
  return (
    <div
      className={`partner-marquee overflow-hidden border-y border-ink/25 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto ${className}`}
      style={{ "--loop": `${partners.length * 6}s` } as React.CSSProperties}
    >
      <div className="partner-marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

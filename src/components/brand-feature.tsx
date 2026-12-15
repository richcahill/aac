import { TextLink } from "@/components/text-link";
import {
  brandsFor,
  tierLabel,
  type Brand,
  type BrandTier,
} from "@/lib/brands";

/** "premiumsoundsolutions.com" from the full address. */
function host(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}

/*
 * One company, partner or sub-brand of the group, between rules like a
 * spec-page row: how it relates to AAC and its name on the left, what it
 * does and where to find it on the right. The name is set in type, so every
 * brand looks like part of the same family whatever its own logo is.
 */
export function BrandFeature({
  brand,
  className = "",
}: {
  brand: Brand;
  className?: string;
}) {
  return (
    <article
      className={`grid gap-x-10 gap-y-5 border-y border-rule py-7 text-ink lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:py-9 ${className}`}
    >
      <div>
        <p className="type-label">{tierLabel[brand.tier]}</p>
        <h3 className="mt-3 type-h1 text-balance text-ink-strong lg:mt-4">
          {brand.name}
        </h3>
      </div>
      <div className="lg:pt-[0.2rem]">
        <p className="type-label">{brand.business}</p>
        {brand.description && (
          <p className="mt-3 max-w-[36rem] type-body text-pretty lg:mt-4">
            {brand.description}
          </p>
        )}
        {brand.url && (
          <TextLink href={brand.url} className="mt-5 inline-block">
            {host(brand.url)}
          </TextLink>
        )}
      </div>
    </article>
  );
}

/** The groups in the order they are shown, with their headings. */
const groups: { tier: BrandTier; heading: string }[] = [
  { tier: "company", heading: "AAC companies" },
  { tier: "brand", heading: "AAC brands" },
  { tier: "partner", heading: "Technology partners" },
];

/*
 * Several of the group's brands on one page, sorted by how they relate to
 * AAC: each relationship is a ruled band with its heading on the left and
 * its brands side by side on the right. Companies are few and carry their
 * description; brands and partners are a name, a line and a link.
 */
export function BrandGroups({
  brands,
  className = "",
}: {
  brands: Brand[];
  className?: string;
}) {
  return (
    <div className={`text-ink ${className}`}>
      {groups.map(({ tier, heading }) => {
        const members = brands.filter((brand) => brand.tier === tier);
        if (members.length === 0) return null;
        const detailed = tier === "company";
        return (
          <section
            key={tier}
            className="grid gap-x-8 gap-y-6 border-t border-rule py-8 lg:grid-cols-[11rem_minmax(0,1fr)] lg:py-10"
          >
            <h3 className="type-label lg:pt-[0.35rem]">{heading}</h3>
            <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-10">
              {members.map((brand) => (
                <li key={brand.name} className="flex flex-col items-start">
                  <p className="type-h3 text-balance text-ink-strong">
                    {brand.name}
                  </p>
                  <p className="mt-2 type-small text-pretty">
                    {brand.business}
                  </p>
                  {detailed && brand.description && (
                    <p className="mt-3 type-small text-pretty opacity-75">
                      {brand.description}
                    </p>
                  )}
                  {brand.url && (
                    <TextLink href={brand.url} size="small" className="mt-3">
                      {host(brand.url)}
                    </TextLink>
                  )}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

/*
 * The brand that belongs on a page: the nearest one for its market or
 * technology (a company AAC owns first, then its own brands, then
 * partners). Renders nothing when there is none.
 */
export function RelevantBrand({
  market,
  technology,
  className,
}: {
  market?: string;
  technology?: string;
  className?: string;
}) {
  const [brand] = brandsFor({ market, technology });
  return brand ? <BrandFeature brand={brand} className={className} /> : null;
}

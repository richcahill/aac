import { TextLink } from "@/components/text-link";
import { brandsFor, tierLabel, type Brand } from "@/lib/brands";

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

/*
 * The group's brands as a compact list: one ruled line each, for a page
 * that has several. Relationship, name, business and link.
 */
export function BrandList({
  brands,
  className = "",
}: {
  brands: Brand[];
  className?: string;
}) {
  return (
    <ul className={`border-t border-rule text-ink ${className}`}>
      {brands.map((brand) => (
        <li
          key={brand.name}
          className="grid gap-x-8 gap-y-1 border-b border-rule py-4 lg:grid-cols-[11rem_20rem_minmax(0,1fr)_13rem] lg:items-baseline lg:py-5"
        >
          <span className="type-label">{tierLabel[brand.tier]}</span>
          <span className="type-h3 text-ink-strong">{brand.name}</span>
          <span className="type-small">{brand.business}</span>
          {brand.url ? (
            <TextLink
              href={brand.url}
              size="small"
              className="lg:justify-self-end"
            >
              {host(brand.url)}
            </TextLink>
          ) : (
            <span />
          )}
        </li>
      ))}
    </ul>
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

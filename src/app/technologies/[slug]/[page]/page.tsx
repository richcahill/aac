import type { Metadata } from "next";
import Image from "next/image";
import { PageColumn, PageShell } from "@/components/page-shell";
import { notFound } from "next/navigation";
import { MarketAccordion, MarketChip, MarketColumn } from "@/components/market";
import { ClosingCta } from "@/components/closing-cta";
import { SpecDialog } from "@/components/spec-dialog";
import { TextLink } from "@/components/text-link";
import { TextureWash } from "@/components/aac-texture";
import {
  getTechnologyPage,
  technologies,
  type Product,
  type SoftwareRow,
  type SystemColumn,
  type TechnologyPage,
} from "@/lib/technologies";

/*
 * Spec page, from the Figma "Spec page" frame (Acoustics Hardware): the
 * components behind one tile of a technology landing page, grouped into
 * categories that open in place. The first product of a category is its
 * feature; the rest sit in a row below.
 *
 * Sizes are the frame's (2880 wide, halved, in rem) from 1024px up.
 */
export function generateStaticParams() {
  return technologies.flatMap(({ slug, pages }) =>
    pages.map((page) => ({ slug, page: page.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/technologies/[slug]/[page]">): Promise<Metadata> {
  const { slug, page } = await params;
  const found = getTechnologyPage(slug, page);
  return found ? { title: `${found.page.title} | AAC Technologies` } : {};
}

/** One cell of the seven-icon category sprite. */
function CategoryIcon({ theme, cell }: { theme: string; cell: number }) {
  return (
    <span
      aria-hidden
      className="h-[4rem] w-[3.35rem] shrink-0 bg-[length:700%_100%] bg-no-repeat"
      style={{
        backgroundImage: `url(/images/${theme}/hardware/category-icons.png)`,
        backgroundPosition: `${(cell / 6) * 100}% 50%`,
      }}
    />
  );
}

function Specs({ items, className }: { items: string[]; className: string }) {
  if (items.length === 0) return null;
  return (
    <ul className={`list-disc ${className}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** The contact page, told which technology and what the visitor was reading. */
function enquiry(technology: string, about: string) {
  return `/contact?technology=${technology}&about=${encodeURIComponent(about)}`;
}

/*
 * The feature: text on the left, and from 1024px up the product placed
 * where the frame has it (left, top and width, measured from the panel's
 * top-left corner).
 */
function Feature({ product }: { product: Product }) {
  const [left, top, width] = product.box ?? [38.75, 3.3, 48.1];
  /* Without a picture of our own, the same space is kept for one. */
  const image = product.image;
  const size = image ?? { width: 1303, height: 751 };
  const height = top + (width * size.height) / size.width;
  return (
    <div
      className="flex flex-col gap-8 pt-8 text-ink lg:relative lg:block lg:min-h-(--height) lg:pt-[4.28rem]"
      style={
        {
          "--height": `${height}rem`,
          "--left": `${left}rem`,
          "--top": `${top}rem`,
          "--width": `${width}rem`,
        } as React.CSSProperties
      }
    >
      <div className="lg:w-[31rem] lg:pl-[1.3rem]">
        <p className="type-label">Feature</p>
        <h2
          className={`mt-4 type-h1 lg:mt-[1.1rem] ${image ? "lg:whitespace-nowrap" : "text-balance"}`}
        >
          {product.name}
        </h2>
        <p className="mt-5 type-body lg:mt-[1.6rem]">{product.description}</p>
        <Specs
          items={product.specs}
          className="mt-5 pl-[1.6em] type-body lg:mt-6"
        />
        {product.sheet && (
          <SpecDialog
            name={product.name}
            sheet={product.sheet}
            className="mt-6 lg:mt-7"
          />
        )}
      </div>
      {image ? (
        <Image
          src={image.src}
          alt={product.name}
          width={image.width}
          height={image.height}
          sizes="(min-width: 64rem) 52vw, 100vw"
          className={`h-auto w-full lg:absolute lg:top-(--top) lg:left-[calc(var(--left)_-_var(--spacing-gutter))] lg:w-(--width) lg:max-w-none ${product.multiply ? "mix-blend-multiply" : ""}`}
        />
      ) : (
        <div
          aria-hidden
          className="w-full lg:absolute lg:top-(--top) lg:left-[calc(var(--left)_-_var(--spacing-gutter))] lg:w-(--width) lg:max-w-none border border-dashed border-rule"
          style={{ aspectRatio: `${size.width} / ${size.height}` }}
        />
      )}
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <li className="flex items-start gap-5 text-ink lg:gap-[1.5rem]">
      <div
        className={`relative aspect-[4/5] w-[34%] max-w-[9.6rem] shrink-0 lg:mr-[1.6rem] lg:w-[8rem] ${product.image ? "" : "border border-dashed border-rule"}`}
      >
        {product.image && (
          <Image
            src={product.image.src}
            alt={product.name}
            fill
            sizes="10rem"
            className={`object-contain ${product.multiply ? "mix-blend-multiply" : ""}`}
          />
        )}
      </div>
      <div className="flex flex-col items-start lg:max-w-[14rem]">
        <h3 className="type-small-strong">{product.name}</h3>
        <p className="mt-3 type-small lg:mt-4">{product.description}</p>
        <Specs
          items={product.specs}
          className="mt-3 pl-[1.6em] type-small lg:mt-4"
        />
        {product.sheet && (
          <SpecDialog
            name={product.name}
            sheet={product.sheet}
            size="small"
            className="mt-4"
          />
        )}
      </div>
    </li>
  );
}

/*
 * A systems page (Figma "Optics Systems"): an opening line, then numbered
 * columns side by side, each a family of systems. A column stacks its
 * pictures with a label and a line of text under each group, between
 * rules. Below 1024px the columns follow one another.
 */
function Systems({
  technology,
  intro,
  columns,
  picture,
  multiply,
}: {
  technology: string;
  intro?: string;
  columns: SystemColumn[];
  picture?: TechnologyPage["picture"];
  multiply?: boolean;
}) {
  const available = columns.flatMap((column) => column.markets ?? []);
  return (
    <PageColumn className="px-inset text-ink lg:pr-[1.94rem] lg:pl-[6.34rem]">
      {intro && (
        <p className="max-w-[47rem] pt-12 font-sans text-title font-medium text-pretty lg:pt-[5.4rem]">
          {intro}
        </p>
      )}
      {picture && (
        <div className="relative mt-10 aspect-[3/2] overflow-hidden lg:mt-[4rem] lg:aspect-[21/8]">
          <Image
            src={picture.src}
            alt=""
            fill
            sizes="(min-width: 64rem) 85vw, 100vw"
            className={
              multiply ? "object-contain mix-blend-multiply" : "object-cover"
            }
          />
        </div>
      )}
      <ol className="mt-12 border-y border-rule lg:mt-[5.4rem] lg:grid lg:grid-cols-3">
        {columns.map((column, index) => (
          <MarketColumn
            key={column.title}
            markets={column.markets}
            available={available}
            className="border-rule pt-6 pb-12 max-lg:border-t max-lg:first:border-t-0 lg:border-l lg:px-[1.7rem] lg:pt-[2.5rem] lg:pb-[2rem] lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
          >
            <div className="flex items-start justify-between gap-6">
              <span className="type-h3">{index + 1}.</span>
              <h2 className="type-h3 text-right uppercase lg:min-h-[2lh] lg:w-min">
                {column.title}
              </h2>
            </div>
            <p className="mt-6 type-body lg:mt-[2.2rem] lg:min-h-[6.5rem]">
              {column.description}
            </p>
            <TextLink
              href={enquiry(technology, column.title)}
              className="mt-4 inline-block"
            >
              Enquire
            </TextLink>
            <div className="mt-10 lg:mt-[4.2rem]">
              {column.sections.map((section) => (
                <section
                  key={section.label}
                  className="border-t border-rule pt-3 lg:pt-4"
                >
                  <div className="flex flex-col gap-[0.35rem]">
                    {section.images.map((image) => (
                      <Image
                        key={image.src}
                        src={image.src}
                        alt=""
                        width={image.width}
                        height={image.height}
                        sizes="(min-width: 64rem) 28vw, 100vw"
                        className="h-auto w-full"
                      />
                    ))}
                  </div>
                  <div className="grid grid-cols-[2fr_3fr] gap-4 pt-4 pb-10 lg:pt-[1.2rem] lg:pb-[2.6rem]">
                    <h3 className="type-label">{section.label}</h3>
                    <p className="type-small">{section.text}</p>
                  </div>
                </section>
              ))}
            </div>
          </MarketColumn>
        ))}
      </ol>
    </PageColumn>
  );
}

/*
 * A software page (Figma "Haptics Software"): the brand badge hanging from
 * the title band, an opening line and paragraph, then one row per tool:
 * what it is and who it is for on the left, two panels of pictures or use
 * cases on the right.
 */
function Software({
  technology,
  page,
}: {
  technology: string;
  page: TechnologyPage;
}) {
  const rows: SoftwareRow[] = page.rows ?? [];
  return (
    <PageColumn className="relative px-inset text-ink lg:pr-[1.45rem] lg:pl-[6.34rem]">
      {page.badge && (
        <div className="-mx-(--spacing-inset) flex flex-col gap-2 bg-ink-strong px-inset py-5 text-white lg:absolute lg:top-0 lg:right-0 lg:mx-0 lg:w-[18.85rem] lg:gap-[0.6rem] lg:px-[1.8rem] lg:py-[1.3rem]">
          <Image
            src={page.badge.logo.src}
            alt={page.badge.alt}
            width={page.badge.logo.width}
            height={page.badge.logo.height}
            className="h-auto w-[8.66rem]"
          />
          <p className="type-small">{page.badge.note}</p>
        </div>
      )}
      <div className="max-w-[60rem] pt-12 lg:pt-[10rem]">
        <p className="font-sans text-title font-bold text-pretty">
          {page.intro}
        </p>
        {page.body && (
          <p className="mt-6 font-sans text-title font-medium text-pretty lg:mt-[1.7rem]">
            {page.body}
          </p>
        )}
        {page.link && (
          <TextLink href={page.link.href} className="mt-6 inline-block">
            {page.link.label}
          </TextLink>
        )}
      </div>

      <ol className="mt-14 border-b border-rule lg:mt-[7.6rem] lg:ml-[6.5rem]">
        {rows.map((row, index) => (
          <li
            key={row.name}
            className="grid gap-8 border-t border-rule py-8 lg:grid-cols-[24.7rem_1fr] lg:gap-0 lg:py-[1.35rem]"
          >
            <div className="lg:pt-[0.9rem] lg:pr-8">
              <h2 className="type-h3 uppercase">
                {index + 1}.{row.stage}:
                <br />
                {row.name}
              </h2>
              <p className="mt-5 type-lead lg:mt-[2rem]">{row.description}</p>
              <p className="mt-4 type-lead">{row.audience}</p>
              <TextLink
                href={enquiry(technology, row.name)}
                className="mt-5 inline-block"
              >
                Enquire
              </TextLink>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:gap-[0.78rem]">
              {row.media.map((item, slot) =>
                "useCase" in item ? (
                  <div
                    key={slot}
                    className="grid min-h-[14rem] flex-[930_1_0] grid-cols-[1fr_2fr] gap-4 bg-[#d6d5d7] p-6 lg:px-[1.5rem] lg:py-[1.6rem]"
                  >
                    <h3 className="type-label">Use cases</h3>
                    <p className="type-small-strong">{item.useCase}</p>
                  </div>
                ) : (
                  <div
                    key={slot}
                    className="relative min-h-[14rem]"
                    style={{
                      flex: `${item.width} 1 0`,
                      aspectRatio: `${item.width} / ${item.height}`,
                    }}
                  >
                    <Image
                      src={item.src}
                      alt=""
                      fill
                      sizes="(min-width: 64rem) 26vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                ),
              )}
            </div>
          </li>
        ))}
      </ol>
    </PageColumn>
  );
}

export default async function SpecPage({
  params,
}: PageProps<"/technologies/[slug]/[page]">) {
  const { slug, page: pageSlug } = await params;
  const found = getTechnologyPage(slug, pageSlug);
  if (!found) notFound();
  const { technology, page } = found;
  /*
   * Markets anything in this technology is tagged for. The chip shows on
   * every page of it, the shared software and services pages included,
   * so a visitor from a solution keeps their place.
   */
  const available = technology.pages.flatMap((each) => [
    ...each.categories.flatMap((category) => category.markets ?? []),
    ...(each.columns ?? []).flatMap((column) => column.markets ?? []),
  ]);
  const lowerOpacity = technology.spec?.lower[1] ?? 0.7;

  return (
    <PageShell
      theme={technology.slug}
      backdrop={
        <>
          <Image
            src={`/images/${technology.slug}/background.png`}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          {/* The title band's texture, which runs up behind the header. */}
          <TextureWash
            name={technology.slug}
            className="inset-x-0 top-0 h-(--band)"
          />
        </>
      }
      className="[--band:15.5rem] lg:[--band:25.2rem]"
    >
      <PageColumn>
        <div className="mx-auto flex h-[calc(var(--band)_-_var(--spacing-header))] flex-col justify-center pb-6 lg:mx-0 lg:justify-start lg:pt-[6.5rem] lg:pb-0 lg:pl-[39.1rem]">
          <h1 className="flex flex-col type-h2 text-ink-strong">
            <span>{technology.name}</span>
            <span className="pl-[1.75em]">{page.name}</span>
          </h1>
          <MarketChip
            available={available}
            className="mt-5 self-start lg:mt-6"
          />
        </div>
      </PageColumn>

      {page.columns && (
        <Systems
          technology={technology.slug}
          intro={page.intro}
          columns={page.columns}
          picture={page.picture}
          multiply={page.multiply}
        />
      )}
      {page.rows && <Software technology={technology.slug} page={page} />}

      {!page.columns && !page.rows && (
        <PageColumn>
          {page.categories.length > 0 ? (
            <MarketAccordion
              items={page.categories.map((category) => {
                const [feature, ...rest] = category.products;
                return {
                  title: category.title,
                  markets: category.markets,
                  lead: category.lead,
                  icon: (
                    <CategoryIcon
                      theme={technology.slug}
                      cell={category.icon}
                    />
                  ),
                  content: feature ? (
                    <>
                      <Feature product={feature} />
                      {rest.length > 0 && (
                        <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-[5.5rem] lg:grid-cols-[27.7rem_27.9rem_1fr] lg:gap-x-0 lg:gap-y-[4rem] lg:pl-[2.3rem]">
                          {rest.map((product) => (
                            <ProductCard key={product.name} product={product} />
                          ))}
                        </ul>
                      )}
                      {/* One way to ask, for the whole category. */}
                      <p className="mt-12 lg:mt-[4rem] lg:pl-[1.3rem]">
                        <TextLink
                          href={enquiry(technology.slug, category.title)}
                        >
                          Enquire about {category.title}
                        </TextLink>
                      </p>
                    </>
                  ) : (
                    <p className="pt-6 type-small text-ink">
                      Products to follow.
                    </p>
                  ),
                };
              })}
            />
          ) : (
            <p className="border-y border-rule px-gutter py-10 type-body text-ink">
              This page is still to be designed.
            </p>
          )}
        </PageColumn>
      )}

      <section className="relative">
        {lowerOpacity > 0 && (
          <TextureWash name={technology.slug} className="inset-0" />
        )}
        <div className="relative mx-auto w-full max-w-page px-inset pt-20 pb-24 lg:pt-[4.2rem] lg:pb-[3.8rem] lg:pl-[58rem]">
          <ClosingCta problem={technology.problem} gap="1.3rem" size="large" />
        </div>
      </section>
    </PageShell>
  );
}

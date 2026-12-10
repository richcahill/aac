import type { Metadata } from "next";
import Image from "next/image";
import { PageColumn, PageShell } from "@/components/page-shell";
import { notFound } from "next/navigation";
import { Accordion, AccordionItem } from "@/components/accordion";
import { ClosingCta } from "@/components/closing-cta";
import { TextLink } from "@/components/text-link";
import { TintedTexture } from "@/components/tinted-texture";
import {
  getTechnologyPage,
  technologies,
  type Product,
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

/*
 * The feature: text on the left, and from 1024px up the product placed
 * where the frame has it (left, top and width, measured from the panel's
 * top-left corner).
 */
function Feature({ product }: { product: Product }) {
  const [left, top, width] = product.box ?? [38.75, 3.3, 48.1];
  const height = top + (width * product.image.height) / product.image.width;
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
        <h2 className="mt-4 type-h1 lg:mt-[1.1rem] lg:whitespace-nowrap">
          {product.name}
        </h2>
        <p className="mt-5 type-body lg:mt-[1.6rem]">{product.description}</p>
        <Specs
          items={product.specs}
          className="mt-5 pl-[1.6em] type-body lg:mt-6"
        />
        <TextLink href="/contact" className="mt-6 inline-block lg:mt-7">
          Enquire
        </TextLink>
      </div>
      <Image
        src={product.image.src}
        alt={product.name}
        width={product.image.width}
        height={product.image.height}
        sizes="(min-width: 64rem) 52vw, 100vw"
        className={`h-auto w-full lg:absolute lg:top-(--top) lg:left-[calc(var(--left)_-_var(--spacing-gutter))] lg:w-(--width) lg:max-w-none ${product.multiply ? "mix-blend-multiply" : ""}`}
      />
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <li className="flex items-start gap-5 text-ink lg:gap-[1.5rem]">
      <div className="relative aspect-[4/5] w-[34%] max-w-[9.6rem] shrink-0 lg:mr-[1.6rem] lg:w-[8rem]">
        <Image
          src={product.image.src}
          alt={product.name}
          fill
          sizes="10rem"
          className={`object-contain ${product.multiply ? "mix-blend-multiply" : ""}`}
        />
      </div>
      <div className="flex flex-col items-start lg:max-w-[14rem]">
        <h3 className="type-small-strong">{product.name}</h3>
        <p className="mt-3 type-small lg:mt-4">{product.description}</p>
        <Specs
          items={product.specs}
          className="mt-3 pl-[1.6em] type-small lg:mt-4"
        />
        <TextLink href="/contact" size="small" className="mt-4">
          Enquire
        </TextLink>
      </div>
    </li>
  );
}

export default async function SpecPage({
  params,
}: PageProps<"/technologies/[slug]/[page]">) {
  const { slug, page: pageSlug } = await params;
  const found = getTechnologyPage(slug, pageSlug);
  if (!found) notFound();
  const { technology, page } = found;
  const [bandTint, bandOpacity] = technology.spec?.band ?? ["#6e6436", 0.25];
  const [lowerTint, lowerOpacity] = technology.spec?.lower ?? ["#6b5a1e", 0.7];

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
          <TintedTexture
            src={`/images/${technology.slug}/texture-overlay.png`}
            tint={bandTint}
            className="inset-x-0 top-0 h-(--band)"
            style={{ opacity: bandOpacity }}
          />
        </>
      }
      className="[--band:15.5rem] lg:[--band:25.2rem]"
    >
      <PageColumn>
        <h1 className="mx-auto flex h-[calc(var(--band)_-_var(--spacing-header))] flex-col justify-center pb-6 type-h2 text-ink-strong lg:mx-0 lg:justify-start lg:pt-[6.5rem] lg:pb-0 lg:pl-[39.1rem]">
          <span>{technology.name}</span>
          <span className="pl-[1.75em]">{page.name}</span>
        </h1>
      </PageColumn>

      <PageColumn>
        {page.categories.length > 0 ? (
          <Accordion>
            {page.categories.map((category, index) => {
              const [feature, ...rest] = category.products;
              return (
                <AccordionItem
                  key={category.title}
                  title={category.title}
                  defaultOpen={index === 0}
                  icon={
                    <CategoryIcon
                      theme={technology.slug}
                      cell={category.icon}
                    />
                  }
                >
                  {feature ? (
                    <>
                      <Feature product={feature} />
                      {rest.length > 0 && (
                        <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-[5.5rem] lg:grid-cols-[27.7rem_27.9rem_1fr] lg:gap-0 lg:pl-[2.3rem]">
                          {rest.map((product) => (
                            <ProductCard key={product.name} product={product} />
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <p className="pt-6 type-small text-ink">
                      Products to follow.
                    </p>
                  )}
                </AccordionItem>
              );
            })}
          </Accordion>
        ) : (
          <p className="border-y border-rule px-gutter py-10 type-body text-ink">
            This page is still to be designed.
          </p>
        )}
      </PageColumn>

      <section className="relative">
        <TintedTexture
          src={`/images/${technology.slug}/hardware/texture-lower.png`}
          tint={lowerTint}
          className="inset-0"
          style={{ opacity: lowerOpacity }}
        />
        <div className="relative mx-auto w-full max-w-page px-inset pt-20 pb-24 lg:pt-[4.2rem] lg:pb-[3.8rem] lg:pl-[58rem]">
          <ClosingCta problem={technology.problem} gap="1.3rem" size="large" />
        </div>
      </section>
    </PageShell>
  );
}

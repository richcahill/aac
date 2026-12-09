import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Accordion, AccordionItem } from "@/components/accordion";
import { ClosingCta } from "@/components/closing-cta";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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

function Feature({ product }: { product: Product }) {
  return (
    <div className="flex flex-col gap-8 pt-8 text-ink lg:grid lg:grid-cols-[minmax(0,1fr)_58%] lg:items-start lg:gap-10 lg:pt-10">
      <div className="lg:pt-[3.9rem] lg:pl-[1.3rem]">
        <p className="type-label">Feature</p>
        <h2 className="mt-4 type-h1 lg:mt-7">{product.name}</h2>
        <p className="mt-5 max-w-[31rem] type-body lg:mt-7">
          {product.description}
        </p>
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
        className="h-auto w-full"
      />
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <li className="flex items-start gap-5 text-ink lg:gap-6">
      <div className="relative aspect-square w-[34%] max-w-[10.7rem] shrink-0">
        <Image
          src={product.image.src}
          alt={product.name}
          fill
          sizes="11rem"
          className="object-contain"
        />
      </div>
      <div className="flex flex-col items-start">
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

  return (
    <div
      data-theme={technology.slug}
      className="relative isolate flex w-full flex-col overflow-hidden"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src={`/images/${technology.slug}/background.png`}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Title band: the header lies over its texture. */}
      <section className="relative">
        <TintedTexture
          src={`/images/${technology.slug}/texture-overlay.png`}
          className="inset-0 opacity-30"
        />
        <div className="relative mx-auto flex w-full max-w-page flex-col">
          <SiteHeader />
          <h1 className="mx-auto flex flex-col pt-10 pb-16 type-h2 text-ink-strong lg:pt-[5.5rem] lg:pb-[8.5rem]">
            <span>{technology.name}</span>
            <span className="pl-[1.75em]">{page.name}</span>
          </h1>
        </div>
      </section>

      <div className="mx-auto w-full max-w-page">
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
                        <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-8 lg:px-[2.4rem]">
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
      </div>

      <section className="relative">
        <TintedTexture
          src={`/images/${technology.slug}/hardware/texture-lower.png`}
          className="inset-0 opacity-40"
        />
        <div className="relative mx-auto w-full max-w-page px-inset pt-20 pb-24 lg:pt-[4.2rem] lg:pb-[5rem] lg:pl-[58rem]">
          <ClosingCta problem={technology.problem} gap="1.25rem" />
        </div>
      </section>

      <SiteFooter theme={technology.slug} />
    </div>
  );
}

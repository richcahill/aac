import type { Metadata } from "next";
import Image from "next/image";
import { SiteLink } from "@/components/site-link";
import { PageColumn, PageShell } from "@/components/page-shell";
import { notFound } from "next/navigation";
import { ArrowCircle } from "@/components/arrow";
import { ClosingCta } from "@/components/closing-cta";
import { MarketChip } from "@/components/market";
import { Tile } from "@/components/tile";
import { TintedTexture } from "@/components/tinted-texture";
import { getTechnology, technologies } from "@/lib/technologies";

/*
 * Technology landing page, from the Figma "Tech page" frame (Acoustics):
 * what the technology is, then a staggered two-column mosaic of tiles, one
 * per capability, each leading to its page of components or services. The
 * right column closes with "Bring us your … problem."
 *
 * Sizes are the frame's (2880 wide, halved, in rem) from 1024px up. Below
 * that the two columns interleave into one, in reading order.
 */
export function generateStaticParams() {
  return technologies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/technologies/[slug]">): Promise<Metadata> {
  const technology = getTechnology((await params).slug);
  return technology ? { title: `${technology.name} | AAC Technologies` } : {};
}

/** Reading order of the tiles once the columns interleave. */
const order = ["order-2", "order-3", "order-4", "order-5"];

export default async function TechnologyLanding({
  params,
}: PageProps<"/technologies/[slug]">) {
  const technology = getTechnology((await params).slug);
  if (!technology) notFound();
  const { slug, portrait, pages, extra, closing, texture } = technology;

  const tiles = pages.map((page, index) => (
    <Tile
      key={page.slug}
      scoped
      href={`/technologies/${slug}/${page.slug}`}
      title={page.title}
      tone={page.tone}
      className={`${order[index]} lg:order-none lg:ml-auto lg:w-(--tile)`}
      style={{ "--tile": page.width ?? "100%" } as React.CSSProperties}
    >
      <Image
        src={page.image.src}
        alt=""
        width={page.image.width}
        height={page.image.height}
        sizes="(min-width: 64rem) 45vw, 100vw"
        className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
      />
    </Tile>
  ));

  const closingBlock = (
    <div
      className="order-6 px-inset pt-24 pb-4 lg:order-none lg:px-0 lg:pt-(--drop) lg:pb-0 lg:pl-(--inset)"
      style={
        {
          "--drop": closing.drop,
          "--inset": closing.inset,
        } as React.CSSProperties
      }
    >
      <ClosingCta
        problem={closing.problem ?? technology.problem}
        gap="1.25rem"
      />
    </div>
  );

  return (
    <PageShell
      theme={slug}
      backdrop={
        <Image
          src={`/images/${slug}/background.png`}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      }
    >
      <PageColumn>
        <section
          className="px-inset pt-8 pb-12 text-ink lg:h-[calc(var(--mosaic)_-_var(--spacing-header))] lg:pt-[calc(var(--title)_-_var(--spacing-header))] lg:pb-0"
          style={
            {
              "--title": `${technology.hero.title}rem`,
              "--mosaic": `${technology.hero.mosaic}rem`,
            } as React.CSSProperties
          }
        >
          <div className="relative">
            <MarketChip
              available={pages.flatMap((page) => [
                ...page.categories.flatMap(
                  (category) => category.markets ?? [],
                ),
                ...(page.columns ?? []).flatMap(
                  (column) => column.markets ?? [],
                ),
              ])}
              className="mb-5 lg:absolute lg:bottom-full lg:mb-4"
            />
          </div>
          <h1 className="type-h1 lg:h-[7.4rem]">
            AAC {technology.name}.
            <br />
            {technology.strapline}
          </h1>
          <p className="mt-6 max-w-[43rem] type-body lg:mt-0">
            {technology.lead}
          </p>
          <SiteLink
            href="/contact"
            className="group mt-6 flex w-fit flex-col gap-3 type-body hover:opacity-70 lg:mt-7"
          >
            Bring us your {technology.problem} problem.
            <ArrowCircle className="text-ink-strong transition-transform group-hover:translate-x-1" />
          </SiteLink>
        </section>

        {/*
         * Two columns from 1024px up: odd tiles under the portrait on the
         * left, even tiles and the closing block on the right. Below that
         * the columns dissolve and the tiles take their reading order.
         */}
        <div
          className="relative flex flex-col pb-20 lg:grid lg:grid-cols-[calc(var(--split)_/_90_*_100%)_1fr] lg:items-start lg:pb-(--tail)"
          style={
            {
              "--tail": technology.tail,
              "--split": technology.split,
            } as React.CSSProperties
          }
        >
          {texture && (
            <TintedTexture
              src={texture.src}
              tint={texture.tint === "light" ? undefined : texture.tint}
              light={texture.tint === "light"}
              position="50% 0%"
              className={`bottom-0 -z-10 h-[22rem] lg:h-(--texture) ${
                texture.span === "full"
                  ? `left-1/2 w-screen -translate-x-1/2 ${texture.tint === "light" ? "[mask-image:linear-gradient(transparent,black_18%)]" : "[mask-image:linear-gradient(transparent,black_35%)]"}`
                  : closing.column === "right"
                    ? "inset-x-0 lg:left-[calc(var(--split)_/_90_*_100%)]"
                    : "inset-x-0 lg:right-[calc(100%_-_var(--split)_/_90_*_100%)]"
              }`}
              style={
                {
                  "--texture": texture.height,
                  opacity: texture.opacity,
                } as React.CSSProperties
              }
            />
          )}
          <div className="contents lg:flex lg:h-full lg:flex-col">
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              priority
              sizes="(min-width: 64rem) 31vw, 100vw"
              className="order-1 h-auto w-full lg:order-none lg:mt-(--offset) lg:ml-auto lg:w-(--share)"
              style={
                {
                  "--share": portrait.share,
                  "--offset": portrait.offset,
                } as React.CSSProperties
              }
            />
            {tiles.filter((_, index) => index % 2 === 1)}
            {closing.column === "left" && closingBlock}
          </div>
          <div className="contents lg:flex lg:h-full lg:flex-col">
            {tiles.filter((_, index) => index % 2 === 0)}
            {extra && (
              <Image
                src={extra.src}
                alt=""
                width={extra.width}
                height={extra.height}
                sizes="(min-width: 64rem) 45vw, 100vw"
                className="order-5 h-auto w-full lg:order-none"
              />
            )}
            {closing.column === "right" && closingBlock}
          </div>
        </div>
      </PageColumn>
    </PageShell>
  );
}

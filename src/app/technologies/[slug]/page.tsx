import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowCircle } from "@/components/arrow";
import { ClosingCta } from "@/components/closing-cta";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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
  const { slug, portrait, pages, extra, closing } = technology;

  const tiles = pages.map((page, index) => (
    <Tile
      key={page.slug}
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

  const closingBlock =
    "relative order-6 flex flex-1 items-end px-inset pt-24 pb-4 lg:order-none lg:px-0";
  const closingContent = (
    <>
      <TintedTexture
        src={technology.texture}
        className="inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)] opacity-40 lg:-bottom-[7.2rem]"
      />
      <div className="relative">
        <ClosingCta problem={technology.problem} gap="1.25rem" />
      </div>
    </>
  );

  return (
    <div
      data-theme={slug}
      className="relative isolate flex w-full flex-col overflow-hidden"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src={`/images/${slug}/background.png`}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="mx-auto flex w-full max-w-page flex-col">
        <SiteHeader />

        <section className="px-inset pt-8 pb-12 text-ink lg:pt-20 lg:pb-24">
          <h1 className="type-h1">
            AAC {technology.name}.
            <br />
            {technology.strapline}
          </h1>
          <p className="mt-6 max-w-[43rem] type-body lg:mt-10">
            {technology.lead}
          </p>
          <Link
            href="/contact"
            className="group mt-6 flex w-fit flex-col gap-3 type-body hover:opacity-70 lg:mt-7"
          >
            Bring us your {technology.problem} problem.
            <ArrowCircle className="text-ink-strong transition-transform group-hover:translate-x-1" />
          </Link>
        </section>

        {/*
         * Two columns from 1024px up: odd tiles under the portrait on the
         * left, even tiles and the closing block on the right. Below that
         * the columns dissolve and the tiles take their reading order.
         */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 lg:items-start">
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
            {closing === "left" && (
              <div
                className={`${closingBlock} lg:pt-[15.6rem] lg:pb-[8rem] lg:pl-[6.8rem]`}
              >
                {closingContent}
              </div>
            )}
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
            {closing === "right" && (
              <div
                className={`${closingBlock} lg:items-end lg:pb-[16.5rem] lg:pl-[15.4rem]`}
              >
                {closingContent}
              </div>
            )}
          </div>
        </div>

        <div className="h-20 lg:h-[7.2rem]" />
      </div>

      <SiteFooter theme={slug} />
    </div>
  );
}

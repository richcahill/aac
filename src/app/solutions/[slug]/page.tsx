import type { Metadata } from "next";
import Image from "next/image";
import { SiteLink } from "@/components/site-link";
import { PageColumn, PageShell } from "@/components/page-shell";
import { notFound } from "next/navigation";
import { ArrowCircle } from "@/components/arrow";
import { Carousel } from "@/components/carousel";
import { ClosingCta } from "@/components/closing-cta";
import { PageBackdrop } from "@/components/page-backdrop";
import { Accordion, AccordionItem } from "@/components/accordion";
import { TextLink } from "@/components/text-link";
import { getSolution, solutions } from "@/lib/solutions";
import { solutionSystems } from "@/lib/solution-systems";

/*
 * Solution page, from the five Figma "Solution Pages" frames (Automotive,
 * Consumer Electronics, Robotics, Mixed Reality, AI Infrastructure), which
 * share one layout: a full-bleed photo with the header over it, the
 * market's story and who AAC works with in it, then three tiles that each
 * lead to a technology.
 *
 * Sizes are the frame's (2880 wide, halved, in rem) from 1024px up, with
 * the homepage's content edges and tile width so the pages line up.
 */
export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const solution = getSolution((await params).slug);
  return solution
    ? { title: `${solution.name} Solutions | AAC Technologies` }
    : {};
}

/** Tile width: as the homepage's cards. */
const tileWidth = "w-[min(78vw,21rem)] lg:w-[24.75rem]";

export default async function SolutionPage({
  params,
}: PageProps<"/solutions/[slug]">) {
  const solution = getSolution((await params).slug);
  if (!solution) notFound();
  const { hero, logos } = solution;
  const systems = solutionSystems[solution.slug] ?? [];

  return (
    <PageShell
      theme="optics"
      backdrop={<PageBackdrop />}
      header="overlay"
      headerClassName={hero.header}
    >
      <section className="relative h-[clamp(18rem,calc(100svh_-_var(--spacing-header)_-_14rem),26rem)] overflow-hidden sm:h-[clamp(18rem,calc(100svh_-_var(--spacing-header)_-_14rem),30rem)] lg:h-[clamp(24rem,calc(100svh_-_13rem),45rem)]">
        {/*
         * The automotive photo is the homepage's: mirrored and, from
         * 1024px up, enlarged from its pillar edge as it is there, so the
         * title sits on the pale pillar and not on the passenger.
         */}
        <div
          className={`absolute inset-0 ${hero.mirrored ? "-scale-x-100" : ""}`}
        >
          <div
            className={
              hero.mirrored
                ? "absolute inset-0 lg:inset-auto lg:top-[-2%] lg:right-0 lg:h-[150%] lg:w-[150%]"
                : "absolute inset-0"
            }
          >
            <Image
              src={hero.src}
              alt={hero.alt}
              fill
              priority
              sizes={hero.mirrored ? "150vw" : "100vw"}
              className="object-cover"
              style={{ objectPosition: hero.position }}
            />
          </div>
        </div>
        <div className="relative mx-auto flex h-full w-full max-w-page items-center px-inset lg:pt-header">
          <h1
            className="flex flex-col type-h1 lg:-mt-[8%]"
            style={{ color: hero.ink }}
          >
            <span>{solution.name}</span>
            <span className="pl-[0.6em]">Solutions</span>
          </h1>
        </div>
      </section>

      <PageColumn>
        <section className="mt-10 px-inset text-ink lg:mt-16">
          <p className="type-label">Our {solution.name} solutions</p>
          <h2 className="mt-3 font-sans text-h2 font-medium tracking-mono lg:mt-4 lg:text-h1">
            {solution.heading}
          </h2>
          <p className="mt-4 max-w-[40rem] type-body lg:max-w-[48rem]">
            {solution.lead}
          </p>
          <SiteLink
            href="/contact"
            className="group mt-6 flex w-fit flex-col gap-3 type-body-strong hover:opacity-70"
          >
            Speak to our {solution.team} team
            <ArrowCircle className="text-ink-strong transition-transform group-hover:translate-x-1" />
          </SiteLink>
        </section>

        {/* Partner and brand logos: cut from the frame with its pale page behind them; lifting that to white and multiplying leaves only the ink. */}
        <div
          id="brands"
          className="mt-10 ml-auto w-full max-w-(--logos) scroll-mt-24 pl-inset lg:mt-2"
          style={{ "--logos": `${logos.width / 32}rem` } as React.CSSProperties}
        >
          <Image
            src={logos.src}
            alt={logos.alt}
            width={logos.width}
            height={logos.height}
            sizes="(min-width: 64rem) 70vw, 100vw"
            className="h-auto w-full mix-blend-multiply brightness-[1.19]"
          />
        </div>

        <section className="mt-14 lg:mt-20">
          <Carousel
            label={`${solution.name} technologies`}
            inset="var(--spacing-content)"
            cardGap="0.5rem"
          >
            {solution.tiles.map((tile, index) => (
              <li key={tile.title} className="flex snap-start">
                <SiteLink
                  href={`/technologies/${tile.technology}?for=${solution.slug}`}
                  className={`group flex flex-col ${tileWidth}`}
                  style={{ backgroundColor: tile.bar, color: tile.ink }}
                >
                  <div className="relative aspect-[820/1055] overflow-hidden">
                    <Image
                      src={`/images/solutions/${solution.slug}-${index + 1}.jpg`}
                      alt=""
                      fill
                      sizes="(min-width: 64rem) 28vw, 21rem"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col items-start px-5 pt-6 pb-7 lg:px-10 lg:pt-10 lg:pb-9">
                    <h3 className="type-h3">
                      {tile.label}:
                      <br />
                      {tile.title}
                    </h3>
                    <p className="mt-4 type-small lg:mt-5">
                      {tile.description}
                    </p>
                    <ArrowCircle className="mt-6 transition-transform group-hover:translate-x-1" />
                  </div>
                </SiteLink>
              </li>
            ))}
          </Carousel>
        </section>

        {/*
         * What AAC builds for this market, under each technology: a short,
         * hand-picked list rather than a filter over the technology pages.
         * The first is open; the rest stay folded so the page stays short.
         */}
        {systems.length > 0 && (
          <section
            id="systems"
            aria-labelledby="systems-heading"
            className="mt-20 scroll-mt-24 px-inset lg:mt-24 lg:pl-content"
          >
            <div>
              <p className="type-label text-ink">What we build</p>
              <h2
                id="systems-heading"
                className="mt-3 type-h2 text-ink-strong lg:mt-4"
              >
                For {solution.name.toLowerCase()}, by technology.
              </h2>
            </div>
            <div className="mt-8 lg:mt-10">
              <Accordion>
                {systems.map((system, index) => (
                  <AccordionItem
                    key={system.title}
                    title={`${system.label}: ${system.title}`}
                    defaultOpen={index === 0}
                  >
                    {system.intro && (
                      <p className="max-w-[44rem] type-body text-ink">
                        {system.intro}
                      </p>
                    )}
                    <ul className="mt-6 border-b border-ink/30 lg:mt-8">
                      {system.items.map((item) => (
                        <li
                          key={item.name}
                          className="grid gap-1 border-t border-ink/30 py-4 lg:grid-cols-[17rem_1fr_15rem] lg:gap-8 lg:py-5"
                        >
                          <p className="type-body-strong text-ink-strong">
                            {item.name}
                          </p>
                          <p className="type-small text-ink">{item.text}</p>
                          {item.detail && (
                            <p className="type-small text-ink/70 lg:text-right">
                              {item.detail}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                      <TextLink href={`/technologies/${system.technology}`}>
                        See the full {system.label.toLowerCase()} range
                      </TextLink>
                      <TextLink
                        href={`/contact?market=${solution.slug}&technology=${system.technology}`}
                      >
                        Enquire
                      </TextLink>
                    </div>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>
        )}

        <section className="mt-20 mb-24 px-inset lg:mt-24 lg:mb-28 lg:px-0 lg:pl-content">
          <ClosingCta problem="engineering" gap="1.211rem" />
        </section>
      </PageColumn>
    </PageShell>
  );
}

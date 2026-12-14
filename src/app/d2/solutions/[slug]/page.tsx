import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Breadcrumb,
  Closing,
  D2Arrow,
  D2Column,
  D2Shell,
} from "@/components/d2/kit";
import { SiteLink } from "@/components/site-link";
import { d2 } from "@/lib/routes";
import { getSolution, solutions } from "@/lib/solutions";

/*
 * Direction 2 solution page (Figma "AAC_Brand D2 - Solution page /
 * Automotive"): a full-width photo under the header, the market's name and
 * story, three numbered rows that alternate picture and text, each leading
 * to a technology, then who AAC builds with.
 */
export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/d2/solutions/[slug]">): Promise<Metadata> {
  const solution = getSolution((await params).slug);
  return solution ? { title: `${solution.name} | AAC Technologies` } : {};
}

export default async function D2SolutionPage({
  params,
}: PageProps<"/d2/solutions/[slug]">) {
  const solution = getSolution((await params).slug);
  if (!solution) notFound();
  const { hero, logos } = solution;

  return (
    <D2Shell theme="optics" backdrop="neutral">
      <div className="relative h-[16rem] overflow-hidden sm:h-[22rem] lg:h-[34rem]">
        <div
          className={`absolute inset-0 ${hero.mirrored ? "-scale-x-100" : ""}`}
        >
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: hero.position }}
          />
        </div>
      </div>

      <D2Column className="text-ink-strong">
        <Breadcrumb
          trail={[
            { label: "Solutions", href: "/solutions" },
            { label: solution.name },
          ]}
        />
        <div className="mt-6 grid gap-8 lg:mt-[1.4rem] lg:grid-cols-[1fr_27.5rem] lg:gap-[4rem]">
          <div>
            <h1 className="font-mono text-[3rem] leading-none font-medium tracking-mono lg:text-[4.6rem]">
              {solution.name}.
            </h1>
            <p className="mt-4 font-sans text-title font-medium tracking-sans lg:mt-[1.3rem]">
              {solution.heading}
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:pt-[0.4rem]">
            <p className="type-small text-ink">{solution.lead}</p>
            <p className="type-small-strong">
              Speak to our {solution.team} team
            </p>
            <D2Arrow
              href="/contact"
              label={`Speak to our ${solution.team} team`}
            />
          </div>
        </div>
      </D2Column>

      <ol className="mt-16 flex flex-col gap-14 lg:mt-[4.6rem] lg:gap-[3.6rem]">
        {solution.tiles.map((tile, index) => {
          const right = index % 2 === 1;
          return (
            <li
              key={tile.title}
              className={`grid items-center gap-8 lg:gap-0 ${right ? "lg:grid-cols-[1fr_54%]" : "lg:grid-cols-[54%_1fr]"}`}
            >
              <div
                className={`relative aspect-[3/2] overflow-hidden lg:aspect-[1550/1090] ${right ? "lg:order-2" : ""}`}
              >
                <Image
                  src={`/images/solutions/${solution.slug}-${index + 1}.jpg`}
                  alt=""
                  fill
                  sizes="(min-width: 64rem) 54vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div
                className={`px-inset text-ink-strong ${right ? "lg:pr-[3.6rem] lg:pl-[3.75rem]" : "lg:pr-[3.75rem] lg:pl-[3.6rem]"}`}
              >
                <p className="font-mono text-[2.6rem] leading-none font-medium tracking-mono text-ink/25 lg:text-[3.1rem]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-5 type-h2 text-pretty lg:mt-[1.4rem] lg:max-w-[24rem]">
                  {tile.label}: {tile.title}
                </h2>
                <p className="mt-4 max-w-[30rem] type-small text-ink lg:mt-[1rem]">
                  {tile.description}
                </p>
                <SiteLink
                  href={d2(`/technologies/${tile.technology}`)}
                  className="mt-5 inline-block font-mono text-label font-medium tracking-mono underline underline-offset-[0.25em] transition-opacity hover:opacity-60"
                >
                  Explore {tile.label}
                </SiteLink>
              </div>
            </li>
          );
        })}
      </ol>

      <D2Column className="mt-20 lg:mt-[6rem]">
        <div
          id="brands"
          className="scroll-mt-24 border-t border-ink/20 pt-8 lg:pt-[2.6rem]"
        >
          <h2 className="type-h3 text-ink-strong">Who we build with</h2>
          <div
            className="mt-8 w-full max-w-(--logos) lg:mt-[2.4rem] lg:ml-[1.4rem]"
            style={
              { "--logos": `${logos.width / 32}rem` } as React.CSSProperties
            }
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
        </div>
      </D2Column>

      <Closing heading="Bring us your engineering problem." />
    </D2Shell>
  );
}

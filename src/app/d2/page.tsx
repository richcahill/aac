import type { Metadata } from "next";
import Image from "next/image";
import { ArrowCircle } from "@/components/arrow";
import { Closing, D2Arrow, D2Column, D2Shell } from "@/components/d2/kit";
import { SolutionPicker } from "@/components/d2/solution-picker";
import { SiteLink } from "@/components/site-link";
import { d2 } from "@/lib/routes";
import { solutions } from "@/lib/solutions";
import { technologies } from "@/lib/technologies";

export const metadata: Metadata = {
  title: "AAC Technologies | Direction 2",
};

/*
 * Direction 2 homepage (Figma "AAC_Brand - Split Layout"): the staggered
 * "sensing what's next" and the opening words on the left, a tall photo on
 * the right; then the two numbered sections of the homepage, as a list of
 * markets beside a photo and a row of technology cards.
 */

/* Each technology card: the technology's texture with its product on it. */
const cards: Record<
  string,
  { background: string; product: string; caption: string }
> = {
  acoustics: {
    background: "/images/acoustics/background.png",
    product: "/images/home/acoustics-product.png",
    caption: "bg-[#ede8da]",
  },
  optics: {
    background: "/images/home/optics-background.png",
    product: "/images/optics/hardware.png",
    caption: "bg-[#d9e1e6]",
  },
  thermal: {
    background: "/images/thermal/background.png",
    product: "/images/home/thermal-product.png",
    caption: "bg-[#e4c7a4]",
  },
  haptics: {
    background: "/images/haptics/background.png",
    product: "/images/home/haptics-product.png",
    caption: "bg-[#dcdedc]",
  },
};

/* The homepage's one-line summary of each technology. */
const summaries: Record<string, string> = {
  acoustics:
    "Micro speakers, MEMS microphones and tuning, from a phone's earpiece to a whole car cabin.",
  optics:
    "Glass, plastic and hybrid lenses, camera modules and waveguides, engineered from wafer to module.",
  thermal:
    "Ultra-thin liquid cooling, MEMS piezoelectric active cooling chips, cold plates and coolant distribution units, engineered from chip to rack.",
  haptics:
    "Haptic actuators, haptic ICs and RichTap® design tools and SDK, engineered from signal to sensation.",
};

function Numbered({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-ink/50 pt-5 text-ink-strong lg:pt-[1.3rem]">
      <p className="type-h3">{number}</p>
      <div className="mt-3 grid gap-6 lg:mt-[1rem] lg:grid-cols-[1fr_1fr] lg:gap-[4rem]">
        <h2 className="type-h2 lg:max-w-[18rem]">{title}</h2>
        <div className="type-small text-ink lg:max-w-[28rem]">{children}</div>
      </div>
    </div>
  );
}

export default function D2Home() {
  return (
    <D2Shell theme="optics" backdrop="neutral">
      <D2Column>
        <section className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-[4rem]">
          <div className="flex flex-col text-ink-strong">
            <h1 className="flex flex-col gap-[0.35em] pt-6 font-mono text-[2.6rem] leading-none font-medium tracking-mono lg:pt-[2.6rem] lg:text-[3.6rem]">
              <span className="pl-[1.75em]">sensing</span>
              <span>what’s</span>
              <span className="pl-[1.75em]">next</span>
            </h1>
            <div className="mt-12 font-mono text-small leading-[1.25] tracking-mono lg:mt-auto lg:max-w-[23rem]">
              <p>
                We see changes coming. With ambitious innovators, we turn
                undefined problems into tangible products and experiences that
                shape how people work, live and play.
              </p>
              <p className="mt-5">Bring us your engineering problem.</p>
            </div>
            <div className="mt-6 lg:mt-[1.6rem]">
              <D2Arrow
                href="/contact"
                label="Bring us your engineering problem"
              />
            </div>
          </div>
          <div className="relative order-first aspect-[4/3] overflow-hidden lg:order-none lg:aspect-[905/1065]">
            <Image
              src="/images/home/hero.png"
              alt="A passenger sits back in a quiet car cabin."
              fill
              priority
              sizes="(min-width: 64rem) 46vw, 100vw"
              className="object-cover"
              style={{ objectPosition: "88% 25%" }}
            />
          </div>
        </section>

        <section className="mt-20 border-t border-ink/50 pt-5 lg:mt-[3.4rem] lg:pt-[1.3rem]">
          <SolutionPicker
            items={solutions.map((solution) => ({
              name: solution.name,
              href: d2(`/solutions/${solution.slug}`),
              image: solution.hero.src,
              position: solution.hero.position,
              mirrored: solution.hero.mirrored,
            }))}
          >
            <div className="text-ink-strong">
              <p className="type-h3">1.</p>
              <h2 className="mt-3 type-h2 lg:mt-[1rem] lg:max-w-[18rem]">
                Start with what you&apos;re building.
              </h2>
              <p className="mt-5 type-small text-ink lg:max-w-[26rem]">
                Cars, glasses, phones, robots and the machines that run AI each
                have their own limits of space, heat and sound. Find yours, and
                the engineers who work on it.
              </p>
            </div>
          </SolutionPicker>
        </section>

        <section className="mt-24 lg:mt-[9rem]">
          <Numbered number="2." title="Where disciplines meet.">
            The hardest problems in a product sit where sound, sight, touch and
            heat compete for the same small space. We design across all of them.
            <br />
            Know what you need? Start with a technology.
          </Numbered>
          <ul className="mt-10 grid gap-2 sm:grid-cols-2 lg:mt-[2.2rem] lg:grid-cols-4">
            {technologies.map((technology) => {
              const card = cards[technology.slug];
              return (
                <li key={technology.slug} className="flex">
                  <SiteLink
                    href={d2(`/technologies/${technology.slug}`)}
                    className={`group flex w-full flex-col ${card.caption}`}
                  >
                    <div className="relative aspect-square overflow-hidden">
                      <Image
                        src={card.background}
                        alt=""
                        fill
                        sizes="(min-width: 64rem) 22vw, 50vw"
                        className="object-cover"
                      />
                      <Image
                        src={card.product}
                        alt=""
                        fill
                        sizes="(min-width: 64rem) 22vw, 50vw"
                        className="object-contain p-[18%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-3 px-4 pt-4 pb-5 text-ink-strong lg:px-[0.8rem] lg:pt-[1rem] lg:pb-[1.1rem]">
                      <span className="flex items-center gap-3 type-h3">
                        {technology.name}
                        <ArrowCircle className="transition-transform group-hover:translate-x-1" />
                      </span>
                      <span className="type-small text-ink">
                        {summaries[technology.slug]}
                      </span>
                    </div>
                  </SiteLink>
                </li>
              );
            })}
          </ul>
        </section>
      </D2Column>

      <Closing heading="Bring us your engineering problem." />
    </D2Shell>
  );
}

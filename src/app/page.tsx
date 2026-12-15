import Image from "next/image";
import { AacTexture } from "@/components/aac-texture";
import { SiteLink } from "@/components/site-link";
import { HeroSlider } from "@/components/hero-slider";
import { PageColumn, PageShell } from "@/components/page-shell";
import { ArrowCircle } from "@/components/arrow";
import { Carousel } from "@/components/carousel";
import { ClosingCta } from "@/components/closing-cta";

/*
 * Homepage, from Figma "AAC_Brand #2_Homepage" (1051:1379).
 *
 * The frame is 2880 x 7936 at 2x, so sizes here are the Figma value
 * halved and written in rem (the root size tracks the viewport, so the
 * frame scales as a whole, at nine tenths of Figma's scale).
 *
 * The page has since moved off the frame in a few places: the hero runs
 * the full width of the window; body content shares one left edge
 * (`--spacing-content`) and one right edge (the column less the gutter);
 * and the tiles are sized so three fill that width exactly.
 *
 * Type comes from the site's scale, not the frame's own sizes, which
 * sit a few percent off it.
 *
 * All of that holds from 1024px up (the `lg` classes). Below it there is
 * no Figma frame: the sections stack at the page inset, the card rows
 * swipe, and type and insets come from the small-screen tokens.
 */
/*
 * Card width. Below the desktop frame: most of a phone, capped for
 * tablets. On it: a third of the content width (90 - 12.25 - 2.5rem),
 * less the two 0.5rem gaps.
 */
const cardWidth = "w-[min(78vw,21rem)] lg:w-[24.75rem]";

const solutions = [
  {
    title: "Consumer Electronics",
    href: "/solutions/consumer-electronics",
    image: "/images/home/consumer-electronics.png",
    position: "50% 50%",
    card: "bg-[#d4d0d0]",
    opacity: "opacity-95",
  },
  {
    title: "Robotics",
    href: "/solutions/robotics",
    image: "/images/home/robotics.png",
    position: "43.25% 50%",
    card: "bg-[#e0dede]",
    opacity: "opacity-95",
  },
  {
    title: "Mixed Reality",
    href: "/solutions/mixed-reality",
    image: "/images/home/mixed-reality.png",
    position: "50% 50%",
    card: "bg-[#e7e6e6]",
    opacity: "",
  },
  {
    title: "Automotive",
    href: "/solutions/automotive",
    image: "/images/solutions/automotive-3.jpg",
    position: "50% 50%",
    card: "bg-[#e0dede]",
    opacity: "",
  },
  {
    title: "AI Infrastructure",
    href: "/solutions/ai-infrastructure",
    image: "/images/solutions/ai-infrastructure-hero.jpg",
    position: "50% 50%",
    card: "bg-[#d4d0d0]",
    opacity: "",
  },
];

export default function Home() {
  return (
    <PageShell theme="optics" backdrop={<Backdrop />}>
      <HeroSlider />

      <PageColumn>
        <section className="mt-9 px-inset lg:mt-8 lg:pr-gutter lg:pl-content">
          <p className="max-w-[40rem] type-intro text-pretty text-ink lg:max-w-[67.4rem]">
            We see changes coming. With ambitious innovators, we turn undefined
            problems into tangible products and experiences that shape how
            people work, live and play.
          </p>
          {/* The sentence and its arrow are one link, as on the solution and technology pages. */}
          <SiteLink
            href="/contact"
            className="group mt-[1lh] flex w-fit flex-col gap-4 type-intro text-ink hover:opacity-70"
          >
            Bring us your engineering problem.
            <ArrowCircle className="text-ink-strong transition-transform group-hover:translate-x-1" />
          </SiteLink>
        </section>

        <section className="mt-20 lg:mt-24">
          <SectionIntro
            number="1."
            title="Start with what you're building."
            numberColumn="14.9275rem"
            paddingTop="2.3175rem"
            numberOffset="0.124rem"
            leadWidth="49.7rem"
          >
            Cars, glasses, phones, robots and the machines that run AI each have
            their own limits of space, heat and sound. Find yours, and the
            engineers who work on it.
          </SectionIntro>
          <div className="mt-8 lg:mt-[2.988rem]">
            <Carousel
              label="solutions"
              inset="var(--spacing-content)"
              gap="1.628rem"
              cardGap="0.5rem"
            >
              {solutions.map((card) => (
                <li key={card.title} className={`flex snap-start ${cardLift}`}>
                  <SiteLink
                    href={card.href}
                    className={`group flex flex-col ${cardWidth} ${card.card}`}
                  >
                    <div className="relative aspect-[2/3] overflow-hidden">
                      <Image
                        src={card.image}
                        alt=""
                        fill
                        sizes="(min-width: 64rem) 32vw, 21rem"
                        className={`object-cover ${card.opacity}`}
                        style={{ objectPosition: card.position }}
                      />
                    </div>
                    <div className="flex flex-col items-start gap-3 pt-5 pb-6 pl-5 text-ink-strong lg:gap-4 lg:pt-8 lg:pb-9 lg:pl-8">
                      <span className="type-h3">{card.title}</span>
                      <ArrowCircle className="transition-transform group-hover:translate-x-1" />
                    </div>
                  </SiteLink>
                </li>
              ))}
            </Carousel>
          </div>
        </section>

        <section className="mt-24 lg:mt-36">
          <SectionIntro
            number="2."
            title="Where disciplines meet."
            numberColumn="14.9275rem"
            paddingTop="2.2706rem"
            leadWidth="48.32rem"
          >
            The hardest problems in a product sit where sound, sight, touch and
            heat compete for the same small space. We design across all of them.
            <br />
            Know what you need? Start with a technology.
          </SectionIntro>
          <div className="mt-9 lg:mt-12">
            <Carousel
              label="technologies"
              inset="var(--spacing-content)"
              gap="2.0875rem"
              cardGap="0.5rem"
            >
              <TechnologyCard
                title="Acoustics"
                href="/technologies/acoustics"
                caption="bg-[#ede8da]"
                description={
                  <>
                    Micro speakers, MEMS microphones and tuning, from a
                    phone&apos;s earpiece to a whole car cabin.
                  </>
                }
              >
                <AacTexture name="acoustics" />
                <Image
                  src="/images/home/acoustics-tile.jpg"
                  alt=""
                  width={482}
                  height={469}
                  sizes="(min-width: 64rem) 18vw, 16rem"
                  className="absolute top-[23.84%] left-[23.05%] h-[52.33%] w-[54%]"
                />
              </TechnologyCard>
              <TechnologyCard
                title="Optics"
                href="/technologies/optics"
                caption="bg-[#d9e1e6]"
                description="Glass, plastic and hybrid lenses, camera modules and waveguides, engineered from wafer to module."
              >
                <AacTexture name="optics" />
                <Image
                  src="/images/home/optics-tile.jpg"
                  alt=""
                  width={480}
                  height={469}
                  sizes="(min-width: 64rem) 18vw, 16rem"
                  className="absolute top-[23.95%] left-[23.05%] h-[52.33%] w-[54%]"
                />
              </TechnologyCard>
              <TechnologyCard
                title="Thermal"
                href="/technologies/thermal"
                caption="bg-[#e4c7a4]"
                description="Ultra-thin liquid cooling, MEMS piezoelectric active cooling chips, cold plates and coolant distribution units, engineered from chip to rack."
              >
                <AacTexture name="thermal" />
                <Image
                  src="/images/home/thermal-tile.jpg"
                  alt=""
                  width={482}
                  height={470}
                  sizes="(min-width: 64rem) 18vw, 16rem"
                  className="absolute top-[24.17%] left-[23.05%] h-[52.55%] w-[54%]"
                />
              </TechnologyCard>
              <TechnologyCard
                title="Haptics"
                href="/technologies/haptics"
                caption="bg-[#dcdedc]"
                description="Haptic actuators, haptic ICs and RichTap® design tools and SDK, engineered from signal to sensation."
              >
                <AacTexture name="haptics" />
                <Image
                  src="/images/home/haptics-tile.jpg"
                  alt=""
                  width={482}
                  height={470}
                  sizes="(min-width: 64rem) 18vw, 16rem"
                  className="absolute top-[24.08%] left-[23.05%] h-[52.05%] w-[53.56%] mix-blend-multiply"
                />
              </TechnologyCard>
            </Carousel>
          </div>
        </section>

        <section className="mt-24 mb-24 px-inset md:pl-[42%] lg:mt-32 lg:mb-36 lg:px-0 lg:pl-[57.625rem]">
          <ClosingCta problem="engineering" gap="1.211rem" />
        </section>
      </PageColumn>
    </PageShell>
  );
}

/*
 * Full-page texture layers behind everything. The layer sits outside the
 * 1440 frame and spans the viewport. Each band is placed as a share of the
 * page (the Figma offsets over 2880 x 7936). Every image covers its band
 * and is cropped to it rather than stretched, so the grain keeps its
 * shape whatever the window's proportions.
 */
function Backdrop() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <div className="absolute inset-x-0 top-[-0.526%] h-[122.913%]">
        <Image
          src="/images/home/background.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute top-[80.453%] left-[-0.931%] h-[19.585%] w-[101.207%] mix-blend-lighten">
        <Image
          src="/images/acoustics/texture-overlay.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-x-0 top-0 h-[40.696%] rotate-180 overflow-hidden mix-blend-lighten">
        <div className="absolute top-[-2.41%] left-0 h-[115.82%] w-full">
          <Image
            src="/images/optics/footer-texture.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>
      <div className="absolute top-[35.371%] left-[-0.208%] h-[37.728%] w-[100.208%] [mask-image:linear-gradient(transparent,black_12%,black_88%,transparent)] mix-blend-overlay [container-type:size]">
        <div className="absolute top-1/2 left-1/2 h-[100cqw] w-[100cqh] -translate-1/2 rotate-90 -scale-y-100 overflow-hidden">
          <div className="absolute top-[-13.65%] left-[-10.15%] h-[114.52%] w-[110.18%]">
            <Image
              src="/images/home/texture-cards.png"
              alt=""
              fill
              sizes="100vh"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Rule, section number, heading and lead. The offsets differ per section
 * and apply from 1024px up; below that the number sits above the heading.
 */
function SectionIntro({
  number,
  title,
  numberColumn,
  paddingTop,
  numberOffset = "0",
  leadWidth,
  children,
}: {
  number: string;
  title: string;
  /** Distance from the number to the heading. */
  numberColumn: string;
  /** Space between the rule and the heading. */
  paddingTop: string;
  /** Extra drop of the number below the heading's top. */
  numberOffset?: string;
  leadWidth: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="px-inset lg:pr-gutter lg:pl-content"
      style={
        {
          "--number-column": numberColumn,
          "--pad": paddingTop,
          "--number-offset": numberOffset,
          "--lead-width": leadWidth,
        } as React.CSSProperties
      }
    >
      <div className="h-px bg-rule lg:h-[0.052rem]" />
      <div className="flex flex-col gap-4 pt-5 lg:grid lg:grid-cols-[var(--number-column)_1fr] lg:gap-0 lg:pt-(--pad)">
        <p className="type-h3 text-ink-strong lg:mt-(--number-offset)">
          {number}
        </p>
        <div className="flex max-w-[38rem] flex-col gap-4 lg:max-w-(--lead-width) lg:gap-[1.357rem]">
          <h2 className="type-h2 text-ink lg:whitespace-nowrap">{title}</h2>
          <p className="max-w-[62ch] type-body text-pretty text-ink">
            {children}
          </p>
        </div>
      </div>
    </div>
  );
}

/*
 * A card grows by a hair under the pointer or keyboard focus, as on the
 * Technologies page. The carousel leaves room above and below for it.
 */
const cardLift =
  "relative transition-transform duration-700 ease-out hover:z-1 hover:scale-[1.03] focus-within:z-1 focus-within:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100";

function TechnologyCard({
  title,
  href,
  caption,
  description,
  children,
}: {
  title: string;
  href: string;
  caption: string;
  description: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <li className={`flex snap-start ${cardLift}`}>
      <SiteLink
        href={href}
        className={`group flex flex-col ${cardWidth} ${caption}`}
      >
        <div className="relative isolate aspect-[28.055/28.179] overflow-hidden">
          {children}
        </div>
        <div className="flex flex-1 flex-col px-5 pt-5 pb-7 text-ink-strong lg:px-6 lg:pt-6 lg:pb-8">
          <span className="type-h3">{title}</span>
          <span className="mt-4 type-body text-ink lg:mt-5">{description}</span>
          {/* Pinned to the foot, so the arrows line up across the row. */}
          <span className="mt-auto pt-6">
            <ArrowCircle className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </SiteLink>
    </li>
  );
}

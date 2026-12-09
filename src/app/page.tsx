import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowCircle } from "@/components/arrow";
import { Carousel } from "@/components/carousel";
import { ClosingCta } from "@/components/closing-cta";
import { DitheredImage } from "@/components/dithered-image";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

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
 * Type on this frame is drawn about 2.4% larger than the board's text
 * styles (H2 at 65.5 rather than 64, and so on), so the frame overrides
 * the type tokens below instead of changing them for every page.
 *
 * All of that holds from 1024px up (the `lg` classes). Below it there is
 * no Figma frame: the sections stack at the page inset, the card rows
 * swipe, and type and insets come from the small-screen tokens.
 */
const frameType =
  "lg:[--text-h2:2.0483rem] lg:[--text-h3:1.406rem] lg:[--text-lead:1.271rem]";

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
    <div
      data-theme="optics"
      className={`relative isolate flex w-full flex-col overflow-hidden ${frameType}`}
    >
      <Backdrop />
      <div className="mx-auto w-full max-w-page">
        <SiteHeader />
      </div>

      <Hero />

      <div className="mx-auto flex w-full max-w-page flex-col">
        <section className="mt-9 px-inset lg:mt-8 lg:pr-gutter lg:pl-content">
          <p className="max-w-[40rem] type-intro text-ink lg:max-w-[67.4rem] lg:[--text-lead:1.2839rem]">
            We see changes coming. With ambitious innovators, we turn undefined
            problems into tangible products and experiences that shape how
            people work, live and play.
            <br />
            <br />
            <span className="tracking-[0.03em]">
              Bring us your engineering problem.
            </span>
          </p>
          <Link
            href="/contact"
            aria-label="Bring us your engineering problem"
            className="relative mt-4 flex w-fit text-ink-strong after:absolute after:-inset-2 hover:opacity-70"
          >
            <ArrowCircle />
          </Link>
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
                <li key={card.title} className="flex snap-start">
                  <Link
                    href={card.href}
                    className={`group flex flex-col ${cardWidth} ${card.card}`}
                  >
                    <div className="relative aspect-[2/3] overflow-hidden lg:aspect-[3/4]">
                      <Image
                        src={card.image}
                        alt=""
                        fill
                        sizes="(min-width: 64rem) 32vw, 21rem"
                        className={`object-cover ${card.opacity}`}
                        style={{ objectPosition: card.position }}
                      />
                    </div>
                    <div className="flex flex-col items-start gap-2 pt-5 pb-6 pl-5 text-ink-strong lg:pt-6 lg:pb-7 lg:pl-6">
                      <span className="type-h3">{card.title}</span>
                      <ArrowCircle className="transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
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
                    phone&apos;s earpiece <br className="max-lg:hidden" />
                    to a 32-speaker car cabin.
                  </>
                }
              >
                {/*
                 * The plate is laid over the card with Figma's "linear
                 * burn", which CSS lacks. Inverting both layers, adding
                 * them with plus-lighter and inverting the result gives
                 * the same sum (base + plate - 1).
                 */}
                <div className="absolute inset-0 invert">
                  <div className="absolute inset-0 isolate invert">
                    <Layer
                      src="/images/acoustics/background.png"
                      className="-scale-x-100 object-cover"
                    />
                    <Turned
                      src="/images/acoustics/texture-overlay.png"
                      className="opacity-75 mix-blend-overlay"
                      turn="-rotate-90"
                      fit="object-cover"
                      dither={{ steps: 4, drift: 0.03 }}
                    />
                  </div>
                  <div className="absolute top-[23.787%] left-[23.008%] h-[52.312%] w-[53.983%] opacity-90 mix-blend-plus-lighter invert">
                    <Image
                      src="/images/home/acoustics-product.png"
                      alt=""
                      fill
                      sizes="(min-width: 64rem) 18vw, 16rem"
                      className="object-fill"
                    />
                  </div>
                </div>
              </TechnologyCard>
              <TechnologyCard
                title="Optics"
                href="/technologies/optics"
                caption="bg-[#d9e1e6]"
                description="Glass, plastic and hybrid lenses, camera modules and waveguides, engineered from wafer to module."
              >
                <Layer
                  src="/images/home/optics-background.png"
                  className="rotate-180 object-fill"
                />
                <Turned
                  src="/images/home/optics-texture.png"
                  className="opacity-50 mix-blend-color-burn"
                  turn="-rotate-90 -scale-y-100"
                  fit="object-fill"
                  dither={{ steps: 4, drift: 0.03 }}
                />
                <div className="absolute top-[23.897%] left-[23.119%] h-[52.312%] w-[53.762%] overflow-hidden mix-blend-luminosity">
                  <div className="absolute top-[-76.37%] left-[-94.26%] h-[428.31%] w-[418.62%]">
                    <Image
                      src="/images/optics/hardware.png"
                      alt=""
                      fill
                      sizes="(min-width: 64rem) 72vw, 64rem"
                    />
                  </div>
                </div>
              </TechnologyCard>
              <TechnologyCard
                title="Thermal"
                href="/technologies/thermal"
                caption="bg-[#e4c7a4]"
                description="Ultra-thin vapour chambers, micro fans, liquid cold plates and coolant distribution units, engineered from chip to rack."
              >
                <Layer
                  src="/images/thermal/background.png"
                  className="-scale-x-100 object-cover"
                />
                <Dithered
                  src="/images/home/thermal-texture.png"
                  fit="cover"
                  className="opacity-60 mix-blend-color-burn"
                  dither={{ steps: 4, drift: 0.02 }}
                />
                <div className="absolute top-[24.229%] left-[23.008%] h-[52.532%] w-[53.983%]">
                  <Turned
                    src="/images/home/thermal-product.png"
                    turn="rotate-90"
                    fit="object-fill"
                  />
                </div>
              </TechnologyCard>
            </Carousel>
          </div>
        </section>

        <section className="mt-24 mb-24 px-inset md:pl-[42%] lg:mt-32 lg:mb-36 lg:px-0 lg:pl-[57.625rem] lg:[--text-h2:2rem]">
          <ClosingCta problem="engineering" gap="1.211rem" />
        </section>
      </div>

      <SiteFooter theme="optics" />
    </div>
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

/*
 * The hero is as tall as Figma draws it only when the window has room:
 * otherwise it gives up height so the intro underneath starts above the
 * fold (the window, less the header and the intro's own height), down to
 * a floor that still holds the three words. It runs the full width of
 * the window; the words stay on the page column.
 *
 * From 1024px up the photo keeps Figma's vertical crop at any height, so
 * a shorter hero shows more of the cabin to the right rather than cutting
 * into the passenger. Below that the hero is closer to square, so the
 * photo covers it from its (mirrored) right edge: the passenger stays in
 * the right half and the words keep the pale pillar. On windows wider
 * than the column the words move in with it, so the photo grows until
 * the pillar (its first 24%) still reaches past them.
 */
function Hero() {
  return (
    <section className="relative [container-type:size] h-[clamp(18rem,calc(100svh_-_var(--spacing-header)_-_14rem),var(--hero-height))] overflow-hidden [--hero-height:26rem] sm:[--hero-height:30rem] lg:h-[clamp(22rem,calc(100svh_-_var(--spacing-header)_-_12.5rem),var(--hero-height))] lg:[--hero-height:44.49rem]">
      <div className="absolute inset-0 -scale-x-100">
        <div className="absolute inset-0 lg:inset-auto lg:top-1/2 lg:right-[-0.36%] lg:-translate-y-[34.67%] lg:aspect-[2912/1440] lg:w-[max(100cqw,302.5cqh,calc((max(0px,(100cqw_-_90rem)_/_2)_+_16.5rem)_/_0.24))]">
          <Image
            src="/images/home/hero.png"
            alt="A passenger sits back in a quiet car cabin."
            fill
            priority
            sizes="(min-width: 64rem) 150vw, (min-width: 40rem) 130vw, 220vw"
            className="object-cover object-right"
          />
        </div>
      </div>
      <div
        aria-hidden
        className="absolute inset-0 overflow-hidden opacity-80 mix-blend-soft-light"
      >
        <div className="absolute top-[-34.8%] left-0 h-[177.51%] w-[166.53%]">
          <Image
            src="/images/home/hero-grain.png"
            alt=""
            fill
            sizes="170vw"
            className="max-lg:object-cover"
          />
        </div>
      </div>
      <h1 className="relative mx-auto flex w-full max-w-page flex-col pt-14 type-h2 text-ink [--text-h2--letter-spacing:0.05em] lg:pt-[6.745rem] lg:[--text-h2:2.023rem]">
        <span className="pl-[calc(var(--spacing-inset)+2.75rem)] lg:pl-[9.4275rem]">
          sensing
        </span>
        <span className="mt-5 pl-inset lg:mt-[2.139rem] lg:pl-[5.125rem]">
          what’s
        </span>
        <span className="mt-4 pl-[calc(var(--spacing-inset)+2.75rem)] lg:mt-[1.852rem] lg:pl-[9.4275rem]">
          next
        </span>
      </h1>
    </section>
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
          <p className="type-lead text-ink">{children}</p>
        </div>
      </div>
    </div>
  );
}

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
    <li className="flex snap-start">
      <Link
        href={href}
        className={`group flex flex-col ${cardWidth} ${caption}`}
      >
        <div className="relative isolate aspect-[28.055/28.179] overflow-hidden">
          {children}
        </div>
        <div className="flex flex-1 flex-col px-5 pt-5 pb-7 text-ink-strong lg:px-6 lg:pt-6 lg:pb-8">
          <span className="flex items-start gap-[0.875rem]">
            <span className="type-h3">{title}</span>
            <ArrowCircle className="transition-transform group-hover:translate-x-1" />
          </span>
          <span className="mt-4 type-lead text-ink lg:mt-5 lg:[--text-lead:1.125rem] lg:leading-[1.25]">
            {description}
          </span>
        </div>
      </Link>
    </li>
  );
}

/** A full-bleed image layer inside a technology card. */
function Layer({ src, className }: { src: string; className: string }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes="(min-width: 64rem) 32vw, 28rem"
      className={className}
    />
  );
}

/**
 * An image layer Figma has turned a quarter turn: the image box takes the
 * parent's height as its width and the other way round, then rotates to
 * fill the parent exactly.
 */
function Turned({
  src,
  turn,
  fit,
  dither,
  className = "",
}: {
  src: string;
  /** Rotation and flip classes, e.g. "-rotate-90 -scale-y-100". */
  turn: string;
  /** "object-cover", or "object-fill" for an image Figma has pre-cropped. */
  fit: "object-cover" | "object-fill";
  /** Set to redraw the layer as a dither. */
  dither?: Dither;
  className?: string;
}) {
  return (
    <div className={`absolute inset-0 [container-type:size] ${className}`}>
      <div
        className={`absolute top-1/2 left-1/2 h-[100cqw] w-[100cqh] -translate-1/2 ${turn}`}
      >
        {dither ? (
          <Dithered
            src={src}
            fit={fit === "object-fill" ? "fill" : "cover"}
            dither={dither}
          />
        ) : (
          <Image
            src={src}
            alt=""
            fill
            sizes="(min-width: 64rem) 32vw, 28rem"
            className={fit}
          />
        )}
      </div>
    </div>
  );
}

type Dither = Omit<React.ComponentProps<typeof DitheredImage>, "src">;

/**
 * An image layer redrawn as a dither (see DitheredImage). The plain image
 * is what the server sends and what stays where WebGL is missing; once the
 * dither has its canvas, the image steps aside so the two are not drawn on
 * top of each other. The dither always covers its box, so a layer Figma
 * stretches is cropped a little instead.
 */
function Dithered({
  src,
  fit,
  dither,
  className = "",
}: {
  src: string;
  fit: "cover" | "fill";
  dither: Dither;
  className?: string;
}) {
  // The dither reads the same optimised file the browser would be sent.
  const texture = getImageProps({ src, alt: "", width: 540, height: 540 }).props
    .src;
  return (
    <div
      className={`absolute inset-0 [&:has(canvas)>img]:invisible ${className}`}
    >
      <Image
        src={src}
        alt=""
        fill
        sizes="(min-width: 64rem) 32vw, 28rem"
        className={fit === "fill" ? "object-fill" : "object-cover"}
      />
      <DitheredImage src={texture} {...dither} />
    </div>
  );
}

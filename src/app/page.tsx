import Image from "next/image";
import Link from "next/link";
import { ArrowCircle } from "@/components/arrow";
import { Carousel } from "@/components/carousel";
import { ClosingCta } from "@/components/closing-cta";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

/*
 * Homepage, from Figma "AAC_Brand #2_Homepage" (1051:1379).
 *
 * The frame is 2880 x 7936 at 2x, so every size here is the Figma value
 * halved and written in rem (the root size tracks the viewport, so the
 * frame scales as a whole). Offsets are taken from the layers themselves
 * rather than rounded to a grid: the design places most things by hand.
 *
 * Type on this frame is drawn about 2.4% larger than the board's text
 * styles (H2 at 65.5 rather than 64, and so on), so the frame overrides
 * the type tokens below instead of changing them for every page.
 */
const frameType =
  "[--text-h2:2.0483rem] [--text-h3:1.406rem] [--text-lead:1.271rem]";

const solutions = [
  {
    title: "Consumer Electronics",
    href: "/solutions/consumer-electronics",
    image: "/images/home/consumer-electronics.png",
    position: "50% 50%",
    // The first card is drawn 9px wider, out to the intro's left edge.
    card: "w-[28.53125rem] bg-[#d4d0d0]",
    caption: "pl-[1.906rem]",
    opacity: "opacity-95",
  },
  {
    title: "Robotics",
    href: "/solutions/robotics",
    image: "/images/home/robotics.png",
    position: "43.25% 50%",
    card: "w-[27.962rem] bg-[#e0dede]",
    caption: "pl-[1.335rem]",
    opacity: "opacity-95",
  },
  {
    title: "Mixed Reality",
    href: "/solutions/mixed-reality",
    image: "/images/home/mixed-reality.png",
    position: "50% 50%",
    card: "w-[27.962rem] bg-[#e7e6e6]",
    caption: "pl-[1.335rem]",
    opacity: "",
  },
];

export default function Home() {
  return (
    <div
      data-theme="optics"
      className="relative isolate flex w-full flex-col overflow-hidden"
    >
      <Backdrop />
      <div className={`mx-auto flex w-full max-w-page flex-col ${frameType}`}>
        <SiteHeader />

        <Hero />

        <section className="mt-11 pr-gutter pl-[12.21875rem]">
          <p className="max-w-[67.4rem] type-intro text-ink [--text-lead:1.2839rem]">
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
            className="mt-4 flex w-fit text-ink-strong hover:opacity-70"
          >
            <ArrowCircle />
          </Link>
        </section>

        <section className="mt-[7.96rem]">
          <SectionIntro
            number="1."
            title="Start with what you're building."
            inset="12.7584rem"
            numberColumn="14.9275rem"
            paddingTop="2.3175rem"
            numberOffset="0.124rem"
            leadWidth="49.7rem"
          >
            Cars, glasses, phones, robots and the machines that run AI each have
            their own limits of space, heat and sound. Find yours, and the
            engineers who work on it.
          </SectionIntro>
          <div className="mt-[2.988rem]">
            <Carousel
              label="solutions"
              inset="12.21875rem"
              controlsInset="12.7588rem"
              gap="1.628rem"
              cardGap="0.53rem"
            >
              {solutions.map((card) => (
                <li key={card.title} className="snap-start">
                  <Link
                    href={card.href}
                    className={`group flex h-[55.875rem] flex-col ${card.card}`}
                  >
                    <div className="relative h-[48.4375rem] overflow-hidden">
                      <Image
                        src={card.image}
                        alt=""
                        fill
                        sizes="(min-width: 64rem) 32vw, 28rem"
                        className={`object-cover ${card.opacity}`}
                        style={{ objectPosition: card.position }}
                      />
                    </div>
                    <div
                      className={`flex flex-col items-start gap-2 pt-[1.741rem] text-ink-strong ${card.caption}`}
                    >
                      <span className="type-h3">{card.title}</span>
                      <ArrowCircle className="transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </li>
              ))}
            </Carousel>
          </div>
        </section>

        <section className="mt-[13.38rem]">
          <SectionIntro
            number="2."
            title="Where disciplines meet."
            inset="12.34375rem"
            numberColumn="14.1826rem"
            paddingTop="2.2706rem"
            leadWidth="48.32rem"
          >
            The hardest problems in a product sit where sound, sight, touch and
            heat compete for the same small space. We design across all of them.
            <br />
            Know what you need? Start with a technology.
          </SectionIntro>
          <div className="mt-[4.86rem]">
            <Carousel
              label="technologies"
              inset="12.34375rem"
              controlsInset="12.28125rem"
              gap="2.0875rem"
              cardGap="0.574rem"
            >
              <TechnologyCard
                title="Acoustics"
                href="/technologies/acoustics"
                caption="bg-[#ede8da]"
                description={
                  <>
                    Micro speakers, MEMS microphones and tuning, from a
                    phone&apos;s earpiece
                    <br />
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
                    />
                  </div>
                  <div className="absolute top-[6.703rem] left-[6.455rem] h-[14.741rem] w-[15.145rem] opacity-90 mix-blend-plus-lighter invert">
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
                />
                <div className="absolute top-[6.734rem] left-[6.486rem] h-[14.741rem] w-[15.083rem] overflow-hidden mix-blend-luminosity">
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
                <Layer
                  src="/images/home/thermal-texture.png"
                  className="object-cover opacity-60 mix-blend-color-burn"
                />
                <div className="absolute top-[6.8275rem] left-[6.455rem] h-[14.803rem] w-[15.145rem]">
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

        <section className="mt-[9.49rem] mb-40 pl-[57.625rem] [--text-h2:2rem]">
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
 * frame (the Figma offsets over 2880 x 7936) and its image is stretched or
 * cropped by the same percentages Figma uses, so the textures hold their
 * composition at any width.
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
          />
        </div>
      </div>
      <div className="absolute top-[35.371%] left-[-0.208%] h-[37.728%] w-[100.208%] mix-blend-overlay [container-type:size]">
        <div className="absolute top-1/2 left-1/2 h-[100cqw] w-[100cqh] -translate-1/2 rotate-90 -scale-y-100 overflow-hidden">
          <div className="absolute top-[-13.65%] left-[-10.15%] h-[114.52%] w-[110.18%]">
            <Image
              src="/images/home/texture-cards.png"
              alt=""
              fill
              sizes="100vh"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative h-[44.49rem] overflow-hidden">
      <div className="absolute inset-0 -scale-x-100">
        <div className="absolute top-[-1.87%] left-[-49.25%] size-[149.61%]">
          <Image
            src="/images/home/hero.png"
            alt="A passenger sits back in a quiet car cabin."
            fill
            priority
            sizes="150vw"
          />
        </div>
      </div>
      <div
        aria-hidden
        className="absolute inset-0 overflow-hidden opacity-80 mix-blend-soft-light"
      >
        <div className="absolute top-[-34.8%] left-0 h-[177.51%] w-[166.53%]">
          <Image src="/images/home/hero-grain.png" alt="" fill sizes="170vw" />
        </div>
      </div>
      <h1 className="relative flex flex-col pt-[6.745rem] type-h2 text-ink [--text-h2--letter-spacing:0.05em] [--text-h2:2.023rem]">
        <span className="pl-[9.4275rem]">sensing</span>
        <span className="mt-[2.139rem] pl-[5.125rem]">what’s</span>
        <span className="mt-[1.852rem] pl-[9.4275rem]">next</span>
      </h1>
    </section>
  );
}

/** Rule, section number, heading and lead. Offsets differ per section. */
function SectionIntro({
  number,
  title,
  inset,
  numberColumn,
  paddingTop,
  numberOffset = "0",
  leadWidth,
  children,
}: {
  number: string;
  title: string;
  /** Left edge of the rule and number. */
  inset: string;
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
    <div style={{ paddingLeft: inset }}>
      <div className="h-[0.052rem] bg-rule" />
      <div
        className="grid pr-gutter"
        style={{ gridTemplateColumns: `${numberColumn} 1fr`, paddingTop }}
      >
        <p
          className="type-h3 text-ink-strong"
          style={{ marginTop: numberOffset }}
        >
          {number}
        </p>
        <div
          className="flex flex-col gap-[1.357rem]"
          style={{ maxWidth: leadWidth }}
        >
          <h2 className="type-h2 whitespace-nowrap text-ink">{title}</h2>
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
    <li className="snap-start">
      <Link
        href={href}
        className={`group flex w-[28.055rem] flex-col ${caption}`}
      >
        <div className="relative isolate h-[28.179rem] overflow-hidden">
          {children}
        </div>
        <div className="flex h-[10.955rem] flex-col pt-[1.334rem] pr-[2.731rem] pl-[1.5206rem] text-ink-strong">
          <span className="flex items-start gap-[0.875rem]">
            <span className="type-h3">{title}</span>
            <ArrowCircle className="transition-transform group-hover:translate-x-1" />
          </span>
          <span className="mt-[1.598rem] type-lead text-ink [--text-lead:1.2414rem]">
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
  className = "",
}: {
  src: string;
  /** Rotation and flip classes, e.g. "-rotate-90 -scale-y-100". */
  turn: string;
  /** "object-cover", or "object-fill" for an image Figma has pre-cropped. */
  fit: string;
  className?: string;
}) {
  return (
    <div className={`absolute inset-0 [container-type:size] ${className}`}>
      <div
        className={`absolute top-1/2 left-1/2 h-[100cqw] w-[100cqh] -translate-1/2 ${turn}`}
      >
        <Image
          src={src}
          alt=""
          fill
          sizes="(min-width: 64rem) 32vw, 28rem"
          className={fit}
        />
      </div>
    </div>
  );
}

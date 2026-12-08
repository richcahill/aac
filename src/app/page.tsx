import Image from "next/image";
import Link from "next/link";
import { ArrowCircle } from "@/components/arrow";
import { Carousel } from "@/components/carousel";
import { ClosingCta } from "@/components/closing-cta";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

/*
 * Homepage, from Figma "AAC_Brand #2_Homepage" (1051:1379). Sizes are the
 * 2x Figma values halved; the page is laid out on a 1440px frame.
 */

const inset = "pl-[12.25rem]";

const solutions = [
  {
    title: "Consumer Electronics",
    href: "/solutions/consumer-electronics",
    image: "/images/home/consumer-electronics.png",
    position: "50% 50%",
    caption: "bg-[#d4d0d0]",
  },
  {
    title: "Robotics",
    href: "/solutions/robotics",
    image: "/images/home/robotics.png",
    position: "43.3% 50%",
    caption: "bg-[#e0dede]",
  },
  {
    title: "Mixed Reality",
    href: "/solutions/mixed-reality",
    image: "/images/home/mixed-reality.png",
    position: "50% 50%",
    caption: "bg-[#e7e6e6]",
  },
];

export default function Home() {
  return (
    <div
      data-theme="optics"
      className="relative isolate flex w-full flex-col overflow-hidden"
    >
      <Backdrop />
      <div className="mx-auto flex w-full max-w-page flex-col">
        <SiteHeader />

        <Hero />

        <section className={`mt-11 ${inset} pr-gutter`}>
          <p className="max-w-[67.4rem] type-intro text-ink">
            We see changes coming. With ambitious innovators, we turn undefined
            problems into tangible products and experiences that shape how
            people work, live and play.
            <br />
            <br />
            Bring us your engineering problem.
          </p>
          <Link
            href="/contact"
            aria-label="Bring us your engineering problem"
            className="mt-4 inline-flex text-ink-strong hover:opacity-70"
          >
            <ArrowCircle />
          </Link>
        </section>

        <section className="mt-32">
          <SectionIntro
            number="1."
            title="Start with what you're building."
            className="pl-[12.75rem]"
          >
            Cars, glasses, phones, robots and the machines that run AI each have
            their own limits of space, heat and sound. Find yours, and the
            engineers who work on it.
          </SectionIntro>
          <div className="mt-12">
            <Carousel label="solutions" inset={inset}>
              {solutions.map((card) => (
                <li key={card.title} className="snap-start">
                  <Link
                    href={card.href}
                    className={`group flex h-[55.875rem] w-[28rem] flex-col ${card.caption}`}
                  >
                    <div className="relative h-[48.4375rem] overflow-hidden">
                      <Image
                        src={card.image}
                        alt=""
                        fill
                        sizes="(min-width: 64rem) 32vw, 28rem"
                        className="object-cover opacity-95"
                        style={{ objectPosition: card.position }}
                      />
                    </div>
                    <div className="flex flex-col items-start gap-2 px-[1.9rem] pt-[1.7rem] text-ink-strong">
                      <span className="type-h3">{card.title}</span>
                      <ArrowCircle className="transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </li>
              ))}
            </Carousel>
          </div>
        </section>

        <section className="mt-[13.4rem]">
          <SectionIntro
            number="2."
            title="Where disciplines meet."
            className="pl-[12.35rem]"
          >
            The hardest problems in a product sit where sound, sight, touch and
            heat compete for the same small space. We design across all of them.
            <br />
            Know what you need? Start with a technology.
          </SectionIntro>
          <div className="mt-[4.95rem]">
            <Carousel label="technologies" inset={inset}>
              <TechnologyCard
                title="Acoustics"
                href="/technologies/acoustics"
                caption="bg-[#ede8da]"
                description="Micro speakers, MEMS microphones and tuning, from a phone's earpiece to a 32-speaker car cabin."
              >
                <Layer
                  src="/images/acoustics/background.png"
                  className="-scale-x-100"
                />
                <Layer
                  src="/images/acoustics/texture-overlay.png"
                  className="-rotate-90 opacity-75 mix-blend-overlay"
                />
                <Product
                  src="/images/home/acoustics-product.png"
                  className="object-cover object-bottom opacity-90"
                />
              </TechnologyCard>
              <TechnologyCard
                title="Optics"
                href="/technologies/optics"
                caption="bg-[#d9e1e6]"
                description="Glass, plastic and hybrid lenses, camera modules and waveguides, engineered from wafer to module."
              >
                <Layer
                  src="/images/home/optics-background.png"
                  className="rotate-180 object-bottom"
                />
                <Layer
                  src="/images/home/optics-texture.png"
                  className="-rotate-90 -scale-y-100 object-bottom opacity-50 mix-blend-color-burn"
                />
                <div className="absolute top-[6.7rem] left-[6.5rem] h-[14.75rem] w-[15.08rem] overflow-hidden mix-blend-luminosity">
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
                  className="-scale-x-100"
                />
                <Layer
                  src="/images/home/thermal-texture.png"
                  className="opacity-60 mix-blend-color-burn"
                />
                <div className="absolute top-[6.825rem] left-[6.45rem] flex h-[14.8rem] w-[15.15rem] items-center justify-center">
                  <div className="relative h-[15.15rem] w-[14.8rem] rotate-90">
                    <Image
                      src="/images/home/thermal-product.png"
                      alt=""
                      fill
                      sizes="(min-width: 64rem) 18vw, 16rem"
                      className="object-cover object-bottom"
                    />
                  </div>
                </div>
              </TechnologyCard>
            </Carousel>
          </div>
        </section>

        <section className="mt-[9.5rem] mb-40 pl-[57.625rem]">
          <ClosingCta problem="engineering" />
        </section>
      </div>

      <SiteFooter theme="optics" />
    </div>
  );
}

/*
 * Full-page texture layers behind everything. The layer sits outside the
 * 1440 frame and spans the viewport; each band is placed as a share of the
 * page height (the Figma offsets over its 3968px frame), covers its box and
 * fades out at its ends, so the textures hold at any width and page length
 * without a visible seam where a crop cuts through them.
 */
function Backdrop() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <Image
        src="/images/home/background.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-x-0 top-0 h-[40.68%] rotate-180 [mask-image:linear-gradient(to_bottom,transparent,black_12%)] mix-blend-lighten">
        <Image
          src="/images/optics/footer-texture.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-x-0 top-[35.35%] h-[37.73%] [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] mix-blend-overlay [container-type:size]">
        <div className="absolute top-1/2 left-1/2 h-[100cqw] w-[100cqh] -translate-1/2 rotate-90 -scale-y-100">
          <Image
            src="/images/home/texture-cards.png"
            alt=""
            fill
            sizes="100vh"
            className="object-cover"
          />
        </div>
      </div>
      <div className="absolute inset-x-0 top-[80.42%] bottom-0 [mask-image:linear-gradient(to_bottom,transparent,black_12%)] mix-blend-lighten">
        <Image
          src="/images/acoustics/texture-overlay.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative h-[44.5rem] overflow-hidden">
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
      <h1 className="relative flex flex-col gap-[1.85rem] pt-[6.7rem] type-h2 tracking-[0.05em] text-ink">
        <span className="pl-[9.425rem]">sensing</span>
        <span className="pl-[5.125rem]">what’s</span>
        <span className="pl-[9.425rem]">next</span>
      </h1>
    </section>
  );
}

function SectionIntro({
  number,
  title,
  className,
  children,
}: {
  number: string;
  title: string;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <div className="border-t border-rule pt-[2.3rem]">
        <div className="grid grid-cols-[14.25rem_1fr] pr-gutter">
          <p className="type-h3 text-ink-strong">{number}</p>
          <div className="flex max-w-[49.4rem] flex-col gap-[1.4rem]">
            <h2 className="type-h2 text-ink">{title}</h2>
            <p className="type-lead text-ink">{children}</p>
          </div>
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
  description: string;
  children: React.ReactNode;
}) {
  return (
    <li className="snap-start">
      <Link
        href={href}
        className={`group flex w-[28.05rem] flex-col ${caption}`}
      >
        <div className="relative isolate h-[28.2rem] overflow-hidden">
          {children}
        </div>
        <div className="flex h-[10.95rem] flex-col gap-[1.8rem] px-6 pt-[1.3rem] pr-11 text-ink-strong">
          <span className="flex items-center gap-3">
            <span className="type-h3">{title}</span>
            <ArrowCircle className="transition-transform group-hover:translate-x-1" />
          </span>
          <span className="type-lead text-ink">{description}</span>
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
      className={`object-cover ${className}`}
    />
  );
}

/** The product shot centred in a technology card. */
function Product({ src, className }: { src: string; className: string }) {
  return (
    <div className="absolute top-[6.7rem] left-[6.45rem] h-[14.75rem] w-[15.15rem]">
      <Image
        src={src}
        alt=""
        fill
        sizes="(min-width: 64rem) 18vw, 16rem"
        className={className}
      />
    </div>
  );
}

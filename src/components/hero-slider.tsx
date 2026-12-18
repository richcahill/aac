"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SiteLink } from "@/components/site-link";
import { getSolution } from "@/lib/solutions";

/*
 * Homepage hero, from the five Figma hero frames that sit side by side
 * (2879 x 1424 each): one photo per market, with "sensing what's next" set
 * where each photo leaves room for it. The photos cross-fade on a timer
 * and drift slowly while they show; the three words travel to the next
 * frame's arrangement and take its colour. Each photo names the market it
 * shows at the hero's foot, as a link to that market's page; a light veil
 * over the photo keeps the words readable without hard contrast.
 */
type Slide = {
  src: string;
  alt: string;
  /** The market this photo shows; its name and line caption the photo. */
  solution: string;
  /** Colour of the words on this photo. */
  ink: string;
  /** Top of the first word, as a share of the frame's height. */
  top: number;
  /** Left edge of each word in the frame, in rem (px / 32). */
  left: [number, number, number];
  /** Where the photo holds when the hero is narrower than the frame. */
  position?: string;
  /** The automotive photo is mirrored and enlarged from its pillar edge. */
  mirrored?: boolean;
  /** A pale wash under dark words on a busy photo. */
  wash?: boolean;
};

const slides: Slide[] = [
  {
    src: "/images/home/hero.png",
    solution: "automotive",
    alt: "A passenger sits back in a quiet car cabin.",
    ink: "#13205e",
    top: 216 / 1424,
    left: [9.4375, 5.125, 9.4375],
    mirrored: true,
  },
  {
    src: "/images/home/hero-mixed-reality.jpg",
    solution: "mixed-reality",
    alt: "A woman adjusts a pair of smart glasses at home.",
    ink: "#ffffff",
    top: 181 / 1424,
    left: [7.625, 3.5, 7.625],
    position: "78% 50%",
  },
  {
    src: "/images/home/hero-thermal.jpg",
    solution: "ai-infrastructure",
    alt: "A copper heat spreader and fan inside a server.",
    ink: "#ffffff",
    top: 627 / 1424,
    left: [3.5, 8.25, 3.5],
    position: "70% 50%",
  },
  {
    src: "/images/home/hero-consumer-electronics.jpg",
    solution: "consumer-electronics",
    alt: "A runner wears open-ear headphones in a park.",
    ink: "#ffffff",
    top: 176 / 1424,
    left: [3.53, 8.28, 3.53],
    position: "66% 50%",
  },
  {
    src: "/images/home/hero-robotics.jpg",
    solution: "robotics",
    alt: "A robotic hand rests on a napkin beside a plate.",
    ink: "#011051",
    top: 138 / 1424,
    left: [3.53, 8.28, 8.28],
    position: "80% 50%",
    wash: true,
  },
];

const words = ["sensing", "what’s", "next"];

/** How long each photo shows, and how long the change between two takes. */
const HOLD = 6500;
const FADE = 1400;

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);

  // People who ask for reduced motion get the first photo and the controls.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || still) return;
    const timer = window.setTimeout(
      () => setActive((index) => (index + 1) % slides.length),
      HOLD,
    );
    return () => window.clearTimeout(timer);
  }, [active, paused, still]);

  const slide = slides[active];
  /* Narrow screens indent a word when the frame sets it right of another. */
  const minLeft = Math.min(...slide.left);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="AAC Technologies: sensing what’s next"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative [container-type:size] h-[clamp(18rem,calc(100svh_-_var(--spacing-header)_-_14rem),var(--hero-height))] overflow-hidden [--hero-height:26rem] [--pitch:3.1rem] sm:[--hero-height:30rem] lg:h-[clamp(22rem,calc(100svh_-_var(--spacing-header)_-_12.5rem),var(--hero-height))] lg:[--hero-height:44.49rem] lg:[--pitch:4.06rem]"
    >
      {slides.map((item, index) => {
        const shown = index === active;
        return (
          <div
            key={item.src}
            aria-hidden={!shown}
            className={`absolute inset-0 transition-opacity ease-in-out ${shown ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDuration: `${FADE}ms` }}
          >
            {/* The slow drift: in while the photo shows, back once it has gone. */}
            <div
              className={`absolute inset-0 transition-[scale] ease-linear ${shown && !still ? "scale-[1.045]" : "scale-100"}`}
              style={{ transitionDuration: `${HOLD + FADE}ms` }}
            >
              {item.mirrored ? (
                <div className="absolute inset-0 -scale-x-100">
                  <div className="absolute inset-0 lg:inset-auto lg:top-1/2 lg:right-[-0.36%] lg:-translate-y-[34.67%] lg:aspect-[2912/1440] lg:w-[max(100cqw,302.5cqh,calc((max(0px,(100cqw_-_90rem)_/_2)_+_16.5rem)_/_0.24))]">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      priority
                      sizes="(min-width: 64rem) 150vw, (min-width: 40rem) 130vw, 220vw"
                      className="object-cover object-right"
                    />
                  </div>
                </div>
              ) : (
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading="eager"
                  sizes="(min-width: 64rem) 100vw, 180vw"
                  className="object-cover"
                  style={{ objectPosition: item.position }}
                />
              )}
            </div>
            {item.wash && (
              <div className="absolute inset-y-0 left-0 w-2/3 bg-linear-to-r from-white/55 via-white/25 to-transparent" />
            )}
            {/* The veil: dark under white words, pale under dark ones, deepest at the foot where the caption sits. */}
            {item.ink === "#ffffff" ? (
              <div className="absolute inset-0 bg-linear-to-t from-ink-strong/45 via-ink-strong/15 to-ink-strong/10" />
            ) : (
              <div className="absolute inset-0 bg-linear-to-t from-white/80 via-white/15 via-45% to-transparent" />
            )}
          </div>
        );
      })}

      <div className="relative mx-auto h-full w-full max-w-page">
        {/*
         * Each word is placed from the top-left corner and moved with
         * translate, so a change of photo carries it to its new place. The
         * block keeps clear of the hero's foot when the window is short.
         */}
        <h1
          className="type-h2"
          style={
            {
              color: slide.ink,
              "--top": slide.top,
              transition: `color ${FADE}ms ease-in-out`,
            } as React.CSSProperties
          }
        >
          {words.map((word, index) => (
            <span
              key={word}
              className="absolute top-0 left-0 block whitespace-nowrap [translate:calc(var(--spacing-inset)_+_var(--indent)_*_2.75rem)_calc(min(var(--top)_*_100cqh,100cqh_-_3_*_var(--pitch)_-_12.5rem)_+_var(--line)_*_var(--pitch))] lg:[translate:var(--left)_calc(min(var(--top)_*_100cqh,100cqh_-_3_*_var(--pitch)_-_14rem)_+_var(--line)_*_var(--pitch))]"
              style={
                {
                  "--left": `${slide.left[index]}rem`,
                  "--indent": slide.left[index] > minLeft ? 1 : 0,
                  "--line": index,
                  transition: still
                    ? "none"
                    : `translate ${FADE}ms cubic-bezier(0.65, 0, 0.2, 1) ${index * 90}ms`,
                } as React.CSSProperties
              }
            >
              {word}
              {index < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>

        {/* The market each photo shows, stacked in one place; only the current one can be reached. */}
        {slides.map((item, index) => {
          const solution = getSolution(item.solution);
          if (!solution) return null;
          const shown = index === active;
          return (
            <div
              key={item.solution}
              inert={!shown}
              className={`absolute bottom-12 left-(--spacing-inset) max-w-[calc(100%_-_2.5rem)] transition-opacity ease-in-out lg:bottom-8 lg:left-[3.5rem] lg:max-w-[calc(100%_-_20rem)] ${shown ? "opacity-100" : "opacity-0"}`}
              style={{ color: item.ink, transitionDuration: `${FADE}ms` }}
            >
              <SiteLink
                href={`/solutions/${solution.slug}`}
                className="group flex flex-col gap-1.5"
              >
                <span className="type-h3">{solution.name}</span>
                <span className="type-body underline-offset-[0.25em] group-hover:underline">
                  {solution.heading}
                </span>
                {/* The market's opening lines: the first sentence on a phone, all of them on a desktop. */}
                <span className="mt-1.5 type-small text-pretty lg:hidden">
                  {solution.lead.split(/(?<=\.)\s/)[0]}
                </span>
                <span className="mt-1.5 hidden max-w-[40rem] type-body text-pretty lg:block">
                  {solution.lead}
                </span>
              </SiteLink>
            </div>
          );
        })}
      </div>

      {/* One bar per photo, in the hero's bottom right corner; the current one fills as its time runs. */}
      <div
        role="group"
        aria-label="Choose a photo"
        className="absolute right-4 bottom-4 flex gap-1 lg:right-5 lg:bottom-5"
        style={{ color: slide.ink, transition: `color ${FADE}ms` }}
      >
        {slides.map((item, index) => (
          <button
            key={item.src}
            type="button"
            aria-label={`Photo ${index + 1} of ${slides.length}`}
            aria-current={index === active}
            onClick={() => setActive(index)}
            className="relative h-6 w-9 cursor-pointer after:absolute after:inset-x-0 after:bottom-0 after:h-1.5 after:bg-current after:opacity-40 lg:w-12"
          >
            <span
              key={index === active ? `run-${active}` : "idle"}
              className={`absolute inset-x-0 bottom-0 z-10 h-1.5 origin-left bg-current ${
                index === active
                  ? still || paused
                    ? "scale-x-100"
                    : "animate-[hero-tick_linear_forwards]"
                  : "scale-x-0"
              }`}
              style={{ animationDuration: `${HOLD}ms` }}
            />
          </button>
        ))}
      </div>
    </section>
  );
}

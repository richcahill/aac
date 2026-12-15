import Image from "next/image";
import { AacTexture } from "@/components/aac-texture";
import { ArrowCircle } from "@/components/arrow";
import { SiteLink } from "@/components/site-link";
import type { TextureName } from "@/lib/aac-textures.js";

export type DeckCard = {
  slug: TextureName;
  name: string;
  /** What the texture prints over. */
  surface: string;
  /** The caption bar and the ink on it. */
  bar: string;
  ink: string;
};

/** How much larger the featured card is: the Figma frame's 323 against 265. */
const GROW = 1.22;

/*
 * The technology cards as one row, from the Figma "Technologies" frame:
 * four portrait cards, the featured one larger than the rest. The cards
 * do not move; only their textures are live.
 *
 * The size difference is a transform, so every texture renders at one
 * size. Below 1024px the cards are a plain two-by-two grid.
 */
export function TechnologyDeck({
  cards,
  featured = 0,
}: {
  cards: DeckCard[];
  /** The card drawn larger. */
  featured?: number;
}) {
  const active = featured;
  return (
    <ul className="grid grid-cols-2 gap-2 lg:flex lg:items-center lg:gap-[1.7%] lg:px-[2.5%] lg:py-[4%]">
      {cards.map((card, index) => {
        const side = Math.sign(index - active);
        return (
          <li
            key={card.slug}
            className="deck-card relative min-w-0 lg:flex-1"
            style={
              {
                "--deck-scale": index === active ? GROW : 1,
                "--deck-shift": `${side * (GROW - 1) * 50}%`,
                zIndex: index === active ? 1 : 0,
              } as React.CSSProperties
            }
          >
            <SiteLink
              href={`/technologies/${card.slug}`}
              className="group flex flex-col"
              style={{ backgroundColor: card.surface }}
            >
              <div className="relative isolate aspect-[477/675] overflow-hidden">
                <AacTexture name={card.slug} maxDpr={1.5} />
                <Image
                  src={`/images/technologies/${card.slug}-object.jpg`}
                  alt=""
                  width={240}
                  height={508}
                  sizes="(min-width: 64rem) 12vw, 25vw"
                  className="absolute top-[14.4%] left-1/4 h-[75.6%] w-1/2 object-cover"
                />
              </div>
              <div
                className="flex items-center justify-between gap-3 px-[4%] py-[2.6%] font-mono text-label tracking-mono"
                style={{ backgroundColor: card.bar, color: card.ink }}
              >
                {card.name}
                <ArrowCircle className="!size-[1.2em] transition-transform group-hover:translate-x-0.5" />
              </div>
            </SiteLink>
          </li>
        );
      })}
    </ul>
  );
}

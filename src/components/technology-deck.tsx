import Image from "next/image";
import { AacTexture } from "@/components/aac-texture";
import { ArrowCircle } from "@/components/arrow";
import { SiteLink } from "@/components/site-link";
import type { TextureName } from "@/lib/aac-textures.js";

export type DeckCard = {
  slug: TextureName;
  name: string;
  /** What the texture prints over, and the caption's colour. */
  surface: string;
  strapline: string;
};

/*
 * The technology cards as one row of four equal portrait cards, from the
 * Figma "Technologies" frame. Pointing at (or tabbing to) a card scales it
 * up by a hair; nothing else moves. Below 1024px the cards are a
 * two-by-two grid.
 */
export function TechnologyDeck({ cards }: { cards: DeckCard[] }) {
  return (
    <ul className="grid grid-cols-2 gap-2 lg:flex lg:gap-[1.7%]">
      {cards.map((card) => (
        <li
          key={card.slug}
          className="relative min-w-0 transition-transform duration-700 ease-out hover:z-1 hover:scale-[1.03] focus-within:z-1 focus-within:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100 lg:flex-1"
        >
          <SiteLink
            href={`/technologies/${card.slug}`}
            className="group flex h-full flex-col"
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
            {/* The caption every other card on the site has: name, a line, and the arrow pinned to the foot. */}
            <div className="flex flex-1 flex-col px-5 pt-5 pb-6 text-ink-strong lg:px-6 lg:pt-6 lg:pb-7">
              <span className="type-h3">{card.name}</span>
              <span className="mt-3 type-body text-ink lg:mt-4">
                {card.strapline}
              </span>
              <span className="mt-auto pt-5">
                <ArrowCircle className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </SiteLink>
        </li>
      ))}
    </ul>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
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

/** How much the card in focus grows: the Figma frame's 323 against 265. */
const GROW = 1.22;

/*
 * The technology cards as one row, from the Figma "Technologies" frame:
 * four portrait cards, the one in focus larger than the rest. Pointing at
 * (or tabbing to) a card swells it and eases its neighbours aside, each a
 * beat later the further away it is, so the row moves like one soft body.
 *
 * Only transforms change, so the live textures are never resized. Below
 * 1024px the cards are a plain two-by-two grid.
 */
export function TechnologyDeck({
  cards,
  initial = 0,
}: {
  cards: DeckCard[];
  /** The card in focus before anyone points at one. */
  initial?: number;
}) {
  const [active, setActive] = useState(initial);
  return (
    <ul className="grid grid-cols-2 gap-2 lg:flex lg:items-center lg:gap-[1.7%] lg:px-[2.5%] lg:py-[4%]">
      {cards.map((card, index) => {
        const side = Math.sign(index - active);
        return (
          <li
            key={card.slug}
            onPointerEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            className="deck-card relative min-w-0 lg:flex-1"
            style={
              {
                "--deck-scale": index === active ? GROW : 1,
                "--deck-shift": `${side * (GROW - 1) * 50}%`,
                "--deck-delay": `${Math.abs(index - active) * 45}ms`,
                "--deck-order": index,
                zIndex: index === active ? 1 : 0,
              } as React.CSSProperties
            }
          >
            <SiteLink
              href={`/technologies/${card.slug}`}
              className="deck-rise group flex flex-col"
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

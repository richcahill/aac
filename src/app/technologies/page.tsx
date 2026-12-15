import type { Metadata } from "next";
import { PageColumn, PageShell } from "@/components/page-shell";
import { ClosingCta } from "@/components/closing-cta";
import { PageBackdrop } from "@/components/page-backdrop";
import { technologies } from "@/lib/technologies";
import { TechnologyDeck, type DeckCard } from "@/components/technology-deck";

export const metadata: Metadata = { title: "Technologies | AAC Technologies" };

/*
 * Each card's colours, from the Figma frame: what its texture prints over,
 * and its caption bar. The order is the frame's, with Acoustics in focus.
 */
const cards: DeckCard[] = (
  [
    ["thermal", "#e4c7a4", "#923a0d", "#ffffff"],
    ["acoustics", "#ede8da", "#8b6213", "#ffffff"],
    ["haptics", "#dcdedc", "#383b3f", "#ffffff"],
    ["optics", "#d9e1e6", "#799cdb", "var(--color-ink-strong)"],
  ] as const
).map(([slug, surface, bar, ink]) => ({
  slug,
  name: technologies.find((technology) => technology.slug === slug)!.name,
  surface,
  bar,
  ink,
}));

/*
 * Technologies index, from the Figma "Technologies" frame: the title and
 * the line about it side by side under a rule, then the four technologies
 * as a row of portrait cards that swell under the pointer.
 */
export default function TechnologiesPage() {
  return (
    <PageShell theme="optics" backdrop={<PageBackdrop />}>
      <PageColumn>
        <section className="mt-10 px-inset text-ink lg:mt-10 lg:pr-gutter lg:pl-content">
          <div className="grid gap-x-10 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,27.5rem)] lg:border-t lg:border-rule lg:pt-6">
            <h1 className="type-h1">Technologies</h1>
            <p className="max-w-[40rem] type-body text-pretty lg:pt-2">
              The hardest problems in a product sit where sound, sight, touch
              and heat compete for the same small space. We design across all
              of them.
            </p>
          </div>
        </section>

        <div className="mt-10 px-inset lg:mt-12 lg:pr-gutter lg:pl-content">
          <div className="lg:ml-auto lg:w-[86%]">
            <TechnologyDeck cards={cards} initial={1} />
          </div>
        </div>

        <section className="mt-20 mb-24 px-inset lg:mt-24 lg:mb-28 lg:px-0 lg:pl-content">
          <ClosingCta problem="engineering" gap="1.211rem" />
        </section>
      </PageColumn>
    </PageShell>
  );
}

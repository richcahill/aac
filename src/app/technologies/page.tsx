import type { Metadata } from "next";
import { SiteLink } from "@/components/site-link";
import { PageColumn, PageShell } from "@/components/page-shell";
import { AacTexture } from "@/components/aac-texture";
import { ArrowCircle } from "@/components/arrow";
import { ClosingCta } from "@/components/closing-cta";
import { PageBackdrop } from "@/components/page-backdrop";
import { technologies } from "@/lib/technologies";
import type { ThemeName } from "@/lib/themes";

export const metadata: Metadata = { title: "Technologies | AAC Technologies" };

/* Each tile's colour: what its texture prints over, and its caption. */
const surfaces: Record<ThemeName, string> = {
  acoustics: "#ede8da",
  optics: "#d9e1e6",
  thermal: "#e4c7a4",
  haptics: "#dcdedc",
};

/*
 * Technologies index. There is no Figma frame for this page yet: every
 * technology gets a large tile filled with its own animated texture, the
 * homepage cards' shaders shown at full size, two to a row.
 */
export default function TechnologiesPage() {
  return (
    <PageShell theme="optics" backdrop={<PageBackdrop />}>
      <PageColumn>
        <section className="mt-10 px-inset text-ink lg:mt-16 lg:pr-gutter lg:pl-content">
          <h1 className="type-h1">Technologies</h1>
          <p className="mt-5 max-w-[40rem] type-lead lg:max-w-[49.7rem]">
            The hardest problems in a product sit where sound, sight, touch and
            heat compete for the same small space. We design across all of them.
          </p>
        </section>

        <ul className="mt-10 grid gap-2 px-inset sm:grid-cols-2 lg:mt-14 lg:pr-gutter lg:pl-content">
          {technologies.map((technology) => (
            <li key={technology.slug} className="flex">
              <SiteLink
                href={`/technologies/${technology.slug}`}
                className="group flex w-full flex-col"
                style={{ backgroundColor: surfaces[technology.slug] }}
              >
                <div className="relative isolate aspect-[4/3] overflow-hidden lg:aspect-[16/11]">
                  <AacTexture name={technology.slug} maxDpr={1.5} />
                </div>
                <div className="flex flex-1 flex-col items-start gap-2 px-5 pt-5 pb-6 text-ink-strong lg:px-6 lg:pt-6 lg:pb-7">
                  <span className="type-h3">{technology.name}</span>
                  <span className="type-body text-ink">
                    {technology.strapline}
                  </span>
                  <span className="mt-auto pt-4">
                    <ArrowCircle className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </SiteLink>
            </li>
          ))}
        </ul>

        <section className="mt-20 mb-24 px-inset lg:mt-24 lg:mb-28 lg:px-0 lg:pl-content">
          <ClosingCta problem="engineering" gap="1.211rem" />
        </section>
      </PageColumn>
    </PageShell>
  );
}

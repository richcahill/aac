import type { Metadata } from "next";
import Image from "next/image";
import { ArrowCircle } from "@/components/arrow";
import { Closing, D2Column, D2Shell, PageHead } from "@/components/d2/kit";
import { SiteLink } from "@/components/site-link";
import { d2 } from "@/lib/routes";
import { technologies } from "@/lib/technologies";

export const metadata: Metadata = { title: "Technologies | AAC Technologies" };

/*
 * Direction 2 technologies index. No frame of its own: the ruled card row
 * of the D2 technology pages, a card per technology, under the page head.
 */
export default function D2TechnologiesPage() {
  return (
    <D2Shell theme="optics" backdrop="neutral">
      <PageHead
        trail={[{ label: "Technologies" }]}
        title="Technologies"
        intro="The hardest problems in a product sit where sound, sight, touch and heat compete for the same small space. We design across all of them."
      />
      <D2Column className="mt-12 lg:mt-[3.4rem]">
        <ul className="grid border border-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          {technologies.map((technology, index) => (
            <li
              key={technology.slug}
              className="border-ink/15 not-first:max-sm:border-t sm:even:border-l lg:border-l lg:first:border-l-0 sm:[&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0"
            >
              <SiteLink
                href={d2(`/technologies/${technology.slug}`)}
                className="group flex h-full flex-col p-[0.95rem] text-ink-strong"
              >
                <span className="type-label text-ink/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-2 type-h3">{technology.name}</span>
                <span className="mt-1 type-small text-ink">
                  {technology.strapline}
                </span>
                <div className="relative mt-8 aspect-[4/5] overflow-hidden lg:mt-[2.2rem]">
                  <Image
                    src={technology.portrait.src}
                    alt=""
                    fill
                    sizes="(min-width: 64rem) 22vw, (min-width: 40rem) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <ArrowCircle className="mt-5 transition-transform group-hover:translate-x-1" />
              </SiteLink>
            </li>
          ))}
        </ul>
      </D2Column>
      <Closing heading="Bring us your engineering problem." />
    </D2Shell>
  );
}

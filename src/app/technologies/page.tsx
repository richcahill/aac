import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowCircle } from "@/components/arrow";
import { ClosingCta } from "@/components/closing-cta";
import { PageBackdrop } from "@/components/page-backdrop";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { technologies } from "@/lib/technologies";

export const metadata: Metadata = { title: "Technologies | AAC Technologies" };

/*
 * Technologies index. There is no Figma frame for this page yet: it takes
 * the homepage's "Where disciplines meet" section and gives every
 * technology that has a landing page a tile, on the homepage's edges.
 */
export default function TechnologiesPage() {
  return (
    <div
      data-theme="optics"
      className="relative isolate flex w-full flex-col overflow-hidden"
    >
      <PageBackdrop />
      <div className="mx-auto flex w-full max-w-page flex-col">
        <SiteHeader />

        <section className="mt-10 px-inset text-ink lg:mt-16 lg:pr-gutter lg:pl-content">
          <h1 className="type-h1">Technologies</h1>
          <p className="mt-5 max-w-[40rem] type-lead lg:max-w-[49.7rem]">
            The hardest problems in a product sit where sound, sight, touch and
            heat compete for the same small space. We design across all of them.
          </p>
        </section>

        <ul className="mt-10 grid gap-2 px-inset sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:pr-gutter lg:pl-content">
          {technologies.map((technology) => (
            <li key={technology.slug} className="flex">
              <Link
                href={`/technologies/${technology.slug}`}
                className="group flex w-full flex-col bg-[#e0dede]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={technology.portrait.src}
                    alt=""
                    fill
                    sizes="(min-width: 64rem) 28vw, (min-width: 40rem) 50vw, 100vw"
                    className="object-cover object-[50%_30%]"
                  />
                </div>
                <div className="flex flex-col items-start gap-2 px-5 pt-5 pb-6 text-ink-strong lg:px-6 lg:pt-6 lg:pb-7">
                  <span className="type-h3">{technology.name}</span>
                  <span className="type-small text-ink">
                    {technology.strapline}
                  </span>
                  <ArrowCircle className="mt-2 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <section className="mt-20 mb-24 px-inset lg:mt-24 lg:mb-28 lg:px-0 lg:pl-content">
          <ClosingCta problem="engineering" gap="1.211rem" />
        </section>
      </div>
      <SiteFooter theme="optics" />
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { PageColumn, PageShell } from "@/components/page-shell";
import { PageBackdrop } from "@/components/page-backdrop";
import { ArrowCircle } from "@/components/arrow";
import { SiteLink } from "@/components/site-link";
import { newsHref, pressReleases, stories } from "@/lib/news";

export const metadata: Metadata = { title: "News | AAC Technologies" };

/*
 * News (Figma "News", Direction 1): the opening, six story cards, then
 * press releases as a plain list. Stories have no pages yet, so their
 * links stay greyed out.
 */
export default function NewsPage() {
  return (
    <PageShell theme="optics" backdrop={<PageBackdrop />}>
      <PageColumn>
        <section className="mt-10 px-inset text-ink lg:mt-16 lg:pr-gutter lg:pl-content">
          <h1 className="type-h1">News</h1>
          <p className="mt-5 max-w-[40rem] type-lead lg:max-w-[49.7rem]">
            Stories from our labs and our customers, and announcements from
            across AAC Technologies.
          </p>
        </section>

        <ul className="mt-10 grid gap-2 px-inset sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:pr-gutter lg:pl-content">
          {stories.map((story) => (
            <li key={story.slug} className="flex">
              <SiteLink
                href={newsHref(story)}
                className="group flex w-full flex-col bg-[#e0dede]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={story.image}
                    alt=""
                    fill
                    sizes="(min-width: 64rem) 28vw, (min-width: 40rem) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    style={{ objectPosition: story.position ?? "50% 50%" }}
                  />
                </div>
                <div className="flex flex-1 flex-col items-start gap-3 px-5 pt-5 pb-6 text-ink-strong lg:px-6 lg:pt-6 lg:pb-7">
                  <span className="type-label text-ink">
                    {story.category} · {story.date}
                  </span>
                  <span className="type-h3 text-pretty">{story.title}</span>
                  <span className="mt-auto pt-2">
                    <ArrowCircle className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </SiteLink>
            </li>
          ))}
        </ul>

        <section className="mt-20 mb-24 px-inset lg:mt-24 lg:mb-28 lg:pr-gutter lg:pl-content">
          <h2 className="type-label text-ink">Press releases</h2>
          <ul className="mt-4 border-b border-ink/40">
            {pressReleases.map((release) => (
              <li key={release.slug} className="border-t border-ink/40">
                <SiteLink
                  href={newsHref(release)}
                  className="flex items-baseline justify-between gap-6 py-4 text-ink-strong"
                >
                  <span className="type-body-strong">{release.title}</span>
                  <span className="shrink-0 type-small text-ink">
                    {release.date}
                  </span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </section>
      </PageColumn>
    </PageShell>
  );
}

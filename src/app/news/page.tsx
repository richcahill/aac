import type { Metadata } from "next";
import Image from "next/image";
import { PageColumn, PageShell } from "@/components/page-shell";
import { PageBackdrop } from "@/components/page-backdrop";
import { ArrowCircle } from "@/components/arrow";
import { SiteLink } from "@/components/site-link";

export const metadata: Metadata = { title: "News | AAC Technologies" };

/* Stories lead to the pages they are about. */
const stories = [
  {
    topic: "Haptics",
    title: "Feedback, designed once, played on any device",
    href: "/technologies/haptics/software",
    image: "/images/haptics/landing-software.jpg",
    position: "50% 30%",
  },
  {
    topic: "Thermal",
    title: "Cooling AI from the chip to the rack",
    href: "/technologies/thermal/systems",
    image: "/images/thermal/landing-systems.jpg",
    position: "50% 50%",
  },
  {
    topic: "Mixed Reality",
    title: "Optics and sound for glasses you can wear all day",
    href: "/solutions/mixed-reality",
    image: "/images/solutions/mixed-reality-hero.jpg",
    position: "50% 50%",
  },
  {
    topic: "Acoustics",
    title: "Inside the listening rooms where every speaker is tuned",
    href: "/technologies/acoustics/software-tuning",
    image: "/images/acoustics/software-tuning.png",
    position: "50% 50%",
  },
  {
    topic: "Automotive",
    title: "A cabin that hears, sees and responds",
    href: "/solutions/automotive",
    image: "/images/solutions/automotive-2.jpg",
    position: "50% 40%",
  },
  {
    topic: "Robotics",
    title: "Giving robots the senses to work beside people",
    href: "/solutions/robotics",
    image: "/images/solutions/robotics-hero.jpg",
    position: "50% 50%",
  },
];

/* Not written yet: their links stay greyed out. */
const releases = [1, 2, 3].map((n) => ({
  title: "Headline to follow",
  href: `/news/press-release-${n}`,
}));

/*
 * News. No Figma frame: the Solutions index's opening and tiles for
 * stories, then press releases as a plain list.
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
            <li key={story.title} className="flex">
              <SiteLink
                href={story.href}
                className="group flex w-full flex-col bg-[#e0dede]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={story.image}
                    alt=""
                    fill
                    sizes="(min-width: 64rem) 28vw, (min-width: 40rem) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    style={{ objectPosition: story.position }}
                  />
                </div>
                <div className="flex flex-1 flex-col items-start gap-3 px-5 pt-5 pb-6 text-ink-strong lg:px-6 lg:pt-6 lg:pb-7">
                  <span className="type-label text-ink">{story.topic}</span>
                  <span className="type-h3 text-pretty">{story.title}</span>
                  <ArrowCircle className="mt-auto pt-2 transition-transform group-hover:translate-x-1" />
                </div>
              </SiteLink>
            </li>
          ))}
        </ul>

        <section className="mt-20 mb-24 px-inset lg:mt-24 lg:mb-28 lg:pr-gutter lg:pl-content">
          <h2 className="type-label text-ink">Press releases</h2>
          <ul className="mt-4 border-b border-ink/40">
            {releases.map((release) => (
              <li key={release.href} className="border-t border-ink/40">
                <SiteLink
                  href={release.href}
                  className="flex items-baseline justify-between gap-6 py-4 text-ink-strong"
                >
                  <span className="type-body-strong">{release.title}</span>
                  <span className="type-small text-ink">
                    Date to be confirmed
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

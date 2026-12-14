import type { Metadata } from "next";
import Image from "next/image";
import {
  D2Column,
  D2Shell,
  Feature,
  PageHead,
  RowLink,
  SectionHeading,
  TableHead,
} from "@/components/d2/kit";
import { Tabs } from "@/components/d2/tabs";
import { newsHref, pressReleases, stories, type NewsItem } from "@/lib/news";

export const metadata: Metadata = { title: "News | AAC Technologies" };

/*
 * Direction 2 news page (Figma "AAC_Brand D2 - News page"): tabs by kind of
 * story, the latest of them as the feature, the rest in a ruled table, and
 * press releases below. Stories have no pages yet, so their links stay
 * greyed out.
 */
const storyGrid = "lg:grid-cols-[9rem_19rem_1fr_auto] lg:gap-x-[1.5rem]";
const releaseGrid = "lg:grid-cols-[1fr_11rem] lg:gap-x-[1.5rem]";

const latestFirst = (items: NewsItem[]) =>
  [...items].sort((a, b) => b.date.localeCompare(a.date));

function StoryTable({ items }: { items: NewsItem[] }) {
  return (
    <div className="mt-8 lg:mt-[2.2rem]">
      <TableHead columns={["", "Story", "Type", ""]} className={storyGrid} />
      <ul>
        {items.map((story) => (
          <li
            key={story.slug}
            className={`grid grid-cols-[5rem_1fr] items-start gap-x-5 gap-y-2 border-b border-ink/25 py-5 text-ink-strong lg:py-[1.3rem] ${storyGrid}`}
          >
            <div className="relative row-span-3 aspect-[5/4] w-full overflow-hidden lg:row-span-1 lg:w-[5.4rem]">
              <Image
                src={story.image}
                alt=""
                fill
                sizes="6rem"
                className="object-cover"
                style={{ objectPosition: story.position }}
              />
            </div>
            <p className="type-body">{story.title}</p>
            <p className="type-label text-ink/70 uppercase">
              {story.category} · {story.date}
            </p>
            <RowLink href={newsHref(story)}>Read</RowLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ReleaseTable() {
  return (
    <>
      <SectionHeading className="mt-20 lg:mt-[7rem]">
        Press releases
      </SectionHeading>
      <div className="mt-8 lg:mt-[2.2rem]">
        <TableHead columns={["Headline", "Date"]} className={releaseGrid} />
        <ul>
          {pressReleases.map((release) => (
            <li
              key={release.slug}
              className={`grid gap-1 border-b border-ink/25 py-5 lg:py-[1.1rem] ${releaseGrid}`}
            >
              <p className="type-body text-ink-strong">{release.title}</p>
              <p className="type-label text-ink/70">{release.date}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function StoriesPanel({
  items,
  releases,
}: {
  items: NewsItem[];
  releases: boolean;
}) {
  const [latest, ...rest] = latestFirst(items);
  return (
    <>
      {latest && (
        <div className="pt-12 lg:pt-[3.6rem]">
          <Feature
            image={{ src: latest.image }}
            kicker={`Latest · ${latest.category} · ${latest.date}`}
            title={latest.title}
            body={latest.summary ?? latest.headline}
            action={{ label: "Read the story", href: newsHref(latest) }}
          />
        </div>
      )}
      {rest.length > 0 && (
        <>
          <SectionHeading className="mt-20 lg:mt-[7rem]">
            More stories
          </SectionHeading>
          <StoryTable items={rest} />
        </>
      )}
      {releases && <ReleaseTable />}
    </>
  );
}

export default function D2NewsPage() {
  const kinds: { label: string; category: NewsItem["category"] }[] = [
    { label: "Product launches", category: "Product launch" },
    { label: "Partnerships", category: "Partnership" },
    { label: "Events", category: "Event" },
  ];
  return (
    <D2Shell theme="optics" backdrop="neutral">
      <PageHead
        trail={[{ label: "News" }]}
        title="News"
        intro="Stories from our labs and our customers, and announcements from across AAC Technologies."
      />
      <D2Column className="mt-12 lg:mt-[3.4rem]">
        <Tabs
          label="News"
          tabs={[
            {
              label: "All stories",
              panel: <StoriesPanel items={stories} releases />,
            },
            ...kinds.map((kind) => ({
              label: kind.label,
              panel: (
                <StoriesPanel
                  items={stories.filter(
                    (story) => story.category === kind.category,
                  )}
                  releases={false}
                />
              ),
            })),
            { label: "Press releases", panel: <ReleaseTable /> },
          ]}
        />
      </D2Column>
    </D2Shell>
  );
}

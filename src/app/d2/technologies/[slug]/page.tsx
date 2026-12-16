import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Breadcrumb,
  Closing,
  D2Arrow,
  D2Column,
  D2Shell,
} from "@/components/d2/kit";
import { ArrowCircle } from "@/components/arrow";
import { SiteLink } from "@/components/site-link";
import { d2 } from "@/lib/routes";
import { getTechnology, technologies } from "@/lib/technologies";

/*
 * Direction 2 technology landing (Figma "AAC_Brand D2 - Tech page / …"):
 * the name and strapline beside the opening paragraph, then a ruled row of
 * cards, one per sub-page. Below 1024px a photo sits between the two; on
 * desktop it filled the window and is left out.
 */
export function generateStaticParams() {
  return technologies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/d2/technologies/[slug]">): Promise<Metadata> {
  const technology = getTechnology((await params).slug);
  return technology ? { title: `${technology.name} | AAC Technologies` } : {};
}

export default async function D2TechnologyPage({
  params,
}: PageProps<"/d2/technologies/[slug]">) {
  const technology = getTechnology((await params).slug);
  if (!technology) notFound();
  const { pages } = technology;

  return (
    <D2Shell theme={technology.slug}>
      <D2Column className="text-ink-strong">
        <Breadcrumb
          trail={[
            { label: "Technologies", href: "/technologies" },
            { label: technology.name },
          ]}
        />
        <div className="mt-6 grid gap-8 lg:mt-[1.2rem] lg:grid-cols-[1fr_27.5rem] lg:gap-[4rem]">
          <div>
            <h1 className="font-mono text-[3.25rem] leading-none font-medium tracking-mono lg:text-[4.6rem]">
              {technology.name}.
            </h1>
            <p className="mt-3 type-h2 lg:mt-[1rem]">{technology.strapline}</p>
          </div>
          <div className="flex flex-col items-start gap-5 type-small text-ink lg:pt-[0.4rem]">
            <p className="text-body lg:text-small">{technology.lead}</p>
            <p className="text-body lg:text-small">
              Bring us your {technology.problem} problem.
            </p>
            <D2Arrow href="/contact" label="Start a conversation" />
          </div>
        </div>
      </D2Column>

      <D2Column className="mt-12 lg:hidden">
        <div className="relative aspect-[3/2] overflow-hidden lg:aspect-[1050/577]">
          <Image
            src={technology.portrait.src}
            alt={technology.portrait.alt}
            fill
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "50% 35%" }}
          />
        </div>
      </D2Column>

      <D2Column className="mt-14 lg:mt-[4.5rem]">
        <ul
          className="grid border border-ink/15 sm:grid-cols-2 lg:grid-cols-(--cards)"
          style={
            {
              "--cards": `repeat(${Math.min(pages.length, 4)}, minmax(0, 1fr))`,
            } as React.CSSProperties
          }
        >
          {pages.map((page, index) => (
            <li
              key={page.slug}
              className="border-ink/15 not-first:max-sm:border-t sm:even:border-l lg:border-l lg:first:border-l-0 sm:[&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0"
            >
              <SiteLink
                href={d2(`/technologies/${technology.slug}/${page.slug}`)}
                className="group flex h-full flex-col p-[0.95rem] text-ink-strong"
              >
                <span className="type-label text-ink/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-2 min-h-[2.6em] type-h3">{page.title}</span>
                <div className="relative mt-8 aspect-[4/5] overflow-hidden lg:mt-[2.7rem]">
                  <Image
                    src={page.image.src}
                    alt=""
                    fill
                    sizes="(min-width: 64rem) 28vw, (min-width: 40rem) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <ArrowCircle className="mt-5 transition-transform group-hover:translate-x-1" />
              </SiteLink>
            </li>
          ))}
        </ul>
      </D2Column>

      <Closing heading={`Bring us your ${technology.problem} problem.`} />
    </D2Shell>
  );
}

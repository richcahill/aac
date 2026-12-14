import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Closing,
  D2Column,
  D2Shell,
  Feature,
  PageHead,
  RowLink,
  SectionHeading,
  TableHead,
} from "@/components/d2/kit";
import { Tabs } from "@/components/d2/tabs";
import { SiteLink } from "@/components/site-link";
import {
  getTechnologyPage,
  technologies,
  type Category,
  type SoftwareRow,
  type SystemColumn,
  type Technology,
  type TechnologyPage,
} from "@/lib/technologies";

/*
 * Direction 2 spec page (Figma "AAC_Brand D2 - Spec page / …"). One layout
 * for every technology sub-page: breadcrumb, title and opening lines; a tab
 * per category, system or service, each opening a feature; then a ruled
 * table. Hardware pages list the open category's products; systems and
 * services pages compare the three side by side; software pages list
 * every tool.
 */
export function generateStaticParams() {
  return technologies.flatMap(({ slug, pages }) =>
    pages.map((page) => ({ slug, page: page.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/d2/technologies/[slug]/[page]">): Promise<Metadata> {
  const { slug, page } = await params;
  const found = getTechnologyPage(slug, page);
  return found ? { title: `${found.page.title} | AAC Technologies` } : {};
}

/** What the comparison calls the three columns, as the frames title it. */
const nouns: Record<string, string> = {
  "acoustics/systems": "systems",
  "acoustics/brand-services": "services",
  "optics/hardware": "product lines",
  "optics/design-integration": "stages",
  "optics/systems": "systems",
  "haptics/hardware": "products",
  "haptics/services": "services",
  "haptics/systems": "systems",
  "thermal/systems": "systems",
};

function CategoryIcon({ theme, cell }: { theme: string; cell: number }) {
  return (
    <span
      aria-hidden
      className="h-[1.1rem] w-[0.92rem] shrink-0 bg-[length:700%_100%] bg-no-repeat"
      style={{
        backgroundImage: `url(/images/${theme}/hardware/category-icons.png)`,
        backgroundPosition: `${(cell / 6) * 100}% 50%`,
      }}
    />
  );
}

/* ---------- Hardware: a tab per category, its products in a table ---------- */

const productGrid =
  "lg:grid-cols-[9rem_22rem_1fr_15rem_auto] lg:gap-x-[1.5rem]";

function CategoryPanel({ category }: { category: Category }) {
  const [feature] = category.products;
  if (!feature) {
    return (
      <p className="py-16 type-body text-ink lg:py-[4.5rem]">
        Products to follow.
      </p>
    );
  }
  return (
    <>
      <div className="pt-12 lg:pt-[3.6rem]">
        {feature.image && (
          <Feature
            image={{ ...feature.image, alt: feature.name }}
            contain
            kicker="Feature"
            title={feature.name}
            body={feature.description}
            specs={feature.specs}
          />
        )}
      </div>
      <SectionHeading className="mt-20 lg:mt-[7rem]">
        All {category.title.toLowerCase()}
      </SectionHeading>
      <div className="mt-8 lg:mt-[2.2rem]">
        <TableHead
          columns={["", "Product", "Description", "Key specs", ""]}
          className={productGrid}
        />
        <ul>
          {category.products.map((product) => (
            <li
              key={product.name}
              className={`grid grid-cols-[5rem_1fr] gap-x-5 gap-y-3 border-b border-ink/25 py-6 text-ink-strong lg:py-[1.6rem] ${productGrid}`}
            >
              <div className="relative row-span-4 aspect-[5/4] w-full lg:row-span-1 lg:w-[5.4rem]">
                {product.image && (
                  <Image
                    src={product.image.src}
                    alt=""
                    fill
                    sizes="6rem"
                    className="object-contain mix-blend-multiply"
                  />
                )}
              </div>
              <h3 className="type-label font-medium uppercase">
                {product.name}
              </h3>
              <p className="type-small text-ink">{product.description}</p>
              <p className="type-small whitespace-pre-line text-ink">
                {product.specs.join("\n")}
              </p>
              <RowLink href="/contact">Enquire</RowLink>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/* ---------- Systems and services: a tab each, then a comparison ---------- */

function ColumnFeature({
  column,
  index,
  page,
  contain,
}: {
  column: SystemColumn;
  index: number;
  page: TechnologyPage;
  contain: boolean;
}) {
  const picture =
    column.sections.find((section) => section.images.length)?.images[0] ??
    page.picture;
  return (
    <div className="pt-12 lg:pt-[3.6rem]">
      <Feature
        image={picture}
        contain={contain}
        kicker={`${index + 1}.`}
        title={column.title}
        body={column.description}
        facts={column.sections.map((section) => [section.label, section.text])}
      />
    </div>
  );
}

function Comparison({
  columns,
  noun,
}: {
  columns: SystemColumn[];
  noun: string;
}) {
  const thumbs = columns.map(
    (column) =>
      column.sections.find((section) => section.images.length)?.images[0],
  );
  const labels = [
    ...new Set(
      columns.flatMap((column) => column.sections.map((s) => s.label)),
    ),
  ];
  const grid = "lg:grid-cols-[13.5rem_repeat(3,1fr)] lg:gap-x-[1.5rem]";
  const rows: { label: string; cells: string[] }[] = [
    { label: "What it is", cells: columns.map((column) => column.description) },
    ...labels.map((label) => ({
      label,
      cells: columns.map(
        (column) =>
          column.sections.find((section) => section.label === label)?.text ??
          "—",
      ),
    })),
  ];
  return (
    <D2Column className="mt-20 lg:mt-[7rem]">
      <SectionHeading>
        Compare the {columns.length === 3 ? "three " : ""}
        {noun}
      </SectionHeading>

      {/* From 1024px up: one table, a column per system. */}
      <div className="mt-8 hidden text-ink-strong lg:mt-[2.2rem] lg:block">
        <TableHead
          columns={["", ...columns.map((column) => column.title)]}
          className={grid}
        />
        {thumbs.every(Boolean) && (
          <div className={`grid border-b border-ink/25 py-[0.55rem] ${grid}`}>
            <span />
            {thumbs.map((thumb, index) => (
              <div
                key={columns[index].title}
                className="relative aspect-[16/10] overflow-hidden"
              >
                <Image
                  src={thumb!.src}
                  alt=""
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}
        {rows.map((row) => (
          <div
            key={row.label}
            className={`grid border-b border-ink/25 py-[1.1rem] ${grid}`}
          >
            <span className="pt-[0.15em] type-label text-ink/70 uppercase">
              {row.label}
            </span>
            {row.cells.map((cell, index) => (
              <p key={index} className="type-small text-ink">
                {cell}
              </p>
            ))}
          </div>
        ))}
        <div className={`grid py-[0.9rem] ${grid}`}>
          <span />
          {columns.map((column) => (
            <span key={column.title}>
              <RowLink href="/contact">Enquire</RowLink>
            </span>
          ))}
        </div>
      </div>

      {/* Below 1024px: a card per system. */}
      <ul className="mt-8 flex flex-col gap-10 lg:hidden">
        {columns.map((column, index) => (
          <li key={column.title} className="border-t border-ink/25 pt-5">
            <h3 className="type-label font-medium text-ink-strong uppercase">
              {column.title}
            </h3>
            {thumbs[index] && (
              <div className="relative mt-4 aspect-[16/10] overflow-hidden">
                <Image
                  src={thumbs[index]!.src}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            )}
            <dl className="mt-4">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-ink/25 py-3"
                >
                  <dt className="type-label text-ink/70 uppercase">
                    {row.label}
                  </dt>
                  <dd className="type-small text-ink">{row.cells[index]}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4">
              <RowLink href="/contact">Enquire</RowLink>
            </div>
          </li>
        ))}
      </ul>
    </D2Column>
  );
}

/* ---------- Software and services lists: a tab per tool, then all of them ---------- */

function rowPicture(row: SoftwareRow) {
  return row.media.find((item) => "src" in item) as
    | { src: string; width: number; height: number }
    | undefined;
}

function rowUseCase(row: SoftwareRow) {
  const found = row.media.find((item) => "useCase" in item) as
    | { useCase: string }
    | undefined;
  return found?.useCase;
}

const listGrid = "lg:grid-cols-[9rem_15rem_1fr_1fr_auto] lg:gap-x-[1.5rem]";

function ToolList({
  rows,
  heading,
  first,
}: {
  rows: SoftwareRow[];
  heading: string;
  first: string;
}) {
  return (
    <D2Column className="mt-20 lg:mt-[7rem]">
      <SectionHeading>{heading}</SectionHeading>
      <div className="mt-8 lg:mt-[2.2rem]">
        <TableHead
          columns={["", first, "What it does", "Use case", ""]}
          className={listGrid}
        />
        <ul>
          {rows.map((row) => {
            const picture = rowPicture(row);
            return (
              <li
                key={row.name}
                className={`grid gap-x-5 gap-y-3 border-b border-ink/25 py-6 text-ink-strong lg:py-[1.6rem] ${listGrid}`}
              >
                <div className="hidden lg:block">
                  {picture && (
                    <div className="relative aspect-[5/4] w-[5.4rem] overflow-hidden">
                      <Image
                        src={picture.src}
                        alt=""
                        fill
                        sizes="6rem"
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
                <h3 className="type-label font-medium uppercase">{row.name}</h3>
                <p className="type-small text-ink">
                  {row.description}
                  <br />
                  {row.audience}
                </p>
                <p className="type-small text-ink">{rowUseCase(row) ?? "—"}</p>
                <RowLink href="/contact">Enquire</RowLink>
              </li>
            );
          })}
        </ul>
      </div>
    </D2Column>
  );
}

/* ---------- The page ---------- */

function Body({
  technology,
  page,
}: {
  technology: Technology;
  page: TechnologyPage;
}) {
  const key = `${technology.slug}/${page.slug}`;

  if (page.rows) {
    const rows = page.rows;
    return (
      <>
        <D2Column className="mt-12 lg:mt-[3.4rem]">
          <Tabs
            label={page.title}
            tabs={rows.map((row, index) => {
              const useCase = rowUseCase(row);
              return {
                label: row.name,
                panel: (
                  <div className="pt-12 lg:pt-[3.6rem]">
                    <Feature
                      image={rowPicture(row)}
                      kicker={`${index + 1}. ${row.stage}`}
                      title={row.name}
                      body={`${row.description}\n${row.audience}`}
                      facts={useCase ? [["Use case", useCase]] : []}
                    />
                  </div>
                ),
              };
            })}
          />
        </D2Column>
        <ToolList
          rows={rows}
          heading={
            technology.slug === "haptics"
              ? "All haptics software"
              : "All tuning services"
          }
          first={technology.slug === "haptics" ? "Product" : "Service"}
        />
      </>
    );
  }

  if (page.columns) {
    const columns = page.columns;
    const contain = Boolean(page.multiply);
    return (
      <>
        <D2Column className="mt-12 lg:mt-[3.4rem]">
          <Tabs
            label={page.title}
            tabs={columns.map((column, index) => ({
              label: column.title,
              panel: (
                <ColumnFeature
                  column={column}
                  index={index}
                  page={page}
                  contain={contain}
                />
              ),
            }))}
          />
        </D2Column>
        <Comparison columns={columns} noun={nouns[key] ?? "options"} />
      </>
    );
  }

  return (
    <D2Column className="mt-12 lg:mt-[3.4rem]">
      <Tabs
        label={page.title}
        tabs={page.categories.map((category) => ({
          label: category.title,
          icon: <CategoryIcon theme={technology.slug} cell={category.icon} />,
          panel: <CategoryPanel category={category} />,
        }))}
      />
    </D2Column>
  );
}

export default async function D2SpecPage({
  params,
}: PageProps<"/d2/technologies/[slug]/[page]">) {
  const { slug, page: pageSlug } = await params;
  const found = getTechnologyPage(slug, pageSlug);
  if (!found) notFound();
  const { technology, page } = found;
  const software = Boolean(page.rows);

  return (
    <D2Shell theme={technology.slug}>
      <PageHead
        trail={[
          { label: "Technologies", href: "/technologies" },
          { label: technology.name, href: `/technologies/${technology.slug}` },
          { label: page.name },
        ]}
        title={page.title}
        strapline={software ? page.intro : undefined}
        intro={software ? page.body : page.intro}
      >
        {page.link && (
          <SiteLink
            href={page.link.href}
            className="mt-5 inline-block type-body-strong text-accent underline underline-offset-[0.2em] hover:opacity-70"
          >
            {page.link.label}
          </SiteLink>
        )}
        {page.badge && (
          <p className="mt-2 type-label text-ink/70">{page.badge.note}</p>
        )}
      </PageHead>
      <Body technology={technology} page={page} />
      <Closing heading={`Bring us your ${technology.problem} problem.`} />
    </D2Shell>
  );
}

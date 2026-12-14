import type { Metadata } from "next";
import { PageColumn, PageShell } from "@/components/page-shell";
import { PageBackdrop } from "@/components/page-backdrop";
import { TextLink } from "@/components/text-link";
import { SiteLink } from "@/components/site-link";

export const metadata: Metadata = { title: "Investors | AAC Technologies" };

const facts = [
  { label: "Listing", value: "Stock Exchange of Hong Kong" },
  { label: "Stock code", value: "2018" },
  { label: "Reporting", value: "Results announcements and presentations" },
];

/* Documents are not published here yet: their links stay greyed out. */
const reports = [
  { title: "Annual results announcement", href: "/investors/annual-results" },
  { title: "Financial reports", href: "/investors/financial-reports" },
  { title: "Results presentation", href: "/investors/results-presentation" },
  { title: "Dividend history", href: "/investors/dividends" },
  { title: "Sustainability report", href: "/investors/esg-report" },
];

const governance = [
  { title: "Board of directors", href: "/investors/board" },
  { title: "Board committees", href: "/investors/committees" },
  { title: "Corporate governance", href: "/investors/governance" },
  { title: "Shareholders", href: "/investors/shareholders" },
];

function List({
  heading,
  items,
  note,
}: {
  heading: string;
  items: { title: string; href: string }[];
  note?: string;
}) {
  return (
    <section>
      <h2 className="type-label text-ink">{heading}</h2>
      <ul className="mt-4 border-b border-ink/40">
        {items.map((item) => (
          <li key={item.title} className="border-t border-ink/40">
            <SiteLink
              href={item.href}
              className="flex items-baseline justify-between gap-6 py-4 text-ink-strong hover:opacity-70"
            >
              <span className="type-body-strong">{item.title}</span>
              {note && <span className="type-small text-ink">{note}</span>}
            </SiteLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

/*
 * Investors. No Figma frame: the Solutions index's opening and edges, key
 * facts, then results and governance as plain lists.
 */
export default function InvestorsPage() {
  return (
    <PageShell theme="optics" backdrop={<PageBackdrop />}>
      <PageColumn>
        <section className="mt-10 px-inset text-ink lg:mt-16 lg:pr-gutter lg:pl-content">
          <h1 className="type-h1">Investors</h1>
          <p className="mt-5 max-w-[40rem] type-lead lg:max-w-[49.7rem]">
            AAC Technologies Holdings Inc. is listed on the Stock Exchange of
            Hong Kong (stock code 2018). Results, reports and governance
            documents are published here.
          </p>
        </section>

        <dl className="mt-12 grid gap-px border-y border-ink/40 px-inset sm:grid-cols-3 lg:mt-16 lg:mr-gutter lg:ml-content lg:px-0">
          {facts.map((fact) => (
            <div key={fact.label} className="py-6 sm:pr-6">
              <dt className="type-label text-ink">{fact.label}</dt>
              <dd className="mt-3 type-h3 text-ink-strong">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-14 px-inset lg:mt-20 lg:grid-cols-2 lg:gap-16 lg:pr-gutter lg:pl-content">
          <List
            heading="Results and reports"
            items={reports}
            note="To be published"
          />
          <List heading="Governance" items={governance} />
        </div>

        <section className="mt-20 mb-24 px-inset lg:mt-24 lg:mb-28 lg:px-0 lg:pl-content">
          <h2 className="type-h2 text-ink">Investor enquiries</h2>
          <TextLink href="/contact" className="mt-5 inline-block">
            Get in touch
          </TextLink>
        </section>
      </PageColumn>
    </PageShell>
  );
}

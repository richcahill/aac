import type { Metadata } from "next";
import {
  Closing,
  D2Column,
  D2Shell,
  PageHead,
  SectionHeading,
  TableHead,
} from "@/components/d2/kit";
import { SiteLink } from "@/components/site-link";
import { d2 } from "@/lib/routes";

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

const grid = "lg:grid-cols-[22.5rem_1fr]";

/* Direction 2 investors page (Figma "AAC_Brand D2 - Investors page"). */
export default function D2InvestorsPage() {
  return (
    <D2Shell theme="optics" backdrop="neutral">
      <PageHead
        trail={[{ label: "Investors" }]}
        title="Investors"
        intro="AAC Technologies Holdings Inc. is listed on the Stock Exchange of Hong Kong (stock code 2018). Results, reports and governance documents are published here."
      />

      <D2Column className="mt-10 lg:mt-[2.2rem]">
        <dl className="grid border-y border-ink/25 sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label} className="py-5 sm:pr-6 lg:py-[1.3rem]">
              <dt className="type-label text-ink/70 uppercase">{fact.label}</dt>
              <dd className="mt-3 type-body text-ink-strong">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </D2Column>

      <D2Column className="mt-20 lg:mt-[6.5rem]">
        <SectionHeading>Results and reports</SectionHeading>
        <div className="mt-8 lg:mt-[2.2rem]">
          <TableHead columns={["Document", "Status"]} className={grid} />
          <ul>
            {reports.map((report) => (
              <li key={report.href} className="border-b border-ink/25">
                <SiteLink
                  href={d2(report.href)}
                  className={`grid gap-1 py-5 lg:py-[1.3rem] ${grid}`}
                >
                  <span className="type-body text-ink-strong">
                    {report.title}
                  </span>
                  <span className="type-label text-ink/70">
                    To be published
                  </span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
      </D2Column>

      <D2Column className="mt-20 lg:mt-[6.5rem]">
        <SectionHeading>Governance</SectionHeading>
        <ul className="mt-8 border-t border-ink/25 lg:mt-[2.2rem]">
          {governance.map((item) => (
            <li key={item.href} className="border-b border-ink/25">
              <SiteLink
                href={d2(item.href)}
                className="block py-5 type-body text-ink-strong lg:py-[1.3rem]"
              >
                {item.title}
              </SiteLink>
            </li>
          ))}
        </ul>
      </D2Column>

      <Closing
        heading="Investor enquiries."
        link={{ label: "Get in touch", href: "/contact" }}
      />
    </D2Shell>
  );
}

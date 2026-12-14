import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { D2Column, D2Shell, PageHead, RowLink } from "@/components/d2/kit";

export const metadata: Metadata = { title: "Contact | AAC Technologies" };

const other = [
  {
    title: "Investors",
    text: "Results, reports and shareholder enquiries.",
    href: "/investors",
    label: "Investor relations",
  },
  {
    title: "Press",
    text: "Stories, announcements and media enquiries.",
    href: "/news",
    label: "News",
  },
];

/* Direction 2 contact page (Figma "AAC_Brand D2 - Contact page"). */
export default function D2ContactPage() {
  return (
    <D2Shell theme="optics" backdrop="neutral">
      <PageHead
        trail={[{ label: "Contact" }]}
        title="Bring us your engineering problem."
        intro="Tell us what you are building and we will put you in touch with the engineers who work on it, across sound, vision, touch and heat."
      />
      <D2Column className="mt-12 grid gap-16 lg:mt-[3.4rem] lg:grid-cols-[35rem_1fr] lg:gap-[7.4rem]">
        <ContactForm />
        <aside className="text-ink-strong">
          <h2 className="border-b border-ink/25 pb-4 type-label text-ink/70 uppercase">
            Other enquiries
          </h2>
          {other.map((item) => (
            <section
              key={item.title}
              className="flex flex-col items-start gap-3 border-b border-ink/25 py-5"
            >
              <h3 className="type-label font-medium uppercase">{item.title}</h3>
              <p className="type-body text-ink">{item.text}</p>
              <RowLink href={item.href}>{item.label}</RowLink>
            </section>
          ))}
        </aside>
      </D2Column>
    </D2Shell>
  );
}

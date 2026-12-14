import type { Metadata } from "next";
import { PageColumn, PageShell } from "@/components/page-shell";
import { PageBackdrop } from "@/components/page-backdrop";
import { ContactForm } from "@/components/contact-form";
import { TextLink } from "@/components/text-link";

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

/*
 * Contact. Built before its Figma frame: it keeps the Solutions index's opening and
 * edges, with the enquiry form on the left and other routes on the right.
 */
export default function ContactPage() {
  return (
    <PageShell theme="optics" backdrop={<PageBackdrop />}>
      <PageColumn>
        <section className="mt-10 px-inset text-ink lg:mt-16 lg:pr-gutter lg:pl-content">
          <h1 className="type-h1">
            Bring us your
            <br />
            engineering problem.
          </h1>
          <p className="mt-5 max-w-[40rem] type-lead lg:max-w-[49.7rem]">
            Tell us what you are building and we will put you in touch with the
            engineers who work on it, across sound, vision, touch and heat.
          </p>
        </section>

        <div className="mt-12 mb-24 grid gap-16 px-inset lg:mt-16 lg:mb-32 lg:grid-cols-[1fr_18rem] lg:gap-24 lg:pr-gutter lg:pl-content">
          <ContactForm />
          <aside className="flex flex-col gap-10 text-ink">
            {other.map((item) => (
              <section key={item.title} className="border-t border-ink/40 pt-5">
                <h2 className="type-label">{item.title}</h2>
                <p className="mt-3 type-body">{item.text}</p>
                <TextLink href={item.href} className="mt-3 inline-block">
                  {item.label}
                </TextLink>
              </section>
            ))}
          </aside>
        </div>
      </PageColumn>
    </PageShell>
  );
}

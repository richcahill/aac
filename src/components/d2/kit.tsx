import Image from "next/image";
import Link from "next/link";
import { d2Nav } from "@/lib/navigation";
import { d2 } from "@/lib/routes";
import type { ThemeName } from "@/lib/themes";
import { ArrowCircle } from "@/components/arrow";
import { Logo } from "@/components/logo";
import { PageBackdrop } from "@/components/page-backdrop";
import { SiteFooter } from "@/components/site-footer";
import { SiteLink } from "@/components/site-link";
import { SiteMenu } from "@/components/site-menu";
import { SiteNav } from "@/components/site-nav";

/*
 * Direction 2: the AAC_Brand D2 frames in Figma. One calm, editorial
 * system across the site: the page texture of the technology behind
 * everything, a breadcrumb over a large mono title, tabs that swap a
 * feature (picture left, facts right), a ruled table below, and the
 * closing line set large at the foot.
 *
 * Sizes are the frames' (2880 wide) divided by 32, in rem, from 1024px up;
 * the frames' 120px side margin is the 3.75rem `px-d2` edge below.
 */
const edge = "px-inset lg:px-[3.75rem]";

/** The page column with D2's side margins. */
export function D2Column({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`mx-auto w-full max-w-page ${edge} ${className}`}>
      {children}
    </div>
  );
}

function D2Header() {
  return (
    <header
      className={`relative grid grid-cols-[1fr_auto] items-center text-ink-strong lg:flex lg:h-header lg:justify-between ${edge}`}
    >
      <Link
        href="/d2"
        aria-label="AAC Technologies home"
        className="flex h-header w-fit items-center"
      >
        <Logo className="w-[7.5rem] lg:w-[9.4rem]" />
      </Link>
      <SiteMenu items={d2Nav} />
      <SiteNav items={d2Nav} band inset={edge} />
    </header>
  );
}

/**
 * The frame of every D2 page: a technology's texture (or the neutral page
 * texture), the header, the page and the footer.
 */
export function D2Shell({
  theme,
  backdrop = "theme",
  children,
}: {
  theme: ThemeName;
  /** "theme": the technology's own texture; "neutral": the corporate page texture; "faint": that texture at a fifth of its strength over flat grey. */
  backdrop?: "theme" | "neutral" | "faint";
  children: React.ReactNode;
}) {
  return (
    <div
      data-theme={theme}
      className="relative isolate flex w-full flex-1 flex-col overflow-hidden"
    >
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 ${backdrop === "faint" ? "bg-surface" : ""}`}
      >
        {backdrop === "faint" ? (
          <div className="absolute inset-0 opacity-20">
            <PageBackdrop />
          </div>
        ) : backdrop === "neutral" ? (
          <PageBackdrop />
        ) : (
          <Image
            src={`/images/${theme}/background.png`}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        )}
      </div>
      {/* While a menu is open the header takes the band's colour, edge to edge. */}
      <div className="relative z-20 mx-auto w-full max-w-page before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-surface before:opacity-0 before:transition-opacity before:duration-200 has-[nav[data-open=true]]:before:opacity-100">
        <D2Header />
      </div>
      <main className="flex flex-1 flex-col pb-24 lg:pb-[7rem]">
        {children}
      </main>
      <SiteFooter theme={theme} />
    </div>
  );
}

/** "Technologies / Acoustics / Hardware": every step but the last is a link. */
export function Breadcrumb({
  trail,
}: {
  trail: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="pt-6 lg:pt-[1.2rem]">
      <ol className="flex flex-wrap items-center gap-x-[1.1em] gap-y-1 font-mono text-label tracking-mono text-ink/80">
        {trail.map((step, index) => (
          <li key={step.label} className="flex items-center gap-[1.1em]">
            {index > 0 && <span aria-hidden>/</span>}
            {step.href ? (
              <SiteLink
                href={d2(step.href)}
                className="transition-opacity hover:opacity-60"
              >
                {step.label}
              </SiteLink>
            ) : (
              <span aria-current="page">{step.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Breadcrumb, title and the opening lines of a page. */
export function PageHead({
  trail,
  title,
  strapline,
  intro,
  children,
}: {
  trail: { label: string; href?: string }[];
  title: React.ReactNode;
  /** A bold line between the title and the intro. */
  strapline?: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <D2Column className="text-ink-strong">
      <Breadcrumb trail={trail} />
      <h1 className="mt-4 type-h1 lg:mt-[1.1rem]">{title}</h1>
      {strapline && (
        <p className="mt-6 font-sans text-lead font-bold tracking-sans lg:mt-[1.6rem]">
          {strapline}
        </p>
      )}
      {intro && (
        <p
          className={`max-w-[52rem] font-sans text-lead leading-[1.25] font-medium tracking-sans text-pretty lg:text-title lg:leading-[1.2] ${strapline ? "mt-3 lg:mt-[0.9rem]" : "mt-6 lg:mt-[1.6rem]"}`}
        >
          {intro}
        </p>
      )}
      {children}
    </D2Column>
  );
}

/** The dark pill button: "Enquire", "Read the story", "Send enquiry". */
export function PillLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <SiteLink
      href={d2(href)}
      className={`inline-flex w-fit items-center rounded-full bg-ink-strong px-[1.15rem] py-[0.6rem] type-button text-white transition-opacity hover:opacity-85 ${className}`}
    >
      {children}
    </SiteLink>
  );
}

/** The small underlined mono link in table rows: "Enquire", "Read". */
export function RowLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <SiteLink
      href={d2(href)}
      className="font-mono text-label font-medium tracking-mono text-ink-strong underline underline-offset-[0.25em] transition-opacity hover:opacity-60"
    >
      {children}
    </SiteLink>
  );
}

/** A section heading: "All micro speakers", "Compare the three systems". */
export function SectionHeading({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <h2 className={`type-h2 text-ink-strong ${className}`}>{children}</h2>;
}

/** Column headings of a ruled table. */
export function TableHead({
  columns,
  className,
}: {
  columns: string[];
  className: string;
}) {
  return (
    <div
      aria-hidden
      className={`hidden border-b border-ink/25 pb-[0.75rem] type-label text-ink/70 uppercase lg:grid ${className}`}
    >
      {columns.map((column, index) => (
        <span key={`${column}-${index}`}>{column}</span>
      ))}
    </div>
  );
}

/**
 * The feature: a picture on the left and, beside it, a kicker, the name,
 * what it is, its facts and an Enquire button. Facts are either large mono
 * lines (hardware specs) or label and value pairs.
 */
export function Feature({
  image,
  contain = false,
  kicker,
  title,
  body,
  specs = [],
  facts = [],
  action = { label: "Enquire", href: "/contact" },
}: {
  image?: { src: string; width?: number; height?: number; alt?: string };
  /** Show the whole picture on the page (cut-out products) instead of cropping it. */
  contain?: boolean;
  kicker?: string;
  title: string;
  body: string;
  specs?: string[];
  facts?: [string, string][];
  action?: { label: string; href: string };
}) {
  return (
    <div className="grid gap-8 text-ink-strong lg:grid-cols-[40.6rem_1fr] lg:gap-[3.6rem]">
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden ${contain ? "" : "bg-ink/5"}`}
      >
        {image && (
          <Image
            src={image.src}
            alt={image.alt ?? ""}
            fill
            sizes="(min-width: 64rem) 46vw, 100vw"
            className={
              contain ? "object-contain mix-blend-multiply" : "object-cover"
            }
          />
        )}
      </div>
      <div className="flex flex-col items-start">
        {kicker && <p className="type-label text-ink/70 uppercase">{kicker}</p>}
        <h2 className="mt-3 type-h1 text-pretty lg:mt-[0.9rem]">{title}</h2>
        <p className="mt-5 type-body whitespace-pre-line text-ink lg:mt-[1.2rem]">
          {body}
        </p>
        {specs.length > 0 && (
          <ul className="mt-6 w-full border-b border-ink/25 lg:mt-[1.2rem]">
            {specs.map((spec) => (
              <li
                key={spec}
                className="border-t border-ink/25 py-[0.7rem] type-h3"
              >
                {spec}
              </li>
            ))}
          </ul>
        )}
        {facts.length > 0 && (
          <dl className="mt-6 w-full border-b border-ink/25 lg:mt-[1.2rem]">
            {facts.map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[9rem_1fr] gap-4 border-t border-ink/25 py-[0.8rem] lg:grid-cols-[8.5rem_1fr]"
              >
                <dt className="pt-[0.15em] type-label text-ink/70 uppercase">
                  {label}
                </dt>
                <dd className="type-small text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        )}
        <PillLink href={action.href} className="mt-7 lg:mt-[1.6rem]">
          {action.label}
        </PillLink>
      </div>
    </div>
  );
}

/** "Bring us your sound problem." and the link to the contact page. */
export function Closing({
  heading,
  link = { label: "Start a conversation", href: "/contact" },
}: {
  heading: string;
  link?: { label: string; href: string };
}) {
  return (
    <D2Column className="mt-24 lg:mt-[7.5rem]">
      <h2 className="type-h1 text-ink-strong text-pretty">{heading}</h2>
      <SiteLink
        href={d2(link.href)}
        className="mt-4 inline-block type-body-strong text-accent underline underline-offset-[0.2em] transition-opacity hover:opacity-70 lg:mt-[1rem] lg:text-lead"
      >
        {link.label}
      </SiteLink>
    </D2Column>
  );
}

/** A circled arrow that leads somewhere. */
export function D2Arrow({ href, label }: { href: string; label: string }) {
  return (
    <SiteLink
      href={d2(href)}
      aria-label={label}
      className="inline-flex text-ink-strong transition-opacity hover:opacity-70"
    >
      <ArrowCircle />
    </SiteLink>
  );
}

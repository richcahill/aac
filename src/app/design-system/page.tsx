import { BrandGroups, RelevantBrand } from "@/components/brand-feature";
import { brandsFor } from "@/lib/brands";
import type { Metadata } from "next";
import Image from "next/image";
import { Accordion, AccordionItem } from "@/components/accordion";
import { DotIcon } from "@/components/dot-icon";
import { dotIcons, dotIconNames } from "@/lib/dot-icons";
import { Logo } from "@/components/logo";
import { ArrowLink } from "@/components/arrow";
import { ClosingCta } from "@/components/closing-cta";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TextLink } from "@/components/text-link";
import { Tile } from "@/components/tile";
import { themeNames } from "@/lib/themes";
import {
  readImages,
  readThemes,
  readTokens,
  readTypeStyles,
  type Token,
} from "@/lib/tokens";

export const metadata: Metadata = {
  title: "Design system · AAC Technologies",
};

/** Closing-block wording per technology, as written on the Figma board. */
const problems: Record<string, string> = {
  acoustics: "sound",
  optics: "optics",
  haptics: "haptic",
  thermal: "thermal",
};

/** Token groups, in display order. Previews use the token's own value. */
const groups: {
  prefix: string;
  title: string;
  preview: (token: Token) => React.ReactNode;
}[] = [
  {
    prefix: "--color-",
    title: "Colour",
    preview: (token) => <Swatch value={token.value} />,
  },
  {
    prefix: "--font-",
    title: "Typefaces",
    preview: (token) => (
      <p className="text-h2" style={{ fontFamily: token.value }}>
        Sound, at every scale.
      </p>
    ),
  },
  {
    prefix: "--text-",
    title: "Type scale",
    preview: (token) => (
      <p className="truncate" style={{ fontSize: token.value }}>
        Aa
      </p>
    ),
  },
  {
    prefix: "--spacing-",
    title: "Spacing",
    preview: (token) => (
      <div className="h-4 bg-ink" style={{ width: token.value }} />
    ),
  },
];

/** The steps of the type scale, largest first, and the styles on each. */
const scale = [
  { token: "--step-4", use: "h1" },
  { token: "--step-3", use: "h2" },
  { token: "--step-2", use: "title" },
  { token: "--step-1", use: "h3, lead, intro" },
  { token: "--step-0", use: "body, button" },
  { token: "--step--1", use: "small, label" },
];

export default function DesignSystemPage() {
  // Sub-properties such as --text-h1--line-height belong to their parent token.
  const tokens = readTokens().filter(
    (token) => !token.name.slice(2).includes("--"),
  );
  const typeStyles = readTypeStyles();
  const themes = readThemes();
  const images = readImages();

  return (
    <main className="flex flex-col">
      <div className="mx-auto flex w-full max-w-page flex-col gap-20 px-inset py-16">
        <header className="flex flex-col gap-3">
          <p className="type-label">AAC Technologies</p>
          <h1 className="type-h1">Design system</h1>
          <p className="max-w-[48ch] type-body">
            Read from <code className="font-mono">src/styles/tokens.css</code>{" "}
            and <code className="font-mono">src/styles/themes.css</code>. Sizes
            are the Figma values halved: the board is drawn at 2× a 1440px
            layout.
          </p>
        </header>

        <Section title="Modular scale">
          <p className="max-w-[60ch] type-body">
            Every text size is one of six steps. Each step is the one before it
            times a single ratio: 1.25 on desktop, 1.2 on tablets and 1.175 on
            phones, from a body size of 17px (16px below desktop). Resize the
            window to see the steps change.
          </p>
          <ul className="flex flex-col gap-5">
            {scale.map((step) => (
              <li
                key={step.token}
                className="grid grid-cols-[12rem_1fr] items-baseline gap-6"
              >
                <span className="flex flex-col gap-1">
                  <code className="font-mono text-small">{step.token}</code>
                  <span className="type-small opacity-60">{step.use}</span>
                </span>
                <p
                  className="truncate font-mono font-medium tracking-mono"
                  style={{ fontSize: `var(${step.token})` }}
                >
                  sensing what’s next
                </p>
              </li>
            ))}
          </ul>
        </Section>

        {groups.map((group) => {
          const members = tokens.filter((t) => t.name.startsWith(group.prefix));
          if (members.length === 0) return null;
          return (
            <Section key={group.prefix} title={group.title}>
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] gap-6">
                {members.map((token) => (
                  <li key={token.name} className="flex flex-col gap-2">
                    {group.preview(token)}
                    <TokenLabel token={token} />
                  </li>
                ))}
              </ul>
            </Section>
          );
        })}

        <Section title="Type styles">
          <ul className="flex flex-col gap-8">
            {typeStyles.map((type) => (
              <li
                key={type.name}
                className="grid grid-cols-[12rem_1fr] items-baseline gap-6"
              >
                <code className="font-mono text-small">{type.name}</code>
                <p style={type.style}>Bring us your sound problem.</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Themes">
          <p className="max-w-[56ch] type-body">
            Each technology sets its palette on a{" "}
            <code className="font-mono">data-theme</code> wrapper. Surface,
            accent, tile and footer utilities follow it.
          </p>
          <div className="grid grid-cols-2 gap-6">
            {themes.map((theme) => (
              <div
                key={theme.name}
                data-theme={theme.name}
                className="flex flex-col gap-6 bg-surface p-6"
              >
                <p className="type-label">{theme.name}</p>
                <ul className="grid grid-cols-5 gap-2">
                  {theme.tokens.map((token) => (
                    <li
                      key={token.name}
                      title={`${token.name}: ${token.value}`}
                    >
                      <Swatch value={token.value} small />
                      <p className="mt-1 truncate font-mono text-label">
                        {token.name.replace("--theme-", "")}
                      </p>
                    </li>
                  ))}
                </ul>
                <div className="grid grid-cols-2">
                  <Tile href="#" title="Hardware" tone={1} className="h-56" />
                  <Tile href="#" title="Systems" tone={2} className="h-56" />
                </div>
                <ClosingCta
                  problem={problems[theme.name] ?? theme.name}
                  href="#"
                />
              </div>
            ))}
          </div>
        </Section>

        <Section title="Dot icons">
          <p className="max-w-[64ch] type-body">
            Four primitives on a 3 × 3 lattice: dot, bridge, seat and void.
            Master viewBox 36.4, D = 10, pitch 11.2, padding 2, bridge waist 0.5
            D. The silhouette states the function. Drawn here with the empty
            lattice showing; on pages they render at 28px with no guides, and
            never below 24px.
          </p>
          {(
            [
              ["guidelines", "Automotive set, as supplied"],
              ["reference", "Thermal references, redrawn to the rules"],
              ["derived", "Drawn to the rules for our other categories"],
            ] as const
          ).map(([source, heading]) => (
            <div key={source} className="flex flex-col gap-6">
              <h3 className="type-label">{heading}</h3>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
                {dotIconNames
                  .filter((name) => dotIcons[name].source === source)
                  .map((name) => (
                    <li key={name} className="flex flex-col gap-3">
                      <span className="flex h-[5.5rem] items-center text-ink-strong">
                        <DotIcon
                          name={name}
                          size="5rem"
                          guides
                          title={dotIcons[name].label}
                        />
                      </span>
                      <span className="flex items-center gap-3 text-ink-strong">
                        <DotIcon name={name} />
                        <span className="type-body-strong">
                          {dotIcons[name].label}
                        </span>
                      </span>
                      <span className="type-label">
                        {dotIcons[name].functions.join(" + ")}
                      </span>
                      <span className="type-small">{dotIcons[name].reads}</span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </Section>

        <Section title="Dot icons at 24px">
          {(
            [
              ["bg-surface text-ink-strong", "Light ground"],
              ["bg-ink-strong text-surface", "Dark ground"],
            ] as const
          ).map(([ground, name]) => (
            <Specimen key={name} name={name}>
              <div className={`flex flex-wrap gap-6 p-6 ${ground}`}>
                {dotIconNames.map((icon) => (
                  <DotIcon key={icon} name={icon} size="24px" />
                ))}
              </div>
            </Specimen>
          ))}
        </Section>

        <Section title="Components">
          <Specimen name="Logo: takes the current text colour">
            <div className="flex items-center gap-12 p-inset">
              <Logo className="w-[10.6875rem] text-ink-strong" />
              <Logo className="w-[10.6875rem] text-accent" />
            </div>
          </Specimen>

          <Specimen name="SiteHeader">
            <SiteHeader />
          </Specimen>

          <Specimen name="Hero intro: type-h1, type-body, ArrowLink">
            <div className="flex max-w-[34rem] flex-col gap-5 p-inset">
              <h1 className="type-h1">
                AAC Acoustics.
                <br />
                Sound, at every scale.
              </h1>
              <p className="type-body">
                Micro speakers, coaxial speakers, MEMS microphones and tuning
                algorithms, engineered from component to system to help phones,
                earphones and cars hear and be heard.
              </p>
              <p className="type-body">Bring us your sound problem.</p>
              <ArrowLink href="#" label="Start a conversation" />
            </div>
          </Specimen>

          <Specimen name="Spec feature: type-label, type-h1, list, TextLink">
            <div className="flex max-w-[34rem] flex-col gap-4 p-inset">
              <p className="type-label">Feature</p>
              <h2 className="type-h1">Master-Level SLS</h2>
              <p className="type-body">
                The flagship of our Super-Linear Structure platform. Built for
                flagship phones, foldables and AR/VR.
              </p>
              <ul className="list-disc pl-6 type-body">
                <li>Xmax 0.65mm</li>
                <li>Tmax 110°C · 50% smaller</li>
              </ul>
              <TextLink href="#">Enquire</TextLink>
            </div>
          </Specimen>

          <Specimen name="Brand feature: the relevant brand for a market (automotive)">
            <div className="p-inset">
              <RelevantBrand market="automotive" />
            </div>
          </Specimen>

          <Specimen name="Brand feature: for a technology (thermal, optics, haptics)">
            <div className="flex flex-col gap-8 p-inset">
              <RelevantBrand technology="thermal" />
              <RelevantBrand technology="optics" />
              <RelevantBrand technology="haptics" />
            </div>
          </Specimen>

          <Specimen name="Brand groups: every brand for a market (automotive)">
            <div className="p-inset">
              <BrandGroups brands={brandsFor({ market: "automotive" })} />
            </div>
          </Specimen>

          <Specimen name="Accordion">
            <Accordion>
              <AccordionItem title="Micro speakers" defaultOpen>
                <p className="type-body">Expanded content.</p>
              </AccordionItem>
              <AccordionItem title="Coaxial speakers">
                <p className="type-body">Expanded content.</p>
              </AccordionItem>
              <AccordionItem title="Microphones and voice pickup">
                <p className="type-body">Expanded content.</p>
              </AccordionItem>
            </Accordion>
          </Specimen>

          {themeNames.map((theme) => (
            <Specimen key={theme} name={`SiteFooter theme="${theme}"`}>
              <SiteFooter theme={theme} />
            </Specimen>
          ))}

          {themeNames.map((theme) => (
            <Specimen
              key={theme}
              name={`Trial: SiteFooter theme="${theme}" texture="shader"`}
            >
              <SiteFooter theme={theme} texture="shader" />
            </Specimen>
          ))}
        </Section>

        <Section title="Imagery">
          <p className="max-w-[56ch] type-body">
            Exported from Figma into{" "}
            <code className="font-mono">public/images</code>. Several layers are
            flipped, rotated or blended in the design; those are applied in each
            page, not baked into the files.
          </p>
          {images.map((group) => (
            <div key={group.folder} className="flex flex-col gap-3">
              <p className="type-label">{group.folder}</p>
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-4">
                {group.files.map((src) => (
                  <li key={src} className="flex flex-col gap-1">
                    <div className="relative aspect-square bg-surface">
                      <Image
                        src={src}
                        alt=""
                        fill
                        sizes="10rem"
                        className="object-contain"
                      />
                    </div>
                    <code className="truncate font-mono text-label">
                      {src.replace("/images/", "")}
                    </code>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Section>
      </div>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-8">
      <h2 className="border-b border-ink/30 pb-3 type-h2">{title}</h2>
      {children}
    </section>
  );
}

function Specimen({
  name,
  children,
}: {
  name: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="flex flex-col gap-2">
      <figcaption className="font-mono text-small">{name}</figcaption>
      <div className="bg-surface">{children}</div>
    </figure>
  );
}

function Swatch({ value, small = false }: { value: string; small?: boolean }) {
  return (
    <div
      className={`${small ? "h-8" : "h-16"} w-full border border-ink/15`}
      style={{ backgroundColor: value }}
    />
  );
}

function TokenLabel({ token }: { token: Token }) {
  return (
    <div className="font-mono text-small">
      <div>{token.name}</div>
      <div className="opacity-60">{token.value}</div>
    </div>
  );
}

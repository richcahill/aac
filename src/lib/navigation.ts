import { brands as groupBrands } from "./brands";
import { solutions } from "./solutions";
import { technologies } from "./technologies";
import { d2 } from "./routes";

/*
 * The primary navigation. Solutions, Technologies and Sub-brands open a
 * panel of direct links; the rest are plain links.
 */
export type NavLink = { label: string; href: string; description?: string };

export type NavGroup = {
  /** A small label over the links; left out when the menu's own label says it. */
  heading?: string;
  links: NavLink[];
  /** Lay the links out over this many columns instead of one. */
  columns?: number;
};

export type NavItem = {
  label: string;
  /** Where the label goes when it has no panel. */
  href?: string;
  groups?: NavGroup[];
  /** The link at the foot of the panel, to the section's own page. */
  footer?: NavLink;
};

/*
 * The companies AAC owns and its own sub-brands, from the group list. None
 * has a page yet, so each leads to the brands on its market's page.
 */
const brands: NavLink[] = groupBrands
  .filter((brand) => brand.tier !== "partner" && brand.markets.length > 0)
  .map((brand) => ({
    label: brand.name,
    href: `/solutions/${brand.markets[0]}#brands`,
    description: brand.business,
  }));

export const primaryNav: NavItem[] = [
  {
    label: "Solutions",
    groups: [
      {
        heading: "Markets",
        columns: 2,
        links: solutions.map((solution) => ({
          label: solution.name,
          href: `/solutions/${solution.slug}`,
          description: solution.heading,
        })),
      },
    ],
  },
  {
    label: "Technologies",
    groups: [
      {
        columns: 2,
        links: technologies.map((technology) => ({
          label: technology.name,
          href: `/technologies/${technology.slug}`,
        })),
      },
    ],
    footer: { label: "All technologies", href: "/technologies" },
  },
  {
    label: "Sub-brands",
    groups: [{ heading: "Our brands", columns: 2, links: brands }],
  },
  { label: "Investors", href: "/investors" },
  { label: "News", href: "/news" },
];

/*
 * Direction 2's navigation, as its Figma frames draw it: About, Solutions,
 * Technologies, Partners, Investors, News. About and Partners have no
 * pages yet, so they stay greyed out.
 */
const toD2 = (link: NavLink): NavLink => ({ ...link, href: d2(link.href) });

export const d2Nav: NavItem[] = [
  { label: "About", href: "/d2/about" },
  ...primaryNav
    .filter(
      (item) => item.label === "Solutions" || item.label === "Technologies",
    )
    .map((item) => {
      // Direction 2 still has its solutions index; the main site does not.
      const footer =
        item.label === "Solutions"
          ? { label: "All solutions", href: "/solutions" }
          : item.footer;
      return {
        ...item,
        groups: item.groups?.map((group) => ({
          ...group,
          links: group.links.map(toD2),
        })),
        footer: footer && toD2(footer),
      };
    }),
  { label: "Partners", href: "/d2/partners" },
  { label: "Investors", href: "/d2/investors" },
  { label: "News", href: "/d2/news" },
];

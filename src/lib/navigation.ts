import { solutions } from "./solutions";
import { technologies } from "./technologies";
import { d2 } from "./routes";

/*
 * The primary navigation. Solutions, Technologies and Sub-brands open a
 * panel of direct links; the rest are plain links.
 */
export type NavLink = { label: string; href: string; description?: string };

export type NavGroup = {
  heading: string;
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
 * AAC's own brands, as the logo rows on the solution pages show them.
 * None has a page yet, so each leads to the logos on its market's page.
 */
const brands: NavLink[] = [
  {
    label: "Premium Sound Solutions",
    href: "/solutions/automotive#brands",
    description: "Automotive",
  },
  {
    label: "PSG",
    href: "/solutions/automotive#brands",
    description: "Automotive",
  },
  {
    label: "First Light",
    href: "/solutions/automotive#brands",
    description: "Automotive",
  },
  {
    label: "RichTap",
    href: "/solutions/consumer-electronics#brands",
    description: "Consumer Electronics",
  },
  {
    label: "Dispelix",
    href: "/solutions/mixed-reality#brands",
    description: "Mixed Reality",
  },
  {
    label: "Yuandi Technology",
    href: "/solutions/ai-infrastructure#brands",
    description: "AI Infrastructure",
  },
];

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
    footer: { label: "All solutions", href: "/solutions" },
  },
  {
    label: "Technologies",
    groups: [
      {
        heading: "Technologies",
        columns: 2,
        links: technologies.map((technology) => ({
          label: technology.name,
          href: `/technologies/${technology.slug}`,
          description: technology.strapline,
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
    .filter((item) => item.label === "Solutions" || item.label === "Technologies")
    .map((item) => ({
      ...item,
      groups: item.groups?.map((group) => ({
        ...group,
        links: group.links.map(toD2),
      })),
      footer: item.footer && toD2(item.footer),
    })),
  { label: "Partners", href: "/d2/partners" },
  { label: "Investors", href: "/d2/investors" },
  { label: "News", href: "/d2/news" },
];

import { solutions } from "./solutions";
import { technologies } from "./technologies";

/*
 * The primary navigation. Solutions, Technologies and Partners open a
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
 * Who we work with in each market, as the logo rows on the solution pages
 * show them. There is no partners page yet, so each name leads to the
 * logos on its market's page.
 */
const partners: Record<string, string[]> = {
  automotive: [
    "Naim",
    "Devialet",
    "Sennheiser",
    "Li Auto",
    "Zeekr",
    "Xiaomi",
    "Geely",
  ],
  "consumer-electronics": ["vivo", "OPPO", "Xiaomi"],
  robotics: ["Light Origins"],
  "mixed-reality": ["XREAL", "Rokid", "FFalcon"],
  "ai-infrastructure": ["Intel"],
};

const brands: NavLink[] = [
  { label: "Premium Sound Solutions", href: "/solutions/automotive#partners" },
  { label: "PSG", href: "/solutions/automotive#partners" },
  { label: "First Light Car", href: "/solutions/automotive#partners" },
  { label: "RichTap", href: "/solutions/consumer-electronics#partners" },
  { label: "Dispelix", href: "/solutions/mixed-reality#partners" },
  { label: "Jyunsdei", href: "/solutions/ai-infrastructure#partners" },
];

export const primaryNav: NavItem[] = [
  {
    label: "Solutions",
    groups: [
      {
        heading: "Markets",
        columns: 3,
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
    groups: technologies.map((technology) => ({
      heading: technology.name,
      links: [
        {
          label: "Overview",
          href: `/technologies/${technology.slug}`,
          description: technology.strapline,
        },
        ...technology.pages.map((page) => ({
          label: page.name,
          href: `/technologies/${technology.slug}/${page.slug}`,
        })),
      ],
    })),
    footer: { label: "All technologies", href: "/technologies" },
  },
  {
    label: "Partners",
    groups: [
      ...solutions.map((solution) => ({
        heading: solution.name,
        links: (partners[solution.slug] ?? []).map((name) => ({
          label: name,
          href: `/solutions/${solution.slug}#partners`,
        })),
      })),
      { heading: "Our brands", links: brands },
    ],
  },
  { label: "Investors", href: "/investors" },
  { label: "News", href: "/news" },
];

import { solutions } from "./solutions";
import { technologies } from "./technologies";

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
    label: "First Light Car",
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
    label: "Jyunsdei",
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
    label: "Sub-brands",
    groups: [{ heading: "Our brands", columns: 3, links: brands }],
  },
  { label: "Investors", href: "/investors" },
  { label: "News", href: "/news" },
];

import type { ThemeName } from "./themes";

/*
 * Technology pages, from the Figma flow Homepage -> Solution -> Technology
 * landing -> Spec page. Every technology follows the Acoustics model: a
 * landing page with a few capability tiles, each leading to a page of the
 * components or services behind it. Specs live only here; solution pages
 * carry one line per technology and a link back.
 */
export type Product = {
  name: string;
  description: string;
  specs: string[];
  image: { src: string; width: number; height: number };
};

export type Category = {
  title: string;
  /** Cell in the category icon sprite. */
  icon: number;
  /** The first product is the feature; the rest sit in a row below it. */
  products: Product[];
};

export type TechnologyPage = {
  slug: string;
  /** Tile title on the landing page: "Acoustics Hardware". */
  title: string;
  /** Spec page heading, second line: "Hardware". */
  name: string;
  image: { src: string; width: number; height: number };
  categories: Category[];
};

export type Technology = {
  slug: ThemeName;
  name: string;
  /** Second line of the landing page title. */
  strapline: string;
  lead: string;
  /** "Bring us your … problem." */
  problem: string;
  portrait: { src: string; alt: string; width: number; height: number };
  pages: TechnologyPage[];
};

const sls = "/images/acoustics/hardware";

export const technologies: Technology[] = [
  {
    slug: "acoustics",
    name: "Acoustics",
    strapline: "Sound, at every scale.",
    lead: "Micro speakers, coaxial speakers, MEMS microphones and tuning algorithms, engineered from component to system to help phones, earphones and cars hear and be heard. Built for a future where we talk to our devices as naturally as to each other.",
    problem: "sound",
    portrait: {
      src: "/images/acoustics/landing-portrait.jpg",
      alt: "An engineer concentrates on his work.",
      width: 972,
      height: 1516,
    },
    pages: [
      {
        slug: "hardware",
        title: "Acoustics Hardware",
        name: "Hardware",
        image: {
          src: "/images/acoustics/landing-hardware.jpg",
          width: 1437,
          height: 2028,
        },
        categories: [
          {
            title: "Micro speakers",
            icon: 0,
            products: [
              {
                name: "Master-Level SLS",
                description:
                  "The flagship of our Super Linear Speaker platform. Separate vibration with all-metal 3D bass encapsulation give the same performance as our Classic SLS at half the size. Built for flagship phones, foldables and AR/VR.",
                specs: ["Xmax 0.65mm", "Tmax 110°C · 50% smaller"],
                image: {
                  src: `${sls}/sls-master.png`,
                  width: 1303,
                  height: 751,
                },
              },
              {
                name: "Classic-Level SLS",
                description:
                  "Denser magnetics and a rubber membrane for richer bass in high-end phones, tablets and smart glasses.",
                specs: ["Xmax 0.55–0.8mm", "Tmax 120°C"],
                image: {
                  src: `${sls}/sls-classic.png`,
                  width: 1076,
                  height: 878,
                },
              },
              {
                name: "Entry-Level SLS",
                description:
                  "Double-diaphragm design for stronger bass in mid-range and high-end phones, laptops, tablets and smart glasses.",
                specs: ["Xmax 0.4–0.5mm", "Tmax 110°C"],
                image: {
                  src: `${sls}/sls-entry.png`,
                  width: 1000,
                  height: 897,
                },
              },
              {
                name: "AR Glasses SLS",
                description:
                  "An open rear cavity keeps sound close to the ear and private, with fuller low-mids for AR / smart glasses.",
                specs: ["Xmax 0.5mm", "8 × 20 × 3mm · 1.45g"],
                image: {
                  src: `${sls}/sls-ar-glasses.png`,
                  width: 277,
                  height: 752,
                },
              },
            ],
          },
          { title: "Coaxial speakers", icon: 1, products: [] },
          { title: "Microphones and voice pickup", icon: 6, products: [] },
          { title: "Device drivers", icon: 2, products: [] },
          { title: "System electronics", icon: 4, products: [] },
          { title: "Automotive Speakers", icon: 5, products: [] },
          { title: "Vehicle sound and signalling", icon: 3, products: [] },
        ],
      },
      {
        slug: "systems",
        title: "Acoustics Systems",
        name: "Systems",
        image: {
          src: "/images/acoustics/landing-systems.jpg",
          width: 1443,
          height: 2023,
        },
        categories: [],
      },
      {
        slug: "software-tuning",
        title: "Acoustics Software & Tuning",
        name: "Software & Tuning",
        image: {
          src: "/images/acoustics/landing-software-tuning.jpg",
          width: 1435,
          height: 1833,
        },
        categories: [],
      },
      {
        slug: "brand-services",
        title: "Acoustics Brand Services",
        name: "Brand Services",
        image: {
          src: "/images/acoustics/landing-brand-services.jpg",
          width: 1443,
          height: 1806,
        },
        categories: [],
      },
    ],
  },
];

export function getTechnology(slug: string) {
  return technologies.find((technology) => technology.slug === slug);
}

export function getTechnologyPage(slug: string, page: string) {
  const technology = getTechnology(slug);
  const found = technology?.pages.find((entry) => entry.slug === page);
  return technology && found ? { technology, page: found } : undefined;
}

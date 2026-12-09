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
  /** Caption bar colour: the theme's tile number. */
  tone: 1 | 2 | 3 | 4;
  /** Tile width as a share of its column, when it is narrower. */
  width?: string;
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
  portrait: {
    src: string;
    alt: string;
    width: number;
    height: number;
    /** Share of the left column it fills, against its right edge. */
    share: string;
    /** How far it starts below the top of the right column. */
    offset: string;
  };
  /** Texture printed behind the closing block. */
  texture: string;
  /** Column that carries the closing block. */
  closing: "left" | "right";
  /** A photo without a caption that ends the right column. */
  extra?: { src: string; width: number; height: number };
  /** In mosaic order: even entries on the right, odd on the left. */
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
      share: "67.4%",
      offset: "0rem",
    },
    texture: "/images/acoustics/texture-lower.png",
    closing: "right",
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
        tone: 1,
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
          {
            title: "Microphones and voice pickup",
            icon: 6,
            products: [
              {
                name: "The MEMS microphone",
                description:
                  "A silicon microphone built on a chip, converting sound into a clean digital or analogue signal from a package smaller than a grain of rice. It is the listening half of every acoustic system, powering voice interaction, noise cancellation and sound detection in phones, wearables and cars.",
                specs: [],
                image: {
                  src: `${sls}/mems-microphone.png`,
                  width: 1420,
                  height: 1120,
                },
              },
              {
                name: "MEMS Voice Pickup Unit · AAZ71",
                description:
                  "Picks up the wearer’s voice through vibration rather than air, keeping speech clear in noisy surroundings.",
                specs: [
                  "2.3 × 1.8 × 0.87mm",
                  "74dB SNR · 7kHz frequency",
                  "230/460µA power consumption",
                ],
                image: {
                  src: `${sls}/mems-voice-pickup.png`,
                  width: 341,
                  height: 470,
                },
              },
              {
                name: "Voice-pickup Accelerometer · AAB22",
                description:
                  "A two-axis accelerometer that detects voice vibration, automotive-qualified and with built-in self-test.",
                specs: [
                  "2.0 × 2.0 × 0.87mm LGA · TDM",
                  "X/Z axes · 5.0/6.5µg/√Hz",
                  "200–430µA · AEC-Q100 Grade 1",
                ],
                image: {
                  src: `${sls}/voice-pickup-accelerometer.png`,
                  width: 340,
                  height: 510,
                },
              },
              {
                name: "Vibration Sensor · BSM0502",
                description:
                  "A bone-conduction voice sensor with the highest signal-to-noise ratio in the series, for clear speech capture in earphones and wearables.",
                specs: [
                  "3.5 × 2.65 × 1.3mm",
                  "77dBA SNR · 4.5kHz bandwidth",
                  "125µA current",
                ],
                image: {
                  src: `${sls}/vibration-sensor.png`,
                  width: 314,
                  height: 471,
                },
              },
            ],
          },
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
        tone: 2,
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
        tone: 3,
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
        tone: 4,
        categories: [],
      },
    ],
  },
  {
    slug: "optics",
    name: "Optics",
    strapline: "Vision, at every scale.",
    lead: "WLG glass lenses, plastic and glass-plastic hybrid lenses, camera modules and optical actuators, engineered from wafer to module to help phones, cars and headsets see. Built for a future where AI understands the world through vision.",
    problem: "optics",
    portrait: {
      src: "/images/optics/landing-portrait.jpg",
      alt: "An engineer inspects a lens.",
      width: 883,
      height: 1367,
      share: "61%",
      offset: "10.3rem",
    },
    texture: "/images/optics/texture.png",
    closing: "left",
    pages: [
      {
        slug: "hardware",
        title: "Optics Hardware",
        name: "Hardware",
        image: {
          src: "/images/optics/landing-hardware.jpg",
          width: 1431,
          height: 2026,
        },
        tone: 1,
        categories: [],
      },
      {
        slug: "design-integration",
        title: "Optics Design & Integration",
        name: "Design & Integration",
        image: {
          src: "/images/optics/landing-design-integration.jpg",
          width: 1449,
          height: 1973,
        },
        tone: 3,
        categories: [],
      },
      {
        slug: "systems",
        title: "Optics Systems",
        name: "Systems",
        image: {
          src: "/images/optics/landing-systems.jpg",
          width: 1428,
          height: 2112,
        },
        tone: 2,
        categories: [],
      },
    ],
  },
  {
    slug: "haptics",
    name: "Haptics",
    strapline: "Feedback, at every scale.",
    lead: "Linear motors, driver chips and the RichTap design tools and engine, engineered from signal to sensation to help phones, game controllers and car cabins respond to touch. Built for a future where people feel what happens on a screen as well as see it.",
    problem: "haptic",
    portrait: {
      src: "/images/haptics/landing-portrait.jpg",
      alt: "An engineer leans in to watch a test.",
      width: 877,
      height: 1362,
      share: "61.8%",
      offset: "8.9rem",
    },
    texture: "/images/haptics/texture-lower.png",
    closing: "right",
    pages: [
      {
        slug: "hardware",
        title: "Haptics Hardware",
        name: "Hardware",
        image: {
          src: "/images/haptics/landing-hardware.jpg",
          width: 1439,
          height: 2026,
        },
        tone: 1,
        categories: [],
      },
      {
        slug: "services",
        title: "Haptics Services",
        name: "Services",
        image: {
          src: "/images/haptics/landing-services.jpg",
          width: 1420,
          height: 1953,
        },
        tone: 4,
        categories: [],
      },
      {
        slug: "systems",
        title: "Haptics Systems",
        name: "Systems",
        image: {
          src: "/images/haptics/landing-systems.jpg",
          width: 1460,
          height: 2248,
        },
        tone: 2,
        categories: [],
      },
      {
        slug: "software",
        title: "Haptics Software",
        name: "Software",
        image: {
          src: "/images/haptics/landing-software.jpg",
          width: 993,
          height: 1315,
        },
        tone: 3,
        width: "70%",
        categories: [],
      },
    ],
  },
  {
    slug: "thermal",
    name: "Thermal",
    strapline: "Heat, at every scale.",
    lead: "Ultra-thin vapour chambers, micro fans, liquid cold plates and coolant distribution units, engineered from chip to rack to keep phones, laptops and servers running cool. Built for a future where AI runs everywhere, from the pocket to the data centre.",
    problem: "heat",
    portrait: {
      src: "/images/thermal/landing-portrait.jpg",
      alt: "An engineer studies a part under warm light.",
      width: 877,
      height: 1362,
      share: "60.7%",
      offset: "14.3rem",
    },
    texture: "/images/thermal/texture-lower.png",
    closing: "left",
    extra: {
      src: "/images/thermal/landing-extra.jpg",
      width: 1436,
      height: 2321,
    },
    pages: [
      {
        slug: "hardware",
        title: "Thermal Hardware",
        name: "Hardware",
        image: {
          src: "/images/thermal/landing-hardware.jpg",
          width: 1436,
          height: 2026,
        },
        tone: 1,
        categories: [],
      },
      {
        slug: "systems",
        title: "Thermal Systems",
        name: "Systems",
        image: {
          src: "/images/thermal/landing-systems.jpg",
          width: 1446,
          height: 1953,
        },
        tone: 2,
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

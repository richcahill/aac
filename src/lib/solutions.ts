/*
 * Solution pages, from Figma "Solution Pages" (five frames sharing one
 * layout). Each tile points at the technology that answers it.
 */
export type SolutionTile = {
  technology: "acoustics" | "haptics" | "optics" | "thermal";
  label: string;
  title: string;
  description: string;
  /** Caption bar colour and its text colour. */
  bar: string;
  ink: string;
};

export type Solution = {
  slug: string;
  name: string;
  /** "Speak to our … team". */
  team: string;
  heading: string;
  lead: string;
  hero: {
    src: string;
    alt: string;
    /** The automotive photo is shared with the homepage and mirrored. */
    mirrored?: boolean;
    position: string;
    /** Colour of the hero title. */
    ink: string;
    /** Colour of the header over the photo, from 1024px up; "" keeps the ink. */
    header: string;
  };
  /** One image of the partner and brand logo rows, as Figma lays them out. */
  logos: { src: string; alt: string; width: number; height: number };
  tiles: [SolutionTile, SolutionTile, SolutionTile];
};

const cream = "#f6e3d1";
const ink = "#13205e";

export const solutions: Solution[] = [
  {
    slug: "automotive",
    name: "Automotive",
    team: "automotive",
    heading: "Multi mode smart cabin",
    lead: "With AI assistance handling more of the drive, the cabin is being redesigned around people who are not driving. The same small space now has to sound, look and feel right for each person in it.",
    hero: {
      src: "/images/home/hero.png",
      alt: "A passenger sits back in a quiet car cabin.",
      mirrored: true,
      position: "100% 0%",
      ink: "#011051",
      header: "lg:text-white",
    },
    logos: {
      src: "/images/solutions/automotive-logos.png",
      alt: "Our partners: Naim, Devialet, Sennheiser, Li Auto, Zeekr, Xiaomi, Geely. Our brands: Premium Sound Solutions, PSG, First Light Car, RichTap.",
      width: 2056,
      height: 434,
    },
    tiles: [
      {
        technology: "acoustics",
        label: "Acoustics",
        title: "A car that hears.",
        description:
          "Speakers, amplifiers and tuning algorithms co-developed into one signature cabin sound, with MEMS microphone arrays for voice control, noise cancellation and detecting critical sounds.",
        bar: "#8f6a26",
        ink: "#ffffff",
      },
      {
        technology: "haptics",
        label: "Haptics",
        title: "Interaction you can feel.",
        description:
          "Haptic actuators turn signals into precise motion: smart surfaces that respond to touch, safety warnings drivers can feel, and 4D entertainment for drivers and passengers.",
        bar: "#56575a",
        ink: "#d9d9d9",
      },
      {
        technology: "optics",
        label: "Optics",
        title: "A car that sees.",
        description:
          "Camera lenses, LiDAR optics, optomechanics and AR-HUD components read the cabin and the road, while sensors add high-precision positioning for navigation and autonomous driving.",
        bar: "#babec5",
        ink,
      },
    ],
  },
  {
    slug: "consumer-electronics",
    name: "Consumer Electronics",
    team: "consumer electronics",
    heading: "From solo device to ambient physical AI",
    lead: "AI assistants are moving off the phone and into earbuds, watches and other devices worn all day. Most have no screen. They listen, speak and sense, so more of what they know comes through microphones, speakers and sensors.",
    hero: {
      src: "/images/solutions/consumer-electronics-hero.jpg",
      alt: "A runner in a park wearing open-ear headphones.",
      position: "60% 30%",
      ink: "#e6e6e6",
      header: "lg:text-white",
    },
    logos: {
      src: "/images/solutions/consumer-electronics-logos.png",
      alt: "Our partners: vivo, OPPO, Xiaomi. Our brands: AAC Technologies RichTap.",
      width: 1228,
      height: 328,
    },
    tiles: [
      {
        technology: "acoustics",
        label: "Acoustics",
        title: "A phone that sounds full.",
        description:
          "Super-Linear Structure speakers, the Ultimate coaxial speaker and back-to-back designs for hi-fi range and private calls, with drivers down to 1.7mm for earphones.",
        bar: "#926c2b",
        ink: "#ffffff",
      },
      {
        technology: "thermal",
        label: "Thermal",
        title: "Performance that holds.",
        description:
          "Ultra-thin liquid cooling and MEMS piezoelectric active cooling chips, keeping faster chips at full speed in thinner frames.",
        bar: "#a13803",
        ink: cream,
      },
      {
        technology: "optics",
        label: "Optics",
        title: "A camera that sees more.",
        description:
          "WLG glass-plastic hybrid lenses, plastic lenses from 2 to 200 megapixels and camera modules, for more light and sharper detail in thinner phones.",
        bar: "#babec5",
        ink,
      },
    ],
  },
  {
    slug: "robotics",
    name: "Robotics",
    team: "robotics",
    heading: "Robots within reach",
    lead: "Robots are moving from fenced-off cells to shared factory lines, warehouses and, in time, homes and care. As they move closer to people, precision becomes safety, and safety is what earns trust.",
    hero: {
      src: "/images/solutions/robotics-hero.jpg",
      alt: "A robotic hand folds a napkin beside a plate on a wooden table.",
      position: "60% 50%",
      ink: "#011051",
      header: "lg:text-white",
    },
    logos: {
      src: "/images/solutions/robotics-logos.png",
      alt: "Our partners: Light Origins.",
      width: 712,
      height: 120,
    },
    tiles: [
      {
        technology: "acoustics",
        label: "Acoustics",
        title: "A robot that hears.",
        description:
          "Microphone arrays, speakers, audio processing modules and software algorithms that let a robot analyse the sound around it and talk with people.",
        bar: "#926c2b",
        ink: "#ffffff",
      },
      {
        technology: "haptics",
        label: "Haptics",
        title: "A robot that moves.",
        description:
          "Dexterous hands, finger linear joints, upper and lower limb linear actuators and rotary joints that give humanoid robots fine manipulation and complex motion.",
        bar: "#54575b",
        ink: "#ffffff",
      },
      {
        technology: "optics",
        label: "Optics",
        title: "A robot that sees.",
        description:
          "Camera lenses, compact camera modules and LiDAR optics that give robots clear vision for navigating spaces and handling objects, built on WLG glass that stays stable through heat and constant motion.",
        bar: "#babec5",
        ink,
      },
    ],
  },
  {
    slug: "mixed-reality",
    name: "Mixed Reality",
    team: "mixed reality",
    heading: "All-day wearable",
    lead: "Mixed reality is moving from headsets into glasses people wear all day. They have to be comfortable enough to forget and useful enough to keep on, with clear sound, an image that sits naturally in view and a frame that never warms against the skin.",
    hero: {
      src: "/images/solutions/mixed-reality-hero.jpg",
      alt: "A woman at home adjusts a pair of smart glasses.",
      position: "70% 30%",
      ink: "#ffffff",
      header: "lg:text-white",
    },
    logos: {
      src: "/images/solutions/mixed-reality-logos.png",
      alt: "Our partners: XREAL, Rokid, FFalcon. Our brands: Dispelix, an AAC Technologies company.",
      width: 1499,
      height: 283,
    },
    tiles: [
      {
        technology: "thermal",
        label: "Thermal",
        title: "Cool against the skin.",
        description:
          "MEMS piezoelectric active cooling chips that move heat out of compact devices without adding bulk.",
        bar: "#a13803",
        ink: cream,
      },
      {
        technology: "acoustics",
        label: "Acoustics",
        title: "Sound only you hear.",
        description:
          "Super-linear high-excursion speakers for AR and VR, ultra-slim and low power, with quality sound across the frequency range.",
        bar: "#946f2d",
        ink: "#ffffff",
      },
      {
        technology: "optics",
        label: "Optics",
        title: "In front of the eye.",
        description:
          "Waveguide displays by Dispelix, an AAC company, and micro-nano optical components that put clear images into lightweight lenses.",
        bar: "#babec5",
        ink,
      },
    ],
  },
  {
    slug: "ai-infrastructure",
    name: "AI Infrastructure",
    team: "AI infrastructure",
    heading: "Beyond physical limits",
    lead: "Each new generation of AI chips draws more power, and almost all of it becomes heat. Chips also have to exchange more data, faster. How efficiently heat and data move now decides how far AI can scale.",
    hero: {
      src: "/images/solutions/ai-infrastructure-hero.jpg",
      alt: "Copper cold plates and fans inside a server.",
      position: "70% 50%",
      ink: "#011051",
      header: "lg:text-white",
    },
    logos: {
      src: "/images/solutions/ai-infrastructure-logos.png",
      alt: "Our partners: Intel. Our brands: Yuandi Technology.",
      width: 994,
      height: 403,
    },
    tiles: [
      {
        technology: "thermal",
        label: "Thermal",
        title: "Liquid cooling.",
        description:
          "Coolant distribution units, single- and two-phase cold plates and immersion cooling: the secondary-side hub that links AI servers to the cold source.",
        bar: "#662007",
        ink: cream,
      },
      {
        technology: "thermal",
        label: "Thermal",
        title: "Primary side.",
        description:
          "The external loop that carries heat outdoors: cold source, primary piping and circulation pumps.",
        bar: "#a13803",
        ink: cream,
      },
      {
        technology: "thermal",
        label: "Thermal",
        title: "Integrated products.",
        description:
          "Air-liquid hybrid micro-modules, liquid-cooling integrated cabinets and power distribution cabinets, for rack-level rapid deployment.",
        bar: "#d0713f",
        ink: cream,
      },
    ],
  },
];

export function getSolution(slug: string) {
  return solutions.find((solution) => solution.slug === slug);
}

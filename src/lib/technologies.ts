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
  /** Print the image onto the page (Figma "multiply") instead of over it. */
  multiply?: boolean;
  /** Where a feature's image sits in its panel: left, top, width in rem. */
  box?: [number, number, number];
};

export type Category = {
  title: string;
  /** Cell in the category icon sprite. */
  icon: number;
  /** The first product is the feature; the rest sit in a row below it. */
  products: Product[];
};

type Picture = { src: string; width: number; height: number };

/** One column of a systems page: a family of systems and how it is built. */
export type SystemColumn = {
  title: string;
  description: string;
  /** Pictures, then a label and a line of text: light path, configurations… */
  sections: { label: string; text: string; images: Picture[] }[];
};

/** One row of a software page: a tool, who it is for, and what it looks like. */
export type SoftwareRow = {
  stage: string;
  name: string;
  description: string;
  audience: string;
  /** Left to right: pictures, or a panel of text under "Use cases". */
  media: (Picture | { useCase: string })[];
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
  /** A systems page: an opening line and numbered columns, not categories. */
  intro?: string;
  columns?: SystemColumn[];
  /** A wide photo between the opening line and the columns. */
  picture?: Picture;
  /** Print that photo onto the page (a product cut-out on white). */
  multiply?: boolean;
  /** A software page: the opening line, a paragraph, a brand badge and rows. */
  body?: string;
  link?: { label: string; href: string };
  badge?: { logo: Picture; alt: string; note: string };
  rows?: SoftwareRow[];
};

export type Technology = {
  slug: ThemeName;
  name: string;
  /** Second line of the landing page title. */
  strapline: string;
  /** Spec pages: tint and strength of the title band and closing textures. */
  spec?: {
    band: [string, number];
    lower: [string, number];
    /** The band texture, when it is not the technology's texture-overlay.png. */
    bandSrc?: string;
  };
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
  /** Frame offsets from the top of the page, in rem. */
  hero: { title: number; mosaic: number };
  /** Width of the left mosaic column in the 90rem frame. */
  split: number;
  /** Texture printed across the foot of the mosaic, behind the tiles. */
  texture?: {
    src: string;
    /** Colour of the marks, or "light" to print them in white. */
    tint: string;
    height: string;
    opacity: number;
    /** Across the page, or only under the closing block's column. */
    span: "full" | "column";
  };
  closing: {
    /** Column that carries the closing block. */
    column: "left" | "right";
    /** Its inset from that column's left edge. */
    inset: string;
    /** Its drop below the last tile of that column. */
    drop: string;
    /** The word used here, when the frame differs from the lead. */
    problem?: string;
  };
  /** Space between the foot of the longer column and the footer. */
  tail: string;
  /** A photo without a caption that ends the right column. */
  extra?: { src: string; width: number; height: number };
  /** In mosaic order: even entries on the right, odd on the left. */
  pages: TechnologyPage[];
};

const sls = "/images/acoustics/hardware";

const os = "/images/optics/systems";
const hs = "/images/haptics/software";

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
    hero: { title: 15.47, mosaic: 38.75 },
    split: 45.1,
    texture: {
      src: "/images/acoustics/texture-lower.png",
      tint: "#6b5a1e",
      height: "53.2rem",
      opacity: 1,
      span: "column",
    },
    closing: { column: "right", inset: "15.47rem", drop: "29.5rem" },
    tail: "7.2rem",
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
                  "The flagship of our Super-Linear Structure platform. Separate vibration and magnetic circuit systems with all-metal 3D bass encapsulation give the same performance as our Classic SLS at half the size. Built for flagship phones, foldables and AR/VR.",
                specs: ["Xmax 0.65mm", "Tmax 110°C · 50% smaller"],
                image: {
                  src: `${sls}/sls-master.png`,
                  width: 1303,
                  height: 751,
                },
                box: [38.75, 3.3, 48.1],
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
                name: "AR & VR speakers",
                description:
                  "Super-linear high-excursion speakers for AR and VR, with quality sound across the frequency range.",
                specs: ["Ultra-slim", "Low power consumption"],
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
                box: [40.6, 4.9, 44.4],
              },
              {
                name: "Analog MEMS microphone",
                description:
                  "Small, high-SNR microphones for voice calls, voice commands and noise cancellation.",
                specs: [
                  "2.75 × 1.85 × 0.95mm",
                  "59dB SNR · 130dBSPL AOP",
                  "120µA current",
                ],
                image: {
                  src: `${sls}/mems-voice-pickup.png`,
                  width: 341,
                  height: 470,
                },
              },
              {
                name: "Digital MEMS microphone",
                description:
                  "PDM-output microphones for smart speakers and speaker phones, with high resistance to RF noise.",
                specs: [
                  "3.5 × 2.65 × 1.0mm",
                  "64dB SNR · 120dBSPL AOP",
                  "700µA current",
                ],
                image: {
                  src: `${sls}/voice-pickup-accelerometer.png`,
                  width: 340,
                  height: 510,
                },
              },
              {
                name: "Bone vibration sensor",
                description:
                  "A bone-conduction sensor that picks up the wearer's voice, for clear speech capture in earphones and wearables.",
                specs: [
                  "Earphones and XR glasses",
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
        intro:
          "Speakers, microphones and tuning built into one system for a car cabin, a headset or a living room.",
        picture: {
          src: "/images/acoustics/systems.png",
          width: 768,
          height: 1024,
        },
        columns: [
          {
            title: "Cabin sound",
            description:
              "Speaker and amplifier hardware, algorithms and custom tuning for car cabins, for 720° stereo sound around the occupants.",
            sections: [
              {
                label: "Configurations",
                text: "Speakers, amplifiers and algorithms designed and tuned as one system.",
                images: [
                  {
                    src: "/images/solutions/automotive-1.jpg",
                    width: 820,
                    height: 1053,
                  },
                ],
              },
              {
                label: "Applications",
                text: "Intelligent vehicles.",
                images: [],
              },
            ],
          },
          {
            title: "Voice pickup",
            description:
              "Microphone arrays and voice sensors that hear one speaker clearly through road noise, music and other voices.",
            sections: [
              {
                label: "Configurations",
                text: "Beamforming arrays of MEMS microphones, with vibration pickup for earphones and glasses.",
                images: [
                  {
                    src: "/images/solutions/mixed-reality-3.jpg",
                    width: 820,
                    height: 1053,
                  },
                ],
              },
              {
                label: "Applications",
                text: "Phones, earphones, smart glasses and in-car assistants.",
                images: [],
              },
            ],
          },
          {
            title: "Device audio",
            description:
              "Speaker boxes and microphone modules for phones, laptops, wearables and home devices, with system design and tuning included.",
            sections: [
              {
                label: "Configurations",
                text: "All-metal encapsulated speaker boxes and microphone modules.",
                images: [
                  {
                    src: "/images/solutions/consumer-electronics-1.jpg",
                    width: 820,
                    height: 1056,
                  },
                ],
              },
              {
                label: "Applications",
                text: "Phones, tablets, laptops, wearables and home devices.",
                images: [],
              },
            ],
          },
        ],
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
        intro: "Sound, tuned for the product it lives in.",
        body: "Our acoustic engineers and algorithms take a speaker or microphone from a good part to a great product, from system design and simulation to tuning, testing and certification.",
        rows: [
          {
            stage: "Tuning",
            name: "Sound tuning",
            description:
              "A professional tuning team tunes each product for different scenes and volumes, so a speaker sounds as intended in its final enclosure.",
            audience: "For device and car makers",
            media: [
              {
                src: "/images/acoustics/software-tuning.png",
                width: 1448,
                height: 1086,
              },
              {
                useCase:
                  "A phone speaker tuned in its finished case, so music keeps its bass and voices stay clear at full volume.",
              },
            ],
          },
          {
            stage: "Algorithms",
            name: "Audio algorithms",
            description:
              "Bass enhancement, loudness and speaker protection that get more sound from small speakers safely.",
            audience: "For phone, laptop and wearable makers",
            media: [
              {
                useCase:
                  "A laptop plays louder and fuller without pushing its speakers past their limits.",
              },
            ],
          },
          {
            stage: "Voice",
            name: "Voice processing",
            description:
              "Noise suppression, echo cancellation and beamforming that keep a voice clear on a call or with an assistant.",
            audience: "For earphone, assistant and cabin designers",
            media: [
              {
                useCase:
                  "A driver talks to the car's assistant over road noise and music, and is understood first time.",
              },
            ],
          },
          {
            stage: "Testing",
            name: "Acoustic testing",
            description:
              "Professional testing and certification by AAC and third parties, so every design meets its target.",
            audience: "For quality and validation teams",
            media: [
              {
                useCase:
                  "A new speaker is tested and certified by AAC and third parties against its targets.",
              },
            ],
          },
        ],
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
        intro:
          "Audio brand customization: AAC and industry-leading audio brands, acoustic system design and marketing support for your product.",
        picture: {
          src: "/images/acoustics/brand-services.png",
          width: 614,
          height: 860,
        },
        columns: [
          {
            title: "Brand authorization",
            description:
              "AAC brand authorization and other industry-leading audio brand resources, integrated into your product.",
            sections: [
              {
                label: "Includes",
                text: "Brand licensing and resource integration.",
                images: [],
              },
            ],
          },
          {
            title: "System design",
            description:
              "Acoustic equipment and structural design, system stacking and performance simulation, through to prototypes.",
            sections: [
              {
                label: "Includes",
                text: "Acoustic structural design, performance simulation and prototype design.",
                images: [],
              },
            ],
          },
          {
            title: "Marketing support",
            description:
              "Selling points, creative design and promotion plans that tell customers about the sound.",
            sections: [
              {
                label: "Includes",
                text: "Selling points, creative design, marketing resources and promotion plans.",
                images: [],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "optics",
    spec: {
      band: ["#2c4f86", 0.4],
      lower: ["#2c4f86", 0],
      bandSrc: "/images/optics/texture.png",
    },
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
    hero: { title: 13.78, mosaic: 32.34 },
    split: 45.28,
    closing: { column: "left", inset: "6.8rem", drop: "15.6rem" },
    tail: "8.1rem",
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
        intro:
          "Lenses, camera modules and actuators, made from wafer to finished camera for phones, cars and headsets.",
        picture: {
          src: "/images/optics/hardware.png",
          width: 1254,
          height: 1254,
        },
        columns: [
          {
            title: "Lenses",
            description:
              "WLG glass lenses, plastic lenses and glass-plastic hybrid lenses, moulded to tight tolerances for sharper images in thinner devices.",
            sections: [
              {
                label: "Types",
                text: "WLG glass, plastic and glass-plastic hybrid.",
                images: [
                  {
                    src: "/images/optics/hardware-lens.png",
                    width: 1254,
                    height: 1254,
                  },
                ],
              },
              {
                label: "Applications",
                text: "Phone, laptop, vehicle and headset cameras.",
                images: [],
              },
            ],
          },
          {
            title: "Camera modules",
            description:
              "Main, wide-angle and telephoto camera modules, assembled and calibrated around the lenses we make.",
            sections: [
              {
                label: "Types",
                text: "Front, rear, wide-angle and telephoto modules.",
                images: [
                  {
                    src: "/images/optics/systems/imaging-configurations.jpg",
                    width: 805,
                    height: 762,
                  },
                ],
              },
              {
                label: "Applications",
                text: "Phones, laptops, vehicles and drones.",
                images: [],
              },
            ],
          },
          {
            title: "Optical actuators",
            description:
              "Optical actuators made in-house, so lens, actuator and module are designed together.",
            sections: [
              {
                label: "Types",
                text: "Optical actuators for camera modules.",
                images: [
                  {
                    src: "/images/optics/systems/imaging-performance-2.jpg",
                    width: 804,
                    height: 762,
                  },
                ],
              },
              {
                label: "Applications",
                text: "Camera modules for smart devices.",
                images: [],
              },
            ],
          },
        ],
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
        intro:
          "Hardware, design and algorithms integrated in-house, with an 8-week sample cycle for new projects.",
        picture: {
          src: "/images/optics/design-integration.png",
          width: 1536,
          height: 1024,
        },
        columns: [
          {
            title: "Optical design",
            description:
              "Lens and module design, integrated with our optical algorithms.",
            sections: [
              {
                label: "Includes",
                text: "Optical algorithms and hybrid lens configurations from 1G5P to 2G6P.",
                images: [],
              },
            ],
          },
          {
            title: "Prototyping",
            description:
              "Prototype lenses and modules within an 8-week sample cycle, thanks to vertical integration.",
            sections: [
              {
                label: "Includes",
                text: "Samples in 8 weeks for new projects.",
                images: [],
              },
            ],
          },
          {
            title: "Integration",
            description:
              "Single, dual and multi-camera solutions, integrated into your device.",
            sections: [
              {
                label: "Applications",
                text: "Phones, tablets, laptops, vehicles and drones.",
                images: [],
              },
            ],
          },
        ],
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
        intro:
          "Optics assembled for the device they live in, from phone cameras to headset displays and car sensing.",
        columns: [
          {
            title: "Imaging systems",
            description:
              "Cameras that capture the world. Front, main, wide-angle and telephoto in phones, and laptops, vehicle, drone and action cameras.",
            sections: [
              {
                label: "Light path",
                text: "Light → lens stack (WLG, hybrid, plastic) → actuator → module → image sensor",
                images: [
                  {
                    src: `${os}/imaging-light-path.jpg`,
                    width: 811,
                    height: 708,
                  },
                ],
              },
              {
                label: "Configurations",
                text: "Front, main, wide-angle, telephoto; single and multi-camera setups; ultra-wide hybrid modules for tablets and laptops",
                images: [
                  {
                    src: `${os}/imaging-configurations.jpg`,
                    width: 805,
                    height: 762,
                  },
                ],
              },
              {
                label: "Performance",
                text: "15–20% more light (F1.65 vs F1.75); 6.2 mm vs 6.7 mm lens height; focus shift under 50 µm from -40°C to 80°C",
                images: [
                  {
                    src: `${os}/imaging-performance-1.jpg`,
                    width: 804,
                    height: 472,
                  },
                  {
                    src: `${os}/imaging-performance-2.jpg`,
                    width: 804,
                    height: 762,
                  },
                ],
              },
              {
                label: "Applications",
                text: "Phones, tablets, laptops, vehicles, drones, action cameras",
                images: [
                  {
                    src: `${os}/imaging-applications.jpg`,
                    width: 804,
                    height: 408,
                  },
                ],
              },
            ],
          },
          {
            title: "Display optics",
            description:
              "Optics putting images in front of the eye. See-through waveguides with Dispelix, SRG diffractive waveguide lenses, light engines, AR-HUD.",
            sections: [
              {
                label: "Light path",
                text: "Light engine → waveguide lens → eye",
                images: [
                  {
                    src: `${os}/display-light-path.jpg`,
                    width: 811,
                    height: 221,
                  },
                ],
              },
              {
                label: "Configurations",
                text: "See-through waveguide lenses for AR glasses; light engines and EC lenses for XR; AR-HUD components for vehicles",
                images: [
                  {
                    src: `${os}/display-configurations.jpg`,
                    width: 805,
                    height: 762,
                  },
                ],
              },
              {
                label: "Performance",
                text: "Thinner and lighter see-through lenses without trading image quality, with optics that stay stable in heat.",
                images: [
                  {
                    src: `${os}/display-performance.jpg`,
                    width: 804,
                    height: 762,
                  },
                ],
              },
              {
                label: "Applications",
                text: "AR glasses, VR headsets, vehicle HUD",
                images: [
                  {
                    src: `${os}/display-applications-1.jpg`,
                    width: 804,
                    height: 576,
                  },
                  {
                    src: `${os}/display-applications-2.jpg`,
                    width: 804,
                    height: 851,
                  },
                ],
              },
            ],
          },
          {
            title: "Sensing optics",
            description:
              "Optics helping machines read their surroundings. LiDAR optical parts, driver and cabin monitoring, surround view.",
            sections: [
              {
                label: "Configurations",
                text: "Long-range LiDAR lenses and optical parts; high-resolution, high-stability driver-assistance lenses; cabin monitoring for drivers and passengers; surround view for parking and low-speed navigation",
                images: [
                  {
                    src: `${os}/sensing-configurations-1.jpg`,
                    width: 805,
                    height: 762,
                  },
                  {
                    src: `${os}/sensing-configurations-2.jpg`,
                    width: 805,
                    height: 741,
                  },
                ],
              },
              {
                label: "Performance",
                text: "High resolution, high stability, precise visual data for SLAM",
                images: [
                  {
                    src: `${os}/sensing-performance.jpg`,
                    width: 804,
                    height: 762,
                  },
                ],
              },
              {
                label: "Applications",
                text: "Vehicles, industrial inspection",
                images: [
                  {
                    src: `${os}/sensing-applications.jpg`,
                    width: 804,
                    height: 408,
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "haptics",
    spec: {
      band: ["#5a5a55", 0.5],
      lower: ["#5a5a55", 0],
      bandSrc: "/images/haptics/hardware-texture.png",
    },
    name: "Haptics",
    strapline: "Feedback, at every scale.",
    lead: "Haptic actuators, haptic ICs and RichTap® design tools and SDK, engineered from signal to sensation to help phones, game controllers and car cabins respond to touch. Built for a future where people feel what happens on a screen as well as see it.",
    problem: "haptic",
    portrait: {
      src: "/images/haptics/landing-portrait.jpg",
      alt: "An engineer leans in to watch a test.",
      width: 877,
      height: 1362,
      share: "61.8%",
      offset: "8.9rem",
    },
    hero: { title: 15.47, mosaic: 33.4 },
    split: 44.375,
    texture: {
      src: "/images/haptics/texture-lower.png",
      tint: "light",
      height: "45rem",
      opacity: 0.8,
      span: "full",
    },
    closing: { column: "right", inset: "13.7rem", drop: "11.2rem" },
    tail: "11.3rem",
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
        intro:
          "Haptic actuators and the ICs that drive them, for phones, tablets, laptops, IoT devices and vehicles.",
        picture: {
          src: "/images/haptics/hardware.png",
          width: 1774,
          height: 887,
        },
        multiply: true,
        columns: [
          {
            title: "Linear actuators",
            description:
              "Lateral (ELA, SLA) and ultra-wide (ESA) linear actuators and the CSA biomimetic actuator, for crisp, rich feedback.",
            sections: [
              {
                label: "Applications",
                text: "Phones, tablets and game controllers.",
                images: [],
              },
            ],
          },
          {
            title: "Ultra-slim actuators",
            description:
              "Slim, lightweight actuators from 2mm, tailored for slim devices.",
            sections: [
              {
                label: "Applications",
                text: "Foldable phones and laptop touchpads.",
                images: [],
              },
            ],
          },
          {
            title: "Haptic ICs",
            description:
              "In-house haptic ICs that complete a hardware, algorithm and chip solution, so RichTap® effects play back as intended.",
            sections: [
              {
                label: "Applications",
                text: "Devices with AAC haptic actuators.",
                images: [],
              },
            ],
          },
        ],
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
        intro:
          "Custom haptic design with RichTap®: effects for ringtones, music, games, video and UI, built for your device and content.",
        picture: {
          src: "/images/haptics/services.png",
          width: 1254,
          height: 1254,
        },
        columns: [
          {
            title: "Experience design",
            description:
              "Haptic effects designed for your interface and content with RichTap® design tools.",
            sections: [
              {
                label: "Includes",
                text: "Vibration design for ringtones, music, games, emojis, audio and video.",
                images: [],
              },
            ],
          },
          {
            title: "Cross-platform",
            description:
              "Effects that stay consistent across platforms and device types, with a 1–5 ms start and stop.",
            sections: [
              {
                label: "Includes",
                text: "Phones, tablets, game controllers, VR/MR and vehicles.",
                images: [],
              },
            ],
          },
          {
            title: "Content partners",
            description:
              "Haptic features for device makers and for gaming, audiovisual and social content providers.",
            sections: [
              {
                label: "Includes",
                text: "Gaming, music, video and social networking.",
                images: [],
              },
            ],
          },
        ],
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
        intro:
          "Actuators, haptic ICs and RichTap® software combined into one system for a car cockpit, a controller or a phone.",
        picture: {
          src: "/images/haptics/systems.png",
          width: 1671,
          height: 941,
        },
        columns: [
          {
            title: "Cabin haptics",
            description:
              "Smart surface interaction and safety warnings drivers can feel, for a safer, more intuitive cockpit.",
            sections: [
              {
                label: "Applications",
                text: "Intelligent cockpits, smart surfaces and automotive displays.",
                images: [
                  {
                    src: "/images/solutions/automotive-2.jpg",
                    width: 820,
                    height: 1053,
                  },
                ],
              },
            ],
          },
          {
            title: "Gaming",
            description:
              "Controllers and phones that turn what happens in a game into feedback players can feel.",
            sections: [
              {
                label: "Applications",
                text: "Game controllers, phones and tablets.",
                images: [
                  {
                    src: "/images/haptics/software/sdk.jpg",
                    width: 703,
                    height: 762,
                  },
                ],
              },
            ],
          },
          {
            title: "Wearables and XR",
            description:
              "Spatial haptics for VR/MR, and quiet feedback for watches and wearables.",
            sections: [
              {
                label: "Applications",
                text: "VR/MR headsets, AR glasses and smartwatches.",
                images: [
                  {
                    src: "/images/solutions/mixed-reality-2.jpg",
                    width: 820,
                    height: 1053,
                  },
                ],
              },
            ],
          },
        ],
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
        intro: "Feedback, designed once, played on any device.",
        body: "The RichTap design kit, haptic engine and developer tools, engineered from idea to device to help phones, controllers and cars speak the same language of touch. Built for a future where people design how things feel as easily as how they look.",
        link: {
          label: "Visit the RichTap site",
          href: "https://www.richtap-haptics.com/",
        },
        badge: {
          logo: { src: `${hs}/richtap-logo.png`, width: 278, height: 65 },
          alt: "RichTap",
          note: "AAC's integrated haptic solution",
        },
        rows: [
          {
            stage: "Design",
            name: "RichTap® design tools",
            description:
              "Design kit for creating haptic effects, covering multiple platforms and devices.",
            audience: "For haptic and interaction designers",
            media: [
              { src: `${hs}/creator-1.jpg`, width: 804, height: 762 },
              { src: `${hs}/creator-2.jpg`, width: 804, height: 762 },
            ],
          },
          {
            stage: "Playback",
            name: "RichTap® SDK",
            description:
              "The haptic engine that renders effects on the device, giving the same feel across platforms.",
            audience: "For device makers",
            media: [
              { src: `${hs}/engine.jpg`, width: 703, height: 762 },
              {
                useCase:
                  "One effect file plays back the same way on every device, so a vibration feels identical on a phone, a game controller or a car seat.",
              },
            ],
          },
          {
            stage: "Integration",
            name: "SDK and plugins",
            description:
              "SDK and plugins, sample code, an effects library, developer docs and a getting-started guide.",
            audience: "For app, game and content developers",
            media: [
              {
                useCase:
                  "One effect file plays back the same way on every device, so a vibration feels identical on a phone, a game controller or a car seat.",
              },
              { src: `${hs}/sdk.jpg`, width: 703, height: 762 },
            ],
          },
          {
            stage: "Automation",
            name: "AI haptics",
            description:
              "AI algorithms that turn content into touch automatically.",
            audience: "For content platforms and car makers",
            media: [
              { src: `${hs}/ai-1.jpg`, width: 804, height: 762 },
              { src: `${hs}/ai-2.jpg`, width: 804, height: 762 },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "thermal",
    spec: { band: ["#8a3a10", 0.95], lower: ["#7a2a05", 0] },
    name: "Thermal",
    strapline: "Heat, at every scale.",
    lead: "Ultra-thin liquid cooling, MEMS piezoelectric active cooling chips, cold plates and coolant distribution units, engineered from chip to rack to keep phones, laptops and servers running cool. Built for a future where AI runs everywhere, from the pocket to the data centre.",
    problem: "heat",
    portrait: {
      src: "/images/thermal/landing-portrait.jpg",
      alt: "An engineer studies a part under warm light.",
      width: 877,
      height: 1362,
      share: "60.7%",
      offset: "14.3rem",
    },
    hero: { title: 15.47, mosaic: 33.8 },
    split: 45.19,
    texture: {
      src: "/images/thermal/texture-lower-wide.png",
      tint: "#7a2a05",
      height: "29rem",
      opacity: 1,
      span: "full",
    },
    closing: {
      column: "left",
      inset: "9.9rem",
      drop: "10.5rem",
      problem: "thermal",
    },
    tail: "11rem",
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
        categories: [
          {
            title: "CDUs",
            icon: 0,
            products: [
              {
                name: "Liquid-cooling CDU",
                description:
                  "The core hub of data-centre liquid cooling, linking servers to the primary-side cold source. Cold-plate and immersion, single-phase and two-phase.",
                specs: [
                  "CDU range · 15kW–2500kW+",
                  "Cold-plate · single- and two-phase",
                  "Immersion · single- and two-phase",
                ],
                image: {
                  src: "/images/thermal/hardware/vc-fccl-feature.png",
                  width: 1673,
                  height: 1148,
                },
                multiply: true,
                box: [37.75, 2.3, 52.25],
              },
              {
                name: "CDU & secondary-side products",
                description:
                  "Coolant distribution units that link the server loop to the cold source, for cold-plate or immersion cooling.",
                specs: [
                  "15kW–2500kW+ range",
                  "Single- and two-phase",
                  "Rack-level rapid deployment",
                ],
                image: {
                  src: "/images/thermal/hardware/vc-sus.png",
                  width: 313,
                  height: 470,
                },
                multiply: true,
              },
              {
                name: "Primary-side products",
                description:
                  "The external loop that carries heat outdoors: cold source, primary piping and circulation pumps.",
                specs: [
                  "Cold source",
                  "Primary piping",
                  "Circulation pumps",
                ],
                image: {
                  src: "/images/thermal/hardware/vc-fccl.png",
                  width: 268,
                  height: 402,
                },
                multiply: true,
              },
              {
                name: "Integrated products",
                description:
                  "Multi-module products for a wider range of scenarios.",
                specs: [
                  "Air-liquid hybrid micro-module",
                  "Liquid-cooling integrated cabinet",
                  "Power distribution & row-end cabinets",
                ],
                image: {
                  src: "/images/thermal/hardware/vc-composite.png",
                  width: 287,
                  height: 430,
                },
                multiply: true,
              },
            ],
          },
          { title: "Active cooling chips", icon: 1, products: [] },
          { title: "Cold plates", icon: 2, products: [] },
          { title: "Immersion cooling", icon: 3, products: [] },
        ],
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
        intro:
          "Liquid cooling from the chip to the rack: ultra-thin cooling for devices and full-stack liquid cooling for data centres.",
        picture: {
          src: "/images/thermal/systems.png",
          width: 1024,
          height: 577,
        },
        columns: [
          {
            title: "Device cooling",
            description:
              "An ultra-thin liquid cooling system for phones, and large-surface cooling for tablets.",
            sections: [
              {
                label: "Applications",
                text: "Phones, tablets and laptops.",
                images: [],
              },
            ],
          },
          {
            title: "Liquid cooling",
            description:
              "Single-phase and two-phase cold plates, and immersion cooling, for AI servers.",
            sections: [
              {
                label: "Applications",
                text: "AI servers and high-performance computing.",
                images: [],
              },
            ],
          },
          {
            title: "Coolant distribution",
            description:
              "Coolant distribution units that circulate and monitor coolant for a whole rack.",
            sections: [
              {
                label: "Applications",
                text: "Data centres and AI racks.",
                images: [],
              },
            ],
          },
        ],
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

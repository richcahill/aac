import type { SpecSheet } from "@/components/spec-dialog";
import type { DotIconName } from "./dot-icons";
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
  /** Our own picture of the product. Without one it is listed as text. */
  image?: { src: string; width: number; height: number };
  /** Print the image onto the page (Figma "multiply") instead of over it. */
  multiply?: boolean;
  /** Where a feature's image sits in its panel: left, top, width in rem. */
  box?: [number, number, number];
  /** The full table of parameters, opened from the card in a dialog. */
  sheet?: SpecSheet;
};

export type Category = {
  title: string;
  /** Its mark in the dot icon system. */
  icon: DotIconName;
  /** Solution slugs this serves, so a visitor from one sees it first. */
  markets?: string[];
  /** Leads the list for those markets. */
  lead?: boolean;
  /** The first product is the feature; the rest sit in a row below it. */
  products: Product[];
};

type Picture = { src: string; width: number; height: number };

/** One column of a systems page: a family of systems and how it is built. */
export type SystemColumn = {
  title: string;
  /** Solution slugs this serves. */
  markets?: string[];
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
      src: "/images/acoustics/landing-cabinet.jpg",
      alt: "An engineer reaches into an equipment cabinet.",
      width: 1024,
      height: 1536,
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
            markets: ["consumer-electronics", "mixed-reality"],
            icon: "micro-speakers",
            products: [
              {
                name: "Master-Level SLS",
                description:
                  "The flagship of our Super-Linear Structure platform. Separate vibration and magnetic circuit systems with all-metal 3D bass encapsulation give the same performance as our Classic SLS at half the size. Built for flagship phones, foldables and AR/VR.",
                specs: ["Xmax 0.65mm", "Tmax 110°C · 50% smaller"],
                sheet: {
                  rows: [
                    ["Xmax", "0.65 mm"],
                    ["Tmax", "110°C"],
                    [
                      "Size and performance",
                      "Half the size of Classic SLS for the same performance, or 50% more performance at the same size",
                    ],
                    [
                      "Technical features",
                      "Separate vibration and magnetic circuit systems; ultra-narrow folding ring diaphragm; all-metal 3D bass encapsulation",
                    ],
                    [
                      "Application",
                      "Flagship and foldable smartphones, AR/VR devices",
                    ],
                  ],
                },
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
                sheet: {
                  rows: [
                    ["Xmax", "0.55–0.8 mm"],
                    ["Tmax", "120°C"],
                    [
                      "Low-frequency output",
                      "EQ SPL 3–4 dB higher than Entry-Level SLS",
                    ],
                    [
                      "Technical features",
                      "Double-diaphragm structure; higher magnetic steel content, coil grids and square coil wires; rubber membrane; 40% smaller, or standardised sizes",
                    ],
                    [
                      "Application",
                      "High-end smartphones, high-end tablets and smart glasses",
                    ],
                  ],
                },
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
                sheet: {
                  rows: [
                    ["Xmax", "0.4–0.5 mm"],
                    ["Tmax", "110°C"],
                    ["Low-frequency output", "EQ SPL 3–4 dB higher than SPS"],
                    [
                      "Technical features",
                      "Double-diaphragm structure boosts Xmax",
                    ],
                    [
                      "Application",
                      "Mid-range and high-end smartphones, laptops, mid-range tablets and smart glasses",
                    ],
                  ],
                },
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
          {
            title: "Coaxial speakers",
            markets: ["consumer-electronics"],
            icon: "coaxial-speakers",
            products: [
              {
                name: "Back-to-back laptop speaker",
                description:
                  "Coaxial technology extends the speaker's low and high frequencies while sharply reducing the vibration it passes into the device. A bi-directional diaphragm makes it slimmer and lighter. Built for laptops and other devices that need high volume.",
                specs: [
                  "Range 200Hz–14kHz",
                  "Super-linear FPC structure minimises rolling",
                ],
                sheet: {
                  rows: [
                    ["Frequency range", "200 Hz–14 kHz"],
                    [
                      "Technology",
                      "Coaxial derivative, extending low and high frequencies while reducing vibration passed to the device",
                    ],
                    [
                      "Technical features",
                      "Bi-directional diaphragm, slimmer and lighter; super-linear FPC structure minimises rolling",
                    ],
                    [
                      "Application",
                      "Devices that need high volume, such as laptops",
                    ],
                  ],
                },
              },
              {
                name: "Back-to-back phone speaker",
                description:
                  "Suppresses low-frequency sound leakage, with algorithms that raise mid-frequency isolation by an average of 10dB, for private calls on smartphones.",
                specs: ["Xmax 0.3mm", "Tmax 110°C"],
                sheet: {
                  rows: [
                    ["Xmax", "0.3 mm"],
                    ["Tmax", "110°C"],
                    [
                      "Call privacy",
                      "Suppresses low-frequency sound leakage; algorithms add an average 10 dB of mid-frequency isolation",
                    ],
                    [
                      "Technical features",
                      "Bi-directional diaphragm, slimmer and lighter; super-linear FPC structure minimises rolling",
                    ],
                    [
                      "Application",
                      "Smartphones that need exceptional call privacy",
                    ],
                  ],
                },
              },
              {
                name: "Ultimate speaker",
                description:
                  "A shared magnetic circuit, an ultra-compliant diaphragm and an ultra-light dome, for high-end smartphones.",
                specs: ["Xmax ≥ 0.75mm", "High frequencies up to 20kHz"],
                sheet: {
                  rows: [
                    ["Xmax", "≥ 0.75 mm"],
                    ["High frequency", "Extended up to 20 kHz"],
                    [
                      "Low-frequency output",
                      "EQ SPL 300% higher than classic-level speakers",
                    ],
                    [
                      "Technical features",
                      "Shared magnetic circuit; ultra-compliant diaphragm material; aerospace-grade ultra-light dome material",
                    ],
                    ["Application", "High-end smartphones"],
                  ],
                },
              },
            ],
          },
          {
            title: "Microphones and voice pickup",
            markets: [
              "consumer-electronics",
              "automotive",
              "robotics",
              "mixed-reality",
            ],
            icon: "mems-microphones",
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
                sheet: {
                  columns: [
                    "Port",
                    "Size (mm)",
                    "Acoustic port",
                    "Sensitivity",
                    "SNR",
                    "AOP",
                    "Current",
                    "LFRO",
                    "Application",
                  ],
                  table: [
                    [
                      "Top",
                      "2.75 × 1.85 × 0.95",
                      "0.5 mm",
                      "−42 ±1 dBV",
                      "59 dB",
                      "130 dBSPL",
                      "120 µA",
                      "35 Hz",
                      "Remote controllers",
                    ],
                    [
                      "Top",
                      "2.75 × 1.85 × 1.05",
                      "0.5 mm",
                      "−38 ±1 dBV",
                      "62.5 dB",
                      "130 dBSPL",
                      "120 µA",
                      "45 Hz",
                      "TWS talk mic, remote controllers",
                    ],
                    [
                      "Top",
                      "3.76 × 2.24 × 1.10",
                      "0.5 mm",
                      "−42 ±1 dBV",
                      "59 dB",
                      "130 dBSPL",
                      "120 µA",
                      "30 Hz",
                      "Remote controllers, smart speakers",
                    ],
                    [
                      "Top",
                      "3.76 × 2.95 × 1.10",
                      "0.25 mm",
                      "−38 ±1 dBV",
                      "64.5 dB",
                      "125 dBSPL",
                      "120 µA",
                      "30 Hz",
                      "Remote controllers, smart speakers",
                    ],
                    [
                      "Bottom",
                      "2.75 × 1.85 × 0.90",
                      "0.25 mm",
                      "−38 ±1 dBV",
                      "64 dB",
                      "128 dBSPL",
                      "120 µA",
                      "70 Hz",
                      "Smartphones, TWS talk mic",
                    ],
                    [
                      "Bottom",
                      "2.75 × 1.85 × 0.90",
                      "0.25 mm",
                      "−38 ±1 dBV",
                      "64 dB",
                      "128 dBSPL",
                      "120 µA",
                      "25 Hz",
                      "TWS, smart glasses",
                    ],
                    [
                      "Bottom",
                      "2.75 × 1.85 × 1.0",
                      "0.325 mm",
                      "−38 ±1 dBV",
                      "65 dB",
                      "125 dBSPL",
                      "120 µA",
                      "30 Hz",
                      "TWS, smartphones",
                    ],
                    [
                      "Bottom",
                      "2.75 × 1.85 × 1.1",
                      "0.325 mm",
                      "−38 ±1 dBV",
                      "68 dB",
                      "130 dBSPL",
                      "120 µA",
                      "< 20 Hz",
                      "High-end smartphones, TWS",
                    ],
                    [
                      "Bottom",
                      "3.50 × 2.65 × 0.98",
                      "0.325 mm",
                      "−38 ±1 dBV",
                      "66 dB",
                      "125 dBSPL",
                      "120 µA",
                      "25 Hz",
                      "Smart speakers, audio and video conferencing",
                    ],
                    [
                      "Bottom",
                      "3.50 × 2.65 × 0.98",
                      "0.325 mm",
                      "−38 ±1 dBV",
                      "68 dB",
                      "130 dBSPL",
                      "120 µA",
                      "18 Hz",
                      "TWS, webcams, audio and video conferencing",
                    ],
                    [
                      "Bottom",
                      "4.00 × 3.00 × 1.20",
                      "0.6 mm",
                      "−38 ±1 dBV",
                      "70 dB",
                      "130 dBSPL",
                      "120 µA",
                      "20 Hz",
                      "Smartphones, headsets, webcams, far-field voice recognition",
                    ],
                  ],
                },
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
                sheet: {
                  columns: [
                    "Port",
                    "Size (mm)",
                    "Acoustic port",
                    "Sensitivity",
                    "SNR",
                    "AOP",
                    "Current",
                    "LFRO",
                    "Application",
                  ],
                  table: [
                    [
                      "Top",
                      "3.5 × 2.65 × 1.0",
                      "0.325 mm",
                      "−26 ±1 dBFS",
                      "64 dB",
                      "120 dBSPL",
                      "700 µA",
                      "47.5 Hz",
                      "Smart speakers, speaker phones",
                    ],
                    [
                      "Top",
                      "4.0 × 2.0 × 1.1",
                      "0.25 mm",
                      "−26 ±1 dBFS",
                      "64 dB",
                      "120 dBSPL",
                      "700 µA",
                      "30 Hz",
                      "Laptops, all-in-ones, TVs",
                    ],
                    [
                      "Top",
                      "4.0 × 2.0 × 1.1",
                      "0.25 mm",
                      "−26 ±1 dBFS",
                      "65 dB",
                      "120 dBSPL",
                      "700 µA",
                      "30 Hz",
                      "Laptops, all-in-ones, TVs",
                    ],
                    [
                      "Top",
                      "4.0 × 3.0 × 1.0",
                      "0.25 mm",
                      "−26 ±1 dBFS",
                      "65 dB",
                      "120 dBSPL",
                      "700 µA",
                      "30 Hz",
                      "Laptops, all-in-ones, TVs",
                    ],
                  ],
                },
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
                specs: ["Earphones and XR glasses"],
                sheet: {
                  columns: [
                    "Product",
                    "Package size (mm)",
                    "Interface",
                    "Axis",
                    "SNR",
                    "Sound isolation",
                    "Bandwidth",
                  ],
                  table: [
                    [
                      "VPU",
                      "3.5 × 2.65 × 1.3",
                      "Analog / PDM",
                      "Z",
                      "77 dB (1 kHz)",
                      "> 50 dB",
                      "2.4 kHz",
                    ],
                    [
                      "MEMS VPU, ultra-wideband",
                      "3.5 × 2.6 × 0.93",
                      "Analog",
                      "Z",
                      "74 dB",
                      "65 dB",
                      "5 kHz",
                    ],
                    [
                      "MEMS VPU, ultra-wideband",
                      "3.3 × 2.3 × 0.93",
                      "PDM",
                      "Z",
                      "74 dB",
                      "65 dB",
                      "7 kHz",
                    ],
                    [
                      "VACC accelerometer",
                      "2 × 2 × 0.87",
                      "PDM",
                      "X and Z",
                      "X 74 dB, Z 71 dB",
                      "65 dB",
                      "2 kHz",
                    ],
                  ],
                },
                image: {
                  src: `${sls}/vibration-sensor.png`,
                  width: 314,
                  height: 471,
                },
              },
            ],
          },
          {
            title: "Device drivers",
            markets: ["consumer-electronics", "mixed-reality"],
            icon: "device-drivers",
            products: [
              {
                name: "TWS earphone drivers",
                description:
                  "A full range of drivers for TWS earphones. Our high-excursion, high-sensitivity moving-coil drivers give better low-frequency performance while cutting power consumption.",
                specs: [
                  "Ultra-slim driver: 1.7mm",
                  "High sensitivity, low power consumption",
                ],
              },
              {
                name: "Smartwatch speakers",
                description:
                  "Speaker design and manufacturing for smartwatches: ultra-thin, with high volume.",
                specs: ["Water resistant (0.5 ATM)"],
              },
              {
                name: "Ultra-slim TV speakers",
                description:
                  "Full-range speakers, tweeters and woofers for TVs, led by an ultra-slim series with a 2dB gain in performance.",
                specs: [],
              },
              {
                name: "All-metal encapsulation",
                description:
                  "Ultra-slim all-metal speaker boxes that are louder, smaller, lighter and cooler than classic speaker boxes.",
                specs: [
                  "SPL up by over 2.5dB",
                  "Over 40% less cavity space",
                  "40–50% lighter",
                  "Voice coil over 10°C cooler",
                ],
                sheet: {
                  rows: [
                    [
                      "Performance",
                      "Better low-frequency performance and loudness; SPL up by over 2.5 dB",
                    ],
                    [
                      "Size",
                      "Over 40% less cavity space than classic speaker boxes",
                    ],
                    [
                      "Weight",
                      "40–50% lighter than conventional speaker boxes",
                    ],
                    ["Heat", "Voice coil over 10°C cooler"],
                  ],
                },
              },
            ],
          },
          {
            title: "System electronics",
            markets: ["automotive"],
            icon: "amplifiers",
            products: [
              {
                name: "20-channel external amplifier",
                description:
                  "Lightweight, compact, multi-channel amplifiers with robust cooling, built to stay stable under heavy load. Distortion is under 0.05% and latency under 10ms.",
                specs: [
                  "Rated power 1080W",
                  "12 channels Class AB + 8 channels Class D",
                  "A²B audio input",
                  "Processing power 2000 MIPS",
                ],
                sheet: {
                  rows: [
                    ["Rated power", "1080 W"],
                    ["Channels", "12 Class AB + 8 Class D"],
                    ["Audio input", "A²B"],
                    ["Processing power", "2000 MIPS"],
                    ["Vehicle bus", "HSCAN / CAN FD"],
                    ["Protection", "Temperature protection"],
                    ["Software", "Bootloader, OTA updates"],
                    ["Distortion", "< 0.05% (amplifier range)"],
                    ["Latency", "< 10 ms (amplifier range)"],
                  ],
                },
              },
              {
                name: "12-channel external amplifier",
                description: "The same platform for mid-size systems.",
                specs: [
                  "Rated power 620W",
                  "8 channels Class AB + 4 channels Class D",
                  "Processing power 1000 MIPS",
                ],
                sheet: {
                  rows: [
                    ["Rated power", "620 W"],
                    ["Channels", "8 Class AB + 4 Class D"],
                    ["Audio input", "A²B"],
                    ["Processing power", "1000 MIPS"],
                    ["Vehicle bus", "HSCAN / CAN FD"],
                    ["Distortion", "< 0.05% (amplifier range)"],
                    ["Latency", "< 10 ms (amplifier range)"],
                  ],
                },
              },
              {
                name: "8-channel booster",
                description: "A booster to extend an existing head unit.",
                specs: ["4 channels Class AB + 4 channels Class D"],
                sheet: {
                  rows: [
                    ["Rated power", "620 W"],
                    ["Channels", "4 Class AB + 4 Class D"],
                    ["Audio input", "A²B"],
                    ["Distortion", "< 0.05% (amplifier range)"],
                    ["Latency", "< 10 ms (amplifier range)"],
                  ],
                },
              },
            ],
          },
          {
            title: "Automotive Speakers",
            markets: ["automotive"],
            lead: true,
            icon: "speakers",
            products: [
              {
                name: "Coscone headrest speakers",
                description:
                  "Patented shallow speaker technology from Premium Sound Solutions (PSS), an AAC company. It scales from 8-inch subwoofers to 2-inch headrest and 3D speakers, with excellent high-frequency performance and off-axis response in a minimal package.",
                specs: [],
              },
              {
                name: "CDD speakers",
                description:
                  "Shallow woofers and subwoofers with high power handling, often used under seats, in subwoofer boxes and as externally coupled subwoofers.",
                specs: [],
              },
              {
                name: "Ring radiator tweeters",
                description:
                  "A dual-surround diaphragm extends ultra-high frequencies for natural, crisp treble.",
                specs: ["Above 35kHz"],
              },
              {
                name: "100mm dual voice coil midrange",
                description:
                  "A dashboard-mounted midrange that combines premium sound with independent E-call for safety.",
                specs: [],
              },
              {
                name: "WSD tweeter",
                description:
                  "A compact, ferrofluid-free tweeter with a patented design, lower resonance and temperature stability.",
                specs: [],
              },
              {
                name: "Classic woofer",
                description:
                  "The standard door speaker for many leading car models, for consistent quality and sound.",
                specs: [],
              },
              {
                name: "Compact full range speakers",
                description:
                  "Wide-band speakers for 3D and immersive audio such as Dolby Atmos.",
                specs: [],
              },
            ],
          },
          {
            title: "Vehicle sound and signalling",
            markets: ["automotive"],
            icon: "vehicle-signalling",
            products: [
              {
                name: "AVAS speakers",
                description:
                  "A wide range of acoustic vehicle alerting systems for every system level in size, shape and performance, including wide-range AVAS for propulsion sounds and entertainment.",
                specs: [],
              },
              {
                name: "EXONO",
                description:
                  "Combines AVAS, horn and vehicle communication in a single product, simplifying assembly.",
                specs: ["Single 25W amplifier"],
              },
              {
                name: "Haptic shakers",
                description:
                  "Seat-integrated haptic systems that add a 4D dimension to cabin sound, and carry driver-assistance alerts such as lane assist and collision warnings.",
                specs: [],
              },
            ],
          },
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
            markets: ["automotive"],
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
            markets: [
              "consumer-electronics",
              "automotive",
              "robotics",
              "mixed-reality",
            ],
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
            markets: ["consumer-electronics", "mixed-reality"],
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
        categories: [
          {
            title: "Lenses",
            markets: ["consumer-electronics", "automotive", "mixed-reality"],
            icon: "camera-lenses",
            products: [
              {
                name: "WLG hybrid lenses",
                description:
                  "Glass-plastic hybrid lenses: wafer-level aspheric glass (WLG) moulded with plastic elements, for better optical performance in a lighter optical system than plastic alone. A multi-layer anti-reflection coating copes with dark, complex light and glare.",
                specs: [
                  "1G5P, 1G6P, 1G7P and 2G6P designs",
                  "F1.65 aperture on a 1G5P lens",
                  "6.2mm total track length on a 1G6P lens",
                  "Under 50µm focal shift, −40°C to 80°C",
                ],
                image: {
                  src: "/images/optics/hardware-lens.webp",
                  width: 1757,
                  height: 1800,
                },
                box: [47, 2.2, 30],
                sheet: {
                  rows: [
                    [
                      "Designs",
                      "1G5P, 1G6P, 1G7P, 2G6P and other glass-plastic hybrid lenses",
                    ],
                    [
                      "Aperture",
                      "A 1G5P hybrid lens reaches F1.65; a 6P plastic lens maxes out at F1.75. 15% more light reaches the sensor",
                    ],
                    [
                      "Thickness",
                      "A 1G6P hybrid lens has a total track length of 6.2 mm, 0.5 mm less than a 7P plastic lens at 6.7 mm",
                    ],
                    [
                      "Resolution",
                      "Better marginal image quality than plastic lenses, with superior resolution and true colours",
                    ],
                    [
                      "Thermal stability",
                      "Between −40°C and 80°C, focal and back focal lengths vary by less than 50 µm",
                    ],
                    ["Coating", "Multi-layer anti-reflection coating"],
                    ["Process", "Ultra-precision wafer-level glass processing"],
                  ],
                },
              },
              {
                name: "Plastic lenses",
                description:
                  "Plastic lenses for single, dual and multi-camera systems, with an 8-week sample cycle for new projects.",
                specs: ["2 to 200 megapixels", "3P to 8P lens counts"],
              },
              {
                name: "Intelligent driving lenses",
                description:
                  "Lenses for driver-assistance cameras, which read the road for autonomous and intelligent driving systems.",
                specs: [
                  "High resolution, high stability",
                  "Reduces ghosting and stray light",
                  "Superior thermal stability",
                ],
              },
              {
                name: "In-cabin lenses",
                description:
                  "Lenses for driver and occupant monitoring (DMS and OMS), which read the state of the people in the cabin.",
                specs: ["Large aperture", "Compact size", "Wide field of view"],
              },
              {
                name: "Surround-view lenses",
                description:
                  "Parking assistance, with precise visual data for SLAM and low-speed autonomous driving.",
                specs: [
                  "Large aperture, reducing ghosting and stray light",
                  "Improved resolution",
                ],
              },
              {
                name: "LiDAR lenses",
                description:
                  "LiDAR lenses and optical components for autonomous driving, compatible with machine vision.",
                specs: ["Large aperture", "All-glass structure"],
              },
            ],
          },
          {
            title: "Camera modules",
            markets: ["consumer-electronics", "mixed-reality"],
            icon: "camera-modules",
            products: [
              {
                name: "In-house camera modules",
                description:
                  "A complete range of camera modules, developed and built in-house with hardware and image-tuning algorithms designed together. The modules take large image sensors for high-resolution photography.",
                specs: [
                  "Main, ultra-wide-angle and telephoto modules",
                  "Dual and triple-camera solutions",
                  "Up to 4× optical and 10× hybrid zoom",
                ],
              },
              {
                name: "Large-aperture main camera",
                description: "A main camera module that shines in low light.",
                specs: [],
              },
              {
                name: "Ultra-zoom telephoto",
                description:
                  "A telephoto module with a low total track length.",
                specs: [],
              },
              {
                name: "Ultra-wide-angle",
                description:
                  "High thermal stability, so the ultra-wide-angle lens focuses easily.",
                specs: [],
              },
              {
                name: "Dual camera",
                description: "A wide-angle and telephoto pair.",
                specs: ["Up to 4× optical zoom"],
              },
              {
                name: "Triple camera",
                description: "A three-camera solution.",
                specs: ["Up to 10× hybrid zoom"],
              },
              {
                name: "Imaging algorithms",
                description:
                  "Production calibration, ISP and image-tuning algorithms, applied and iterated with our manufacturing experience.",
                specs: [
                  "Chromatic aberration and distortion correction",
                  "Multi-camera calibration",
                  "Super resolution and wide dynamic range",
                ],
              },
            ],
          },
          {
            title: "Optical actuators",
            markets: ["consumer-electronics"],
            icon: "optical-actuators",
            products: [
              {
                name: "VCM and SMA actuators",
                description:
                  "Actuators designed together with the lens and the module, with our own patents in VCM and SMA. The whole process is in-house, from raw materials through stamping and injection moulding to automated assembly.",
                specs: [
                  "Integrated design of actuator, module and lens",
                  "3 global actuator R&D centres",
                  "SMA core patents",
                ],
                sheet: {
                  rows: [
                    [
                      "Design",
                      "Integrated design of the actuator, module and lens; 3 global actuator R&D centres; full-stack simulation-based design; SMA core patents",
                    ],
                    [
                      "Simulation",
                      "Electromagnetic, flexure, stamping and injection moulding, and reliability simulation",
                    ],
                    [
                      "Manufacturing",
                      "In-house development and manufacturing; high-precision smart manufacturing",
                    ],
                    [
                      "Testing",
                      "Technical support, independent research and development, product quality assurance",
                    ],
                  ],
                },
              },
            ],
          },
          {
            title: "AR-HUD components",
            markets: ["automotive"],
            icon: "ar-hud",
            products: [
              {
                name: "AR-HUD optical components",
                description:
                  "Optical parts for head-up displays that put driving status, road conditions and navigation in the driver's line of sight. We cover optical design, structural design, system simulation, mould-making and in-house production of the core components.",
                specs: [
                  "Transparent cover",
                  "Freeform mirrors",
                  "PGU light engine",
                  "Diffuser",
                  "Full package ODM services",
                ],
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
            markets: ["consumer-electronics", "automotive"],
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
            markets: ["automotive", "mixed-reality"],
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
            markets: ["automotive"],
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
        categories: [
          {
            title: "Linear actuators",
            markets: ["consumer-electronics", "automotive", "mixed-reality"],
            icon: "haptic-actuators",
            products: [
              {
                name: "Lateral linear actuators",
                description:
                  "X-axis linear actuators for smartphones, tablets, IoT devices, automotive displays and virtual buttons. Smaller and stronger than peers, and proven in more than 10 mainstream products.",
                specs: [
                  "ELA series: entry level",
                  "SLA series: advanced",
                  "170Hz resonance on most models",
                  "Starts and stops in 1–5ms with RichTap®",
                ],
                image: {
                  src: "/images/haptics/hardware.png",
                  width: 1774,
                  height: 887,
                },
                multiply: true,
                box: [41, 5.5, 42],
                sheet: {
                  columns: [
                    "Model",
                    "Dimensions (mm)",
                    "Resonance frequency F0",
                    "Steady acceleration (@100g)",
                    "Transient acceleration (@10ms)",
                  ],
                  table: [
                    [
                      "ELA0809",
                      "8 × 9 × 3.5",
                      "170 Hz",
                      "0.66 Grms",
                      "1.21 Gpp",
                    ],
                    [
                      "ELA9595",
                      "9.5 × 9.5 × 3.5",
                      "170 Hz",
                      "0.84 Grms",
                      "1.56 Gpp",
                    ],
                    [
                      "SLA1010",
                      "10 × 10 × 3.5",
                      "170 Hz",
                      "0.86 Grms",
                      "2.10 Gpp",
                    ],
                    [
                      "ELA0815",
                      "8 × 15 × 3.0",
                      "170 Hz",
                      "1.01 Grms",
                      "1.85 Gpp",
                    ],
                    [
                      "SLA0815",
                      "8 × 15 × 3.0",
                      "170 Hz",
                      "1.18 Grms",
                      "2.21 Gpp",
                    ],
                    [
                      "SLA0620",
                      "6 × 20 × 3.4",
                      "160 Hz",
                      "1.14 Grms",
                      "2.20 Gpp",
                    ],
                  ],
                },
              },
              {
                name: "Ultra-wide linear actuator",
                description:
                  "For smartphones, tablets, game controllers and VR/AR. A new structure with more driving power, a wider vibration range and an ultra-wide frequency range.",
                specs: ["ESA series", "10 × 16 × 3.5mm"],
                sheet: {
                  rows: [
                    ["Model", "ESA1016"],
                    ["Dimensions", "10 × 16 × 3.5 mm"],
                    ["Resonance frequency F0", "130 Hz"],
                    ["Steady acceleration (@100g)", "1.1 Grms"],
                    ["Transient acceleration (@10ms)", "3.69 Gpp"],
                  ],
                },
              },
              {
                name: "Biomimetic haptic actuator",
                description:
                  "For smartphones, tablets, game controllers and VR/AR devices. New materials, structure and magnetic circuits outperform the previous platform.",
                specs: ["CSA series", "9.0 × 16.3 × 4.1mm"],
                sheet: {
                  rows: [
                    ["Model", "CSA0916"],
                    ["Dimensions", "9.0 × 16.3 × 4.1 mm"],
                    ["Resonance frequency F0", "130 Hz"],
                    ["Steady acceleration (@100g)", "1.4 Grms"],
                    ["Transient acceleration (@10ms)", "4.2 Gpp"],
                  ],
                },
              },
              {
                name: "Combo Ultra",
                description:
                  "A speaker and an X-axis linear actuator in one part, switching between speaker and earpiece modes.",
                specs: [
                  "Stacking footprint reduced by 50%",
                  "Weight lowered by 40%",
                  "IPX8 waterproof",
                ],
              },
            ],
          },
          {
            title: "Ultra-slim actuators",
            markets: ["consumer-electronics", "mixed-reality"],
            icon: "ultra-slim-actuators",
            products: [
              {
                name: "Ultra-slim actuator series",
                description:
                  "Slim, lightweight actuators tailored for slim devices such as foldable smartphones and computer touchpads.",
                specs: ["From 2mm thin"],
              },
              {
                name: "Ultra-thin virtual button",
                description:
                  "Built into the temples of AR glasses, giving localised feedback that feels like a real button press.",
                specs: [
                  "1.8mm thin",
                  "Pressing and sliding modes",
                  "Pressure and position detection",
                ],
              },
            ],
          },
          {
            title: "Haptic ICs",
            markets: ["consumer-electronics", "automotive", "mixed-reality"],
            icon: "haptic-ics",
            products: [
              {
                name: "RT6010 driver IC",
                description:
                  "A Class-D high-voltage, high-efficiency power amplifier designed for linear actuators. Chip, actuator and RichTap® algorithms are tuned together for consistent haptic performance.",
                specs: [
                  "FCQFN-20, 3 × 2 × 0.5mm",
                  "11V peak output",
                  "85% typical efficiency",
                  "1.2ms start-up",
                ],
                sheet: {
                  rows: [
                    ["Package", "FCQFN-20, 3 mm × 2 mm × 0.5 mm"],
                    ["IO voltage level", "> 1.1 V"],
                    ["Standby current", "~8 µA"],
                    ["Input voltage range", "3.0 to 5.5 V"],
                    [
                      "Peak output voltage",
                      "11 V (measured maximum drive output up to 9.5 V at 8 Ω load)",
                    ],
                    ["Voltage type", "Boost"],
                    ["Power conversion efficiency", "85% (typical)"],
                    ["On-chip storage", "Up to 250 ms of waveform data"],
                    ["Start-up", "1.2 ms (typical)"],
                    ["Operating temperature", "−40°C to 85°C"],
                    [
                      "Algorithms",
                      "Adaptive F0 calibration; phase-jump noise filter; waveform adaptive automatic braking; full support for RichTap®",
                    ],
                    [
                      "Playback modes",
                      "Real-time; built-in waveform triggered by register; built-in waveform triggered by GPIO pin",
                    ],
                    [
                      "Interface",
                      "I²C at 1 MHz or 400 kHz; up to 2 I²C addresses",
                    ],
                    [
                      "Protection",
                      "Automatic output short-circuit protection; OTP, OCP, OVP and UVLO",
                    ],
                  ],
                },
              },
              {
                name: "RT6612 driver IC",
                description:
                  "A Class-D constant-voltage, high-efficiency power amplifier for linear actuators, in a wafer-level package.",
                specs: [
                  "WLCSP, 1.125 × 1.125 × 0.557mm",
                  "92% typical efficiency",
                  "0.3ms start-up",
                ],
                sheet: {
                  rows: [
                    ["Package", "WLCSP, 1.125 mm × 1.125 mm × 0.557 mm"],
                    ["IO voltage level", "> 1.1 V"],
                    ["Standby current", "~3 µA"],
                    ["Input voltage range", "3.0 to 5.5 V"],
                    [
                      "Peak output voltage",
                      "5.5 V (maximum drive output 3.6 V with 4.2 V battery and 8 Ω load)",
                    ],
                    ["Voltage type", "VBat"],
                    ["Power conversion efficiency", "92% (typical)"],
                    ["On-chip storage", "Up to 1000 ms of waveform data"],
                    ["Start-up", "0.3 ms (typical)"],
                    ["Operating temperature", "−40°C to 85°C"],
                    [
                      "Algorithms",
                      "Adaptive F0 calibration; on-chip waveform re-synthesis; phase-jump noise filter; waveform adaptive automatic braking; full support for RichTap®",
                    ],
                    [
                      "Playback modes",
                      "Real-time; built-in waveform triggered by register; built-in waveform triggered by GPIO pin; configurable waveform with F0 auto-tracking",
                    ],
                    [
                      "Interface",
                      "I²C at 1 MHz or 400 kHz; up to 2 configurable I²C addresses",
                    ],
                    [
                      "Protection",
                      "Battery voltage detection and compensation; output short-circuit, low battery voltage and over-temperature protection",
                    ],
                  ],
                },
              },
              {
                name: "Automotive-grade drive chips",
                description:
                  "Drive chips for vehicles, supplied with our linear actuators, algorithms and effects library.",
                specs: [],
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
            markets: ["automotive"],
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
            markets: ["consumer-electronics", "mixed-reality"],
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
            markets: ["consumer-electronics", "mixed-reality"],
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
            markets: ["ai-infrastructure"],
            icon: "cdus",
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
                description: "The external loop that carries heat outdoors.",
                specs: ["Cold source", "Primary piping", "Circulation pumps"],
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
          {
            title: "Active cooling chips",
            markets: ["consumer-electronics", "mixed-reality"],
            icon: "active-cooling-chips",
            products: [
              {
                name: "CoolFan active cooling chips",
                description:
                  "MEMS piezoelectric fans that drive fast, directional airflow at the hottest parts of a device. Chip-scale packaging with SMT support lets them sit almost anywhere in AI phones, smartwatches and XR glasses. In small-batch trial production, with mass production expected in early 2027.",
                specs: [
                  "1mm thick",
                  "Airflow over 3 L/min",
                  "Power under 100mW",
                  "Back pressure over 500Pa",
                  "Noise 30dB",
                ],
              },
            ],
          },
          {
            title: "Cold plates",
            markets: ["ai-infrastructure"],
            icon: "cold-plates",
            products: [
              {
                name: "Radiating channel cold plate",
                description:
                  "Our highest-performing cold plate, for high-power, high-heat-flux chips. Made by 3D printing, laser ablation, chemical etching and laser welding.",
                specs: [
                  "Heat source power 3000W",
                  "Heat flux 120+ W/cm²",
                  "Tmax 88.4°C",
                ],
                sheet: {
                  rows: [
                    [
                      "Manufacturing",
                      "3D printing, laser ablation, chemical etching, laser welding",
                    ],
                    ["Heat source size", "50 × 50 × 3 mm"],
                    ["Heat source power", "3000 W"],
                    ["Heat flux", "120+ W/cm²"],
                    ["Inlet temperature", "40°C"],
                    ["Flow rate", "4 LPM"],
                    ["Tmax", "88.4°C"],
                  ],
                  note: "Maximised performance, in line with the move to high-power, high-heat-flux products.",
                },
              },
              {
                name: "Manifold channel cold plate",
                description:
                  "For the most demanding heat loads. Made by CNC, skiving, brazing and laser welding.",
                specs: [
                  "Heat source power 2800W",
                  "Heat flux 110+ W/cm²",
                  "Tmax 94.3°C at 4 LPM",
                ],
                sheet: {
                  rows: [
                    ["Manufacturing", "CNC, skiving, brazing, laser welding"],
                    ["Heat source size", "50 × 50 × 3 mm"],
                    ["Heat source power", "2800 W"],
                    ["Heat flux", "110+ W/cm²"],
                    ["Inlet temperature", "40°C"],
                    ["Flow rate", "4 LPM"],
                    ["Tmax", "94.3°C"],
                  ],
                },
              },
              {
                name: "Laser welding cold plate",
                description:
                  "Cost-effective cooling for mainstream servers. Made by CNC, skiving and laser welding.",
                specs: [
                  "Heat source power 1000W",
                  "Heat flux 60+ W/cm²",
                  "Tmax 71.5°C at 1 LPM",
                ],
                sheet: {
                  rows: [
                    ["Manufacturing", "CNC, skiving, laser welding"],
                    ["Heat source size", "40 × 40 × 3 mm"],
                    ["Heat source power", "1000 W"],
                    ["Heat flux", "60+ W/cm²"],
                    ["Inlet temperature", "40°C"],
                    ["Flow rate", "1 LPM"],
                    ["Tmax", "71.5°C"],
                  ],
                  note: "An excellent cost-performance ratio, meeting the core liquid cooling requirements of mainstream servers.",
                },
              },
            ],
          },
          {
            title: "Immersion cooling",
            markets: ["ai-infrastructure"],
            icon: "immersion-cooling",
            products: [
              {
                name: "Immersion CDU",
                description:
                  "A single-phase immersion CDU that drives cool secondary-side coolant through the tank and past the IT equipment inside it, with temperature, flow and pressure control and anti-condensation. For retrofitting legacy data centres, high-density computing, and sites that need low noise and dust protection.",
                specs: [
                  "Variable-frequency 2N pumps",
                  "Tank temperature monitored at three points",
                  "RS485 interface",
                ],
              },
              {
                name: "Immersion tank",
                description:
                  "Houses IT equipment in fluorinated fluid, silicone oil or mineral oil, with a uniform-flow loop for inlet and outlet coolant.",
                specs: [
                  "Capacity 13U–54U",
                  "Heat dissipation 5kW–400kW",
                  "10-inch HMI touch-screen",
                  "Optional integrated CDU",
                ],
              },
            ],
          },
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
            markets: ["consumer-electronics"],
            description:
              "An ultra-thin liquid cooling system for phones, and large-surface cooling for tablets.",
            sections: [
              {
                label: "Range",
                text: "Vapour chambers from 0.25mm, heat pipes from D2 to D8, and cooling modules for laptops, servers and robotics.",
                images: [],
              },
              {
                label: "Applications",
                text: "Phones, tablets and laptops.",
                images: [],
              },
            ],
          },
          {
            title: "Liquid cooling",
            markets: ["ai-infrastructure"],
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
            markets: ["ai-infrastructure"],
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

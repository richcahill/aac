/*
 * The AAC group: companies AAC owns or controls, its strategic partners,
 * and its own sub-brands, from the group company list. Each is tied to the
 * markets (solution slugs) and technologies it serves, so a page can show
 * the ones that belong on it.
 */
export type BrandTier = "company" | "partner" | "brand";

export type Brand = {
  tier: BrandTier;
  name: string;
  /** A shorter name the company also goes by. */
  short?: string;
  /** What it does, in a few words. */
  business: string;
  markets: string[];
  technologies: string[];
  url?: string;
  description?: string;
};

/** How each tier is introduced. */
export const tierLabel: Record<BrandTier, string> = {
  company: "An AAC company",
  partner: "Technology partner",
  brand: "An AAC brand",
};

export const brands: Brand[] = [
  {
    tier: "company",
    name: "Premium Sound Solutions",
    short: "PSS",
    business: "Automotive acoustics",
    markets: ["automotive"],
    technologies: ["acoustics"],
    url: "https://www.premiumsoundsolutions.com/",
    description:
      "A leading global supplier of acoustic components and sound systems, with over 50 years in the industry and deep reach across the supply chains of automakers worldwide.",
  },
  {
    tier: "company",
    name: "First Light Auto Parts",
    business: "Automotive sensor and semiconductor modules",
    markets: ["automotive"],
    technologies: ["acoustics"],
    url: "http://www.firsight.com/",
    description:
      "China's leading maker of automotive digital microphones and automotive-grade sensors, holding a very high share of the factory-fit automotive microphone market.",
  },
  {
    tier: "company",
    name: "PSG",
    business: "Automotive amplifiers",
    markets: ["automotive"],
    technologies: ["acoustics"],
    url: "http://www.newpsg.com.cn/",
    description:
      "A specialist provider of automotive digital amplifiers and acoustic algorithms, with strong capability to deliver integrated automotive-grade hardware and software.",
  },
  {
    tier: "company",
    name: "Yuandi Technology",
    business: "Liquid cooling",
    markets: ["ai-infrastructure"],
    technologies: ["thermal"],
    url: "http://www.jyun5dei6.com/",
    description:
      "An industry-leading manufacturer of liquid cooling products for data centres, energy storage and industrial automation, covering single-phase and phase-change immersion and single-phase and two-phase cold plates.",
  },
  {
    tier: "company",
    name: "Dispelix",
    business: "AR diffractive waveguides",
    markets: ["mixed-reality"],
    technologies: ["optics"],
    url: "https://dispelix.com/",
    description:
      "A leader in AR diffractive waveguide technology, developing and supplying see-through waveguides for enterprise and consumer AR devices.",
  },
  {
    tier: "partner",
    name: "Intel",
    business: "Liquid cooling",
    markets: ["ai-infrastructure"],
    technologies: ["thermal"],
  },
  {
    tier: "partner",
    name: "TriLite",
    business: "Ultra-compact optical display engines",
    markets: ["mixed-reality"],
    technologies: ["optics"],
    url: "https://www.trilite-tech.com/",
    description:
      "Pioneer of the world's smallest laser beam scanning (LBS) display engines, focused on ultra-compact projection for lightweight smart glasses.",
  },
  {
    tier: "partner",
    name: "Sensibel",
    business: "MEMS microphones",
    markets: [],
    technologies: ["acoustics"],
    url: "https://www.sensibel.com/",
    description:
      "A breakthrough player in optical MEMS microphone technology, redefining high-end audio capture with ultra-high signal-to-noise ratio and wide dynamic range.",
  },
  {
    tier: "partner",
    name: "Transcend Semiconductor",
    business: "Automotive-grade communication chips",
    markets: ["automotive"],
    technologies: [],
    url: "https://www.t-semi.com/",
    description:
      "Specialises in automotive-grade high-speed communication and high-precision interface chips for smart cockpits and connected vehicles.",
  },
  {
    tier: "partner",
    name: "Sixents Technology",
    business: "High-precision positioning",
    markets: ["automotive", "robotics"],
    technologies: [],
    url: "https://www.sixents.com/",
    description:
      "A leader in high-precision positioning services and semiconductor chips, meeting the centimetre-level, real-time positioning needs of intelligent driving and embodied intelligence.",
  },
  {
    tier: "partner",
    name: "UltraSense Systems",
    business: "Touch solutions for vehicles and consumer electronics",
    markets: ["automotive", "consumer-electronics"],
    technologies: ["haptics"],
    url: "https://ultrasensesys.com/",
    description:
      "An industry pioneer in smart surfaces and ultrasonic touch technology, using invisible touch to reshape interaction in vehicles and smart devices.",
  },
  {
    tier: "partner",
    name: "LE Automatix",
    business: "Smart manufacturing",
    markets: [],
    technologies: [],
    url: "https://www.le-automatix.com/index.html",
    description:
      "An expert in Industry 4.0 flexible smart manufacturing and production line digitalisation, providing automated production lines for consumer electronics and new energy vehicles.",
  },
  {
    tier: "partner",
    name: "Soundskrit",
    business: "Directional MEMS microphones",
    markets: [],
    technologies: ["acoustics"],
    url: "https://soundskrit.ca/",
    description:
      "An innovation leader in directional MEMS audio technology, creating the world's first bio-inspired miniature microphone with high acoustic isolation.",
  },
  {
    tier: "partner",
    name: "Raysolve",
    business: "Microdisplays and light engines",
    markets: ["mixed-reality"],
    technologies: ["optics"],
    url: "https://www.raysolve.com/",
    description:
      "A pioneer in monolithic full-colour Micro-LED microdisplay chips, using high brightness and small size to break through a core bottleneck of next-generation AR hardware.",
  },
  {
    tier: "partner",
    name: "Xlink Semiconductor",
    business: "Automotive-grade audio chips",
    markets: ["automotive"],
    technologies: ["acoustics"],
    url: "https://link-ic.cn/#/home",
    description:
      "A specialist in high-end automotive-grade audio amplifiers and mixed-signal chips, focused on in-car acoustic performance with high fidelity and low power consumption.",
  },
  {
    tier: "partner",
    name: "LannRay Optoelectronics",
    business: "Electrochromics",
    markets: ["mixed-reality", "automotive"],
    technologies: ["optics"],
    url: "https://www.lannray.com/",
    description: "A global leader in electrochromic film technology.",
  },
  {
    tier: "brand",
    name: "NLC",
    business: "Audio algorithms",
    markets: ["automotive"],
    technologies: ["acoustics"],
  },
  {
    tier: "brand",
    name: "Lyrex",
    business: "Simulation solutions",
    markets: ["automotive"],
    technologies: ["acoustics"],
  },
  {
    tier: "brand",
    name: "RichTap",
    business: "Haptics for consumer electronics and vehicles",
    markets: ["consumer-electronics", "automotive"],
    technologies: ["haptics"],
    url: "https://www.richtap-haptics.com/",
  },
  {
    tier: "brand",
    name: "RichSONO",
    business: "Acoustics for consumer electronics and vehicles",
    markets: ["consumer-electronics", "automotive"],
    technologies: ["acoustics"],
  },
  {
    tier: "brand",
    name: "AAC Optics",
    business: "Optics for consumer electronics and vehicles",
    markets: ["consumer-electronics", "automotive"],
    technologies: ["optics"],
    url: "https://www.aacoptics.com/",
  },
];

const rank: BrandTier[] = ["company", "brand", "partner"];

/**
 * The brands for a market, a technology or both, nearest first: companies
 * AAC owns, then its own brands, then partners.
 */
export function brandsFor({
  market,
  technology,
  tier,
}: {
  market?: string;
  technology?: string;
  tier?: BrandTier;
}) {
  return brands
    .filter(
      (brand) =>
        (!market || brand.markets.includes(market)) &&
        (!technology || brand.technologies.includes(technology)) &&
        (!tier || brand.tier === tier),
    )
    .sort((a, b) => rank.indexOf(a.tier) - rank.indexOf(b.tier));
}

export function getBrand(name: string) {
  return brands.find((brand) => brand.name === name || brand.short === name);
}

/*
 * Logo files for the companies and partners, by name. Trial: these are
 * shown in one ink colour in the partner band, whatever their own colours.
 */
export const brandLogos: Record<
  string,
  /** `show`: the height it is drawn at, in rem, so the logos weigh the same. */
  { src: string; width: number; height: number; show: number }
> = {
  "Premium Sound Solutions": {
    src: "/images/partners/premium-sound-solutions.webp",
    width: 478,
    height: 160,
    show: 2.9,
  },
  "First Light Auto Parts": {
    src: "/images/partners/first-light.webp",
    width: 562,
    height: 160,
    show: 2.7,
  },
  PSG: { src: "/images/partners/psg.webp", width: 876, height: 160, show: 1.5 },
  "Yuandi Technology": {
    src: "/images/partners/yuandi.webp",
    width: 229,
    height: 160,
    show: 3.4,
  },
  Dispelix: {
    src: "/images/partners/dispelix.webp",
    width: 950,
    height: 160,
    show: 1.45,
  },
  Sensibel: {
    src: "/images/partners/sensibel.webp",
    width: 623,
    height: 160,
    show: 2.3,
  },
  "Transcend Semiconductor": {
    src: "/images/partners/transcend.webp",
    width: 953,
    height: 160,
    show: 1.7,
  },
  "Sixents Technology": {
    src: "/images/partners/sixents.webp",
    width: 467,
    height: 160,
    show: 2.9,
  },
  "UltraSense Systems": {
    src: "/images/partners/ultrasense.webp",
    width: 620,
    height: 160,
    show: 2.8,
  },
  "LE Automatix": {
    src: "/images/partners/le-automatix.webp",
    width: 1066,
    height: 160,
    show: 1.75,
  },
  Raysolve: {
    src: "/images/partners/raysolve.webp",
    width: 830,
    height: 160,
    show: 2.0,
  },
  "Xlink Semiconductor": {
    src: "/images/partners/xlink.svg",
    width: 200,
    height: 49,
    show: 2.0,
  },
  "LannRay Optoelectronics": {
    src: "/images/partners/lannray.webp",
    width: 366,
    height: 160,
    show: 2.7,
  },
};

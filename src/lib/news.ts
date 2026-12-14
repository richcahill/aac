/*
 * News items, as AAC publishes them. Stories have no pages of their own
 * yet, so their links stay greyed out (see isLive in routes.ts). `title` is
 * the shortened headline the cards show; `headline` is the full one.
 */
export type NewsItem = {
  slug: string;
  category: "Event" | "Product launch" | "Partnership";
  date: string;
  title: string;
  headline: string;
  summary?: string;
  image: string;
  position?: string;
};

export const stories: NewsItem[] = [
  {
    slug: "new-species-explosion-2026",
    category: "Event",
    date: "2026-10-24",
    title: "AAC at New Species Explosion 2026: AI for AI",
    headline:
      "AAC at New Species Explosion 2026 | AI for AI: Turning Perception Ecosystem into a Portable Universe",
    summary:
      "AI for AI: turning the perception ecosystem into a portable universe.",
    image: "/images/haptics/landing-software.jpg",
    position: "50% 30%",
  },
  {
    slug: "liquid-cooling-cdus",
    category: "Product launch",
    date: "2026-05-12",
    title: "High-power liquid-cooling CDUs enter mass production",
    headline:
      "AAC Technologies Commences Mass Production and Global Delivery of High-Power Liquid-Cooling CDUs",
    image: "/images/thermal/landing-systems.jpg",
  },
  {
    slug: "srg-waveguide-lenses",
    category: "Product launch",
    date: "2026-06-15",
    title: "Mass production of SRG waveguide lenses",
    headline:
      "AAC Technologies Achieves Mass Production of SRG Diffractive Optical Waveguide Lenses for AI Glasses",
    image: "/images/solutions/mixed-reality-hero.jpg",
  },
  {
    slug: "zeekr-9x-audio",
    category: "Partnership",
    date: "2026-04-15",
    title: "Zeekr 9X delivers a stellar audio performance",
    headline:
      "With Support from AAC Technologies, Zeekr 9X Delivers a Stellar Audio Performance!",
    image: "/images/acoustics/software-tuning.png",
  },
  {
    slug: "leapmotor-d19-audio",
    category: "Partnership",
    date: "2026-04-16",
    title: "Leapmotor D19 features premium audio from PSS",
    headline:
      "Leapmotor D19 Features the Premium Audio System from PSS, AAC Technologies!",
    image: "/images/solutions/automotive-2.jpg",
    position: "50% 40%",
  },
  {
    slug: "honor-robot-lightning",
    category: "Partnership",
    date: "2026-04-19",
    title: "HONOR’s robot “Lightning” takes first place",
    headline:
      "Congratulations to HONOR's Robot “Lightning” for Taking First Place! AAC Technologies' Comprehensive Precision Solutions Help Push the Limits!",
    image: "/images/solutions/robotics-hero.jpg",
  },
];

export const pressReleases: NewsItem[] = [
  {
    slug: "intel-liquid-cooling-program",
    category: "Partnership",
    date: "2026-10-24",
    title:
      "AAC Technologies joins Intel China Liquid Cooling Innovation Acceleration Program",
    headline:
      "AAC Technologies Joins Intel China Liquid Cooling Innovation Acceleration Program to Accelerate Agentic AI Computing Center Infrastructure Upgrades.",
    image: "/images/thermal/landing-systems.jpg",
  },
  {
    slug: "cpo-microlens-array",
    category: "Product launch",
    date: "2026-10-24",
    title: "AAC Technologies unveils CPO Microlens Array Series at CIOE",
    headline:
      "AAC Technologies Unveils CPO Microlens Array Series at CIOE, Proprietary WLG Technology Paves Way for Mass Deployment of High-Speed Optical Communications",
    image: "/images/optics/landing-hardware.jpg",
  },
  {
    slug: "li-auto-strategic-partner",
    category: "Partnership",
    date: "2026-10-24",
    title:
      "AAC Technologies’ PSS awarded “Strategic Partner” title by Li Auto",
    headline:
      "Partnering with Li Auto Through Multi-Dimensional Co-Creation: AAC Technologies’ PSS Awarded “Strategic Partner” Title by Li Auto",
    image: "/images/solutions/automotive-1.jpg",
  },
];

export function newsHref(item: NewsItem, base = "") {
  return `${base}/news/${item.slug}`;
}

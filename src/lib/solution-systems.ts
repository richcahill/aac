/*
 * What AAC builds for each market: a short, hand-picked list under each of
 * a solution page's technologies. It is not a filter over the technology
 * pages: most of these products (car speakers, AVAS, robot hands) appear
 * only here. Every line is taken from AAC's published solution pages for
 * that market; a market or technology with nothing published has no list.
 */
import type { SolutionTile } from "./solutions";

export type SystemItem = {
  name: string;
  text?: string;
  /** A key figure, or where it is used. */
  detail?: string;
};

export type SolutionSystem = {
  technology: SolutionTile["technology"];
  label: string;
  title: string;
  intro?: string;
  items: SystemItem[];
};

export const solutionSystems: Record<string, SolutionSystem[]> = {
  automotive: [
    {
      technology: "acoustics",
      label: "Acoustics",
      title: "A car that hears.",
      intro:
        "An end-to-end system with Premium Sound Solutions (PSS), an AAC company: hardware, software, algorithms, tuning and sound simulation, from entry-level to high-end models.",
      items: [
        {
          name: "Audio architecture design",
          text: "Multi-speaker, multi-function cabin audio, including active noise cancellation and independent sound zones.",
        },
        {
          name: "Speakers by PSS",
          text: "Coscone headrest speakers, CDD woofers and subwoofers, ring radiator and WSD tweeters, a 100 mm dual voice coil midrange with independent E-call, and classic door woofers.",
          detail: "Shallow designs from 8″ subwoofers to 2″ headrest speakers",
        },
        {
          name: "AVAS and EXONO",
          text: "External sound for propulsion and entertainment. EXONO combines AVAS, horn and vehicle communication in one product on a single 25 W amplifier.",
          detail: "Globally homologated",
        },
        {
          name: "Amplifiers, algorithms and tuning",
          text: "Amplifiers and boosters, algorithms for immersive listening and customised tuning.",
        },
        {
          name: "Automotive MEMS microphones",
          text: "Digital and analog microphones and modules for voice inside and outside the car.",
          detail: "−40°C to 105°C · AEC-Q103-003 · SNR 63–70 dB(A)",
        },
      ],
    },
    {
      technology: "haptics",
      label: "Haptics",
      title: "Interaction you can feel.",
      intro:
        "Linear actuators, automotive-grade drive chips, an algorithm and effects library, pressure sensing and development kits, with structural design, simulation and assembly support.",
      items: [
        {
          name: "Smart surfaces",
          text: "Slide and key modules that replace mechanical controls.",
          detail: "Door controls, steering wheel buttons, in-car screens",
        },
        {
          name: "Driver assistance",
          text: "Collision alerts, navigation cues, traffic light reminders and drowsy driving warnings.",
          detail: "Steering wheels, seats",
        },
        {
          name: "4D entertainment",
          text: "Music, gaming, cinema and meditation you can feel, including engine sound effects.",
          detail: "Seats",
        },
        {
          name: "Pressure sensing",
          text: "Works with capacitive, ultrasonic and pressure sensors, and holds up to temperature, assembly and ageing.",
        },
      ],
    },
    {
      technology: "optics",
      label: "Optics",
      title: "A car that sees.",
      intro:
        "Lenses and optical parts for driver assistance (ADAS) and driver monitoring (DMS), with high resolution and stability, less ghosting and stray light, and stable performance through heat.",
      items: [
        {
          name: "Intelligent driving lenses",
          text: "With automotive cameras and roadside devices, they perceive the driving environment for assisted and autonomous driving.",
        },
        {
          name: "In-cabin lenses",
          text: "Perceive drivers, passengers and objects, for interaction in the car and safe handover from autonomous driving.",
        },
        { name: "Surround-view lenses" },
        {
          name: "LiDAR lenses",
          text: "For primary and blind-spot LiDAR, building a point-cloud view beyond the reach of cameras, radar and ultrasonic sensors.",
        },
        {
          name: "AR-HUD optical components",
          text: "Put driving status, road conditions and navigation in the driver's line of sight.",
        },
      ],
    },
  ],
  "consumer-electronics": [
    {
      technology: "acoustics",
      label: "Acoustics",
      title: "A phone that sounds full.",
      items: [
        {
          name: "Phones",
          text: "Master-level linear speakers with All-Metal Encapsulation for high excursion in a small cavity, and high-SNR microphone arrays for clear voice, stereo and audio zoom.",
        },
        {
          name: "Laptops",
          text: "A tweeter and back-to-back bass unit, with far-field voice pickup.",
          detail: "200 Hz to 14 kHz",
        },
        {
          name: "Tablets",
          text: "A dual-core, eight-speaker system with dedicated mid, bass and treble units for deeper bass and higher treble.",
        },
        {
          name: "Wearables",
          text: "High-sensitivity earphone drivers, high-excursion speakers and a barometric pressure and microphone combo sensor.",
        },
      ],
    },
    {
      technology: "thermal",
      label: "Thermal",
      title: "Performance that holds.",
      items: [
        {
          name: "Phones",
          text: "An ultra-thin liquid cooling system that keeps the phone cool under heavy load.",
        },
        {
          name: "Tablets",
          text: "A large-surface cooling system that protects the internals under load.",
        },
        {
          name: "MEMS piezoelectric active cooling chips",
          text: "Active cooling on a chip, set for mass production and shipment.",
        },
      ],
    },
    {
      technology: "optics",
      label: "Optics",
      title: "A camera that sees more.",
      items: [
        {
          name: "Phones",
          text: "Hybrid and plastic lenses for front, main, wide-angle and telephoto cameras.",
        },
        {
          name: "Laptops",
          text: "Ultra-slim lenses for HD video in remote meetings.",
        },
        {
          name: "Tablets",
          text: "An ultra-wide-angle hybrid lens module built on WLG glass lenses.",
        },
      ],
    },
  ],
  robotics: [
    {
      technology: "acoustics",
      label: "Acoustics",
      title: "A robot that hears.",
      intro:
        "Part of the robot's sensory system: hearing the space around it and talking with the people in it.",
      items: [
        { name: "Microphone arrays" },
        { name: "Speakers" },
        { name: "Audio processing modules" },
        { name: "Software algorithms" },
      ],
    },
    {
      technology: "haptics",
      label: "Haptics",
      title: "A robot that moves.",
      intro:
        "Dexterous hands and joint actuators, from fine manipulation to complex motion.",
      items: [
        {
          name: "High-DOF tendon dexterous hand",
          text: "18 coreless motors and 22 joints, with the motors in the forearm to cut the hand's size and inertia. Built for home service, where gentleness and safety matter.",
          detail: "20 DOF (16 active) · 500 g · 8 N fingertip force · ±0.1 mm",
        },
        { name: "High-reliability connecting rod dexterous hand" },
        { name: "Finger linear joints" },
        { name: "Upper and lower limb linear actuators" },
        { name: "Rotary joints" },
      ],
    },
  ],
  "mixed-reality": [
    {
      technology: "acoustics",
      label: "Acoustics",
      title: "Sound only you hear.",
      intro:
        "Near-field audio that keeps sound private, with spatial audio and voice pickup that works in noise.",
      items: [
        {
          name: "MEMS speakers",
          text: "Made in a pure MEMS process and driven straight from Bluetooth chips, without an external amplifier.",
          detail: "Φ5 × 1 mm · ±1 dB consistency · ≥100 dB SPL",
        },
        {
          name: "Ultra-slim speakers",
          detail: "8 × 20 × 3 mm · F0 250 Hz · 90 dB at 5 cm",
        },
        {
          name: "Spatial audio",
          text: "Spatial sound with low-latency, 360° head tracking, so audio stays where the picture is.",
        },
        {
          name: "Voice pickup",
          text: "A bone conduction sensor, MEMS microphones and pickup algorithms for private, noise-resistant voice.",
        },
        {
          name: "Tuning algorithms",
          text: "EQ, dynamic range control, distortion and airflow-noise correction, stereo expansion and bass enhancement.",
        },
      ],
    },
    {
      technology: "haptics",
      label: "Haptics",
      title: "Touch in mixed reality.",
      intro:
        "RichTap® hardware and software, customised for XR: virtual interaction, environmental cues and social moments.",
      items: [
        {
          name: "Ultra-thin virtual button",
          text: "Sits in the temple of AR glasses and feels like a real button, with press and slide modes and pressure and position sensing.",
          detail: "1.8 mm",
        },
        {
          name: "Linear haptics",
          text: "X-axis, ultra-wide and biomimetic actuators.",
        },
        {
          name: "Combo Ultra",
          text: "Speaker, earpiece and haptics in one unit.",
          detail: "Up to 300% louder · IPX8",
        },
        {
          name: "Haptic engine and SDK",
          text: "For headsets and controllers: separate left and right hand effects, adaptive triggers and real-time preview.",
        },
      ],
    },
    {
      technology: "optics",
      label: "Optics",
      title: "In front of the eye.",
      intro:
        "One-stop display module assembly: waveguides, light engines, dimming lenses and cameras.",
      items: [
        {
          name: "25° full-colour waveguide",
          text: "Single-layer, by Dispelix, an AAC company.",
          detail: "1500 nits/lm · 90% transmittance · 4 g · 0.7 mm",
        },
        {
          name: "25° full-colour light engine",
          text: "With the waveguide, nearly 4500 nits at the eye box.",
          detail: "0.2 cc · 0.5 g · 3 lm · 95 mW typical",
        },
        {
          name: "Electrochromic dimming lens",
          text: "Clear to dark in one pane, developed with LANNRAY.",
          detail: "15–91% transmittance · haze ≤1.2%",
        },
        {
          name: "AR camera",
          text: "With a WLG glass-plastic hybrid lens.",
          detail: "16 MP · 100° field of view",
        },
      ],
    },
  ],
  "ai-infrastructure": [
    {
      technology: "thermal",
      label: "Thermal",
      title: "Full-stack liquid cooling.",
      intro:
        "With ATAHORAN Digital, a controlling subsidiary of AAC: from design and system integration to large-scale delivery and maintenance, for data centres, energy storage and industrial automation.",
      items: [
        {
          name: "CDU and secondary-side products",
          text: "The hub linking servers to the cold source: single- and two-phase cold plate, and immersion.",
          detail: "CDUs from 15 kW to 2500 kW+",
        },
        {
          name: "Primary-side products",
          text: "The cold source, primary piping and circulation pumps that carry heat outdoors.",
        },
        {
          name: "Integrated products",
          text: "Air-liquid hybrid micro-modules, integrated liquid-cooling cabinets, and power distribution and row-end cabinets.",
          detail: "Rack-level rapid deployment",
        },
        {
          name: "Operation and maintenance",
          text: "Fluid makeup systems, rack-mount server carts, pipe flushing and water purification units.",
        },
        {
          name: "Production-line test",
          text: "Testing and maintenance of liquid-cooled servers and switches in production and before and after racking.",
        },
        {
          name: "ATA9000",
          text: "A rack-scale liquid-cooled server, developed with ecosystem partners.",
        },
      ],
    },
  ],
};

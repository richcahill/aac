/*
 * The dot icon system, from the brand guidelines (pages A-2 to A-4).
 *
 * Every icon is drawn on a 3 × 3 lattice from four primitives:
 *   o  dot     one discrete unit, or energy in transit
 *   s  seat    a flat-based dot: an element mounted on a board or surface
 *   .  void    air or space between parts
 *   - |        a bridge: continuous material between orthogonal neighbours
 *
 * An icon is written as five lines of art. Cells sit on the even rows and
 * columns; the characters between them are the bridges. The silhouette
 * states the function: a compact fused block processes, a fused source
 * releasing free dots emits, free dots arriving at seats sense, and fused
 * vertical channels ending in seats transfer. Energy moves left to right
 * or bottom to top, and the bottom edge is the substrate.
 */

export type DotFunction = "process" | "emit" | "sense" | "transfer";

export type DotIconDef = {
  label: string;
  functions: DotFunction[];
  /** What the silhouette shows, in the guidelines' own terms. */
  reads: string;
  /** Where the drawing comes from. */
  source: "guidelines" | "reference" | "derived";
  art?: [string, string, string, string, string];
  /**
   * Off-lattice drawing, in units of the pitch from the centre. Only the
   * coolant distribution unit uses it: the 45° branching lattice is
   * reserved for CDUs.
   */
  points?: { x: number; y: number; seat?: boolean }[];
  links?: [number, number][];
};

const d = Math.SQRT1_2;

export const dotIcons = {
  /* ---- Automotive set (A-4), as supplied ---- */
  speakers: {
    label: "Speakers",
    functions: ["emit"],
    reads: "Diaphragm plane pushing out a wavefront.",
    source: "guidelines",
    art: ["o . o", "|    ", "o . o", "|    ", "o . o"],
  },
  amplifiers: {
    label: "Amplifiers",
    functions: ["process"],
    reads: "Integrated module, one step below a full chip.",
    source: "guidelines",
    art: [". . .", "     ", "o-o-o", "| | |", "o-o-o"],
  },
  "mems-microphones": {
    label: "MEMS microphones",
    functions: ["sense"],
    reads: "Incoming wave arriving at discrete mics on a board.",
    source: "guidelines",
    art: ["o o o", "     ", ". . .", "     ", "s s s"],
  },
  "haptic-actuators": {
    label: "Haptic actuators",
    functions: ["emit"],
    reads: "Mass on a linear axis, displacement felt on both sides.",
    source: "guidelines",
    art: [". o .", "     ", "o-o-o", "     ", ". o ."],
  },
  "smart-surfaces": {
    label: "Smart surfaces",
    functions: ["sense", "emit"],
    reads: "Continuous surface, touch point and response.",
    source: "guidelines",
    art: [". o .", "     ", ". o .", "  |  ", "s-s-s"],
  },
  "camera-lenses": {
    label: "Camera lenses",
    functions: ["sense"],
    reads: "Lens stack on the optical axis over the sensor.",
    source: "guidelines",
    art: [". o .", "  |  ", "o o .", "  |  ", ". s ."],
  },
  "lidar-optics": {
    label: "LiDAR optics",
    functions: ["emit", "sense"],
    reads: "Point beam out, return field back.",
    source: "guidelines",
    art: [". . o", "     ", "o-o o", "     ", ". . o"],
  },
  "ar-hud": {
    label: "AR-HUD components",
    functions: ["emit"],
    reads: "Projector unit, light path, virtual image plane.",
    source: "guidelines",
    art: [". . o", "    |", ". o o", "     ", "s . ."],
  },
  "positioning-modules": {
    label: "Positioning modules",
    functions: ["process", "sense"],
    reads: "Compact module receiving one external signal.",
    source: "guidelines",
    art: ["o . .", "     ", ". o-o", "  | |", ". o-o"],
  },

  /* ---- Thermal references (A-3) ---- */
  "active-cooling-chips": {
    label: "Active cooling chips",
    functions: ["process"],
    reads: "A full 3 × 3 fused block: a monolithic chip.",
    source: "reference",
    art: ["o-o-o", "| | |", "o-o-o", "| | |", "o-o-o"],
  },
  "immersion-cooling": {
    label: "Immersion cooling",
    functions: ["emit"],
    reads: "Fused source on one side, free dots released away from it.",
    source: "reference",
    art: [". . o", "    |", ". o o", "  | |", "o o o"],
  },
  "cold-plates": {
    label: "Cold plates",
    functions: ["transfer"],
    reads: "Vertical fused channels ending in seats.",
    source: "reference",
    art: ["o o o", "| | |", "o s o", "|   |", "s o s"],
  },
  cdus: {
    label: "CDUs",
    functions: ["transfer"],
    reads: "One supply line branching at 45° into distribution loops.",
    source: "reference",
    points: [
      { x: 0, y: -1 },
      { x: 0, y: 0 },
      { x: -2 * d, y: 0 },
      { x: -d, y: d },
      { x: 0, y: 2 * d },
      { x: d, y: d },
      { x: 2 * d, y: 0 },
    ],
    links: [
      [0, 1],
      [3, 4],
      [5, 6],
    ],
  },

  /* ---- Drawn to the same rules for categories the set does not cover ---- */
  "micro-speakers": {
    label: "Micro speakers",
    functions: ["emit"],
    reads:
      "A short diaphragm plane seated in the device, pushing out a small wavefront.",
    source: "derived",
    art: [". . .", "     ", "o . o", "|    ", "s . o"],
  },
  "coaxial-speakers": {
    label: "Coaxial speakers",
    functions: ["emit"],
    reads: "Two diaphragm planes in line on one axis, releasing sound ahead.",
    source: "derived",
    art: ["o o .", "| |  ", "o o o", "| |  ", "o o ."],
  },
  "device-drivers": {
    label: "Device drivers",
    functions: ["emit"],
    reads: "A diaphragm plane with the listener close against it.",
    source: "derived",
    art: ["o . .", "|    ", "o o .", "|    ", "o . ."],
  },
  "vehicle-signalling": {
    label: "Vehicle sound and signalling",
    functions: ["emit"],
    reads:
      "A source fixed to the vehicle body, sending a spreading signal outwards.",
    source: "derived",
    art: ["o . o", "|    ", "o o .", "|    ", "s . o"],
  },
  "camera-modules": {
    label: "Camera modules",
    functions: ["sense"],
    reads:
      "Light arriving at one fused stack of lens, actuator and sensor on the board.",
    source: "derived",
    art: [". o .", "     ", "o-o-o", "| | |", "s-s-s"],
  },
  "optical-actuators": {
    label: "Optical actuators",
    functions: ["emit"],
    reads: "A drive seated in the module, pushing a stroke out along one axis.",
    source: "derived",
    art: ["o . .", "|    ", "o o o", "|    ", "s . ."],
  },
  "ultra-slim-actuators": {
    label: "Ultra-slim actuators",
    functions: ["emit"],
    reads:
      "A low body flat on the board, with displacement felt just above it.",
    source: "derived",
    art: [". . .", "     ", "o o o", "     ", "s-s-s"],
  },
  "haptic-ics": {
    label: "Haptic ICs",
    functions: ["process", "emit"],
    reads: "An integrated driver block releasing one drive signal.",
    source: "derived",
    art: ["o-o .", "| |  ", "o-o o", "| |  ", "o-o ."],
  },
} satisfies Record<string, DotIconDef>;

export type DotIconName = keyof typeof dotIcons;
export const dotIconNames = Object.keys(dotIcons) as DotIconName[];

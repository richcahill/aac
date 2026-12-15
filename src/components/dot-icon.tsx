import { dotIcons, type DotIconDef, type DotIconName } from "@/lib/dot-icons";

/*
 * The guidelines' master: viewBox 36.4, dot diameter D = 10, pitch 11.2,
 * padding 2, bridge waist 0.5 D. A bridge is the two dots plus a neck
 * whose sides are arcs tangent to both, so the join has no corner.
 */
const R = 5;
const PITCH = 11.2;
const WAIST = 2.5;
const PADDING = 2;
/** The 3 × 3 lattice, its dots and the padding: 36.4 for every icon. */
const BOX = 2 * PITCH + 2 * R + 2 * PADDING;

type Point = { x: number; y: number; seat?: boolean };

function layout(def: DotIconDef): {
  points: Point[];
  links: [number, number][];
} {
  if (def.points) {
    return {
      points: def.points.map((p) => ({ ...p, x: p.x * PITCH, y: p.y * PITCH })),
      links: def.links ?? [],
    };
  }
  const art = def.art ?? [];
  const points: Point[] = [];
  const at = new Map<string, number>();
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const cell = art[row * 2]?.[col * 2];
      if (cell !== "o" && cell !== "s") continue;
      at.set(`${row},${col}`, points.length);
      points.push({
        x: (col - 1) * PITCH,
        y: (row - 1) * PITCH,
        seat: cell === "s",
      });
    }
  }
  const links: [number, number][] = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const from = at.get(`${row},${col}`);
      if (from === undefined) continue;
      const right = at.get(`${row},${col + 1}`);
      if (right !== undefined && art[row * 2]?.[col * 2 + 1] === "-")
        links.push([from, right]);
      const below = at.get(`${row + 1},${col}`);
      if (below !== undefined && art[row * 2 + 1]?.[col * 2] === "|")
        links.push([from, below]);
    }
  }
  return { points, links };
}

const n = (value: number) => Number(value.toFixed(3));

/*
 * Every outline below runs the same way round. The shapes overlap where a
 * bridge meets a dot, and outlines running opposite ways would cancel
 * there and leave a sliver unfilled.
 */

function shape(point: Point) {
  const { x, y } = point;
  if (!point.seat)
    return `M${n(x - R)} ${n(y)}a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 ${-2 * R} 0Z`;
  return `M${n(x - R)} ${n(y + R)}H${n(x + R)}V${n(y)}a${R} ${R} 0 0 0 ${-2 * R} 0Z`;
}

function neck(a: Point, b: Point) {
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  const dx = (b.x - a.x) / length;
  const dy = (b.y - a.y) / length;
  const nx = -dy;
  const ny = dx;
  // Radius of the arc that touches both dots and leaves the waist between.
  const fillet = (length ** 2 / 4 + WAIST ** 2 - R ** 2) / (2 * (R - WAIST));
  const along = ((length / 2) * R) / (R + fillet);
  const out = ((WAIST + fillet) * R) / (R + fillet);
  const corner = (from: Point, side: number, sign: number) =>
    `${n(from.x + sign * dx * along + side * nx * out)} ${n(from.y + sign * dy * along + side * ny * out)}`;
  const arc = `A${n(fillet)} ${n(fillet)} 0 0 1`;

  // Two seats side by side share one base: the neck runs flat to the floor.
  if (a.seat && b.seat && Math.abs(dy) < 1e-6) {
    const [left, right] = a.x < b.x ? [a, b] : [b, a];
    const floor = n(left.y + R);
    return `M${n(left.x + along)} ${floor}H${n(right.x - along)}V${n(right.y - out)}A${n(fillet)} ${n(fillet)} 0 0 1 ${n(left.x + along)} ${n(left.y - out)}Z`;
  }
  return `M${corner(a, 1, 1)}${arc} ${corner(b, 1, -1)}L${corner(b, -1, -1)}${arc} ${corner(a, -1, 1)}Z`;
}

/**
 * One icon of the dot system. Sized by the master box, so a dot is the
 * same size in every icon; the guidelines ask for 24–28 px and never a dot
 * under 6 px, which 24 px just clears. Takes the text colour. Hidden from
 * screen readers unless given a title, since a text label usually sits
 * beside it.
 */
export function DotIcon({
  name,
  size = "max(24px, 1.75rem)",
  guides = false,
  title,
  className = "",
}: {
  name: DotIconName;
  /** Side of the master box, as a CSS length. */
  size?: string;
  /** Show the empty lattice cells, as the guidelines do. */
  guides?: boolean;
  /** Read aloud when given; otherwise the icon is decorative. */
  title?: string;
  className?: string;
}) {
  const def: DotIconDef = dotIcons[name];
  const { points, links } = layout(def);

  const half = BOX / 2;
  const reach = (axis: "x" | "y") =>
    Math.max(half, ...points.map((p) => Math.abs(p[axis]) + R + PADDING));
  const w = reach("x");
  const h = reach("y");

  const path =
    points.map(shape).join("") +
    links.map(([from, to]) => neck(points[from], points[to])).join("");

  const empty: Point[] = [];
  if (guides && def.art) {
    for (let row = 0; row < 3; row++)
      for (let col = 0; col < 3; col++)
        if (def.art[row * 2]?.[col * 2] === ".")
          empty.push({ x: (col - 1) * PITCH, y: (row - 1) * PITCH });
  }

  return (
    <svg
      viewBox={`${n(-w)} ${n(-h)} ${n(2 * w)} ${n(2 * h)}`}
      style={{
        height: `calc(${size} * ${n((2 * h) / BOX)})`,
        width: `calc(${size} * ${n((2 * w) / BOX)})`,
      }}
      className={`shrink-0 ${className}`}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      {empty.map((cell) => (
        <circle
          key={`${cell.x},${cell.y}`}
          cx={n(cell.x)}
          cy={n(cell.y)}
          r={R - 0.15}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.25}
          strokeWidth={0.3}
        />
      ))}
      <path d={path} />
    </svg>
  );
}

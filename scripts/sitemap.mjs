// Draws docs/sitemap.svg from the site's own data (solutions, technologies,
// navigation and the isLive() check the links use), so the map always
// matches what is built. Run: node scripts/sitemap.mjs
import { createJiti } from "jiti";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url)).replace(/\/$/, "");
const jiti = createJiti(import.meta.url, {
  alias: { "@": `${root}/src` },
});
const { solutions } = await jiti.import(`${root}/src/lib/solutions.ts`);
const { technologies } = await jiti.import(`${root}/src/lib/technologies.ts`);
const { isLive } = await jiti.import(`${root}/src/lib/routes.ts`);
const navSrc = await jiti.import(`${root}/src/lib/navigation.ts`);
const sub = navSrc.primaryNav.find((i) => i.label === "Sub-brands");
const brands = sub.groups.flatMap((g) => g.links);

const out = process.argv[2] ?? `${root}/docs/sitemap.svg`;

/* ---------- look ---------- */
const INK = "#13205e";
const MUTED = "#9b9a94";
const LINE = "#9aa1bd";
const SANS = "'DM Sans', 'Helvetica Neue', Arial, sans-serif";
const MONO = "'DM Mono', 'SFMono-Regular', Menlo, monospace";
const accent = {
  acoustics: "#ae8025",
  optics: "#284cea",
  haptics: "#8a8a84",
  thermal: "#ac3f08",
};

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const COL = 262;
const GAP = 30;
const M = 64;
const BASE_H = 62;
const LINE_H = 17;
const colX = (i) => M + i * (COL + GAP);

const parts = [];
let live = 0;
let dead = 0;

/** One page box. Returns its height. */
function box({ x, y, w = COL, title, path, notes = [], bar, href, kind }) {
  const ok = kind === "internal" ? true : isLive(href ?? path);
  if (kind !== "internal") {
    if (ok) live++;
    else dead++;
  }
  if (!ok) notes = [...notes, "NOT DESIGNED YET"];
  const h = BASE_H + notes.length * LINE_H;
  const stroke = ok ? INK : "#c4c3bc";
  const text = ok ? INK : MUTED;
  const dash = !ok || kind === "internal" ? ` stroke-dasharray="5 4"` : "";
  parts.push(
    `<g>`,
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${ok ? "#ffffff" : "#f4f4f1"}" stroke="${stroke}" stroke-width="${ok ? 1.25 : 1}"${dash}/>`,
  );
  if (bar)
    parts.push(
      `<path d="M${x + 8} ${y}h${w - 16}" stroke="${bar}" stroke-width="4" stroke-linecap="round"/>`,
    );
  parts.push(
    `<text x="${x + 14}" y="${y + 26}" font-family="${SANS}" font-size="15" font-weight="600" fill="${text}">${esc(title)}</text>`,
    `<text x="${x + 14}" y="${y + 46}" font-family="${MONO}" font-size="11.5" fill="${ok ? "#5a628a" : MUTED}">${esc(path)}</text>`,
  );
  notes.forEach((n, i) =>
    parts.push(
      `<text x="${x + 14}" y="${y + 46 + LINE_H * (i + 1)}" font-family="${n.startsWith("NOT ") ? MONO : SANS}" font-size="${n.startsWith("NOT ") ? 10 : 11.5}" letter-spacing="${n.startsWith("NOT ") ? 0.8 : 0}" fill="${ok ? "#6b6f86" : MUTED}">${esc(n)}</text>`,
    ),
  );
  parts.push(`</g>`);
  return h;
}

const line = (d, extra = "") =>
  parts.push(
    `<path d="${d}" fill="none" stroke="${LINE}" stroke-width="1.25"${extra}/>`,
  );

/** Children stacked under a parent, joined by a spine on their left. */
function stack(x, top, parentBottom, items) {
  const INDENT = 22;
  let y = top;
  const ticks = [];
  for (const item of items) {
    const h = box({ ...item, x: x + INDENT, y, w: COL - INDENT });
    ticks.push(y + 31);
    y += h + 16;
  }
  const spine = x + 10;
  line(`M${spine} ${parentBottom}V${ticks.at(-1)}`);
  ticks.forEach((t) => line(`M${spine} ${t}H${x + INDENT}`));
  return y;
}

/* ---------- levels ---------- */
const Y0 = 150; // home
const Y1 = 290; // sections
const Y2 = 410; // technology landings / first solution
const cols = 8;
const width = M * 2 + cols * COL + (cols - 1) * GAP;

// Home
const homeX = width / 2 - COL / 2;
box({ x: homeX, y: Y0, title: "Home", path: "/" });
box({
  x: colX(cols - 1),
  y: Y0,
  title: "Design system",
  path: "/design-system",
  notes: ["Internal reference, not in the menus"],
  kind: "internal",
});

// Section row
const techMid = (colX(1) + colX(4) + COL) / 2;
const sections = [
  { cx: colX(0) + COL / 2, title: "Solutions", path: "/solutions" },
  { cx: techMid, title: "Technologies", path: "/technologies" },
  { cx: colX(5) + COL / 2, title: "Investors", path: "/investors" },
  { cx: colX(6) + COL / 2, title: "News", path: "/news" },
  {
    cx: colX(7) + COL / 2,
    title: "Contact",
    path: "/contact",
    notes: ["Every “Start a conversation” link"],
  },
];
const busY = Y0 + BASE_H + 36;
line(`M${width / 2} ${Y0 + BASE_H}V${busY}`);
line(`M${sections[0].cx} ${busY}H${sections.at(-1).cx}`);
for (const s of sections) {
  line(`M${s.cx} ${busY}V${Y1}`);
  box({ ...s, x: s.cx - COL / 2, y: Y1 });
}

// Solutions
const brandsBy = {};
for (const b of brands) {
  const slug = b.href.split("/")[2].split("#")[0];
  (brandsBy[slug] ??= []).push(b.label);
}
const solBottom = stack(
  colX(0),
  Y2 - 20,
  Y1 + BASE_H,
  solutions.map((s) => ({
    title: s.name,
    path: `/solutions/${s.slug}`,
    notes: brandsBy[s.slug]
      ? wrap(`Brands: ${brandsBy[s.slug].join(", ")}`, 36)
      : [],
  })),
);

// Technologies
const techBus = Y1 + BASE_H + 24;
line(`M${techMid} ${Y1 + BASE_H}V${techBus}`);
line(`M${colX(1) + COL / 2} ${techBus}H${colX(4) + COL / 2}`);
let techBottom = 0;
technologies.forEach((t, i) => {
  const x = colX(1 + i);
  line(`M${x + COL / 2} ${techBus}V${Y2}`);
  const h = box({
    x,
    y: Y2,
    title: t.name,
    path: `/technologies/${t.slug}`,
    bar: accent[t.slug],
  });
  const bottom = stack(
    x,
    Y2 + h + 20,
    Y2 + h,
    t.pages.map((p) => ({
      title: p.name,
      path: `…/${p.slug}`,
      href: `/technologies/${t.slug}/${p.slug}`,
      notes:
        p.link && /^https?:/.test(p.link.href)
          ? [
              `↗ ${p.link.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}`,
            ]
          : [],
    })),
  );
  techBottom = Math.max(techBottom, bottom);
});

function wrap(text, n) {
  const words = text.split(" ");
  const lines = [""];
  for (const w of words) {
    if ((lines.at(-1) + " " + w).trim().length > n) lines.push(w);
    else lines[lines.length - 1] = (lines.at(-1) + " " + w).trim();
  }
  return lines;
}

/* ---------- menu note ---------- */
let y = Math.max(solBottom, techBottom) + 40;
parts.push(
  `<path d="M${M} ${y}H${width - M}" stroke="#e3e3dd"/>`,
  `<text x="${M}" y="${y + 40}" font-family="${MONO}" font-size="12" letter-spacing="1" fill="${INK}">SUB-BRANDS MENU</text>`,
  `<text x="${M}" y="${y + 62}" font-family="${SANS}" font-size="13" fill="#6b6f86">No brand pages yet. Each brand opens the logo row on its market’s solution page.</text>`,
);
let bx = M;
const by = y + 84;
for (const b of brands) {
  const w = Math.max(b.label.length * 8 + 32, b.href.length * 6.7 + 28);
  parts.push(
    `<rect x="${bx}" y="${by}" width="${w}" height="50" rx="25" fill="#fff" stroke="${INK}" stroke-width="1"/>`,
    `<text x="${bx + w / 2}" y="${by + 22}" text-anchor="middle" font-family="${SANS}" font-size="13" font-weight="600" fill="${INK}">${esc(b.label)}</text>`,
    `<text x="${bx + w / 2}" y="${by + 39}" text-anchor="middle" font-family="${MONO}" font-size="10.5" fill="#5a628a">${esc(b.href)}</text>`,
  );
  bx += w + 14;
}
const height = by + 50 + M;

/* ---------- header + legend ---------- */
const head = [
  `<text x="${M}" y="${M + 10}" font-family="${MONO}" font-size="26" fill="${INK}">AAC Technologies site map</text>`,
  `<text x="${M}" y="${M + 38}" font-family="${SANS}" font-size="14" fill="#6b6f86">${live} pages built · ${dead} linked but not designed yet · drawn from the site’s page data, ${new Date().toISOString().slice(0, 10)}</text>`,
];
const lx = width - M - 520;
const ly = M - 8;
head.push(
  `<rect x="${lx}" y="${ly}" width="26" height="18" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.25"/>`,
  `<text x="${lx + 34}" y="${ly + 14}" font-family="${SANS}" font-size="13" fill="${INK}">Built</text>`,
  `<rect x="${lx + 90}" y="${ly}" width="26" height="18" rx="4" fill="#f4f4f1" stroke="#c4c3bc" stroke-dasharray="5 4"/>`,
  `<text x="${lx + 124}" y="${ly + 14}" font-family="${SANS}" font-size="13" fill="${MUTED}">Not designed (link greyed out)</text>`,
  `<rect x="${lx + 330}" y="${ly}" width="26" height="18" rx="4" fill="#fff" stroke="${INK}" stroke-dasharray="5 4"/>`,
  `<text x="${lx + 364}" y="${ly + 14}" font-family="${SANS}" font-size="13" fill="${INK}">Internal</text>`,
  `<text x="${lx + 440}" y="${ly + 14}" font-family="${SANS}" font-size="13" fill="${INK}">↗ External</text>`,
);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<title>AAC Technologies site map</title>
<rect width="100%" height="100%" fill="#fbfbf9"/>
${head.join("\n")}
${parts.join("\n")}
</svg>
`;
writeFileSync(out, svg);
console.log(`${width}x${height}, ${live} live, ${dead} not designed`);

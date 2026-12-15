import { getSolution } from "./solutions";
import { getTechnology, getTechnologyPage } from "./technologies";

const fixed = new Set([
  "/",
  // Only Direction 2 has a solutions index (/d2/solutions).
  "/solutions",
  "/technologies",
  "/design-system",
  "/contact",
  "/investors",
  "/news",
]);

/**
 * Whether a link leads somewhere. Pages that have not been designed yet
 * (investor documents, press releases and any empty technology sub-page)
 * are not live; links to them are drawn greyed out and cannot be followed.
 */
export function isLive(href: string) {
  if (/^(https?:|mailto:|tel:)/.test(href)) return true;
  // Direction 2 mirrors the site under /d2: the same pages are live there.
  const path = href
    .split(/[?#]/)[0]
    .replace(/^\/d2(?=\/|$)/, "")
    .replace(/(.)\/$/, "$1") || "/";
  if (fixed.has(path)) return true;
  const [section, slug, page, ...rest] = path.split("/").slice(1);
  if (rest.length > 0 || !slug) return false;
  if (section === "solutions") return !page && Boolean(getSolution(slug));
  if (section !== "technologies") return false;
  if (!page) return Boolean(getTechnology(slug));
  const found = getTechnologyPage(slug, page)?.page;
  return Boolean(
    found && (found.categories.length > 0 || found.columns || found.rows),
  );
}

/** Direction 2's copy of a path: "/news" -> "/d2/news", "/" -> "/d2". */
export function d2(href: string) {
  if (!href.startsWith("/") || href.startsWith("/d2")) return href;
  return href === "/" ? "/d2" : `/d2${href}`;
}

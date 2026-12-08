import { readFileSync } from "node:fs";
import path from "node:path";

export type Token = { name: string; value: string };

/**
 * Reads the tokens declared in src/styles/tokens.css, so the design-system
 * page always reflects the stylesheet rather than a hand-maintained copy.
 */
export function readTokens(): Token[] {
  const css = readFileSync(
    path.join(process.cwd(), "src/styles/tokens.css"),
    "utf8",
  ).replace(/\/\*[\s\S]*?\*\//g, "");

  return [...css.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((match) => ({
    name: match[1],
    value: match[2].trim().replace(/\s+/g, " "),
  }));
}

import { readFileSync } from "node:fs";
import path from "node:path";

export type Token = { name: string; value: string };
export type TypeStyle = { name: string; style: Record<string, string> };
export type Theme = { name: string; tokens: Token[] };

function read(file: string) {
  return readFileSync(path.join(process.cwd(), "src/styles", file), "utf8").replace(
    /\/\*[\s\S]*?\*\//g,
    "",
  );
}

function declarations(block: string): Token[] {
  return [...block.matchAll(/([\w-]+)\s*:\s*([^;]+);/g)].map((match) => ({
    name: match[1],
    value: match[2].trim().replace(/\s+/g, " "),
  }));
}

function blocks(css: string, selector: RegExp) {
  return [...css.matchAll(selector)].map((match) => ({
    head: match[1],
    body: match[2],
  }));
}

/**
 * The design-system page reads the stylesheets directly, so it always
 * reflects what the site uses rather than a hand-maintained copy.
 */

/** Tokens declared in @theme blocks of tokens.css. */
export function readTokens(): Token[] {
  return blocks(read("tokens.css"), /@theme([^{]*)\{([^}]*)\}/g).flatMap(
    (block) => declarations(block.body),
  );
}

/** The type-* utilities declared in tokens.css, as inline style objects. */
export function readTypeStyles(): TypeStyle[] {
  return blocks(read("tokens.css"), /@utility\s+(type-[\w-]+)\s*\{([^}]*)\}/g).map(
    (block) => ({
      name: block.head,
      style: Object.fromEntries(
        declarations(block.body).map((d) => [
          d.name.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase()),
          d.value,
        ]),
      ),
    }),
  );
}

/** Each [data-theme="…"] block of themes.css. */
export function readThemes(): Theme[] {
  return blocks(read("themes.css"), /\[data-theme="([\w-]+)"\]\s*\{([^}]*)\}/g).map(
    (block) => ({ name: block.head, tokens: declarations(block.body) }),
  );
}

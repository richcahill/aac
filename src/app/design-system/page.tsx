import type { Metadata } from "next";
import { readTokens, type Token } from "@/lib/tokens";

export const metadata: Metadata = {
  title: "Design system · AAC",
};

/** Token namespaces, in display order, with how each one is previewed. */
const groups: {
  prefix: string;
  title: string;
  preview: (token: Token) => React.ReactNode;
}[] = [
  {
    prefix: "--color-",
    title: "Colour",
    preview: (token) => (
      <div
        className="h-16 w-full rounded border border-border"
        style={{ backgroundColor: `var(${token.name})` }}
      />
    ),
  },
  {
    prefix: "--font-",
    title: "Typefaces",
    preview: (token) => (
      <p className="text-3xl" style={{ fontFamily: `var(${token.name})` }}>
        The quick brown fox jumps over the lazy dog
      </p>
    ),
  },
  {
    prefix: "--text-",
    title: "Type scale",
    preview: (token) => (
      <p className="truncate" style={{ fontSize: `var(${token.name})` }}>
        The quick brown fox
      </p>
    ),
  },
  {
    prefix: "--spacing-",
    title: "Spacing",
    preview: (token) => (
      <div
        className="h-4 bg-foreground"
        style={{ width: `var(${token.name})` }}
      />
    ),
  },
  {
    prefix: "--radius-",
    title: "Radii",
    preview: (token) => (
      <div
        className="size-16 border border-foreground"
        style={{ borderRadius: `var(${token.name})` }}
      />
    ),
  },
  {
    prefix: "--shadow-",
    title: "Shadows",
    preview: (token) => (
      <div
        className="size-16 bg-background"
        style={{ boxShadow: `var(${token.name})` }}
      />
    ),
  },
];

export default function DesignSystemPage() {
  const tokens = readTokens();
  // Sub-properties such as --text-lg--line-height belong to their parent token.
  const primary = tokens.filter((token) => !token.name.slice(2).includes("--"));
  const grouped = groups
    .map((group) => ({
      ...group,
      tokens: primary.filter((token) => token.name.startsWith(group.prefix)),
    }))
    .filter((group) => group.tokens.length > 0);
  const ungrouped = primary.filter(
    (token) => !groups.some((group) => token.name.startsWith(group.prefix)),
  );

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-6 py-16">
      <header className="flex flex-col gap-2">
        <h1 className="text-4xl font-medium">Design system</h1>
        <p className="text-muted">
          Generated from <code className="font-mono">src/styles/tokens.css</code>.
        </p>
      </header>

      {grouped.map((group) => (
        <section key={group.prefix} className="flex flex-col gap-6">
          <h2 className="border-b border-border pb-2 text-xl font-medium">
            {group.title}
          </h2>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-6">
            {group.tokens.map((token) => (
              <li key={token.name} className="flex flex-col gap-2">
                {group.preview(token)}
                <TokenLabel token={token} />
              </li>
            ))}
          </ul>
        </section>
      ))}

      {ungrouped.length > 0 && (
        <section className="flex flex-col gap-6">
          <h2 className="border-b border-border pb-2 text-xl font-medium">
            Other
          </h2>
          <ul className="flex flex-col gap-2">
            {ungrouped.map((token) => (
              <li key={token.name}>
                <TokenLabel token={token} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

function TokenLabel({ token }: { token: Token }) {
  return (
    <div className="font-mono text-xs">
      <div>{token.name}</div>
      <div className="text-muted">{token.value}</div>
    </div>
  );
}

import { MarketLink } from "@/components/market";
import { SiteLink } from "@/components/site-link";
import { ArrowCircle } from "./arrow";

const tones = {
  1: "bg-tile-1 text-on-tile-1",
  2: "bg-tile-2 text-ink-strong",
  3: "bg-tile-3 text-ink-strong",
  4: "bg-tile-4 text-ink-strong",
} as const;

/**
 * Landing-page tile: an image area with a caption bar underneath carrying
 * the sub-page title and, below it, a circled arrow. The whole tile is the link.
 */
export function Tile({
  href,
  title,
  tone = 1,
  children,
  className = "",
  style,
  scoped = false,
}: {
  href: string;
  title: string;
  tone?: keyof typeof tones;
  /** The image area. Defaults to a flat tile colour. */
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /** Keep the visitor's market (?for=) on the link. */
  scoped?: boolean;
}) {
  const Anchor = scoped ? MarketLink : SiteLink;
  return (
    <Anchor
      href={href}
      className={`group flex flex-col ${className}`}
      style={style}
    >
      <div className="relative flex-1 overflow-hidden bg-tile">{children}</div>
      <div
        className={`flex flex-col items-start gap-3 px-6 pt-5 pb-6 ${tones[tone]}`}
      >
        <span className="type-h3">{title}</span>
        <ArrowCircle className="transition-transform group-hover:translate-x-1" />
      </div>
    </Anchor>
  );
}

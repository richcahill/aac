import Image from "next/image";

/**
 * A greyscale texture laid over the page in a tint. Screening
 * the accent over the texture turns its blacks to the accent and leaves its
 * whites white; multiplying the pair then prints only the marks.
 */
export function TintedTexture({
  src,
  className = "",
  position = "50% 50%",
  tint,
  light = false,
  style,
}: {
  src: string;
  /** Position, size and opacity of the layer. */
  className?: string;
  position?: string;
  /** Colour the marks print in; the theme accent when left out. */
  tint?: string;
  /** Print the marks in white, lightening the page, instead of a tint. */
  light?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute ${light ? "mix-blend-screen" : "mix-blend-multiply"} ${className}`}
      style={style}
    >
      <Image
        src={src}
        alt=""
        fill
        sizes="100vw"
        className={`object-cover ${light ? "invert" : ""}`}
        style={{ objectPosition: position }}
      />
      {!light && (
        <div
          className="absolute inset-0 bg-accent mix-blend-screen"
          style={tint ? { backgroundColor: tint } : undefined}
        />
      )}
    </div>
  );
}

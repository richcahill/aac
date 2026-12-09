import Image from "next/image";

/**
 * A greyscale texture laid over the page in the theme's accent. Screening
 * the accent over the texture turns its blacks to the accent and leaves its
 * whites white; multiplying the pair then prints only the marks.
 */
export function TintedTexture({
  src,
  className = "",
  position = "50% 50%",
}: {
  src: string;
  /** Position, size and opacity of the layer. */
  className?: string;
  position?: string;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute mix-blend-multiply ${className}`}
    >
      <Image
        src={src}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 bg-accent mix-blend-screen" />
    </div>
  );
}

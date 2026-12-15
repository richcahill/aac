import Image from "next/image";
import type { ThemeName } from "@/lib/themes";
import { AacTexture } from "./aac-texture";
import { DirectionToggle } from "./direction-toggle";
import { Logo } from "./logo";

/**
 * Footer variants from Figma.
 *
 * Optics and the homepage share the blue footer: its texture is laid
 * over the footer colour with Figma's "linear burn", with a smaller logo
 * inset and tagline. Acoustics, haptics and thermal turn the shared
 * streak texture 90° and multiply it in their own colour, softened to
 * match its colour-burn render in the design: grey-brown on acoustics'
 * stone, deep red on thermal's copper. Haptics has the blue footer in
 * Figma; here it takes a grey of its own page instead.
 */
const blue = {
  src: "/images/optics/footer-texture.png",
  blend: "linear-burn",
  compact: true,
} as const;

const variants: Record<
  ThemeName,
  | typeof blue
  | { src: string; blend: "multiply-rotated"; compact: false; tint: string }
> = {
  acoustics: {
    src: "/images/shared/footer-texture.png",
    blend: "multiply-rotated",
    compact: false,
    tint: "#4a4336",
  },
  optics: blue,
  haptics: {
    src: "/images/shared/footer-texture.png",
    blend: "multiply-rotated",
    compact: false,
    tint: "#3f423f",
  },
  thermal: {
    src: "/images/shared/footer-texture.png",
    blend: "multiply-rotated",
    compact: false,
    tint: "#87090f",
  },
};

/** Footer band: logo on the left, staggered "sensing what's next" on the right. */
/*
 * A trial: each technology's own animated texture (the homepage cards'
 * shaders) printed over a footer colour of its own, in place of the
 * pictures above.
 */
const shaderFooter: Record<ThemeName, string> = {
  acoustics: "#b9ae98",
  optics: "#365b74",
  haptics: "#8b8d87",
  thermal: "#a8763c",
};

export function SiteFooter({
  theme = "acoustics",
  texture = "image",
}: {
  theme?: ThemeName;
  /** "shader" draws the technology's animated texture instead of a picture. */
  texture?: "image" | "shader";
}) {
  const variant = variants[theme];
  const { src, compact } = variant;
  return (
    <footer
      data-theme={theme}
      className="relative isolate mt-auto h-footer shrink-0 overflow-hidden bg-footer text-footer-ink"
    >
      {texture === "shader" ? (
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ backgroundColor: shaderFooter[theme] }}
        >
          <AacTexture
            name={theme}
            speed={0.6}
            opacity={1}
            maxDpr={1.5}
            className="mix-blend-multiply"
          />
        </div>
      ) : variant.blend === "linear-burn" ? (
        /*
         * CSS has no linear burn (base + texture - 1). Inverting both
         * layers, adding them with plus-lighter and inverting the result
         * gives the same sum.
         */
        <div aria-hidden className="absolute inset-0 invert">
          <div className="absolute inset-0 bg-footer invert" />
          <Image
            src={src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover mix-blend-plus-lighter invert"
          />
        </div>
      ) : (
        <div aria-hidden className="absolute inset-0 [container-type:size]">
          <div className="absolute top-1/2 left-1/2 h-[100cqw] w-[100cqh] -translate-1/2 -rotate-90 opacity-90 mix-blend-multiply">
            <Image
              src={src}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
            {/* Prints the streaks in the theme's colour, as the design's colour burn does. */}
            <div
              className="absolute inset-0 mix-blend-screen"
              style={{ backgroundColor: variant.tint }}
            />
          </div>
        </div>
      )}
      <div
        className={`relative mx-auto flex h-full w-full max-w-page justify-between ${
          compact ? "px-inset lg:px-[1.975rem]" : "items-center px-gutter"
        }`}
      >
        <Logo
          className={
            compact
              ? "mt-[2.05rem] w-[7.75rem] self-start lg:mt-[1.83rem] lg:w-[10.302rem]"
              : "w-[7.75rem] lg:w-[10.25rem]"
          }
        />
        {compact ? (
          <p className="mt-[1.49rem] flex flex-col self-start font-mono text-small leading-heading tracking-mono">
            <span>sensing</span>
            <span className="mt-[0.364rem] pl-[2.6rem] lg:pl-[3.699rem]">
              what’s
            </span>
            <span className="mt-[0.132rem] pl-[4.8rem] lg:pl-[6.819rem]">
              next
            </span>
          </p>
        ) : (
          <p className="flex flex-col font-mono text-body leading-heading tracking-mono">
            <span>sensing</span>
            <span className="pl-[2.5em]">what’s</span>
            <span className="pl-[5em]">next</span>
          </p>
        )}
      </div>
      <DirectionToggle className="absolute right-2 bottom-1.5 lg:right-3 lg:bottom-2" />
    </footer>
  );
}

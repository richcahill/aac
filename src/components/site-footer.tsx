import Image from "next/image";
import type { ThemeName } from "@/lib/themes";
import { DirectionToggle } from "./direction-toggle";
import { Logo } from "./logo";

/**
 * Footer variants from Figma.
 *
 * Optics (and the homepage) lays its texture over the footer colour with
 * Figma's "linear burn", and sets a smaller logo inset and tagline. The
 * other themes turn the shared streak texture 90° and multiply it,
 * softened to match its colour-burn render in the design.
 */
const variants: Record<
  ThemeName,
  { src: string; blend: "linear-burn" | "multiply-rotated"; compact: boolean }
> = {
  acoustics: {
    src: "/images/shared/footer-texture.png",
    blend: "multiply-rotated",
    compact: false,
  },
  optics: {
    src: "/images/optics/footer-texture.png",
    blend: "linear-burn",
    compact: true,
  },
  haptics: {
    src: "/images/shared/footer-texture.png",
    blend: "multiply-rotated",
    compact: false,
  },
  thermal: {
    src: "/images/shared/footer-texture.png",
    blend: "multiply-rotated",
    compact: false,
  },
};

/** Footer band: logo on the left, staggered "sensing what's next" on the right. */
export function SiteFooter({ theme = "acoustics" }: { theme?: ThemeName }) {
  const { src, blend, compact } = variants[theme];
  return (
    <footer
      data-theme={theme}
      className="relative isolate h-footer overflow-hidden bg-footer text-footer-ink"
    >
      {blend === "linear-burn" ? (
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
            {/* Prints the streaks in brown, as the design's colour burn does. */}
            <div className="absolute inset-0 bg-[#5c3d0c] mix-blend-screen" />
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

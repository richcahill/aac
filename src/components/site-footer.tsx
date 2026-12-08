import Image from "next/image";
import type { ThemeName } from "@/lib/themes";
import { Logo } from "./logo";

/**
 * Footer textures from Figma, multiplied over the theme's footer colour.
 * The shared streak texture is turned 90° in the design and softened to
 * match its colour-burn render there.
 */
const textures: Record<ThemeName, { src: string; rotate: boolean }> = {
  acoustics: { src: "/images/shared/footer-texture.png", rotate: true },
  optics: { src: "/images/optics/footer-texture.png", rotate: false },
  haptics: { src: "/images/shared/footer-texture.png", rotate: true },
  thermal: { src: "/images/shared/footer-texture.png", rotate: true },
};

/** Footer band: logo on the left, staggered "sensing what's next" on the right. */
export function SiteFooter({ theme = "acoustics" }: { theme?: ThemeName }) {
  const texture = textures[theme];
  return (
    <footer
      data-theme={theme}
      className="relative isolate h-footer overflow-hidden bg-footer text-footer-ink"
    >
      <div aria-hidden className="absolute inset-0 [container-type:size]">
        <div
          className={`absolute mix-blend-multiply ${
            texture.rotate
              ? "top-1/2 left-1/2 h-[100cqw] w-[100cqh] -translate-1/2 -rotate-90 opacity-60"
              : "inset-0"
          }`}
        >
          <Image
            src={texture.src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>
      <div className="relative mx-auto flex h-full w-full max-w-page items-center justify-between px-gutter">
        <Logo className="w-[10.25rem]" />
        <p className="flex flex-col font-mono text-[1.125rem] leading-[1.08] tracking-[0.05em]">
          <span>sensing</span>
          <span className="pl-[2.5em]">what’s</span>
          <span className="pl-[5em]">next</span>
        </p>
      </div>
    </footer>
  );
}

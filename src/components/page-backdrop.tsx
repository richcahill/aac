import Image from "next/image";

/**
 * The pale, cloudy page texture behind the solution pages. It sits outside
 * the page column, spans the window and covers the page without stretching.
 */
export function PageBackdrop() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <Image
        src="/images/home/background.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-x-0 top-0 h-1/2 rotate-180 mix-blend-lighten">
        <Image
          src="/images/optics/footer-texture.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}

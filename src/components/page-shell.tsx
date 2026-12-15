import type { ThemeName } from "@/lib/themes";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/**
 * The frame every page shares: the theme, the texture behind the page, the
 * header, the page's sections and the footer. Pages supply only what sits
 * between header and footer.
 *
 * The shell spans the window so full-bleed sections (heroes, texture bands)
 * can reach its edges; sections that keep to the page column wrap
 * themselves in <PageColumn>.
 */
export function PageShell({
  theme,
  backdrop,
  header = "flow",
  headerClassName,
  className = "",
  children,
}: {
  /** Technology theme for the page's colours and footer. */
  theme: ThemeName;
  /** Texture layers behind the whole page. */
  backdrop?: React.ReactNode;
  /**
   * "flow": the header takes its own row above the page. "overlay": from
   * 1024px up it lies over the first section, for pages opening on a photo.
   */
  header?: "flow" | "overlay";
  /** Header colour, when it lies over a photo. */
  headerClassName?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      data-theme={theme}
      className={`relative isolate flex w-full flex-1 flex-col overflow-hidden ${className}`}
    >
      {backdrop && (
        <div aria-hidden className="absolute inset-0 -z-10">
          {backdrop}
        </div>
      )}
      <div
        className={`mx-auto w-full max-w-page ${
          header === "overlay"
            ? "relative z-20 lg:absolute lg:inset-x-0 lg:top-0"
            : "relative z-20"
        }`}
      >
        <SiteHeader className={headerClassName} />
      </div>
      {children}
      <SiteFooter theme={theme} />
    </div>
  );
}

/** The centred page column: 90% of the window, up to the page maximum. */
export function PageColumn({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`mx-auto flex w-full max-w-page flex-col ${className}`}>
      {children}
    </div>
  );
}
